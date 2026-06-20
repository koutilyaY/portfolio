// TODO: replace with headshot — drop a file at public/avatar.png and swap this
// placeholder for a <Image src="/avatar.png" .../>.
// import Image from "next/image";

import { site } from "@/lib/site";

export function Avatar({ size = 120 }: { size?: number }) {
  return (
    <div
      className="relative grid place-items-center rounded-full"
      style={{ width: size, height: size }}
      aria-label={`${site.name} avatar`}
      role="img"
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "linear-gradient(135deg, var(--neon-purple), var(--neon-magenta) 50%, var(--neon-cyan))",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-[3px] rounded-full bg-[#0a0a0f] grid place-items-center"
        aria-hidden
      >
        <span
          className="font-mono font-bold text-gradient"
          style={{ fontSize: size * 0.36, letterSpacing: "-0.04em" }}
        >
          {site.initials}
        </span>
      </div>
    </div>
  );
}
