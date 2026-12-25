import AudioPlayer from "@/app/components/AudioPlayer";
import { notFound } from "next/navigation";

export default function AudioProbe() {
  // Local preview only: without the flag this route is not part of the site.
  if (process.env.PRUEFIT_PROBE !== "1") notFound();
  return (
    <main className="mx-auto max-w-md px-4 pb-24 pt-4">
      <AudioPlayer src="/episoden/episode-2.mp3" titel="الحلقة ٢ · امتحان المحادثة" dauer="٢:١٠" />
    </main>
  );
}
