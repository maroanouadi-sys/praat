import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

import { FRAMES } from '../src/data/frames.ts';
import { CLASSES, WORDS_BY_CLASS } from '../src/data/classes.ts';
import { EXAMS } from '../src/data/exams.ts';
import { EXAM_PASS, buildExam, gradeExam } from '../src/lib/exam.ts';
import { meaning } from '../src/lib/meaning.ts';
import { IDIOMS } from '../src/data/idioms.ts';
import { TOPICS } from '../src/data/grammar.ts';
import { COURSE, LESSONS, PHRASES } from '../src/data/course.ts';
import { chatMessages, readReply, readReport, reportPrompt, SCENES } from '../src/lib/tutor.ts';
import { VERBS } from '../src/data/verbs.ts';
import { tenses } from '../src/lib/conjugate.ts';
import { LEVELS } from '../src/lib/levels.ts';
import { buildClasses, buildIdioms, buildPlacement, buildPractice, placementLevel } from '../src/lib/quiz.ts';
import { findVerbs } from '../src/lib/search.ts';
import { EMPTY, exportCopy, importCopy, restore } from '../src/lib/storage.ts';
import { buildDrill, buildLesson, isOrderRight } from '../src/lib/exercises.ts';
import { ALMOST, PASS, normalize, score } from '../src/lib/score.ts';
import { dayKey, dueIds, nextCard, streak, isLearned } from '../src/lib/srs.ts';

test('cada frase dicha tal cual obtiene la nota máxima', () => {
  for (const p of PHRASES) {
    const s = score(p.nl, [p.nl.toLowerCase()]);
    assert.equal(s.value, 1, p.nl);
    assert.ok(s.words.every((w) => w.state === 'bien'), p.nl);
  }
});

test('otra frase de la misma lección nunca aprueba', () => {
  for (const l of LESSONS)
    for (const a of l.phrases)
      for (const b of l.phrases)
        if (a !== b) assert.ok(score(a.nl, [b.nl]).value < PASS, `${a.nl} / ${b.nl}`);
});

test('acepta cifras y horas del reconocedor', () => {
  assert.equal(score('Ik heb een afspraak om tien uur', ['Ik heb een afspraak om 10 uur']).value, 1);
  assert.equal(score('Ik begin om negen uur', ['ik begin om 9:00 uur']).value, 1);
  assert.equal(score('Het is half acht', ['Het is 7:30.']).value, 1);
  assert.deepEqual(normalize('Één, alstublieft!'), ['een', 'alstublieft']);
});

test('marca la palabra que falta y el silencio puntúa cero', () => {
  const s = score('Ik woon in Utrecht', ['ik woon utrecht']);
  assert.deepEqual(s.words.map((w) => w.state), ['bien', 'bien', 'falta', 'bien']);
  assert.ok(s.value > ALMOST);
  assert.equal(score('Hallo!', []).value, 0);
  assert.equal(score('Hallo!', ['']).value, 0);
});

test('acepta palabras compuestas que el reconocedor separa', () => {
  assert.equal(score('Goedemorgen', ['goede morgen']).value, 1);
  assert.ok(score('Goedemorgen', ['goede morgan']).value >= PASS);
  assert.equal(score('Kan ik u terugbellen?', ['kan ik u terug bellen']).value, 1);
});

test('usa la mejor hipótesis', () => {
  assert.equal(score('Mijn huis is klein', ['main haus', 'mijn huis is klein']).value, 1);
});

