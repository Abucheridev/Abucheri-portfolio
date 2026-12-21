// EDIT CONTACT DETAILS HERE. Empty values intentionally never create active links.
export const contact = { email: 'abucheriamateshe@gmail.com', github: 'https://github.com/Abucheridev', whatsapp: 'https://wa.me/message/PMP32I6MIWXZO1', whatsappNumber: '0759 602 441', linkedin: '' };

export const projects = [
  {
    id: 'darasani-cbc', name: 'Darasani CBC', category: 'CBC Learning Platform', motif: 'cyan', status: 'Product in development',
    description: 'A CBC learning companion for individual learners, families and learning institutions in Kenya.',
    detail: 'A Kenyan CBC-aligned learning platform serving both individual learners and institutions. Its learning-focused experience brings curriculum resources, lesson notes, practice questions, quizzes, student accounts, teacher support, AI-assisted learning and parent-sponsored access together. The current learning platform is focused on Grades 6–9, with web and Android delivery planned.',
    stack: ['React', 'TypeScript / JavaScript', 'Supabase / PostgreSQL', 'Vercel', 'PWA / Android'],
    focus: ['CBC learning resources, lesson notes and practice questions', 'Student learning, quizzes, teacher support and AI tutoring', 'Individual and parent-sponsored access alongside institution use'],
    url: 'https://github.com/Abucheridev/Darasani-cbc-learning',
  },
  {
    id: 'darasani-enterprise', name: 'Darasani Enterprise', category: 'School Management & Learning Platform', motif: 'lime', status: 'Product in development',
    description: 'An institution-only platform for schools managing teaching, learners and school operations.',
    detail: 'A separate school-focused product for institutions serving Grades 4–12. It is designed around school administration, learner and teacher management, classes, teaching workflows, assessments, attendance, academic reports, parent engagement and institutional billing. Its model is school-based rather than individual learner subscriptions.',
    stack: ['Next.js', 'TypeScript', 'Neon PostgreSQL', 'Drizzle ORM', 'Tailwind CSS'],
    focus: ['School, staff, learner and class administration', 'Teaching, assessments, attendance and academic reporting', 'Parent engagement and institution-level subscriptions'],
    url: 'https://github.com/Abucheridev/Darasani-Enterprise',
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
