/**
 * Verify merged translation files match the union of namespace files
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const translationsDir = path.resolve(__dirname, '../src/lib/i18n/translations');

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

for (const locale of locales) {
  const merged = JSON.parse(fs.readFileSync(path.join(translationsDir, `${locale}.json`), 'utf-8'));
  const mergedKeys = new Set(flattenKeys(merged));

  // Build union from namespace files
  const nsKeys = new Set();
  for (const ns of namespaces) {
    const p = path.join(translationsDir, locale, `${ns}.json`);
    if (fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf-8'));
      for (const k of flattenKeys(data, ns)) nsKeys.add(k);
    }
  }

  const missingInMerged = [...nsKeys].filter(k => !mergedKeys.has(k));
  const extraInMerged = [...mergedKeys].filter(k => !nsKeys.has(k));

  console.log(`${locale}: merged=${mergedKeys.size}, namespace-union=${nsKeys.size}`);
  if (missingInMerged.length > 0) {
    console.log(`  MISSING from merged (${missingInMerged.length}):`);
    missingInMerged.slice(0, 30).forEach(k => console.log(`    - ${k}`));
  }
  if (extraInMerged.length > 0) {
    console.log(`  EXTRA in merged (${extraInMerged.length}):`);
    extraInMerged.slice(0, 30).forEach(k => console.log(`    + ${k}`));
  }
  if (missingInMerged.length === 0 && extraInMerged.length === 0) {
    console.log('  ✓ merged file matches namespace union');
  }
  console.log();
}