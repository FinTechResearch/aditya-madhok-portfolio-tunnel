import { chromium } from 'playwright';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errs = [];
page.on('pageerror', e => errs.push(String(e).slice(0,300)));
await page.goto('http://localhost:3113', { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(4000);
await page.screenshot({ path: '/tmp/s1.png' });
for (let i = 0; i < 5; i++) { await page.mouse.wheel(0, 3000); await page.waitForTimeout(700); }
await page.waitForTimeout(2500);
await page.screenshot({ path: '/tmp/s2.png' });
for (let i = 0; i < 8; i++) { await page.mouse.wheel(0, 4000); await page.waitForTimeout(500); }
await page.waitForTimeout(2500);
await page.screenshot({ path: '/tmp/s3.png' });
console.log('errors:', errs.length ? errs.join(' | ') : 'none');
await browser.close();
