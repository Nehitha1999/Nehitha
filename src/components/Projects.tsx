import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Sparkles,
} from 'lucide-react';
import Reveal from './Reveal';
import { projects, highlights } from '@/data/content';

type Project = (typeof projects)[number];

function LiveDemoButton({ project }: { project: Project }) {
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-primary w-full sm:w-auto"
    >
      Live Demo <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}



function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <Reveal>
      <article className="grid grid-cols-1 items-center gap-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md sm:p-6 lg:grid-cols-2 lg:gap-10 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.6 }}
          className={`relative ${reversed ? 'lg:order-2' : ''}`}
        >
          <div className={`absolute -inset-2 rounded-[32px] bg-gradient-to-tr ${project.accent} opacity-30 blur-2xl`} />
          <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-ink-900 shadow-card">
            <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-2 truncate text-[10px] text-white/40 sm:text-xs">
                {project.title.toLowerCase().replace(/\s+/g, '-')}.com
              </span>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-800">
              <img
                src={project.image}
                alt={project.alt}
                loading="lazy"
                className="h-full w-full object-contain transition duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
            </div>
          </div>
        </motion.div>

        <div className={`${reversed ? 'lg:order-1' : ''}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-brand-200">
            <FolderGit2 className="h-3.5 w-3.5" /> {project.category}
          </span>
          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((technology) => (
              <span key={technology} className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[11px] font-medium text-white/75">
                {technology}
              </span>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <div key={feature} className="flex items-start gap-2 text-xs text-white/65 sm:text-sm">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-400" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <LiveDemoButton project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative scroll-mt-16">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-200">
            <ExternalLink className="h-3.5 w-3.5" /> Projects
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Selected Work</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
            Three production-grade websites built with modern, scalable architecture.
          </p>
        </Reveal>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {highlights.map((highlight) => (
            <span key={highlight} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/70 sm:text-xs">
              {highlight}
            </span>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
