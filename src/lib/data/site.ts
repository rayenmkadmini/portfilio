/**
 * Site Configuration — Rayen Mkadmini Portfolio
 * Central configuration for all site metadata and settings
 */

export const siteConfig = {
  // Basic info
  name: 'Rayen Mkadmini',
  brandName: 'RAYEN MKADMINI',
  tagline: 'Founder & CEO of NUQYAN. Software Developer. AI & Automation Enthusiast. Creative Technologist.',
  description: 'Personal portfolio of Rayen Mkadmini — Founder & CEO of NUQYAN, Full-Stack Developer, AI & Automation Enthusiast, and Creative Technology Professional based in Tunisia.',

  // URLs
  url: 'https://rayenmkadmini.nuqyan.tn',
  secondaryUrl: 'https://rayenmkadmini.vercel.app',
  ogImage: '/og-image.jpg',
  twitterHandle: '@rayenmkadmini',

  // Contact
  email: 'hello@rayenmkadmini.com',
  location: 'Tunisia',
  timezone: 'Africa/Tunis',

  // Social links (update with real URLs)
  social: {
    github: 'https://github.com/rayenmkadmini',
    linkedin: 'https://linkedin.com/in/rayenmkadmini',
    twitter: 'https://twitter.com/rayenmkadmini',
    instagram: 'https://instagram.com/rayenmkadmini',
    youtube: 'https://youtube.com/@rayenmkadmini',
  },

  // Navigation
  navigation: [
    { href: '/', labelKey: 'nav.home' },
    { href: '/about', labelKey: 'nav.about' },
    { href: '/projects', labelKey: 'nav.projects' },
    { href: '/skills', labelKey: 'nav.skills' },
    { href: '/experience', labelKey: 'nav.experience' },
    { href: '/services', labelKey: 'nav.services' },
    { href: '/contact', labelKey: 'nav.contact' },
  ],

  // Footer
  footer: {
    copyright: `© ${new Date().getFullYear()} Rayen Mkadmini. All rights reserved.`,
    links: {
      legal: [
        { href: '/privacy', labelKey: 'footer.privacy' },
        { href: '/terms', labelKey: 'footer.terms' },
      ],
      social: [
        { href: 'https://github.com/rayenmkadmini', label: 'GitHub', icon: 'github' },
        { href: 'https://linkedin.com/in/rayenmkadmini', label: 'LinkedIn', icon: 'linkedin' },
        { href: 'https://twitter.com/rayenmkadmini', label: 'Twitter', icon: 'twitter' },
      ],
    },
  },

  // SEO
  seo: {
    titleTemplate: '%s | Rayen Mkadmini',
    defaultTitle: 'Rayen Mkadmini — Founder, Developer, AI Enthusiast',
    description: 'Personal portfolio of Rayen Mkadmini — Founder & CEO of NUQYAN, Full-Stack Developer, AI & Automation Enthusiast, and Creative Technology Professional.',
    keywords: [
      'Rayen Mkadmini',
      'Rayen Mkadmini Developer',
      'Rayen Mkadmini Founder',
      'Rayen Mkadmini Portfolio',
      'Rayen Mkadmini NUQYAN',
      'Full-Stack Developer Tunisia',
      'AI Developer Tunisia',
      'Software Engineer Portfolio',
      'NUQYAN Founder',
    ],
    authors: [{ name: 'Rayen Mkadmini', url: 'https://rayenmkadmini.nuqyan.tn' }],
    creator: 'Rayen Mkadmini',
    publisher: 'Rayen Mkadmini',
    robots: 'index, follow',
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: 'https://rayenmkadmini.nuqyan.tn',
      siteName: 'Rayen Mkadmini Portfolio',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@rayenmkadmini',
      creator: '@rayenmkadmini',
    },
    verification: {
      google: '',
      yandex: '',
      yahoo: '',
      other: {
        'me': 'https://github.com/rayenmkadmini',
      },
    },
  },

  // Internationalization
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'ar', 'ar-TN'] as const,
    localeNames: {
      en: 'English',
      fr: 'Français',
      ar: 'العربية',
      'ar-TN': 'تونسي',
    },
    localeFlags: {
      en: '🇺🇸',
      fr: '🇫🇷',
      ar: '🇸🇦',
      'ar-TN': '🇹🇳',
    },
    rtlLocales: ['ar', 'ar-TN'] as const,
  },

  // Theme
  theme: {
    default: 'dark',
    respectsSystem: true,
    storageKey: 'rayen-portfolio-theme',
  },

  // Analytics
  analytics: {
    enabled: process.env.NODE_ENV === 'production',
    provider: 'vercel', // or 'ga4', 'plausible', 'umami'
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID,
  },

  // Features
  features: {
    blog: false,
    newsletter: false,
    darkMode: true,
    animations: true,
    customCursor: true,
    threeD: false,
  },

  // Performance
  performance: {
    imageFormats: ['avif', 'webp'],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 512, 768, 1024, 1536, 2048],
    fontDisplay: 'swap',
  },
} as const;

export type SiteConfig = typeof siteConfig;
export type Locale = (typeof siteConfig.i18n.locales)[number];