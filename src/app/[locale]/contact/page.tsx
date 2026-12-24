/**
 * Contact Page — Rayen Mkadmini Portfolio
 */

import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ScrollReveal } from '@/components/animations';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { SocialLinks } from '@/components/contact/SocialLinks';
import { getPageMetadata } from '@/lib/seo/page-metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'contact' });
}

function getTranslationArray<T>(t: { raw: (key: string) => unknown }, key: string): T[] {
  try {
    const result = t.raw(key);
    return Array.isArray(result) ? (result as T[]) : [];
  } catch {
    return [];
  }
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');

  const faqQuestions = getTranslationArray<{ question: string; answer: string }>(t, 'faq.questions');

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-28" aria-labelledby="contact-hero-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h1 id="contact-hero-title" className="text-display-md font-bold text-primary">
                {t('hero.title')}
              </h1>
              <p className="mt-4 text-body-lg text-secondary">
                {t('hero.subtitle')}
              </p>
            </header>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-10 lg:py-16" aria-labelledby="contact-content-title">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ScrollReveal animation="slide-up" delay={100}>
                <ContactForm />
              </ScrollReveal>
            </div>

            {/* Contact Info & Social */}
            <div className="space-y-8">
              <ScrollReveal animation="slide-up" delay={200}>
                <ContactInfo />
              </ScrollReveal>

              <ScrollReveal animation="slide-up" delay={300}>
                <SocialLinks />
              </ScrollReveal>

              {/* FAQ */}
              <ScrollReveal animation="slide-up" delay={400}>
                <section aria-labelledby="faq-title" className="bg-card border border-default rounded-xl p-6">
                  <h2 id="faq-title" className="text-heading-lg font-semibold text-primary mb-6">
                    {t('faq.title')}
                  </h2>
                  <dl className="space-y-6">
                    {faqQuestions.map((qa: { question: string; answer: string }, index: number) => (
                      <div key={index} className="border-t border-default pt-6 first:border-0 first:pt-0">
                        <dt className="text-heading-sm font-semibold text-primary mb-2">{qa.question}</dt>
                        <dd className="text-body-md text-secondary">{qa.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}