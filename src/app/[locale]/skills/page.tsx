/**
 * Skills Page — Rayen Mkadmini Portfolio
 */

import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ScrollReveal } from '@/components/animations';
import { SkillCategory } from '@/components/skills/SkillCategory';
import { SKILL_CATEGORIES } from '@/types/skill';
import { getPageMetadata } from '@/lib/seo/page-metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'skills' });
}

const skills = [
  // Frontend
  { id: 'react', name: 'React', category: 'frontend' as const, level: 'expert' as const, yearsOfExperience: 5, isHighlighted: true, order: 1 },
  { id: 'nextjs', name: 'Next.js', category: 'frontend' as const, level: 'expert' as const, yearsOfExperience: 4, isHighlighted: true, order: 2 },
  { id: 'typescript', name: 'TypeScript', category: 'frontend' as const, level: 'expert' as const, yearsOfExperience: 5, isHighlighted: true, order: 3 },
  { id: 'vue', name: 'Vue.js', category: 'frontend' as const, level: 'advanced' as const, yearsOfExperience: 3, isHighlighted: false, order: 4 },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend' as const, level: 'expert' as const, yearsOfExperience: 3, isHighlighted: true, order: 5 },
  { id: 'html-css', name: 'HTML/CSS', category: 'frontend' as const, level: 'expert' as const, yearsOfExperience: 7, isHighlighted: false, order: 6 },
  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'backend' as const, level: 'advanced' as const, yearsOfExperience: 5, isHighlighted: true, order: 7 },
  { id: 'python', name: 'Python', category: 'backend' as const, level: 'advanced' as const, yearsOfExperience: 4, isHighlighted: true, order: 8 },
  { id: 'laravel', name: 'Laravel', category: 'backend' as const, level: 'advanced' as const, yearsOfExperience: 3, isHighlighted: false, order: 9 },
  { id: 'go', name: 'Go', category: 'backend' as const, level: 'intermediate' as const, yearsOfExperience: 1, isHighlighted: false, order: 10 },
  // Database
  { id: 'postgresql', name: 'PostgreSQL', category: 'database' as const, level: 'advanced' as const, yearsOfExperience: 4, isHighlighted: true, order: 11 },
  { id: 'mongodb', name: 'MongoDB', category: 'database' as const, level: 'advanced' as const, yearsOfExperience: 3, isHighlighted: false, order: 12 },
  { id: 'mysql', name: 'MySQL', category: 'database' as const, level: 'advanced' as const, yearsOfExperience: 4, isHighlighted: false, order: 13 },
  { id: 'redis', name: 'Redis', category: 'database' as const, level: 'intermediate' as const, yearsOfExperience: 2, isHighlighted: false, order: 14 },
  // AI & Automation
  { id: 'openai', name: 'OpenAI API', category: 'ai-automation' as const, level: 'advanced' as const, yearsOfExperience: 2, isHighlighted: true, order: 15 },
  { id: 'langchain', name: 'LangChain', category: 'ai-automation' as const, level: 'intermediate' as const, yearsOfExperience: 1, isHighlighted: false, order: 16 },
  { id: 'n8n', name: 'n8n', category: 'ai-automation' as const, level: 'advanced' as const, yearsOfExperience: 2, isHighlighted: true, order: 17 },
  { id: 'prompt-engineering', name: 'Prompt Engineering', category: 'ai-automation' as const, level: 'expert' as const, yearsOfExperience: 2, isHighlighted: true, order: 18 },
  // DevOps
  { id: 'docker', name: 'Docker', category: 'devops' as const, level: 'advanced' as const, yearsOfExperience: 4, isHighlighted: true, order: 19 },
  { id: 'aws', name: 'AWS', category: 'devops' as const, level: 'advanced' as const, yearsOfExperience: 3, isHighlighted: true, order: 20 },
  { id: 'vercel', name: 'Vercel', category: 'devops' as const, level: 'expert' as const, yearsOfExperience: 4, isHighlighted: true, order: 21 },
  { id: 'ci-cd', name: 'CI/CD', category: 'devops' as const, level: 'advanced' as const, yearsOfExperience: 3, isHighlighted: false, order: 22 },
  { id: 'kubernetes', name: 'Kubernetes', category: 'devops' as const, level: 'intermediate' as const, yearsOfExperience: 1, isHighlighted: false, order: 23 },
  // Cybersecurity
  { id: 'owasp', name: 'OWASP Top 10', category: 'cybersecurity' as const, level: 'advanced' as const, yearsOfExperience: 3, isHighlighted: true, order: 24 },
  { id: 'jwt', name: 'JWT/OAuth', category: 'cybersecurity' as const, level: 'advanced' as const, yearsOfExperience: 4, isHighlighted: false, order: 25 },
  { id: 'security-audit', name: 'Security Auditing', category: 'cybersecurity' as const, level: 'intermediate' as const, yearsOfExperience: 2, isHighlighted: false, order: 26 },
  // Design
  { id: 'figma', name: 'Figma', category: 'design' as const, level: 'expert' as const, yearsOfExperience: 6, isHighlighted: true, order: 27 },
  { id: 'adobe', name: 'Adobe Creative Suite', category: 'design' as const, level: 'expert' as const, yearsOfExperience: 7, isHighlighted: true, order: 28 },
  { id: 'ui-ux', name: 'UI/UX Design', category: 'design' as const, level: 'advanced' as const, yearsOfExperience: 5, isHighlighted: true, order: 29 },
  { id: 'branding', name: 'Brand Identity', category: 'design' as const, level: 'expert' as const, yearsOfExperience: 5, isHighlighted: true, order: 30 },
  // Business
  { id: 'product-strategy', name: 'Product Strategy', category: 'business' as const, level: 'advanced' as const, yearsOfExperience: 4, isHighlighted: true, order: 31 },
  { id: 'team-leadership', name: 'Team Leadership', category: 'business' as const, level: 'advanced' as const, yearsOfExperience: 3, isHighlighted: false, order: 32 },
  { id: 'startup', name: 'Startup Building', category: 'business' as const, level: 'expert' as const, yearsOfExperience: 3, isHighlighted: true, order: 33 },
];

