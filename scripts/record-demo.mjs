import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs/promises';

const url = process.env.DEMO_URL || 'https://charles-beta-he.github.io/signal-garden-lab/';
const outDir = path.resolve('artifacts/video');
await fs.mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: outDir, size: { width: 1440, height: 900 } },
});
const page = await context.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
await page.getByRole('button', { name: 'Garden' }).click();
await page.waitForTimeout(1400);
await page.getByRole('button', { name: 'Hermes' }).click();
await page.waitForTimeout(1000);
await page.getByRole('link', { name: '查看 PRD' }).click();
await page.waitForTimeout(1600);
await page.goto(url + 'test-report.html', { waitUntil: 'networkidle' });
await page.waitForTimeout(1800);
const video = page.video();
await context.close();
await browser.close();
const videoPath = await video.path();
const target = path.resolve(outDir, 'signal-garden-demo.webm');
await fs.rename(videoPath, target);
console.log(target);
