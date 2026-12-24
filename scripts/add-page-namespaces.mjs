/**
 * Add resume, uses, and privacy translation namespaces for all locales.
 * Then regenerate merged files.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const translationsDir = path.resolve(__dirname, '../src/lib/i18n/translations');

const locales = ['en', 'fr', 'ar', 'ar-TN'];
const allNamespaces = ['common', 'home', 'about', 'projects', 'skills', 'experience', 'services', 'contact', 'seo', 'resume', 'uses', 'privacy'];

const namespaces = {
  resume: {
    en: {
      hero: { title: 'Resume / CV', subtitle: 'Download my resume or view my professional profile online' },
      download: { title: 'Download PDF Resume', description: 'Get the full details of my experience, skills, and education in a clean PDF format.', button: 'Download Resume (PDF)' },
      linkedin: { title: 'View on LinkedIn', description: 'See my complete professional history, recommendations, and connections.', button: 'View LinkedIn Profile' },
      github: { title: 'View on GitHub', description: 'Explore my open source projects, contributions, and code samples.', button: 'View GitHub Profile' },
      summary: {
        title: 'Quick Summary',
        experience: 'Experience',
        coreSkills: 'Core Skills',
        highlightedProjects: 'Highlighted Projects',
        experienceItems: ['Founder & CEO at NUQYAN (2023–present)', 'Senior Full-Stack Developer (2020–2022)', 'Lead Graphic Designer (2018–2020)'],
        skillItems: ['React, Next.js, TypeScript', 'Node.js, Python, PostgreSQL', 'AWS, Docker, CI/CD', 'AI/ML Integration, n8n', 'Figma, Adobe Creative Suite'],
        projectItems: ['NUQYAN — Digital Agency & Tech Platform', 'DARKGYM — Gym Management System', 'HAJJI SHOWROOM ERP — Business Management', 'SMART TATAOUINE — Smart City Concept', 'BAC AI STUDIO — Educational AI'],
      },
    },
    fr: {
      hero: { title: 'CV / Curriculum Vitae', subtitle: 'Téléchargez mon CV ou consultez mon profil professionnel en ligne' },
      download: { title: 'Télécharger le CV PDF', description: 'Obtenez tous les détails de mon expérience, compétences et formation dans un format PDF épuré.', button: 'Télécharger le CV (PDF)' },
      linkedin: { title: 'Voir sur LinkedIn', description: 'Consultez mon historique professionnel complet, recommandations et connections.', button: 'Voir le profil LinkedIn' },
      github: { title: 'Voir sur GitHub', description: 'Explorez mes projets open source, contributions et exemples de code.', button: 'Voir le profil GitHub' },
      summary: {
        title: 'Résumé Rapide',
        experience: 'Expérience',
        coreSkills: 'Compétences Clés',
        highlightedProjects: 'Projets En Vedette',
        experienceItems: ['Fondateur & CEO de NUQYAN (2023–présent)', 'Développeur Full-Stack Senior (2020–2022)', 'Lead Designer Graphique (2018–2020)'],
        skillItems: ['React, Next.js, TypeScript', 'Node.js, Python, PostgreSQL', 'AWS, Docker, CI/CD', 'Intégration IA/ML, n8n', 'Figma, Adobe Creative Suite'],
        projectItems: ['NUQYAN — Agence Digitale & Plateforme Tech', 'DARKGYM — Système de Gestion de Salle de Sport', 'HAJJI SHOWROOM ERP — Gestion Entreprise', 'SMART TATAOUINE — Concept de Ville Intelligente', 'BAC AI STUDIO — IA Éducative'],
      },
    },
    ar: {
      hero: { title: 'السيرة الذاتية', subtitle: 'حمّل سيرتي الذاتية أو اطّلع على ملفي المهني عبر الإنترنت' },
      download: { title: 'تحميل السيرة الذاتية PDF', description: 'احصل على التفاصيل الكاملة لخبراتي ومهاراتي وتعليمي بتنسيق PDF أنيق.', button: 'تحميل السيرة الذاتية (PDF)' },
      linkedin: { title: 'عرض على لينكد إن', description: 'اطّلع على تاريخي المهني الكامل والتوصيات والعلاقات.', button: 'عرض ملف لينكد إن' },
      github: { title: 'عرض على غيت هاب', description: 'استكشف مشاريعي مفتوحة المصدر ومساهمات وأمثلة الكود.', button: 'عرض ملف غيت هاب' },
      summary: {
        title: 'ملخص سريع',
        experience: 'الخبرة',
        coreSkills: 'المهارات الأساسية',
        highlightedProjects: 'مشاريع بارزة',
        experienceItems: ['مؤسس ومدير تنفيذي في NUQYAN (2023–حتى الآن)', 'مطور Full-Stack أول (2020–2022)', 'قائد مصمم جرافيك (2018–2020)'],
        skillItems: ['React، Next.js، TypeScript', 'Node.js، Python، PostgreSQL', 'AWS، Docker، CI/CD', 'تكامل AI/ML، n8n', 'Figma، Adobe Creative Suite'],
        projectItems: ['NUQYAN — وكالة رقمية ومنصة تقنية', 'DARKGYM — نظام إدارة صالات رياضية', 'HAJJI SHOWROOM ERP — إدارة أعمال', 'SMART TATAOUINE — مفهوم مدينة ذكية', 'BAC AI STUDIO — ذكاء اصطناعي تعليمي'],
      },
    },
    'ar-TN': {
      hero: { title: 'السيرة الذاتية', subtitle: 'حمّل السيرة الذاتية تاعني أو شوف البروفايل المهني تاعي على الإنترنت' },
      download: { title: 'حمّل السيرة الذاتية PDF', description: 'خُذ كل التفاصيل تاع خبراتي ومهاراتي وتعليمي بتنسيق PDF واضح.', button: 'حمّل السيرة الذاتية (PDF)' },
      linkedin: { title: 'شوف على لينكد إن', description: 'شوف التاريخ المهني الكامل تاعي والتوصيات والعلاقات.', button: 'شوف بروفايل لينكد إن' },
      github: { title: 'شوف على غيت هاب', description: 'استكشف المشاريع مفتوحة المصدر تاعي والمساهمات وأمثلة الكود.', button: 'شوف بروفايل غيت هاب' },
      summary: {
        title: 'ملخص سريع',
        experience: 'الخبرة',
        coreSkills: 'المهارات الأساسية',
        highlightedProjects: 'مشاريع بارزة',
        experienceItems: ['مؤسس ومدير عام في NUQYAN (2023–توا)', 'مطور Full-Stack أول (2020–2022)', 'قائد مصمم جرافيك (2018–2020)'],
        skillItems: ['React، Next.js، TypeScript', 'Node.js، Python، PostgreSQL', 'AWS، Docker، CI/CD', 'تكامل AI/ML، n8n', 'Figma، Adobe Creative Suite'],
        projectItems: ['NUQYAN — وكالة رقمية ومنصة تقنية', 'DARKGYM — نظام إدارة قاعات رياضية', 'HAJJI SHOWROOM ERP — إدارة أعمال', 'SMART TATAOUINE — مفهوم مدينة ذكية', 'BAC AI STUDIO — ذكاء اصطناعي تعليمي'],
      },
    },
  },
};

// Write resume namespace files
for (const locale of locales) {
  const filePath = path.join(translationsDir, locale, 'resume.json');
  fs.writeFileSync(filePath, JSON.stringify(namespaces.resume[locale], null, 2) + '\n');
  console.log(`✓ Created ${locale}/resume.json`);
}

// Regenerate merged files with new namespaces
for (const locale of locales) {
  const merged = {};
  for (const ns of allNamespaces) {
    const nsPath = path.join(translationsDir, locale, `${ns}.json`);
    if (fs.existsSync(nsPath)) {
      merged[ns] = JSON.parse(fs.readFileSync(nsPath, 'utf-8'));
    }
  }
  const mergedPath = path.join(translationsDir, `${locale}.json`);
  fs.writeFileSync(mergedPath, JSON.stringify(merged, null, 2) + '\n');
  console.log(`✓ Regenerated ${locale}.json`);
}

console.log('\nDone.');