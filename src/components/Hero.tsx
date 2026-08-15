import { motion, useReducedMotion } from 'framer-motion';
import {
  Atom,
  Code2,
  Database,
  Flame,
  Sparkles,
  Wind,
  Zap,
  Boxes,
  Layout,
  Gauge,
  Activity,
  ShieldCheck,
  Cpu,
} from 'lucide-react';

type Badge = {
  label: string;
  icon: typeof Atom;
  color: string;
  pos: string;
  anim: 'floaty' | 'floatySm';
};

// Positions are relative to a max-w-5xl centered responsive parent.
// Tablet/mobile use smaller inset values via the `pos` breakpoint classes.
const badges: Badge[] = [
  {
    label: 'React',
    icon: Atom,
    color: '#61dafb',
    pos: 'left-[2%] top-[14%] sm:left-[4%] sm:top-[12%] lg:left-[6%] lg:top-[10%]',
    anim: 'floaty',
  },
  {
    label: 'TypeScript',
    icon: Code2,
    color: '#3178c6',
    pos: 'right-[2%] top-[10%] sm:right-[5%] sm:top-[8%] lg:right-[8%] lg:top-[8%]',
    anim: 'floatySm',
  },
  {
    label: 'Vite',
    icon: Zap,
    color: '#bd34fe',
    pos: 'left-[4%] bottom-[16%] sm:left-[6%] sm:bottom-[14%] lg:left-[10%] lg:bottom-[16%]',
    anim: 'floatySm',
  },
  {
    label: 'Framer Motion',
    icon: Sparkles,
    color: '#ff5cf0',
    pos: 'right-[3%] bottom-[14%] sm:right-[5%] sm:bottom-[12%] lg:right-[7%] lg:bottom-[18%]',
    anim: 'floaty',
  },
  {
    label: 'Tailwind CSS',
    icon: Wind,
    color: '#38bdf8',
    pos: 'left-[14%] top-[2%] sm:left-[16%] sm:top-[1%] lg:left-[20%] lg:top-[2%]',
    anim: 'floatySm',
  },
  {
    label: 'Firebase',
    icon: Flame,
    color: '#ffca28',
    pos: 'right-[14%] top-[2%] sm:right-[16%] sm:top-[1%] lg:right-[20%] lg:top-[2%]',
    anim: 'floaty',
  },
  {
    label: 'JavaScript',
    icon: Code2,
    color: '#f7df1e',
    pos: 'left-[10%] bottom-[2%] sm:left-[14%] sm:bottom-[1%] lg:left-[18%] lg:bottom-[2%]',
    anim: 'floaty',
  },
  {
    label: 'Next.js',
    icon: Boxes,
    color: '#ffffff',
    pos: 'right-[10%] bottom-[2%] sm:right-[14%] sm:bottom-[1%] lg:right-[18%] lg:bottom-[2%]',
    anim: 'floatySm',
  },
];

const stats = [
  { value: '3+', label: 'Professional Projects' },
  { value: '100%', label: 'Responsive Design' },
  { value: 'Modern UI', label: 'Scalable Architecture' },
];

const chips = [
  { label: 'React + TypeScript', icon: Atom },
  { label: 'REST API Ready', icon: Database },
  { label: 'Smooth Animations', icon: Sparkles },
  { label: 'Performance Optimized', icon: Gauge },
];

