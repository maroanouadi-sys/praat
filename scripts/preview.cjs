// Junta la exportación web en un solo HTML autónomo para enseñar la app sin instalarla.
// Uso: npx expo export -p web && node scripts/preview.cjs salida.html
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '../dist');
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
let js = [...html.matchAll(/<script src="([^"]+)"/g)]
  .map((m) => fs.readFileSync(path.join(dist, m[1]), 'utf8'))
  .join('\n;\n');

js = js.replace(/"(\/assets\/[^"]+\.ttf)"/g, (_, file) =>
  `"data:font/ttf;base64,${fs.readFileSync(path.join(dist, file)).toString('base64')}"`);
// La página publicada no controla su URL: el router trabaja con una dirección en memoria.
js = js
  .replace(/window\.location\b/g, '__loc')
  .replace(/window\.history\b/g, '__hist')
  .replace(/(?<![\w$.])location(?=[.?])/g, '__loc');

const shim = `
var __stack = [{ url: 'https://praat.local/', state: null }], __i = 0;
var __loc = { reload: function () { window.location.reload(); }, assign: function () {}, replace: function () {} };
['href','pathname','search','hash','origin','host','hostname','protocol'].forEach(function (k) {
  Object.defineProperty(__loc, k, { get: function () { return new URL(__stack[__i].url)[k]; }, set: function () {} });
});
var __hist = {
  get state() { return __stack[__i].state; },
  get length() { return __stack.length; },
  pushState: function (s, t, u) { __stack = __stack.slice(0, ++__i); __stack.push({ url: new URL(u || '', __loc.href.length ? __stack[__i - 1].url : '').href, state: s }); },
  replaceState: function (s, t, u) { __stack[__i] = { url: new URL(u || '', __stack[__i].url).href, state: s }; },
  go: function (n) { var j = __i + n; if (j < 0 || j >= __stack.length) return; __i = j; setTimeout(function () { window.dispatchEvent(new PopStateEvent('popstate', { state: __stack[__i].state })); }, 0); },
  back: function () { this.go(-1); }, forward: function () { this.go(1); }
};`.replace("__loc.href.length ? __stack[__i - 1].url : ''", '__stack[__i - 1].url');

const out = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Praat, neerlandés hablado</title>
<meta name="claude:search" content="Vista previa de Praat, una app móvil para que hispanohablantes aprendan a hablar neerlandés. Permite conversar con una IA en tres situaciones. Tiene 84 lecciones de A0 a B2 dibujadas como casas de canal, las nueve clases de palabras, vocabulario por temas, modismos, tarjetas de lo aprendido, simulacros de examen por nivel con enlaces a los oficiales, modo silencio para escribir en vez de hablar, comparación de tiempos y estructuras con el español, 458 verbos conjugados de A0 a B2, prueba de nivel, sonidos y repaso. Se escucha cada frase, se dice en alto y se puntúa. Curso de idiomas, estilo Duolingo, holandés.">
<style>html,body{height:100%}body{margin:0;overflow:hidden}#root{display:flex;height:100%;flex:1}</style></head>
<body><div id="root"></div>
<script>${(shim + '\n' + js).replace(/<\/script/gi, '<\\/script')}</script></body></html>`;
fs.writeFileSync(process.argv[2], out);
console.log(process.argv[2], (out.length / 1e6).toFixed(1) + ' MB');
