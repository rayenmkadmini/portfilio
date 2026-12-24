import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const translationsDir = path.resolve(process.cwd(), 'src/lib/i18n/translations');
const locales = ['en', 'fr', 'ar', 'ar-TN'] as const;
const namespaces = [
  'common',
  'home',
  'about',
  'projects',
  'skills',
  'experience',
  'services',
  'contact',
  'seo',
] as const;

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...flattenKeys(v as Record<string, unknown>, key));
    } else {
      keys.push(key);
    }
  }
  return keys;
}

describe('i18n translation parity', () => {
  const enMerged = JSON.parse(
    fs.readFileSync(path.join(translationsDir, 'en.json'), 'utf8')
  ) as Record<string, unknown>;
  const enKeys = new Set(flattenKeys(enMerged));

  it('keeps identical key sets across en, fr, ar, and ar-TN merged files', () => {
    for (const locale of locales) {
      const data = JSON.parse(
        fs.readFileSync(path.join(translationsDir, `${locale}.json`), 'utf8')
      ) as Record<string, unknown>;
      const keys = new Set(flattenKeys(data));
      const missing = [...enKeys].filter((k) => !keys.has(k));
      const extra = [...keys].filter((k) => !enKeys.has(k));
      expect(missing, `Missing keys in ${locale}`).toEqual([]);
      expect(extra, `Extra keys in ${locale}`).toEqual([]);
    }
  });

  it('keeps every split namespace file synchronized with its merged locale file', () => {
    for (const locale of locales) {
      const merged = JSON.parse(
        fs.readFileSync(path.join(translationsDir, `${locale}.json`), 'utf8')
      ) as Record<string, unknown>;
      for (const ns of namespaces) {
        const nsPath = path.join(translationsDir, locale, `${ns}.json`);
        if (!fs.existsSync(nsPath)) continue;
        const nsData = JSON.parse(fs.readFileSync(nsPath, 'utf8')) as Record<string, unknown>;
        expect(merged[ns], `Namespace "${ns}" mismatch in ${locale}`).toEqual(nsData);
      }
    }
  });

  it('ensures Tunisian Arabic (ar-TN) differs meaningfully from Modern Standard Arabic (ar)', () => {
    const ar = JSON.parse(
      fs.readFileSync(path.join(translationsDir, 'ar.json'), 'utf8')
    ) as Record<string, unknown>;
    const arTn = JSON.parse(
      fs.readFileSync(path.join(translationsDir, 'ar-TN.json'), 'utf8')
    ) as Record<string, unknown>;
    expect(JSON.stringify(arTn)).not.toBe(JSON.stringify(ar));
  });
});
