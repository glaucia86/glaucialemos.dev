// Local production server. No real submissions, shares or third-party navigation.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { expect } from '@playwright/test';
import { baseURL, launchBrowser } from './browser-utils.mjs';

const key = 'galaxia-encantada:passport:v1';
const eggs = 'galaxia-encantada:eggs:v2';
const browser = await launchBrowser();
try {
  for (const [lang, width, height] of [['pt', 1440, 900], ['es', 320, 640], ['en', 390, 844]]) {
    const page = await browser.newPage({
      viewport: { width, height }, reducedMotion: 'reduce', isMobile: width < 600, hasTouch: width < 600,
    });
    page.setDefaultTimeout(9000);
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    const root = `${baseURL}/${lang}`;
    const state = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
    const modal = page.locator('dialog.passport');
    const trigger = page.locator('.comlink-toggle');
    const open = async () => {
      await expect(page.locator('footer .passport-open')).toBeAttached();
      await trigger.click();
      await page.locator('dialog[open] .passport-open').click();
      await expect(modal).toBeVisible();
      await expect(page.locator('dialog[open]')).toHaveCount(1);
      await expect(modal.locator('.pp-close')).toBeFocused();
    };
    const close = async () => {
      await page.keyboard.press('Escape');
      await expect(modal).toHaveCount(0);
      await expect(trigger).toBeFocused();
    };
    const pane = async index => {
      await modal.locator('.pp-tabs button').nth(index).click();
      assert.ok(await modal.evaluate(node => node.scrollWidth <= node.clientWidth + 1));
    };
    const go = async path => {
      await page.goto(root + path, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('footer .passport-open')).toBeAttached();
    };
    await go('');
    await expect(modal).toHaveCount(0);
    await expect(page.locator('.worlds-warp__world')).toHaveCount(7);
    await open();
    await expect(modal.locator('.pp-marks li')).toHaveCount(7);
    await expect(modal.locator('.pp-marks a')).toHaveCount(6);
    await expect(modal.locator('[data-stamped=true]')).toHaveCount(1);
    await modal.locator('.pp-memory button').click();
    await expect(modal.locator('.pp-dog')).toHaveAttribute('src', /paw.webp/);
    await pane(2);
    for (const star of await modal.locator('.pp-stars button').all()) await star.click();
    assert.equal((await state()).seasons.length, 1);
    await pane(3);
    await modal.locator('.pp-making button').nth(2).click();
    await modal.locator('.pp-making button').last().click();
    await expect(modal.locator('.pp-zoom')).toHaveAttribute('src', /paw.webp/);
    await pane(0);
    await close();

    await go('/projetos#laboratorio');
    const labs = page.locator('#laboratorio .signal-log__pair > div:first-child > details');
    for (let i = 0; i < 3; i++) {
      const selected = labs.nth(i);
      const summary = selected.locator('summary').first();
      await summary.click();
      const lab = selected.locator('.mars-lab');
      const output = lab.locator('output');
      if (i === 0) {
        const before = await output.innerText();
        await lab.locator('input').first().press('End');
        assert.notEqual(await output.innerText(), before);
        await lab.locator('.mars-lab__reset').click();
        await expect(output).toHaveText(before, { useInnerText: true });
      } else if (i === 1) {
        const run = lab.locator('button').first();
        await run.click();
        await expect(output).toContainText(/-.*4[.,\s]?000/);
        await lab.locator('input[type=checkbox]').check();
        await expect(output).toBeEmpty();
        await run.click();
        await expect(output).toContainText(/3[.,\s]?000/);
      } else {
        await lab.locator('button').first().click();
        await expect(output).toContainText('2/4');
        for (const check of await lab.locator('input').all()) await check.check();
        await lab.locator('button').first().click();
        await expect(output).toContainText('4/4');
      }
      await summary.click();
    }
    const repo = page.locator('.repo-card .passport-star').first();
    await repo.click();
    await expect(repo).toHaveAttribute('aria-pressed', 'true');
    await open();
    await expect(modal.locator('.pp-route a')).toHaveAttribute('href', `/${lang}`);
    await expect(modal.locator('.pp-memory p')).toContainText(/Observat/);
    await expect(modal.locator('.pp-dog')).toHaveAttribute('src', /mars-lab/);
    await expect(modal.locator('[data-stamped=true]')).toHaveCount(2);
    if (width > 600) {
      const [dl] = await Promise.all([page.waitForEvent('download'), modal.locator('.pp-download').click()]);
      const data = await readFile(await dl.path());
      assert.equal(data.toString('ascii', 1, 4), 'PNG');
      assert.equal(data.readUInt32BE(16), 1400);
      assert.equal(data.readUInt32BE(20), 850);
    }
    await modal.locator('.pp-marks a').nth(5).click();
    await expect(page).toHaveURL(`${root}/conteudo`);
    const article = page.locator('.shelf-card .passport-star').first();
    await article.click();
    await expect(article).toHaveAttribute('aria-pressed', 'true');
    await open();
    await pane(1);
    await expect(modal.locator('.pp-saved li')).toHaveCount(2);
    await modal.locator('.pp-saved button').first().click();
    await expect(article).toHaveAttribute('aria-pressed', 'false');
    await close();
    await go('/eventos?q=BrazilJS#diario');
    const rag = page.locator('.log-related a[href*="q=RAG"]');
    await expect(rag).toHaveCount(1);
    await rag.click();
    await expect(page.locator('.shelf-card h3').first()).toContainText(/RAG/i);
    await page.locator('footer .passport-open').click();
    await expect(modal).toBeVisible();
    await modal.locator('summary').click();
    await modal.locator('details button').first().click();
    assert.equal((await state()).paused, true);
    await modal.locator('details button').last().click();
    assert.equal((await state()).saved.length, 1);
    await modal.locator('details button').nth(1).click();
    assert.deepEqual((await state()).visits, []);
    assert.deepEqual((await state()).saved, []);
    assert.equal(await page.evaluate(k => localStorage.getItem(k), eggs), null);
    await go('/sobre');
    assert.deepEqual((await state()).visits, []);
    assert.deepEqual(errors, []);
    console.log('OK', lang, width);
    await page.close();
  }

  const stranger = await browser.newPage({ reducedMotion: 'reduce' });
  await stranger.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw Error('blocked'); } }));
  await stranger.goto(`${baseURL}/pt`, { waitUntil: 'domcontentloaded' });
  await stranger.locator('footer .passport-open').click();
  await expect(stranger.locator('.pp-panel')).toContainText('bloqueado');
  await expect(stranger.locator('.pp-marks a')).toHaveCount(6);
  await stranger.locator('.pp-marks a').nth(1).click();
  await expect(stranger).toHaveURL(`${baseURL}/pt/sobre`);
  await stranger.locator('footer .passport-open').click();
  await expect(stranger.locator('.pp-marks [data-stamped=true]')).toHaveCount(2);
  console.log('OK volatile storage');

  const explorer = await browser.newPage({ reducedMotion: 'reduce' });
  await explorer.goto(`${baseURL}/pt`, { waitUntil: 'domcontentloaded' });
  await explorer.locator('footer .passport-open').click();
  const setSignals = values => explorer.evaluate(({ eggs, values }) => {
    const newValue = JSON.stringify(values);
    localStorage.setItem(eggs, newValue);
    window.dispatchEvent(new StorageEvent('storage', { key: eggs, newValue }));
  }, { eggs, values });
  const stops = explorer.locator('.pp-marks a');
  const signals = ['focus-lens', 'paw-tracks', 'rover-scan'];
  await setSignals(signals);
  await expect(stops).toHaveCount(6);
  await setSignals([...signals, 'epilogue-signal']);
  await expect(stops).toHaveCount(7);
  await expect(explorer.locator('.pp-marks [data-stamped=true]')).toHaveCount(1);
  await setSignals([]);
  await expect(stops).toHaveCount(6);
  console.log('OK discovery gate');
} finally {
  await browser.close();
}
