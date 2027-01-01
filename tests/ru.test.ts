import assert from 'node:assert/strict';
import test from 'node:test';

import { WORDS_BY_CLASS } from '../src/data/classes.ts';
import { LESSONS, PHRASES } from '../src/data/course.ts';
import { FRAMES } from '../src/packs/ru/frames.ts';
import { TOPICS } from '../src/data/grammar.ts';
import { IDIOMS } from '../src/data/idioms.ts';
import { VERBS } from '../src/data/verbs.ts';
import { INTRO } from '../src/data/intro.ts';
import * as engine from '../src/packs/ru/engine.ts';
import { read } from '../src/packs/ru/read.ts';
import { findVerbs } from '../src/lib/search.ts';
import { score } from '../src/lib/score.ts';

type V = Parameters<typeof engine.tenses>[0];
const verb = (inf: string) => (VERBS as unknown as V[]).find((v) => v.inf === inf || v.pf?.inf === inf)!;
const row = (inf: string, tense: string, who: string) => engine.tenses(verb(inf)).find((t) => t.id === tense)!.rows.find((r) => r.who === who)!.form;

test('ruso: conjuga según las reglas', () => {
  const want: [string, string, string, string][] = [
    ['быть', 'past', 'я (f.)', 'была'], ['идти', 'pres', 'ты', 'идёшь'], ['идти', 'done', 'она', 'пошла'], ['читать', 'pres', 'я', 'читаю'],
    ['читать', 'fut', 'я', 'буду читать'], ['делать', 'once', 'я', 'сделаю'], ['сказать', 'done', 'он', 'сказал'], ['хотеть', 'pres', 'мы', 'хотим'],
    ['понимать', 'once', 'ты', 'поймёшь'], ['работать', 'cond', 'он', 'работал бы'],
  ];
  for (const [id, t, who, form] of want) assert.equal(row(id, t, who), form, `${id} ${t} ${who}`);
});

test('ruso: pronunciación con acento', () => {
  const want: Record<string, string> = { молоко: 'malakó', 'Спасибо!': 'spasíba!', 'вы просите': 'vy prósitie', вокзал: 'vagzál', хорошо: 'jarashó' };
  for (const [w, r] of Object.entries(want)) assert.equal(read(w), r);
  // Toda palabra rusa de más de una sílaba lleva su acento.
  for (const p of PHRASES) for (const w of read(p.nl).split(/[^\p{L}]+/u)) if ((w.match(/[aeiouáéíóúy]/g) ?? []).length > 2) assert.match(w, /[áéíóúý]/, `${p.nl}: ${w}`);
});

test('ruso: lectura de grupos difíciles y frases por bloques', () => {
  const want: Record<string, string> = {
    'до свидания': 'da svidániya', кого: 'kavó', того: 'tavó', дождь: 'dosht', поезд: 'póyist', счёт: 'shshot', лёгкое: 'liójkaye', лестница: 'liésnitsa', чувство: 'chústva', просьбой: 'prózbai',
    будьте: 'búttie', отель: 'atél', протесты: 'pratiésty', 'по-моему': 'pa-móyimu', 'из окна': 'iz akná', 'от руки': 'at rukí', начал: 'náchal', подождала: 'padazhdalá', болей: 'baliéi',
  };
  for (const [w, r] of Object.entries(want)) assert.equal(read(w), r);
  for (const f of FRAMES) for (const [, es] of f.slots) assert.doesNotMatch(f.es.replace('{x}', es), /\b(a|de) el /);
});

test('ruso: buscador, reconocedor e introducción', () => {
  assert.ok(findVerbs(VERBS, 'пошла', 'todos').some((v) => v.inf === 'идти'));
  assert.equal(score('Здравствуйте!', ['здравствуйте']).value, 1);
  assert.equal(score('Спасибо', ['spasibo']).value, 1);
  assert.ok(score('Меня зовут Ана', ['menya zovut ana']).value >= 0.9);
  assert.ok(score('Меня зовут Ана', ['gde zdes metro']).value < 0.5);
  assert.equal(INTRO.length, 8);
});

test('ningún texto en ruso se ha colado en español, ni al revés', () => {
  const pairs = [
    ...Object.values(WORDS_BY_CLASS).flat().flatMap((w) => [w, ...(w.example ? [w.example] : [])]),
    ...PHRASES, ...LESSONS.flatMap((l) => l.dialogue.lines), ...IDIOMS.flatMap((i) => [i, i.example]), ...TOPICS.flatMap((t) => t.examples),
  ];
  for (const p of pairs) {
    assert.match(p.nl, /^[^a-z]*[а-яё][^a-z]*$/i, `${p.nl} / ${p.es}`);
    assert.doesNotMatch(p.es.replace(/«[^»]*»/g, ''), /[а-яё]/i, `${p.nl} / ${p.es}`);
  }
});
