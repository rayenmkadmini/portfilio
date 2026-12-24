/**
 * Language Selector Component — Rayen Mkadmini Portfolio
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/lib/i18n/routing';
import { cn } from '@/lib/utils/cn';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { localeNames, localeFlags, type Locale } from '@/lib/i18n/config';
import { Tooltip } from '@/components/ui/Tooltip';

interface LanguageSelectorProps {
  currentLocale: Locale;
  onChange?: (locale: Locale) => void;
  className?: string;
}

const locales: { code: Locale; name: string; flag: string }[] = [
  { code: 'en', name: localeNames.en, flag: localeFlags.en },
  { code: 'fr', name: localeNames.fr, flag: localeFlags.fr },
  { code: 'ar', name: localeNames.ar, flag: localeFlags.ar },
  { code: 'ar-TN', name: localeNames['ar-TN'], flag: localeFlags['ar-TN'] },
];

export function LanguageSelector({ currentLocale, onChange, className }: LanguageSelectorProps) {
  const t = useTranslations('common');
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (locale: Locale) => {
    if (locale !== currentLocale) {
      if (onChange) {
        onChange(locale);
      }
      router.replace(pathname, { locale });
    }
    setIsOpen(false);
  };

  const current = locales.find(l => l.code === currentLocale) || locales[0];

  return (
    <div className={cn('relative', className)}>
      <Tooltip content={t('accessibility.changeLanguage')} position="bottom">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'btn-base ghost sm gap-2',
            'min-w-[100px] sm:min-w-[120px] justify-between',
            isOpen && 'bg-hover'
          )}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={t('accessibility.currentLanguage', { language: current.name })}
        >
          <span className="flex items-center gap-2">
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true">{current.flag}</span>
              <span className="hidden sm:inline">{current.name}</span>
            </span>
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 text-muted transition-transform',
              isOpen && 'rotate-180'
            )}
            aria-hidden="true"
          />
        </button>
      </Tooltip>

      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute end-0 top-full mt-2 z-dropdown min-w-[180px] bg-card border border-default rounded-lg shadow-lg overflow-hidden animate-fade-in"
          role="listbox"
          aria-label={t('accessibility.changeLanguage')}
        >
          {locales.map(locale => (
            <button
              key={locale.code}
              type="button"
              onClick={() => handleSelect(locale.code)}
              className={cn(
                'w-full px-4 py-2.5 text-start flex items-center gap-3',
                'hover:bg-hover transition-colors',
                'focus:outline-none focus:bg-hover',
                locale.code === currentLocale && 'bg-accent-muted'
              )}
              role="option"
              aria-selected={locale.code === currentLocale}
            >
              <span aria-hidden="true">{locale.flag}</span>
              <span>{locale.name}</span>
              {locale.code === currentLocale && (
                <Check className="ms-auto h-4 w-4 text-accent" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}