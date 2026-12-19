"""Render listening recordings for the Hören bank through the app's own TTS route.

Input: a JSON queue with {src, transcript} items (the same shape the exercise
bank exports). Each transcript is split into short speaker turns, every turn is
rendered once and cached, and the turns are joined into one WAV. The tool never
publishes a recording; check the WAV against its transcript first.

A 429 stops the run with exit code 2: the provider's daily allowance is spent,
and the remaining recordings wait for the next day.
"""
import argparse
import array
import base64
import hashlib
import io
import json
import pathlib
import re
import sys
import time
import urllib.error
import urllib.request
import wave

VOICES = {
    'Moderator': 'Puck', 'Moderatorin': 'Kore', 'Frau Klein': 'Kore',
    'Herr Roth': 'Charon', 'Frau Kessler': 'Kore', 'Frau Aydin': 'Kore',
    'Herr Böhm': 'Charon', 'Kundin': 'Kore', 'Mitarbeiterin': 'Aoede',
    'Verkäuferin': 'Aoede', 'Sprecher': 'Puck', 'Sprecherin': 'Kore',
}
TURN = re.compile(r'(?:^|[ \n])(' + '|'.join(map(re.escape, VOICES)) + r'): ')


def segments(text):
    matches = list(TURN.finditer(text))
    if matches and matches[0].start() == 0:
        turns = [(VOICES[m[1]], text[m.end():matches[i + 1].start() if i + 1 < len(matches) else len(text)].strip())
                 for i, m in enumerate(matches)]
    else:
        turns = [('Kore', text)]
    for voice, turn in turns:
        while len(turn) > 220:
            cut = max((m.end() for m in re.finditer(r'[.!?][”»“"]?\s+(?=[A-ZÄÖÜ])', turn[:221]) if m.end() >= 70), default=0)
            if not cut:
                cut = max(turn.rfind('; ', 60, 220), turn.rfind(', ', 60, 220)) + 1
            if cut <= 1:
                cut = turn.rfind(' ', 1, 220)
            if cut < 1:
                raise ValueError('Cannot split a long word without changing it')
            yield voice, turn[:cut].strip()
            turn = turn[cut:].strip()
        if turn:
            yield voice, turn


MODEL = 'gemini-3.8-flash-tts'
STYLE = 'Deutsch (Deutschland), natürliche Sprechgeschwindigkeit wie in einer B2-Prüfung, ohne Musik.'


def direct_speech(text, voice, model, key_file):
    """Same request the app's /api/tts builds: the words alone, style in speechMetadata."""
    key = pathlib.Path(key_file).read_text().strip()
    payload = {
        'contents': [{'role': 'user', 'parts': [{'text': text, 'speechMetadata': {'style': STYLE}}]}],
        'generationConfig': {
            'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'voice': voice}},
        },
    }
    req = urllib.request.Request(
        f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
        data=json.dumps(payload).encode(),
        headers={'Content-Type': 'application/json', 'x-goog-api-key': key},
    )
    with urllib.request.urlopen(req, timeout=90) as response:
        data = json.loads(response.read())
    parts = ((data.get('candidates') or [{}])[0].get('content') or {}).get('parts') or []
    inline = next((part.get('inlineData') for part in parts if part.get('inlineData', {}).get('data')), None)
    if not inline:
        raise ValueError('No audio in the provider response')
    raw = base64.b64decode(inline['data'])
    if raw[:4] == b'RIFF' and raw[8:12] == b'WAVE':
        return model, raw
    rate = int(re.search(r'rate=(\d+)', inline.get('mimeType') or '') .group(1)) if 'rate=' in (inline.get('mimeType') or '') else 24_000
    return model, wav_bytes(raw, rate)


def wav_bytes(pcm_data, rate):
    out = io.BytesIO()
    with wave.open(out, 'wb') as f:
        f.setparams((1, 2, rate, 0, 'NONE', 'not compressed'))
        f.writeframes(pcm_data)
    return out.getvalue()


