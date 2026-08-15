import { Github, Heart, Linkedin, Mail, Sparkles } from 'lucide-react';
import { socials } from '@/data/content';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="container-x flex flex-col items-center gap-6 text-center">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-accent-500 text-ink-950">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-display text-base font-bold text-white">Nehitha</span>
        </a>

        <div className="flex items-center gap-3">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full border border-white/10 bg-white/5 p-2.5 text-white/80 transition hover:border-brand-300/60 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full border border-white/10 bg-white/5 p-2.5 text-white/80 transition hover:border-brand-300/60 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={socials.email}
            aria-label="Email"
            className="rounded-full border border-white/10 bg-white/5 p-2.5 text-white/80 transition hover:border-brand-300/60 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <p className="flex items-center gap-1.5 text-sm text-white/60">
          Made with <Heart className="h-4 w-4 fill-rose-400 text-rose-400" /> by Nehitha
        </p>
        <p className="text-xs text-white/40">© 2026 All Rights Reserved</p>
      </div>
    </footer>
  );
}
