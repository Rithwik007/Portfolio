'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { cn } from '@portfolio/ui';

// The chat panel's code is only downloaded when someone first opens it.
const ChatPanel = dynamic(() => import('./ChatPanel').then((m) => m.ChatPanel), { ssr: false });

export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Lets other UI (e.g. the command menu) open the assistant.
  useEffect(() => {
    const openAssistant = () => {
      setLoaded(true);
      setOpen(true);
    };
    window.addEventListener('open-assistant', openAssistant);
    return () => window.removeEventListener('open-assistant', openAssistant);
  }, []);

  return (
    <div className="fixed right-5 bottom-5 z-[60] sm:right-6 sm:bottom-6">
      {loaded && <ChatPanel open={open} onClose={() => setOpen(false)} />}
      <button
        type="button"
        onClick={() => {
          setLoaded(true);
          setOpen((o) => !o);
        }}
        onPointerEnter={() => void import('./ChatPanel')}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? 'Close assistant' : 'Ask my AI assistant'}
        data-cursor={open ? undefined : 'Ask AI'}
        className={cn(
          'flex size-14 items-center justify-center rounded-full shadow-[0_8px_30px_-6px_rgb(94_234_212/0.5)] transition-[transform,background-color] duration-200 hover:scale-105 active:scale-95',
          open ? 'bg-surface-hover text-fg ring-1 ring-line-strong' : 'bg-accent text-accent-fg',
        )}
      >
        {open ? <X className="size-6" aria-hidden="true" /> : <MessageCircle className="size-6" aria-hidden="true" />}
      </button>
    </div>
  );
}
