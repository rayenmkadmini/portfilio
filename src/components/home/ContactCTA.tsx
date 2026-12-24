/**
 * Contact CTA Component — Rayen Mkadmini Portfolio
 */

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Mail, Send } from 'lucide-react';
import { siteConfig } from '@/lib/data/site';
import { cn } from '@/lib/utils/cn';

interface ContactCTAProps {
  className?: string;
}

export function ContactCTA({ className }: ContactCTAProps) {
  const t = useTranslations('home.contactCTA');
  const tCommon = useTranslations('common');

  return (
    <section
      id="contact-cta"
      className={cn('relative overflow-hidden py-20 lg:py-28', className)}
      aria-labelledby="contact-cta-title"
    >
      <div className="container-custom">
        <div className="relative max-w-3xl mx-auto text-center">
          {/* Background Pattern */}
          <div className="absolute inset-0 -z-10" aria-hidden="true">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2
              id="contact-cta-title"
              className="text-display-sm font-bold text-primary mb-6"
            >
              {t('title')}
            </h2>
            <p className="text-body-lg text-secondary mb-10 max-w-2xl mx-auto">
              {t('description')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link
                href="/contact"
                className="btn-base primary lg w-full sm:w-auto"
              >
                <Send className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                {t('button')}
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn-base secondary lg w-full sm:w-auto flex items-center justify-center gap-2"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {tCommon('labels.emailMe')}
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 text-body-sm text-muted">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  dir="ltr"
                  className="hover:text-accent transition-colors"
                >
                  {t('email')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}