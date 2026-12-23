import { SKILL_GROUPS } from '../../data/skills';
import { UI_COPY } from '../../data/ui';
import { useLocale } from '../../context/LocaleContext';
import { useReveal } from '../../hooks/useReveal';

export function TechStack() {
  const { locale, t } = useLocale();
  const copy = UI_COPY[locale];
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="stack"
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} border-b border-zinc-800/80 py-20 sm:py-28`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wider text-sky-400 uppercase">
            {copy.stack.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-zinc-50 sm:text-4xl">
            {copy.stack.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {copy.stack.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.id}
              className={`flex flex-col rounded-xl border border-zinc-800/90 bg-[#111114] p-6 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-zinc-100">{t(group.title)}</h3>
                <span className="font-mono text-xs text-zinc-600">0{idx + 1}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{t(group.subtitle)}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-zinc-800 bg-[#0B0B0E] px-2.5 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
