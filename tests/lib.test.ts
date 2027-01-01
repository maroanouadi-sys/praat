import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

import { FRAMES } from '../src/data/frames.ts';
import { CLASSES, WORDS_BY_CLASS } from '../src/data/classes.ts';
import { EXAMS } from '../src/data/exams.ts';
import { EXAM_PASS, buildExam, gradeExam } from '../src/lib/exam.ts';
import { IDIOMS } from '../src/data/idioms.ts';
import { TOPICS } from '../src/data/grammar.ts';
import { COURSE, LESSONS, PHRASES } from '../src/data/course.ts';
import { chatMessages, readReply, readReport, reportPrompt, SCENES } from '../src/lib/tutor.ts';
import { VERBS } from '../src/data/verbs.ts';
import { tenses } from '../src/data/engine.ts';
import { LEVELS } from '../src/lib/levels.ts';
import { buildClasses, buildIdioms, buildPlacement, buildPractice, placementLevel } from '../src/lib/quiz.ts';
import { EMPTY, exportCopy, importCopy, restore } from '../src/lib/storage.ts';
import { buildDrill, buildLesson, contract, isOrderRight } from '../src/lib/exercises.ts';
import { PASS, score } from '../src/lib/score.ts';
import { dayKey, dueIds, nextCard, streak, isLearned } from '../src/lib/srs.ts';
import { info } from '../src/data/info.ts';
import { meaning } from '../src/lib/meaning.ts';
import { spanishOf } from '../src/lib/spanish.ts';

test('cada frase dicha tal cual obtiene la nota máxima', () => {
  for (const p of PHRASES) {
    const s = score(p.nl, [p.nl.toLowerCase()]);
    assert.equal(s.value, 1, p.nl);
    assert.ok(s.words.every((w) => w.state === 'bien'), p.nl);
  }
});

test('cada ejemplo de gramática tiene español y traducción', () => {
  for (const t of TOPICS) for (const e of t.examples) assert.ok(e.es && e.nl, `${t.id}: ${e.es}`);
});

test('otra frase de la misma lección nunca aprueba', () => {
  for (const l of LESSONS)
    for (const a of l.phrases)
      for (const b of l.phrases)
        if (a !== b) assert.ok(score(a.nl, [b.nl]).value < PASS, `${a.nl} / ${b.nl}`);
});

test('el repaso espacia los aciertos y reinicia los fallos', () => {
  const now = 1_000;
  const a = nextCard(undefined, true, now);
  const b = nextCard(a, true, a.due);
  assert.ok(b.due > a.due && a.due > now && b.box === 2);
  assert.deepEqual(nextCard(a, true, now), a, 'repetir el mismo día no sube de caja');
  const night = new Date(2026, 9, 24, 23, 50).getTime();
  assert.equal(nextCard(undefined, true, night).due, new Date(2026, 9, 25, 4).getTime());
  assert.deepEqual(dueIds({ n: nextCard(undefined, true, new Date(2026, 4, 1, 20).getTime()) }, new Date(2026, 4, 2, 9).getTime()), ['n']);
  assert.deepEqual(nextCard(b, false, now), { box: 0, due: now });
  assert.deepEqual(dueIds({ a, x: { box: 0, due: now } }, now), ['x']);
});

test('la racha cuenta días seguidos, también en cambio de mes', () => {
  const today = new Date(2026, 2, 1, 23, 30);
  assert.equal(dayKey(today), '2026-03-01');
  assert.equal(streak(['2026-02-27', '2026-02-28', '2026-03-01'], today), 3);
  assert.equal(streak(['2026-02-28'], today), 1);
  assert.equal(streak(['2026-02-27'], today), 0);
});

test('el curso está bien formado', () => {
  assert.ok(COURSE.length >= 15);
  for (const l of LEVELS) assert.ok(COURSE.filter((u) => u.level === l).flatMap((u) => u.lessons).length >= 9, l);
  assert.ok(COURSE.every((u) => u.lessons.length === 3));
  assert.equal(new Set(PHRASES.map((p) => p.id)).size, PHRASES.length);
  for (const l of LESSONS) {
    assert.equal(new Set(l.phrases.map((p) => p.es)).size, l.phrases.length, l.id);
    assert.ok(l.dialogue.lines.some((x) => x.who === 'tu'), l.id);
    for (let run = 0; run < 30; run++) {
      const ex = buildLesson(l);
      assert.equal(ex.at(-1)?.kind, 'dialogo');
      for (const e of ex) {
        if (e.kind === 'escuchar') {
          assert.ok(e.options.includes(e.phrase.es));
          assert.equal(new Set(e.options).size, 3);
        }
        if (e.kind === 'ordenar') assert.equal(isOrderRight(e.phrase, e.tiles), false, e.phrase.nl);
      }
    }
  }
});

