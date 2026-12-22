'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import type { CommandProject } from './CommandPalette';

// The palette's code is only downloaded the first time it is opened.
const CommandPalette = dynamic(() => import('./CommandPalette').then((m) => m.CommandPalette), { ssr: false });

export function CommandLauncher({ projects }: { projects: CommandProject[] }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const show = () => {
      setLoaded(true);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setLoaded(true);
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-palette', show);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-palette', show);
    };
  }, []);

  return loaded ? <CommandPalette open={open} onOpenChange={setOpen} projects={projects} /> : null;
}
