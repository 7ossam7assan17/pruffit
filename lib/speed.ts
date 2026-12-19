// Exam speed. The official Goethe B2 Hören recording runs at 148 words per
// minute; this platform's voices at their natural rate run at about 162, and at
// 0.9 they land at about 145, the number the exam actually uses.
//
// No speed button: the student asked for German that sounds like the exam, not
// for a setting to find. The rate is applied at playback, so every clip on the
// site, old or new, is heard at the same pace.
// Spoken lines are generated on the fly, so they carry the rate at playback.
export const SPEECH_RATE = 0.9;
// The listening clips are now recorded at that same -10%, so they play as-is;
// slowing them again would land at -19% and miss the exam pace.
export const AUDIO_RATE = 1;
