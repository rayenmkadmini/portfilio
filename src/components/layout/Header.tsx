/**
 * Header Component — Rayen Mkadmini Portfolio
 */

'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { siteConfig } from '@/lib/data/site';
import { Navigation } from './Navigation';
import { LanguageSelector } from './LanguageSelector';
import { cn } from '@/lib/utils/cn';

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const locale = useLocale();

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-sticky bg-primary/80 backdrop-blur-md border-b border-default/60',
        'transition-all duration-300',
        className
      )}
      role="banner"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo/Brand */}
          <Link
            href="/"
            dir="ltr"
            className="flex items-center gap-2 text-heading-sm font-bold tracking-tight text-primary hover:text-accent transition-colors"
            aria-label={`${siteConfig.brandName} - Home`}
          >
            <span className="text-accent">{siteConfig.brandName.split(' ')[0]}</span>
            <span>{siteConfig.brandName.split(' ')[1]}</span>
          </Link>

          {/* Navigation & Language Selector */}
          <div className="flex items-center gap-4 lg:gap-6">
            <Navigation />
            <LanguageSelector currentLocale={locale as 'en' | 'fr' | 'ar' | 'ar-TN'} />
          </div>
        </div>
      </div>
    </header>
  );
}