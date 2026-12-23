import { ArrowDownRight, ArrowRight, Github, Linkedin, Globe } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { UI_COPY } from '../../data/ui';
import { useLocale } from '../../context/LocaleContext';

export function Hero() {
  const { locale, t } = useLocale();
  const copy = UI_COPY[locale];

  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80">
      {/* Subtle precision engineering grid & top radial accent */}
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-80 bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgba(56,189,248,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8 lg:pt-28 lg:pb-28">
        {/* Status pill */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t(PROFILE.availability)}
          </span>
          <span className="font-mono text-xs text-zinc-500">{t(PROFILE.location)}</span>
        </div>

        {/* Positioning eyebrow */}
        <p className="mb-4 font-mono text-xs tracking-wider text-sky-400 uppercase">
          {t(PROFILE.role)}
        </p>

        {/* Main value-driven headline */}
        <h1 className="max-w-4xl text-4xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
          {t(PROFILE.heroHeadline)}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {t(PROFILE.heroSubtitle)}
        </p>

        {/* Primary & Secondary CTAs + Social links */}
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition-all hover:bg-white"
          >
            {copy.hero.ctaPrimary}
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
          >
            {copy.hero.ctaSecondary}
            <ArrowDownRight className="h-4 w-4 text-zinc-400" />
          </a>

          <div className="ml-0 flex items-center gap-2 sm:ml-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800/90 bg-zinc-900/50 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800/90 bg-zinc-900/50 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hinovera Studio"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800/90 bg-zinc-900/50 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Real engineering metrics strip */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-800/80 sm:grid-cols-4">
          {PROFILE.heroMetrics.map((metric) => (
            <div key={metric.value} className="bg-[#0D0D10] px-5 py-4">
              <div className="font-mono text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-zinc-400">{t(metric.label)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
