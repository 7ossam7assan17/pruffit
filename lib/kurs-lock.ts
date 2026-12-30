// The level lock.
//
// A level used to open only after the exam of the level before it. While the
// course is being tried out (B2 and C1 in particular, so their listening and
// lessons can be checked before release), the lock is switched off: every level
// shows as open and every lesson opens from its own link.
//
// To bring the lock back, set this to true. Nothing else has to change.
export const SPERREN_AKTIV = false;