test('el repaso espacia los aciertos y reinicia los fallos', () => {
  const now = 1_000;
  const a = nextCard(undefined, true, now);
  const b = nextCard(a, true, now);
  assert.ok(b.due > a.due && a.due > now);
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
  assert.equal(COURSE.length, 28);
  for (const l of LEVELS) assert.ok(COURSE.filter((u) => u.level === l).flatMap((u) => u.lessons).length >= 15, l);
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

test('conjuga los regulares según ’t kofschip', () => {
  const want: Record<string, [string, string]> = {
    werken: ['werkte', 'gewerkt'], wonen: ['woonde', 'gewoond'], reizen: ['reisde', 'gereisd'], leven: ['leefde', 'geleefd'],
    bellen: ['belde', 'gebeld'], opbellen: ['belde', 'opgebeld'], betalen: ['betaalde', 'betaald'], praten: ['praatte', 'gepraat'],
    gebruiken: ['gebruikte', 'gebruikt'], verhuizen: ['verhuisde', 'verhuisd'], ontmoeten: ['ontmoette', 'ontmoet'], uitleggen: ['legde', 'uitgelegd'],
    beslissen: ['besliste', 'beslist'], regelen: ['regelde', 'geregeld'],
  };
  for (const [inf, [past, part]] of Object.entries(want)) {
    const v = VERBS.find((x) => x.inf === inf)!;
    assert.deepEqual([v.pastSg, v.part], [past, part], inf);
  }
});

test('monta los tiempos en neerlandés y en español', () => {
  const get = (inf: string) => tenses(VERBS.find((x) => x.inf === inf)!);
  assert.equal(get('opstaan')[0].rows[0].form, 'sta op');
  assert.equal(get('opstaan')[2].rows[2].form, 'is opgestaan');
  assert.equal(get('opstaan')[2].spanish, 'me he levantado · me levanté');
  assert.equal(get('gaan')[3].rows[3].form, 'waren gegaan');
  assert.equal(get('hebben')[5].spanish, 'tendría');
  assert.equal(get('moeten')[4].spanish, 'tendré que');
  assert.equal(get('missen')[5].spanish, 'echaría de menos');
});

test('conjuga reflexivos, impersonales y diéresis', () => {
  const verb = (inf: string) => VERBS.find((x) => x.inf === inf)!;
  assert.equal(tenses(verb('herinneren'))[0].rows[2].form, 'herinnert zich');
  assert.equal(tenses(verb('aankleden'))[0].rows[0].form, 'kleed me aan');
  assert.equal(tenses(verb('aankleden'))[2].rows[3].form, 'hebben ons aangekleed');
  assert.deepEqual(tenses(verb('regenen'))[0].rows, [{ who: 'het', form: 'regent' }]);
  assert.equal(tenses(verb('regenen'))[5].spanish, 'llovería');
  assert.equal(verb('eindigen').part, 'geëindigd');
  assert.equal(verb('ergeren').part, 'geërgerd');
  assert.equal(verb('investeren').part, 'geïnvesteerd');
  assert.equal(verb('ondertekenen').part, 'ondertekend');
  assert.equal(verb('douchen').ik, 'douche');
});

test('los verbos están clasificados y sin repetir', () => {
  assert.equal(new Set(VERBS.map((v) => v.id)).size, VERBS.length);
  for (const l of LEVELS) assert.ok(VERBS.filter((v) => v.level === l).length >= 25, l);
});

test('el buscador entiende formas conjugadas y tildes', () => {
  // También los compuestos: «ging weg», «ging mee».
  assert.deepEqual(findVerbs(VERBS, 'ging', 'todos').map((v) => v.inf), ['doorgaan', 'gaan', 'kapotgaan', 'meegaan', 'weggaan']);
  assert.deepEqual(findVerbs(VERBS, 'zich verg', 'todos').map((v) => v.inf), ['vergissen']);
  assert.ok(findVerbs(VERBS, 'REIR', 'todos').some((v) => v.inf === 'lachen'));
  assert.ok(findVerbs(VERBS, '', 'regular').every((v) => v.kind === 'regular'));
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
    if (!f.endsWith('data/exams.ts')) assert.doesNotMatch(text, /https?:\/\//, f);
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
  assert.equal(lessons.length, 24);
  const all = lessons.flatMap((l) => l.phrases.map((p) => p.nl));
  assert.equal(new Set(all).size, all.length);
  for (const l of lessons) {
    assert.equal(l.phrases.length, 12, l.id);
    // Escribir solo el artículo, o la palabra sin él, no basta.
    for (const p of l.phrases) if (/^(de|het) /.test(p.nl)) assert.ok(score(p.nl, [p.nl.split(' ')[0]]).value < PASS, p.nl);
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
  for (const bad of ['', 'hola', '{}', 'PRAAT1:', 'PRAAT1:{}', 'PRAAT1:{"done":{"__proto__":1}}', `PRAAT1:${'x'.repeat(600_000)}`]) assert.equal(importCopy(bad), null);
});

test('la app solo pide micrófono y no se copia sola a la nube', () => {
  const { expo } = JSON.parse(readFileSync('app.json', 'utf8'));
  assert.equal(expo.android.allowBackup, false);
  assert.deepEqual([...(expo.android.permissions ?? [])].filter((p: string) => !/RECORD_AUDIO|VIBRATE/.test(p)), []);
});

test('la práctica de verbos enseña la frase en español en A0 y A1', () => {
  const m = (id: string, past: boolean, p: 0 | 1 | 2) => meaning(VERBS.find((v) => v.id === id)!, past, p).join(' ');
  assert.equal(m('werken', true, 1), '«él trabajaba» «él trabajó»');
  assert.equal(m('betalen', true, 1), '«él pagaba» «él pagó»');
  assert.equal(m('zoeken', true, 0), '«yo buscaba» «yo busqué»');
  assert.equal(m('weten', false, 0), '«yo sé»');
  assert.equal(m('zitten', false, 2), '«nosotros estamos sentados»');
  assert.equal(m('gaan', true, 2), '«nosotros íbamos» «nosotros fuimos»');
  assert.equal(m('slapen', false, 1), '«él duerme»');
  assert.equal(m('slapen', true, 1), '«él dormía» «él durmió»');
  assert.equal(m('opstaan', false, 2), '«nosotros nos levantamos»');
  assert.equal(m('volgen', false, 1), '«él sigue»');
  assert.equal(m('ophalen', false, 1), '«él recoge»');
  assert.equal(m('lusten', true, 1), '«le gustaba» «le gustó»');
  assert.equal(m('kosten', false, 1), '«cuesta»');
  for (let n = 0; n < 200; n++) for (const q of [...buildPractice('A0'), ...buildPractice('A1')])
    if (q.ask.includes('…') || q.ask.includes('Hebben o zijn')) assert.ok(q.ask.includes('…') && !q.ask.includes('(') || q.es, q.ask);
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
    for (const x of e.official) assert.match(x.url, /^https:\/\/(oefenexamensduo\.optimumassessment\.com|www\.inburgeren\.nl|www\.naarnederland\.nl|www\.staatsexamensnt2\.nl|oefenexamensnt2\.nl)(\/|$)/);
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
