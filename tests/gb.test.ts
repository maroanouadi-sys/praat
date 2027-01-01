import assert from 'node:assert/strict';
import test from 'node:test';

import { VERBS } from '../src/data/verbs.ts';
import * as engine from '../src/packs/gb/engine.ts';
import { findVerbs } from '../src/lib/search.ts';
import { score } from '../src/lib/score.ts';

const verb = (inf: string) => (VERBS as unknown as engine.Verb[]).find((v) => v.inf === inf)!;
const tense = (inf: string, id: string) => engine.tenses(verb(inf)).find((t) => t.id === id)!;

test('inglés: conjuga según las reglas', () => {
  const want: [string, string, number, string][] = [
    ['be', 'pres', 0, 'am'], ['be', 'past', 1, 'were'], ['be', 'neg', 2, "isn't"], ['have', 'pres', 2, 'has'], ['do', 'pres', 2, 'does'], ['go', 'pres', 2, 'goes'], ['go', 'past', 0, 'went'], ['go', 'perf', 2, 'has gone'],
    ['study', 'pres', 2, 'studies'], ['study', 'past', 0, 'studied'], ['play', 'past', 0, 'played'], ['stop', 'past', 0, 'stopped'], ['stop', 'cont', 0, 'am stopping'], ['visit', 'past', 0, 'visited'], ['travel', 'past', 0, 'travelled'],
    ['prefer', 'past', 0, 'preferred'], ['make', 'cont', 2, 'is making'], ['see', 'plus', 0, 'had seen'], ['lie', 'cont', 0, 'am lying'], ['lie', 'past', 0, 'lied'], ['get up', 'pres', 2, 'gets up'], ['get up', 'cont', 0, 'am getting up'], ['watch', 'pres', 2, 'watches'],
    ['look for', 'neg', 2, "doesn't look for"], ['can', 'neg', 2, "can't"], ['must', 'past', 0, 'had to'], ['should', 'past', 0, 'should have done'], ['flee', 'past', 0, 'fled'], ['agree', 'past', 0, 'agreed'], ['be born', 'past', 0, 'was born'], ['fix', 'pres', 2, 'fixes'], ['begin', 'past', 0, ''],
  ].filter((x) => x[3]) as [string, string, number, string][];
  for (const [inf, t, i, form] of want) assert.equal(tense(inf, t).rows[i].form, form, `${inf} ${t}`);
  assert.equal(tense('rain', 'cont').rows[0].form, 'is raining');
  assert.ok(!engine.tenses(verb('know')).some((t) => t.id === 'cont'));
});

test('inglés: el español de cada tiempo', () => {
  const es = (inf: string, t: string) => tense(inf, t).spanish;
  assert.equal(es('order', 'cont'), 'estoy pidiendo');
  assert.equal(es('sleep', 'cont'), 'estoy durmiendo');
  assert.equal(es('read', 'pcont'), 'estaba leyendo');
  assert.equal(es('get up', 'cont'), 'me estoy levantando');
  assert.equal(es('go', 'near'), 'voy a ir');
  assert.equal(es('laugh', 'cont'), 'me estoy riendo');
  assert.equal(es('come', 'pcond'), 'habría venido');
});

test('inglés: las formas largas valen igual que las cortas', () => {
  for (const [target, heard] of [["I'm from Spain", 'I am from Spain'], ["I don't understand", 'I do not understand'], ["What's your name?", 'what is your name'], ["I'd like a tea", 'I would like a tea'], ['At half past seven', 'at 7:30'], ["I've lost my keys", 'I have lost my keys']])
    assert.equal(score(target, [heard]).value, 1, heard);
  assert.ok(score("I can't dance", ['I can dance']).value < 1);
});

test('inglés: el buscador encuentra formas y la práctica no regala la respuesta', () => {
  assert.ok(findVerbs(VERBS, 'bought', 'todos').some((v) => v.inf === 'buy'));
  for (const v of VERBS as unknown as engine.Verb[]) for (let n = 0; n < 20; n++) {
    if (v.impersonal) continue;
    const q = engine.formQuestion(v, Math.random);
    assert.equal(q.options.length, 3, v.inf);
    assert.equal(new Set(q.options).size, 3, v.inf);
  }
});

test('inglés: el español de los verbos difíciles', () => {
  const es = (inf: string, t: string) => tense(inf, t).spanish;
  assert.equal(es('promote', 'pres'), 'promuevo');
  assert.equal(es('foresee', 'past'), 'preví · preveía');
  assert.equal(es('anticipate', 'perf'), 'he previsto');
  assert.equal(es('stick', 'past'), 'pegué · pegaba');
  assert.equal(es('might', 'pres'), 'podría');
  assert.equal(es('might', 'neg'), 'puede que no');
});

test('inglés: solo son verbos con partícula los que la llevan', () => {
  const list = engine.FILTERS.find((f) => f.value === 'frasal')!;
  for (const inf of ['get up', 'look for', 'put up with', 'belong to']) assert.ok(list.test(verb(inf)), inf);
  for (const inf of ['get married', 'be born', 'have to', 'fall asleep', 'take part in', 'go']) assert.ok(!list.test(verb(inf)), inf);
});

test('inglés: una variante correcta no sale como respuesta falsa', () => {
  for (const [inf, also] of [['quit', 'quitted'], ['bet', 'betted'], ['show', 'showed']]) for (let n = 0; n < 200; n++) {
    const q = engine.formQuestion(verb(inf), Math.random);
    if (!q.hint!.startsWith('Present simple') && q.answer !== also) assert.ok(!q.options.includes(also), `${inf}: ${q.ask}`);
  }
});
