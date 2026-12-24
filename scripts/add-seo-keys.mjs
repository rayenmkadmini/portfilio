/**
 * Add missing SEO namespace keys (resume, uses, privacy, blog) to all locales
 * and regenerate merged translation files.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const translationsDir = path.resolve(__dirname, '../src/lib/i18n/translations');

const locales = ['en', 'fr', 'ar', 'ar-TN'];
const namespaces = ['common', 'home', 'about', 'projects', 'skills', 'experience', 'services', 'contact', 'seo'];

const newSeoKeys = {
  en: {
    resume: {
      title: 'Resume — Rayen Mkadmini',
      description: 'Download or view the professional resume of Rayen Mkadmini, Founder & CEO of NUQYAN and full-stack developer.',
      keywords: 'Rayen Mkadmini resume, Rayen Mkadmini CV, developer resume Tunisia',
    },
    uses: {
      title: 'Uses — Rayen Mkadmini',
      description: 'The hardware, software, and development stack Rayen Mkadmini uses daily to build products.',
      keywords: 'Rayen Mkadmini uses, development setup, tools and stack',
    },
    privacy: {
      title: 'Privacy Policy — Rayen Mkadmini',
      description: 'Privacy policy for the personal website of Rayen Mkadmini. How information is collected, used, and protected.',
      keywords: 'Rayen Mkadmini privacy policy, website privacy',
    },
    blog: {
      title: 'Blog — Rayen Mkadmini',
      description: 'Articles and insights by Rayen Mkadmini on software development, artificial intelligence, and entrepreneurship.',
      keywords: 'Rayen Mkadmini blog, software development articles, AI insights',
    },
  },
  fr: {
    resume: {
      title: 'CV — Rayen Mkadmini',
      description: 'Téléchargez ou consultez le CV professionnel de Rayen Mkadmini, fondateur et CEO de NUQYAN et développeur full-stack.',
      keywords: 'CV Rayen Mkadmini, CV développeur Tunisie',
    },
    uses: {
      title: 'Outils — Rayen Mkadmini',
      description: 'Le matériel, les logiciels et la stack de développement que Rayen Mkadmini utilise quotidiennement.',
      keywords: 'Outils Rayen Mkadmini, configuration de développement',
    },
    privacy: {
      title: 'Politique de Confidentialité — Rayen Mkadmini',
      description: 'Politique de confidentialité du site personnel de Rayen Mkadmini. Comment les informations sont collectées, utilisées et protégées.',
      keywords: 'Politique de confidentialité Rayen Mkadmini',
    },
    blog: {
      title: 'Blog — Rayen Mkadmini',
      description: 'Articles et réflexions de Rayen Mkadmini sur le développement logiciel, l\'intelligence artificielle et l\'entrepreneuriat.',
      keywords: 'Blog Rayen Mkadmini, articles développement logiciel',
    },
  },
  ar: {
    resume: {
      title: 'السيرة الذاتية — رياض المقدميني',
      description: 'حمّل أو اطّلع على السيرة الذاتية المهنية لرياض المقدميني، مؤسس ونموذج تنفيذي في NUQYAN ومطور برمجيات شامل.',
      keywords: 'السيرة الذاتية رياض المقدميني, سيرة مطور تونس',
    },
    uses: {
      title: 'الأدوات — رياض المقدميني',
      description: 'الأجهزة والبرامج وحزمة التطوير التي يستخدمها رياض المقدميني يوميًا لبناء المنتجات.',
      keywords: 'أدوات رياض المقدميني, عدة التطوير',
    },
    privacy: {
      title: 'سياسة الخصوصية — رياض المقدميني',
      description: 'سياسة الخصوصية للموقع الشخصي لرياض المقدميني. كيف يتم جمع المعلومات واستخدامها وحمايتها.',
      keywords: 'سياسة الخصوصية رياض المقدميني',
    },
    blog: {
      title: 'المدونة — رياض المقدميني',
      description: 'مقالات ورؤى لرياض المقدميني حول تطوير البرمجيات والذكاء الاصطناعي وريادة الأعمال.',
      keywords: 'مدونة رياض المقدميني, مقالات تطوير البرمجيات',
    },
  },
  'ar-TN': {
    resume: {
      title: 'السيرة الذاتية — رياض المقدميني',
      description: 'حمّل أو شوف السيرة الذاتية المهنية تاع رياض المقدميني، مؤسس ومدير عام في NUQYAN ومطور برمجيات.',
      keywords: 'السيرة الذاتية رياض المقدميني, سيرة مطور تونس',
    },
    uses: {
      title: 'الأدوات — رياض المقدميني',
      description: 'الأجهزة والبروجرامات وحزمة التطوير اللي يستعملهم رياض المقدميني كل نهار لبناء المنتجات.',
      keywords: 'أدوات رياض المقدميني, عدة التطوير',
    },
    privacy: {
      title: 'سياسة الخصوصية — رياض المقدميني',
      description: 'سياسة الخصوصية تاع الموقع الشخصي تاع رياض المقدميني. كيفاش يتم جمع المعلومات.stereotypeاستعمالهاوحمايتها.',
      keywords: 'سياسة الخصوصية رياض المقدميني',
    },
    blog: {
      title: 'المدونة — رياض المقدميني',
      description: 'مقالات وفكر لرياض المقدميني على تطوير البرمجيات والذكاء الاصطناعي وريادة الأعمال.',
      keywords: 'مدونة رياض المقدميني, مقالات تطوير البرمجيات',
    },
  },
};

// Fix the ar-TN privacy description (had a typo)
newSeoKeys['ar-TN'].privacy.description =
  'سياسة الخصوصية تاع الموقع الشخصي تاع رياض المقدميني. كيفاش يتم جمع المعلومات واستعمالهاوحمايتها.';

for (const locale of locales) {
  const seoPath = path.join(translationsDir, locale, 'seo.json');
  const seo = JSON.parse(fs.readFileSync(seoPath, 'utf-8'));

  for (const [key, value] of Object.entries(newSeoKeys[locale])) {
    seo[key] = value;
  }

  fs.writeFileSync(seoPath, JSON.stringify(seo, null, 2) + '\n');
  console.log(`✓ Updated ${locale}/seo.json`);
}

// Regenerate merged files
for (const locale of locales) {
  const merged = {};
  for (const ns of namespaces) {
    const nsPath = path.join(translationsDir, locale, `${ns}.json`);
    if (fs.existsSync(nsPath)) {
      merged[ns] = JSON.parse(fs.readFileSync(nsPath, 'utf-8'));
    }
  }
  const mergedPath = path.join(translationsDir, `${locale}.json`);
  fs.writeFileSync(mergedPath, JSON.stringify(merged, null, 2) + '\n');
  console.log(`✓ Regenerated ${locale}.json`);
}

console.log('\nDone. Run audit to verify.');