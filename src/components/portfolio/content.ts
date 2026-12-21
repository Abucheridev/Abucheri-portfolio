// EDIT CONTACT DETAILS HERE. Empty values intentionally never create active links.
export const contact = { email: 'abucheriamateshe@gmail.com', github: 'https://github.com/Abucheridev', whatsapp: 'https://wa.me/message/PMP32I6MIWXZO1', whatsappNumber: '0759 602 441', linkedin: '' };

export const projects = [
  {
    id: 'darasani-enterprise', name: 'Darasani Enterprise', category: 'CBC Learning & School Platform', motif: 'lime', status: 'Product in development',
    description: 'A connected digital learning platform built to support Kenyan learners, teachers and schools.',
    detail: 'A Kenyan CBC-aligned learning platform for Grades 6–9, bringing curriculum learning resources, practice questions, quizzes, student and teacher accounts, classroom workflows and learning progress into one experience. The platform is being developed with web and Android delivery, subscription access and teacher-led learning support.',
    stack: ['React', 'TypeScript / JavaScript', 'Supabase / PostgreSQL', 'Vercel', 'PWA / Android'],
    focus: ['CBC-aligned learning resources, notes & practice questions', 'Student and teacher accounts, quizzes & classroom workflows', 'Learning progress, subscription access, web & Android delivery'],
    url: 'https://github.com/Abucheridev/Darasani-cbc-learning',
  },
  {
    id: 'psalmist', name: 'The Daily Psalmist', category: 'Digital Publishing Platform', motif: 'coral', status: 'Project / evolving',
    description: 'A thoughtful home for stories, multimedia and meaningful conversations.',
    detail: 'A digital publication project focused on publishing stories and multimedia, with reader accounts, comments and publishing workflows. The responsive/PWA direction and deployment are being explored; the rebuild is not presented as fully launched.',
    stack: ['Web technologies', 'Supabase', 'PWA'],
    focus: ['Stories & multimedia publishing', 'Reader accounts & comments', 'Publishing workflows & deployment exploration'],
    url: 'https://github.com/Abucheridev/the-daily-psalmist',
  },
  {
    id: 'lyrical', name: 'LYRICAL', category: 'Media & Entertainment App', motif: 'violet', status: 'Concept / early-stage project',
    description: 'An Android-first media and entertainment experience exploring downloads, offline access and casual games.',
    detail: 'LYRICAL is an early-stage product concept for a media downloader and entertainment app, with an Android-first experience and a complementary web direction. The planned experience includes a managed download queue, a dedicated downloads library and lightweight offline games. It is presented as a concept in development, not as a completed or publicly released product.',
    stack: ['Android-first product design', 'Web application', 'Download queue & media library', 'Offline-first experiences'],
    focus: ['Media download queue with retry and completion handling', 'Dedicated downloads library with user-controlled file management', 'Lightweight offline games and entertainment features'],
  },
] as const;

export const skillGroups = [
  { title: 'Frontend', icon: '01', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'] },
  { title: 'Backend & Data', icon: '02', skills: ['Supabase', 'PostgreSQL', 'Node.js'] },
  { title: 'Tools & Delivery', icon: '03', skills: ['Git', 'GitHub', 'Vercel', 'Netlify'] },
  { title: 'Product', icon: '04', skills: ['Responsive web apps', 'PWA', 'Android app workflows', 'API integration', 'AI-assisted features'] },
];