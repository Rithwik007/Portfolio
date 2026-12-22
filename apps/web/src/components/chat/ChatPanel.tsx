'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Bot, LoaderCircle, RotateCcw } from 'lucide-react';
import { CHAT_LIMITS } from '@portfolio/content/limits';
import { cn } from '@portfolio/ui';

type Msg = { role: 'user' | 'assistant'; content: string; error?: boolean };

const GREETING: Msg = {
  role: 'assistant',
  content: "Hi! I'm Rithwik's AI assistant. Ask me about projects, skills, education or availability.",
};
const SUGGESTIONS = ['What projects has Rithwik built?', 'Is Rithwik open to internships?', "What's the tech stack?"];

export function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string) {
    const content = text.trim().slice(0, CHAT_LIMITS.maxChars);
    if (!content || busy) return;

    const history = [...messages.filter((m) => m !== GREETING && !m.error), { role: 'user' as const, content }];
    setMessages((m) => [...m, { role: 'user', content }, { role: 'assistant', content: '' }]);
    setInput('');
    setBusy(true);

    const update = (fn: (last: Msg) => Msg) =>
      setMessages((m) => [...m.slice(0, -1), fn(m[m.length - 1]!)]);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.slice(-CHAT_LIMITS.maxMessages).map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error ?? 'The assistant is not available right now.');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        const snapshot = acc;
        update((last) => ({ ...last, content: snapshot }));
      }
      if (!acc.trim()) throw new Error('No response. Please try again.');
    } catch (err) {
      if (controller.signal.aborted) return;
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      update(() => ({ role: 'assistant', error: true, content: `${msg} You can also email rithwikracharla@gmail.com.` }));
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  const reset = () => {
    abortRef.current?.abort();
    setMessages([GREETING]);
    setBusy(false);
  };

  return (
    <div
      id="chat-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-title"
      hidden={!open}
      className="absolute right-0 bottom-20 flex h-[min(560px,calc(100svh-8rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-bg-elevated/95 shadow-2xl backdrop-blur-xl animate-in fade-in-0 slide-in-from-bottom-4 zoom-in-95"
    >
      <header className="flex items-center justify-between border-b border-line px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-accent">
            <Bot className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id="chat-title" className="text-sm font-medium text-fg">
              Ask about Rithwik
            </h2>
            <p className="text-xs text-fg-subtle">AI assistant · answers can be imperfect</p>
          </div>
        </div>
        <button type="button" onClick={reset} className="icon-btn size-8 border-transparent" aria-label="Start a new conversation">
          <RotateCcw className="size-4" aria-hidden="true" />
        </button>
      </header>

      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite" aria-busy={busy} data-lenis-prevent>
        {messages.map((m, i) => (
          <div key={i} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
            <p
              className={cn(
                'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap',
                m.role === 'user'
                  ? 'rounded-br-md bg-accent text-accent-fg'
                  : m.error
                    ? 'rounded-bl-md border border-danger/25 bg-danger/5 text-fg-muted'
                    : 'rounded-bl-md border border-line bg-surface text-fg',
              )}
            >
              {m.content ||
                (busy && i === messages.length - 1 ? (
                  <span className="inline-flex items-center gap-2 text-fg-subtle">
                    <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" /> Thinking…
                  </span>
                ) : null)}
            </p>
          </div>
        ))}

        {messages.length === 1 && (
          <ul className="flex flex-col items-start gap-2 pt-2" aria-label="Suggested questions">
            {SUGGESTIONS.map((s) => (
              <li key={s}>
                <button type="button" onClick={() => send(s)} className="chip text-left hover:border-accent/40 hover:text-fg">
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
        className="flex items-end gap-2 border-t border-line p-3"
      >
        <label htmlFor="chat-input" className="sr-only">
          Your question
        </label>
        <textarea
          id="chat-input"
          ref={inputRef}
          rows={1}
          value={input}
          maxLength={CHAT_LIMITS.maxChars}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              void send(input);
            }
          }}
          placeholder="Ask a question…"
          className="field max-h-32 min-h-11 resize-none py-2.5"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-fg transition-[transform,opacity] hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100"
          aria-label="Send question"
        >
          {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <ArrowUp className="size-4" aria-hidden="true" />}
        </button>
      </form>
    </div>
  );
}
