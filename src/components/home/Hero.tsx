/**
 * Hero Component — Rayen Mkadmini Portfolio
 */

'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { ArrowDown, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface HeroProps {
  className?: string;
}

export function Hero({ className }: HeroProps) {
  const t = useTranslations('home.hero');
  const [showScroll, setShowScroll] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY < 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const rawTitles = t.raw('titles');
  const titles = Array.isArray(rawTitles) ? (rawTitles as string[]) : [];

  return (
    <section
      className={cn(
        'relative min-h-[calc(100vh-5rem)] flex items-center justify-center',
        'overflow-hidden',
        className
      )}
      aria-labelledby="hero-title"
    >
      {/* Background Ambient Effects */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 start-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 end-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-accent)_0%,_transparent_70%)] opacity-10"
        />
      </div>

      {/* Noise Texture Overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.02] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container-custom relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Greeting */}
          <div
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tertiary/50 border border-default/50 backdrop-blur-sm',
              'animate-slide-up'
            )}
          >
            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="text-body-sm text-secondary">{t('greeting')}</span>
          </div>

          {/* Name */}
          <h1
            id="hero-title"
            className={cn(
              'mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] rtl:leading-[1.2] rtl:tracking-normal text-primary',
              'delay-1 animate-slide-up'
            )}
          >
            {t('name')}
          </h1>

          {/* Animated Titles */}
          <div
            className={cn(
              'mt-6 h-12 flex items-center justify-center',
              'delay-2 animate-slide-up'
            )}
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="relative h-full w-full max-w-2xl mx-auto">
              {titles.map((title, index) => (
                <div
                  key={title}
                  className={cn(
                    'absolute inset-0 flex items-center justify-center',
                    'text-lg sm:text-xl text-accent/90 font-medium',
                    index === 0 ? 'opacity-100' : 'opacity-0'
                  )}
                  style={{
                    animation: `titleRotate 12s ease-in-out infinite`,
                    animationDelay: `${index * 3}s`,
                  }}
                >
                  {title}
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <p
            className={cn(
              'mt-10 text-body-lg text-secondary max-w-2xl mx-auto',
              'delay-3 animate-slide-up'
            )}
          >
            {t('description')}
          </p>

          {/* CTAs */}
          <div
            className={cn(
              'mt-12 flex flex-col sm:flex-row items-center justify-center gap-4',
              'delay-4 animate-slide-up'
            )}
          >
            <Link
              href="/projects"
              className="btn-base primary lg w-full sm:w-auto"
            >
              {t('cta.primary')}
            </Link>
            <Link
              href="/contact"
              className="btn-base secondary lg w-full sm:w-auto"
            >
              {t('cta.secondary')}
            </Link>
          </div>

          {/* Scroll Indicator */}
          {showScroll && (
            <div
              className={cn(
                'mt-16 flex flex-col items-center gap-2 text-muted',
                'delay-5 animate-pulse-slow'
              )}
              aria-hidden="true"
            >
              <span className="text-caption uppercase tracking-wider">{t('scrollIndicator')}</span>
              <a
                href="#featured-projects"
                className="btn-base ghost sm p-2 hover:bg-hover"
                aria-label={t('scrollIndicator')}
              >
                <ArrowDown className="h-6 w-6 animate-bounce" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Global styles for title rotation */}
      <style jsx global>{`
        @keyframes titleRotate {
          0%, 8.33% { opacity: 1; transform: translateY(0); }
          16.66%, 100% { opacity: 0; transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
}