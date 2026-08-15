import { Check, Crown, IndianRupee, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import { plans } from '@/data/content';

export default function Pricing() {
  return (
    <section id="pricing" className="section-pad relative scroll-mt-16">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-200">
            <IndianRupee className="h-3.5 w-3.5" /> Pricing
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
            Choose the plan that fits your business. All prices in Indian Rupees.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.07} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-3xl border p-6 backdrop-blur-md transition-all duration-300 sm:p-7 ${
                  plan.featured
                    ? 'border-brand-300/50 bg-white/[0.06] shadow-glow lg:-translate-y-2'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-400 to-accent-500 px-3.5 py-1 text-xs font-bold text-ink-950 shadow-glow">
                    <Crown className="h-3.5 w-3.5" /> {plan.badge}
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-white">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold text-white sm:text-4xl">
                    {plan.price}
                  </span>
                </div>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/75">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          plan.featured ? 'bg-brand-400/20 text-brand-200' : 'bg-white/10 text-white/70'
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-6 w-full ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}
                >
                  <Sparkles className="h-4 w-4" /> {plan.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-2xl text-center">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
              Need something custom?
            </h3>
            <p className="mt-2 text-sm text-white/65 sm:text-base">
              Every project is different. Contact me for a personalized quote based on your business
              requirements.
            </p>
            <a href="#contact" className="btn-primary mt-5">
              Get a Custom Quote
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