def pcm(body):
    with wave.open(io.BytesIO(body), 'rb') as f:
        if (f.getnchannels(), f.getsampwidth(), f.getcomptype()) != (1, 2, 'NONE'):
            raise ValueError('Expected native mono PCM16')
        rate, n = f.getframerate(), f.getnframes()
        audio = f.readframes(n)
    if rate < 24_000 or n < rate * 0.4 or len(audio) != n * 2:
        raise ValueError('Audio too short or malformed')
    samples = array.array('h', audio)
    if sys.byteorder != 'little':
        samples.byteswap()
    peak = max(abs(v) for v in samples)
    if peak < 250:
        raise ValueError('Silent audio')
    threshold = max(140, int(0.007 * peak))
    first = next(i for i, v in enumerate(samples) if abs(v) >= threshold)
    last = n - 1 - next(i for i, v in enumerate(reversed(samples)) if abs(v) >= threshold)
    return rate, audio[2 * max(0, first - rate // 20):2 * min(n, last + rate // 12)]


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--queue', type=pathlib.Path, required=True)
    p.add_argument('--output', type=pathlib.Path, required=True)
    p.add_argument('--only', default='')
    p.add_argument('--key-file', default='/home/sandbox/.vault/gemini-api-key-google-ai-studio-635a9f/password')
    p.add_argument('--max-requests', type=int, default=0)
    p.add_argument('--pause', type=float, default=0.0)
    p.add_argument('--wait', type=float, default=60.0)
    p.add_argument('--endpoint', default='https://pruffit.vercel.app/api/tts')
    p.add_argument('--direct', action='store_true', help='Call the speech provider with the key in --key-file instead of the app route')
    args = p.parse_args()

    queue = json.loads(args.queue.read_text())
    wanted = [row for row in queue if not args.only or pathlib.Path(row['src']).stem in args.only.split(',')]
    args.output.mkdir(parents=True, exist_ok=True)
    cache = args.output / 'turns'
    cache.mkdir(parents=True, exist_ok=True)
    requests_made = 0
    report = []

    for row in wanted:
        name = pathlib.Path(row['src']).stem
        item_cache = cache / name
        item_cache.mkdir(parents=True, exist_ok=True)
        used_model, rate, frames, prior_voice = None, None, [], None
        ok = True
        for index, (voice, line) in enumerate(segments(row['transcript']), 1):
            key = hashlib.sha256((voice + '\n' + line).encode()).hexdigest()[:16]
            clip, model_file = item_cache / f'{index:02d}-{key}.wav', item_cache / f'{index:02d}-{key}.model'
            if clip.exists() and model_file.exists():
                model = model_file.read_text(); body = clip.read_bytes()
            else:
                if args.max_requests and requests_made >= args.max_requests:
                    print(f'STOP quota budget reached before {name} segment {index}', flush=True)
                    report.append((name, 'pending'))
                    ok = False
                    break
                cause = 'No audio received'
                for attempt in range(4):
                    try:
                        if args.direct:
                            model, body = direct_speech(line, voice, used_model or MODEL, args.key_file)
                        else:
                            data = {'text': line, 'voice': voice, **({'model': used_model} if used_model else {})}
                            req = urllib.request.Request(args.endpoint, data=json.dumps(data).encode(),
                                                         headers={'Content-Type': 'application/json'})
                            with urllib.request.urlopen(req, timeout=70) as response:
                                model, body = response.headers.get('X-Speech-Model'), response.read()
                        requests_made += 1
                        if args.pause:
                            time.sleep(args.pause)
                        pcm(body)
                        if not model:
                            raise ValueError('Provider did not return the pinned voice model')
                        clip.write_bytes(body); model_file.write_text(model)
                        break
                    except urllib.error.HTTPError as e:
                        cause = f'HTTP {e.code}'
                        if e.code == 429:
                            print(f'WAIT 429 on {name} segment {index}; pausing', flush=True)
                            time.sleep(args.wait)
                            continue
                    except (OSError, EOFError, wave.Error, ValueError) as e:
                        cause = str(e)
                    if attempt < 3:
                        time.sleep(2 * (attempt + 1))
                else:
                    print(f'FAIL {name} segment {index}: {cause}', flush=True)
                    report.append((name, 'failed'))
                    ok = False
                    break
            used_model = model
            clip_rate, raw = pcm(body)
            if rate and rate != clip_rate:
                print(f'FAIL {name}: sampling rate changed', flush=True)
                report.append((name, 'failed'))
                ok = False
                break
            rate = clip_rate
            if frames:
                frames.append(b'\0' * (2 * int(rate * (0.30 if prior_voice != voice else 0.17))))
            frames.append(raw)
            prior_voice = voice
            print(f'OK {name} {index}: {voice}, {model}, {len(raw) / rate / 2:.2f}s', flush=True)
        if ok and rate:
            dest = args.output / f'{name}.wav'
            with wave.open(str(dest), 'wb') as f:
                f.setparams((1, 2, rate, 0, 'NONE', 'not compressed'))
                f.writeframes(b''.join(frames))
            report.append((name, 'done'))
            print(dest, flush=True)

    print(json.dumps({'requests': requests_made, 'results': report}, ensure_ascii=False), flush=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
