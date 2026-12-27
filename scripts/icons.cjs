// Genera los iconos de la app a partir de un solo dibujo. Uso: node scripts/icons.cjs (necesita Playwright).
const { chromium } = require('playwright');
const path = require('path');

const house = (wall, glass) => `
  <path d="M8 180V62h12V46h12V30h12V16h12V30h12V46h12V62h12V180Z" fill="${wall}"/>
  <path d="M8 178V62h12V46h12V30h12V16h12V30h12V46h12V62h12V178" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
  <path d="M27 78h46a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H55l-13 15v-15H27a8 8 0 0 1-8-8V86a8 8 0 0 1 8-8Z" fill="${glass}"/>`;
const page1 = (size, bg, scale, body) => `<body style="margin:0;background:${bg}"><svg width="${size}" height="${size}" viewBox="0 0 200 200">
  <g transform="translate(100 100) scale(${scale}) translate(-50 -98)">${body}</g></svg>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const out = async (name, size, bg, scale, body) => {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(page1(size, bg, scale, body));
    await page.screenshot({ path: path.join(__dirname, '../assets', name), omitBackground: true });
  };
  const color = house('#16357F', '#FFD24A');
  await out('icon.png', 1024, '#FF7A1F', 0.86, color);
  await out('android-icon-foreground.png', 1024, 'transparent', 0.58, color);
  await out('android-icon-background.png', 1024, '#FF7A1F', 1, '');
  await out('android-icon-monochrome.png', 1024, 'transparent', 0.58,
    '<path fill-rule="evenodd" fill="#fff" d="M8 180V62h12V46h12V30h12V16h12V30h12V46h12V62h12V180ZM27 78a8 8 0 0 0-8 8v34a8 8 0 0 0 8 8h15v15l13-15h18a8 8 0 0 0 8-8V86a8 8 0 0 0-8-8Z"/>');
  await out('splash-icon.png', 512, 'transparent', 0.95, color);
  await out('favicon.png', 48, '#FF7A1F', 0.95, color);
  await browser.close();
})();
