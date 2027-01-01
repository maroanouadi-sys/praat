import assert from 'node:assert/strict';
import test from 'node:test';

import { VERBS } from '../src/data/verbs.ts';
import * as engine from '../src/packs/de/engine.ts';
import { findVerbs } from '../src/lib/search.ts';
import { score } from '../src/lib/score.ts';

const verb = (id: string) => (VERBS as unknown as engine.Verb[]).find((v) => v.id === id)!;
const row = (id: string, tense: string, i: number) => engine.tenses(verb(id)).find((t) => t.id === tense)!.rows[i].form;

test('alemán: conjuga según las reglas', () => {
  const want: [string, string, number, string][] = [
    ['arbeiten', 'pres', 1, 'arbeitest'], ['arbeiten', 'perf', 0, 'habe gearbeitet'], ['tanzen', 'pres', 1, 'tanzt'], ['öffnen', 'pres', 2, 'öffnet'],
    ['studieren', 'perf', 2, 'hat studiert'], ['besuchen', 'perf', 3, 'haben besucht'], ['aufstehen', 'pres', 0, 'stehe auf'], ['aufstehen', 'perf', 0, 'bin aufgestanden'],
    ['einkaufen', 'perf', 0, 'habe eingekauft'], ['lesen', 'pres', 1, 'liest'], ['essen', 'pres', 1, 'isst'], ['halten', 'pres', 1, 'hältst'],
    ['wissen', 'pres', 0, 'weiß'], ['sein', 'past', 4, 'wart'], ['haben', 'cond', 0, 'hätte'], ['können', 'cond', 1, 'könntest'], ['wiederholen', 'perf', 0, 'habe wiederholt'],
    ['einladen', 'pres', 1, 'lädst ein'], ['ändern', 'pres', 0, 'ändere'], ['regnen', 'pres', 0, 'regnet'],
    ['umarmen', 'perf', 0, 'habe umarmt'], ['hinterfragen', 'perf', 0, 'habe hinterfragt'], ['erwerben', 'pres', 1, 'erwirbst'], ['mitnehmen', 'pres', 2, 'nimmt mit'], ['fliehen', 'perf', 0, 'bin geflohen'],
    ['freuen-sich', 'pres', 3, 'freuen uns'], ['vorstellen-mir', 'perf', 0, 'habe mir vorgestellt'], ['anziehen-sich', 'pres', 2, 'zieht sich an'], ['schließen', 'past', 1, 'schlossest'],
  ];
  for (const [id, t, i, form] of want) assert.equal(row(id, t, i), form, `${id} ${t}`);
});

test('alemán: imperativo', () => {
  const want: Record<string, string> = { nehmen: 'nimm', lesen: 'lies', fahren: 'fahr', warten: 'warte', aufstehen: 'steh auf', sein: 'sei', helfen: 'hilf', essen: 'iss', geben: 'gib', treffen: 'triff', sprechen: 'sprich', sehen: 'sieh', laufen: 'lauf', arbeiten: 'arbeite', vergessen: 'vergiss' };
  for (const [id, form] of Object.entries(want)) assert.equal(engine.imperative(verb(id)), form, id);
});

test('alemán: el buscador y el reconocedor', () => {
  assert.ok(findVerbs(VERBS, 'ging', 'todos').some((v) => v.inf === 'gehen'));
  assert.equal(score('Ich habe einen Termin um zehn', ['ich habe einen Termin um 10']).value, 1);
  assert.equal(score('Um halb acht', ['um 7:30']).value, 1);
  assert.equal(score('Wie heißt du?', ['wie heisst du']).value, 1);
});

test('alemán: «bellen» lleva ge-, aunque empiece por be-', () => {
  assert.equal(row('bellen', 'perf', 2), 'hat gebellt');
  assert.equal(row('bestellen', 'perf', 2), 'hat bestellt');
  assert.equal(row('behandeln', 'perf', 2), 'hat behandelt');
});

test('alemán: patrón y explicación de los irregulares', () => {
  assert.equal(verb('schreien').pattern, 'ei – ie – ie');
  assert.equal(verb('gehen').pattern, 'e – i – a');
  for (const id of ['backen', 'haben']) assert.ok(!engine.explain(verb(id)).includes('cambia la vocal'), id);
  assert.ok(engine.explain(verb('bringen')).includes('cambia la vocal'));
});

test('alemán: «er backt» también vale, así que no sale como error', () => {
  for (let n = 0; n < 300; n++) assert.ok(!engine.formQuestion(verb('backen'), Math.random).options.includes('backt'));
});

test('alemán: ortografía del indefinido español', () => {
  assert.equal(verb('verlängern').spanish.pret, 'alargué');
  assert.equal(verb('kleben').spanish.pret, 'pegué');
  assert.equal(verb('merken-mir').spanish.pret, 'memoricé');
});
