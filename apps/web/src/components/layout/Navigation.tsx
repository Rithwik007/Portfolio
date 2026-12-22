'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight, Command } from 'lucide-react';
import { cn } from '@portfolio/ui';
import { site } from '@/content/site';
import { Logo } from './Logo';

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Navigation() {
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < window.innerHeight * 0.5) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Mobile menu: close on Escape or a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !toggleRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Main"
        className={cn(
          'flex w-full items-center justify-between rounded-full border py-2 transition-[max-width,padding,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
          scrolled || open
            ? 'max-w-3xl border-line bg-bg/75 px-2 shadow-[0_8px_32px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl'
            : 'max-w-6xl border-transparent bg-transparent px-2 sm:px-4',
        )}
      >
        <a href="#hero" className="rounded-xl" aria-label={`${site.name}, back to top`}>
          <Logo compact={scrolled} />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm transition-colors duration-200',
                  active === l.id ? 'bg-surface-hover text-fg' : 'text-fg-muted hover:text-fg',
                )}
                data-scramble
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
            className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-2 font-mono text-xs text-fg-subtle transition-colors hover:border-line-strong hover:text-fg lg:inline-flex"
            aria-label="Open command menu (Ctrl+K)"
            aria-keyshortcuts="Control+K Meta+K"
          >
            <Command className="size-3.5" aria-hidden="true" /> K
          </button>
          <a href={site.resume} target="_blank" rel="noopener" className="btn btn-primary hidden px-4 py-2 sm:inline-flex" data-magnetic>
            Resume <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="absolute top-[4.5rem] right-4 left-4 rounded-2xl border border-line bg-bg/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base text-fg-muted transition-colors hover:bg-surface hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a href={site.resume} target="_blank" rel="noopener" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Resume <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
