import { ORDER } from '../data/classes.ts';
import type { Cls } from './parse.ts';
import { STAGES } from './quiz.ts';

/** Todo lo que guarda la app: estrellas y ajustes. Nada sobre quién juega. */
export type Save = { stars: Record<string, number>; slow: boolean; all: boolean; day: string; today: number };
export const EMPTY: Save = { stars: {}, slow: true, all: false, day: '', today: 0 };

/** Todas las paradas del camino, en orden: cinco etapas y un reto por mundo. */
export const PATH: string[] = ORDER.flatMap((c) => [...STAGES.filter((s) => s.c === c).map((s) => s.id), `${c}!`]);

export function restore(raw: string | null): Save {
  try {
    const d = JSON.parse(raw ?? '{}') as Partial<Save> | null;
    if (typeof d !== 'object' || !d) return EMPTY;
    const stars = Object.fromEntries(Object.entries(d.stars ?? {}).filter(([k, v]) => PATH.includes(k) && [1, 2, 3].includes(v)));
    return {
      stars, slow: d.slow !== false, all: d.all === true,
      day: typeof d.day === 'string' && /^\d{4}-\d\d-\d\d$/.test(d.day) ? d.day : '',
      today: Number.isInteger(d.today) && d.today! >= 0 ? d.today! : 0,
    };
  } catch {
    return EMPTY;
  }
}

export const isOpen = (s: Save, id: string) => s.all || !!s.stars[id] || PATH.indexOf(id) === 0 || !!s.stars[PATH[PATH.indexOf(id) - 1]];
export const nextStop = (s: Save) => PATH.find((id) => !s.stars[id]);
/** Etapas con las que se puede jugar libremente: las hechas o, al empezar, la primera. */
export const played = (s: Save) => {
  const done = STAGES.filter((x) => s.stars[x.id]);
  return done.length ? done : STAGES.slice(0, 1);
};
export const friends = (s: Save): Cls[] => ORDER.filter((c) => s.stars[`${c}!`]);

const localDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function finish(s: Save, id: string, stars: number, now = new Date()): Save {
  const day = localDay(now);
  const fresh = !s.stars[id];
  return { ...s, stars: { ...s.stars, [id]: Math.max(stars, s.stars[id] ?? 0) }, day, today: (s.day === day ? s.today : 0) + (fresh ? 1 : 0) };
}