test('los verbos están clasificados y sin repetir', () => {
  assert.equal(new Set(VERBS.map((v) => v.id)).size, VERBS.length);
  for (const l of LEVELS) assert.ok(VERBS.filter((v) => v.level === l).length >= 25, l);
});

test('las preguntas siempre tienen una sola respuesta correcta', () => {
  for (const level of LEVELS)
    for (let i = 0; i < 200; i++) {
      const list = buildPractice(level);
      assert.equal(list.length, 12);
      for (const q of list) {
        assert.equal(q.options.filter((o) => o === q.answer).length, 1, q.ask);
        assert.equal(new Set(q.options).size, q.options.length, JSON.stringify(q));
        assert.ok(q.options.length >= 2);
      }
    }
});

test('la prueba de nivel coloca donde empiezan los fallos', () => {
  const p = buildPlacement();
  assert.equal(p.length, 20);
  const upTo = (n: number) => placementLevel(p.map((q, i) => ({ level: q.level, ok: i < n })));
  assert.deepEqual([upTo(0), upTo(4), upTo(8), upTo(12), upTo(16), upTo(20)], ['A0', 'A1', 'A2', 'B1', 'B2', 'B2']);
});

test('los datos guardados dañados o manipulados no rompen la app', () => {
  for (const raw of [null, '', '{', '[]', 'null', '42', '{"cards":[],"days":{},"done":"x","rate":"9"}']) assert.deepEqual(restore(raw), EMPTY);
  const r = restore('{"done":{"u1l1":0.5,"__proto__":1,"x":1,"u1l2":9},"cards":{"u1l1-0":{"box":99,"due":1},"u1l1-1":{"box":1,"due":5}},"days":["2026-01-01",3],"level":"Z9"}');
  assert.deepEqual(r.done, { u1l1: 0.5 });
  assert.deepEqual(Object.keys(r.cards), ['u1l1-1']);
  assert.deepEqual(r.days, ['2026-01-01']);
  assert.equal(r.level, 'A0');
});

