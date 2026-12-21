import { createFileRoute } from '@tanstack/react-router';
import { Portfolio } from '@/components/portfolio/portfolio';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Abucheri by Lyryk Technologies — Full-Stack Developer & Digital Products' },
    { name: 'description', content: 'Abucheri by Lyryk Technologies showcases full-stack developer Abucheri Amateshe, his digital products, software engineering work and AI-assisted solutions.' },
    { property: 'og:title', content: 'Abucheri Amateshe — Full-Stack Developer' },
    { property: 'og:description', content: 'Abucheri by Lyryk Technologies — building thoughtful web applications, AI-powered solutions and digital products.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Portfolio,
});