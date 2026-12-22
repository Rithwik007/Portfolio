/**
 * Single source of truth for personal details. Used by the UI, SEO metadata,
 * JSON-LD and the AI assistant's system prompt, so nothing drifts out of sync.
 */
export const site = {
  name: 'Rithwik Racharla',
  shortName: 'RR',
  role: 'Full Stack Developer',
  roles: ['Full Stack Developer', 'Java Engineer', 'Agentic AI Builder', 'DSA Enthusiast'],
  tagline:
    'CS undergrad at VNR VJIET building full-stack web apps, solving hard DSA problems and exploring Agentic AI.',
  location: 'Hyderabad, India',
  email: 'rithwikracharla@gmail.com',
  resume: '/Rithwik_Racharla_Resume.pdf',
  links: {
    github: 'https://github.com/Rithwik007',
    linkedin: 'https://www.linkedin.com/in/rithwik-racharla-488064211',
  },
  education: {
    school: 'VNR VJIET',
    schoolFull: 'Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering & Technology',
    degree: 'B.Tech, Computer Science & Engineering',
    start: 2024,
    end: 2028,
    current: '3rd year',
  },
  availability: 'Open to internships, part-time roles and freelance projects',
  interests: ['Algorithms', 'Scalable systems', 'Agentic AI'],
  stats: [
    { value: '300+', label: 'DSA problems solved' },
    { value: '2', label: 'Live full-stack projects' },
    { value: '2028', label: 'Graduating' },
  ],
  skills: [
    { group: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML / CSS'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Recharts'] },
    { group: 'Backend & Data', items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Supabase', 'Firebase', 'JWT', 'REST APIs'] },
    { group: 'Tools & AI', items: ['Git & GitHub', 'Docker', 'AWS', 'Vercel', 'LLM APIs', 'Agentic AI'] },
  ],
} as const;

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!fromEnv) return 'http://localhost:3000';
  const url = fromEnv.startsWith('http') ? fromEnv : `https://${fromEnv}`;
  return url.replace(/\/+$/, '');
}
