import { Mail } from 'lucide-react';
import { site } from '@/content/site';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { gmailComposeUrl } from '@/lib/mail';

const nav = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-fg">{site.name}</p>
          <p className="mt-1 text-sm text-fg-subtle">
            {site.role} · {site.location}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-fg-muted transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.resume} target="_blank" rel="noopener" className="text-fg-muted transition-colors hover:text-fg">
                Resume
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex gap-2">
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub (opens in a new tab)">
            <GitHubIcon className="size-[18px]" />
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn (opens in a new tab)">
            <LinkedInIcon className="size-[18px]" />
          </a>
          <a href={gmailComposeUrl(site.email)} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`Email ${site.email} in Gmail (opens in a new tab)`}>
            <Mail className="size-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-line px-6 py-6 text-xs text-fg-subtle">
        © {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind CSS.
      </div>
    </footer>
  );
}
