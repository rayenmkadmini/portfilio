/**
 * Global Type Definitions — Rayen Mkadmini Portfolio
 */

/// <reference types="next" />
/// <reference types="next/image-types/global" />

// Environment variables
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: 'development' | 'production' | 'test';
    NEXT_PUBLIC_SITE_URL: string;
    NEXT_PUBLIC_SITE_NAME: string;
    NEXT_PUBLIC_DEFAULT_LOCALE: string;
    CONTACT_EMAIL: string;
    CONTACT_FORM_ENDPOINT?: string;
    RECAPTCHA_SECRET_KEY?: string;
    RECAPTCHA_SITE_KEY?: string;
    ANALYTICS_ID?: string;
    SENTRY_DSN?: string;
  }
}

// Next-intl extensions
declare module 'next-intl' {
  interface LocaleConfig {
    en: 'English';
    fr: 'Français';
    ar: 'العربية';
    'ar-TN': 'تونسي';
  }
}

// CSS Modules
declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

// SVG imports
declare module '*.svg' {
  import type { FC, SVGProps } from 'react';
  const content: FC<SVGProps<SVGSVGElement>>;
  export default content;
}

// Image imports
declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.jpeg' {
  const content: string;
  export default content;
}

declare module '*.gif' {
  const content: string;
  export default content;
}

declare module '*.webp' {
  const content: string;
  export default content;
}

declare module '*.avif' {
  const content: string;
  export default content;
}

// JSON imports
declare module '*.json' {
  const content: Record<string, unknown>;
  export default content;
}

// Global window extensions
interface Window {
  __NEXT_DATA__: unknown;
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
}

// Custom HTML attributes for i18n
namespace JSX {
  interface HTMLAttributes<T> extends AriaAttributes, DOMAttributes<T> {
    lang?: string;
    dir?: 'ltr' | 'rtl';
  }
}