// Lo que comparten las siete apps: la caja fuerte del progreso y las normas de seguridad del proyecto.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import * as kids from '../kids/lib/storage.ts';
import { exportCopy, importCopy, restore, type Progress } from '../src/lib/storage.ts';
import { inspect, openVault, seal, type Health, type Store } from '../src/lib/vault.ts';

const DAY = 86_400_000;
const P: Progress = {
  ...restore(null), done: { u1l1: 1, u2l3: 0.75 }, cards: { 'u1l1-0': { box: 2, due: Date.now() + DAY }, 'u1l1-1': { box: 0, due: 5 } },
  days: ['2026-12-30', '2026-12-31'], spoken: 12, level: 'A1', quiet: true,
};

/** Móvil de mentira: se le puede romper lo guardado o hacer que falle. */
function phone(start: Record<string, string> = {}) {
  const disk = new Map(Object.entries(start));
  const fail = { get: 0, set: 0 };
  const store: Store = {
    getItem: async (k) => { if (fail.get-- > 0) throw new Error('lectura'); return disk.get(k) ?? null; },
    setItem: async (k, v) => { if (fail.set-- > 0) throw new Error('escritura'); disk.set(k, v); },
  };
  return { disk, fail, open: () => openVault(store, 'p', restore, 0) };
}
const settle = () => new Promise((r) => setTimeout(r, 15));
/** Azar repetible: si algo falla, falla siempre igual. */
function dice(seed: number) {
  return (n: number) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return Math.floor((seed / 2 ** 32) * n); };
}

test('guardar y abrir devuelve lo mismo, con dos copias', async () => {
  const m = phone();
  m.open().save(P);
  await settle();
  assert.equal(m.disk.get('p'), m.disk.get('p.copia'));
  assert.deepEqual(await m.open().load(), { data: P, health: 'bien' });
});

test('el progreso de versiones anteriores se conserva y gana una segunda copia', async () => {
  const m = phone({ p: JSON.stringify(P) });
  assert.deepEqual(await m.open().load(), { data: P, health: 'bien' });
  await settle();
  assert.equal(inspect(m.disk.get('p')!), 'sano');
  assert.equal(inspect(m.disk.get('p.copia')!), 'sano');
});

test('2000 daños al azar en una copia: el progreso se recupera entero', async () => {
  const d = dice(7);
  const good = seal(P);
  for (let n = 0; n < 2000; n++) {
    const at = d(good.length);
    const bad = [good.slice(0, at), good.slice(0, at) + String.fromCharCode(32 + d(90)) + good.slice(at + 1), good.slice(at), good.slice(0, at) + good.slice(at + 1 + d(20)), ''][n % 5];
    if (bad === good) continue;
    for (const disk of [{ p: bad, 'p.copia': good }, { p: good, 'p.copia': bad }]) {
      const m = phone(disk);
      const got = await m.open().load();
      assert.deepEqual(got.data, P, bad);
      assert.equal(got.health, disk.p === bad ? 'reparado' : 'bien', bad);
    }
  }
});

test('si se pierde el original, vale la copia, y queda reparado', async () => {
  const m = phone({ 'p.copia': seal(P) });
  assert.equal((await m.open().load()).health, 'reparado');
  await settle();
  assert.deepEqual(await m.open().load(), { data: P, health: 'bien' });
});

test('con las dos copias dañadas no se rompe: salva lo legible o avisa', async () => {
  const touched = seal(P).replace('"spoken":12', '"spoken":-5');
  const m = await phone({ p: touched, 'p.copia': '{{' }).open().load();
  assert.equal(m.health, 'parcial');
  assert.deepEqual(m.data.done, P.done);
  assert.equal(m.data.spoken, 0);
  assert.deepEqual(await phone({ p: '{{', 'p.copia': 'x' }).open().load(), { data: restore(null), health: 'perdido' });
});

