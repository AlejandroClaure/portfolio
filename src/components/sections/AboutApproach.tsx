import { ArrowUpRight } from 'lucide-react';
import { ENGINEERING_PRINCIPLES, PROFILE } from '../../data/profile';
import { UI_COPY } from '../../data/ui';
import { useLocale } from '../../context/LocaleContext';
import { useReveal } from '../../hooks/useReveal';

export function AboutApproach() {
  const { locale, t } = useLocale();
  const copy = UI_COPY[locale];
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} border-b border-zinc-800/80 py-20 sm:py-28`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-wider text-sky-400 uppercase">
              {copy.about.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-zinc-50 sm:text-4xl">
              {copy.about.title}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {t(PROFILE.aboutIntro)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t(PROFILE.aboutSecondary)}
            </p>

            <div className="mt-7">
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#111114] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-sky-500/40 hover:text-white"
              >
                {copy.about.studioCta}
                <ArrowUpRight className="h-4 w-4 text-sky-400" />
              </a>
            </div>
          </div>

          {/* Right Engineering Principles */}
          <div className="space-y-4 lg:col-span-7">
            {ENGINEERING_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="rounded-xl border border-zinc-800/90 bg-[#111114] p-6 transition-colors hover:border-zinc-700"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-sky-400">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100 sm:text-lg">
                      {t(principle.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {t(principle.description)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
