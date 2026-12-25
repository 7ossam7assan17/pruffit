import AudioPlayer from "@/app/components/AudioPlayer";

export default function AudioProbe() {
  return (
    <main className="mx-auto max-w-md px-4 pb-24 pt-4">
      <AudioPlayer src="/episoden/episode-2.mp3" titel="الحلقة ٢ · امتحان المحادثة" dauer="٢:١٠" />
    </main>
  );
}
