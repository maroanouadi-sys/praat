import { CLASSES } from '../data/classes.ts';
import { WORLDS } from '../data/worlds.ts';
import type { Ask, Cls, Stage, Tok, Word } from './parse.ts';

export const STAGES: Stage[] = WORLDS.flatMap((w) => w.stages);
export const stageOf = (id: string) => STAGES.find((s) => s.id === id);
export const PASS = 7;

export type Rng = () => number;
export const shuffle = <T>(list: readonly T[], rng: Rng = Math.random): T[] => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const pick = <T>(list: readonly T[], n: number, rng: Rng = Math.random) => shuffle(list, rng).slice(0, n);

export type Question =
  | (Ask & { kind: 'choice'; pic?: string; say?: string })
  | { kind: 'tap'; c: Cls; line: Tok[]; es: Tok[] };

/** Lo que significa una palabra, sin aclaraciones: «barco (grande)» es «barco». */
const senses = (w: Word) => w.es.replace(/\(.*?\)|[¡!]/g, '').split(',').map((x) => x.trim()).filter(Boolean);
/** Parejas que suenan igual o que se pueden decir de las dos formas. */
const TWINS = ['their there', 'to too', 'all everyone', 'all everything', 'on over', 'it that', 'what which', 'hello hey', 'come on let\'s go', 'fast quickly'];
/** Dos palabras que podrían ser las dos la respuesta: no deben salir juntas en una pregunta. */
export const clash = (a: Word, b: Word): boolean => {
  const x = senses(a), y = senses(b);
  return a.en === b.en || a.pic === b.pic || x.every((k) => y.includes(k)) || y.every((k) => x.includes(k))
    || TWINS.includes(`${a.en} ${b.en}`) || TWINS.includes(`${b.en} ${a.en}`);
};

/** Otros tipos que una palabra suelta también podría ser, en inglés o en español: «fast» es adjetivo y adverbio. */
const ALSO: [Cls, Cls[], string][] = [
  ['n', ['a'], 'orange'],
  ['d', ['p'], 'her this that these those his some any many much all both eleven twelve thirteen fifteen twenty thirty fifty a_hundred'],
  ['d', ['n'], 'eleven twelve thirteen fifteen twenty thirty fifty a_hundred'],
  ['d', ['r'], 'any much all the'],
  ['a', ['n'], 'red blue green yellow black white pink brown cold'],
  ['a', ['r'], 'fast strong tall better worse long'],
  ['a', ['v'], 'clean'],
  ['p', ['d', 'a'], 'her what which mine yours hers ours theirs'],
  ['p', ['r', 'd'], 'something nothing everything'],
  ['i', ['r', 'c'], 'in on under next_to behind in_front_of between into out_of up down across through around over at before after until during with without for from to of about by'],
  ['r', ['c', 'p'], 'where when why how'],
  ['r', ['a'], 'well badly early late only together far loudly'],
  ['r', ['n'], 'well badly today yesterday tomorrow'],
  ['r', ['i'], 'inside outside upstairs downstairs'],
  ['c', ['r', 'i'], 'and or but because so when while if'],
  ['x', ['n', 'r', 'v', 'a'], 'goodbye please thank_you sorry good_night congratulations good_luck come_on let\'s_go well_done hurry_up watch_out bang splash'],
];
const also = new Map<string, Cls[]>();
for (const [c, other, list] of ALSO) for (const en of list.split(' ')) {
  const key = c + en.replace(/_/g, ' ');
  also.set(key, [...(also.get(key) ?? []), ...other]);
}
export const couldBe = (w: Word, c: Cls) => w.c === c || !!also.get(w.c + w.en)?.includes(c);

/** Otras palabras para despistar, sin ninguna que también valga como respuesta. */
export const others = (w: Word, from: readonly Word[], n: number, rng: Rng = Math.random): Word[] => {
  const out: Word[] = [];
  for (const o of shuffle(from, rng)) {
    if ([w, ...out].some((x) => clash(x, o))) continue;
    out.push(o);
    if (out.length === n) break;
  }
  return out;
};

const written = (a: Ask, rng: Rng): Question => ({ kind: 'choice', ...a, options: shuffle(a.options, rng) });
const picture = (w: Word, from: Word[], rng: Rng): Question =>
  ({ kind: 'choice', ask: `¿Cómo se dice «${w.es}»?`, pic: w.pic, answer: w.en, options: shuffle([w, ...others(w, from, 2, rng)].map((o) => o.en), rng) });
const meaning = (w: Word, from: Word[], rng: Rng): Question =>
  ({ kind: 'choice', ask: `¿Qué significa «${w.en}»?`, say: w.en, answer: w.es, options: shuffle([w, ...others(w, from, 2, rng)].map((o) => o.es), rng) });
