import { info } from '../data/info.ts';
import type { Card } from './srs';
import { LEVELS, type Level } from './levels.ts';

export type Progress = {
  /** Mejor resultado por lección, de 0 a 1. */
  done: Record<string, number>;
  cards: Record<string, Card>;
  days: string[];
  /** Mejor simulacro de cada nivel: la nota de su parte más floja, de 0 a 1. */
  exams: Partial<Record<Level, number>>;
  /** Capítulos de la introducción ya vistos. */
  intro: string[];
  spoken: number;
  rate: number;
  level: Level;
  /** Reconocimiento de voz solo dentro del móvil, sin enviar audio a nadie. */
  localOnly: boolean;
  /** Modo silencio: se escribe en vez de hablar y nada suena solo. */
  quiet: boolean;
};

export const EMPTY: Progress = { done: {}, cards: {}, exams: {}, days: [], intro: [], spoken: 0, rate: 0.9, level: 'A0', localOnly: false, quiet: false };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown, min: number, max: number): v is number => typeof v === 'number' && v >= min && v <= max;

/** Lo guardado puede estar dañado o ser de otra versión: nos quedamos solo con lo que es válido. */
export function restore(raw: string | null): Progress {
  let data: unknown;
  try {
    data = JSON.parse(raw ?? '{}');
  } catch {
    return EMPTY;
  }
  if (!isObj(data)) return EMPTY;
  const keep = <T>(v: unknown, ok: (x: unknown) => x is T): Record<string, T> =>
    isObj(v) ? (Object.fromEntries(Object.entries(v).filter(([k, x]) => /^u\d+l\d+(-\d+)?$/.test(k) && ok(x))) as Record<string, T>) : {};
  return {
    done: keep(data.done, (x): x is number => num(x, 0, 1)),
    cards: keep(data.cards, (x): x is Card => isObj(x) && Number.isInteger(x.box) && num(x.box, 0, 5) && num(x.due, 0, 8.64e15)),
    exams: isObj(data.exams) ? Object.fromEntries(Object.entries(data.exams).filter(([k, x]) => LEVELS.includes(k as Level) && num(x, 0, 1))) : {},
    days: Array.isArray(data.days) ? data.days.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d)) : [],
    intro: Array.isArray(data.intro) ? data.intro.filter((d): d is string => typeof d === 'string' && /^i\d{1,2}$/.test(d)) : [],
    spoken: num(data.spoken, 0, 1e9) ? data.spoken : 0,
    rate: num(data.rate, 0.3, 1.5) ? data.rate : EMPTY.rate,
    level: LEVELS.includes(data.level as Level) ? (data.level as Level) : EMPTY.level,
    localOnly: data.localOnly === true,
    quiet: data.quiet === true,
  };
}

const MARK = info.mark;
/** Copia para guardar o pasar a otro móvil. No lleva datos personales. */
export const exportCopy = (p: Progress) => MARK + JSON.stringify({ done: p.done, cards: p.cards, exams: p.exams, days: p.days, intro: p.intro, spoken: p.spoken, level: p.level });

/** Lee una copia pegada por el usuario. Devuelve null si no es de esta app o no trae nada válido. */
export function importCopy(text: string): Progress | null {
  const at = text.indexOf(MARK);
  if (at < 0 || text.length > 500_000) return null;
  const p = restore(text.slice(at + MARK.length).trim());
  return Object.keys(p.done).length || Object.keys(p.cards).length || p.days.length ? p : null;
}
