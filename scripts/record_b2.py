"""Render one B2 examination recording using short turns and native PCM WAV.

Input: JSON exported from the exercise bank, with {src, transcript} items.
A failed segment is preserved as JSONL. Running again reuses complete segments.
The tool never publishes a recording; validate the WAV against its transcript first.
"""
import argparse
import array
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
    'Moderator': 'Puck', 'Frau Klein': 'Kore', 'Herr Roth': 'Charon',
    'Moderatorin': 'Aoede', 'Frau Kessler': 'Kore',
    'Mitbewohner': 'Puck', 'Mitbewohnerin': 'Kore',
}
TURN = re.compile(r'(?:^| )(' + '|'.join(map(re.escape, VOICES)) + r'): ')
TEST_NAME = re.compile(r'(?:m2-)?b2-\d+$')


def segments(text):
    matches = list(TURN.finditer(text))
    if matches and matches[0].start() == 0:
        turns = [(VOICES[m[1]], text[m.end():matches[i+1].start() if i+1 < len(matches) else len(text)].strip()) for i, m in enumerate(matches)]
    else:
        turns = [('Kore', text)]
    for voice, turn in turns:
        # Keep whole turns when short. Prefer sentence and clause boundaries on long turns.
        while len(turn) > 220:
            cut = max((m.end() for m in re.finditer(r'[.!?][”»“\"]?\s+(?=[A-ZÄÖÜ])', turn[:221]) if m.end() >= 70), default=0)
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
    # Only remove excessive end padding. Leave a small guard at both edges.
    threshold = max(140, int(0.007 * peak))
    first = next(i for i, v in enumerate(samples) if abs(v) >= threshold)
    last = n - 1 - next(i for i, v in enumerate(reversed(samples)) if abs(v) >= threshold)
    return rate, audio[2 * max(0, first - rate // 20):2 * min(n, last + rate // 12)]


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('name')
    p.add_argument('--queue', type=pathlib.Path, required=True)
    p.add_argument('--output', type=pathlib.Path, required=True)
    p.add_argument('--endpoint', default='https://pruffit.vercel.app/api/tts')
    args = p.parse_args()
    if not TEST_NAME.fullmatch(args.name):
        p.error('Choose a B2 recording name from the bank')
    item = next(row for row in json.loads(args.queue.read_text()) if pathlib.Path(row['src']).stem == args.name)
    cache = args.output / 'turns' / args.name
    cache.mkdir(parents=True, exist_ok=True)
    used_model, rate, frames = None, None, []

    def failed(index, voice, text, reason):
        with (args.output / 'failed-segments.jsonl').open('a', encoding='utf-8') as f:
            f.write(json.dumps(dict(recording=args.name, segment=index, voice=voice, text=text, reason=reason), ensure_ascii=False) + '\n')
        print(f'STOP {args.name} segment {index}: {reason}', flush=True)
        return 2 if '429' in reason else 1

    for index, (voice, line) in enumerate(segments(item['transcript']), 1):
        key = hashlib.sha256((voice + '\n' + line).encode()).hexdigest()[:16]
        clip, model_file = cache / f'{index:02d}-{key}.wav', cache / f'{index:02d}-{key}.model'
        if clip.exists() and model_file.exists():
            model = model_file.read_text(); body = clip.read_bytes()
            if used_model and model != used_model:
                return failed(index, voice, line, 'Unexpected model in saved segment')
        else:
            cause = 'No audio received'
            for attempt in range(3):
                try:
                    data = {'text': line, 'voice': voice, **({'model': used_model} if used_model else {})}
                    req = urllib.request.Request(args.endpoint, data=json.dumps(data).encode(), headers={'Content-Type': 'application/json'})
                    with urllib.request.urlopen(req, timeout=65) as response:
                        model, body = response.headers.get('X-Speech-Model'), response.read()
                    pcm(body)
                    if not model or (used_model and model != used_model):
                        raise ValueError('Provider did not return the pinned voice model')
                    clip.write_bytes(body); model_file.write_text(model)
                    break
                except urllib.error.HTTPError as e:
                    cause = f'HTTP {e.code}'
                    if e.code == 429:
                        return failed(index, voice, line, cause)
                except (OSError, EOFError, wave.Error, ValueError) as e:
                    cause = str(e)
                if attempt < 2:
                    time.sleep(2 * (attempt + 1))
            else:
                return failed(index, voice, line, cause)
        used_model = model
        clip_rate, raw = pcm(body)
        if rate and rate != clip_rate:
            return failed(index, voice, line, 'Sampling rate changed in the same recording')
        rate = clip_rate
        if frames:
            frames.append(b'\0' * (2 * int(rate * (0.30 if prior_voice != voice else 0.17))))
        frames.append(raw); prior_voice = voice
        print(f'OK {args.name} {index}: {voice}, {model}, {len(raw) / rate / 2:.2f}s', flush=True)
    if not rate:
        raise ValueError('No segments found')
    dest = args.output / f'{args.name}.wav'
    with wave.open(str(dest), 'wb') as f:
        f.setparams((1, 2, rate, 0, 'NONE', 'not compressed'))
        f.writeframes(b''.join(frames))
    print(dest, flush=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
