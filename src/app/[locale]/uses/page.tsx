/**
 * Uses Page — Rayen Mkadmini Portfolio
 * Inspired by uses.tech - the tools and setup I use daily
 *
 * NOTE: Item names are proper nouns (kept as-is). Item descriptions and
 * the specific gear listed require owner verification before production.
 */

import { getTranslations } from 'next-intl/server';
import { ScrollReveal } from '@/components/animations';
import { getPageMetadata } from '@/lib/seo/page-metadata';
import { siteConfig } from '@/lib/data/site';
import { Monitor, Terminal, Coffee } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'uses' });
}

interface UseItem {
  name: string;
  description: string;
  link?: string;
}

const categories: {
  titleKey: 'hardware' | 'software' | 'stack' | 'essentials';
  icon: React.ComponentType<{ className?: string }>;
  items: UseItem[];
}[] = [
  {
    titleKey: 'hardware',
    icon: Monitor,
    items: [
      { name: 'MacBook Pro 16" (M3 Max)', description: 'Primary development machine', link: 'https://apple.com/macbook-pro-16' },
      { name: 'LG UltraFine 5K 27"', description: 'External monitor for coding', link: 'https://lg.com' },
      { name: 'Keychron K2 (Hot-swappable, Gateron Brown)', description: 'Mechanical keyboard', link: 'https://keychron.com' },
      { name: 'Logitech MX Master 3S', description: 'Daily driver mouse', link: 'https://logitech.com' },
      { name: 'Sony WH-1000XM5', description: 'Noise-canceling headphones', link: 'https://sony.com' },
      { name: 'iPhone 15 Pro', description: 'Mobile testing & photos', link: 'https://apple.com/iphone-15-pro' },
      { name: 'Sony A7 IV + 24-70mm f/2.8 GM', description: 'Photography & video', link: 'https://sony.com' },
    ],
  },
  {
    titleKey: 'software',
    icon: Terminal,
    items: [
      { name: 'VS Code', description: 'Primary IDE with custom config', link: 'https://code.visualstudio.com' },
      { name: 'Cursor', description: 'AI-assisted coding', link: 'https://cursor.sh' },
      { name: 'Warp', description: 'Modern terminal', link: 'https://warp.dev' },
      { name: 'Raycast', description: 'Productivity launcher', link: 'https://raycast.com' },
      { name: 'Figma', description: 'Design & prototyping', link: 'https://figma.com' },
      { name: 'Notion', description: 'Notes, docs, project management', link: 'https://notion.so' },
      { name: 'Linear', description: 'Issue tracking', link: 'https://linear.app' },
      { name: 'Postman', description: 'API development', link: 'https://postman.com' },
      { name: 'TablePlus', description: 'Database management', link: 'https://tableplus.com' },
      { name: 'Docker Desktop', description: 'Containerization', link: 'https://docker.com' },
    ],
  },
  {
    titleKey: 'stack',
    icon: Terminal,
    items: [
      { name: 'Next.js + TypeScript', description: 'Full-stack React framework' },
      { name: 'Tailwind CSS', description: 'Utility-first styling' },
      { name: 'PostgreSQL + Prisma', description: 'Database & ORM' },
      { name: 'Vercel', description: 'Deployment & hosting' },
      { name: 'AWS (S3, Lambda, RDS)', description: 'Cloud infrastructure' },
      { name: 'Docker + Docker Compose', description: 'Local development & CI' },
      { name: 'GitHub Actions', description: 'CI/CD pipelines' },
      { name: 'n8n', description: 'Workflow automation' },
      { name: 'OpenAI / Anthropic APIs', description: 'AI integration' },
    ],
  },
  {
    titleKey: 'essentials',
    icon: Coffee,
    items: [
      { name: 'Specialty Coffee (V60 / Aeropress)', description: 'Morning ritual' },
      { name: 'Mechanical Keyboard (Custom)', description: 'Typing comfort' },
      { name: 'Standing Desk (Flexispot)', description: 'Health & ergonomics' },
      { name: 'Herman Miller Aeron', description: 'Best chair investment' },
      { name: 'BenQ ScreenBar', description: 'Monitor lighting' },
    ],
  },
];

export default async function UsesPage() {
  const t = await getTranslations('uses');

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-28" aria-labelledby="uses-hero-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h1 id="uses-hero-title" className="text-display-md font-bold text-primary">
                {t('hero.title')}
              </h1>
              <p className="mt-4 text-body-lg text-secondary">
                {t('hero.subtitle')}
              </p>
            </header>
          </ScrollReveal>
        </div>
      </section>

      {/* Categories */}
      <section className="py-10 lg:py-16" aria-labelledby="uses-categories-title">
        <div className="container-custom">
          <div className="space-y-16">
            {categories.map((category, catIndex) => {
              const categoryTitle = t(`categories.${category.titleKey}`);
              return (
                <div key={category.titleKey}>
                  <ScrollReveal animation="slide-up" delay={100 + catIndex * 100}>
                    <header className="mb-8">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                          <category.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                        </div>
                        <h2 className="text-heading-lg font-semibold text-primary">{categoryTitle}</h2>
                      </div>
                      <p className="text-body-md text-secondary max-w-2xl">
                        {t('categoryDescription', { category: categoryTitle })}
                      </p>
                    </header>
                  </ScrollReveal>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.items.map((item, itemIndex) => (
                      <ScrollReveal key={item.name} animation="slide-up" delay={200 + catIndex * 100 + itemIndex * 30}>
                        <article className="bg-card border border-default rounded-xl p-6 hover:border-accent/50 transition-colors h-full flex flex-col">
                          <h3 className="text-heading-md font-semibold text-primary mb-1">{item.name}</h3>
                          <p className="text-body-md text-secondary mb-4 flex-1">{item.description}</p>
                          {item.link && (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-body-sm text-accent hover:underline flex items-center gap-1"
                            >
                              {t('viewDetails')}
                              <span className="inline-block rtl:rotate-180" aria-hidden="true">→</span>
                            </a>
                          )}
                        </article>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dotfiles */}
      <section className="py-20 lg:py-28 bg-secondary/50" aria-labelledby="dotfiles-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <div className="max-w-2xl mx-auto text-center">
              <h2 id="dotfiles-title" className="text-heading-xl font-semibold text-primary mb-4">
                {t('dotfiles.title')}
              </h2>
              <p className="text-body-lg text-secondary mb-8">
                {t('dotfiles.description')}
              </p>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base primary lg inline-flex items-center gap-2"
              >
                {t('dotfiles.button')}
                <span className="inline-block rtl:rotate-180" aria-hidden="true">→</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}