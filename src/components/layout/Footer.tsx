/**
 * Footer Component — Rayen Mkadmini Portfolio
 */

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { siteConfig } from '@/lib/data/site';
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  MapPin,
} from 'lucide-react';

export function Footer() {
  const t = useTranslations('common');
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { href: siteConfig.social.github, label: 'GitHub', icon: Github },
    { href: siteConfig.social.linkedin, label: 'LinkedIn', icon: Linkedin },
    { href: siteConfig.social.twitter, label: 'Twitter', icon: Twitter },
    { href: siteConfig.social.instagram, label: 'Instagram', icon: Instagram },
    { href: siteConfig.social.youtube, label: 'YouTube', icon: Youtube },
  ].filter((link) => link.href);

  return (
    <footer className="bg-secondary border-t border-default" role="contentinfo">
      <div className="container-custom py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              dir="ltr"
              className="inline-flex items-center gap-2 text-heading-md font-bold tracking-tight text-primary mb-6"
              aria-label={`${siteConfig.brandName} - Home`}
            >
              <span className="text-accent">{siteConfig.brandName.split(' ')[0]}</span>
              <span>{siteConfig.brandName.split(' ')[1]}</span>
            </Link>
            <p className="text-body-md text-secondary mb-6 max-w-xs">
              {t('app.tagline')}
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base ghost sm p-2 hover:bg-hover transition-colors"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav className="md:col-span-2 lg:col-span-2" aria-label={t('footer.explore')}>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-body-sm font-semibold text-primary uppercase tracking-wider mb-4">
                  {t('footer.explore')}
                </h3>
                <ul className="space-y-3" role="list">
                  {siteConfig.navigation.slice(1).map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-body-md text-secondary hover:text-accent transition-colors"
                      >
                        {t(item.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-body-sm font-semibold text-primary uppercase tracking-wider mb-4">
                  {t('footer.connect')}
                </h3>
                <ul className="space-y-3" role="list">
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-center gap-2 text-body-md text-secondary hover:text-accent transition-colors"
                    >
                      <Mail className="h-5 w-5" aria-hidden="true" />
                      <span dir="ltr">{siteConfig.email}</span>
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="flex items-center gap-2 text-body-md text-secondary hover:text-accent transition-colors"
                    >
                      <Mail className="h-5 w-5" aria-hidden="true" />
                      <span>{t('footer.contactForm')}</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </nav>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h3 className="text-body-sm font-semibold text-primary uppercase tracking-wider mb-4">
              {t('footer.location')}
            </h3>
            <address className="not-italic text-body-md text-secondary space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="h-5 w-5 flex-shrink-0" aria-hidden="true">🕐</span>
                <span>{t('footer.timezone')}: <span dir="ltr">{siteConfig.timezone}</span></span>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-default">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-body-sm text-muted">
              {t('footer.copyright', { year: currentYear })}
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-body-sm text-muted hover:text-accent transition-colors"
              >
                {t('footer.privacy')}
              </Link>
              <span className="text-body-sm text-muted">
                {t('footer.builtWith')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}