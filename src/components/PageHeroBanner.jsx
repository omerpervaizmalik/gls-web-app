export default function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  image = '/hero-bg.webp',
  rightSlot = null,
  actions = null,
}) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#0a1e33] text-white shadow-2xl border border-white/20 min-h-[210px] sm:min-h-[240px] flex items-center">
      {/* Relevant Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-[1.01]"
        style={{ backgroundImage: `url('${image}')` }}
        aria-hidden="true"
      />
      {/* Deep Navy / Emerald Editorial Gradient Scrim for Razor-Sharp Contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#08192b]/92 via-[#0f2942]/80 to-[#0c3f36]/65"
        aria-hidden="true"
      />
      {/* Subtle Gold Top Accent Line */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#c6922d] via-[#f0ca75] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full p-8 sm:p-11 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          {eyebrow && (
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#f0ca75]">
              {eyebrow}
            </span>
          )}
          <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-white drop-shadow-sm">
            {title}
          </h1>
          {subtitle && (
            <p className="text-white/85 text-sm sm:text-base leading-relaxed pt-0.5">
              {subtitle}
            </p>
          )}
          {actions && <div className="flex flex-wrap gap-3 pt-3">{actions}</div>}
        </div>

        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </section>
  );
}
