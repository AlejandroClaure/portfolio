import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../../data/experience';
import { UI_COPY } from '../../data/ui';
import { useLocale } from '../../context/LocaleContext';
import { useReveal } from '../../hooks/useReveal';

export function Experience() {
  const { locale, t } = useLocale();
  const copy = UI_COPY[locale];
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} border-b border-zinc-800/80 py-20 sm:py-28`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wider text-sky-400 uppercase">
            {copy.experience.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-zinc-50 sm:text-4xl">
            {copy.experience.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {copy.experience.subtitle}
          </p>
        </div>

        <ol className="relative mt-12 space-y-6 border-l border-zinc-800 pl-6 sm:pl-8">
          {EXPERIENCE.map((item, idx) => (
            <li key={item.id} className="relative">
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#09090B] sm:-left-[39px] ${
                  idx === 0 ? 'bg-emerald-400 ring-4 ring-emerald-400/15' : 'bg-zinc-600'
                }`}
              />

              <div className="rounded-xl border border-zinc-800/90 bg-[#111114] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-medium text-sky-400">
                      {t(item.period)}
                    </span>
                    <span className="text-zinc-700">·</span>
                    <span className="font-mono text-xs text-zinc-400">{t(item.type)}</span>
                  </div>

                  {item.organizationUrl && (
                    <a
                      href={item.organizationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-zinc-300 transition-colors hover:text-sky-300"
                    >
                      {item.organizationUrl.replace(/^https?:\/\/(www\.)?/, '')}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <h3 className="mt-2 text-lg font-bold text-zinc-50 sm:text-xl">
                  {t(item.role)}{' '}
                  <span className="font-normal text-zinc-400">— {item.organization}</span>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{t(item.summary)}</p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                      <span>{t(bullet)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
