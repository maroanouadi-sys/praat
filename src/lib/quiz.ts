import { STRUCTURES, TENSES, TOPICS } from '../data/grammar.ts';
import { CLASSES, CLASS_INFO, WORDS_BY_CLASS, type Word, type WordClass } from '../data/classes.ts';
import { IDIOMS } from '../data/idioms.ts';
import { VERBS } from '../data/verbs.ts';
import { auxQuestion, formQuestion, nameOf, summary, type Verb } from '../data/engine.ts';
import { PLACEMENT } from '../data/placement.ts';
import type { LevelQuestion, Question, Rng } from '../data/types.ts';
import { isThing } from './meaning.ts';
import { shuffle } from './exercises.ts';
import { LEVELS, upTo, type Level } from './levels.ts';



function kindQuestion(v: Verb): Question {
  return {
    ask: `«${nameOf(v)}» (${v.es}), ¿regular o irregular?`,
    options: ['Regular', 'Irregular'],
    answer: v.kind === 'regular' ? 'Regular' : 'Irregular',
    why: summary(v),
  };
}

function topicQuestions(levels: Level[]): Question[] {
  return TOPICS.filter((t) => t.mistake && levels.includes(t.level)).map((t) => ({
    ask: `«${t.mistake!.es}»`,
    hint: t.title,
    options: [t.mistake!.wrong, t.mistake!.right],
    answer: t.mistake!.right,
    why: t.how,
    say: t.mistake!.right,
  }));
}

/** Práctica mezclada hasta el nivel elegido. */
export function buildPractice(level: Level, rng: Rng = Math.random, size = 12): Question[] {
  const levels = upTo(level);
  // La mitad son del nivel elegido; el resto repasa los anteriores.
  const mixed = shuffle(VERBS.filter((v) => levels.includes(v.level)), rng);
  const own = mixed.filter((v) => v.level === level);
  const rest = mixed.filter((v) => v.level !== level);
  const pool = rest.length ? own.flatMap((v, i) => (rest[i] ? [v, rest[i]] : [v])) : own;
  const topics = shuffle(topicQuestions(levels), rng).slice(0, 4).map((q) => ({ ...q, options: shuffle(q.options, rng) }));
  const out: Question[] = [...topics];
  for (const [i, v] of pool.entries()) {
    if (out.length >= size) break;
    const aux = i % 4 === 1 && !isThing(v) ? auxQuestion(v) : null;
    if (v.impersonal || (isThing(v) && i % 4 === 1)) out.push(kindQuestion(v));
    else if (aux) out.push({ ...aux, options: shuffle(aux.options, rng) });
    else if (i % 4 === 3) out.push(kindQuestion(v));
    else out.push(formQuestion(v, rng));
  }
  return shuffle(out, rng);
}

/** Modismos: se ve el original y se elige el equivalente español. */
export function buildIdioms(level: Level, rng: Rng = Math.random, size = 10): Question[] {
  const levels = upTo(level);
  const mixed = shuffle(IDIOMS.filter((x) => levels.includes(x.level)), rng);
  const chosen = [...mixed.filter((x) => x.level === level), ...mixed.filter((x) => x.level !== level)].slice(0, size);
  return shuffle(chosen, rng).map((x) => ({
    ask: `«${x.nl}»`,
    hint: '¿Cómo lo dirías en español?',
    options: shuffle([x.es, ...shuffle(IDIOMS.filter((o) => o.id !== x.id), rng).slice(0, 2).map((o) => o.es)], rng),
    answer: x.es,
    why: `Palabra por palabra: «${x.literal}». ${x.use}`,
    say: x.nl,
  }));
}

