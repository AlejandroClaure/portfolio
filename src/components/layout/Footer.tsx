import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { UI_COPY } from '../../data/ui';
import { useLocale } from '../../context/LocaleContext';

export function Footer() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];

  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="text-xs text-zinc-400">{copy.footer.builtWith}</p>
          <p className="font-mono text-[11px] text-zinc-600">
            © {new Date().getFullYear()} {PROFILE.name}. {copy.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
          >
            LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
          >
            Hinovera Studio <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
