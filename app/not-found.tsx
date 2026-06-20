import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex-1 grid place-items-center px-5 py-32 text-center">
      <div>
        <p className="font-mono text-7xl font-bold text-gradient">404</p>
        <h1 className="mt-4 text-2xl font-semibold">This page drifted out of the stream.</h1>
        <p className="mt-2 text-white/55">The route you requested doesn&apos;t exist.</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#0a0a0f]"
          style={{ background: "linear-gradient(110deg, var(--neon-magenta), var(--neon-cyan))" }}
        >
          <ArrowLeft size={16} /> Back home
        </Link>
      </div>
    </main>
  );
}
