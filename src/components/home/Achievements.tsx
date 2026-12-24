/**
 * Achievements Component — Rayen Mkadmini Portfolio
 */

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils/cn';
import { Award, Users, Rocket, CheckCircle } from 'lucide-react';

const achievementIcons = [Award, Rocket, Users, CheckCircle];

interface AchievementsProps {
  className?: string;
}

export function Achievements({ className }: AchievementsProps) {
  const t = useTranslations('home.achievements');
  const rawStats = t.raw('stats');
  const stats = Array.isArray(rawStats)
    ? (rawStats as { value: string; label: string }[])
    : [];

  return (
    <section
      id="achievements"
      className={cn('py-20 lg:py-28', className)}
      aria-labelledby="achievements-title"
    >
      <div className="container-custom">
        <header className="max-w-2xl mx-auto text-center mb-16">
          <h2
            id="achievements-title"
            className="text-heading-xl font-semibold text-primary"
          >
            {t('title')}
          </h2>
          <p className="mt-4 text-body-lg text-secondary">
            {t('subtitle')}
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((achievement, index) => {
            const Icon = achievementIcons[index % achievementIcons.length];
            return (
              <article
                key={achievement.label}
                className={cn(
                  'text-center p-6 rounded-xl bg-card border border-default',
                  'animate-fade-in animate-slide-up',
                  `delay-${index + 1}`
                )}
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-7 w-7 text-accent" aria-hidden="true" />
                </div>
                <div className="text-display-sm font-bold text-primary mb-1" dir="ltr">
                  {achievement.value}
                </div>
                <div className="text-heading-sm font-medium text-primary mb-2">
                  {achievement.label}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}