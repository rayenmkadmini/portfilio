import { test, expect } from '@playwright/test';

const locales = [
  { code: 'en', dir: 'ltr' },
  { code: 'fr', dir: 'ltr' },
  { code: 'ar', dir: 'rtl' },
  { code: 'ar-TN', dir: 'rtl' },
] as const;

const projectSlugs = [
  'nuqyan',
  'darkgym',
  'hajji-erp',
  'smart-tataouine',
  'bac-ai-studio',
  'uec',
];

for (const locale of locales) {
  test(`locale /${locale.code} sets lang/dir and has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/${locale.code}`);
    const html = page.locator('html');
    await expect(html).toHaveAttribute('lang', locale.code);
    await expect(html).toHaveAttribute('dir', locale.dir);

    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(desktopOverflow).toBe(false);

    // Ensure desktop nav renders real labels, never raw translation keys
    const navText = await page.locator('header nav:visible').innerText();
    expect(navText).not.toContain('nav.home');
    expect(navText).not.toContain('nav.projects');

    // Mobile overflow check
    await page.setViewportSize({ width: 375, height: 812 });
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(mobileOverflow).toBe(false);
  });
}

test('interactive language switcher updates URL, lang, and dir', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/en');

  await page.locator('header button[aria-haspopup="listbox"]:visible').click();
  await page.getByRole('option', { name: /العربية/ }).click();

  await expect(page).toHaveURL(/\/ar$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('all project detail routes resolve cleanly and unknown slugs return 404', async ({ page }) => {
  for (const slug of projectSlugs) {
    const response = await page.goto(`/en/projects/${slug}`);
    expect(response?.status(), `Expected 200 for /en/projects/${slug}`).toBe(200);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', new RegExp(`/en/projects/${slug}$`));
  }

  const missingResponse = await page.goto('/en/projects/does-not-exist');
  expect(missingResponse?.status()).toBe(404);
});

test('contact form validates short input before submission', async ({ page }) => {
  await page.goto('/en/contact');
  await page.getByRole('button', { name: /send message/i }).click();
  await expect(page.locator('form')).toContainText(/required|valid|50/i);
});
