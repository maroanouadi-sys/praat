// El micrófono y la voz, con un móvil de mentira: nada suena ni escucha de verdad.
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { test } from 'node:test';

const fake = {
  ears: [] as { name: string; f: (e?: unknown) => void }[], calls: [] as string[], app: 'active', appEars: new Set<(s: string) => void>(),
  ask: async () => ({ granted: true }),
  emit(name: string, e?: unknown) { for (const x of [...this.ears]) if (x.name === name) x.f(e); },
};
(globalThis as unknown as { fake: typeof fake }).fake = fake;
const js = (code: string) => `data:text/javascript,${encodeURIComponent(`const f = globalThis.fake; ${code}`)}`;
const PARTS: Record<string, string> = {
  'expo-speech': js('export const speak = (t) => f.calls.push("say " + t), stop = () => f.calls.push("hush"), getAvailableVoicesAsync = async () => [], VoiceQuality = {};'),
  'react-native': js('export const AppState = { get currentState() { return f.app; }, addEventListener: (_, g) => { f.appEars.add(g); return { remove: () => f.appEars.delete(g) }; } };'),
  './brain': js('export const cloudVoice = async () => null;'),
  '../data/info': js('export const info = { lang: "nl-NL", base: "nl" };'),
  './recognizer': js(`export const recognizer = {
    isRecognitionAvailable: () => true, supportsOnDeviceRecognition: () => true, requestPermissionsAsync: () => f.ask(),
    addListener: (name, g) => { const x = { name, f: g }; f.ears.push(x); return { remove: () => { f.ears = f.ears.filter((y) => y !== x); } }; },
    start: () => f.calls.push('start'), stop: () => f.calls.push('stop'), abort: () => f.calls.push('abort') };`),
};
registerHooks({ resolve: (name, ctx, next) => (ctx.parentURL?.endsWith('/src/lib/speech.ts') && PARTS[name] ? { url: PARTS[name], shortCircuit: true } : next(name, ctx)) });
const { listen, say, hush } = await import('../src/lib/speech.ts');

const tick = () => new Promise((r) => setTimeout(r, 2));
function open(ms?: number) {
  const seen: string[] = [];
  const ear = listen({ onPartial: (t) => seen.push(`~${t}`), onDone: (h) => seen.push(`ok ${h.join('|')}`), onProblem: (p) => seen.push(`mal ${p}`) }, ms);
  return { seen, ear };
}
const heard = (text: string, isFinal: boolean) => fake.emit('result', { isFinal, results: text ? [{ transcript: text }] : [] });
const reset = () => { fake.calls = []; fake.app = 'active'; fake.ask = async () => ({ granted: true }); };

test('responde una sola vez y suelta todos los avisos', async () => {
  reset();
  const a = open();
  await tick();
  fake.emit('start'); heard('goede', false); heard('goedemorgen', true); heard('otra', true); fake.emit('error', { error: 'network' }); fake.emit('end');
  assert.deepEqual(a.seen, ['~goede', 'ok goedemorgen']);
  assert.equal(fake.ears.length, 0);
  assert.equal(fake.appEars.size, 0);
});

test('el aviso tardío de una escucha cancelada no cierra la siguiente', async () => {
  reset();
  const a = open();
  await tick();
  fake.emit('start');
  a.ear.cancel();
  const b = open();
  await tick();
  fake.emit('error', { error: 'aborted' }); fake.emit('end');
  assert.deepEqual(b.seen, []);
  fake.emit('start'); heard('hallo', true);
  assert.deepEqual(b.seen, ['ok hallo']);
  assert.deepEqual(a.seen, []);
});

test('si se para o se sale mientras se pregunta por el permiso, el micrófono no llega a abrirse', async () => {
  for (const leave of ['parar', 'salir', 'cancelar']) {
    reset();
    let allow = () => {};
    fake.ask = () => new Promise((r) => { allow = () => r({ granted: true }); });
    const a = open();
    await tick();
    if (leave === 'parar') a.ear.stop();
    if (leave === 'salir') fake.app = 'background';
    if (leave === 'cancelar') a.ear.cancel();
    allow();
    await tick();
    assert.ok(!fake.calls.includes('start'), leave);
    assert.deepEqual(a.seen, leave === 'cancelar' ? [] : ['mal sin-voz'], leave);
  }
});

test('al salir de la app, al agotarse el tiempo o al fallar, el micrófono se cierra', async () => {
  reset();
  const a = open();
  await tick();
  fake.emit('start');
  for (const f of [...fake.appEars]) f('background');
  assert.deepEqual(a.seen, ['mal sin-voz']);
  assert.ok(fake.calls.includes('abort'));
  reset();
  const b = open(5);
  await tick();
  fake.emit('start'); heard('ja', false);
  await new Promise((r) => setTimeout(r, 15));
  assert.deepEqual(b.seen, ['~ja', 'ok ja']);
  assert.ok(fake.calls.includes('abort'));
});

test('un final sin texto es «no te he oído», no un fallo de pronunciación', async () => {
  reset();
  const a = open();
  await tick();
  fake.emit('start'); heard('', true);
  assert.deepEqual(a.seen, ['mal sin-voz']);
});

test('una frase que se manda callar antes de sonar no suena', async () => {
  reset();
  say('uno');
  say('dos');
  await tick();
  assert.deepEqual(fake.calls.filter((c) => c.startsWith('say')), ['say dos']);
  say('tres');
  hush();
  await tick();
  assert.ok(!fake.calls.includes('say tres'));
});

test('si suena una frase con el micrófono abierto, se deja de escuchar: no puede oírse a sí misma', async () => {
  reset();
  const a = open();
  await tick();
  fake.emit('start');
  say('goedemorgen');
  await tick();
  heard('goedemorgen', true);
  assert.deepEqual(a.seen, ['mal sin-voz']);
  assert.ok(fake.calls.indexOf('abort') < fake.calls.indexOf('say goedemorgen'));
  const b = open();
  await tick();
  fake.emit('start'); heard('hallo', true);
  assert.deepEqual(b.seen, ['ok hallo']);
});