test('la app no contiene llamadas de red', () => {
  const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
  for (const f of walk('src')) {
    const text = readFileSync(f, 'utf8');
    assert.doesNotMatch(text, /\bfetch\(|XMLHttpRequest|WebSocket/, f);
    // Las únicas direcciones son los exámenes oficiales: se abren en el navegador, no desde la app.
    if (!/packs\/\w\w\/exams\.ts$/.test(f)) assert.doesNotMatch(text, /https?:\/\//, f);
  }
});

test('los bloques generan frases completas en cada nivel', () => {
  for (const l of LEVELS) {
    const frames = FRAMES.filter((f) => f.level === l);
    assert.equal(frames.length, 4, l);
    const ex = buildDrill(frames);
    assert.equal(ex.length, 12);
    for (const e of ex) {
      assert.ok(e.kind === 'repetir' || e.kind === 'recordar');
      assert.ok(!/[{}]|undefined/.test(e.phrase.nl + e.phrase.es));
    }
  }
  for (const f of FRAMES) {
    assert.equal(f.slots.length, 6, f.id);
    assert.ok(f.slots.every((s) => s.length === 2 && s[0] && s[1]), f.id);
  }
});

test('las fichas no se repiten y cada nivel tiene varias', () => {
  assert.equal(new Set(TOPICS.map((t) => t.id)).size, TOPICS.length);
  for (const l of LEVELS) assert.ok(TOPICS.filter((t) => t.level === l).length >= 6, l);
});

test('la conversación alterna turnos y no se fía de lo que responde la IA', () => {
  const reply = { nl: 'Hallo!', es: '¡Hola!', hintNl: 'Hoi', hintEs: 'Hola' };
  for (const level of LEVELS) {
    const m = chatMessages(SCENES[0], level, [{ who: 'ia', reply }, { who: 'tu', text: 'een koffie' }]);
    assert.deepEqual(m.map((x) => x.role), ['user', 'assistant', 'user']);
    assert.deepEqual(readReply(JSON.parse(m[1].content)), reply);
  }
  assert.ok(reportPrompt(SCENES[0], 'A1', [{ who: 'tu', text: 'x"}]' }]).includes('x\\"}]'));
  for (const bad of [null, 'Hallo', [], {}, { nl: 3 }, { nl: '  ' }]) assert.equal(readReply(bad), null);
  assert.equal(readReport({ errors: [] }), null);
  const e = { said: 'a', better: 'b', why: 'c' };
  assert.equal(readReport({ good: 'Bien', errors: [e, e, e, e] })!.errors.length, 3);
  assert.deepEqual(readReport({ good: 'Bien', errors: [null, { said: 'a', better: 'a' }, 'x'] })!.errors, []);
});

test('el vocabulario lleva artículo y no se repite', () => {
  const lessons = LESSONS.filter((l) => l.words);
  assert.ok(lessons.length >= 15);
  const all = lessons.flatMap((l) => l.phrases.map((p) => p.nl));
  assert.equal(new Set(all).size, all.length);
  for (const l of lessons) {
    assert.equal(l.phrases.length, 12, l.id);
    // Escribir solo el artículo, o la palabra sin él, no basta.
    for (const p of l.phrases) if (/^(de|het|der|die|das|o|a|os|as) /.test(p.nl)) assert.ok(score(p.nl, [p.nl.split(' ')[0]]).value < PASS, p.nl);
  }
});

test('los modismos tienen una única respuesta en la práctica', () => {
  assert.equal(new Set(IDIOMS.map((x) => x.id)).size, IDIOMS.length);
  assert.equal(new Set(IDIOMS.map((x) => x.es)).size, IDIOMS.length);
  for (const level of LEVELS)
    for (let n = 0; n < 50; n++) for (const q of buildIdioms(level)) {
      assert.equal(new Set(q.options).size, 3);
      assert.ok(q.options.includes(q.answer));
    }
});

test('la copia de seguridad va y vuelve, y rechaza lo ajeno', () => {
  const p = { ...EMPTY, done: { u1l1: 1, u21l1: 0.5 }, cards: { 'u21l1-3': { box: 2, due: 9 } }, days: ['2026-12-28'], spoken: 4, level: 'A1' as const };
  assert.deepEqual(importCopy(`texto de otra app ${exportCopy(p)}\n`), p);
  for (const bad of ['', 'hola', '{}', info.mark, `${info.mark}{}`, `${info.mark}{"done":{"__proto__":1}}`, `${info.mark}${'x'.repeat(600_000)}`]) assert.equal(importCopy(bad), null);
});

test('la app solo pide micrófono y no se copia sola a la nube', () => {
  const { expo } = JSON.parse(readFileSync('app.json', 'utf8'));
  assert.equal(expo.android.allowBackup, false);
  assert.deepEqual([...(expo.android.permissions ?? [])].filter((p: string) => !/RECORD_AUDIO|VIBRATE/.test(p)), []);
});

test('los simulacros están completos y se corrigen por partes', () => {
  assert.deepEqual(EXAMS.map((e) => e.level), [...LEVELS]);
  for (const e of EXAMS) {
    const items = buildExam(e);
    assert.equal(items.length, 20, e.level);
    for (const x of items) if ('q' in x) {
      assert.equal(new Set(x.options).size, 3, x.q.ask);
      assert.ok(x.options.includes(x.q.options[0]) && x.q.why);
    }
    for (const x of e.official) assert.match(x.url, /^https:\/\/(www\.goethe\.de|caple\.letras\.ulisboa\.pt|oefenexamensduo\.optimumassessment\.com|www\.inburgeren\.nl|www\.naarnederland\.nl|www\.staatsexamensnt2\.nl|www\.cambridgeenglish\.org|ielts\.org|takeielts\.britishcouncil\.org|oefenexamensnt2\.nl|certyfikatpolski\.pl|testingcenter\.spbu\.ru)(\/|$)/);
    assert.equal(gradeExam(items, items.map(() => 1)).weakest, 1);
    // Fallar todo lo de escribir suspende, aunque lo demás esté perfecto.
    assert.ok(gradeExam(items, items.map((x) => (x.part === 'escribir' ? 0 : 1))).weakest < EXAM_PASS);
  }
});

test('los exámenes se guardan, se copian y se validan', () => {
  const p = { ...EMPTY, days: ['2026-12-28'], exams: { A1: 0.8 } };
  assert.deepEqual(importCopy(exportCopy(p)), p);
  assert.deepEqual(restore('{"exams":{"A1":3,"X":1,"A2":0.5}}').exams, { A2: 0.5 });
  assert.equal(isLearned({ box: 0, due: 0 }), false);
  assert.equal(isLearned({ box: 1, due: 0 }), true);
  assert.equal(isLearned(undefined), false);
});

test('las nueve clases de palabras están completas y su práctica no es ambigua', () => {
  assert.equal(CLASSES.length, 9);
  for (const [k, list] of Object.entries(WORDS_BY_CLASS)) {
    assert.equal(new Set(list.map((w) => w.nl)).size, list.length, k);
    for (const l of LEVELS) assert.ok(list.filter((w) => w.level === l).length >= 3, `${k} ${l}`);
    for (const w of list) assert.ok(LEVELS.includes(w.level) && w.nl && w.es && (!w.example || (w.example.nl && w.example.es)), w.nl);
  }
  for (const l of LEVELS) for (const k of [undefined, ...CLASSES.filter((x) => x !== 'verbo')]) for (let n = 0; n < 30; n++) {
    const list = buildClasses(l, k);
    assert.ok(list.length >= 3 && list.length <= 12);
    for (const q of list) {
      assert.equal(new Set(q.options).size, 3, q.ask);
      assert.ok(q.options.includes(q.answer), q.ask);
    }
  }
});

test('las opciones falsas varían de una pregunta a otra', () => {
  for (const k of ['determinante', 'pronombre', 'preposición'] as const) {
    const wrong = buildClasses('A1', k).flatMap((q) => q.options.filter((o) => o !== q.answer));
    assert.ok(new Set(wrong).size >= 6, k);
  }
});

test('la práctica de A0 y A1 siempre dice en español lo que hay que decir', () => {
  for (let n = 0; n < 200; n++) for (const q of [...buildPractice('A0'), ...buildPractice('A1')])
    if (q.ask.includes('… (')) assert.ok(q.es && !/undefined|NaN/.test(q.es), JSON.stringify(q));
});

test('ninguna forma verbal queda a medias', () => {
  for (const v of VERBS) for (const t of tenses(v)) {
    assert.ok(t.spanish && !/undefined/.test(t.spanish), `${v.inf} ${t.id}`);
    for (const r of t.rows) assert.ok(/\p{L}/u.test(r.form) && !/undefined| {2}|^ | $/.test(r.form), `${v.inf} ${t.id} ${r.form}`);
  }
});

test('los enlaces externos son HTTPS', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  for (const f of readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((x) => /\.tsx?$/.test(x))) assert.doesNotMatch(readFileSync(`src/${f}`, 'utf8'), /['"`](http:|javascript:|intent:)/, f);
});

/** Azar repetible. */
function dice(seed: number) {
  return () => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return seed / 2 ** 32; };
}
const SPOKEN = [...new Set([...PHRASES.map((p) => p.nl), ...LESSONS.flatMap((l) => l.dialogue.lines.map((x) => x.nl))])];

test('si falta una palabra, se marca; si la pega o la separa el reconocedor, no', () => {
  const rng = dice(5);
  for (const t of SPOKEN) {
    assert.ok(score(t, [t]).words.every((w) => w.state === 'bien'), t);
    const w = t.split(' ');
    if (w.length < 2) continue;
    const i = Math.floor(rng() * w.length);
    if (/\p{L}/u.test(w[i])) assert.ok(score(t, [w.filter((_, k) => k !== i).join(' ')]).words.some((x) => x.state !== 'bien'), `${t}: sin ${w[i]}`);
    // «OK» y «22» se escriben de dos maneras: pegadas a otra palabra no se reconocen.
    if (/\d|OK/.test(t)) continue;
    const k = Math.floor(rng() * (w.length - 1));
    const bare = w.map((x) => x.replace(/[.,!?…]/g, ''));
    const glued = [...bare.slice(0, k), bare[k] + bare[k + 1], ...bare.slice(k + 2)].join(' ');
    const long = bare.findIndex((x) => x.length > 5);
    const split = bare.map((x, j) => (j === long ? `${x.slice(0, 3)} ${x.slice(3)}` : x)).join(' ');
    for (const h of [glued, split]) { const s = score(t, [h]); assert.ok(s.value >= 0.9 && s.words.every((x) => x.state === 'bien'), `${t} / ${h}`); }
  }
});

test('decir lo contrario no aprueba', () => {
  const no = { nl: 'niet', de: 'nicht', pt: 'não', en: 'not', pl: 'nie', ru: 'не' }[info.base]!;
  const NO = { nl: /^(niet|geen)$/i, de: /^(nicht|kein\w*)$/i, pt: /^não$/i, en: /^(not|\w+n't)$/i, pl: /^nie$/i, ru: /^(не|нет)$/i }[info.base]!;
  let n = 0;
  for (const t of SPOKEN) {
    const w = t.split(' ');
    const i = w.findIndex((x) => NO.test(x.replace(/[.,!?]/g, '')));
    if (i >= 0 && w.length > 1) { n++; assert.ok(score(t, [w.filter((_, k) => k !== i).join(' ')]).value < PASS, t); }
    else if (w.length > 1) assert.ok(score(t, [[w[0], no, ...w.slice(1)].join(' ')]).value < PASS, t);
  }
  assert.ok(n >= 20);
  if (info.base === 'nl') assert.ok(score('Ik heb geen auto', ['ik heb een auto']).value < PASS);
  if (info.base === 'en') {
    assert.ok(score("I can't swim", ['I can swim']).value < PASS);
    for (const h of ['I do not understand', "I don't understand"]) assert.equal(score("I don't understand", [h]).value, 1, h);
  }
});

test('miles de preguntas al azar: una sola respuesta, sin opciones iguales ni huecos', () => {
  const rng = dice(11);
  const same = (x: string) => x.replace(/[.,!?¿¡«»]/g, '').trim();
  for (const level of LEVELS) for (let n = 0; n < 60; n++)
    for (const q of [...buildPractice(level, rng), ...buildIdioms(level, rng), ...buildClasses(level, undefined, rng)]) {
      assert.equal(q.options.filter((o) => o === q.answer).length, 1, q.ask);
      assert.equal(new Set(q.options.map(same)).size, q.options.length, JSON.stringify(q));
      assert.ok(q.why && !/undefined|NaN|\{x\}|«»/.test(JSON.stringify(q)), JSON.stringify(q));
    }
  for (const l of LESSONS) for (const e of buildLesson(l, rng)) if (e.kind === 'ordenar') assert.ok(e.tiles.every((t) => /[\p{L}\d]/u.test(t)), e.phrase.nl);
});

test('el español de los verbos está bien escrito', () => {
  for (const v of VERBS) {
    const { pret, pres } = v.spanish;
    assert.doesNotMatch(`${pret} ${pres}`, /[zg]é( |$)/, `${v.es}: ${pret}`);
  }
  const all = (es: string) => [0, 1, 2].flatMap((p) => [meaning({ inf: '', es, spanish: spanishOf(es) }, false, p as 0), meaning({ inf: '', es, spanish: spanishOf(es) }, true, p as 0)].flat()).map((x) => x.replace(/[«»]|yo |él |nosotros /g, '')).join(' ');
  const WANT: Record<string, string> = {
    pegar: 'pego pegaba pegué pega pegaba pegó pegamos pegábamos pegamos',
    calzarse: 'me calzo me calzaba me calcé se calza se calzaba se calzó nos calzamos nos calzábamos nos calzamos',
    averiguar: 'averiguo averiguaba averigüé averigua averiguaba averiguó averiguamos averiguábamos averiguamos',
    restringir: 'restrinjo restringía restringí restringe restringía restringió restringimos restringíamos restringimos',
    vencer: 'venzo vencía vencí vence vencía venció vencemos vencíamos vencimos',
    prever: 'preveo preveía preví prevé preveía previó prevemos preveíamos previmos',
    promover: 'promuevo promovía promoví promueve promovía promovió promovemos promovíamos promovimos',
    satisfacer: 'satisfago satisfacía satisfice satisface satisfacía satisfizo satisfacemos satisfacíamos satisficimos',
    'reír': 'río reía reí ríe reía rio reímos reíamos reímos',
    guiar: 'guío guiaba guie guía guiaba guio guiamos guiábamos guiamos',
    'tener cuidado': 'tengo cuidado tenía cuidado tuve cuidado tiene cuidado tenía cuidado tuvo cuidado tenemos cuidado teníamos cuidado tuvimos cuidado',
    'estar sentado': 'estoy sentado estaba sentado estuve sentado está sentado estaba sentado estuvo sentado estamos sentados estábamos sentados estuvimos sentados',
  };
  for (const [es, want] of Object.entries(WANT)) assert.equal(all(es), want, es);
});

test('los bloques contraen «al» y «del», pero no tocan «él» ni los nombres propios', () => {
  const rng = dice(3);
  for (const f of FRAMES) for (let n = 0; n < 6; n++) for (const e of buildDrill([f], rng)) if ('phrase' in e) assert.doesNotMatch(e.phrase.es, /(^|\s)(a|de) el(\s|$)/i, f.id);
  assert.equal(contract('Estoy acostumbrado a el frío, a pesar de el tráfico'), 'Estoy acostumbrado al frío, a pesar del tráfico');
  assert.equal(contract('A el final'), 'Al final');
  for (const same of ['Se lo doy a él', 'Es de él', 'Vengo de El Cairo', 'Hola, el pan', 'la casa de ella', 'para el tren', 'de elegir']) assert.equal(contract(same), same);
});
