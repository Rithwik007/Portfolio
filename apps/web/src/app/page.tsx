import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { Effects } from '@/components/layout/Effects';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { ChatLauncher } from '@/components/chat/ChatLauncher';
import { CommandLauncher } from '@/components/command/CommandLauncher';
import { projects } from '@/content/projects';

export default function HomePage() {
  return (
    <>
      <Effects />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ChatLauncher />
      <CommandLauncher projects={projects.map(({ title, demoUrl, repoUrl }) => ({ title, demoUrl, repoUrl }))} />
    </>
  );
}
