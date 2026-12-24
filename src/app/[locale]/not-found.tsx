/**
 * Not Found Page — Rayen Mkadmini Portfolio
 */

import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { FolderKanban, User, Mail, ArrowLeft } from 'lucide-react';

export default async function NotFound() {
  const t = await getTranslations('common');

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <span className="text-display-xl font-bold text-accent/20">404</span>
        </div>

        <h1 className="text-heading-xl font-semibold text-primary mb-4">
          {t('notFound.title')}
        </h1>

        <p className="text-body-lg text-secondary mb-8">
          {t('notFound.description')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="btn-base primary lg flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            {t('notFound.backHome')}
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-4 text-center">
          <Link href="/projects" className="p-4 rounded-xl bg-card border border-default hover:border-accent/50 transition-colors flex flex-col items-center">
            <FolderKanban className="h-6 w-6 mb-2 text-secondary" aria-hidden="true" />
            <span className="text-body-sm text-secondary">{t('nav.projects')}</span>
          </Link>
          <Link href="/about" className="p-4 rounded-xl bg-card border border-default hover:border-accent/50 transition-colors flex flex-col items-center">
            <User className="h-6 w-6 mb-2 text-secondary" aria-hidden="true" />
            <span className="text-body-sm text-secondary">{t('nav.about')}</span>
          </Link>
          <Link href="/contact" className="p-4 rounded-xl bg-card border border-default hover:border-accent/50 transition-colors flex flex-col items-center">
            <Mail className="h-6 w-6 mb-2 text-secondary" aria-hidden="true" />
            <span className="text-body-sm text-secondary">{t('nav.contact')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}