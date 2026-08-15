import { Zap } from 'lucide-react';
import Reveal from './Reveal';

const about = `I'm Nehitha, AI Full-Stack Web Developer passionate about building modern, elegant, and scalable web applications.

I specialize in creating premium digital experiences that combine beautiful user interfaces with reliable backend functionality. My focus is on writing clean, maintainable code while delivering responsive, accessible, and high-performance applications that provide an outstanding user experience.

I enjoy transforming ideas into production-ready web applications using React, TypeScript, Tailwind CSS, and Framer Motion. Every project I build emphasizes modern design, seamless interactions, scalability, and real-world usability.

My goal is to help businesses grow through visually stunning, high-quality web applications that are both functional and memorable.`;

const points = [
  'Clean, maintainable code',
  'Pixel-perfect UI implementation',
  'Responsive & accessible by default',
  'Scalable production architecture',
];

export default function About() {
  return (
    <section id="about" className="section-pad relative scroll-mt-16">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-200">
            <Zap className="h-3.5 w-3.5" /> About
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            About Me
          </h2>
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl">
          <Reveal>
            <div className="glass rounded-3xl p-6 text-base leading-relaxed text-white/75 sm:p-8 sm:text-lg">
              {about.split('\n\n').map((p, i) => (
                <p key={i} className={i ? 'mt-4' : ''}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <div
                key={p}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/80 backdrop-blur-md"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-400/15 text-brand-300">
                  <Zap className="h-4 w-4" />
                </span>
                {p}
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
