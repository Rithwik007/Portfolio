/**
 * Single source of truth for personal details. Used by the UI, SEO metadata,
 * JSON-LD and the AI assistant's system prompt, so nothing drifts out of sync.
 */
export const site = {
  name: 'Rithwik Racharla',
  shortName: 'RR',
  role: 'Full Stack Developer',
  roles: ['Full Stack Developer', 'MERN Stack Developer', 'Java Developer', 'AI Automation Builder'],
  tagline:
    'CS undergrad at VNR VJIET building full-stack MERN apps and AI automations, with 300+ DSA problems solved.',
  objective:
    'Seeking a Software Engineering internship to contribute to production systems and grow technical depth through hands-on problem-solving in a collaborative team.',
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
    cgpa: '8.93',
  },
  availability: 'Open to Software Engineering internships',
  interests: ['Data structures & algorithms', 'Full-stack web', 'Agentic AI & automation'],
  stats: [
    { value: '8.93', label: 'CGPA (out of 10)' },
    { value: '300+', label: 'DSA problems solved' },
    { value: '3', label: 'Shipped projects' },
  ],
  competitive: [
    'Solved 300+ DSA problems across LeetCode (100+), Codeforces and SmartInterviews.',
    'Active participant in weekly and biweekly coding contests.',
  ],
  training: ['MERN Stack Development', 'Agentic AI Industrial Training', 'Data Structures & Algorithms, SmartInterviews (ongoing)'],
  skills: [
    { group: 'Languages', items: ['Java', 'Python', 'C', 'JavaScript'] },
    { group: 'Web Development', items: ['React.js', 'Node.js', 'Express.js', 'HTML', 'CSS', 'REST API Design'] },
    { group: 'Databases & Core', items: ['MongoDB', 'MySQL', 'Data Structures & Algorithms', 'OOP', 'Operating Systems'] },
    { group: 'Tools & AI', items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'n8n', 'Gemini API', 'LangChain'] },
  ],
} as const;

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!fromEnv) return 'http://localhost:3000';
  const url = fromEnv.startsWith('http') ? fromEnv : `https://${fromEnv}`;
  return url.replace(/\/+$/, '');
}
