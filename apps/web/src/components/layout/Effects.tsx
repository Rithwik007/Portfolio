'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

const INTERACTIVE = 'a, button, [role="button"], summary, label, [data-cursor]';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_/[]{}=+*#';
const NAV_OFFSET = -96;

declare global {
  interface Window {
    __scrollTo?: (target: string) => void;
  }
}

/**
 * Decode-style text animation. It edits the existing text node in place
 * (never replaces it), so React's DOM stays intact, and it always restores
 * the exact original text.
 */
function scramble(el: HTMLElement) {
  if (el.dataset.scrambling) return;
  const node = el.childNodes.length === 1 ? el.firstChild : null;
  if (!node || node.nodeType !== Node.TEXT_NODE) return;
  const original = node.nodeValue ?? '';
  el.dataset.scrambling = '1';
  el.style.minWidth = `${el.getBoundingClientRect().width}px`;

  const frames = 14;
  let frame = 0;
  const step = () => {
    frame += 1;
    const revealed = Math.floor((frame / frames) * original.length);
    node.nodeValue = original
      .split('')
      .map((ch, i) =>
        i < revealed || ch === ' ' ? ch : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
      )
      .join('');
    if (frame < frames) {
      setTimeout(step, 28);
    } else {
      node.nodeValue = original;
      el.style.minWidth = '';
      delete el.dataset.scrambling;
    }
  };
  step();
}

/**
 * All page-level effects in one place:
 * - smooth inertial scrolling (Lenis), heading word reveals
 * - custom cursor, card spotlights, magnetic buttons, 3D tilt, text scramble
 * Pointer effects run only on fine pointers. Everything is off for reduced motion.
 * No React state updates per frame: transforms and CSS variables are written directly.
 */
export function Effects() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // Scroll-level effects (all devices).
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;

    window.__scrollTo = (target) => {
      const el = target === '#top' ? document.body : document.querySelector<HTMLElement>(target);
      el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    };

    if (reduced) return;
    root.classList.add('fx');

    // Heading word reveal.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.4 },
    );
    document.querySelectorAll('[data-words]').forEach((el) => io.observe(el));

    // Smooth inertial scroll. Touch keeps native scrolling.
    const lenis = new Lenis({
      lerp: 0.1,
      anchors: { offset: NAV_OFFSET },
      // Let modals (which lock body scroll) and scrollable panels scroll natively.
      prevent: (node) =>
        document.body.hasAttribute('data-scroll-locked') || !!node.closest?.('[role="dialog"], [data-lenis-prevent]'),
    });
    window.__scrollTo = (target) => lenis.scrollTo(target === '#top' ? 0 : target, { offset: NAV_OFFSET });

    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      io.disconnect();
      root.classList.remove('fx');
    };
  }, []);

  // Pointer effects (mouse / trackpad only).
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;
    const root = document.documentElement;

    let mx = -100, my = -100; // pointer
    let rx = -100, ry = -100; // ring (eased)
    let raf = 0;
    let shown = false;
    let card: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const setVisible = (v: boolean) => {
      dot.style.opacity = ring.style.opacity = v ? '1' : '0';
    };

    const tick = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(mx - rx) + Math.abs(my - ry) > 0.1 ? requestAnimationFrame(tick) : 0;
    };

    const resetTilt = (el: HTMLElement | null) => {
      if (!el) return;
      el.removeAttribute('data-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        rx = mx;
        ry = my;
        root.classList.add('has-cursor');
        setVisible(true);
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      root.style.setProperty('--mx', `${mx}px`);
      root.style.setProperty('--my', `${my}px`);

      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--cx', `${mx - r.left}px`);
        card.style.setProperty('--cy', `${my - r.top}px`);
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        magnet.style.transform = `translate(${(mx - (r.left + r.width / 2)) * 0.25}px, ${(my - (r.top + r.height / 2)) * 0.35}px)`;
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (mx - r.left) / r.width - 0.5; // -0.5 … 0.5
        const py = (my - r.top) / r.height - 0.5;
        tilt.setAttribute('data-tilting', '');
        tilt.style.setProperty('--ry', `${px * 6}deg`);
        tilt.style.setProperty('--rx', `${-py * 6}deg`);
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as Element;
      card = t.closest<HTMLElement>('.card');

      const nextMagnet = t.closest<HTMLElement>('[data-magnetic]');
      if (magnet && magnet !== nextMagnet) magnet.style.transform = '';
      magnet = nextMagnet;

      const nextTilt = t.closest<HTMLElement>('[data-tilt]');
      if (tilt !== nextTilt) resetTilt(tilt);
      tilt = nextTilt;

      const scr = t.closest<HTMLElement>('[data-scramble]');
      if (scr && !scr.contains(e.relatedTarget as Node | null)) scramble(scr);

      const hit = t.closest<HTMLElement>(INTERACTIVE);
      const text = hit?.dataset.cursor;
      if (text) {
        label.textContent = text;
        ring.dataset.state = 'label';
      } else {
        ring.dataset.state = hit ? 'hover' : '';
      }
    };

    const onDown = () => (ring.dataset.pressed = 'true');
    const onUp = () => (ring.dataset.pressed = 'false');

    const onClick = (e: MouseEvent) => {
      const ripple = document.createElement('span');
      ripple.className = 'cursor-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
      document.body.appendChild(ripple);
    };

    const onLeave = () => {
      shown = false;
      setVisible(false);
      resetTilt(tilt);
      root.classList.remove('has-cursor');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('click', onClick);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      root.classList.remove('has-cursor');
    };
  }, []);

  return (
    <>
      <div className="page-bg" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} aria-hidden="true">
        <span ref={labelRef} className="cursor-label" />
      </div>
    </>
  );
}