test('si no se puede leer, no se escribe encima', async () => {
  const good = seal(P);
  const m = phone({ p: good, 'p.copia': good });
  m.fail.get = 1000;
  const v = m.open();
  assert.equal((await v.load()).health, 'ilegible');
  v.save(restore(null));
  await settle();
  assert.equal(m.disk.get('p'), good);
  m.fail.get = 2;
  assert.deepEqual(await m.open().load(), { data: P, health: 'bien' });
});

test('avisa si no puede guardar y deja de avisar cuando lo consigue', async () => {
  const m = phone();
  const v = m.open();
  const seen: Health[] = [];
  v.onHealth((h) => seen.push(h));
  m.fail.set = 3;
  v.save(P);
  await settle();
  v.save(P);
  await settle();
  assert.deepEqual(seen, ['sin-guardar', 'bien']);
  assert.deepEqual((await m.open().load()).data, P);
});

test('con muchos guardados seguidos queda el último', async () => {
  const m = phone();
  const v = m.open();
  for (let i = 1; i <= 50; i++) v.save({ ...P, spoken: i });
  await settle();
  assert.equal((await m.open().load()).data.spoken, 50);
});

test('300 cierres a mitad de guardado: queda lo último o lo anterior, nunca menos', async () => {
  const d = dice(21);
  for (let n = 0; n < 300; n++) {
    const disk = new Map<string, string>();
    let left = 1 + d(9);
    // La escritura en la que se cierra la app puede no llegar, quedar a medias o entrar entera; después ya no se escribe nada.
    const store: Store = {
      getItem: async (k) => disk.get(k) ?? null,
      setItem: async (k, v) => { if (left <= 0) return new Promise(() => {}); if (--left === 0) { const cut = d(3); if (cut) disk.set(k, cut === 1 ? v.slice(0, d(v.length)) : v); } else disk.set(k, v); },
    };
    const v = openVault(store, 'p', restore, 0);
    const before = left;
    for (let i = 1; i <= 5; i++) { v.save({ ...P, spoken: i }); await new Promise((r) => setImmediate(r)); }
    left = 99;
    const got = await openVault(store, 'p', restore, 0).load();
    const sure = Math.floor((before - 1) / 2);
    assert.ok(got.data.spoken >= sure && got.data.spoken <= sure + 1, `${before}: ${got.data.spoken}`);
    if (got.data.spoken) assert.deepEqual(got.data.done, P.done);
  }
});

test('una copia con solo la introducción hecha también vale', () => {
  assert.deepEqual(importCopy(exportCopy({ ...restore(null), intro: ['i1'] }))?.intro, ['i1']);
  assert.equal(importCopy(exportCopy(restore(null))), null);
});

test('con dos pestañas abiertas, lo que guarda una no borra lo de la otra', () => {
  const ears = new Set<(e: object) => void>();
  const g = globalThis as Record<string, unknown>;
  g.addEventListener = (_: string, f: (e: object) => void) => ears.add(f);
  g.removeEventListener = (_: string, f: (e: object) => void) => ears.delete(f);
  const seen: Progress[] = [];
  const off = phone().open().onOther((p) => seen.push(p));
  const say = (key: string | null, newValue: string | null) => ears.forEach((f) => f({ key, newValue }));
  say('p', seal(P));
  for (const [k, v] of [['otra', seal(P)], ['p.copia', seal(P)], ['p', null], [null, null], ['p', '{roto'], ['p', '{}']] as const) say(k, v);
  assert.deepEqual(seen, [P]);
  off();
  assert.equal(ears.size, 0);
  delete g.addEventListener;
  delete g.removeEventListener;
});

test('un reloj que estuvo mal no esconde frases para siempre ni inventa días', () => {
  const now = Date.UTC(2027, 0, 1);
  const r = restore('{"cards":{"u1l1-0":{"box":1,"due":9e14}},"days":["2031-01-01","2026-02-31","2026-12-31","2026-12-31","2026-99-99"]}', now);
  assert.equal(r.cards['u1l1-0'].due, now + 31 * DAY);
  assert.deepEqual(r.days, ['2026-12-31']);
});

