# ARCHITECTURE — Rayen Mkadmini Personal Portfolio

## Technology Stack

### Core Framework
- **Next.js 14+** with App Router
- **React 18+**
- **TypeScript 5+** (strict mode)

### Styling & UI
- **Tailwind CSS 3+** for utility-first styling
- **CSS Variables** for design tokens
- **Framer Motion** for animations
- **Lucide React** for icons

### Internationalization
- **next-intl** for i18n routing and translations
- Support for: en, fr, ar, ar-TN (Tunisian Arabic)
- Architecture ready for 20+ locales

### Image & Media
- **Next.js Image** for optimization
- **Sharp** for image processing
- WebP/AVIF formats

### Forms & Validation
- **React Hook Form** for form handling
- **Zod** for schema validation
- **Server Actions** for secure submission

### SEO & Metadata
- **Next.js Metadata API**
- **JSON-LD** structured data
- **next-sitemap** for sitemap generation

### Development Tools
- **ESLint** with Next.js config
- **Prettier** for formatting
- **TypeScript** strict mode
- **Husky** for git hooks

### Testing
- **Vitest** for unit tests
- **Playwright** for E2E tests
- **Testing Library** for component tests

### Deployment
- **Vercel** (primary)
- **Edge Functions** for middleware
- **ISR** for static content

