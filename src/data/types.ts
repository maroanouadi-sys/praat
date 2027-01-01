import type { Level } from '../lib/levels.ts';

/** En todos los paquetes, `nl` es el texto en el idioma que se aprende. */
export type Sound = {
  id: string;
  letters: string;
  name: string;
  how: string;
  words: { nl: string; es: string; pron: string }[];
};

/** `literal`: palabra por palabra. `es`: cómo lo diríamos en español. */
export type Idiom = { id: string; level: Level; nl: string; literal: string; es: string; use: string; example: { nl: string; es: string } };

/** Una estructura con un hueco {x}: cambiando la pieza se construyen frases propias. */
export type Frame = { id: string; level: Level; nl: string; es: string; tip: string; slots: [nl: string, es: string][] };

/** La primera opción es la correcta; se barajan al mostrarlas. */
export type Choice = { ask: string; options: [string, string, string]; why: string };
export type Open = { ask: string; es: string; model: string };
export type Official = { label: string; url: string };
/** Introducción: capítulos cortos con tarjetas y preguntas. */
export type IntroStep =
  | { kind: 'card'; title: string; text: string; items: { nl: string; es: string }[] }
  | { kind: 'quiz'; ask: string; options: [string, string, string]; why: string; say?: string };
export type Chapter = { id: string; title: string; time: string; steps: IntroStep[] };

export type Exam = {
  level: Level;
  reading: { title: string; text: string; qs: Choice[] }[];
  listening: { text: string; q: Choice }[];
  speaking: Open[];
  writing: Open[];
  /** Qué examen real corresponde a este nivel. */
  about: string;
  official: Official[];
};

export const CLASSES = ['sustantivo', 'adjetivo', 'determinante', 'pronombre', 'verbo', 'adverbio', 'preposición', 'conjunción', 'interjección'] as const;
export type WordClass = (typeof CLASSES)[number];
export type Word = { nl: string; es: string; level: Level; example?: { nl: string; es: string } };

export type ClassInfo = { title: string; nl: string; what: string; compare: string[]; mistake?: { wrong: string; right: string; es: string } };

export type Question = { ask: string; /** Lo que hay que decir, en español. */ es?: string; hint?: string; options: string[]; answer: string; why: string; say?: string };
export type LevelQuestion = Question & { level: Level };
export type Rng = () => number;

export type Row = { who: string; form: string };
export type Tense = { id: string; nl: string; es: string; spanish: string; rows: Row[] };
export type FilterInfo<V> = { value: string; label: string; about: string; test: (v: V) => boolean };

/** Lo que cambia de una app a otra fuera del temario. */
export type Info = {
  /** Nombre de la app y del idioma. */
  app: string; name: string; Name: string;
  /** Código para la voz y el reconocimiento. */
  lang: string; base: string;
  /** «voz neerlandesa». */
  voice: string;
  hello: string;
  key: string; mark: string;
  hints: { verb: string; word: string; idiom: string };
  /** Verbos cuyo sujeto es una cosa («cuesta») y el sujeto que se enseña. */
  things: string[];
  /** Los reconocedores devuelven cifras: se pasan a palabras antes de comparar. */
  numbers: Record<string, string>;
  tidy: (text: string) => string;
  /** Otra lectura válida de lo oído: «I am» por «I'm». */
  alt?: (text: string) => string;
  /** Pronunciación aproximada de cualquier texto, si la ortografía es difícil para un hispanohablante. */
  read?: (text: string) => string;
  /** Maneras de escribir el texto con letras latinas, para quien no tiene el teclado. */
  latin?: (text: string) => string[];
  can: Record<Level, string[]>;
  tutor: { variety: string; city: string; a2: string; b2: string };
  exam: string;
};
