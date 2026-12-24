/**
 * SocialLinks Component — Rayen Mkadmini Portfolio
 */

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils/cn';
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
} from 'lucide-react';
import { siteConfig } from '@/lib/data/site';

interface SocialLinksProps {
  className?: string;
}

export function SocialLinks({ className }: SocialLinksProps) {
  const t = useTranslations('common.labels');
  const socialLinks = [
    { href: siteConfig.social.github, label: 'GitHub', icon: Github },
    { href: siteConfig.social.linkedin, label: 'LinkedIn', icon: Linkedin },
    { href: siteConfig.social.twitter, label: 'Twitter', icon: Twitter },
    { href: siteConfig.social.instagram, label: 'Instagram', icon: Instagram },
    { href: siteConfig.social.youtube, label: 'YouTube', icon: Youtube },
  ].filter(link => link.href);

  return (
    <section className={cn('space-y-4', className)} aria-labelledby="social-links-title">
      <h2 id="social-links-title" className="text-heading-md font-semibold text-primary mb-4">
        {t('followMe')}
      </h2>

      <div className="flex flex-wrap gap-3" role="list">
        {socialLinks.map(({ href, label, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'btn-base ghost sm w-full sm:w-auto',
              'hover:bg-hover transition-colors'
            )}
            aria-label={label}
            role="listitem"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}