/**
 * Experience Timeline Component — Rayen Mkadmini Portfolio
 */

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils/cn';
import { Link } from '@/lib/i18n/routing';
import { ArrowRight, Briefcase, Building } from 'lucide-react';
import type { Experience } from '@/types/experience';

interface ExperienceTimelineProps {
  experiences: Experience[];
  maxItems?: number;
  className?: string;
}

export function ExperienceTimeline({ experiences, maxItems = 3, className }: ExperienceTimelineProps) {
  const t = useTranslations('home.experience');
  const tExp = useTranslations('experience');
  const displayExperiences = experiences.slice(0, maxItems);

  return (
    <section
      id="experience"
      className={cn('py-20 lg:py-28 bg-secondary/50', className)}
      aria-labelledby="experience-title"
    >
      <div className="container-custom">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <h2
              id="experience-title"
              className="text-heading-xl font-semibold text-primary"
            >
              {t('title')}
            </h2>
            <p className="mt-2 text-body-lg text-secondary">
              {t('subtitle')}
            </p>
          </div>
          <Link
            href="/experience"
            className="btn-base ghost md flex items-center gap-2"
          >
            {t('viewAll')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </header>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute start-8 top-0 bottom-0 w-px bg-border" aria-hidden="true" />

          <dl className="space-y-10">
            {displayExperiences.map((experience, index) => (
              <div
                key={experience.id}
                className={cn(
                  'relative ps-20',
                  'animate-fade-in animate-slide-up',
                  `delay-${index + 1}`
                )}
              >
                {/* Timeline Dot */}
                <div className="absolute start-4 top-2">
                  <div
                    className={cn(
                      'w-8 h-8 rounded-full border-4 flex items-center justify-center',
                      experience.isCurrent
                        ? 'bg-accent border-accent'
                        : 'bg-card border-default'
                    )}
                    aria-hidden="true"
                  >
                    {experience.isCurrent && (
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    )}
                  </div>
                </div>

                {/* Experience Card */}
                <article className="bg-card border border-default rounded-xl p-6 hover:border-accent/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-tertiary flex items-center justify-center">
                        {experience.category === 'founder' ? (
                          <Building className="h-5 w-5 text-accent" aria-hidden="true" />
                        ) : (
                          <Briefcase className="h-5 w-5 text-secondary" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <p className="text-body-sm text-muted uppercase tracking-wider">
                          {tExp(`categories.${experience.category}`)}
                        </p>
                        <p className="text-heading-md font-semibold text-primary">
                          {experience.role}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-body-sm text-muted whitespace-nowrap">
                      <span>{experience.startDate.split('-')[0]}</span>
                      <span>—</span>
                      <span>{experience.isCurrent ? tExp('timeline.present') : experience.endDate?.split('-')[0]}</span>
                    </div>
                  </div>

                  <p className="text-body-md text-secondary mb-4">
                    {experience.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.slice(0, 5).map(tech => (
                      <span
                        key={tech}
                        dir="ltr"
                        className="px-2 py-1 text-caption bg-tertiary text-secondary rounded border border-default"
                      >
                        {tech}
                      </span>
                    ))}
                    {experience.technologies.length > 5 && (
                      <span className="px-2 py-1 text-caption bg-tertiary text-muted rounded border border-default">
                        +{experience.technologies.length - 5}
                      </span>
                    )}
                  </div>
                </article>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}