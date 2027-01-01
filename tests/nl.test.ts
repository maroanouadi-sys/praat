import assert from 'node:assert/strict';
import test from 'node:test';

import { meaning } from '../src/lib/meaning.ts';
import { VERBS } from '../src/data/verbs.ts';
import { imperative, tenses } from '../src/data/engine.ts';
import { buildPractice } from '../src/lib/quiz.ts';
import { findVerbs } from '../src/lib/search.ts';
import { ALMOST, PASS, normalize, score } from '../src/lib/score.ts';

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

test('el buscador entiende formas conjugadas y tildes', () => {
  // También los compuestos: «ging weg», «ging mee».
  assert.deepEqual(findVerbs(VERBS, 'ging', 'todos').map((v) => v.inf), ['doorgaan', 'gaan', 'kapotgaan', 'meegaan', 'weggaan']);
  assert.deepEqual(findVerbs(VERBS, 'zich verg', 'todos').map((v) => v.inf), ['vergissen']);
  assert.ok(findVerbs(VERBS, 'REIR', 'todos').some((v) => v.inf === 'lachen'));
  assert.ok(findVerbs(VERBS, '', 'regular').every((v) => v.kind === 'regular'));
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

test('no hay imperativo de lo que solo hace una cosa', () => {
  const of = (inf: string) => imperative(VERBS.find((v) => v.inf === inf)!);
  assert.equal(of('kosten'), null);
  assert.equal(of('smaken'), null);
  assert.equal(of('opstaan'), 'sta op');
});

test('«afzeggen» hace «zegde af», como «opzeggen»', () => {
  const v = VERBS.find((x) => x.inf === 'afzeggen')!;
  assert.deepEqual([v.pastSg, v.pastPl, v.part], ['zegde', 'zegden', 'afgezegd']);
});
