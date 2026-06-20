"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { site } from "@/lib/site";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-white/10" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-mono font-bold text-lg tracking-tight">
          <span className="text-gradient">KY</span>
          <span className="text-white/40">.dev</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7 text-sm text-white/70">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 text-white/60">
            <a href={site.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="hover:text-neon-cyan transition-colors">
              <GithubIcon size={18} />
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="hover:text-neon-cyan transition-colors">
              <LinkedinIcon size={18} />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email" className="hover:text-neon-cyan transition-colors">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <button
          className="md:hidden text-white/80"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-white/10 px-5 py-4">
          <ul className="flex flex-col gap-4 text-white/80">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-1">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5 mt-4 pt-4 border-t border-white/10 text-white/70">
            <a href={site.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub"><GithubIcon size={20} /></a>
            <a href={site.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn"><LinkedinIcon size={20} /></a>
            <a href={`mailto:${site.email}`} aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>
      )}
    </header>
  );
}
