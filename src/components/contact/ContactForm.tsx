/**
 * ContactForm Component — Rayen Mkadmini Portfolio
 */

'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { CheckCircle, AlertCircle, Loader2, Send } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

export function ContactForm() {
  const t = useTranslations('contact.form');
  const tCommon = useTranslations('common');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const contactSchema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, tCommon('form.nameRequired')).max(100),
        email: z.email(tCommon('form.emailInvalid')).max(254),
        subject: z.string().trim().min(5, tCommon('form.subjectRequired')).max(200),
        message: z.string().trim().min(50, tCommon('form.messageMinLength')).max(5000),
        honeypot: z.string().max(0),
      }),
    [tCommon]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      honeypot: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('submitting');
    setErrorMessage('');

    if (data.honeypot) {
      setSubmitStatus('error');
      setErrorMessage(t('error'));
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
        }),
      });

      if (!response.ok) {
        throw new Error(t('error'));
      }

      setSubmitStatus('success');
      reset();
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : t('error'));
    }
  };

  return (
    <section className="bg-card border border-default rounded-xl p-6 lg:p-8" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className="text-heading-lg font-semibold text-primary mb-2">
        {t('title')}
      </h2>
      <p className="text-body-md text-secondary mb-6">{t('description')}</p>

      {submitStatus === 'success' && (
        <div
          className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center gap-3 text-green-500 animate-fade-in"
          role="alert"
        >
          <CheckCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
          <p className="text-body-md">{t('success')}</p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div
          className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-500 animate-fade-in"
          role="alert"
        >
          <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
          <p className="text-body-md">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <Input
          label={t('fields.name.label')}
          placeholder={t('fields.name.placeholder')}
          error={errors.name?.message}
          {...register('name')}
          disabled={submitStatus === 'submitting'}
          autoComplete="name"
        />

        <Input
          label={t('fields.email.label')}
          type="email"
          dir="ltr"
          placeholder={t('fields.email.placeholder')}
          error={errors.email?.message}
          {...register('email')}
          disabled={submitStatus === 'submitting'}
          autoComplete="email"
        />

        <Input
          label={t('fields.subject.label')}
          placeholder={t('fields.subject.placeholder')}
          error={errors.subject?.message}
          {...register('subject')}
          disabled={submitStatus === 'submitting'}
        />

        <Textarea
          label={t('fields.message.label')}
          placeholder={t('fields.message.placeholder')}
          error={errors.message?.message}
          {...register('message')}
          disabled={submitStatus === 'submitting'}
          rows={6}
        />

        {/* Honeypot field — hidden from users but visible to bots */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="sr-only"
          {...register('honeypot')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={submitStatus === 'submitting'}
          rightIcon={submitStatus !== 'submitting' ? <Send className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /> : undefined}
          disabled={submitStatus === 'submitting'}
          className="mt-2"
        >
          {submitStatus === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {t('submitting')}
            </>
          ) : (
            t('submit')
          )}
        </Button>

        <p className="text-caption text-muted text-center">
          <Link href="/privacy" className="underline hover:text-accent">
            {tCommon('footer.privacy')}
          </Link>
        </p>
      </form>
    </section>
  );
}