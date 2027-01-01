// Genera los iconos de la app a partir de un solo dibujo. Uso: node scripts/icons.cjs (necesita Playwright).
const { chromium } = require('playwright');
const path = require('path');

const house = (wall, glass) => `
  <path d="M8 180V62h12V46h12V30h12V16h12V30h12V46h12V62h12V180Z" fill="${wall}"/>
  <path d="M8 178V62h12V46h12V30h12V16h12V30h12V46h12V62h12V178" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
  <path d="M27 78h46a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H55l-13 15v-15H27a8 8 0 0 1-8-8V86a8 8 0 0 1 8-8Z" fill="${glass}"/>`;
const bubble = (glass) => `<path d="M27 78h46a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H55l-13 15v-15H27a8 8 0 0 1-8-8V86a8 8 0 0 1 8-8Z" fill="${glass}"/>`;
const timber = `
  <path d="M50 18L90 62V180H10V62Z" fill="#FBF1DC"/>
  <path d="M12 60V180M88 60V180M12 70H88M12 150H88M31 150V180M69 150V180M32 42H68" stroke="#4A2C1D" stroke-width="6"/>
  <path d="M4 66L50 17L96 66" fill="none" stroke="#7A1E2C" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>${bubble('#7A1E2C')}`;
const tile = `
  <path d="M2 56L16 28H84L98 56Z" fill="#B4452A"/>
  <path d="M8 56H92V180H8Z" fill="#fff"/>
  ${[0, 1, 2, 3, 4].flatMap((i) => [66, 146, 162].map((y) => `<path d="M${18 + i * 16} ${y - 7}l7 7l-7 7l-7 -7Z" fill="#0A5A66"/>`)).join('')}
  <path d="M8 178V56H92V178" fill="none" stroke="#fff" stroke-width="6"/>${bubble('#0A5A66')}`;
const brick = `
  <path d="M64 24V4H84V46Z" fill="#9C4A36"/><path d="M62 6H86" stroke="#fff" stroke-width="6"/>
  <path d="M10 60H90V180H10Z" fill="#B5553C"/><path d="M4 62L50 20L96 62Z" fill="#1F3B2E"/>
  <path d="M10 178V62H90V178" fill="none" stroke="#fff" stroke-width="6"/><path d="M4 62L50 20L96 62" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
  <path d="M37 180V156Q50 142 63 156V180Z" fill="#fff"/>${bubble('#1F3B2E')}`;
const market = `
  <path d="M10 180V62H22C22 48 32 46 32 34C32 22 42 20 50 8C58 20 68 22 68 34C68 46 78 48 78 62H90V180Z" fill="#7B1858"/>
  <path d="M10 178V62H22C22 48 32 46 32 34C32 22 42 20 50 8C58 20 68 22 68 34C68 46 78 48 78 62H90V178" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
  <path d="M37 180V158Q50 144 63 158V180Z" fill="#fff"/>${bubble('#FFD24A')}`;
const log = `
  <path d="M12 180V60L50 18L88 60V180Z" fill="#43318A"/>
  <path d="M12 150H88M12 164H88M12 66H88" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>
  <path d="M4 68L50 16L96 68" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M50 16V2M42 9L50 1L58 9" fill="none" stroke="#fff" stroke-width="5"/>${bubble('#FFD24A')}`;
