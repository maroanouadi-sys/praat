import assert from 'node:assert/strict';
import test from 'node:test';

import { VERBS } from '../src/data/verbs.ts';
import * as engine from '../src/packs/pt/engine.ts';
import { findVerbs } from '../src/lib/search.ts';
import { PASS, score } from '../src/lib/score.ts';

const verb = (id: string) => (VERBS as unknown as engine.Verb[]).find((v) => v.id === id)!;
const row = (id: string, tense: string, i: number) => engine.tenses(verb(id)).find((t) => t.id === tense)!.rows[i].form;

test('portugués: conjuga según las reglas', () => {
  const want: [string, string, number, string][] = [
    ['falar', 'pret', 3, 'falámos'], ['ficar', 'pret', 0, 'fiquei'], ['começar', 'pret', 0, 'comecei'], ['pagar', 'subj', 0, 'pague'], ['conhecer', 'pres', 0, 'conheço'],
    ['dormir', 'pres', 0, 'durmo'], ['sentir-se', 'pres', 0, 'sinto-me'], ['subir', 'pres', 2, 'sobe'], ['seguir', 'pres', 0, 'sigo'], ['conseguir', 'subj', 0, 'consiga'],
    ['passear', 'pres', 0, 'passeio'], ['odiar', 'pres', 2, 'odeia'], ['conduzir', 'pres', 2, 'conduz'], ['construir', 'pres', 2, 'constrói'], ['cair', 'pret', 0, 'caí'],
    ['fazer', 'fut', 0, 'farei'], ['fazer', 'subf', 0, 'fizer'], ['ir', 'subf', 3, 'formos'], ['ir', 'subp', 3, 'fôssemos'], ['ser', 'subp', 3, 'fôssemos'], ['chegar', 'subf', 1, 'chegares'],
    ['ter', 'subp', 3, 'tivéssemos'], ['comer', 'subp', 3, 'comêssemos'], ['ver', 'subf', 0, 'vir'], ['vir', 'subf', 0, 'vier'], ['pôr', 'pres', 4, 'põem'], ['propor', 'pret', 2, 'propôs'],
    ['manter', 'pres', 2, 'mantém'], ['intervir', 'pret', 2, 'interveio'], ['levantar-se', 'pres', 3, 'levantamo-nos'], ['chamar-se', 'cond', 0, 'chamar-me-ia'], ['divertir-se', 'subj', 0, 'me divirta'],
    ['descobrir', 'plus', 0, 'tinha descoberto'], ['descobrir', 'pres', 0, 'descubro'], ['fugir', 'pres', 1, 'foges'], ['fugir', 'subj', 0, 'fuja'], ['mediar', 'pres', 0, 'medeio'], ['recear', 'subj', 3, 'receemos'], ['opor-se', 'pret', 2, 'opôs-se'],
    ['escrever', 'plus', 0, 'tinha escrito'], ['pagar', 'plus', 0, 'tinha pago'], ['descer', 'pres', 0, 'desço'], ['distinguir', 'pres', 0, 'distingo'], ['proibir', 'pres', 0, 'proíbo'], ['proibir', 'subj', 3, 'proibamos'],
    ['dar', 'subj', 0, 'dê'], ['haver', 'subf', 0, 'houver'], ['atribuir', 'pres', 2, 'atribui'], ['reunir-se', 'pres', 2, 'reúne-se'], ['preferir', 'pres', 0, 'prefiro'], ['obter', 'pres', 1, 'obténs'], ['prever', 'pres', 4, 'preveem'],
    ['sair', 'pinf', 1, 'saíres'], ['dizer', 'near', 0, 'vou dizer'], ['saber', 'subf', 4, 'souberem'], ['valer', 'subj', 0, 'valha'], ['garantir', 'pres', 0, 'garanto'], ['despedir-se', 'pres', 0, 'despeço-me'], ['inscrever-se', 'pres', 0, 'inscrevo-me'], ['inscrever-se', 'pret', 0, 'inscrevi-me'], ['descrever', 'plus', 0, 'tinha descrito'],
  ];
  for (const [id, t, i, form] of want) assert.equal(row(id, t, i), form, `${id} ${t}`);
});

test('portugués: el español de cada tiempo', () => {
  const es = (id: string, t: string) => engine.tenses(verb(id)).find((x) => x.id === t)!.spanish;
  assert.equal(es('fazer', 'subp'), 'si hiciera');
  assert.equal(es('ficar', 'subj'), 'que me quede');
  assert.equal(es('pagar', 'subj'), 'que pague');
  assert.equal(es('dizer', 'subp'), 'si dijera');
  assert.equal(es('ler', 'subp'), 'si leyera');
  assert.equal(es('falar', 'near'), 'voy a hablar');
});

test('portugués: el buscador y el reconocedor', () => {
  assert.ok(findVerbs(VERBS, 'trouxe', 'todos').some((v) => v.inf === 'trazer'));
  assert.equal(score('Chamo-me Ana', ['chamo-me ana']).value, 1);
  assert.ok(score('Chamo-me Ana', ['chamo me ana']).value >= PASS);
  assert.equal(score('Às sete e meia', ['às 7h30']).value, 1);
});

test('portugués: el español del subjuntivo no inventa formas', () => {
  const es = (id: string, t: string) => engine.tenses(verb(id)).find((x) => x.id === t)!.spanish;
  for (const [id, t, want] of [['mudar', 'subp', 'si cambiara'], ['limpar', 'subp', 'si limpiara'], ['apoiar', 'subp', 'si apoyara'], ['estudar', 'subp', 'si estudiara'], ['estar', 'subp', 'si estuviera'], ['dar', 'subp', 'si diera'], ['rir-se', 'subp', 'si me riera'],
    ['conter', 'subj', 'que contenga'], ['realizar-se', 'subj', 'que tenga lugar'], ['prever', 'subj', 'que prevea'], ['prever', 'impf', 'preveía'], ['prever', 'plus', 'había previsto'],
    ['custar', 'pinf', 'para costar'], ['gostar', 'pinf', 'para gustarme'], ['falar', 'pinf', 'para hablar (yo)']]) assert.equal(es(id, t), want, `${id} ${t}`);
  for (const [id, want] of [['colar', 'pegué'], ['engolir', 'tragué'], ['divulgar', 'divulgué'], ['revogar', 'derogué'], ['emagrecer', 'adelgacé']]) assert.ok(es(id, 'pret').startsWith(want), id);
  for (const v of VERBS as unknown as engine.Verb[]) for (const t of engine.tenses(v)) assert.doesNotMatch(t.spanish, /iiera|[^u]gé( |$)|zé( |$)|(iena|nviena|ievo)( |$)/, `${v.id} ${t.id}`);
});

test('portugués: el acento de «doêssemos»', () => {
  assert.equal(row('doer', 'subp', 3), 'doêssemos');
  assert.equal(row('dar', 'subp', 3), 'déssemos');
  assert.equal(row('poder', 'subp', 3), 'pudéssemos');
});
