'use client';

import { useMemo, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  ArrowUpRight,
  Bot,
  Copy,
  CornerDownLeft,
  FileText,
  FolderGit2,
  Hash,
  Home,
  Mail,
  Search,
} from 'lucide-react';
import { cn } from '@portfolio/ui';
import { site } from '@/content/site';
import { gmailComposeUrl } from '@/lib/mail';
import { GitHubIcon, LinkedInIcon } from '@/components/layout/Icons';

export type CommandProject = { title: string; demoUrl?: string; repoUrl?: string };

type Item = {
  id: string;
  group: 'Navigate' | 'Actions' | 'Projects' | 'Links';
  label: string;
  hint?: string;
  icon: React.ComponentType<{ className?: string }>;
  run: () => void | Promise<void>;
  keywords?: string;
};

const openUrl = (url: string): void => {
  window.open(url, '_blank', 'noopener,noreferrer');
};
const go = (target: string) => window.__scrollTo?.(target);

export function CommandPalette({
  open,
  onOpenChange,
  projects,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projects: CommandProject[];
}) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<Item[]>(
    () => [
      { id: 'top', group: 'Navigate', label: 'Home', icon: Home, run: () => go('#top'), keywords: 'top hero start' },
      { id: 'about', group: 'Navigate', label: 'About', icon: Hash, run: () => go('#about'), keywords: 'bio education cgpa' },
      { id: 'skills', group: 'Navigate', label: 'Skills', icon: Hash, run: () => go('#skills'), keywords: 'stack tech' },
      { id: 'projects', group: 'Navigate', label: 'Projects', icon: Hash, run: () => go('#projects'), keywords: 'work' },
      { id: 'contact', group: 'Navigate', label: 'Contact', icon: Hash, run: () => go('#contact'), keywords: 'hire email' },
      {
        id: 'ask',
        group: 'Actions',
        label: 'Ask the AI assistant',
        icon: Bot,
        run: () => window.dispatchEvent(new Event('open-assistant')),
        keywords: 'chat bot question',
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        hint: site.email,
        icon: Copy,
        run: async () => {
          await navigator.clipboard.writeText(site.email);
          setToast('Email copied to clipboard');
        },
        keywords: 'mail clipboard',
      },
      { id: 'gmail', group: 'Actions', label: 'Email me in Gmail', icon: Mail, run: () => openUrl(gmailComposeUrl(site.email)), keywords: 'mail hire' },
      { id: 'resume', group: 'Actions', label: 'Open resume', icon: FileText, run: () => openUrl(site.resume), keywords: 'cv pdf' },
      ...projects.flatMap<Item>((p) => [
        ...(p.demoUrl
          ? [{ id: `${p.title}-demo`, group: 'Projects' as const, label: `${p.title}: live demo`, icon: ArrowUpRight, run: () => openUrl(p.demoUrl!) }]
          : []),
        ...(p.repoUrl
          ? [{ id: `${p.title}-repo`, group: 'Projects' as const, label: `${p.title}: source code`, icon: FolderGit2, run: () => openUrl(p.repoUrl!) }]
          : []),
      ]),
      { id: 'github', group: 'Links', label: 'GitHub', hint: 'Rithwik007', icon: GitHubIcon, run: () => openUrl(site.links.github) },
      { id: 'linkedin', group: 'Links', label: 'LinkedIn', icon: LinkedInIcon, run: () => openUrl(site.links.linkedin) },
    ],
    [projects],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.group} ${i.keywords ?? ''} ${i.hint ?? ''}`.toLowerCase().includes(q));
  }, [items, query]);

  const select = async (item: Item | undefined) => {
    if (!item) return;
    await item.run();
    if (item.id !== 'copy-email') onOpenChange(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + filtered.length) % Math.max(filtered.length, 1);
      setActive(next);
      listRef.current?.querySelector(`[data-index="${next}"]`)?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      void select(filtered[active]);
    }
  };

  let lastGroup = '';

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) {
          setQuery('');
          setActive(0);
          setToast('');
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          onKeyDown={onKeyDown}
          className="fixed top-[14vh] left-1/2 z-[80] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-line bg-bg-elevated/95 shadow-[0_24px_80px_-12px_rgb(0_0_0/0.9)] backdrop-blur-xl duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          <Dialog.Title className="sr-only">Command menu</Dialog.Title>
          <Dialog.Description className="sr-only">
            Type to filter. Use the arrow keys to choose and Enter to run.
          </Dialog.Description>

          <div className="flex items-center gap-3 border-b border-line px-4">
            <Search className="size-4 shrink-0 text-fg-subtle" aria-hidden="true" />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              placeholder="Search sections, projects, actions…"
              className="h-14 w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-subtle"
              role="combobox"
              aria-expanded="true"
              aria-controls="cmdk-list"
              aria-activedescendant={filtered[active] ? `cmdk-${filtered[active].id}` : undefined}
              aria-label="Search commands"
            />
            <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle">ESC</kbd>
          </div>

          <div ref={listRef} id="cmdk-list" role="listbox" aria-label="Commands" className="max-h-[min(420px,60svh)] overflow-y-auto p-2" data-lenis-prevent>
            {filtered.length === 0 && <p className="px-3 py-8 text-center text-sm text-fg-subtle">No results for &ldquo;{query}&rdquo;</p>}
            {filtered.map((item, i) => {
              const header = item.group !== lastGroup;
              lastGroup = item.group;
              const Icon = item.icon;
              return (
                <div key={item.id}>
                  {header && (
                    <p className="px-3 pt-3 pb-1.5 font-mono text-[10px] tracking-widest text-fg-subtle uppercase">{item.group}</p>
                  )}
                  <div
                    id={`cmdk-${item.id}`}
                    role="option"
                    aria-selected={i === active}
                    data-index={i}
                    onMouseMove={() => setActive(i)}
                    onClick={() => void select(item)}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors',
                      i === active ? 'bg-surface-hover text-fg' : 'text-fg-muted',
                    )}
                  >
                    <Icon className={cn('size-4 shrink-0', i === active ? 'text-accent' : 'text-fg-subtle')} />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.hint && <span className="hidden font-mono text-xs text-fg-subtle sm:inline">{item.hint}</span>}
                    {i === active && <CornerDownLeft className="size-3.5 text-fg-subtle" aria-hidden="true" />}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[10px] text-fg-subtle">
            <span aria-live="polite">{toast || '↑↓ navigate · ↵ select'}</span>
            <span>Ctrl / ⌘ + K</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
