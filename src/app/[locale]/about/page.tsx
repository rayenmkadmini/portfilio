/**
 * About Page — Rayen Mkadmini Portfolio
 */

import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ScrollReveal } from '@/components/animations';
import { getPageMetadata } from '@/lib/seo/page-metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'about' });
}

function getTranslationArray<T>(t: { raw: (key: string) => unknown }, key: string): T[] {
  try {
    const result = t.raw(key);
    return Array.isArray(result) ? (result as T[]) : [];
  } catch {
    return [];
  }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');

  const biographyContent = getTranslationArray<string>(t, 'biography.content');
  const storyContent = getTranslationArray<string>(t, 'story.content');
  const philosophyPrinciples = getTranslationArray<{ title: string; description: string }>(t, 'philosophy.principles');
  const interestsItems = getTranslationArray<string>(t, 'interests.items');
  const ambitionsContent = getTranslationArray<string>(t, 'ambitions.content');

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-28" aria-labelledby="about-hero-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h1 id="about-hero-title" className="text-display-md font-bold text-primary">
                {t('hero.title')}
              </h1>
              <p className="mt-4 text-body-lg text-secondary">
                {t('hero.subtitle')}
              </p>
            </header>
          </ScrollReveal>
        </div>
      </section>

      {/* Biography */}
      <section className="py-20 lg:py-28 bg-secondary/50" aria-labelledby="biography-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <h2 id="biography-title" className="text-heading-xl font-semibold text-primary text-center mb-12">
              {t('biography.title')}
            </h2>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto space-y-8">
            {biographyContent.map((paragraph: string, index: number) => (
              <ScrollReveal key={index} animation="slide-up" delay={200 + index * 100}>
                <p className="text-body-lg text-secondary leading-relaxed">{paragraph}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28" aria-labelledby="story-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <h2 id="story-title" className="text-heading-xl font-semibold text-primary text-center mb-12">
              {t('story.title')}
            </h2>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto space-y-8">
            {storyContent.map((paragraph: string, index: number) => (
              <ScrollReveal key={index} animation="slide-up" delay={200 + index * 100}>
                <p className="text-body-lg text-secondary leading-relaxed">{paragraph}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 lg:py-28 bg-secondary/50" aria-labelledby="philosophy-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <h2 id="philosophy-title" className="text-heading-xl font-semibold text-primary text-center mb-12">
              {t('philosophy.title')}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {philosophyPrinciples.map((principle, index: number) => (
              <ScrollReveal key={index} animation="slide-up" delay={200 + index * 100}>
                <article className="p-6 rounded-xl bg-card border border-default hover:border-accent/50 transition-colors">
                  <h3 className="text-heading-md font-semibold text-primary mb-2">{principle?.title || ''}</h3>
                  <p className="text-body-md text-secondary">{principle?.description || ''}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="py-20 lg:py-28" aria-labelledby="interests-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <h2 id="interests-title" className="text-heading-xl font-semibold text-primary text-center mb-12">
              {t('interests.title')}
            </h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            <ul className="space-y-4" role="list">
              {interestsItems.map((item: string, index: number) => (
                <ScrollReveal key={index} animation="slide-up" delay={200 + index * 50}>
                  <li className="flex items-center gap-3 text-body-lg text-secondary">
                    <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ambitions */}
      <section className="py-20 lg:py-28 bg-secondary/50" aria-labelledby="ambitions-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <h2 id="ambitions-title" className="text-heading-xl font-semibold text-primary text-center mb-12">
              {t('ambitions.title')}
            </h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto space-y-6">
            {ambitionsContent.map((item: string, index: number) => (
              <ScrollReveal key={index} animation="slide-up" delay={200 + index * 100}>
                <div className="flex gap-4 p-6 rounded-xl bg-card border border-default">
                  <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 text-accent font-bold text-heading-md">
                    {index + 1}
                  </span>
                  <p className="text-body-lg text-secondary pt-1">{item}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}