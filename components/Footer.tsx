import { Mail, FileText, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer id="contact" className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 py-20 scroll-mt-20">
      <Reveal>
        <div className="glass gradient-border rounded-3xl p-8 sm:p-12 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan/80">03 — Contact</p>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
            Let&apos;s build something <span className="text-gradient">that scales.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/65">
            Open to Data &amp; AI Engineering roles and collaborations. The fastest way to reach me is email.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#0a0a0f] transition-transform hover:-translate-y-0.5"
              style={{ background: "linear-gradient(110deg, var(--neon-magenta), var(--neon-cyan))" }}
            >
              <Mail size={16} /> {site.email}
            </a>
            <a href={site.github} target="_blank" rel="noreferrer noopener" className="gradient-border inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm hover:bg-white/5 transition-colors">
              <GithubIcon size={16} /> GitHub <ArrowUpRight size={14} className="text-white/40" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer noopener" className="gradient-border inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm hover:bg-white/5 transition-colors">
              <LinkedinIcon size={16} /> LinkedIn <ArrowUpRight size={14} className="text-white/40" />
            </a>
            <a href={site.resume} target="_blank" rel="noreferrer noopener" className="gradient-border inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm hover:bg-white/5 transition-colors">
              <FileText size={16} /> Resume <ArrowUpRight size={14} className="text-white/40" />
            </a>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 text-xs text-white/40 sm:flex-row">
        <p className="font-mono">© {new Date().getFullYear()} {site.name}. Built with Next.js.</p>
        <p className="font-mono">Designed &amp; engineered end-to-end.</p>
      </div>
    </footer>
  );
}
