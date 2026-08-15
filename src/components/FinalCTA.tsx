import { Calendar, Rocket } from 'lucide-react';
import Reveal from './Reveal';

export default function FinalCTA() {
  return (
    <section className="section-pad relative">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-brand-500/10 via-ink-900/40 to-accent-500/10 p-6 text-center backdrop-blur-md sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-accent-500/20 blur-3xl" />
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
              Let&apos;s Build Something Amazing Together
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/70 sm:text-base lg:text-lg">
              Looking for a modern, responsive, and premium web application? Let&apos;s turn your
              ideas into reality.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#contact" className="btn-primary w-full sm:w-auto">
                <Rocket className="h-4 w-4" /> Start Your Project
              </a>
              <a href="#contact" className="btn-ghost w-full sm:w-auto">
                <Calendar className="h-4 w-4" /> Schedule a Call
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
