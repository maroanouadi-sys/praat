import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { ART } from '../kids/data/art.ts';
import { CLASSES, ORDER } from '../kids/data/classes.ts';
import { WORLDS } from '../kids/data/worlds.ts';
import { chunks, text } from '../kids/lib/parse.ts';
import { bossQuiz, clash, couldBe, freeQuiz, others, ownWords, planOf, STAGES, stageQuiz, starsFor, strangers, type Question } from '../kids/lib/quiz.ts';
import { EMPTY, finish, isOpen, nextStop, PATH, played, restore } from '../kids/lib/storage.ts';

test('nueve mundos con cinco etapas completas', () => {
  assert.deepEqual(WORLDS.map((w) => w.c), ORDER);
  for (const w of WORLDS) assert.equal(w.stages.length, 5, w.c);
  for (const s of STAGES) {
    assert.equal(s.words.length, 8, s.id);
    assert.equal(s.lines.length, 4, s.id);
    assert.equal(s.tips.length, 2, s.id);
    assert.equal(s.asks.length, 2, s.id);
    for (const k of ['en', 'es', 'pic'] as const) assert.equal(new Set(s.words.map((w) => w[k])).size, 8, `${s.id} repite ${k}`);
    for (const w of s.words) assert.ok(w.en && w.es && w.pic && CLASSES[w.c], `${s.id} ${w.en}`);
    assert.ok(s.lines.some((l) => l.en.some((k) => k.c === s.c)), `${s.id} sin ${s.c} en sus frases`);
    for (const l of [...s.lines, ...s.tips]) assert.ok(l.en.length && l.es.length, s.id);
    for (const l of s.lines) {
      assert.match(text(l.en), /^[A-Z].*[.!?]$/, text(l.en));
      assert.match(text(l.es), /^[¡¿]?[A-ZÁÉÍÓÚ].*[.!?]$/, text(l.es));
      assert.ok(!/[¡¿]/.test(text(l.en)));
    }
    assert.ok(planOf(s).includes('quiz'));
  }
});

