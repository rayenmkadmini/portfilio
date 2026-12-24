/**
 * ContactInfo Component — Rayen Mkadmini Portfolio
 */

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils/cn';
import { Mail, Linkedin, Github, MapPin, Clock } from 'lucide-react';
import { siteConfig } from '@/lib/data/site';

interface ContactInfoProps {
  className?: string;
}

export function ContactInfo({ className }: ContactInfoProps) {
  const t = useTranslations('contact.info');

  const contactItems = [
    {
      label: t('email.label'),
      value: t('email.value'),
      description: t('email.description'),
      icon: Mail,
      href: `mailto:${siteConfig.email}`,
      ltr: true,
    },
    {
      label: t('linkedin.label'),
      value: t('linkedin.value'),
      description: t('linkedin.description'),
      icon: Linkedin,
      href: siteConfig.social.linkedin,
      external: true,
      ltr: true,
    },
    {
      label: t('github.label'),
      value: t('github.value'),
      description: t('github.description'),
      icon: Github,
      href: siteConfig.social.github,
      external: true,
      ltr: true,
    },
    {
      label: t('location.label'),
      value: t('location.value'),
      description: t('location.description'),
      icon: MapPin,
      ltr: false,
    },
    {
      label: t('responseTime.label'),
      value: t('responseTime.value'),
      description: t('responseTime.description'),
      icon: Clock,
      ltr: false,
    },
  ];

  return (
    <section className={cn('space-y-4', className)} aria-labelledby="contact-info-title">
      <h2 id="contact-info-title" className="text-heading-md font-semibold text-primary mb-4">
        {t('title')}
      </h2>

      <dl className="space-y-5" role="list">
        {contactItems.map((item, index) => (
          <div
            key={index}
            className={cn(
              'flex items-start gap-4 p-4 rounded-xl bg-card border border-default',
              item.href && 'hover:border-accent/50 transition-colors'
            )}
          >
            <div className="w-10 h-10 rounded-lg bg-tertiary flex items-center justify-center flex-shrink-0">
              <item.icon className="h-5 w-5 text-secondary" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <dt className="text-body-sm font-medium text-primary mb-1">{item.label}</dt>
              {item.href ? (
                <dd>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    dir={item.ltr ? 'ltr' : undefined}
                    className="text-body-md text-secondary hover:text-accent transition-colors break-all"
                  >
                    {item.value}
                  </a>
                </dd>
              ) : (
                <dd className="text-body-md text-secondary">{item.value}</dd>
              )}
              <dd className="text-body-sm text-muted mt-1">{item.description}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}