test('una copia pegada a medias o cambiada se rechaza; con texto detrás, vale', () => {
  const copy = exportCopy(P);
  assert.deepEqual(importCopy(`${copy}\nEnviado desde mi móvil`)?.done, P.done);
  for (const after of [' {gracias}', ' :}', `\n${copy}`]) assert.deepEqual(importCopy(copy + after)?.done, P.done, after);
  assert.deepEqual(importCopy(copy.replace(/,"suma":"\w+"/, ''))?.done, P.done);
  assert.equal(importCopy(copy.slice(0, -30)), null);
  assert.equal(importCopy(copy.replace('0.75', '0.95')), null);
});

test('5000 textos sin sentido no rompen ninguna lectura', () => {
  const d = dice(99);
  const bits = ['{', '}', '[', ']', '"', ':', ',', 'null', '1e999', '-1', '"done"', '"cards"', '"stars"', '"days"', '"__proto__"', '"u1l1"', '"suma"', '\\u0000', '<b>', '{"a":1}'];
  for (let n = 0; n < 5000; n++) {
    const raw = Array.from({ length: d(14) }, () => bits[d(bits.length)]).join('');
    for (const read of [restore, kids.restore, importCopy, inspect]) assert.doesNotThrow(() => read(raw), raw);
  }
  assert.equal(({} as Record<string, unknown>).a, undefined);
});

test('no hay claves, correos personales ni archivos de firma en el proyecto', () => {
  const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' }).trim().split('\n');
  for (const f of files) {
    assert.doesNotMatch(f, /((^|\/)\.env(\..*)?|\.(jks|keystore|p12|p8|pem|key|apk|aab))$/, f);
    if (!/\.(tsx?|[cm]?js|json|md|ya?ml|html)$/.test(f)) continue;
    let text: string;
    try { text = readFileSync(f, 'utf8'); } catch { continue; } // borrado, aún sin guardar en git
    assert.doesNotMatch(text, /AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|sk-[A-Za-z0-9_-]{24,}|AIza[\w-]{30,}|BEGIN [A-Z ]*PRIVATE KEY/, f);
    assert.doesNotMatch(text, /[\w.+-]+@(gmail|hotmail|outlook|yahoo|icloud)\.\w+/i, f);
  }
});

test('el código no ejecuta texto ni mete HTML, y las acciones de GitHub van fijadas', () => {
  for (const dir of ['src', 'kids']) for (const f of readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((x) => /\.tsx?$/.test(x)))
    assert.doesNotMatch(readFileSync(`${dir}/${f}`, 'utf8'), /\beval\(|new Function\(|dangerouslySetInnerHTML|innerHTML|http:\/\//, f);
  for (const f of readdirSync('.github/workflows')) {
    const text = readFileSync(`.github/workflows/${f}`, 'utf8');
    for (const [, ref] of text.matchAll(/uses:\s*\S+@(\S+)/g)) assert.match(ref, /^[0-9a-f]{40}$/, f);
    assert.doesNotMatch(text, /pull_request_target|permissions:\s*write-all|contents:\s*write/, f);
  }
});

test('las apps instalables no llevan internet, y la infantil tampoco micrófono', async () => {
  const before = { ...process.env };
  process.env.EAS_BUILD_PROFILE = 'preview';
  process.env.APP_LANG = 'en';
  const { default: config } = await import('../app.config.ts');
  const blocked = config({ config: JSON.parse(readFileSync('app.json', 'utf8')).expo } as never).android!.blockedPermissions!;
  for (const p of ['INTERNET', 'RECORD_AUDIO', 'SYSTEM_ALERT_WINDOW']) assert.ok(blocked.includes(`android.permission.${p}`), p);
  process.env = before;
});
