import { chromium } from '@playwright/test';

const baseUrl = process.env.BASE_URL ?? 'http://127.0.0.1:4177/';
const widths = [1440, 1280, 1024, 768, 600, 430, 390, 320];
const heights = { 1440: 1024, 1280: 800, 1024: 768, 768: 900, 600: 900, 430: 932, 390: 844, 320: 800 };
const failures = [];
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' });

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: heights[width] } });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  const result = await page.evaluate(() => {
    const root = document.documentElement;
    const interactive = [...document.querySelectorAll('button, a, input')].map((element) => {
      const rect = (element.tagName === 'INPUT' && element.closest('label')) ? element.closest('label').getBoundingClientRect() : element.getBoundingClientRect();
      return { label: element.getAttribute('aria-label') || element.textContent?.trim() || element.tagName, width: rect.width, height: rect.height };
    });
    const tiny = interactive.filter((item) => item.width < 32 || item.height < 32);
    const tableWraps = [...document.querySelectorAll('[class*="tableWrap"]')].map((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
    return {
      clientWidth: root.clientWidth,
      scrollWidth: root.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      tableWraps,
      tiny,
      hasTitle: Boolean(document.querySelector('h1')),
      hasInvoice: Boolean(document.querySelector('a[href*="invoice-demo.pdf"]')),
    };
  });
  if (result.scrollWidth > result.clientWidth || result.bodyScrollWidth > result.clientWidth) {
    failures.push(`${width}px horizontal overflow: document ${result.scrollWidth}/${result.clientWidth}, body ${result.bodyScrollWidth}`);
  }
  if (!result.hasTitle || !result.hasInvoice) failures.push(`${width}px primary content or invoice action missing`);
  if (result.tiny.length) failures.push(`${width}px interactive targets under 32px: ${result.tiny.map((item) => item.label).join(', ')}`);
  await page.close();
}

await browser.close();
if (failures.length) {
  console.error('Responsive verification failed');
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`Responsive verification passed at ${widths.join(', ')}px`);
}



