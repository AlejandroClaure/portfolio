import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Globe, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { UI_COPY } from '../../data/ui';
import { useLocale } from '../../context/LocaleContext';
import { useReveal } from '../../hooks/useReveal';

export function Contact() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const [copied, setCopied] = useState(false);
  const { ref, visible } = useReveal<HTMLElement>();

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  const channels = [
    {
      name: 'GitHub',
      handle: 'github.com/AlejandroClaure',
      href: PROFILE.github,
      icon: Github,
    },
    {
      name: 'LinkedIn',
      handle: 'in/alejandro-claure',
      href: PROFILE.linkedin,
      icon: Linkedin,
    },
    {
      name: 'Hinovera Studio',
      handle: 'hinoverastudio.com',
      href: PROFILE.website,
      icon: Globe,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} py-20 sm:py-28`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114] p-7 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-64 w-96 rounded-full bg-sky-500/10 blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-wider text-sky-400 uppercase">
                {copy.contact.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-zinc-50 sm:text-4xl">
                {copy.contact.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {copy.contact.subtitle}
              </p>

              {/* Hybrid positioning pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {copy.contact.hybridTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Zero-friction email actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      {copy.contact.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      {copy.contact.copyEmail}
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800"
                >
                  <Mail className="h-4 w-4 text-sky-400" />
                  {copy.contact.sendEmail}
                </a>
              </div>

              <p className="mt-4 font-mono text-xs text-zinc-500">
                {PROFILE.email} · {copy.contact.responseNote}
              </p>
            </div>

            {/* Direct social links */}
            <div className="space-y-3 lg:col-span-5">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.name}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-zinc-800/90 bg-[#0B0B0E] px-4 py-3.5 transition-colors hover:border-sky-500/40 hover:bg-zinc-900/80"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors group-hover:border-sky-500/30 group-hover:text-sky-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-zinc-100">{channel.name}</div>
                        <div className="font-mono text-xs text-zinc-500">{channel.handle}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
