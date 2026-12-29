import type { Cls } from '../lib/parse.ts';

export type Info = { name: string; many: string; en: string; hero: string; color: string; dark: string; job: string; hello: string };

/** Los nueve Palabros: uno por cada tipo de palabra, siempre con el mismo color. */
export const CLASSES: Record<Cls, Info> = {
  n: { name: 'sustantivo', many: 'Sustantivos', en: 'nouns', hero: 'Nombrón', color: '#5AB0FF', dark: '#1F6FC4', job: 'Pone nombre a todo', hello: '¡Soy Nombrón! Pongo nombre a todo lo que veo.' },
  d: { name: 'determinante', many: 'Determinantes', en: 'determiners', hero: 'Dedín', color: '#FFA63D', dark: '#C46A00', job: 'Señala y cuenta', hello: '¡Soy Dedín! Voy delante de Nombrón y señalo: este, aquel, dos…' },
  a: { name: 'adjetivo', many: 'Adjetivos', en: 'adjectives', hero: 'Pintón', color: '#FF8CC0', dark: '#C93A7E', job: 'Dice cómo son las cosas', hello: '¡Soy Pintón! Pinto las cosas: rojas, grandes, divertidas…' },
  v: { name: 'verbo', many: 'Verbos', en: 'verbs', hero: 'Brincón', color: '#FF7466', dark: '#BF2F22', job: 'Es la acción', hello: '¡Soy Brincón! No paro: corro, salto, como, duermo…' },
  p: { name: 'pronombre', many: 'Pronombres', en: 'pronouns', hero: 'Copión', color: '#B99AFF', dark: '#6B43CC', job: 'Sustituye a un nombre', hello: 'Soy Copión. Cuando Nombrón se cansa, me pongo su máscara.' },
  i: { name: 'preposición', many: 'Preposiciones', en: 'prepositions', hero: 'Cajín', color: '#3CCFC0', dark: '#0B7F74', job: 'Coloca las cosas', hello: '¡Soy Cajín! Digo si algo está dentro, encima o debajo.' },
  r: { name: 'adverbio', many: 'Adverbios', en: 'adverbs', hero: 'Tictac', color: '#FFD23F', dark: '#A87900', job: 'Dice cómo, cuándo y dónde', hello: '¡Soy Tictac! Digo cómo, cuándo y dónde pasa todo.' },
  c: { name: 'conjunción', many: 'Conjunciones', en: 'conjunctions', hero: 'Pegote', color: '#8BD84F', dark: '#3F8512', job: 'Une palabras', hello: 'Soy Pegote. Pego palabras y frases: y, o, pero, porque…' },
  x: { name: 'interjección', many: 'Interjecciones', en: 'interjections', hero: 'Gritón', color: '#E6E0D2', dark: '#6B6250', job: 'Expresa y saluda', hello: '¡¡HOLA!! ¡Soy Gritón! ¡Ay! ¡Hala! ¡Hurra!' },
};
export const ORDER: Cls[] = ['n', 'd', 'a', 'v', 'p', 'i', 'r', 'c', 'x'];
