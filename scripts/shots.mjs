// Screenshots of every screen in each version, into .shots/ (not committed).
// Run: npm run shots [base-url]   default http://localhost:8787 (e.g. `python3 -m http.server 8787 -d public`)
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.argv[2] || 'http://localhost:8787';
const out = path.join(root, '.shots');
mkdirSync(out, { recursive: true });

const screens = ['', 'goals', 'goal/yearly', 'goal/item', 'goal/habit', 'goal/dream', 'monthly', 'history', 'life', 'profile', 'level/2', 'goal/yearly/edit'];
const versions = (process.env.VERSIONS || 'a,b,c,d').split(',');
const full = process.env.FULL !== '0';

const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true,
});
// Skip the opening screen so it doesn't cover the shots.
await ctx.addInitScript(() => sessionStorage.setItem('axen-splash', '1'));
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

await page.goto(`${base}/`);
await page.screenshot({ path: path.join(out, 'start.png'), fullPage: full });
for (const v of versions) {
  for (const s of screens) {
    await page.goto(`${base}/${v}/#/${s}`);
    await page.waitForTimeout(250);
    const name = `${v}-${(s || 'home').replace(/\//g, '-')}.png`;
    await page.screenshot({ path: path.join(out, name), fullPage: full });
  }
}
await browser.close();
console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no page errors');
