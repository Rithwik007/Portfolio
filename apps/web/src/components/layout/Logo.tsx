import { cn } from '@portfolio/ui';

/** Monogram badge: gradient-bordered tile with "R" + mint "R", and a soft glow on hover. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'logo-mark relative inline-flex size-9 shrink-0 items-center justify-center rounded-xl font-mono text-[13px] font-bold tracking-tight',
        className,
      )}
    >
      <span className="text-fg">R</span>
      <span className="text-accent">R</span>
    </span>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="group flex items-center gap-2.5">
      <LogoMark />
      <span
        className={cn(
          'hidden font-mono text-sm font-medium text-fg transition-[opacity,max-width] duration-300 sm:inline-block',
          compact ? 'max-w-0 overflow-hidden opacity-0' : 'max-w-40 opacity-100',
        )}
      >
        rithwik<span className="animate-blink text-accent">_</span>
      </span>
    </span>
  );
}
