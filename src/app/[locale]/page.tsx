/**
 * Homepage — Rayen Mkadmini Portfolio
 */

import { setRequestLocale } from 'next-intl/server';
import {
  Hero,
  FeaturedProjects,
  Capabilities,
  Achievements,
  ExperienceTimeline,
  ContactCTA,
} from '@/components/home';
import { getFeaturedProjects } from '@/lib/data/projects';
import type { Experience } from '@/types/experience';

const featuredProjects = getFeaturedProjects();

const experiences: Experience[] = [
  {
    id: 'nuqyan',
    company: 'NUQYAN',
    role: 'Founder & CEO',
    location: 'Tunisia (Remote)',
    startDate: '2023-01-01',
    isCurrent: true,
    description: 'Leading a digital agency and technology platform building custom software solutions for businesses across industries.',
    achievements: [
      'Built and scaled a technology consultancy from ground up',
      'Delivered 15+ projects across web, mobile, and AI domains',
      'Established partnerships with international clients',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    category: 'founder',
    companyUrl: 'https://nuqyan.tn',
    order: 1,
  },
  {
    id: 'freelance',
    company: 'Freelance / Contract',
    role: 'Senior Full-Stack Developer',
    location: 'Remote',
    startDate: '2020-01-01',
    endDate: '2022-12-31',
    isCurrent: false,
    description: 'Delivered custom software solutions for clients across Europe and MENA region.',
    achievements: [
      'Developed ERP system for retail showroom (HAJJI SHOWROOM ERP)',
      'Built gym management platform (DARKGYM) serving 500+ members',
      'Implemented AI-powered features for educational platforms',
    ],
    technologies: ['Vue.js', 'Laravel', 'React', 'Node.js', 'Python', 'MongoDB', 'MySQL'],
    category: 'freelance',
    order: 2,
  },
  {
    id: 'graphic-design',
    company: 'Creative Agency',
    role: 'Lead Graphic Designer',
    location: 'Tunisia',
    startDate: '2018-01-01',
    endDate: '2020-12-31',
    isCurrent: false,
    description: 'Led visual design projects for brand identity, marketing materials, and digital products.',
    achievements: [
      'Designed brand identities for 20+ companies',
      'Created marketing campaigns for national brands',
      'Mentored junior designers and established design systems',
    ],
    technologies: ['Figma', 'Adobe Creative Suite', 'Sketch', 'Principle'],
    category: 'full-time',
    order: 3,
  },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <FeaturedProjects projects={featuredProjects} />
      <Capabilities />
      <Achievements />
      <ExperienceTimeline experiences={experiences} />
      <ContactCTA />
    </>
  );
}