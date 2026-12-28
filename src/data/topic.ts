import type { Level } from '../lib/levels.ts';
import type { LevelQuestion } from './types.ts';

export type Pair = { es: string; nl: string };
/** `wrong` es el calco típico del español; `right`, lo correcto. */
/** `es` es lo que se quería decir: la traducción de `right`. */
export type Mistake = { wrong: string; right: string; es: string };
export type Topic = {
  id: string; level: Level; title: string;
  es: string; nl: string;
  how: string; examples: Pair[]; mistake?: Mistake;
};

export const p = (es: string, nl: string): Pair => ({ es, nl });
export const m = (wrong: string, right: string, es: string): Mistake => ({ wrong, right, es });

/** Pregunta de la prueba de nivel. */
export const placement = (level: Level, ask: string, answer: string, wrong: [string, string], why: string): LevelQuestion => ({ level, ask, answer, options: [answer, ...wrong], why });
