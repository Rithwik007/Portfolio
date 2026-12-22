import { Fragment } from 'react';

export function SectionHeader({ index, label, title, intro }: { index: string; label: string; title: string; intro?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="section-label reveal">
        <span data-scramble>{`${index} / ${label}`}</span>
      </p>
      <h2 data-words className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">
        {title.split(' ').map((word, i) => (
          <Fragment key={i}>
            <span style={{ '--w': i } as React.CSSProperties}>{word}</span>{' '}
          </Fragment>
        ))}
      </h2>
      {intro && <p className="reveal mt-4 text-base leading-relaxed text-fg-muted">{intro}</p>}
    </div>
  );
}
