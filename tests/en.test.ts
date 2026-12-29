import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { ART } from '../kids/data/art.ts';
import { CLASSES, ORDER } from '../kids/data/classes.ts';
import { WORLDS } from '../kids/data/worlds.ts';
import { text } from '../kids/lib/parse.ts';
import { bossQuiz, freeQuiz, others, ownWords, planOf, STAGES, stageQuiz, starsFor, strangers, type Question } from '../kids/lib/quiz.ts';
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
  for (const s of STAGES) for (const w of s.words) assert.equal(others(w, s.words, 3).length, 3, w.en);
  for (const c of ORDER) {
    assert.equal(strangers(c, 8).length, 8);
    for (const w of strangers(c, 20)) assert.notEqual(w.c, c);
    for (const s of STAGES.filter((x) => x.c === c)) assert.ok(ownWords(s.words, c).length >= 6, s.id);
    assert.ok(ART[c].includes('<path'));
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
