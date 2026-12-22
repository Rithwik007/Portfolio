export function SectionHeader({ index, label, title, intro }: { index: string; label: string; title: string; intro?: string }) {
  return (
    <div className="reveal mb-12 max-w-2xl">
      <p className="section-label">
        {index} / {label}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-fg-muted">{intro}</p>}
    </div>
  );
}
