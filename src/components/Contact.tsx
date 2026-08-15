import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  Loader2,
  Mail,
  MessageCircle,
  MessageSquare,
  Send,
  X,
} from 'lucide-react';
import Reveal from './Reveal';
import { whatsappLink } from '@/data/content';

type EmailStatus = 'idle' | 'sending' | 'success' | 'error';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const isEmailJSConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

export default function Contact() {
  const [modalOpen, setModalOpen] = useState(false);
  const [emailStatus, setEmailStatus] = useState<EmailStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const sendEmail = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isEmailJSConfigured) {
      setEmailStatus('error');
      setErrorMsg(
        'Email sending is not configured yet. Please reach me on WhatsApp instead.'
      );
      return;
    }
    if (emailStatus === 'sending') return;

    setEmailStatus('sending');
    setErrorMsg('');

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          reply_to: form.email,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setEmailStatus('success');
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => {
          setModalOpen(false);
          setEmailStatus('idle');
        }, 2200);
      })
      .catch((error: { text?: string } | Error) => {
        const text =
          (error as { text?: string }).text ||
          'Something went wrong while sending your email. Please try again.';
        setEmailStatus('error');
        setErrorMsg(text);
      });
  };

  const closeModal = () => {
    if (emailStatus === 'sending') return;
    setModalOpen(false);
    setEmailStatus('idle');
    setErrorMsg('');
  };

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

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* Email card */}
          <Reveal>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-500/20 blur-3xl transition-opacity duration-500 group-hover:opacity-70" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-brand-400/20 to-accent-500/20 text-brand-200">
                  <Mail className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">Send Me an Email</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Let&apos;s discuss your project. Your message is delivered straight to my inbox
                  automatically.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn-primary mt-6 w-full"
                >
                  <Send className="h-4 w-4" /> Send Email
                </button>
              </div>
            </motion.div>
          </Reveal>

          {/* WhatsApp card */}
          <Reveal delay={0.08}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl"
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

      {/* Email modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/80 px-4 backdrop-blur-md"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label="Send an email"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-ink-900/95 p-6 shadow-glow-lg sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              {emailStatus === 'success' ? (
                <div className="flex flex-col items-center py-6 text-center">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 14 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400"
                  >
                    <Check className="h-8 w-8" />
                  </motion.span>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">Email Sent</h3>
                  <p className="mt-2 text-sm text-white/60">
                    Thanks! Your message is on its way to my inbox. I&apos;ll get back to you soon.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-brand-400/15 text-brand-200">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">Send an Email</h3>
                      <p className="text-xs text-white/50">Delivered automatically to my inbox</p>
                    </div>
                  </div>

                  <form onSubmit={sendEmail} className="mt-6 flex flex-col gap-4">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-white/70">
                        Your name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        disabled={emailStatus === 'sending'}
                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-brand-300/60 focus:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-brand-300/50 disabled:opacity-50"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium text-white/70">
                        Your email
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        disabled={emailStatus === 'sending'}
                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-brand-300/60 focus:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-brand-300/50 disabled:opacity-50"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-message" className="mb-1.5 block text-xs font-medium text-white/70">
                        Message
                      </label>
                      <textarea
                        id="c-message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        disabled={emailStatus === 'sending'}
                        className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-brand-300/60 focus:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-brand-300/50 disabled:opacity-50"
                        placeholder="Tell me about your project..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      disabled={emailStatus === 'sending'}
                      className="btn-primary mt-1 w-full disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {emailStatus === 'sending' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" /> Send Email
                        </>
                      )}
                    </motion.button>

                    {emailStatus === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-3 text-xs text-rose-200"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </motion.div>
                    )}
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
