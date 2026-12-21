import { createFileRoute } from '@tanstack/react-router';
import { Portfolio } from '@/components/portfolio/portfolio';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Abucheri Amateshe — Full-Stack Developer' },
    { name: 'description', content: 'Abucheri Amateshe is a full-stack developer turning practical ideas into thoughtful digital experiences. Explore projects, tools and a people-first approach.' },
    { property: 'og:title', content: 'Abucheri Amateshe — Full-Stack Developer' },
    { property: 'og:description', content: 'Ideas with intention. Interfaces with feeling. Explore Abucheri’s projects and approach to building thoughtful digital products.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Portfolio,
});