const which = (w: Word, rng: Rng): Question => {
  const rest = pick((Object.keys(CLASSES) as Cls[]).filter((c) => !couldBe(w, c)), 2, rng);
  return { kind: 'choice', ask: `«${w.en}» (${w.es}) es un tipo de palabra. ¿Cuál?`, answer: CLASSES[w.c].name, options: shuffle([w.c, ...rest], rng).map((c) => CLASSES[c].name) };
};
const taps = (stages: Stage[], c: Cls): Question[] =>
  stages.flatMap((s) => s.lines).filter((l) => l.en.some((t) => t.c === c)).map((l) => ({ kind: 'tap', c, line: l.en, es: l.es }));

/** El quiz del final de una etapa: sus preguntas y tres más con sus palabras. */
export const stageQuiz = (s: Stage, rng: Rng = Math.random): Question[] => {
  const [a, b] = pick(s.words, 2, rng);
  return [written(s.asks[0], rng), picture(a, s.words, rng), ...pick(taps([s], s.c), 1, rng), meaning(b, s.words, rng), written(s.asks[1], rng)];
};

/** El gran reto de un mundo: diez preguntas de sus cinco etapas. */
export const bossQuiz = (c: Cls, rng: Rng = Math.random): Question[] => {
  const stages = STAGES.filter((s) => s.c === c);
  const words = stages.flatMap((s) => s.words);
  const w = pick(words.filter((x) => x.c === c), 5, rng);
  return shuffle([
    ...pick(stages.flatMap((s) => s.asks), 3, rng).map((a) => written(a, rng)),
    picture(w[0], words, rng), picture(w[1], words, rng), meaning(w[2], words, rng), meaning(w[3], words, rng),
    ...pick(taps(stages, c), 2, rng), which(w[4], rng),
  ], rng);
};

/** Quiz libre con lo aprendido hasta ahora. */
export const freeQuiz = (stages: Stage[], rng: Rng = Math.random): Question[] => {
  const words = stages.flatMap((s) => s.words);
  const w = pick(words, 5, rng);
  const tap = pick(stages, 2, rng).flatMap((s) => pick(taps([s], s.c), stages.length > 1 ? 1 : 2, rng));
  return shuffle([...pick(stages.flatMap((s) => s.asks), 2, rng).map((a) => written(a, rng)),
    picture(w[0], words, rng), picture(w[1], words, rng), meaning(w[2], words, rng), which(w[3], rng), ...tap], rng);
};

/** Palabras de un tipo para cazar y clasificar: las de la etapa y, si son pocas, otras de su mundo. Con «rival», solo las que no podrían ir también con él. */
export const ownWords = (words: readonly Word[], c: Cls, rival?: Cls): Word[] => {
  const mine = (w: Word) => w.c === c && !(rival && couldBe(w, rival));
  const out = words.filter(mine);
  for (const w of STAGES.filter((s) => s.c === c).flatMap((s) => s.words)) {
    if (out.length >= 6) break;
    if (mine(w) && !out.some((o) => o.en === w.en || o.es === w.es || o.pic === w.pic)) out.push(w);
  }
  return out;
};
const EASY = ['n1', 'n3', 'v1', 'a1', 'a2', 'i1', 'p1', 'd3'];
/** Palabras de otras clases para los juegos de cazar y clasificar. */
export const strangers = (c: Cls, n: number, rng: Rng = Math.random, only?: Cls): Word[] => {
  const mine = new Set(STAGES.flatMap((s) => s.words).filter((w) => w.c === c).map((w) => w.en));
  const pool = STAGES.filter((s) => EASY.includes(s.id)).flatMap((s) => s.words).filter((w) => !couldBe(w, c) && (!only || w.c === only) && !mine.has(w.en));
  return pick(pool, n, rng);
};
export const canSpell = (w: Word) => /^[a-z]{3,9}$/.test(w.en);

export type Game = 'listen' | 'memory' | 'hunt' | 'sort' | 'build' | 'spell' | 'quiz';
/** Los juegos cambian de una etapa a otra; todas acaban con un quiz. */
const PLANS: Game[][] = [
  ['listen', 'memory', 'hunt', 'quiz'],
  ['listen', 'build', 'sort', 'quiz'],
  ['memory', 'spell', 'build', 'quiz'],
  ['listen', 'hunt', 'build', 'quiz'],
  ['spell', 'sort', 'build', 'quiz'],
];
export const planOf = (s: Stage): Game[] => {
  const plan = PLANS[Number(s.id[1]) - 1];
  return s.words.filter(canSpell).length >= 3 ? plan : plan.map((g) => (g === 'spell' ? 'memory' : g));
};
export const starsFor = (errors: number) => (errors <= 2 ? 3 : errors <= 6 ? 2 : 1);
