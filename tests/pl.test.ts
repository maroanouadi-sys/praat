import assert from 'node:assert/strict';
import test from 'node:test';

import { WORDS_BY_CLASS } from '../src/data/classes.ts';
import { LESSONS, PHRASES } from '../src/data/course.ts';
import { FRAMES } from '../src/packs/pl/frames.ts';
import { TOPICS } from '../src/data/grammar.ts';
import { IDIOMS } from '../src/data/idioms.ts';
import { VERBS } from '../src/data/verbs.ts';
import { INTRO } from '../src/data/intro.ts';
import * as engine from '../src/packs/pl/engine.ts';
import { read } from '../src/packs/pl/read.ts';
import { findVerbs } from '../src/lib/search.ts';
import { score } from '../src/lib/score.ts';

type V = Parameters<typeof engine.tenses>[0];
const verb = (inf: string) => (VERBS as unknown as V[]).find((v) => v.inf === inf || v.pf?.inf === inf)!;
const row = (inf: string, tense: string, who: string) => engine.tenses(verb(inf)).find((t) => t.id === tense)!.rows.find((r) => r.who === who)!.form;

test('polaco: conjuga según las reglas', () => {
  const want: [string, string, string, string][] = [
    ['być', 'pres', 'ja', 'jestem'], ['być', 'past', 'ja (f.)', 'byłam'], ['iść', 'past', 'ja (m.)', 'szedłem'], ['iść', 'done', 'ona', 'poszła'],
    ['robić', 'pres', 'ja', 'robię'], ['robić', 'once', 'ja', 'zrobię'], ['czytać', 'fut', 'ja', 'będę czytać'], ['rozumieć', 'pres', 'ty', 'rozumiesz'],
    ['powiedzieć', 'done', 'on', 'powiedział'], ['chcieć', 'pres', 'ja', 'chcę'], ['stać', 'pres', 'ja', 'stoję'], ['jechać', 'pres', 'ty', 'jedziesz'],
  ];
  for (const [id, t, who, form] of want) assert.equal(row(id, t, who), form, `${id} ${t} ${who}`);
});

test('polaco: pronunciación aproximada', () => {
  const want: Record<string, string> = { 'Dzień dobry!': 'dzheñ dóbry!', dziękuję: 'dzhenkúye', szkoła: 'shkóua', wódka: 'vútka', przepraszam: 'psheprásham', muzyka: 'múzyka', chleb: 'jlep' };
  for (const [w, r] of Object.entries(want)) assert.equal(read(w), r);
});

test('polaco: lectura de grupos difíciles y frases por bloques', () => {
  const want: Record<string, string> = {
    osoby: 'osóby', biblioteka: 'bibliotéka', klient: 'klient', muzeum: 'muzéum', ryzyka: 'rýzyka', zaufać: 'zaúfach', jabłko: 'yápko', liczba: 'lídzhba', także: 'tágzhe',
    twój: 'tfui', światło: 'shfiátuo', weekend: 'uíkent', żebyśmy: 'zhébyshmy', 'nad morze': 'nad mózhe', 'pod stołem': 'pot stóuem', zrobiłbym: 'zróbiubym', gdyby: 'gdýby',
  };
  for (const [w, r] of Object.entries(want)) assert.equal(read(w), r);
  assert.equal(row('patrzeć', 'past', 'oni'), 'patrzyli');
  for (const f of FRAMES) for (const [, es] of f.slots) assert.doesNotMatch(f.es.replace('{x}', es), /\b(a|de) el /);
});

test('polaco: buscador, reconocedor e introducción', () => {
  assert.ok(findVerbs(VERBS, 'robil', 'todos').some((v) => v.inf === 'robić'));
  assert.equal(score('Dziękuję bardzo', ['dziekuje bardzo']).value, 1);
  assert.equal(score('Cześć!', ['czesc']).value, 1);
  assert.equal(INTRO.length, 6);
});

test('ningún texto en polaco se ha colado en español, ni al revés', () => {
  const pairs = [
    ...Object.values(WORDS_BY_CLASS).flat().flatMap((w) => [w, ...(w.example ? [w.example] : [])]),
    ...PHRASES, ...LESSONS.flatMap((l) => l.dialogue.lines), ...IDIOMS.flatMap((i) => [i, i.example]), ...TOPICS.flatMap((t) => t.examples),
  ];
  for (const p of pairs) {
    assert.doesNotMatch(p.nl.replace('García', ''), /[¿¡ñáéíú]/, `${p.nl} / ${p.es}`);
    assert.doesNotMatch(p.es.replace(/«[^»]*»/g, ''), /[ąćęłńśźż]/, `${p.nl} / ${p.es}`);
  }
});
