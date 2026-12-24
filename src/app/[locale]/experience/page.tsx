/**
 * Experience Page — Rayen Mkadmini Portfolio
 */

import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ScrollReveal } from '@/components/animations';
import { ExperienceTimeline } from '@/components/experience/ExperienceTimeline';
import { getPageMetadata } from '@/lib/seo/page-metadata';
import type { Experience } from '@/types/experience';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'experience' });
}

const experiences: Experience[] = [
  {
    id: 'nuqyan',
    company: 'NUQYAN',
    role: 'Founder & CEO',
    location: 'Tunisia (Remote)',
    startDate: '2023-01-01',
    isCurrent: true,
    description: 'Leading a digital agency and technology platform building custom software solutions for businesses across industries. Responsible for strategy, product development, client relations, and team building.',
    achievements: [
      'Founded and scaled technology consultancy from ground up to profitability',
      'Delivered 15+ projects across web, mobile, AI, and business software domains',
      'Established long-term partnerships with clients in Europe, MENA, and North America',
      'Built core technology platform powering multiple client products',
      'Grew team from 1 to 5+ engineers and designers',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker', 'Tailwind CSS', 'Prisma'],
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
    description: 'Delivered custom software solutions for clients across Europe and MENA region. Worked on diverse projects from ERP systems to AI-powered educational platforms.',
    achievements: [
      'Developed HAJJI SHOWROOM ERP - comprehensive business management platform',
      'Built DARKGYM - gym management system serving 500+ active members',
      'Implemented AI-powered features for BAC AI STUDIO educational platform',
      'Architected scalable backend systems handling 10k+ daily active users',
      'Mentored junior developers and established code review practices',
    ],
    technologies: ['Vue.js', 'Laravel', 'React', 'Node.js', 'Python', 'MongoDB', 'MySQL', 'Redis', 'Docker'],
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
    description: 'Led visual design projects for brand identity, marketing materials, and digital products. Managed design team and established design systems.',
    achievements: [
      'Designed complete brand identities for 20+ companies across industries',
      'Created marketing campaigns for national brands reaching 1M+ impressions',
      'Established design system reducing design-to-development handoff time by 40%',
      'Mentored 3 junior designers, 2 of whom advanced to senior roles',
      'Won regional design award for brand identity project',
    ],
    technologies: ['Figma', 'Adobe Creative Suite', 'Sketch', 'Principle', 'Zeplin'],
    category: 'full-time',
    order: 3,
  },
];

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('experience');

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-28" aria-labelledby="experience-hero-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h1 id="experience-hero-title" className="text-display-md font-bold text-primary">
                {t('hero.title')}
              </h1>
              <p className="mt-4 text-body-lg text-secondary">
                {t('hero.subtitle')}
              </p>
            </header>
          </ScrollReveal>
        </div>
      </section>

      {/* Current Role Highlight */}
      <section className="py-10 lg:py-16 bg-secondary/50" aria-labelledby="current-role-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <div className="max-w-4xl mx-auto">
              <div className="p-8 rounded-2xl bg-card border border-accent/30">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 text-caption font-medium bg-accent/20 text-accent rounded-full">
                    {t('currentRole.label')}
                  </span>
                  <h2 id="current-role-title" className="text-heading-xl font-semibold text-primary">
                    {t('currentRole.position')} — {t('currentRole.company')}
                  </h2>
                </div>
                <p className="text-body-lg text-secondary">{t('currentRole.description')}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-10 lg:py-16" aria-labelledby="timeline-title">
        <div className="container-custom">
          <ScrollReveal animation="fade" delay={100}>
            <ExperienceTimeline experiences={experiences} />
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary/50" aria-labelledby="stats-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <h2 id="stats-title" className="text-heading-xl font-semibold text-primary text-center mb-12">
              {t('hero.title')}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <ScrollReveal animation="slide-up" delay={200}>
              <div className="text-center p-6 rounded-xl bg-card border border-default">
                <div className="text-display-sm font-bold text-primary mb-1">6+</div>
                <div className="text-body-md text-secondary">{t('stats.totalYears')}</div>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="slide-up" delay={300}>
              <div className="text-center p-6 rounded-xl bg-card border border-default">
                <div className="text-display-sm font-bold text-primary mb-1">3</div>
                <div className="text-body-md text-secondary">{t('stats.companies')}</div>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="slide-up" delay={400}>
              <div className="text-center p-6 rounded-xl bg-card border border-default">
                <div className="text-display-sm font-bold text-primary mb-1">20+</div>
                <div className="text-body-md text-secondary">{t('stats.projects')}</div>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="slide-up" delay={500}>
              <div className="text-center p-6 rounded-xl bg-card border border-default">
                <div className="text-display-sm font-bold text-primary mb-1">4</div>
                <div className="text-body-md text-secondary">{t('stats.roles')}</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}