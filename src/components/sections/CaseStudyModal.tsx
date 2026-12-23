import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CircuitBoard,
  Images,
  Maximize2,
  X,
} from 'lucide-react';
import { UI_COPY } from '../../data/ui';
import { useLocale } from '../../context/LocaleContext';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { ProjectBlueprint } from '../ui/ProjectBlueprint';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CaseStudyModal({ project, onClose, onNavigate }: CaseStudyModalProps) {
  const { locale, t } = useLocale();
  const copy = UI_COPY[locale];

  const [activeShot, setActiveShot] = useState(0);
  const [viewMode, setViewMode] = useState<'gallery' | 'blueprint'>('gallery');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const screenshots = project?.screenshots ?? [];
  const hasScreenshots = screenshots.length > 0;

  useEffect(() => {
    if (!project) return;
    setActiveShot(0);
    setViewMode(project.screenshots && project.screenshots.length > 0 ? 'gallery' : 'blueprint');
    setLightboxOpen(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (!lightboxOpen && e.key === 'ArrowRight') {
        onNavigate('next');
      } else if (!lightboxOpen && e.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (lightboxOpen && hasScreenshots && e.key === 'ArrowRight') {
        setActiveShot((prev) => (prev + 1) % screenshots.length);
      } else if (lightboxOpen && hasScreenshots && e.key === 'ArrowLeft') {
        setActiveShot((prev) => (prev - 1 + screenshots.length) % screenshots.length);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, lightboxOpen, hasScreenshots, screenshots.length, onClose, onNavigate]);

  if (!project) return null;

  const currentShot = screenshots[activeShot];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-0 backdrop-blur-sm sm:p-4 lg:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-full w-full max-w-5xl flex-col overflow-hidden border-zinc-800 bg-[#0D0D10] shadow-2xl sm:max-h-[92vh] sm:rounded-2xl sm:border">
        {/* Sticky modal header */}
        <div className="flex items-center justify-between gap-4 border-b border-zinc-800 bg-[#0D0D10]/95 px-5 py-4 backdrop-blur-md sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-xs text-sky-400">
              {project.number}
            </span>
            <h2
              id="case-study-title"
              className="truncate text-lg font-bold tracking-tight text-zinc-50 sm:text-xl"
            >
              {project.name}
            </h2>
            <span className="hidden font-mono text-xs text-zinc-500 sm:inline">
              · {t(project.status)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-8 items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-3 font-mono text-xs text-zinc-200 transition-colors hover:border-sky-500/50 hover:text-white sm:inline-flex"
              >
                {project.links.liveLabel ? t(project.links.liveLabel) : copy.projects.liveDemo}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.modal.close}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-8">
          {/* Headline + Key Metrics */}
          <p className="text-base font-medium leading-relaxed text-zinc-100 sm:text-lg">
            {t(project.tagline)}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t(project.summary)}</p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.value}
                className="rounded-xl border border-zinc-800/90 bg-[#111114] px-4 py-3"
              >
                <div className="font-mono text-base font-semibold text-zinc-50 sm:text-lg">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-xs text-zinc-400">{t(metric.label)}</div>
              </div>
            ))}
          </div>

          {/* Visual Showcase (Screenshots + Blueprint Switcher) */}
          <div className="mt-7 overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 bg-[#111114] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                {hasScreenshots && (
                  <button
                    type="button"
                    onClick={() => setViewMode('gallery')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                      viewMode === 'gallery'
                        ? 'bg-zinc-100 font-semibold text-zinc-950'
                        : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    <Images className="h-3.5 w-3.5" />
                    {copy.modal.gallery} ({screenshots.length})
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setViewMode('blueprint')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                    viewMode === 'blueprint'
                      ? 'bg-zinc-100 font-semibold text-zinc-950'
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  <CircuitBoard className="h-3.5 w-3.5" />
                  {copy.modal.architectureView}
                </button>
              </div>

              {viewMode === 'gallery' && currentShot && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 transition-colors hover:text-sky-300"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  {copy.modal.clickToZoom}
                </button>
              )}
            </div>

            {viewMode === 'gallery' && currentShot ? (
              <div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="group relative block aspect-[16/10] w-full overflow-hidden bg-black text-left"
                >
                  <img
                    src={currentShot.src}
                    alt={t(currentShot.alt)}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </button>
                <div className="border-t border-zinc-800/80 bg-[#111114] px-4 py-3">
                  <p className="text-xs text-zinc-300">{t(currentShot.caption)}</p>

                  {screenshots.length > 1 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                      {screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveShot(idx)}
                          className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-md border transition-all ${
                            idx === activeShot
                              ? 'border-sky-400 ring-1 ring-sky-400/50'
                              : 'border-zinc-800 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={shot.src}
                            alt={t(shot.alt)}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="aspect-[16/10] w-full">
                <ProjectBlueprint type={project.diagramType} />
              </div>
            )}
          </div>

          {/* Case Study Narrative Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-800/90 bg-[#111114] p-5">
              <h3 className="font-mono text-xs tracking-wider text-sky-400 uppercase">
                {copy.modal.problem}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{t(project.problem)}</p>
            </div>

            <div className="rounded-xl border border-zinc-800/90 bg-[#111114] p-5">
              <h3 className="font-mono text-xs tracking-wider text-sky-400 uppercase">
                {copy.modal.role}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{t(project.role)}</p>
            </div>
          </div>

          {/* Highlighted Technical Challenge */}
          <div className="mt-4 rounded-xl border border-sky-500/25 bg-sky-500/[0.06] p-5">
            <h3 className="font-mono text-xs tracking-wider text-sky-300 uppercase">
              {copy.modal.challenge}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
              {t(project.technicalChallenge)}
            </p>
          </div>

          {/* Architecture Decisions */}
          <div className="mt-6">
            <h3 className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
              {copy.modal.architecture}
            </h3>
            <ol className="mt-3 space-y-2.5">
              {project.architectureDecisions.map((decision, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-[#111114] p-4 text-sm leading-relaxed text-zinc-300"
                >
                  <span className="mt-0.5 font-mono text-xs font-semibold text-sky-400">
                    0{idx + 1}
                  </span>
                  <span>{t(decision)}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Impact + Full Stack */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-5 md:col-span-7">
              <h3 className="font-mono text-xs tracking-wider text-emerald-300 uppercase">
                {copy.modal.impact}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">{t(project.impact)}</p>
            </div>

            <div className="rounded-xl border border-zinc-800/90 bg-[#111114] p-5 md:col-span-5">
              <h3 className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                {copy.modal.stackTitle}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky footer with Prev/Next navigation */}
        <div className="flex items-center justify-between border-t border-zinc-800 bg-[#0D0D10]/95 px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {copy.modal.prevProject}
          </button>

          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-sky-400 hover:text-sky-300 sm:hidden"
            >
              {copy.projects.liveDemo}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
          >
            {copy.modal.nextProject}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Fullscreen Screenshot Lightbox */}
      {lightboxOpen && currentShot && (
        <div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/95 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={copy.modal.close}
            className="fixed top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-200 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={currentShot.src}
            alt={t(currentShot.alt)}
            className="max-h-[84vh] max-w-[94vw] rounded-lg border border-zinc-800 object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-3 max-w-2xl text-center text-xs text-zinc-300 sm:text-sm">
            {t(currentShot.caption)}
          </p>
        </div>
      )}
    </div>
  );
}
