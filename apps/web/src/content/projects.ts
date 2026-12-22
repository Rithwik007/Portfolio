import { projectsSchema, type ProjectInput } from '@portfolio/content';

/*
 * Content mirrors the resume (apps/web/public/Rithwik_Racharla_Resume.pdf)
 * and each project's repository. Keep the two in sync when either changes.
 */
const raw: ProjectInput[] = [
  {
    id: 'habit-tracker',
    title: 'Habit Tracker',
    kind: 'Full-stack web app',
    description:
      'Habit tracking with flexible recurrence schedules (daily, weekly, custom) and automatic streak calculation, shown in a monthly grid and a Recharts dashboard that updates instantly after each check-in.',
    tags: ['React.js', 'Express', 'MongoDB', 'Recharts', 'CSS', 'Vercel'],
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
        'Most habit apps are either a bare checklist or an overloaded dashboard, and few handle habits that are not daily. The goal was a tracker that is quick to use every day, supports any schedule and still shows meaningful progress over a month.',
      approach:
        'MongoDB stores habit documents with timestamps, and the Express API computes streaks and completion states on the server, so the React client stays simple and always shows consistent numbers.',
      solution:
        'Built flexible recurrence schedules (daily, weekly, custom), automatic streak calculation, a monthly grid and a Recharts dashboard that updates instantly after each check-in. Deployed on Vercel.',
      highlights: [
        'Daily, weekly and custom recurrence schedules',
        'Server-side streak and completion calculation',
        'Monthly grid plus Recharts analytics with instant updates',
      ],
      learnings: [
        'Computing streaks on the server keeps every view consistent.',
        'Schedules other than "daily" need careful date handling around week and month edges.',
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
      'A library platform for VNR VJIET with role-based dashboards for admins, faculty and students. A transaction engine records borrowing and returns and calculates overdue fines, and Web Push notifications keep users updated.',
    tags: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Web Push'],
    image: '/library_mgmt.webp',
    imageAlt: 'Library Management System landing page for the VNR VJIET department library',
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
        'The department library tracked books and borrowing by hand. It needed one system where admins, faculty and students each see only what their role allows, with fines handled automatically.',
      approach:
        'Modelled users, books and transactions in MongoDB and designed a REST API with role-based access on JWTs. Every borrow and return is recorded as a transaction, so fines and history come from a single source of truth.',
      solution:
        'Built role-based dashboards for Admin, Faculty and Students, a transaction engine that calculates fines for overdue books, Web Push notifications through Service Workers, and a knowledge-request module that connects students and faculty.',
      highlights: [
        'Role-based dashboards for three user types',
        'Automatic overdue fine calculation with full transaction history',
        'Real-time notifications with the Web Push API and Service Workers',
        'Knowledge-request module between students and faculty',
      ],
      learnings: [
        'Counter updates must be atomic whenever several users act at the same time.',
        'Client and server must agree on one date and time standard.',
      ],
      nextSteps: ['Barcode scanning for faster mobile checkout.', 'Email availability reports for faculty.'],
    },
  },
  {
    id: 'rr-restaurant-assistant',
    title: 'RR Restaurant WhatsApp AI Assistant',
    kind: 'AI automation',
    description:
      'A WhatsApp assistant built with n8n and Google Gemini that takes food orders, checks inventory and answers FAQs. Google Sheets acts as a live database, and LangChain memory keeps conversations in context.',
    tags: ['n8n', 'Gemini API', 'WhatsApp API', 'Google Sheets', 'LangChain'],
    imageAlt: 'Illustration of a WhatsApp chat with the RR Restaurant assistant',
    repoUrl: 'https://github.com/Rithwik007/n8n_automation_usecase',
    featured: true,
    order: 3,
    caseStudy: {
      title: 'RR Restaurant WhatsApp AI Assistant',
      subtitle: 'Food ordering and support over WhatsApp, run by an AI agent',
      role: 'Automation & AI developer',
      teamSize: 'Solo',
      challenge:
        'A small restaurant gets orders and repeat questions on WhatsApp all day. Answering every message by hand is slow and orders get lost.',
      approach:
        'Built an n8n workflow triggered by incoming WhatsApp messages. A LangChain agent powered by Google Gemini follows the restaurant rules and calls Google Sheets tools for inventory, orders and FAQs.',
      solution:
        'Customers can place orders, check availability, ask FAQs and see order status in a normal WhatsApp chat. Orders and inventory live in Google Sheets, and buffer memory (the last 10 messages per user) keeps replies context-aware.',
      highlights: [
        'End-to-end ordering over WhatsApp with no app to install',
        'Google Sheets as a lightweight real-time database for orders and inventory',
        'Conversation memory for natural, context-aware replies',
      ],
      learnings: [
        'Clear tool descriptions matter as much as the prompt when an agent chooses actions.',
        'Short, chat-style replies work far better on WhatsApp than long answers.',
      ],
      nextSteps: ['Move orders to a real database with an admin dashboard.', 'Add online payment links to orders.'],
    },
  },
];

// Validated at build time (this module only runs on the server).
export const projects = projectsSchema.parse(raw).sort((a, b) => a.order - b.order);
