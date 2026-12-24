/**
 * Resume Page — Rayen Mkadmini Portfolio
 */

import { getTranslations } from 'next-intl/server';
import { ScrollReveal } from '@/components/animations';
import { Button } from '@/components/ui/Button';
import { getPageMetadata } from '@/lib/seo/page-metadata';
import { Download, FileText, ExternalLink } from 'lucide-react';
import type { Locale } from '@/lib/i18n/config';
import { siteConfig } from '@/lib/data/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'resume' });
}

export default async function ResumePage() {
  const t = await getTranslations('resume');

  const experienceItems = t.raw('summary.experienceItems') as string[];
  const skillItems = t.raw('summary.skillItems') as string[];
  const projectItems = t.raw('summary.projectItems') as string[];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-28" aria-labelledby="resume-hero-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h1 id="resume-hero-title" className="text-display-md font-bold text-primary">
                {t('hero.title')}
              </h1>
              <p className="mt-4 text-body-lg text-secondary">
                {t('hero.subtitle')}
              </p>
            </header>
          </ScrollReveal>
        </div>
      </section>

      {/* Resume Actions */}
      <section className="py-10 lg:py-16" aria-labelledby="resume-actions-title">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto space-y-6">
            <ScrollReveal animation="slide-up" delay={200}>
              <div className="bg-card border border-default rounded-xl p-8 text-center">
                <FileText className="h-12 w-12 text-accent mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-heading-lg font-semibold text-primary mb-2">
                  {t('download.title')}
                </h2>
                <p className="text-body-md text-secondary mb-6">
                  {t('download.description')}
                </p>
                <Button variant="primary" size="lg" asChild>
                  <a href="/resume.pdf" download>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {t('download.button')}
                  </a>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={300}>
              <div className="bg-card border border-default rounded-xl p-8 text-center">
                <ExternalLink className="h-12 w-12 text-accent mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-heading-lg font-semibold text-primary mb-2">
                  {t('linkedin.title')}
                </h2>
                <p className="text-body-md text-secondary mb-6">
                  {t('linkedin.description')}
                </p>
                <Button variant="secondary" size="lg" asChild>
                  <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    {t('linkedin.button')}
                  </a>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={400}>
              <div className="bg-card border border-default rounded-xl p-8 text-center">
                <FileText className="h-12 w-12 text-accent mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-heading-lg font-semibold text-primary mb-2">
                  {t('github.title')}
                </h2>
                <p className="text-body-md text-secondary mb-6">
                  {t('github.description')}
                </p>
                <Button variant="outline" size="lg" asChild>
                  <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    {t('github.button')}
                  </a>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-20 lg:py-28 bg-secondary/50" aria-labelledby="summary-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <h2 id="summary-title" className="text-heading-xl font-semibold text-primary text-center mb-12">
              {t('summary.title')}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <ScrollReveal animation="slide-up" delay={200}>
              <div className="p-6 rounded-xl bg-card border border-default text-center">
                <h3 className="text-heading-md font-semibold text-primary mb-4">{t('summary.experience')}</h3>
                <ul className="space-y-3 text-start text-secondary">
                  {experienceItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={300}>
              <div className="p-6 rounded-xl bg-card border border-default text-center">
                <h3 className="text-heading-md font-semibold text-primary mb-4">{t('summary.coreSkills')}</h3>
                <ul className="space-y-3 text-start text-secondary">
                  {skillItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={400}>
              <div className="p-6 rounded-xl bg-card border border-default text-center">
                <h3 className="text-heading-md font-semibold text-primary mb-4">{t('summary.highlightedProjects')}</h3>
                <ul className="space-y-3 text-start text-secondary">
                  {projectItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}