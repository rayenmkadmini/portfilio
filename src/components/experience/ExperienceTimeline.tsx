/**
 * ExperienceTimeline Component — Rayen Mkadmini Portfolio
 */

import { cn } from '@/lib/utils/cn';
import { Building, Briefcase, Calendar, MapPin, Code, Award } from 'lucide-react';
import type { Experience } from '@/types/experience';

interface ExperienceTimelineProps {
  experiences: Experience[];
  className?: string;
}

export function ExperienceTimeline({ experiences, className }: ExperienceTimelineProps) {
  return (
    <div className={cn('relative', className)} role="list" aria-label="Experience timeline">
      {/* Timeline Line */}
      <div className="absolute start-8 top-0 bottom-0 w-px bg-border" aria-hidden="true" />

      <dl className="space-y-12">
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={cn(
              'relative ps-20',
              'animate-fade-in animate-slide-up',
              `delay-${index + 1}`
            )}
            role="listitem"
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
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                )}
                {!experience.isCurrent && experience.category === 'founder' && (
                  <Building className="h-4 w-4 text-accent" />
                )}
                {!experience.isCurrent && experience.category !== 'founder' && (
                  <Briefcase className="h-4 w-4 text-secondary" />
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
                      {experience.category.charAt(0).toUpperCase() + experience.category.slice(1)}
                    </p>
                    <p className="text-heading-md font-semibold text-primary">
                      {experience.role}
                    </p>
                    {experience.companyUrl && (
                      <a
                        href={experience.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-body-sm text-accent hover:underline flex items-center gap-1 mt-1"
                      >
                        <span>{experience.company}</span>
                        <span className="h-3 w-3" aria-hidden="true">↗</span>
                      </a>
                    )}
                    {!experience.companyUrl && (
                      <p className="text-heading-md font-semibold text-primary mt-1">
                        {experience.company}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 text-body-sm text-muted whitespace-nowrap md:flex-row md:items-center md:gap-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {experience.startDate.split('-')[0]} — {experience.isCurrent ? 'Present' : experience.endDate?.split('-')[0]}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {experience.location}
                  </span>
                </div>
              </div>

              <p className="text-body-md text-secondary mb-4">
                {experience.description}
              </p>

              {/* Achievements */}
              {experience.achievements.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-body-sm font-semibold text-primary mb-2 flex items-center gap-2">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-1.5" role="list">
                    {experience.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-body-sm text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" aria-hidden="true" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                <Code className="h-4 w-4 text-muted me-1 self-center" aria-hidden="true" />
                {experience.technologies.map(tech => (
                  <span
                    key={tech}
                    dir="ltr"
                    className="px-2 py-1 text-caption bg-tertiary text-secondary rounded border border-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </dl>
    </div>
  );
}