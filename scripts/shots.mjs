// Visual QA screenshots: node scripts/shots.mjs <ID> [page ...]   (pages without a leading slash: home cakes/ contact/)
// Serves the built dist/ with astro preview, captures each page full-page at 390px and 1280px
// into .claude/run/visual/<ID>/<page>-<width>.png, then stops the server.
// Scrolls to the bottom first so lazy images load. Run `npm run build` (or qa:fast) before.
/* global document, window */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const [id, ...args] = process.argv.slice(2);
if (!id) {
  console.error('usage: node scripts/shots.mjs <ID> [home cakes/ contact/ ...]');
  process.exit(1);
}
const paths = (args.length ? args : ['home', 'cakes/', 'cakes/birthday-cakes/', 'flavours/', 'gallery/', 'contact/']).map((a) => (a === 'home' ? '/' : '/' + a.replace(/^\/+/, '')));
const isUp = async (u) => { try { return (await fetch(u)).ok; } catch { return false; } };
let port = 4400 + Math.floor(Math.random() * 500);
while (await isUp(`http://localhost:${port}`)) port++; // skip ports already serving something
const out = `.claude/run/visual/${id}`;
mkdirSync(out, { recursive: true });

const server = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--port', String(port), '--force'], { stdio: 'ignore' });
const stop = () => {
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  else server.kill();
};

let browser;
try {
  const base = `http://localhost:${port}`;
  let up = false;
  for (let i = 0; i < 60 && !(up = await isUp(base)); i++) await new Promise((r) => setTimeout(r, 500));
  if (!up) throw new Error(`preview server did not start on port ${port} (run npm run build first)`);
  browser = await chromium.launch();
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    for (const p of paths) {
      await page.goto(base + p, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(400);
      const sideways = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      const name = p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replaceAll('/', '-');
      await page.screenshot({ path: `${out}/${name}-${width}.png`, fullPage: true });
      console.log(`${out}/${name}-${width}.png${sideways ? '  SIDEWAYS SCROLL' : ''}`);
    }
    await page.close();
  }
} finally {
  await browser?.close();
  stop();
}
