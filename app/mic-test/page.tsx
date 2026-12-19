"use client";

import { useState } from "react";

type Result = {
  ok: boolean;
  lines: { label: string; value: string }[];
};

export default function MicTest() {
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);

  async function run() {
    setBusy(true);
    const lines: { label: string; value: string }[] = [];

    lines.push({ label: "window.isSecureContext", value: String(window.isSecureContext) });
    lines.push({ label: "navigator.userAgent", value: navigator.userAgent });
    lines.push({
      label: "navigator.platform",
      value: (navigator as unknown as { platform?: string }).platform ?? "(none)",
    });
    lines.push({
      label: "has getUserMedia",
      value: String(Boolean(navigator.mediaDevices?.getUserMedia)),
    });

    try {
      const perms = navigator.permissions as unknown as
        | { query?: (d: { name: string }) => Promise<{ state: string }> }
        | undefined;
      if (perms?.query) {
        try {
          const p = await perms.query({ name: "microphone" });
          lines.push({ label: "permissions.query(microphone)", value: p.state });
        } catch (e) {
          const err = e as Error;
          lines.push({
            label: "permissions.query(microphone)",
            value: `threw ${err.name}: ${err.message}`,
          });
        }
      } else {
        lines.push({ label: "permissions.query(microphone)", value: "not supported" });
      }
    } catch (e) {
      const err = e as Error;
      lines.push({ label: "permissions.query", value: `threw ${err.name}: ${err.message}` });
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const tracks = stream.getAudioTracks();
      lines.push({ label: "getUserMedia", value: "SUCCESS" });
      lines.push({
        label: "audio tracks",
        value: tracks
          .map((t) => `${t.label || "(no label)"} [${t.readyState}] ${JSON.stringify(t.getSettings())}`)
          .join(" | "),
      });

      const chunks: Blob[] = [];
      const rec = new MediaRecorder(stream);
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };
      rec.start();
      await new Promise((r) => setTimeout(r, 2000));
      rec.stop();
      await new Promise((r) => setTimeout(r, 300));
      const blob = new Blob(chunks);
      lines.push({ label: "recorded 2s", value: `${blob.size} bytes, type ${blob.type || "(none)"}` });

      stream.getTracks().forEach((t) => t.stop());
      setResult({ ok: true, lines });
    } catch (e) {
      const err = e as Error;
      lines.push({ label: "getUserMedia", value: "FAILED" });
      lines.push({ label: "err.name", value: String(err.name) });
      lines.push({ label: "err.message", value: String(err.message) });
      setResult({ ok: false, lines });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10" dir="ltr">
      <h1 className="text-xl font-semibold mb-4">Microphone test</h1>
      <p className="text-sm text-neutral-600 mb-4">
        Standalone page: one button, one direct getUserMedia call, raw output on screen.
      </p>
      <button
        onClick={run}
        disabled={busy}
        className="rounded-lg bg-neutral-900 px-5 py-3 text-white disabled:opacity-50"
      >
        {busy ? "Running…" : "Test microphone"}
      </button>

      {result && (
        <div className="mt-6">
          <div className={result.ok ? "text-green-700 font-semibold" : "text-red-700 font-semibold"}>
            {result.ok ? "RECORDING WORKS" : "FAILED"}
          </div>
          <table className="mt-3 w-full text-sm border-collapse">
            <tbody>
              {result.lines.map((l, i) => (
                <tr key={i} className="border-t border-neutral-200 align-top">
                  <td className="py-2 pr-3 font-mono text-neutral-500 whitespace-nowrap">{l.label}</td>
                  <td className="py-2 font-mono break-all">{l.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <pre className="mt-4 whitespace-pre-wrap text-xs text-neutral-500">
            {result.lines.map((l) => `${l.label}: ${l.value}`).join("\n")}
          </pre>
        </div>
      )}
    </main>
  );
}
