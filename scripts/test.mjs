// Pasa los tests comunes y los propios de cada idioma. Uso: npm test, o npm test -- de
import { spawnSync } from 'node:child_process';
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['nl', 'de', 'pt', 'gb', 'pl', 'ru', 'en'];
const run = (files, lang) => spawnSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', '--import', './scripts/lang-hook.mjs', '--test', '--test-reporter=dot', ...files], { stdio: 'inherit', env: { ...process.env, APP_LANG: lang } }).status !== 0;
console.log('== común');
let failed = run(['tests/comun.test.ts', 'tests/voz.test.ts'], 'nl');
for (const lang of langs) {
  console.log(`\n== ${lang}`);
  failed = run([...(lang === 'en' ? [] : ['tests/lib.test.ts']), `tests/${lang}.test.ts`], lang) || failed;
}
process.exit(failed ? 1 : 0);
