/**
 * Navigation Component — Rayen Mkadmini Portfolio
 */

'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils/cn';
import { X, Menu } from 'lucide-react';
import { Link, usePathname } from '@/lib/i18n/routing';
import { useLocale, useTranslations } from 'next-intl';
import { siteConfig } from '@/lib/data/site';
import { LanguageSelector } from './LanguageSelector';
import type { Locale } from '@/lib/i18n/config';

interface NavigationProps {
  className?: string;
}

const navigationItems = siteConfig.navigation;

export function Navigation({ className }: NavigationProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations('common');
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const isMobileMenuOpen = openAtPath === pathname;
  const setIsMobileMenuOpen = (open: boolean) => setOpenAtPath(open ? pathname : null);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className={cn(
          'hidden lg:flex items-center gap-8',
          className
        )}
        aria-label={t('footer.explore')}
      >
        <ul className="flex items-center gap-6" role="menubar">
          {navigationItems.map(item => (
            <li key={item.href} role="none">
              <Link
                href={item.href}
                className={cn(
                  'text-body-sm font-medium transition-colors',
                  'hover:text-accent',
                  isActive(item.href) ? 'text-accent' : 'text-secondary'
                )}
                role="menuitem"
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {t(item.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Menu Button */}
      <button
        type="button"
        className="lg:hidden btn-base ghost sm p-2"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-menu"
        aria-label={isMobileMenuOpen ? t('accessibility.closeMenu') : t('accessibility.openMenu')}
      >
        {isMobileMenuOpen ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <Menu className="h-6 w-6" aria-hidden="true" />
        )}
      </button>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={cn(
          'lg:hidden fixed inset-0 z-modal bg-primary/95 backdrop-blur-sm',
          'flex flex-col',
          isMobileMenuOpen ? 'block' : 'hidden'
        )}
        role="dialog"
        aria-modal="true"
        aria-label={t('accessibility.openMenu')}
      >
        <div className="flex items-center justify-between p-6 border-b border-default">
          <span className="text-heading-md font-semibold">{t('footer.explore')}</span>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="btn-base ghost sm p-2"
            aria-label={t('accessibility.closeMenu')}
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <nav className="flex-1 p-6 overflow-y-auto" aria-label={t('footer.explore')}>
          <ul className="flex flex-col gap-4" role="menubar">
            {navigationItems.map(item => (
              <li key={item.href} role="none">
                <Link
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'block text-heading-sm font-medium px-4 py-3 rounded-lg',
                    'hover:bg-hover transition-colors',
                    isActive(item.href) ? 'bg-accent-muted text-accent' : 'text-primary hover:text-accent'
                  )}
                  role="menuitem"
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-6 border-t border-default">
          <LanguageSelector currentLocale={locale as Locale} />
        </div>
      </div>
    </>
  );
}