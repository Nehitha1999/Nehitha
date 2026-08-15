import { Code2 } from 'lucide-react';
import Reveal from './Reveal';
import { techStack } from '@/data/content';

const groups = Object.entries(techStack) as [
  keyof typeof techStack,
  (typeof techStack)[keyof typeof techStack]
][];

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative scroll-mt-16">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-200">
            <Code2 className="h-3.5 w-3.5" /> Tech Stack
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Tools I Build With
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
            A modern, end-to-end toolkit for building premium, production-ready web applications.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map(([key, group], gi) => {
            const Icon = group.icon;
            return (
              <Reveal key={key} delay={gi * 0.05}>
                <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition-all duration-300 hover:border-brand-300/40 hover:bg-white/[0.05] sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400/20 to-accent-400/20 text-brand-200">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">{group.label}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((t) => {
                      const TIcon = t.icon;
                      return (
                        <span
                          key={t.name}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-white/80 transition hover:scale-[1.04] hover:border-white/20"
                          style={{ boxShadow: `inset 0 0 0 0 ${t.color}` }}
                        >
                          <TIcon className="h-3.5 w-3.5" style={{ color: t.color }} />
                          {t.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
