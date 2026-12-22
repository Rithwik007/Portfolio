import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import { GitHubIcon } from '@/components/layout/Icons';
import { SectionHeader } from './SectionHeader';
import { CaseStudyDialog } from './CaseStudyDialog';
import { ChatMock } from './ChatMock';

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader index="03" label="Projects" title="Selected work" />
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group mb-12 inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-accent"
        >
          All projects on GitHub
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>

      <div className="flex flex-col gap-6">
        {projects.map((p, idx) => (
          <div key={p.id} className="reveal">
          <article data-tilt className="card grid overflow-hidden lg:grid-cols-2">
            <a
              href={p.demoUrl ?? p.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Visit"
              tabIndex={-1}
              aria-hidden="true"
              className={`group relative block aspect-[16/10] overflow-hidden border-line bg-bg-elevated ${
                idx % 2 === 1 ? 'lg:order-2 lg:border-l' : 'border-b lg:border-r lg:border-b-0'
              }`}
            >
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04]"
                />
              ) : (
                <ChatMock />
              )}
            </a>

            <div className="flex flex-col justify-center p-8 sm:p-10">
              <p className="font-mono text-xs text-fg-subtle">
                {String(idx + 1).padStart(2, '0')} · {p.kind}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-fg">
                <span data-scramble>{p.title}</span>
              </h3>
              <p className="mt-4 leading-relaxed text-fg-muted">{p.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {p.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CaseStudyDialog title={p.title} tags={p.tags} demoUrl={p.demoUrl} repoUrl={p.repoUrl} caseStudy={p.caseStudy} />
                {p.demoUrl && (
                  <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-4 py-2">
                    Live demo <ArrowUpRight className="size-4" aria-hidden="true" />
                    <span className="sr-only"> of {p.title} (opens in a new tab)</span>
                  </a>
                )}
                {p.repoUrl && (
                  <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${p.title} source code on GitHub (opens in a new tab)`}>
                    <GitHubIcon className="size-[18px]" />
                  </a>
                )}
              </div>
            </div>
          </article>
          </div>
        ))}

        <div className="reveal flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line-strong p-10 text-center">
          <p className="text-fg-muted">More projects are in progress.</p>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-4 py-2">
            <GitHubIcon className="size-4" /> Follow on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
