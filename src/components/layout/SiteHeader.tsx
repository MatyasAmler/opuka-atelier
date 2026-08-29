'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { Logo } from '@/components/brand/Logo';
import { Icon } from '@/components/brand/Icon';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { navItems } from '@/content/navigation';
import { site } from '@/content/site';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';
import { cn } from '@/lib/utils';

const t = getDictionary(defaultLocale);

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Navigace zavře menu a vrátí scroll.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    // Bez izolace pozadí by fokus z překryvu utekl na odkazy pod ním.
    // `inert` vyřadí obsah z pořadí fokusu i ze stromu pro čtečky naráz.
    const behind = [
      document.getElementById('obsah'),
      document.querySelector('footer'),
      ...document.querySelectorAll('[data-header-chrome]'),
    ].filter((el): el is HTMLElement => el instanceof HTMLElement);
    behind.forEach((el) => el.setAttribute('inert', ''));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      behind.forEach((el) => el.removeAttribute('inert'));
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      data-print="hide"
      className={cn(
        'sticky top-0 z-40 transition-colors duration-[--d-base]',
        scrolled
          ? 'border-rule border-b bg-[--c-overlay] backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      {/* Popisové pole — pás s lokalitami a kontaktem, jako hlavička výkresu. */}
      <div data-header-chrome className="border-rule/60 hidden border-b lg:block">
        <div className="container-opuka label-meta py-s2 flex items-center justify-between">
          <span>
            Kutná Hora <span className="text-rule-strong">·</span> Praha
          </span>
          <span className="gap-s5 flex items-center">
            <span>Restaurátorský ateliér od roku {site.founded}</span>
            <a href={`tel:${site.contact.phoneHref}`} className="link-rule text-ink">
              {site.contact.phone}
            </a>
          </span>
        </div>
      </div>

      <div
        data-header-chrome
        className="container-opuka gap-s5 py-s4 flex items-center justify-between"
      >
        <Link
          href="/"
          aria-label={`${site.name} — ${t.nav.home}`}
          className="text-ink shrink-0 focus-visible:outline-offset-4"
        >
          <Logo className="w-[132px] sm:w-[164px]" />
        </Link>

        <nav aria-label={t.nav.primary} className="gap-s5 hidden items-center lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'link-rule text-small py-s1',
                isActive(item.href) ? 'text-accent' : 'text-ink hover:text-accent',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="gap-s3 flex items-center">
          <ThemeToggle className="hidden sm:flex" />
          <Link
            href="/kontakt"
            className="bg-accent text-accent-ink hover:bg-accent-hover text-small px-s4 py-s2 hidden font-medium transition-colors duration-[--d-fast] lg:inline-flex"
          >
            {t.actions.inquiry}
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobilni-menu"
            className="border-field hover:border-accent flex size-9 items-center justify-center border transition-colors lg:hidden"
          >
            <span className="sr-only">{t.nav.open}</span>
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
              <path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="1.25" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobilní menu jako celoobrazovkový list, ne rozbalovací lišta. */}
      <div
        id="mobilni-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
        hidden={!open}
        className="bg-ground fixed inset-0 z-50 flex flex-col lg:hidden"
      >
        <div className="container-opuka py-s4 flex items-center justify-between">
          <Logo className="w-[132px]" />
          <div className="gap-s3 flex items-center">
            <ThemeToggle />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="border-field hover:border-accent flex size-9 items-center justify-center border"
            >
              <span className="sr-only">{t.nav.close}</span>
              <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.25" />
              </svg>
            </button>
          </div>
        </div>

        <nav
          aria-label={t.nav.primary}
          className="container-opuka scroll-thin pb-s8 flex-1 overflow-y-auto"
        >
          <ul className="border-rule border-t">
            {navItems.map((item, i) => (
              <li key={item.href} className="border-rule border-b">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'gap-s4 py-s4 flex items-baseline justify-between',
                    isActive(item.href) ? 'text-accent' : 'text-ink',
                  )}
                >
                  <span className="heading-3">{item.label}</span>
                  <span className="label-meta">{String(i + 1).padStart(2, '0')}</span>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/kontakt"
            className="bg-accent text-accent-ink mt-s6 gap-s2 px-s5 py-s4 flex items-center justify-center font-medium"
          >
            {t.actions.inquiry}
            <Icon name="sipka" className="size-4" />
          </Link>

          <div className="label-meta mt-s6 gap-s2 flex flex-col">
            <a href={`tel:${site.contact.phoneHref}`} className="link-rule text-ink">
              {site.contact.phone}
            </a>
            <a href={`mailto:${site.contact.email}`} className="link-rule text-ink">
              {site.contact.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
