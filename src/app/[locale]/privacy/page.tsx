/**
 * Privacy Policy Page — Rayen Mkadmini Portfolio
 */

import { getTranslations } from 'next-intl/server';
import { ScrollReveal } from '@/components/animations';
import { getPageMetadata } from '@/lib/seo/page-metadata';
import { siteConfig } from '@/lib/data/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'privacy' });
}

export default async function PrivacyPage() {
  const t = await getTranslations('privacy');

  const lastUpdated = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const provideItems = t.raw('collect.provideItems') as string[];
  const autoItems = t.raw('collect.autoItems') as string[];
  const useItems = t.raw('use.items') as string[];
  const thirdPartyItems = t.raw('thirdParty.items') as string[];
  const rightsItems = t.raw('rights.items') as string[];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-28" aria-labelledby="privacy-hero-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h1 id="privacy-hero-title" className="text-display-md font-bold text-primary">
                {t('hero.title')}
              </h1>
              <p className="mt-4 text-body-lg text-secondary">
                {t('hero.lastUpdated')}: {lastUpdated}
              </p>
            </header>
          </ScrollReveal>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 lg:py-16" aria-labelledby="privacy-content-title">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto space-y-10">
            <ScrollReveal animation="slide-up" delay={200}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('intro.title')}</h2>
                <p className="text-body-lg text-secondary">{t('intro.p1')}</p>
                <p className="text-body-lg text-secondary mt-4">{t('intro.p2')}</p>
              </article>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={300}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('collect.title')}</h2>
                <h3 className="text-heading-md font-semibold text-primary mb-2">{t('collect.provideTitle')}</h3>
                <ul className="space-y-2 text-body-lg text-secondary list-disc list-inside ms-4">
                  {provideItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <h3 className="text-heading-md font-semibold text-primary mb-2 mt-6">{t('collect.autoTitle')}</h3>
                <ul className="space-y-2 text-body-lg text-secondary list-disc list-inside ms-4">
                  {autoItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={400}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('use.title')}</h2>
                <ul className="space-y-3 text-body-lg text-secondary list-disc list-inside ms-4">
                  {useItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={500}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('cookies.title')}</h2>
                <p className="text-body-lg text-secondary mb-4">{t('cookies.intro')}</p>
                <ul className="space-y-2 text-body-lg text-secondary list-disc list-inside ms-4">
                  <li>{t('cookies.essential')}</li>
                  <li>{t('cookies.analytics')}</li>
                </ul>
                <p className="text-body-lg text-secondary mt-4">{t('cookies.outro')}</p>
              </article>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={600}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('thirdParty.title')}</h2>
                <p className="text-body-lg text-secondary mb-4">{t('thirdParty.intro')}</p>
                <ul className="space-y-2 text-body-lg text-secondary list-disc list-inside ms-4">
                  {thirdPartyItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className="text-body-lg text-secondary mt-4">{t('thirdParty.outro')}</p>
              </article>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={700}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('retention.title')}</h2>
                <p className="text-body-lg text-secondary mb-4">{t('retention.p1')}</p>
                <p className="text-body-lg text-secondary">{t('retention.p2')}</p>
              </article>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={800}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('rights.title')}</h2>
                <p className="text-body-lg text-secondary mb-4">{t('rights.intro')}</p>
                <ul className="space-y-2 text-body-lg text-secondary list-disc list-inside ms-4">
                  {rightsItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className="text-body-lg text-secondary mt-4">
                  {t('rights.outro')}{' '}
                  <a href={`mailto:${siteConfig.email}`} dir="ltr" className="text-accent underline">
                    {siteConfig.email}
                  </a>.
                </p>
              </article>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={900}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('security.title')}</h2>
                <p className="text-body-lg text-secondary mb-4">{t('security.p1')}</p>
                <p className="text-body-lg text-secondary">{t('security.p2')}</p>
              </article>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={1000}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('changes.title')}</h2>
                <p className="text-body-lg text-secondary mb-4">{t('changes.p1')}</p>
                <p className="text-body-lg text-secondary">{t('changes.p2')}</p>
              </article>
            </ScrollReveal>

            <ScrollReveal animation="slide-up" delay={1100}>
              <article>
                <h2 className="text-heading-lg font-semibold text-primary mb-4">{t('contact.title')}</h2>
                <p className="text-body-lg text-secondary">{t('contact.p')}</p>
                <p className="text-body-lg text-secondary mt-2">
                  <a href={`mailto:${siteConfig.email}`} dir="ltr" className="text-accent underline">
                    {siteConfig.email}
                  </a>
                </p>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}