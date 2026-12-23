import { useMemo, useState } from 'react';
import { ArrowUpRight, Cpu, Layers, Images, CircuitBoard } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { UI_COPY } from '../../data/ui';
import { useLocale } from '../../context/LocaleContext';
import { useReveal } from '../../hooks/useReveal';
import type { ProjectCaseStudy, ProjectCategory } from '../../types/portfolio';
import { ProjectBlueprint } from '../ui/ProjectBlueprint';

type FilterValue = 'all' | ProjectCategory;

interface ProjectsProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const ACCENT_RING: Record<ProjectCaseStudy['accentColor'], string> = {
  sky: 'group-hover:border-sky-500/40',
  emerald: 'group-hover:border-emerald-500/40',
  amber: 'group-hover:border-amber-500/40',
  violet: 'group-hover:border-violet-500/40',
};

const ACCENT_BADGE: Record<ProjectCaseStudy['accentColor'], string> = {
  sky: 'text-sky-300 border-sky-500/30 bg-sky-500/10',
  emerald: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
  amber: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
  violet: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
};

export function Projects({ onSelectProject }: ProjectsProps) {
  const { locale, t } = useLocale();
  const copy = UI_COPY[locale];
  const [filter, setFilter] = useState<FilterValue>('all');
  const { ref, visible } = useReveal<HTMLElement>();

  const counts = useMemo(
    () => ({
      all: PROJECTS.length,
      native: PROJECTS.filter((p) => p.category === 'native').length,
      fullstack: PROJECTS.filter((p) => p.category === 'fullstack').length,
    }),
    []
  );

  const filteredProjects = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const filters: { value: FilterValue; label: string; count: number }[] = [
    { value: 'all', label: copy.projects.filterAll, count: counts.all },
    { value: 'native', label: copy.projects.filterNative, count: counts.native },
    { value: 'fullstack', label: copy.projects.filterFullstack, count: counts.fullstack },
  ];

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} border-b border-zinc-800/80 py-20 sm:py-28`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-sky-400 uppercase">
              {copy.projects.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-zinc-50 sm:text-4xl">
              {copy.projects.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {copy.projects.subtitle}
            </p>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label={copy.projects.eyebrow}
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-zinc-800 bg-[#111114] p-1"
          >
            {filters.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(item.value)}
                  className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`font-mono text-[11px] ${active ? 'text-zinc-700' : 'text-zinc-500'}`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isHeroSpan = filter === 'all' && idx === 0;
            const hasScreenshots = Boolean(project.screenshots && project.screenshots.length > 0);

            return (
              <article
                key={project.id}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111114] transition-all duration-300 hover:bg-[#141418] ${
                  ACCENT_RING[project.accentColor]
                } ${isHeroSpan ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''}`}
              >
                {/* Media / Visual Preview */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`${project.name} — ${copy.projects.viewCaseStudy}`}
                  className={`relative block w-full overflow-hidden border-b border-zinc-800/80 bg-[#0B0C10] text-left focus-visible:outline-none ${
                    isHeroSpan
                      ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[360px] lg:border-r lg:border-b-0'
                      : 'aspect-[16/10]'
                  }`}
                >
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={
                        project.screenshots?.[0]
                          ? t(project.screenshots[0].alt)
                          : `${project.name} preview`
                      }
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <ProjectBlueprint
                      type={project.diagramType}
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}

                  {/* Top overlay badges */}
                  <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-md border border-zinc-700/80 bg-zinc-950/85 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-200 backdrop-blur-sm">
                      {project.number}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-zinc-700/80 bg-zinc-950/85 px-2 py-0.5 font-mono text-[11px] text-zinc-300 backdrop-blur-sm">
                      {project.category === 'native' ? (
                        <Cpu className="h-3 w-3 text-sky-400" />
                      ) : (
                        <Layers className="h-3 w-3 text-emerald-400" />
                      )}
                      {project.category === 'native' ? 'C++ Native' : 'Full-Stack'}
                    </span>
                  </div>

                  {/* Bottom media indicator */}
                  <div className="pointer-events-none absolute right-3 bottom-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700/80 bg-zinc-950/85 px-2.5 py-1 font-mono text-[10.5px] text-zinc-300 backdrop-blur-sm">
                      {hasScreenshots ? (
                        <>
                          <Images className="h-3 w-3 text-sky-400" />
                          {project.screenshots!.length} {copy.projects.screenshotsBadge}
                        </>
                      ) : (
                        <>
                          <CircuitBoard className="h-3 w-3 text-sky-400" />
                          {copy.projects.architectureBadge}
                        </>
                      )}
                    </span>
                  </div>
                </button>

                {/* Content body */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 ${
                    isHeroSpan ? 'lg:col-span-5 lg:p-7' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                          ACCENT_BADGE[project.accentColor]
                        }`}
                      >
                        {t(project.status)}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">{project.year}</span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-zinc-50 sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left transition-colors hover:text-sky-300"
                      >
                        {project.name}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm font-medium text-zinc-200">{t(project.tagline)}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {t(project.summary)}
                    </p>

                    {/* 3 concrete engineering metrics */}
                    <div className="mt-5 grid grid-cols-3 gap-2 border-y border-zinc-800/80 py-3">
                      {project.metrics.map((metric) => (
                        <div key={metric.value}>
                          <div className="font-mono text-xs font-semibold text-zinc-100 sm:text-sm">
                            {metric.value}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-tight text-zinc-500">
                            {t(metric.label)}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Stack pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 5 && (
                        <span className="rounded-md border border-zinc-800/70 bg-zinc-900/40 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                          +{project.stack.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
                    >
                      {copy.projects.viewCaseStudy}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                      >
                        {copy.projects.liveDemo}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
