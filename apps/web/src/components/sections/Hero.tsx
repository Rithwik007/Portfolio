import Image from 'next/image';
import { ArrowRight, MapPin, Mail } from 'lucide-react';
import { site } from '@/content/site';
import { GitHubIcon, LinkedInIcon } from '@/components/layout/Icons';
import { Typewriter } from './Typewriter';
import { gmailComposeUrl } from '@/lib/mail';

export function Hero() {
  const tech = site.skills.flatMap((g) => g.items);

  return (
    <section id="hero" className="relative flex min-h-[100svh] flex-col justify-center pt-28 pb-12">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1fr_auto]">
        <div className="flex flex-col items-start">
          <p
            className="enter mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-xs text-fg-muted backdrop-blur"
            style={{ '--i': 0 } as React.CSSProperties}
          >
            <span className="size-2 animate-pulse-dot rounded-full bg-success" aria-hidden="true" />
            Open to Software Engineering internships
          </p>

          <h1
            className="enter text-5xl leading-[1.02] font-semibold tracking-tighter text-fg sm:text-7xl lg:text-8xl"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            Rithwik{' '}
            <br />
            <span className="text-fg-subtle">Racharla</span>
            <span className="text-accent">.</span>
          </h1>

          <p
            className="enter mt-6 font-mono text-base text-fg-muted sm:text-lg"
            style={{ '--i': 2 } as React.CSSProperties}
          >
            <span className="text-accent">~/</span> <Typewriter words={site.roles} />
          </p>

          <p
            className="enter mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            {site.tagline}
          </p>

          <div className="enter mt-10 flex flex-wrap items-center gap-3" style={{ '--i': 4 } as React.CSSProperties}>
            <a href="#projects" className="btn btn-primary group" data-magnetic>
              View my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-ghost" data-magnetic>
              Get in touch
            </a>
            <div className="ml-1 flex items-center gap-2">
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile (opens in a new tab)">
                <GitHubIcon className="size-[18px]" />
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile (opens in a new tab)">
                <LinkedInIcon className="size-[18px]" />
              </a>
              <a href={gmailComposeUrl(site.email)} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`Email ${site.email} in Gmail (opens in a new tab)`}>
                <Mail className="size-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="enter relative mx-auto lg:mx-0" style={{ '--i': 2 } as React.CSSProperties}>
          <div className="absolute -inset-8 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
          <div className="card relative size-64 overflow-hidden rounded-[2rem] p-0 sm:size-80">
            <Image
              src="/profile.webp"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 640px) 320px, 256px"
              className="object-cover object-[center_12%] grayscale-[20%] transition duration-700 hover:scale-[1.03] hover:grayscale-0"
            />
          </div>
          <p className="absolute -bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-line bg-bg-elevated px-3 py-1.5 font-mono text-xs whitespace-nowrap text-fg-muted">
            <MapPin className="size-3.5 text-accent" aria-hidden="true" />
            {site.location}
          </p>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="marquee-mask mt-20 overflow-hidden border-y border-line py-4" aria-label="Technologies I work with">
        <ul className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {[...tech, ...tech].map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= tech.length ? true : undefined}
              className="font-mono text-sm whitespace-nowrap text-fg-subtle"
            >
              <span className="mr-10 text-accent/50">✦</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
