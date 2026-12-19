// The platform speaks at one fixed rate, everywhere. No speed button: the
// complaint was that German sounded rushed, and a setting the student has to
// find is not an answer to that.
//
// 0.95 of the natural rate. The voices are already at their own natural pace,
// so this is the smallest pull that removes the rushed feeling without the
// word-by-word drawl that 0.8 gives on a phone speaker. New clips are also
// generated 5% slower (scripts/record_edge.py), so a fresh recording lands at
// about 10% under a natural reading: unhurried, still a real conversation.
export const SPEECH_RATE = 0.95;
export const AUDIO_RATE = 0.95;
