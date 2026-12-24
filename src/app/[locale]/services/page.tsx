/**
 * Services Page — Rayen Mkadmini Portfolio
 */

import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { ScrollReveal } from '@/components/animations';
import { ServiceCard } from '@/components/services/ServiceCard';
import { getPageMetadata } from '@/lib/seo/page-metadata';
import type { Service } from '@/types/service';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata({ locale, namespace: 'services' });
}

const services: Service[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    shortDescription: 'Modern, performant web applications built with React, Next.js, and TypeScript.',
    fullDescription: 'I build scalable web applications from concept to deployment. Whether you need a marketing site, a complex dashboard, or a progressive web app, I deliver clean code, great UX, and maintainable architecture.',
    icon: 'Code',
    category: 'development',
    features: [
      { title: 'React/Next.js Applications', description: 'Server-side rendered, SEO-optimized, performant' },
      { title: 'TypeScript-First Development', description: 'Type-safe codebases that scale with confidence' },
      { title: 'Component Libraries & Design Systems', description: 'Reusable, accessible UI components' },
      { title: 'Performance Optimization', description: 'Core Web Vitals, lazy loading, bundle optimization' },
    ],
    process: [
      { step: 1, title: 'Discovery & Requirements', description: 'Understanding goals, users, and technical constraints' },
      { step: 2, title: 'Architecture & Tech Stack', description: 'Choosing the right tools for the job' },
      { step: 3, title: 'Development & Testing', description: 'Iterative development with automated testing' },
      { step: 4, title: 'Deployment & Monitoring', description: 'Production deployment with observability' },
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'AWS'],
    deliverables: ['Source code', 'Documentation', 'Deployment pipeline', 'Performance report'],
    timeline: '4-12 weeks',
    pricing: 'custom',
    isActive: true,
    order: 1,
  },
  {
    id: 'fullstack-applications',
    title: 'Full-Stack Applications',
    shortDescription: 'End-to-end product development including frontend, backend, database, and infrastructure.',
    fullDescription: 'Complete product development from database design to user interface. I handle the full stack so you don\'t need to coordinate multiple vendors.',
    icon: 'Layers',
    category: 'development',
    features: [
      { title: 'Database Design & Optimization', description: 'PostgreSQL, MongoDB, schema design, indexing' },
      { title: 'REST & GraphQL APIs', description: 'Well-documented, versioned, secure APIs' },
      { title: 'Authentication & Authorization', description: 'JWT, OAuth, RBAC, multi-factor auth' },
      { title: 'Real-time Features', description: 'WebSockets, Server-Sent Events, live updates' },
    ],
    process: [
      { step: 1, title: 'Data Modeling', description: 'Designing schemas that scale' },
      { step: 2, title: 'API Development', description: 'Building robust, documented endpoints' },
      { step: 3, title: 'Frontend Integration', description: 'Connecting UI to backend seamlessly' },
      { step: 4, title: 'DevOps & Scaling', description: 'Containerization, CI/CD, monitoring' },
    ],
    technologies: ['Node.js', 'Python', 'PostgreSQL', 'Prisma', 'Docker', 'AWS'],
    deliverables: ['API documentation', 'Database schema', 'Admin panel', 'API client'],
    timeline: '8-20 weeks',
    pricing: 'custom',
    isActive: true,
    order: 2,
  },
  {
    id: 'business-software',
    title: 'Business Software (ERP/CRM/SaaS)',
    shortDescription: 'Custom business management platforms tailored to your operations and workflows.',
    fullDescription: 'Off-the-shelf software forces you to adapt your processes. Custom business software adapts to you. I build ERPs, CRMs, and SaaS platforms that match your unique workflows.',
    icon: 'Building',
    category: 'development',
    features: [
      { title: 'Workflow Automation', description: 'Eliminate manual processes and reduce errors' },
      { title: 'Multi-tenant Architecture', description: 'SaaS-ready with data isolation' },
      { title: 'Reporting & Analytics', description: 'Dashboards, exports, scheduled reports' },
      { title: 'Integration Capabilities', description: 'API-first design for third-party connections' },
    ],
    process: [
      { step: 1, title: 'Process Mapping', description: 'Understanding current workflows and pain points' },
      { step: 2, title: 'System Design', description: 'Architecture that supports your growth' },
      { step: 3, title: 'Module Development', description: 'Building features in priority order' },
      { step: 4, title: 'Migration & Training', description: 'Smooth transition with team onboarding' },
    ],
    technologies: ['Next.js', 'PostgreSQL', 'Prisma', 'TypeScript', 'Docker', 'AWS'],
    deliverables: ['Custom modules', 'User training', 'Data migration', 'Admin documentation'],
    timeline: '12-32 weeks',
    pricing: 'custom',
    isActive: true,
    order: 3,
  },
  {
    id: 'ai-integration',
    title: 'AI Integration & Automation',
    shortDescription: 'LLM-powered features, intelligent workflows, and custom AI solutions for your product.',
    fullDescription: 'AI isn\'t just a buzzword—it\'s a tool that can transform user experiences and automate complex workflows. I integrate LLMs, build RAG systems, and create AI agents that deliver real value.',
    icon: 'Brain',
    category: 'ai',
    features: [
      { title: 'LLM Integration (OpenAI, Anthropic, Local)', description: 'Chat, completion, embedding, function calling' },
      { title: 'RAG (Retrieval-Augmented Generation)', description: 'Knowledge bases, document Q&A, semantic search' },
      { title: 'AI Agents & Workflows', description: 'Multi-step automation with tool use' },
      { title: 'Prompt Engineering & Evaluation', description: 'Reliable, tested, cost-optimized prompts' },
    ],
    process: [
      { step: 1, title: 'Use Case Identification', description: 'Finding high-impact AI opportunities' },
      { step: 2, title: 'Prototype & Evaluation', description: 'Rapid validation with real data' },
      { step: 3, title: 'Production Integration', description: 'Robust, monitored, cost-controlled' },
      { step: 4, title: 'Continuous Improvement', description: 'Feedback loops, A/B testing, model updates' },
    ],
    technologies: ['OpenAI', 'Anthropic', 'LangChain', 'Pinecone', 'Python', 'Next.js'],
    deliverables: ['AI features', 'Evaluation framework', 'Cost monitoring', 'Prompt library'],
    timeline: '4-16 weeks',
    pricing: 'custom',
    isActive: true,
    order: 4,
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription: 'User-centered design from research to high-fidelity prototypes and design systems.',
    fullDescription: 'Great products start with great design. I combine user research, interaction design, and visual design to create interfaces that are both beautiful and functional.',
    icon: 'Palette',
    category: 'design',
    features: [
      { title: 'User Research & Personas', description: 'Understanding your users deeply' },
      { title: 'Wireframing & Prototyping', description: 'Low-fi to high-fi interactive prototypes' },
      { title: 'Design Systems', description: 'Scalable component libraries with tokens' },
      { title: 'Usability Testing', description: 'Validating designs with real users' },
    ],
    process: [
      { step: 1, title: 'Research & Discovery', description: 'User interviews, competitive analysis, audits' },
      { step: 2, title: 'Ideation & Wireframes', description: 'User flows, information architecture, low-fi' },
      { step: 3, title: 'Visual Design', description: 'High-fidelity mockups, motion, accessibility' },
      { step: 4, title: 'Handoff & Validation', description: 'Design specs, component library, testing' },
    ],
    technologies: ['Figma', 'Principle', 'Storybook', 'Tailwind CSS'],
    deliverables: ['Design system', 'Prototypes', 'Design tokens', 'Accessibility audit'],
    timeline: '4-10 weeks',
    pricing: 'custom',
    isActive: true,
    order: 5,
  },
  {
    id: 'branding',
    title: 'Brand Identity & Graphic Design',
    shortDescription: 'Complete brand identity systems including logo, typography, color, and brand guidelines.',
    fullDescription: 'Your brand is how people remember you. I create distinctive visual identities that communicate your values and differentiate you in the market.',
    icon: 'Sparkles',
    category: 'design',
    features: [
      { title: 'Logo Design & Variations', description: 'Primary, secondary, icon, responsive logos' },
      { title: 'Typography & Color Systems', description: 'Scalable, accessible, on-brand' },
      { title: 'Brand Guidelines', description: 'Usage rules, do\'s and don\'ts, templates' },
      { title: 'Marketing Collateral', description: 'Business cards, presentations, social templates' },
    ],
    process: [
      { step: 1, title: 'Brand Strategy', description: 'Values, positioning, personality, audience' },
      { step: 2, title: 'Visual Exploration', description: 'Moodboards, concepts, direction selection' },
      { step: 3, title: 'Refinement & System', description: 'Finalizing logo, colors, typography, guidelines' },
      { step: 4, title: 'Delivery & Assets', description: 'All formats, templates, implementation guide' },
    ],
    technologies: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Principle'],
    deliverables: ['Logo package', 'Brand guidelines', 'Templates', 'Asset library'],
    timeline: '3-8 weeks',
    pricing: 'fixed',
    startingPrice: '$2,000',
    isActive: true,
    order: 6,
  },
  {
    id: 'technical-consulting',
    title: 'Technical Consulting & Architecture',
    shortDescription: 'Strategic technical guidance, architecture reviews, and team mentorship.',
    fullDescription: 'Sometimes you need an experienced perspective on your technical decisions. I provide architecture reviews, technology selection guidance, and strategic consulting for engineering teams.',
    icon: 'Compass',
    category: 'consulting',
    features: [
      { title: 'Architecture Review', description: 'Scalability, security, maintainability assessment' },
      { title: 'Technology Selection', description: 'Choosing the right stack for your context' },
      { title: 'Code Quality & Best Practices', description: 'Standards, patterns, review processes' },
      { title: 'Team Mentoring', description: 'Upskilling, code reviews, career growth' },
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Current state analysis and gap identification' },
      { step: 2, title: 'Recommendations', description: 'Prioritized action plan with trade-offs' },
      { step: 3, title: 'Implementation Support', description: 'Hands-on guidance during execution' },
      { step: 4, title: 'Follow-up', description: 'Progress review and course correction' },
    ],
    technologies: [],
    deliverables: ['Architecture report', 'Decision records', 'Implementation roadmap', 'Best practices guide'],
    timeline: 'Ongoing or project-based',
    pricing: 'hourly',
    isActive: true,
    order: 7,
  },
  {
    id: 'automation',
    title: 'Workflow Automation (n8n, Zapier, Custom)',
    shortDescription: 'Automate repetitive tasks and connect your tools without writing code.',
    fullDescription: 'Manual processes waste time and introduce errors. I build automated workflows using n8n, Zapier, or custom solutions that connect your apps and streamline operations.',
    icon: 'Zap',
    category: 'ai',
    features: [
      { title: 'Process Automation', description: 'Lead routing, data sync, notifications, reporting' },
      { title: 'Custom Integrations', description: 'Connect apps without native integrations' },
      { title: 'Self-hosted n8n', description: 'Full control, privacy, cost-effective at scale' },
      { title: 'Monitoring & Error Handling', description: 'Reliable automations with alerting' },
    ],
    process: [
      { step: 1, title: 'Process Audit', description: 'Identifying automation opportunities' },
      { step: 2, title: 'Workflow Design', description: 'Mapping triggers, actions, conditions' },
      { step: 3, title: 'Build & Test', description: 'Iterative development with real data' },
      { step: 4, title: 'Deploy & Monitor', description: 'Production deployment with observability' },
    ],
    technologies: ['n8n', 'Zapier', 'Make', 'Custom Node.js', 'Docker'],
    deliverables: ['Automated workflows', 'Documentation', 'Monitoring setup', 'Training'],
    timeline: '2-6 weeks',
    pricing: 'fixed',
    startingPrice: '$1,000',
    isActive: true,
    order: 8,
  },
];

