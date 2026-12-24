/**
 * Project Detail Page — Rayen Mkadmini Portfolio
 */

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, ExternalLink, Github, Calendar, Layers } from 'lucide-react';
import { Link } from '@/lib/i18n/routing';
import { Badge } from '@/components/ui/Badge';
import { siteConfig } from '@/lib/data/site';
import { projectsData, getProjectBySlug } from '@/lib/data/projects';
import { getBreadcrumbSchema } from '@/lib/seo/json-ld';

const ogLocaleMap: Record<string, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  ar: 'ar_AR',
  'ar-TN': 'ar_TN',
};

export function generateStaticParams() {
  return siteConfig.i18n.locales.flatMap((locale) =>
    projectsData.map((project) => ({
      locale,
      slug: project.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Not Found | ${siteConfig.name}`,
      robots: { index: false, follow: false },
    };
  }

  const validLocale = siteConfig.i18n.locales.includes(locale as never)
    ? locale
    : siteConfig.i18n.defaultLocale;
  const canonicalPath = `/projects/${project.slug}`;
  const ogLocale = ogLocaleMap[validLocale] ?? 'en_US';
  const alternateLocale = Object.entries(ogLocaleMap)
    .filter(([key]) => key !== validLocale)
    .map(([, value]) => value);

  const title = `${project.title} — ${siteConfig.name}`;
  const description = project.shortDescription;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: {
      canonical: `/${validLocale}${canonicalPath}`,
      languages: {
        en: `/en${canonicalPath}`,
        fr: `/fr${canonicalPath}`,
        ar: `/ar${canonicalPath}`,
        'ar-TN': `/ar-TN${canonicalPath}`,
        'x-default': `/en${canonicalPath}`,
      },
    },
    openGraph: {
      type: 'article',
      locale: ogLocale,
      alternateLocale,
      url: `${siteConfig.url}/${validLocale}${canonicalPath}`,
      siteName: siteConfig.brandName,
      title,
      description,
      images: [
        {
          url: project.ogImage || '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title,
      description,
      images: [project.ogImage || '/og-image.jpg'],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const tProj = await getTranslations({ locale, namespace: 'projects' });

  const statusLabel =
    project.status === 'completed'
      ? tCommon('status.completed')
      : project.status === 'in-progress'
        ? tCommon('status.inProgress')
        : project.status === 'planned'
          ? tCommon('status.planned')
          : tCommon('status.archived');

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: tCommon('nav.home'), path: `/${locale}` },
    { name: tCommon('nav.projects'), path: `/${locale}/projects` },
    { name: project.title, path: `/${locale}/projects/${project.slug}` },
  ]);

  const relatedProjects = projectsData
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen py-16 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="container-custom">
        <div className="mb-10">
          <Link
            href="/projects"
            className="btn-base ghost sm inline-flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            {tCommon('nav.projects')}
          </Link>
        </div>

        <header className="max-w-4xl mb-14">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <Badge variant="outline" size="md">
              {tProj(`filters.categories.${project.category}`)}
            </Badge>
            <Badge
              variant={
                project.status === 'completed'
                  ? 'success'
                  : project.status === 'in-progress'
                    ? 'warning'
                    : 'default'
              }
              size="md"
              dot
            >
              {statusLabel}
            </Badge>
          </div>

          <h1 className="text-display-md font-bold text-primary mb-5">
            {project.title}
          </h1>
          <p className="text-body-lg text-secondary leading-relaxed max-w-3xl">
            {project.fullDescription || project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-body-sm text-muted">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>
                <strong className="text-primary">{tCommon('labels.role')}:</strong>{' '}
                {project.role}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
              <span dir="ltr">
                {project.startDate.split('-')[0]}
                {project.endDate ? ` — ${project.endDate.split('-')[0]}` : ''}
              </span>
            </div>
          </div>

          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="btn-base primary md inline-flex items-center gap-2"
                >
                  {link.type === 'demo' && <ExternalLink className="h-4 w-4" aria-hidden="true" />}
                  {link.type === 'repository' && <Github className="h-4 w-4" aria-hidden="true" />}
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2 space-y-8">
            {project.problem && (
              <section className="rounded-xl bg-card border border-default p-6 lg:p-8">
                <h2 className="text-heading-lg font-semibold text-primary mb-3">
                  {tCommon('labels.problem')}
                </h2>
                <p className="text-body-md text-secondary leading-relaxed">
                  {project.problem}
                </p>
              </section>
            )}

            {project.solution && (
              <section className="rounded-xl bg-card border border-default p-6 lg:p-8">
                <h2 className="text-heading-lg font-semibold text-primary mb-3">
                  {tCommon('labels.solution')}
                </h2>
                <p className="text-body-md text-secondary leading-relaxed">
                  {project.solution}
                </p>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            <section className="rounded-xl bg-card border border-default p-6">
              <h2 className="text-heading-md font-semibold text-primary mb-4">
                {tCommon('labels.technologies')}
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech.name}
                    dir="ltr"
                    className="px-3 py-1.5 text-body-sm bg-tertiary text-secondary rounded-md border border-default"
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </section>
          </aside>
        </div>

        <section aria-labelledby="related-projects-title">
          <h2
            id="related-projects-title"
            className="text-heading-xl font-semibold text-primary mb-8"
          >
            {tCommon('labels.relatedProjects')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((related) => (
              <Link
                key={related.slug}
                href={`/projects/${related.slug}`}
                className="group rounded-xl bg-card border border-default p-6 hover:border-accent/50 transition-colors block"
              >
                <Badge variant="outline" size="sm" className="mb-3">
                  {tProj(`filters.categories.${related.category}`)}
                </Badge>
                <h3 className="text-heading-md font-semibold text-primary group-hover:text-accent transition-colors mb-2">
                  {related.title}
                </h3>
                <p className="text-body-sm text-secondary line-clamp-2">
                  {related.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
