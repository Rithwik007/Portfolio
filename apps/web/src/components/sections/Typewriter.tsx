'use client';

import { useEffect, useState } from 'react';

/**
 * Types and deletes each word in turn, pausing on the full word.
 * The server render shows the first word in full, so there is no layout
 * shift and no-JS / reduced-motion users still see real text.
 */
export function Typewriter({ words }: { words: readonly string[] }) {
  const [text, setText] = useState(words[0] ?? '');

  useEffect(() => {
    if (words.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let w = 0;
    let i = words[0]!.length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const word = words[w]!;
      if (deleting) {
        i -= 1;
        setText(word.slice(0, i));
        if (i === 0) {
          deleting = false;
          w = (w + 1) % words.length;
          timer = setTimeout(step, 350);
          return;
        }
        timer = setTimeout(step, 35);
      } else {
        i += 1;
        setText(word.slice(0, i));
        if (i === word.length) {
          deleting = true;
          timer = setTimeout(step, 2200); // pause on the finished word
          return;
        }
        timer = setTimeout(step, 70);
      }
    };

    timer = setTimeout(step, 2200);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span className="inline-flex items-center">
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">{text}</span>
      <span aria-hidden="true" className="ml-0.5 inline-block h-[1.1em] w-[2px] animate-blink bg-accent" />
    </span>
  );
}
