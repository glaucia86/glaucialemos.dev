// Run with a local production build. Form and provider requests are intercepted.
import assert from 'node:assert/strict';
import { chromium, expect } from '@playwright/test';
import { mockContact } from './contact-browser-mocks.mjs';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:3100';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  for (const [lang, width, height] of [['pt', 390, 844], ['es', 320, 568], ['en', 1366, 768]]) {
    const page = await browser.newPage({
      viewport: { width, height }, hasTouch: width < 600, isMobile: width < 600, reducedMotion: 'reduce',
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const contact = await mockContact(page, base);
    await page.goto(`${base}/${lang}`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.hero-copy .hero-role')).toHaveText('Principal Software Engineer · Applied AI');
    await expect(page.locator('.hero-copy .primary')).toHaveAttribute('href', `/${lang}/servicos#contato`);
    await expect(page.locator('.worlds-warp__world')).toHaveCount(7);
    await expect(page.locator('.signal-log')).toHaveCount(0);
    assert.equal(await page.locator('.site-header .menu-toggle').isVisible(), width < 1440);
    const header = await page.locator('.site-header').evaluate(el => el.scrollWidth <= el.clientWidth + 1);
    assert.ok(header, `Header overflow at ${width}`);
    await page.goto(`${base}/${lang}/conteudo#mcp`);
    await expect(page.locator('#livro a')).toHaveAttribute('href', 'https://www.amazon.com/dp/180670093X');
    await expect(page.locator('#mcp ol a')).toHaveCount(2);
    await expect(page.locator('#mcp h2').first()).toBeInViewport();

    await page.goto(`${base}/${lang}/projetos#projetos`);
    const cards = page.locator('.repo-card');
    await expect(cards).toHaveCount(12);
    await page.locator('.archive__more button').click();
    await expect(cards).toHaveCount(24);
    for (const name of ['procurement-hub-lab', 'mcp-gateway-typescript', 'sabor-da-maria-hermes-agent']) {
      await page.locator('.archive input[type=search]').fill(name);
      await expect(cards).toHaveCount(1);
      await expect(cards).toHaveAttribute('data-repo', name);
    }

    await page.goto(`${base}/${lang}/speaker-kit`);
    await expect(page).toHaveURL(`${base}/${lang}/eventos?tipo=palestra#diario`);
    await expect(page.locator('.log select[name="tipo"]')).toHaveValue('palestra');
    const materials = page.locator('#organizacao');
    await expect(materials.locator('.bio-options')).toBeHidden();
    await materials.locator('summary').click();
    await expect(materials.locator('a[download]')).toHaveCount(2);
    for (const length of await materials.locator('.bio-options button').all()) {
      await length.click();
      await expect(length).toHaveAttribute('aria-pressed', 'true');
      const bio = materials.locator('section[aria-labelledby="biography"]');
      for (const title of ['Principal Software Engineer', 'Microsoft MVP', 'Codex Ambassador', 'Devin Ambassador']) {
        await expect(bio).toContainText(title);
      }
    }
    await materials.locator('.primary').click();
    await expect(page).toHaveURL(`${base}/${lang}/servicos?assunto=palestra#contato`);
    const panel = page.locator('#contato');
    await expect(panel.locator('[name=service]:checked')).toHaveValue('palestras');
    if (await panel.getAttribute('data-contact-enabled') === 'true') {
      const next = panel.locator('.contact-step__next:visible');
      await next.click();
      await panel.locator('[name=name]').fill('Teste');
      await next.click();
      await expect(panel.locator('#contact-email-error')).toBeVisible();
      await panel.locator('[name=email]').fill('dev@example.org');
      await next.click();
      await expect(panel.locator('[name=message]')).toBeVisible();
    }
    assert.deepEqual(contact.posts, []);
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`${lang} ${width}×${height} OK`);
  }
} finally {
  await browser.close();
}