function getTranslationArray<T>(t: { raw: (key: string) => unknown }, key: string): T[] {
  try {
    const result = t.raw(key);
    return Array.isArray(result) ? (result as T[]) : [];
  } catch {
    return [];
  }
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('services');

  const processSteps = getTranslationArray<{ title: string; description: string }>(t, 'process.steps');

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-28" aria-labelledby="services-hero-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h1 id="services-hero-title" className="text-display-md font-bold text-primary">
                {t('hero.title')}
              </h1>
              <p className="mt-4 text-body-lg text-secondary">
                {t('hero.subtitle')}
              </p>
            </header>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-10 lg:py-16" aria-labelledby="services-grid-title">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ScrollReveal key={service.id} animation="slide-up" delay={200 + index * 50}>
                <ServiceCard service={service} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-secondary/50" aria-labelledby="process-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <header className="max-w-3xl mx-auto text-center mb-16">
              <h2 id="process-title" className="text-heading-xl font-semibold text-primary">
                {t('process.title')}
              </h2>
            </header>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {processSteps.map((step: { title: string; description: string }, index: number) => (
              <ScrollReveal key={index} animation="slide-up" delay={200 + index * 100}>
                <article className="text-center p-6 rounded-xl bg-card border border-default">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 text-accent font-bold text-heading-lg">
                    {index + 1}
                  </div>
                  <h3 className="text-heading-md font-semibold text-primary mb-2">{step.title}</h3>
                  <p className="text-body-md text-secondary">{step.description}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28" aria-labelledby="cta-title">
        <div className="container-custom">
          <ScrollReveal animation="slide-up" delay={100}>
            <div className="max-w-2xl mx-auto text-center">
              <h2 id="cta-title" className="text-display-sm font-bold text-primary mb-6">
                {t('cta.title')}
              </h2>
              <p className="text-body-lg text-secondary mb-8">
                {t('cta.description')}
              </p>
              <Link href="/contact" className="btn-base primary lg inline-flex items-center gap-2">
                {t('cta.button')}
                <span className="inline-block rtl:rotate-180" aria-hidden="true">→</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}