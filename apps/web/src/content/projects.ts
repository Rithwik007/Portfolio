import { projectsSchema, type ProjectInput } from '@portfolio/content';

/*
 * Stacks below match each project's actual repository.
 * Only verifiable statements are listed as highlights. Add real numbers
 * (users, latency, etc.) here once you have measured them.
 */
const raw: ProjectInput[] = [
  {
    id: 'habit-tracker',
    title: 'Habit Tracker',
    kind: 'Full-stack web app',
    description:
      'Daily checklists and a monthly calendar grid with streaks, a Pomodoro timer, live weather and analytics charts. Push notifications and scheduled jobs keep streaks alive.',
    tags: ['React 19', 'Vite', 'Express', 'MongoDB', 'Firebase Auth', 'Recharts'],
    image: '/habit_tracker.webp',
    imageAlt: 'Habit Tracker dashboard showing a monthly habit grid and progress charts',
    demoUrl: 'https://habit-tracker-web2.vercel.app/',
    repoUrl: 'https://github.com/Rithwik007/habit-tracker-web2',
    featured: true,
    order: 1,
    caseStudy: {
      title: 'Habit Tracker',
      subtitle: 'Turning daily discipline into something people want to open every day',
      role: 'Solo full-stack developer',
      duration: '3 weeks',
      teamSize: 'Solo',
      challenge:
        'Most habit apps are either a bare checklist or an overloaded dashboard. The goal was a tracker that is quick to use every day but still shows meaningful progress over a month.',
      approach:
        'Designed the data model around daily check-ins so streaks and monthly stats can be computed cheaply. Used Firebase for authentication and an Express + MongoDB API for habit data, with a React 19 + Vite frontend.',
      solution:
        'Built a monthly calendar grid, daily checklist, Pomodoro timer and weather widget, with Recharts analytics. Added web-push notifications and node-cron jobs for reminders, guarded against duplicate notifications.',
      highlights: [
        'Deployed to production on Vercel with a separate Express API',
        'Push-notification reminders scheduled with cron jobs',
        'Wrote a migration script to move user data without losing streaks',
      ],
      learnings: [
        'Auth middleware needs clear fallbacks so a token edge case never locks users out.',
        'Moving data between databases needs careful index planning.',
      ],
      nextSteps: [
        'Predict burnout from completion patterns and suggest lighter days.',
        'Let users tune how persistent reminders are.',
      ],
    },
  },
  {
    id: 'library-management',
    title: 'Library Management System',
    kind: 'Full-stack web app',
    description:
      'A digital system for the VNR VJIET department library with role-based access for admins, faculty and students. It covers borrowing, returns and fines through a JWT-secured REST API.',
    tags: ['Node.js', 'Express', 'MongoDB Atlas', 'Mongoose', 'JWT', 'JavaScript'],
    image: '/library_mgmt.webp',
    imageAlt: 'Library Management System dashboard listing books and borrowing activity',
    demoUrl: 'https://library-management-frontend-ten-tan.vercel.app/',
    repoUrl: 'https://github.com/Rithwik007/Library-Management',
    featured: true,
    order: 2,
    caseStudy: {
      title: 'Department Library Management System',
      subtitle: 'Moving a department library from spreadsheets to a web app',
      role: 'System architect & backend developer',
      duration: '4 weeks',
      teamSize: 'Solo',
      challenge:
        'The department library tracked books and borrowing by hand. It needed one system where admins, faculty and students each see only what their role allows.',
      approach:
        'Modelled users, books and transactions in MongoDB with Mongoose and designed a REST API with role-based access control on JWTs. Due dates and fines are calculated in Indian Standard Time so they are always correct.',
      solution:
        'Used atomic MongoDB updates ($inc) to keep stock counts consistent when several people borrow at once. Each role gets its own dashboard: admins see all books, users and logs, faculty can borrow for 14 days, students can read in the library.',
      highlights: [
        'Role-based access control for three user types',
        'Atomic stock updates that prevent double-issuing a book',
        'Automatic due-date and fine calculation',
      ],
      learnings: [
        'Counter updates must be atomic whenever several users act at the same time.',
        'Client and server must agree on one date and time standard.',
      ],
      nextSteps: [
        'Barcode scanning for faster mobile checkout.',
        'Email availability reports for faculty.',
      ],
    },
  },
];

// Validated at build time (this module only runs on the server).
export const projects = projectsSchema.parse(raw).sort((a, b) => a.order - b.order);