const valid = (q: Question) => {
  if (q.kind === 'tap') return assert.ok(q.line.some((k) => k.c === q.c));
  assert.equal(q.options.length, 3, q.ask);
  assert.equal(new Set(q.options).size, 3, q.ask + q.options);
  assert.ok(q.options.includes(q.answer), q.ask);
};
test('los quizes siempre tienen una respuesta buena', () => {
  for (let n = 0; n < 40; n++) {
    for (const s of STAGES) { const q = stageQuiz(s); assert.equal(q.length, 5); q.forEach(valid); }
    for (const c of ORDER) { const q = bossQuiz(c); assert.equal(q.length, 10); q.forEach(valid); }
    const q = freeQuiz(STAGES.slice(0, 1 + n)); q.forEach(valid);
  }
});
test('los juegos no mezclan dibujos ni tipos', () => {
  for (const s of STAGES) for (const w of s.words) assert.ok(others(w, s.words, 5).length >= 5, w.en);
  for (const c of ORDER) {
    assert.equal(strangers(c, 8).length, 8);
    for (const w of strangers(c, 20)) assert.notEqual(w.c, c);
    for (const s of STAGES.filter((x) => x.c === c)) assert.ok(ownWords(s.words, c).length >= 6, s.id);
    assert.ok(ART[c].includes('<path'));
  }
});
const ALL = STAGES.flatMap((s) => s.words);
const word = (en: string, c?: string) => ALL.find((w) => w.en === en && (!c || w.c === c))!;
test('ninguna pregunta tiene dos respuestas buenas', () => {
  // Estas parejas se colaban juntas: las dos valían.
  for (const [a, b] of [['a', 'an'], ['from', 'of'], ['also', 'too'], ['very', 'really'], ['bored', 'boring'], ['morning', 'tomorrow'], ['boat', 'ship'], ['their', 'there'], ['what', 'which']]) assert.ok(clash(word(a), word(b)), `${a} ${b}`);
  for (const [a, b] of [['his', 'her'], ['in', 'on'], ['this', 'that'], ['dog', 'cat']]) assert.ok(!clash(word(a), word(b)), `${a} ${b}`);
  const byEn = (en: string, es?: string) => ALL.filter((w) => w.en === en && (!es || w.es === es));
  const byEs = (es: string) => ALL.filter((w) => w.es === es);
  const check = (q: Question) => {
    if (q.kind === 'tap') return;
    const m = q.ask.match(/^¿Cómo se dice «(.+)»\?$/), s = q.ask.match(/^¿Qué significa «(.+)»\?$/), t = q.ask.match(/^«(.+?)» \((.+)\) es un tipo de palabra/);
    const bad = q.options.filter((o) => o !== q.answer);
    if (m && q.pic) for (const w of byEs(m[1]).filter((x) => x.en === q.answer)) for (const o of bad) assert.ok(!byEn(o).every((x) => clash(w, x)), `${q.ask} ${q.answer} / ${o}`);
    if (s && q.say) for (const o of bad) assert.ok(!byEs(o).some((x) => x.en === s[1]), `${q.ask} ${o}`);
    if (t) for (const o of bad) assert.ok(!couldBe(byEn(t[1], t[2])[0], ORDER.find((c) => CLASSES[c].name === o)!), `${q.ask} ${o}`);
  };
  for (let n = 0; n < 300; n++) {
    for (const s of STAGES) stageQuiz(s).forEach(check);
    for (const c of ORDER) bossQuiz(c).forEach(check);
    freeQuiz(STAGES).forEach(check);
  }
});
test('cazar y clasificar no usan palabras que valgan para los dos lados', () => {
  assert.ok(couldBe(word('fast'), 'r') && couldBe(word('this'), 'p') && couldBe(word('together'), 'a') && !couldBe(word('dog'), 'v'));
  for (const c of ORDER) {
    for (const w of strangers(c, 99)) assert.ok(!couldBe(w, c), `${w.en} ${c}`);
    for (const rival of (['n', 'v', 'a'] as const).filter((k) => k !== c)) {
      assert.ok(strangers(c, 4, Math.random, rival).length === 4);
      for (const s of STAGES.filter((x) => x.c === c)) {
        const mine = ownWords(s.words, c, rival);
        assert.ok(mine.length >= 5, `${s.id} ${rival}`);
        for (const w of mine) assert.ok(!couldBe(w, rival), `${w.en} ${rival}`);
      }
    }
  }
});
test('el quiz sorpresa trae siempre ocho preguntas', () => {
  for (const s of STAGES) assert.equal(freeQuiz([s]).length, s.id === 'x5' ? 7 : 8, s.id);
  assert.equal(freeQuiz(STAGES).length, 8);
});
test('cada palabra lleva la clase de lo que hace en la frase', () => {
  for (const s of STAGES) {
    for (const l of [...s.lines, ...s.tips]) {
      // «This is my house»: sin sustantivo detrás no es determinante.
      l.en.forEach((k, i) => { if (/^(this|that|these|those)$/i.test(k.t) && l.en[i + 1]?.c === 'v') assert.equal(k.c, 'p', text(l.en)); });
      assert.equal(chunks(l.es).map((x) => x.before + x.k.t + x.after).join(' ').replace(/ /g, ''), text(l.es).replace(/ /g, ''));
    }
    // Hay juegos que solo enseñan lo que va antes de la coma: no puede quedar «¡toc».
    for (const w of s.words) { const a = w.es.split(',')[0]; assert.equal((a.match(/¡/g) ?? []).length, (a.match(/!/g) ?? []).length, w.es); }
  }
});
test('se avanza paso a paso y se guarda lo mejor', () => {
  assert.equal(PATH.length, 54);
  assert.equal(nextStop(EMPTY), 'n1');
  assert.ok(isOpen(EMPTY, 'n1') && !isOpen(EMPTY, 'n2') && isOpen({ ...EMPTY, all: true }, 'x5'));
  const day = new Date(2026, 0, 5);
  let s = finish(EMPTY, 'n1', 3, day);
  assert.ok(isOpen(s, 'n2'));
  s = finish(s, 'n1', 1, day);
  assert.equal(s.stars.n1, 3);
  assert.equal(s.today, 1);
  assert.equal(finish(s, 'n2', 2, new Date(2026, 0, 6)).today, 1);
  assert.equal(played(EMPTY)[0].id, 'n1');
  assert.deepEqual([0, 2, 3, 6, 7].map(starsFor), [3, 3, 2, 2, 1]);
});
test('lo guardado dañado no rompe la app', () => {
  assert.deepEqual(restore('{{'), EMPTY);
  assert.deepEqual(restore('null'), EMPTY);
  assert.deepEqual(restore('{"stars":{"n1":3,"zz":2,"n2":9},"today":-1}').stars, { n1: 3 });
  assert.deepEqual(restore(JSON.stringify(finish(EMPTY, 'n1', 2))).stars, { n1: 2 });
});
test('la app infantil no usa micrófono, IA ni enlaces', () => {
  for (const f of readdirSync('kids', { recursive: true, encoding: 'utf8' }).filter((x) => /\.tsx?$/.test(x))) {
    assert.doesNotMatch(readFileSync(`kids/${f}`, 'utf8'), /speech-recognition|use\('sample'\)|https?:|Linking|fetch\(/, f);
  }
});
