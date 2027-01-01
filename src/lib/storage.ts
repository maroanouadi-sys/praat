import { info } from '../data/info.ts';
import type { Card } from './srs';
import { LEVELS, type Level } from './levels.ts';
import { inspect, seal } from './vault.ts';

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

/** El repaso más lejano son 30 días. Más allá, es que el reloj del móvil estuvo mal: esa frase no volvería nunca. */
const MAX_GAP = 31 * 86_400_000;
/** Un día que existe y que no está en el futuro (con un día de margen por los husos horarios). */
const isDay = (v: unknown, now: number) => {
  if (typeof v !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(v)) return false;
  const t = Date.parse(v);
  return t <= now + 86_400_000 && new Date(t).toISOString().startsWith(v);
};

/** Lo guardado puede estar dañado o ser de otra versión: nos quedamos solo con lo que es válido. */
export function restore(raw: string | null, now = Date.now()): Progress {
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
    cards: Object.fromEntries(Object.entries(keep(data.cards, (x): x is Card => isObj(x) && Number.isInteger(x.box) && num(x.box, 0, 5) && num(x.due, 0, 8.64e15)))
      .map(([id, { box, due }]) => [id, { box, due: Math.min(due, now + MAX_GAP) }])),
    exams: isObj(data.exams) ? Object.fromEntries(Object.entries(data.exams).filter(([k, x]) => LEVELS.includes(k as Level) && num(x, 0, 1))) : {},
    days: Array.isArray(data.days) ? [...new Set(data.days.filter((d): d is string => isDay(d, now)))] : [],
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
export const exportCopy = (p: Progress) => MARK + seal({ done: p.done, cards: p.cards, exams: p.exams, days: p.days, intro: p.intro, spoken: p.spoken, level: p.level });

/** Lee una copia pegada por el usuario. Devuelve null si no es de esta app o no trae nada válido. */
export function importCopy(text: string): Progress | null {
  const at = text.indexOf(MARK);
  if (at < 0 || text.length > 500_000) return null;
  // Al pegarla puede venir con texto detrás. Si falta un trozo o se ha cambiado algo, la huella no coincide.
  const body = text.slice(at + MARK.length);
  const raw = body.match(/^[^]*?"suma":"[0-9a-f]{8}"}/)?.[0].trim() ?? body.slice(0, body.lastIndexOf('}') + 1).trim();
  if (!['sano', 'antiguo'].includes(inspect(raw))) return null;
  const p = restore(raw);
  return Object.keys(p.done).length || Object.keys(p.cards).length || Object.keys(p.exams).length || p.days.length || p.intro.length ? p : null;
}
