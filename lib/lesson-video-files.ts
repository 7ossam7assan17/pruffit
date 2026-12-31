// Lesson videos that are files, hosted outside the repository (Cloudflare R2 or
// Pages). One line per lesson: drop the file on the host, paste its URL here,
// and the lesson shows a player above its steps. A lesson without a line has no
// player and no empty space where one would be.
//
// Nothing here is downloaded or copied: the page plays the URL as it is.

export interface VideoDatei {
  /** The main file. A full URL on the host, e.g. https://media.example.com/a1-01.mp4 */
  src: string;
  /** Optional lighter file for a phone on a data plan. */
  srcKlein?: string;
  /** A still shown before the first tap, so nothing is downloaded up front. */
  poster?: string;
  /** One quiet line under the player. */
  titel?: string;
  /** Runtime as it should read on screen, e.g. "10:24". */
  dauer?: string;
}

export const VIDEO_DATEIEN: Record<string, VideoDatei> = {
  // "a1-01": { src: "https://…/a1-01.mp4", srcKlein: "https://…/a1-01-480.mp4", poster: "https://…/a1-01.jpg", titel: "ليل تشرح الدرس", dauer: "10:24" },
};

export function videoDateiFuer(lektionId: string): VideoDatei | null {
  return VIDEO_DATEIEN[lektionId] ?? null;
}