export default async function SkillsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('skills');

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-28" aria-labelledby="skills-hero-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h1 id="skills-hero-title" className="text-display-md font-bold text-primary">
                {t('hero.title')}
              </h1>
              <p className="mt-4 text-body-lg text-secondary">
                {t('hero.subtitle')}
              </p>
            </header>
          </ScrollReveal>
        </div>
      </section>

      {/* Skills Categories */}
      <section className="py-10 lg:py-16" aria-labelledby="skills-categories-title">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {SKILL_CATEGORIES.map((categoryConfig, index) => (
              <ScrollReveal key={categoryConfig.value} animation="slide-up" delay={200 + index * 100}>
                <SkillCategory
                  category={categoryConfig}
                  skills={skills.filter(s => s.category === categoryConfig.value)}
                />
              </ScrollReveal>
            ))}
          </div>

          {/* Legend */}
          <ScrollReveal animation="fade" delay={800}>
            <div className="mt-16 p-6 rounded-xl bg-card border border-default max-w-2xl mx-auto">
              <h3 className="text-heading-sm font-semibold text-primary mb-4 text-center">
                {t('legend.expert')} / {t('legend.advanced')} / {t('legend.intermediate')} / {t('legend.beginner')}
              </h3>
              <div className="flex flex-wrap justify-center gap-4 text-body-sm text-secondary">
                <span><strong>{t('levels.expert')}:</strong> {t('legend.expert')}</span>
                <span><strong>{t('levels.advanced')}:</strong> {t('legend.advanced')}</span>
                <span><strong>{t('levels.intermediate')}:</strong> {t('legend.intermediate')}</span>
                <span><strong>{t('levels.beginner')}:</strong> {t('legend.beginner')}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}