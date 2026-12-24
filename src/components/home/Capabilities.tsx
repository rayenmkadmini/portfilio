/**
 * Capabilities Component — Rayen Mkadmini Portfolio
 */

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils/cn';
import {
  Code,
  Cpu,
  Briefcase,
  Palette,
  Cloud,
  Shield,
} from 'lucide-react';

const capabilityIcons = [Code, Cpu, Briefcase, Palette, Cloud, Shield];

interface CapabilitiesProps {
  className?: string;
}

export function Capabilities({ className }: CapabilitiesProps) {
  const t = useTranslations('home.capabilities');
  const rawItems = t.raw('items');
  const items = Array.isArray(rawItems)
    ? (rawItems as { title: string; description: string }[])
    : [];

  return (
    <section
      id="capabilities"
      className={cn('py-20 lg:py-28 bg-secondary/50', className)}
      aria-labelledby="capabilities-title"
    >
      <div className="container-custom">
        <header className="max-w-2xl mx-auto text-center mb-16">
          <h2
            id="capabilities-title"
            className="text-heading-xl font-semibold text-primary"
          >
            {t('title')}
          </h2>
          <p className="mt-4 text-body-lg text-secondary">
            {t('subtitle')}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((capability, index) => {
            const Icon = capabilityIcons[index % capabilityIcons.length];
            return (
              <article
                key={capability.title}
                className={cn(
                  'group p-6 rounded-xl bg-card border border-default',
                  'hover:border-accent/50 transition-colors',
                  'animate-fade-in animate-slide-up',
                  `delay-${(index % 6) + 1}`
                )}
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                </div>
                <h3 className="text-heading-sm font-semibold text-primary mb-2">
                  {capability.title}
                </h3>
                <p className="text-body-md text-secondary">
                  {capability.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}