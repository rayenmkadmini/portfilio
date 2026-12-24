/**
 * Featured Projects Component — Rayen Mkadmini Portfolio
 */

'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils/cn';
import type { Project } from '@/types/project';

interface FeaturedProjectsProps {
  projects: Project[];
  className?: string;
}

export function FeaturedProjects({ projects, className }: FeaturedProjectsProps) {
  const t = useTranslations('home.featuredProjects');
  const tCommon = useTranslations('common');
  const tProj = useTranslations('projects');
  const featuredProjects = projects.filter(p => p.isFeatured).slice(0, 4);

  if (featuredProjects.length === 0) return null;

  const statusLabel = (status: string) => {
    if (status === 'completed') return tCommon('status.completed');
    if (status === 'in-progress') return tCommon('status.inProgress');
    if (status === 'planned') return tCommon('status.planned');
    return status;
  };

  return (
    <section
      id="featured-projects"
      className={cn('py-20 lg:py-28', className)}
      aria-labelledby="featured-projects-title"
    >
      <div className="container-custom">
        <header className="max-w-2xl mx-auto text-center mb-16">
          <h2
            id="featured-projects-title"
            className="text-heading-xl font-semibold text-primary"
          >
            {t('title')}
          </h2>
          <p className="mt-4 text-body-lg text-secondary">
            {t('subtitle')}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProjects.map((project, index) => (
            <article key={project.slug} className="group">
              <Link
                href={`/projects/${project.slug}`}
                className="block h-full"
              >
                <Card variant="hover" padding="none" className="h-full overflow-hidden">
                  {/* Project Image / Editorial Cover */}
                  <div className="relative aspect-video overflow-hidden border-b border-default/60">
                    {project.images[0] ? (
                      <img
                        src={project.images[0].src}
                        alt={project.images[0].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="relative w-full h-full bg-secondary flex flex-col justify-between p-5 overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-[0.07]"
                          style={{
                            backgroundImage:
                              'linear-gradient(to right, #d4a853 1px, transparent 1px), linear-gradient(to bottom, #d4a853 1px, transparent 1px)',
                            backgroundSize: '28px 28px',
                          }}
                        />
                        <div className="relative z-10 flex items-center justify-between text-xs font-mono tracking-widest text-accent/80" dir="ltr">
                          <span>0{index + 1}</span>
                          <span>{project.startDate.split('-')[0]}</span>
                        </div>
                        <div className="relative z-10 text-xl font-bold tracking-tight text-primary/90 group-hover:text-accent transition-colors" dir="ltr">
                          {project.title.split(' ')[0]}
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 start-4 end-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map(tech => (
                          <Badge key={tech.name} variant="accent" size="sm">
                            {tech.name}
                          </Badge>
                        ))}
                      </div>
                      <span className="btn-base primary sm px-3 py-1.5">
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" size="sm">
                        {tProj(`filters.categories.${project.category}`)}
                      </Badge>
                      <Badge variant={project.status === 'completed' ? 'success' : project.status === 'in-progress' ? 'warning' : 'default'} size="sm" dot>
                        {statusLabel(project.status)}
                      </Badge>
                    </div>
                    <h3 className="text-heading-md font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-body-sm text-secondary mb-4 line-clamp-2">
                      {project.shortDescription}
                    </p>
                    {project.links.length > 0 && (
                      <div className="flex items-center gap-3 pt-4 border-t border-default">
                        {project.links.map(link => (
                          <span
                            key={link.type}
                            className="flex items-center gap-1.5 text-body-sm text-muted"
                          >
                            {link.type === 'demo' && <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
                            {link.type === 'repository' && <Github className="h-3.5 w-3.5" aria-hidden="true" />}
                            <span>{link.label}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="btn-base secondary lg"
          >
            {t('viewAll')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}