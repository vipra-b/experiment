import Link from "next/link";

import { AmbiFrame312214170 } from "@/components/AmbiFrame312214170";

export default function SplashPlaybackPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-10">
      <p className="mb-4 max-w-md text-center text-sm text-neutral-400">
        Figma frame <code className="text-neutral-300">3122:14170</code> —
        playback area is a placeholder until you export a muted loop to{" "}
        <code className="text-neutral-300">web/public/videos/ambi-mask.mp4</code>.
      </p>
      <Link
        href="/"
        className="mb-8 text-sm text-emerald-400 underline-offset-4 hover:text-emerald-300 hover:underline"
      >
        Open app prototype →
      </Link>
      <div className="w-full max-w-[420px] overflow-hidden rounded-2xl border border-neutral-800 shadow-xl shadow-black/40">
        <AmbiFrame312214170 />
      </div>
    </main>
  );
}