## Project Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx          # Root layout with providers
│   │   ├── page.tsx            # Homepage
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── skills/
│   │   │   └── page.tsx
│   │   ├── experience/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── resume/
│   │   │   └── page.tsx
│   │   ├── blog/
│   │   │   └── page.tsx
│   │   ├── uses/
│   │   │   └── page.tsx
│   │   ├── privacy/
│   │   │   └── page.tsx
│   │   ├── not-found.tsx
│   │   └── globals.css
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Redirect to /en
│   ├── robots.txt
│   └── sitemap.ts
├── components/
│   ├── ui/                     # Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Textarea.tsx
│   │   ├── Select.tsx
│   │   ├── Badge.tsx
│   │   ├── Separator.tsx
│   │   ├── Avatar.tsx
│   │   └── Tooltip.tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   ├── LanguageSelector.tsx
│   │   └── ThemeToggle.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── Capabilities.tsx
│   │   ├── Achievements.tsx
│   │   ├── ExperienceTimeline.tsx
│   │   └── ContactCTA.tsx
│   ├── projects/
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectFilter.tsx
│   │   ├── ProjectGrid.tsx
│   │   └── ProjectDetail.tsx
│   ├── about/
│   │   ├── Biography.tsx
│   │   ├── Journey.tsx
│   │   ├── Philosophy.tsx
│   │   └── Interests.tsx
│   ├── skills/
│   │   ├── SkillCategory.tsx
│   │   ├── SkillTag.tsx
│   │   └── SkillsGrid.tsx
│   ├── experience/
│   │   ├── ExperienceTimeline.tsx
│   │   └── ExperienceCard.tsx
│   ├── services/
│   │   ├── ServiceCard.tsx
│   │   └── ServicesGrid.tsx
│   ├── contact/
│   │   ├── ContactForm.tsx
│   │   ├── ContactInfo.tsx
│   │   └── SocialLinks.tsx
│   ├── animations/
│   │   ├── ScrollReveal.tsx
│   │   ├── TextReveal.tsx
│   │   ├── Parallax.tsx
│   │   └── CustomCursor.tsx
│   └── providers/
│       ├── I18nProvider.tsx
│       └── ThemeProvider.tsx
├── lib/
│   ├── i18n/
│   │   ├── config.ts           # Locale configuration
│   │   ├── routing.ts          # Routing helpers
│   │   └── translations/       # Translation files
│   │       ├── en/
│   │       │   ├── common.json
│   │       │   ├── home.json
│   │       │   ├── about.json
│   │       │   ├── projects.json
│   │       │   ├── skills.json
│   │       │   ├── experience.json
│   │       │   ├── services.json
│   │       │   ├── contact.json
│   │       │   └── seo.json
│   │       ├── fr/
│   │       │   └── (same structure)
│   │       ├── ar/
│   │       │   └── (same structure)
│   │       └── ar-TN/
│   │           └── (same structure)
│   ├── utils/
│   │   ├── cn.ts               # Classnames utility
│   │   ├── format.ts           # Date/number formatting
│   │   ├── validation.ts       # Zod schemas
│   │   └── seo.ts              # SEO helpers
│   ├── data/
│   │   ├── projects.ts         # Project data
│   │   ├── skills.ts           # Skills data
│   │   ├── experience.ts       # Experience data
│   │   ├── services.ts         # Services data
│   │   └── site.ts             # Site config
│   ├── hooks/
│   │   ├── useScroll.ts
│   │   ├── useIntersection.ts
│   │   ├── useReducedMotion.ts
│   │   └── useLocale.ts
│   └── constants/
│       ├── design-tokens.ts
│       └── breakpoints.ts
├── styles/
│   └── globals.css
├── types/
│   ├── project.ts
│   ├── skill.ts
│   ├── experience.ts
│   ├── service.ts
│   └── global.d.ts
├── middleware.ts               # i18n middleware
└── next.config.ts
```

## Design System Architecture

### Color Palette (CSS Variables)
```css
:root {
  /* Dark Premium Theme */
  --color-bg-primary: #0a0a0a;
  --color-bg-secondary: #111111;
  --color-bg-tertiary: #1a1a1a;
  --color-bg-card: #141414;
  --color-bg-hover: #1e1e1e;

  --color-text-primary: #ffffff;
  --color-text-secondary: #a3a3a3;
  --color-text-muted: #737373;
  --color-text-inverse: #0a0a0a;

  --color-accent: #d4a853;        /* Gold/Champagne */
  --color-accent-hover: #e8c06b;
  --color-accent-muted: #d4a85333;

  --color-border: #2a2a2a;
  --color-border-light: #3a3a3a;

  --color-success: #22c55e;
  --color-warning: #f59e0b;
  --color-error: #ef4444;

  /* Light Theme (optional) */
  --color-bg-primary-light: #fafafa;
  --color-bg-secondary-light: #ffffff;
  /* ... */
}
```

### Typography Scale
- **Display XL**: 6rem / 1 (clamp 4rem - 8rem)
- **Display LG**: 4.5rem / 1.1 (clamp 3rem - 6rem)
- **Display MD**: 3rem / 1.15 (clamp 2.5rem - 4rem)
- **Display SM**: 2.25rem / 1.2 (clamp 2rem - 3rem)
- **Heading XL**: 2rem / 1.3
- **Heading LG**: 1.5rem / 1.4
- **Heading MD**: 1.25rem / 1.4
- **Heading SM**: 1.125rem / 1.4
- **Body LG**: 1.125rem / 1.6
- **Body MD**: 1rem / 1.6
- **Body SM**: 0.875rem / 1.5
- **Caption**: 0.75rem / 1.5

### Spacing System
- Base unit: 4px (0.25rem)
- Scale: 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96

### Breakpoints
- **xs**: 320px
- **sm**: 375px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1440px
- **2xl**: 1920px

## Component Architecture Principles

### 1. Server Components First
- Default to React Server Components
- Use 'use client' only when necessary (interactivity, hooks, browser APIs)

### 2. Composition Over Inheritance
- Build composable, reusable components
- Use slots/children pattern for flexibility

### 3. Type Safety
- Strict TypeScript everywhere
- Shared types in /types
- Zod schemas for runtime validation

### 4. Performance
- Lazy load non-critical components
- Use dynamic imports for heavy features
- Optimize images with Next.js Image

### 5. Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Reduced motion support
- Color contrast compliance

## Data Flow

```
Server (App Router)
  ├── Layout (Server) → Providers (Client)
  ├── Pages (Server) → Data fetching
  ├── Components (Server) → Static content
  └── Client Components → Interactivity
       ├── Forms → Server Actions
       ├── Animations → Framer Motion
       └── State → React Context / Zustand
```

## Internationalization Flow

```
Request → Middleware (locale detection)
    → Route: /[locale]/...
    → Server Components (getTranslations)
    → Client Components (useTranslations)
    → Fallback: en
```

## Security Considerations

- **CSP Headers**: Strict content security policy
- **HSTS**: HTTP Strict Transport Security
- **X-Frame-Options**: DENY
- **X-Content-Type-Options**: nosniff
- **Referrer-Policy**: strict-origin-when-cross-origin
- **Permissions-Policy**: Restrict features
- **Form Validation**: Server-side with Zod
- **Rate Limiting**: On contact form submissions
- **Sanitization**: DOMPurify for any user content
- **Secrets**: Environment variables only, never in code

## Performance Targets

- **LCP**: < 2.5s
- **FID**: < 100ms
- **CLS**: < 0.1
- **TTFB**: < 600ms
- **Lighthouse**: 95+ all categories
