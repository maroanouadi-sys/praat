// Construye la web: una portada y las siete apps, cada una en su carpeta.
// Uso: npm run web:build. Sale en web-build/, lista para GitHub Pages.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const out = path.join(root, 'web-build');
/** Carpeta del sitio: en GitHub Pages, el nombre del repositorio. */
const SITE = process.env.WEB_SITE ?? '/praat';
const APPS = {
  nl: { dir: 'neerlandes', title: 'Praat: neerlandés hablado', about: 'Aprende a hablar neerlandés desde el español, gratis y sin cuentas. De A0 a B2.' },
  de: { dir: 'aleman', title: 'Sprich: alemán hablado', about: 'Aprende a hablar alemán desde el español, gratis y sin cuentas. De A0 a B2.' },
  pt: { dir: 'portugues', title: 'Fala: portugués hablado', about: 'Aprende a hablar portugués de Portugal desde el español, gratis y sin cuentas. De A0 a B2.' },
  gb: { dir: 'ingles', title: 'Talk: inglés hablado', about: 'Aprende a hablar inglés británico desde el español, gratis y sin cuentas. De A0 a B2.' },
  pl: { dir: 'polaco', title: 'Mów: polaco hablado', about: 'Aprende a hablar polaco desde el español. Gratis, sin cuentas y con una introducción para empezar de cero. De A0 a B2.' },
  ru: { dir: 'ruso', title: 'Govori: ruso hablado', about: 'Aprende a hablar ruso desde el español. Gratis, sin cuentas y con una introducción para empezar de cero. De A0 a B2.' },
  en: { dir: 'ingles-ninos', title: 'Palabros: inglés para niños', about: 'Juegos para aprender inglés y los tipos de palabras a la vez, desde unos 9 años. Gratis, sin anuncios y sin cuentas.' },
};

/** Cambia un texto que tiene que estar exactamente una vez: si Expo cambia su plantilla, falla aquí y no en la web. */
function swap(text, from, to) {
  if (text.split(from).length !== 2) throw new Error(`Se esperaba una vez: ${from}`);
  return text.replace(from, () => to);
}

/** El navegador solo ejecuta los programas de la propia web: uno inyectado no se cargaría ni podría enviar nada fuera. */
function guard(html) {
  const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map((m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  const policy = `default-src 'none'; script-src 'self' ${inline.join(' ')}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'`;
  return swap(html, '<head>', `<head>\n<meta http-equiv="Content-Security-Policy" content="${policy}">\n<meta name="referrer" content="no-referrer">`);
}

function build(lang, { dir, title, about }) {
  const base = `${SITE}/${dir}`;
  // Cada idioma cambia qué archivos se usan: con su propia carpeta temporal, no comparten la caché de Metro.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `praat-${lang}-`));
  const cli = path.join(root, 'node_modules/expo/bin/cli');
  const child = spawn(process.execPath, [cli, 'export', '-p', 'web', '--output-dir', path.join(out, dir), '--max-workers', '2'], {
    cwd: root, stdio: 'inherit', env: { ...process.env, APP_LANG: lang, WEB_BASE: base, TMPDIR: tmp, CI: '1', EXPO_NO_TELEMETRY: '1' },
  });
  return new Promise((done, fail) => {
    child.on('error', fail);
    child.on('exit', (code) => {
      fs.rmSync(tmp, { recursive: true, force: true });
      if (code) return fail(new Error(`${lang}: expo export ha fallado (${code})`));
      const file = path.join(out, dir, 'index.html');
      let html = fs.readFileSync(file, 'utf8');
      html = swap(html, '<html lang="en">', '<html lang="es">');
      html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>\n    <meta name="description" content="${about}">`);
      if (!html.includes(about)) throw new Error('No encuentro <title> en index.html');
      // 404.html deja aquí la pantalla pedida. Hay que recuperarla antes de que arranque la app.
      html = swap(html, '</head>', `<script>try{var r=sessionStorage.getItem('ruta');sessionStorage.removeItem('ruta');if(r&&r.indexOf('${base}/')===0)history.replaceState(null,'',r)}catch(e){}</script></head>`);
      fs.writeFileSync(file, guard(html));
      done();
    });
  });
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
await Promise.all(Object.entries(APPS).map(([lang, app]) => build(lang, app)));

for (const name of ['index.html', '404.html'])
  fs.writeFileSync(path.join(out, name), guard(fs.readFileSync(path.join(root, 'web', name), 'utf8').replaceAll('__SITE__', () => SITE)));
fs.copyFileSync(path.join(root, 'assets/favicon.png'), path.join(out, 'favicon.png'));
for (const [lang, { dir }] of Object.entries(APPS))
  fs.copyFileSync(path.join(root, 'assets', lang === 'nl' ? '' : lang, 'icon.png'), path.join(out, `${dir}.png`));
console.log('Web lista en web-build/');