const SOLID = {
  pl: 'M10 180V62H22C22 48 32 46 32 34C32 22 42 20 50 8C58 20 68 22 68 34C68 46 78 48 78 62H90V180ZM27 78a8 8 0 0 0-8 8v34a8 8 0 0 0 8 8h15v15l13-15h18a8 8 0 0 0 8-8V86a8 8 0 0 0-8-8Z',
  ru: 'M50 12L98 66L90 72L88 70V180H12V70L10 72L2 66ZM27 78a8 8 0 0 0-8 8v34a8 8 0 0 0 8 8h15v15l13-15h18a8 8 0 0 0 8-8V86a8 8 0 0 0-8-8Z',
  gb: 'M64 32V4H84V50L98 62H92V180H8V62H2L50 18ZM27 78a8 8 0 0 0-8 8v34a8 8 0 0 0 8 8h15v15l13-15h18a8 8 0 0 0 8-8V86a8 8 0 0 0-8-8Z',
  de: 'M50 12L98 62L90 70V180H10V70L2 62ZM27 78a8 8 0 0 0-8 8v34a8 8 0 0 0 8 8h15v15l13-15h18a8 8 0 0 0 8-8V86a8 8 0 0 0-8-8Z',
  pt: 'M16 28H84L98 56H92V180H8V56H2ZM27 78a8 8 0 0 0-8 8v34a8 8 0 0 0 8 8h15v15l13-15h18a8 8 0 0 0 8-8V86a8 8 0 0 0-8-8Z',
};
const page1 = (size, bg, scale, body) => `<body style="margin:0;background:${bg}"><svg width="${size}" height="${size}" viewBox="0 0 200 200">
  <g transform="translate(100 100) scale(${scale}) translate(-50 -98)">${body}</g></svg>`;

(async () => {
  const browser = await chromium.launch();
  // Palabros usa el mismo dibujo que la app.
  const { ART } = await import('../kids/data/art.ts');
  const kid = await browser.newPage();
  require('fs').mkdirSync(path.join(__dirname, '../assets/en'), { recursive: true });
  const white = ART.n.replace(/fill="#[0-9A-Fa-f]+"/g, 'fill="#fff"').replace(/<circle.*?\/>/g, '');
  for (const [name, size, back, scale, body] of [
    ['icon.png', 1024, '#FFD23F', 1.4, ART.n], ['android-icon-foreground.png', 1024, 'transparent', 0.95, ART.n], ['android-icon-background.png', 1024, '#FFD23F', 1, ''],
    ['android-icon-monochrome.png', 1024, 'transparent', 0.95, white], ['splash-icon.png', 512, 'transparent', 1.5, ART.n], ['favicon.png', 48, '#FFD23F', 1.5, ART.n],
  ]) {
    await kid.setViewportSize({ width: size, height: size });
    await kid.setContent(`<body style="margin:0;background:${back}"><svg width="${size}" height="${size}" viewBox="0 0 200 200"><g transform="translate(100 100) scale(${scale}) translate(-60 -62)">${body}</g></svg>`);
    await kid.screenshot({ path: path.join(__dirname, '../assets/en', name), omitBackground: true });
  }
  if (process.argv[2] === 'en') return browser.close();
  for (const [lang, art, bg] of [['de', timber, '#F0B429'], ['pt', tile, '#FF8F6B'], ['gb', brick, '#7CC4EE'], ['pl', market, '#FF93B4'], ['ru', log, '#8FE0C4']].filter(([l]) => !process.argv[2] || l === process.argv[2])) {
    const page = await browser.newPage();
    require('fs').mkdirSync(path.join(__dirname, '../assets', lang), { recursive: true });
    for (const [name, size, back, scale, body] of [
      ['icon.png', 1024, bg, 0.86, art], ['android-icon-foreground.png', 1024, 'transparent', 0.58, art], ['android-icon-background.png', 1024, bg, 1, ''],
      ['android-icon-monochrome.png', 1024, 'transparent', 0.58, `<path fill-rule="evenodd" fill="#fff" d="${SOLID[lang]}"/>`],
      ['splash-icon.png', 512, 'transparent', 0.95, art], ['favicon.png', 48, bg, 0.95, art],
    ]) {
      await page.setViewportSize({ width: size, height: size });
      await page.setContent(page1(size, back, scale, body));
      await page.screenshot({ path: path.join(__dirname, '../assets', lang, name), omitBackground: true });
    }
  }
  if (process.argv[2]) return browser.close();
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
