import { test, expect } from '@playwright/test';

test.describe('Portfolio', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loads with the right title and headline', async ({ page }) => {
    await expect(page).toHaveTitle(/Duraivel D/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('I build and test AI products end to end');
  });

  test('profile photo has alt text and loads', async ({ page }) => {
    const img = page.getByAltText('Portrait of Duraivel D');
    await expect(img).toBeVisible();
    const loaded = await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
    expect(loaded).toBe(true);
  });

  test('resume download link points to a real PDF', async ({ page, request }) => {
    const href = await page.getByTestId('resume-btn').getAttribute('href');
    expect(href).toMatch(/\.pdf$/);
    const res = await request.get(new URL(href!, page.url()).toString());
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('pdf');
  });

  test('stat counters animate up to their final values', async ({ page }) => {
    const stats = page.getByTestId('stats');
    await stats.scrollIntoViewIfNeeded();
    await expect(stats).toContainText('1,000+');
    await expect(stats).toContainText('30');
  });

  test('LLM judge flags the hallucinated answer as FAIL', async ({ page }) => {
    await page.getByTestId('answer-hallucinated').click();
    await page.getByTestId('run-judge').click();
    await expect(page.getByTestId('verdict')).toHaveText('FAIL');
    await expect(page.getByTestId('judge-result')).toContainText('hallucination');
  });

  test('LLM judge passes the grounded answer', async ({ page }) => {
    await page.getByTestId('answer-grounded').click();
    await page.getByTestId('run-judge').click();
    await expect(page.getByTestId('verdict')).toHaveText('PASS');
  });

  test('project filters show only matching projects', async ({ page }) => {
    const cards = page.getByTestId('project-card');
    await expect(cards).toHaveCount(4);
    await page.getByTestId('filter-Front End').click();
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText('Care-Navigation');
    await page.getByTestId('filter-AI Quality').click();
    await expect(cards).toHaveCount(2);
    await page.getByTestId('filter-All').click();
    await expect(cards).toHaveCount(4);
  });

  test('theme toggle switches and remembers dark/light mode', async ({ page }) => {
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await page.getByTestId('theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'light');
  });

  test('contact email link is correct', async ({ page }) => {
    await expect(page.getByTestId('email-btn')).toHaveAttribute('href', 'mailto:duraivelaparna@gmail.com');
  });

  test('copy email button copies the address and confirms', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const btn = page.getByTestId('copy-email');
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await expect(btn).toHaveText(/Copied/);
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toBe('duraivelaparna@gmail.com');
    await expect(btn).toHaveText(/Copy email/, { timeout: 4000 });
  });

  test('no client names appear on the public page', async ({ page }) => {
    const text = (await page.locator('body').innerText()).toLowerCase();
    for (const name of ['zywave', 'mccain', 'world class health', 'brand institute']) {
      expect(text).not.toContain(name);
    }
  });

  test('no console errors on load', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.reload();
    await page.waitForLoadState('networkidle');
    expect(errors.filter((e) => !e.includes('fonts.g'))).toEqual([]);
  });

  test('every external link opens safely in a new tab', async ({ page }) => {
    const links = page.locator('a[target="_blank"]');
    const n = await links.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      await expect(links.nth(i)).toHaveAttribute('rel', /noreferrer/);
    }
  });
});

test.describe('Navigation', () => {
  test('nav links scroll to their sections', async ({ page, isMobile }) => {
    await page.goto('/');
    if (isMobile) await page.getByTestId('menu-toggle').click();
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator('#projects h2')).toBeInViewport();
  });

  test('mobile menu opens and closes', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await expect(nav).toBeHidden();
    await page.getByTestId('menu-toggle').click();
    await expect(nav).toBeVisible();
    await nav.getByRole('link', { name: 'Skills' }).click();
    await expect(nav).toBeHidden();
  });

  test('page has no horizontal scroll', async ({ page }) => {
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
