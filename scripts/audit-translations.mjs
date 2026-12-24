/**
 * Translation completeness audit
 * Compares keys across all locales and namespaces
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const translationsDir = path.join(root, 'src/lib/i18n/translations');

const locales = ['en', 'fr', 'ar', 'ar-TN'];
const namespaces = ['common', 'home', 'about', 'projects', 'skills', 'experience', 'services', 'contact', 'seo', 'resume', 'uses', 'privacy'];

function flattenKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...flattenKeys(v, key));
    } else {
      keys.push(key);
    }
  }
  return keys;
}

function loadJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

const report = { missing: [], extra: [], emptyFiles: [], summary: {} };

// Collect keys per locale+namespace
const keyMap = {}; // keyMap[locale][namespace] = Set of keys

for (const locale of locales) {
  keyMap[locale] = {};
  for (const ns of namespaces) {
    const filePath = path.join(translationsDir, locale, `${ns}.json`);
    const data = loadJson(filePath);
    if (!data) {
      report.missing.push({ locale, namespace: ns, issue: 'FILE_MISSING' });
      keyMap[locale][ns] = new Set();
      continue;
    }
    const keys = flattenKeys(data);
    if (keys.length === 0) {
      report.emptyFiles.push({ locale, namespace: ns });
    }
    keyMap[locale][ns] = new Set(keys);
  }
}

// Compare against English (source locale)
for (const ns of namespaces) {
  const enKeys = keyMap.en[ns];
  for (const locale of locales) {
    if (locale === 'en') continue;
    const localeKeys = keyMap[locale][ns];

    const missing = [...enKeys].filter(k => !localeKeys.has(k));
    const extra = [...localeKeys].filter(k => !enKeys.has(k));

    if (missing.length > 0) {
      report.missing.push({ locale, namespace: ns, count: missing.length, keys: missing.slice(0, 20) });
    }
    if (extra.length > 0) {
      report.extra.push({ locale, namespace: ns, count: extra.length, keys: extra.slice(0, 10) });
    }
  }
}

// Summary per locale
for (const locale of locales) {
  let total = 0;
  for (const ns of namespaces) {
    total += keyMap[locale][ns].size;
  }
  report.summary[locale] = { totalKeys: total };
}

console.log('=== TRANSLATION AUDIT ===\n');
console.log('Summary (key counts per locale):');
for (const [locale, s] of Object.entries(report.summary)) {
  console.log(`  ${locale}: ${s.totalKeys} keys`);
}

console.log(`\nMissing translations: ${report.missing.length} entries`);
for (const m of report.missing) {
  if (m.issue === 'FILE_MISSING') {
    console.log(`  [FILE MISSING] ${m.locale}/${m.namespace}.json`);
  } else {
    console.log(`  ${m.locale}/${m.namespace}: ${m.count} missing keys`);
    if (m.count <= 25) console.log(`    → ${m.keys.join(', ')}`);
    else console.log(`    → first 20: ${m.keys.join(', ')} ...`);
  }
}

console.log(`\nExtra keys (not in en): ${report.extra.length} entries`);
for (const e of report.extra) {
  console.log(`  ${e.locale}/${e.namespace}: ${e.count} extra keys`);
}

if (report.emptyFiles.length > 0) {
  console.log(`\nEmpty files: ${report.emptyFiles.length}`);
  for (const ef of report.emptyFiles) {
    console.log(`  ${ef.locale}/${ef.namespace}`);
  }
}

// Also check merged files match namespace structure
console.log('\n=== MERGED FILE CHECK ===');
for (const locale of locales) {
  const mergedPath = path.join(translationsDir, `${locale}.json`);
  const merged = loadJson(mergedPath);
  if (!merged) {
    console.log(`  [MISSING] ${locale}.json (merged file)`);
    continue;
  }
  const mergedNs = Object.keys(merged);
  const expectedNs = namespaces.filter(ns => fs.existsSync(path.join(translationsDir, locale, `${ns}.json`)));
  const missingNs = expectedNs.filter(ns => !mergedNs.includes(ns));
  const extraNs = mergedNs.filter(ns => !expectedNs.includes(ns));
  let status = 'OK';
  if (missingNs.length > 0) status += ` | MISSING NS: ${missingNs.join(', ')}`;
  if (extraNs.length > 0) status += ` | EXTRA NS: ${extraNs.join(', ')}`;
  console.log(`  ${locale}.json: ${status}`);
}