/**
 * ServiceCard Component — Rayen Mkadmini Portfolio
 */

import { Link } from '@/lib/i18n/routing';
import { cn } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/Badge';
import type { Service } from '@/types/service';

const categoryLabels: Record<string, string> = {
  development: 'Development',
  design: 'Design',
  ai: 'AI & Automation',
  consulting: 'Consulting',
};

const categoryColors: Record<string, string> = {
  development: '#61dafb',
  design: '#e91e63',
  ai: '#d4a853',
  consulting: '#6f42c1',
};

const iconComponents: Record<string, React.ComponentType<{ className?: string }>> = {
  Code: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="8 6 2 12 8 18" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Layers: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="2 17 12 22 22 17" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="2 12 12 17 22 12" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Building: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="21" width="18" height="2" rx="1" strokeWidth={2} />
      <path d="M7 21v-8a2 2 0 012-2h6a2 2 0 012 2v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 21v-6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 21v-6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Brain: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 17c-1.5 0-3-1-3-3v-4a3 3 0 016 0v4c0 2-1.5 3-3 3Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 17c1.5 0 3-1 3-3v-4a3 3 0 00-6 0v4c0 2 1.5 3 3 3Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Palette: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="13.5" cy="6.5" r="2.5" strokeWidth={2} />
      <circle cx="18.5" cy="10.5" r="2.5" strokeWidth={2} />
      <circle cx="6.5" cy="17.5" r="2.5" strokeWidth={2} />
      <circle cx="10.5" cy="2.5" r="2.5" strokeWidth={2} />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.6 0 3-.7 4-1.8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Sparkles: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v2m0 14v2m9-9h-2m-14 0H3m15.364 6.364l-1.414-1.414m-11.314 0l-1.414 1.414m11.314-11.314L9.05 9.05m11.314 0l-1.414-1.414" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Compass: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" strokeWidth={2} />
      <polygon points="12 2 15 8 12 14 9 8 12 2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Zap: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

interface ServiceCardProps {
  service: Service;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const Icon = iconComponents[service.icon] || iconComponents.Code;

  return (
    <article className={cn('group', className)}>
      <div className="bg-card border border-default rounded-xl p-6 h-full transition-colors hover:border-accent/50">
        <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
          <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
        </div>

        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" size="sm" style={{ borderColor: categoryColors[service.category] }}>
            <span style={{ color: categoryColors[service.category] }}>{categoryLabels[service.category]}</span>
          </Badge>
          {service.pricing === 'fixed' && service.startingPrice && (
            <Badge variant="accent" size="sm">{service.startingPrice}</Badge>
          )}
        </div>

        <h3 className="text-heading-md font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
          {service.title}
        </h3>
        <p className="text-body-md text-secondary mb-4">{service.shortDescription}</p>

        <ul className="space-y-3 mb-6" role="list">
          {service.features.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex gap-3 text-body-sm text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" aria-hidden="true" />
              <span className="font-medium">{feature.title}</span>
            </li>
          ))}
          {service.features.length > 3 && (
            <li className="flex gap-3 text-body-sm text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-muted mt-2 flex-shrink-0" aria-hidden="true" />
              +{service.features.length - 3} more features
            </li>
          )}
        </ul>

        <div className="pt-4 border-t border-default flex items-center justify-between">
          <div className="flex items-center gap-2 text-body-sm text-muted">
            {service.timeline && (
              <>
                <span>⏱</span>
                <span>{service.timeline}</span>
              </>
            )}
          </div>
          <Link href="/contact" className="btn-base ghost sm">
            Learn More
            <span className="inline-block rtl:rotate-180" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}