function TechBadge({ b, reduce }: { b: Badge; reduce: boolean }) {
  const Icon = b.icon;
  return (
    <div
      className={`absolute ${b.pos} z-20 ${reduce ? '' : `animate-${b.anim}`}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="group flex items-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.06] px-2.5 py-2 backdrop-blur-xl shadow-card sm:gap-2 sm:px-3 sm:py-2.5 lg:px-3.5"
        style={{ boxShadow: `0 8px 28px -10px ${b.color}55` }}
      >
        <span
          className="flex h-6 w-6 items-center justify-center rounded-lg sm:h-7 sm:w-7 lg:h-8 lg:w-8"
          style={{ backgroundColor: `${b.color}22` }}
        >
          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-5 lg:w-5" style={{ color: b.color }} />
        </span>
        <span className="whitespace-nowrap text-[10px] font-semibold text-white sm:text-xs lg:text-sm">
          {b.label}
        </span>
        <span
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ boxShadow: `0 0 24px -4px ${b.color}99` }}
        />
      </motion.div>
    </div>
  );
}

function CodeCard() {
  return (
    <div className="w-full max-w-[260px] rounded-2xl border border-white/10 bg-ink-900/80 p-3.5 text-left shadow-card backdrop-blur-md sm:max-w-xs lg:max-w-sm lg:p-4">
      <div className="mb-2.5 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-2 text-[10px] text-white/40 sm:text-xs">developer.ts</span>
      </div>
      <pre className="overflow-hidden text-[9px] leading-relaxed text-white/70 sm:text-[11px] lg:text-xs">
<span className="text-violet-300">const</span>{' '}
<span className="text-brand-300">nehitha</span> = {'{'}{'\n'}
{'  '}role: <span className="text-emerald-300">'Full-Stack Web Dev'</span>,{'\n'}
{'  '}stack: [<span className="text-emerald-300">'React'</span>,{' '}
<span className="text-emerald-300">'TS'</span>,{' '}
<span className="text-emerald-300">'Firebase'</span>],{'\n'}
{'  '}ships: <span className="text-amber-300">true</span>,{'\n'}
{'}'}
      </pre>
    </div>
  );
}

function AnalyticsCard() {
  return (
    <div className="w-full max-w-[240px] rounded-2xl border border-white/10 bg-ink-900/80 p-3.5 shadow-card backdrop-blur-md sm:max-w-[280px] lg:p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[10px] font-medium text-white/60 sm:text-xs">
          <Activity className="h-3.5 w-3.5 text-accent-400" /> Performance
        </span>
        <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 sm:text-xs">
          98
        </span>
      </div>
      <div className="flex items-end gap-1.5">
        {[40, 62, 50, 78, 70, 92, 84].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-brand-500/40 to-accent-400/80"
            style={{ height: `${h * 0.32}px` }}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1 text-[10px] text-white/45 sm:text-xs">
        <Cpu className="h-3 w-3" /> Lighthouse score
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = !!useReducedMotion();

  return (
    <section id="home" className="relative scroll-mt-16 pt-24 sm:pt-28 lg:pt-32">
      <div className="container-x">
        {/* Text */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/70 backdrop-blur-md sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for freelance & full-time
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight text-white text-balance sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {/* Hi, I&apos;m Nehitha. */}
            <h3 className="mt-2 block gradient-text">
              Building Premium Digital Experiences for Modern Businesses
            </h3>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg lg:text-xl"
          >
            20-year-old AI Full-Stack Web Developer passionate about creating premium, responsive,
            scalable, and high-performance web applications using modern technologies. I combine
            elegant user interfaces with powerful backend solutions to build digital products that
            are fast, reliable, and deliver exceptional user experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              View Projects
            </a>
            <a href="#contact" className="btn-ghost w-full sm:w-auto">
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Visual composition */}
        <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16 lg:mt-20">
          <div className="relative w-full">
            {/* glow ring */}
            <div className="absolute left-1/2 top-1/2 -z-0 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-brand-500/30 to-accent-500/30 blur-3xl" />

            {/* badges */}
            {badges.map((b) => (
              <TechBadge key={b.label} b={b} reduce={reduce} />
            ))}

            {/* profile card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto flex w-full max-w-[280px] flex-col items-center rounded-[28px] border border-white/15 bg-white/[0.06] p-5 text-center backdrop-blur-2xl shadow-glow-lg sm:max-w-sm sm:p-6 lg:max-w-md lg:p-8"
            >
              <div className="relative">
                <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-brand-400/40 to-accent-400/40 blur-2xl" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-brand-400 to-accent-500 font-display text-4xl font-bold text-ink-950 shadow-glow sm:h-28 sm:w-28 lg:h-32 lg:w-32 lg:text-5xl">
                  N
                </div>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                Nehitha
              </h2>
              <p className="mt-1 text-xs font-medium text-brand-200 sm:text-sm lg:text-base">
                 AI Full-Stack Web Developer
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-white/70 sm:text-xs">
                  <ShieldCheck className="h-3 w-3 text-accent-400" /> 
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-white/70 sm:text-xs">
                  <Layout className="h-3 w-3 text-brand-300" /> AI Full-Stack
                </span>
              </div>

              <div className="mt-4 grid w-full grid-cols-3 gap-2 border-t border-white/10 pt-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-sm font-bold text-white sm:text-lg lg:text-xl">
                      {s.value}
                    </div>
                    <div className="mt-0.5 text-[9px] leading-tight text-white/55 sm:text-[11px] lg:text-xs">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* floating mini cards (desktop only, hidden on small to avoid crowding) */}
              <div className="pointer-events-none absolute -left-6 top-1/2 hidden -translate-y-1/2 -translate-x-full lg:block">
                <motion.div
                  animate={reduce ? {} : { y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <CodeCard />
                </motion.div>
              </div>
              <div className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 translate-x-full lg:block">
                <motion.div
                  animate={reduce ? {} : { y: [0, 10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <AnalyticsCard />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* chips */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {chips.map((c) => {
            const Icon = c.icon;
            return (
              <span
                key={c.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/70 backdrop-blur-md sm:text-sm"
              >
                <Icon className="h-3.5 w-3.5 text-brand-300" /> {c.label}
              </span>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
