'use client';

import { ArrowUpRight, Lightbulb, Target, Wrench, CheckCircle2, RefreshCw } from 'lucide-react';
import type { Project } from '@portfolio/content';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@portfolio/ui';
import { GitHubIcon } from '@/components/layout/Icons';

type Props = Pick<Project, 'title' | 'tags' | 'demoUrl' | 'repoUrl' | 'caseStudy'>;

function Block({ icon: Icon, title, children }: { icon: typeof Target; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-2.5 flex items-center gap-2 text-sm font-medium text-fg">
        <Icon className="size-4 text-accent" aria-hidden="true" /> {title}
      </h3>
      <div className="text-sm leading-relaxed text-fg-muted">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyDialog({ title, tags, demoUrl, repoUrl, caseStudy: cs }: Props) {
  return (
    <Dialog>
      <DialogTrigger className="btn btn-primary px-4 py-2" data-magnetic>
        Case study
        <span className="sr-only"> for {title}</span>
      </DialogTrigger>
      <DialogContent className="max-h-[88svh] overflow-y-auto">
        <DialogHeader>
          <p className="font-mono text-xs text-accent">
            {[cs.role, cs.duration, cs.teamSize].filter(Boolean).join(' · ')}
          </p>
          <DialogTitle>{cs.title}</DialogTitle>
          <DialogDescription>{cs.subtitle}</DialogDescription>
        </DialogHeader>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {tags.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 space-y-7">
          <Block icon={Target} title="The problem">
            <p>{cs.challenge}</p>
          </Block>
          <Block icon={Lightbulb} title="Approach">
            <p>{cs.approach}</p>
          </Block>
          <Block icon={Wrench} title="What I built">
            <p>{cs.solution}</p>
          </Block>
          <Block icon={CheckCircle2} title="Highlights">
            <List items={cs.highlights} />
          </Block>
          {cs.learnings.length > 0 && (
            <Block icon={Lightbulb} title="What I learned">
              <List items={cs.learnings} />
            </Block>
          )}
          {cs.nextSteps.length > 0 && (
            <Block icon={RefreshCw} title="What's next">
              <List items={cs.nextSteps} />
            </Block>
          )}
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-line pt-6">
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-4 py-2">
              <GitHubIcon className="size-4" /> Source code
            </a>
          )}
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-4 py-2">
              Live demo <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
