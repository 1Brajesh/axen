// Screenshots of every screen in each version, into .shots/ (not committed).
// Run: npm run shots [base-url]   default http://localhost:8787 (e.g. `python3 -m http.server 8787 -d public`)
// Options (env): VERSIONS=a,b,c,d  SIZES=phone,tablet,desktop  FULL=0 (viewport only)  AUTH=0 (skip sign-in screens)
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.argv[2] || 'http://localhost:8787';
const out = path.join(root, '.shots');
mkdirSync(out, { recursive: true });

const screens = ['', 'goals', 'goal/yearly', 'goal/item', 'goal/habit', 'goal/dream', 'monthly', 'history', 'life', 'profile', 'level/2', 'goal/yearly/edit', 'thread', 'messages', 'chat/peter', 'club', 'ask', 'scribe'];
const authScreens = ['welcome', 'signin', 'signup', 'code', 'setup', 'circle', 'requested'];
const versions = (process.env.VERSIONS || 'a,b,c,d').split(',');
const full = process.env.FULL !== '0';
const SIZES = {
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  tablet: { viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true },
  desktop: { viewport: { width: 1440, height: 900 } },
};
const sizes = (process.env.SIZES || 'phone').split(',');

const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];

async function context(size, signedIn) {
  const ctx = await browser.newContext({ ...SIZES[size], deviceScaleFactor: 1 });
  // Skip the opening screen so it doesn't cover the shots; sign in unless we're shooting the sign-in screens.
  await ctx.addInitScript(([vs, s]) => {
    sessionStorage.setItem('axen-splash', '1');
    vs.forEach((v) => { if (s) localStorage.setItem(`axen-auth-${v}`, '1'); else localStorage.removeItem(`axen-auth-${v}`); });
  }, [versions, signedIn]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  return { ctx, page };
}

for (const size of sizes) {
  const sfx = size === 'phone' ? '' : `@${size}`;
  const { ctx, page } = await context(size, true);
  await page.goto(`${base}/`);
  await page.screenshot({ path: path.join(out, `start${sfx}.png`), fullPage: full });
  for (const v of versions) {
    for (const s of screens) {
      await page.goto(`${base}/${v}/#/${s}`);
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(out, `${v}-${(s || 'home').replace(/\//g, '-')}${sfx}.png`), fullPage: full });
    }
  }
  await ctx.close();

  if (process.env.AUTH !== '0') {
    const a = await context(size, false);
    for (const v of versions) {
      for (const s of authScreens) {
        // The code and setup screens need a sign-in or sign-up in progress.
        await a.page.goto(`${base}/${v}/#/welcome`);
        await a.page.evaluate(([v, s]) => {
          const signup = ['setup', 'circle', 'requested'].includes(s);
          const p = signup || s === 'code' ? { mode: signup ? 'signup' : 'signin', email: 'maya@example.com', name: 'Maya Torres', city: 'Fort Lauderdale, FL', circle: 'v12' } : null;
          if (p) sessionStorage.setItem(`axen-pending-${v}`, JSON.stringify(p)); else sessionStorage.removeItem(`axen-pending-${v}`);
        }, [v, s]);
        await a.page.goto(`${base}/${v}/#/${s}`);
        await a.page.reload();
        await a.page.waitForTimeout(350);
        await a.page.screenshot({ path: path.join(out, `${v}-auth-${s}${sfx}.png`), fullPage: false });
      }
    }
    await a.ctx.close();
  }
}
await browser.close();
console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no page errors');
