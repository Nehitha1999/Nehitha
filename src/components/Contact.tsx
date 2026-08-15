import { motion } from 'framer-motion';
import { MessageCircle, MessageSquare } from 'lucide-react';
import Reveal from './Reveal';
import { whatsappLink } from '@/data/content';

export default function Contact() {
  return (
    <section id="contact" className="section-pad relative scroll-mt-16">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-200">
            <MessageSquare className="h-3.5 w-3.5" /> Contact
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
            Choose how you&apos;d like to reach me. I usually reply within 24 hours.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-2xl">
          <Reveal>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#25D366]/20 blur-3xl transition-opacity duration-500 group-hover:opacity-70" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#25D366]/20 to-emerald-500/20 text-[#25D366]">
                  <MessageCircle className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">Chat on WhatsApp</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Let&apos;s discuss your project directly. A quick message is often the fastest way
                  to start.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
