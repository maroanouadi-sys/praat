// Pasa los tests comunes y los propios de cada idioma. Uso: npm test, o npm test -- de
import { spawnSync } from 'node:child_process';
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['nl', 'de', 'pt', 'gb', 'pl', 'ru', 'en'];
let failed = false;
for (const lang of langs) {
  console.log(`\n== ${lang}`);
  const r = spawnSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', '--import', './scripts/lang-hook.mjs', '--test', '--test-reporter=dot', ...(lang === 'en' ? [] : ['tests/lib.test.ts']), `tests/${lang}.test.ts`], { stdio: 'inherit', env: { ...process.env, APP_LANG: lang } });
  failed ||= r.status !== 0;
}
process.exit(failed ? 1 : 0);
