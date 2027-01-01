import type { Level } from '../lib/levels.ts';
import { LEVELS } from '../lib/levels.ts';
import { lesson, type Lesson, type Phrase, type Unit } from './lesson.ts';
import type { Topic } from './topic.ts';
import type { Chapter, Exam, Choice, Frame, Idiom, Open, Sound, Word } from './types.ts';

/**
 * Formato de texto para escribir temario sin repetir comillas ni corchetes.
 * Cada línea es un elemento y «|» separa sus campos.
 */
const lines = (text: string) => text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//'));
const cells = (line: string) => line.split('|').map((x) => x.trim());

/**
 * Curso:
 *   == u1 | A0 | Título de la calle
 *   # Título | Objetivo          (lección)
 *   frase | español | pronunciación | consejo
 *   > Escena del diálogo
 *   < lo que dice la otra persona | español
 *   - lo que dices tú | español
 * Los ids salen de la posición: añade siempre al final para no mezclar el progreso guardado.
 */
export function parseUnits(text: string, words = false): Unit[] {
  const units: Unit[] = [];
  type Raw = { title: string; goal: string; phrases: [string, string, string, string?][]; scene: string; talk: ['otro' | 'tu', string, string][] };
  let raw: Raw | null = null;
  const close = () => {
    if (!raw) return;
    const unit = units[units.length - 1];
    const l: Lesson = lesson(`${unit.id}l${unit.lessons.length + 1}`, raw.title, raw.goal, raw.phrases, raw.scene, raw.talk);
    unit.lessons.push(words ? { ...l, words: true } : l);
    raw = null;
  };
  for (const line of lines(text)) {
    if (line.startsWith('==')) {
      close();
      const [id, level, title] = cells(line.slice(2));
      units.push({ id, level: level as Level, title, lessons: [] });
    } else if (line.startsWith('#')) {
      close();
      const [title, goal] = cells(line.slice(1));
      raw = { title, goal, phrases: [], scene: '', talk: [] };
    } else if (!raw) throw new Error(`Línea fuera de una lección: ${line}`);
    else if (line.startsWith('>')) raw.scene = line.slice(1).trim();
    else if (/^[<-] /.test(line)) {
      const [nl, es] = cells(line.slice(1));
      raw.talk.push([line[0] === '<' ? 'otro' : 'tu', nl, es]);
    } else {
      const [nl, es, pron = '', tip] = cells(line);
      raw.phrases.push([nl, es, pron, tip]);
    }
  }
  close();
  return units;
}

/** Rellena la pronunciación que falte. */
export const withPron = (units: Unit[], read: (text: string) => string): Unit[] => units.map((u) => ({ ...u, lessons: u.lessons.map((l) => ({ ...l, phrases: l.phrases.map((p) => ({ ...p, pron: p.pron || read(p.nl) })) })) }));

/**
 * Introducción:
 *   == i1 | Título | duración
 *   * Título | texto            (tarjeta)
 *   + original | explicación    (se toca para oírlo)
 *   ? pregunta | correcta | falsa | falsa | explicación | lo que suena
 */
export function parseIntro(text: string): Chapter[] {
  const out: Chapter[] = [];
  for (const line of lines(text)) {
    const steps = out[out.length - 1]?.steps;
    if (line.startsWith('==')) {
      const [id, title, time] = cells(line.slice(2));
      out.push({ id, title, time, steps: [] });
      continue;
    }
    const c = cells(line.slice(1));
    if (line[0] === '*') steps.push({ kind: 'card', title: c[0], text: c[1], items: [] });
    else if (line[0] === '?') steps.push({ kind: 'quiz', ask: c[0], options: [c[1], c[2], c[3]], why: c[4], say: c[5] });
    else {
      const card = steps[steps.length - 1];
      if (card?.kind !== 'card') throw new Error(`Línea fuera de una tarjeta: ${line}`);
      card.items.push({ nl: c[0], es: c[1] });
    }
  }
  return out;
}

/** En cada nivel se alternan las calles de conversación con las de vocabulario. */
export function weave(main: Unit[], vocab: Unit[]): Unit[] {
  return LEVELS.flatMap((level) => {
    const a = main.filter((u) => u.level === level);
    const b = vocab.filter((u) => u.level === level);
    return Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter(Boolean);
  });
}
export const lessonsOf = (course: Unit[]): Lesson[] => course.flatMap((u) => u.lessons);
export const phrasesOf = (lessons: Lesson[]): Phrase[] => lessons.flatMap((l) => l.phrases);

