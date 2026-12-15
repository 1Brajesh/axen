// Draws the home-screen icons for each version into public/<v>/icons/.
// Run: npm run icons   (uses the installed Google Chrome)
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// The AXEN "A" (no crossbar, bar beneath), traced from the logo files.
const A = (fill) => `<svg viewBox="0 0 281 589" xmlns="http://www.w3.org/2000/svg"><path fill="${fill}" d="M110 0h61l110 498h-71L140 143 71 498H0z"/><rect fill="${fill}" x="71" y="522" width="139" height="67"/></svg>`;

const looks = {
  a: { bg: '#DD0419', fg: '#ffffff' },
  // B · Garden: the A in rose on cream, with a flower at its foot.
  b: { bg: 'radial-gradient(circle at 50% 40%, #fffaf6, #f7e4df)', fg: '#c8304a', flower: true },
  c: { bg: 'radial-gradient(circle at 50% 35%, #2a1416, #0f1012 70%)', fg: 'url(#g)', grad: true },
  // D: the A as a white peak against a dawn sky.
  d: { bg: 'linear-gradient(180deg, #6f6aa8 0%, #e58f8f 55%, #f7c79a 100%)', fg: '#ffffff' },
};
// Only some versions: ONLY=d npm run icons
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;

function page(look, size, markHeight) {
  let svg = A(look.fg);
  if (look.grad) {
    svg = svg.replace('<path', '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff2338"/><stop offset="1" stop-color="#ff8a1a"/></linearGradient></defs><path');
  }
  const h = Math.round(size * markHeight);
  return `<!DOCTYPE html><html><body style="margin:0">
    <div style="width:${size}px;height:${size}px;background:${look.bg};display:grid;place-items:center;position:relative;overflow:hidden">
      ${look.flower ? `<img src="${FLOWER}" style="position:absolute;width:${Math.round(size * 0.26)}px;left:${Math.round(size * 0.6)}px;top:${Math.round(size * 0.58)}px">` : ''}
      ${look.rule ? `<div style="position:absolute;top:0;left:0;right:0;height:${Math.round(size * 0.06)}px;background:#DD0419"></div>` : ''}
      <div style="height:${h}px;width:${Math.round(h * 281 / 589)}px">${svg.replace('<svg', '<svg style="width:100%;height:100%;display:block"')}</div>
    </div></body></html>`;
}

const FLOWER = `data:image/svg+xml;base64,${readFileSync(path.join(root, 'public/b/img/icon-flower.svg')).toString('base64')}`;

const browser = await chromium.launch({ channel: 'chrome' });
for (const [v, look] of Object.entries(looks)) {
  if (only && !only.includes(v)) continue;
  const dir = path.join(root, 'public', v, 'icons');
  mkdirSync(dir, { recursive: true });
  const jobs = [['icon-192.png', 192, 0.62], ['icon-512.png', 512, 0.62], ['apple-touch-icon.png', 180, 0.62], ['maskable-512.png', 512, 0.5]];
  for (const [name, size, mh] of jobs) {
    // Draw at 512 and scale down: small windows drew the 192 icon wrongly.
    const p = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: size / 512 });
    await p.setContent(page(look, 512, mh));
    await p.waitForLoadState('load');
    await p.screenshot({ path: path.join(dir, name) });
    await p.close();
  }
  console.log(`icons: ${v}`);
}
await browser.close();