type Kind = Exclude<WordClass, 'verbo'>;
const KINDS = CLASSES.filter((k): k is Kind => k !== 'verbo');
const KIND_NAME: Record<WordClass, string> = {
  sustantivo: 'Un sustantivo', adjetivo: 'Un adjetivo', determinante: 'Un determinante', pronombre: 'Un pronombre', verbo: 'Un verbo',
  adverbio: 'Un adverbio', 'preposición': 'Una preposición', 'conjunción': 'Una conjunción', 'interjección': 'Una interjección',
};
const tokens = (s: string) => {
  const all = s.toLowerCase().split(/[^\p{L}]+/u).filter(Boolean);
  const strong = all.filter((x) => !/^(el|la|los|las|con|de|en|palabras|formal|het|der|die|das|informal|énfasis)$/.test(x));
  return strong.length ? strong : all;
};
/** Dos palabras que comparten traducción no pueden ser opciones de la misma pregunta. */
const clash = (a: Word, b: Word) => a.nl === b.nl || tokens(a.es).some((x) => tokens(b.es).includes(x));

/** Significado de las palabras de una clase o, sin clase, reconocer de qué tipo es cada una. */
export function buildClasses(level: Level, kind?: WordClass, rng: Rng = Math.random, size = 12): Question[] {
  const levels = upTo(level);
  const known = (list: Word[]) => list.filter((w) => levels.includes(w.level));
  if (kind && kind !== 'verbo') {
    const all = WORDS_BY_CLASS[kind];
    const mixed = shuffle(known(all), rng);
    const chosen = [...mixed.filter((w) => w.level === level), ...mixed.filter((w) => w.level !== level)].slice(0, size);
    return shuffle(chosen, rng).map((w) => {
      const others: Word[] = [];
      // Primero, palabras ya vistas; si no bastan, del resto de la clase.
      for (const o of [...shuffle(mixed, rng), ...shuffle(all, rng)]) if (others.length < 2 && ![w, ...others].some((x) => clash(x, o))) others.push(o);
      return {
        ask: w.nl, hint: '¿Qué significa?', options: shuffle([w.es, ...others.map((o) => o.es)], rng), answer: w.es,
        why: w.example ? `${w.example.nl}: ${w.example.es}.` : `${w.nl}: ${w.es}.`, say: w.nl.replace(' … ', ', '),
      };
    });
  }
  // Por turnos entre clases, para que salgan todas.
  const pools = shuffle(KINDS, rng).map((k) => ({ k: k as WordClass, list: shuffle(known(WORDS_BY_CLASS[k]).filter((w) => w.example), rng) }));
  const verbs = shuffle(VERBS.filter((v) => levels.includes(v.level)), rng).map((v): Word => ({ nl: nameOf(v), es: v.es, level: v.level }));
  pools.push({ k: 'verbo', list: verbs });
  return shuffle(Array.from({ length: size }, (_, i) => {
    const { k, list } = pools[i % pools.length];
    const w = list[Math.floor(i / pools.length)];
    return {
      ask: `«${w.nl}», ¿qué tipo de palabra es?`, es: w.es, hint: w.example ? `${w.example.nl} (${w.example.es})` : undefined,
      options: shuffle([KIND_NAME[k], ...shuffle(CLASSES.filter((x) => x !== k), rng).slice(0, 2).map((x) => KIND_NAME[x])], rng),
      answer: KIND_NAME[k], why: CLASS_INFO[k].what, say: w.example?.nl ?? w.nl,
    };
  }), rng);
}

export const buildPlacement = (rng: Rng = Math.random): LevelQuestion[] =>
  LEVELS.flatMap((l) => PLACEMENT.filter((x) => x.level === l)).map((x) => ({ ...x, options: shuffle(x.options, rng) }));

/** Empiezas en el primer nivel en el que fallas más de una de cuatro. */
export function placementLevel(results: { level: Level; ok: boolean }[]): Level {
  return LEVELS.find((l) => results.filter((r) => r.level === l && r.ok).length < 3) ?? 'B2';
}

export const COUNTS = { verbs: VERBS.length, tenses: TENSES.length, structures: STRUCTURES.length };

export type { LevelQuestion, Question } from '../data/types.ts';