/** Ficha: id | nivel | título | español | equivalente | explicación | es = nl ; es = nl | mal => bien => español */
export const parseTopics = (text: string): Topic[] => lines(text).map((line) => {
  const [id, level, title, es, nl, how, ex, bad] = cells(line);
  const [wrong, right, meant] = (bad ?? '').split('=>').map((x) => x.trim());
  return {
    id, level: level as Level, title, es, nl, how,
    examples: ex.split(' ; ').map((e) => { const [a, b] = e.split('=').map((x) => x.trim()); return { es: a, nl: b }; }),
    mistake: right ? { wrong, right, es: meant } : undefined,
  };
});

/** Modismo: nivel | original | literal | español | uso | ejemplo | traducción */
export const parseIdioms = (text: string): Idiom[] => lines(text).map((line) => {
  const [level, nl, literal, es, use, a, b] = cells(line);
  return { id: nl, level: level as Level, nl, literal, es, use, example: { nl: a, es: b } };
});

/** Bloque: id | nivel | molde con {x} | español con {x} | consejo | pieza = español ; … */
export const parseFrames = (text: string): Frame[] => lines(text).map((line) => {
  const [id, level, nl, es, tip, slots] = cells(line);
  return { id, level: level as Level, nl, es, tip, slots: slots.split(';').map((s) => s.split('=').map((x) => x.trim()) as [string, string]) };
});

/** Sonido: id | letras | nombre | explicación | palabra = español = pronunciación ; … */
export const parseSounds = (text: string): Sound[] => lines(text).map((line) => {
  const [id, letters, name, how, words] = cells(line);
  return { id, letters, name, how, words: words.split(';').map((w) => { const [nl, es, pron] = w.split('=').map((x) => x.trim()); return { nl, es, pron }; }) };
});

/** Palabra: nivel | palabra | español | ejemplo | traducción */
export const parseWords = (text: string): Word[] => lines(text).map((line) => {
  const [level, nl, es, a, b] = cells(line);
  return { level: level as Level, nl, es, example: a ? { nl: a, es: b } : undefined };
});
/** Une las palabras propias de una clase con las del vocabulario por temas, sin repetir. */
export const mergeWords = (own: Word[], extra: Word[]) => [...own, ...extra.filter((x) => !own.some((o) => o.nl === x.nl))];
export const themed = (vocab: Unit[]): Word[] => vocab.flatMap((u) => u.lessons.flatMap((l) => l.phrases.map((p) => ({ nl: p.nl, es: p.es, level: u.level }))));

/**
 * Simulacro:
 *   == A1 | Qué examen real corresponde
 *   @ etiqueta | dirección oficial
 *   LEER título | texto (\n para saltos)     y debajo sus preguntas «?»
 *   OIR texto                                y debajo su pregunta «?»
 *   ? pregunta | correcta | falsa | falsa | explicación
 *   HABLAR pregunta | español | modelo
 *   ESCRIBIR pregunta | español | modelo
 */
export function parseExams(text: string): Exam[] {
  const out: Exam[] = [];
  const nl = (s: string) => s.replace(/\\n/g, '\n');
  let last: 'leer' | 'oir' = 'leer';
  for (const line of lines(text)) {
    const e = out[out.length - 1];
    const rest = (n: number) => cells(line.slice(n));
    if (line.startsWith('==')) {
      const [level, about] = rest(2);
      out.push({ level: level as Level, about, official: [], reading: [], listening: [], speaking: [], writing: [] });
    } else if (line.startsWith('@')) {
      const [label, url] = rest(1);
      e.official.push({ label, url });
    } else if (line.startsWith('LEER')) {
      const [title, body] = rest(4);
      e.reading.push({ title, text: nl(body), qs: [] });
      last = 'leer';
    } else if (line.startsWith('OIR')) {
      e.listening.push({ text: line.slice(3).trim(), q: null as unknown as Choice });
      last = 'oir';
    } else if (line.startsWith('?')) {
      const [ask, a, b, c, why] = rest(1);
      const q: Choice = { ask, options: [a, b, c], why };
      if (last === 'leer') e.reading[e.reading.length - 1].qs.push(q);
      else e.listening[e.listening.length - 1].q = q;
    } else {
      const speak = line.startsWith('HABLAR');
      const [ask, es, model] = rest(speak ? 6 : 8);
      const open: Open = { ask: nl(ask), es, model: nl(model) };
      (speak ? e.speaking : e.writing).push(open);
    }
  }
  return out;
}
