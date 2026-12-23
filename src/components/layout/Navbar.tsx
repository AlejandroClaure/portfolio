import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { UI_COPY } from '../../data/ui';
import { useLocale } from '../../context/LocaleContext';

export function Navbar() {
  const { locale, toggleLocale } = useLocale();
  const copy = UI_COPY[locale];
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#projects', label: copy.nav.projects },
    { href: '#about', label: copy.nav.about },
    { href: '#stack', label: copy.nav.stack },
    { href: '#experience', label: copy.nav.experience },
    { href: '#contact', label: copy.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-sky-400 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
      >
        {copy.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-zinc-100"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 font-mono text-xs font-semibold text-zinc-100 transition-colors group-hover:border-sky-400/50 group-hover:text-sky-300">
            {PROFILE.initials}
          </span>
          <span className="hidden whitespace-nowrap sm:inline">{PROFILE.name}</span>
          <span className="hidden whitespace-nowrap font-mono text-xs text-zinc-500 lg:inline">
            / engineer
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a Español'}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 font-mono text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <span className={locale === 'es' ? 'text-sky-400' : 'text-zinc-500'}>ES</span>
            <span className="text-zinc-600">/</span>
            <span className={locale === 'en' ? 'text-sky-400' : 'text-zinc-500'}>EN</span>
          </button>

          <a
            href="#contact"
            className="hidden h-8 items-center rounded-md bg-zinc-100 px-3 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white sm:inline-flex"
          >
            {copy.hero.ctaSecondary}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors hover:text-zinc-100 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-zinc-800/80 bg-[#09090B] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
