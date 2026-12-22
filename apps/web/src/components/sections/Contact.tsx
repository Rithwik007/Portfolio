import { Mail, ArrowUpRight } from 'lucide-react';
import { site } from '@/content/site';
import { GitHubIcon, LinkedInIcon } from '@/components/layout/Icons';
import { gmailComposeUrl } from '@/lib/mail';
import { SectionHeader } from './SectionHeader';
import { ContactForm } from './ContactForm';

const channels = [
  { href: gmailComposeUrl(site.email), label: 'Email · opens Gmail', value: site.email, Icon: Mail, external: true },
  { href: site.links.linkedin, label: 'LinkedIn', value: 'rithwik-racharla', Icon: LinkedInIcon, external: true },
  { href: site.links.github, label: 'GitHub', value: 'Rithwik007', Icon: GitHubIcon, external: true },
];

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeader
        index="04"
        label="Contact"
        title="Let's build something together"
        intro="Hiring for an internship, have a project in mind, or just want to talk code? My inbox is open and I usually reply within a day."
      />

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.3fr]">
        <ul className="flex flex-col gap-3">
          {channels.map(({ href, label, value, Icon, external }) => (
            <li key={label} className="reveal">
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="card group flex items-center gap-4 p-5 hover:bg-surface-hover"
              >
                <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-bg-elevated text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-xs tracking-wider text-fg-subtle uppercase">{label}</span>
                  <span className="block truncate text-fg">{value}</span>
                </span>
                <ArrowUpRight
                  className="size-5 text-fg-subtle transition-[transform,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
                {external && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>

        <div className="card reveal p-6 sm:p-8">
          <ContactForm email={site.email} />
        </div>
      </div>
    </section>
  );
}
