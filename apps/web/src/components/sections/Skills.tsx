import { Code2, LayoutTemplate, Server, Wrench } from 'lucide-react';
import { site } from '@/content/site';
import { SectionHeader } from './SectionHeader';

const icons = [Code2, LayoutTemplate, Server, Wrench];

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeader index="02" label="Skills" title="Tools I build with" />
      <div className="grid gap-4 sm:grid-cols-2">
        {site.skills.map((group, i) => {
          const Icon = icons[i] ?? Code2;
          return (
            <article key={group.group} className="card reveal p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-line bg-bg-elevated text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-medium text-fg">{group.group}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <li key={s} className="chip hover:border-accent/40 hover:text-fg">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
