import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { getSiteUrl, site } from '@/content/site';
import { LogoMark } from '@/components/layout/Logo';
import './globals.css';

const sans = Geist({ subsets: ['latin'], variable: '--ff-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--ff-mono', display: 'swap' });

const siteUrl = getSiteUrl();
const title = `${site.name} | ${site.role}`;
const description = `Portfolio of ${site.name}, ${site.role.toLowerCase()} and CS undergrad at ${site.education.school}, Hyderabad. React, Node.js, Java and Agentic AI projects.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  applicationName: `${site.name} Portfolio`,
  keywords: [site.name, 'Full Stack Developer', 'Java', 'React', 'Next.js', 'Node.js', 'Portfolio', 'VNR VJIET', 'Hyderabad'],
  authors: [{ name: site.name, url: site.links.github }],
  creator: site.name,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: `${site.name} Portfolio`,
    title,
    description,
  },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = {
  themeColor: '#09090b',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: site.education.schoolFull },
  sameAs: [site.links.github, site.links.linkedin],
  knowsAbout: site.skills.flatMap((g) => g.items),
};

const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-seen')}else{sessionStorage.setItem('intro-seen','1')}}catch(e){document.documentElement.classList.add('intro-seen')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before paint: show the intro only once per session and never for reduced motion. */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <div className="intro" aria-hidden="true">
          <div className="intro-inner">
            <LogoMark />
            <p className="intro-name">{site.name}</p>
            <div className="intro-bar" />
          </div>
        </div>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
