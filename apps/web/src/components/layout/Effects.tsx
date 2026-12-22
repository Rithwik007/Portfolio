'use client';

import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="button"], summary, label, [data-cursor]';

/**
 * Pointer effects: custom cursor (dot + trailing ring + click ripple),
 * a page spotlight, card spotlights and magnetic buttons.
 *
 * - Runs only on fine pointers (mouse/trackpad) with motion allowed.
 *   Touch and reduced-motion users get the native experience.
 * - One rAF loop, and only while something is still moving. No React state
 *   updates per frame; everything writes transforms and CSS variables directly.
 */
export function Effects() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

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

    const setVisible = (v: boolean) => {
      dot.style.opacity = ring.style.opacity = v ? '1' : '0';
    };

    const tick = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(mx - rx) + Math.abs(my - ry) > 0.1 ? requestAnimationFrame(tick) : 0;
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
        const dx = mx - (r.left + r.width / 2);
        const dy = my - (r.top + r.height / 2);
        magnet.style.transform = `translate(${dx * 0.25}px, ${dy * 0.35}px)`;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as Element;
      card = t.closest<HTMLElement>('.card');

      const nextMagnet = t.closest<HTMLElement>('[data-magnetic]');
      if (magnet && magnet !== nextMagnet) magnet.style.transform = '';
      magnet = nextMagnet;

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
