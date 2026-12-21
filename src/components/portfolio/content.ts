// EDIT CONTACT DETAILS HERE. Empty values intentionally never create active links.
export const contact = { email: 'abucheriamateshe@gmail.com', github: 'https://github.com/Abucheridev', whatsapp: 'https://wa.me/message/PMP32I6MIWXZO1', whatsappNumber: '0759 602 441', linkedin: '' };

export const projects = [
  {
    id: 'darasani', name: 'Darasani', category: 'CBC Learning Platform', motif: 'lime', status: 'Concept / product',
    description: 'Bringing learning, practice and possibility together for the next generation.',
    detail: 'A Kenyan CBC-focused learning platform concept/product for Grades 6–9, bringing learning resources, practice questions, quizzes and student/teacher workflows together.',
    stack: ['React', 'TypeScript / JavaScript', 'Supabase / PostgreSQL', 'Vercel', 'PWA / Android'],
    focus: ['Learning resources & practice questions', 'Quizzes & student/teacher workflows', 'Web, PWA & Android delivery'],
    url: '', // Add a verified project URL when ready.
  },
  {
    id: 'psalmist', name: 'The Daily Psalmist', category: 'Digital Publishing Platform', motif: 'coral', status: 'Project / evolving',
    description: 'A thoughtful home for stories, multimedia and meaningful conversations.',
    detail: 'A digital publication project focused on publishing stories and multimedia, with reader accounts, comments and publishing workflows. The responsive/PWA direction and deployment are being explored; the rebuild is not presented as fully launched.',
    stack: ['Web technologies', 'Supabase', 'PWA'],
    focus: ['Stories & multimedia publishing', 'Reader accounts & comments', 'Publishing workflows & deployment exploration'],
    url: '',
  },
  {
    id: 'lyrical', name: 'LYRICAL', category: 'Media & Offline Entertainment', motif: 'violet', status: 'Concept / in development',
    description: 'Your media, your library, your little escape — even when you’re offline.',
    detail: 'An Android-first and web app concept focused on media downloads, library management and lightweight offline games. LYRICAL is a concept in development, not a launched product.',
    stack: ['Android-first', 'Web app', 'Offline experiences'],
    focus: ['Media downloads & library management', 'Lightweight offline games', 'Android-first & web experiences'],
    url: '',
  },
] as const;

export const skillGroups = [
  { title: 'Frontend', icon: '01', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'] },
  { title: 'Backend & Data', icon: '02', skills: ['Supabase', 'PostgreSQL', 'Node.js'] },
  { title: 'Tools & Delivery', icon: '03', skills: ['Git', 'GitHub', 'Vercel', 'Netlify'] },
  { title: 'Product', icon: '04', skills: ['Responsive web apps', 'PWA', 'Android app workflows', 'API integration', 'AI-assisted features'] },
];