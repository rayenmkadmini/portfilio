/**
 * Projects Data — Rayen Mkadmini Portfolio
 * Single source of truth for homepage, /projects, /projects/[slug], and sitemap.
 */

import type { Project } from '@/types/project';

export const projectsData: Project[] = [
  {
    slug: 'nuqyan',
    title: 'NUQYAN',
    shortDescription: 'Digital agency and technology platform helping businesses transform through custom software.',
    fullDescription: 'NUQYAN is a digital agency and technology platform focused on building custom software, AI integrations, and modern web platforms for businesses.',
    problem: 'Businesses often struggle to align off-the-shelf software with their actual operational workflows.',
    solution: 'Custom full-stack web platforms and automation systems tailored directly to client goals.',
    role: 'Founder & CEO',
    category: 'business-software',
    status: 'in-progress',
    technologies: [
      { name: 'Next.js', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'AWS', category: 'devops' },
    ],
    features: [],
    images: [],
    links: [
      { type: 'demo', url: 'https://nuqyan.tn', label: 'Visit Website', external: true },
    ],
    startDate: '2023-01-01',
    isFeatured: true,
    order: 1,
  },
  {
    slug: 'darkgym',
    title: 'DARKGYM',
    shortDescription: 'Comprehensive gym management system with member tracking, billing, and analytics.',
    fullDescription: 'A full-stack gym management system streamlining membership subscriptions, attendance tracking, billing, and operational reporting.',
    problem: 'Manual spreadsheets and paper records made member management and billing error-prone.',
    solution: 'A centralized web application providing real-time member status, automated renewals, and clear dashboards.',
    role: 'Lead Developer',
    category: 'web-app',
    status: 'completed',
    technologies: [
      { name: 'React', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'MongoDB', category: 'database' },
    ],
    features: [],
    images: [],
    links: [],
    startDate: '2022-06-01',
    endDate: '2023-06-01',
    isFeatured: true,
    order: 2,
  },
  {
    slug: 'hajji-erp',
    title: 'HAJJI SHOWROOM ERP',
    shortDescription: 'Enterprise resource planning system for showroom and retail business management.',
    fullDescription: 'Custom ERP platform tailored for showroom inventory, sales pipelines, invoicing, and daily financial tracking.',
    problem: 'Disconnected tools slowed down inventory checks, quotations, and showroom reporting.',
    solution: 'An integrated ERP uniting stock, sales, invoicing, and customer records in a single interface.',
    role: 'Full-Stack Developer',
    category: 'business-software',
    status: 'completed',
    technologies: [
      { name: 'Vue.js', category: 'frontend' },
      { name: 'Laravel', category: 'backend' },
      { name: 'MySQL', category: 'database' },
    ],
    features: [],
    images: [],
    links: [],
    startDate: '2021-01-01',
    endDate: '2022-12-01',
    isFeatured: true,
    order: 3,
  },
  {
    slug: 'smart-tataouine',
    title: 'SMART TATAOUINE',
    shortDescription: 'Smart city concept platform for urban planning and citizen engagement.',
    fullDescription: 'A smart city concept platform exploring digital public services, urban data visualization, and citizen engagement.',
    problem: 'Limited digital channels for connecting municipal data, planning concepts, and citizen feedback.',
    solution: 'A modular web concept designed around interactive civic data and connected IoT workflows.',
    role: 'Tech Lead',
    category: 'web-app',
    status: 'planned',
    technologies: [
      { name: 'React', category: 'frontend' },
      { name: 'Python', category: 'backend' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'IoT', category: 'other' },
    ],
    features: [],
    images: [],
    links: [],
    startDate: '2024-01-01',
    isFeatured: true,
    order: 4,
  },
  {
    slug: 'bac-ai-studio',
    title: 'BAC AI STUDIO',
    shortDescription: 'Educational AI platform for personalized learning and exam preparation.',
    fullDescription: 'An educational AI project focused on helping students prepare for exams with personalized study support and structured practice.',
    problem: 'Students often lack immediate, personalized explanations while preparing for national exams.',
    solution: 'AI-assisted study workflows built on modern web technologies for interactive exam prep.',
    role: 'AI Engineer',
    category: 'ai-ml',
    status: 'in-progress',
    technologies: [
      { name: 'Python', category: 'backend' },
      { name: 'TensorFlow', category: 'ai' },
      { name: 'Next.js', category: 'frontend' },
    ],
    features: [],
    images: [],
    links: [],
    startDate: '2023-06-01',
    isFeatured: false,
    order: 5,
  },
  {
    slug: 'uec',
    title: 'UEC',
    shortDescription: 'Open-source utility library for common development tasks.',
    fullDescription: 'An open-source software project providing reusable utilities for day-to-day TypeScript and Node.js development.',
    problem: 'Teams repeatedly rewrite small helper utilities across projects.',
    solution: 'A clean, typed, lightweight utility library shared openly.',
    role: 'Maintainer',
    category: 'open-source',
    status: 'completed',
    technologies: [
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
    ],
    features: [],
    images: [],
    links: [
      { type: 'repository', url: 'https://github.com/rayenmkadmini/uec', label: 'GitHub', external: true },
    ],
    startDate: '2022-01-01',
    endDate: '2022-12-31',
    isFeatured: false,
    order: 6,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projectsData.filter((project) => project.isFeatured);
}
