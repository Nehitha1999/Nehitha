/** Fixed aurora gradient blobs + grid that sit behind the whole page. */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-ink-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(43,188,242,0.18),transparent_70%)]" />
      {/* aurora blobs */}
      <div className="absolute -left-[10%] top-[8%] h-[42vw] w-[42vw] max-h-[520px] max-w-[520px] rounded-full bg-brand-500/20 blur-[120px] animate-aurora" />
      <div
        className="absolute right-[-12%] top-[28%] h-[38vw] w-[38vw] max-h-[480px] max-w-[480px] rounded-full bg-accent-500/20 blur-[120px] animate-aurora"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="absolute bottom-[6%] left-[20%] h-[34vw] w-[34vw] max-h-[440px] max-w-[440px] rounded-full bg-indigo-500/10 blur-[130px] animate-aurora"
        style={{ animationDelay: '-12s' }}
      />
      {/* grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 70% 55% at 50% 40%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 55% at 50% 40%, black 40%, transparent 100%)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
    </div>
  );
}
