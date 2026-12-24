/**
 * Add missing footer translation keys to all locales and regenerate merged files.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const translationsDir = path.resolve(__dirname, '../src/lib/i18n/translations');

const locales = ['en', 'fr', 'ar', 'ar-TN'];
const namespaces = ['common', 'home', 'about', 'projects', 'skills', 'experience', 'services', 'contact', 'seo'];

const newFooterKeys = {
  en: {
    explore: 'Explore',
    connect: 'Connect',
    location: 'Location',
    contactForm: 'Contact Form',
    timezone: 'Timezone',
    goBack: 'Go Back',
  },
  fr: {
    explore: 'Explorer',
    connect: 'Connecter',
    location: 'Localisation',
    contactForm: 'Formulaire de contact',
    timezone: 'Fuseau horaire',
    goBack: 'Retour',
  },
  ar: {
    explore: 'استكشف',
    connect: 'تواصل',
    location: 'الموقع',
    contactForm: 'نموذج الاتصال',
    timezone: 'المنطقة الزمنية',
    goBack: 'رجوع',
  },
  'ar-TN': {
    explore: 'استكشف',
    connect: 'تواصل',
    location: 'الموقع',
    contactForm: 'فورم الاتصال',
    timezone: 'الوقت',
    goBack: 'رجوع',
  },
};

for (const locale of locales) {
  const commonPath = path.join(translationsDir, locale, 'common.json');
  const common = JSON.parse(fs.readFileSync(commonPath, 'utf-8'));

  common.footer = {
    ...common.footer,
    ...newFooterKeys[locale],
  };

  fs.writeFileSync(commonPath, JSON.stringify(common, null, 2) + '\n');
  console.log(`✓ Updated ${locale}/common.json footer`);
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

console.log('\nDone.');