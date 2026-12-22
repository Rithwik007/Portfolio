import { GraduationCap, Sparkles, Briefcase, Trophy, BookOpen } from 'lucide-react';
import { site } from '@/content/site';
import { SectionHeader } from './SectionHeader';
import { CountUp } from './CountUp';

export function About() {
  const edu = site.education;

  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeader index="01" label="About" title="Who I am" />

      <div className="grid gap-4 md:grid-cols-3">
        <article className="card reveal p-8 md:col-span-2">
          <p className="mb-5 font-mono text-xs tracking-wider text-fg-subtle uppercase">Bio</p>
          <p className="text-xl leading-snug font-medium text-fg sm:text-2xl">
            I like building software that is fast, useful and a little bit delightful.
          </p>
          <p className="mt-5 leading-relaxed text-fg-muted">
            I&apos;m a {edu.current} Computer Science student at {edu.school} (CGPA {edu.cgpa}). I build full-stack apps
            with React, Node.js, Express and MongoDB, write Java and Python for problem solving, and automate real
            workflows with n8n and Gemini. I&apos;m looking for an internship where I can contribute to production
            systems and keep growing.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3 py-1 text-xs text-accent">
            <Sparkles className="size-3.5" aria-hidden="true" /> Currently exploring Agentic AI systems
          </p>
        </article>

        <article className="card reveal p-8">
          <Briefcase className="mb-5 size-5 text-accent" aria-hidden="true" />
          <p className="mb-2 font-mono text-xs tracking-wider text-fg-subtle uppercase">Status</p>
          <p className="flex items-center gap-2 font-medium text-fg">
            <span className="size-2 animate-pulse-dot rounded-full bg-success" aria-hidden="true" /> Open to work
          </p>
          <p className="mt-3 text-sm leading-relaxed text-fg-muted">{site.availability}.</p>
          <p className="mt-6 border-t border-line pt-5 text-sm text-fg-muted">📍 {site.location}</p>
        </article>

        <article className="card reveal p-8">
          <GraduationCap className="mb-5 size-5 text-accent" aria-hidden="true" />
          <p className="mb-2 font-mono text-xs tracking-wider text-fg-subtle uppercase">Education</p>
          <h3 className="font-medium text-fg">{edu.school}</h3>
          <p className="mt-1 text-sm text-fg-muted">{edu.degree}</p>
          <p className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-md border border-line bg-bg-elevated px-2.5 py-1 font-mono text-xs text-fg-muted">
              {edu.start} – {edu.end} · {edu.current}
            </span>
            <span className="rounded-md border border-accent/25 bg-accent-soft px-2.5 py-1 font-mono text-xs text-accent">
              CGPA {edu.cgpa}
            </span>
          </p>
        </article>

        <article className="card reveal p-8 md:col-span-2">
          <p className="mb-6 font-mono text-xs tracking-wider text-fg-subtle uppercase">By the numbers</p>
          <dl className="grid grid-cols-3 gap-6">
            {site.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-xs text-fg-subtle sm:text-sm">{s.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="card reveal p-8 md:col-span-2">
          <Trophy className="mb-5 size-5 text-accent" aria-hidden="true" />
          <p className="mb-4 font-mono text-xs tracking-wider text-fg-subtle uppercase">Competitive programming</p>
          <ul className="space-y-2.5 text-sm leading-relaxed text-fg-muted">
            {site.competitive.map((c) => (
              <li key={c} className="flex gap-2.5">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </article>

        <article className="card reveal p-8">
          <BookOpen className="mb-5 size-5 text-accent" aria-hidden="true" />
          <p className="mb-4 font-mono text-xs tracking-wider text-fg-subtle uppercase">Training</p>
          <ul className="space-y-2.5 text-sm text-fg-muted">
            {site.training.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
