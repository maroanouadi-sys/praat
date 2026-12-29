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

/** Otras palabras para despistar: nunca con el mismo dibujo, inglés o español. */
export const others = (w: Word, from: readonly Word[], n: number, rng: Rng = Math.random): Word[] => {
  const out: Word[] = [];
  for (const o of shuffle(from, rng)) {
    if ([w, ...out].some((x) => x.en === o.en || x.es === o.es || x.pic === o.pic)) continue;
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
  const rest = pick((Object.keys(CLASSES) as Cls[]).filter((c) => c !== w.c), 2, rng);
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
  const tap = pick(stages, 2, rng).flatMap((s) => pick(taps([s], s.c), 1, rng));
  return shuffle([...pick(stages.flatMap((s) => s.asks), 2, rng).map((a) => written(a, rng)),
    picture(w[0], words, rng), picture(w[1], words, rng), meaning(w[2], words, rng), which(w[3], rng), ...tap], rng);
};

/** Palabras de un tipo para cazar y clasificar: las de la etapa y, si son pocas, otras de su mundo. */
export const ownWords = (words: readonly Word[], c: Cls): Word[] => {
  const out = words.filter((w) => w.c === c);
  for (const w of STAGES.filter((s) => s.c === c).flatMap((s) => s.words)) {
    if (out.length >= 6) break;
    if (w.c === c && !out.some((o) => o.en === w.en || o.es === w.es || o.pic === w.pic)) out.push(w);
  }
  return out;
};
const EASY = ['n1', 'n3', 'v1', 'a1', 'a2', 'i1', 'p1', 'd3'];
/** Palabras de otras clases para los juegos de cazar y clasificar. */
export const strangers = (c: Cls, n: number, rng: Rng = Math.random, only?: Cls): Word[] => {
  const mine = new Set(STAGES.flatMap((s) => s.words).filter((w) => w.c === c).map((w) => w.en));
  const pool = STAGES.filter((s) => EASY.includes(s.id)).flatMap((s) => s.words).filter((w) => w.c !== c && (!only || w.c === only) && !mine.has(w.en));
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
