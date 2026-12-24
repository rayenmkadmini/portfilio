/**
 * Projects Page — Rayen Mkadmini Portfolio
 */

import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ScrollReveal } from '@/components/animations';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectFilter } from '@/components/projects/ProjectFilter';
import { projectsData } from '@/lib/data/projects';
import { getPageMetadata } from '@/lib/seo/page-metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'projects' });
}

const projects = projectsData;

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('projects');

  const categories = [
    { value: 'all', label: t('filters.all'), count: projects.length },
    { value: 'web-app', label: t('filters.categories.web-app'), count: projects.filter(p => p.category === 'web-app').length },
    { value: 'business-software', label: t('filters.categories.business-software'), count: projects.filter(p => p.category === 'business-software').length },
    { value: 'ai-ml', label: t('filters.categories.ai-ml'), count: projects.filter(p => p.category === 'ai-ml').length },
    { value: 'open-source', label: t('filters.categories.open-source'), count: projects.filter(p => p.category === 'open-source').length },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-28" aria-labelledby="projects-hero-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h1 id="projects-hero-title" className="text-display-md font-bold text-primary">
                {t('hero.title')}
              </h1>
              <p className="mt-4 text-body-lg text-secondary">
                {t('hero.subtitle')}
              </p>
            </header>
          </ScrollReveal>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-10 lg:py-16" aria-labelledby="projects-grid-title">
        <div className="container-custom">
          <ScrollReveal animation="fade" delay={100}>
            <ProjectFilter categories={categories} />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {projects.map((project, index) => (
              <ScrollReveal key={project.slug} animation="slide-up" delay={200 + index * 50}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>

          {projects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-body-lg text-secondary">
                {t('filters.results', { count: 0 })}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}