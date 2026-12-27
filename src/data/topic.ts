import type { Level } from '../lib/levels.ts';

export type Pair = { es: string; nl: string };
/** `wrong` es el calco típico del español; `right`, lo correcto. */
/** `es` hace falta cuando `wrong` es gramatical pero significa otra cosa. */
export type Mistake = { wrong: string; right: string; es?: string };
export type Topic = {
  id: string; level: Level; title: string;
  es: string; nl: string;
  how: string; examples: Pair[]; mistake?: Mistake;
};

export const p = (es: string, nl: string): Pair => ({ es, nl });
export const m = (wrong: string, right: string, es?: string): Mistake => ({ wrong, right, es });
