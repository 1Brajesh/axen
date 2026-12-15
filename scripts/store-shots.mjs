// The preview pictures Android and desktop Chrome show in the install dialog,
// into public/<v>/screens/. Listed under "screenshots" in each manifest.json.
// Run with the local server up: npm run store-shots [base-url]
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.argv[2] || 'http://localhost:8787';
const versions = (process.env.VERSIONS || 'a,b,c,d').split(',');
const shots = [
  // [file, route, viewport, scale]
  ['phone-today.jpg', '', { width: 390, height: 844 }, 2],
  ['phone-goals.jpg', 'goals', { width: 390, height: 844 }, 2],
  ['phone-profile.jpg', 'profile', { width: 390, height: 844 }, 2],
  ['wide-today.jpg', '', { width: 1280, height: 800 }, 1],
];

const browser = await chromium.launch({ channel: 'chrome' });
for (const v of versions) {
  const dir = path.join(root, 'public', v, 'screens');
  mkdirSync(dir, { recursive: true });
  for (const [file, route, viewport, scale] of shots) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: scale, isMobile: scale > 1, hasTouch: scale > 1 });
    await ctx.addInitScript((v) => { sessionStorage.setItem('axen-splash', '1'); localStorage.setItem(`axen-auth-${v}`, '1'); }, v);
    // A daytime sky for D's pictures, whatever the time now.
    await ctx.addInitScript(() => {
      const RealDate = Date; const at = new RealDate(); at.setHours(10, 30, 0, 0); const offset = at - RealDate.now();
      // eslint-disable-next-line no-global-assign
      Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [RealDate.now() + offset])); } static now() { return RealDate.now() + offset; } };
    });
    const page = await ctx.newPage();
    await page.goto(`${base}/${v}/#/${route}`);
    await page.waitForTimeout(500);
    await page.evaluate(() => document.getElementById('vtag')?.remove());
    await page.screenshot({ path: path.join(dir, file), type: 'jpeg', quality: 82 });
    await ctx.close();
  }
  console.log(`store shots: ${v}`);
}
await browser.close();
