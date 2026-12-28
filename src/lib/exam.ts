import type { Choice, Exam, Open } from '../data/exams.ts';
import { shuffle } from './exercises.ts';

/** Nota mínima en cada parte del simulacro. */
export const EXAM_PASS = 0.6;

export type Part = 'leer' | 'escuchar' | 'hablar' | 'escribir';
export const PARTS: { id: Part; title: string }[] = [
  { id: 'leer', title: 'Leer' }, { id: 'escuchar', title: 'Escuchar' }, { id: 'hablar', title: 'Hablar' }, { id: 'escribir', title: 'Escribir' },
];

export type ExamItem =
  | { part: 'leer'; title: string; text: string; q: Choice; options: string[] }
  | { part: 'escuchar'; text: string; q: Choice; options: string[] }
  | { part: 'hablar' | 'escribir'; open: Open };

export function buildExam(e: Exam, rng: () => number = Math.random): ExamItem[] {
  const mix = (q: Choice) => ({ q, options: shuffle([...q.options], rng) });
  return [
    ...e.reading.flatMap((r) => r.qs.map((q) => ({ part: 'leer' as const, title: r.title, text: r.text, ...mix(q) }))),
    ...e.listening.map((l) => ({ part: 'escuchar' as const, text: l.text, ...mix(l.q) })),
    ...e.speaking.map((open) => ({ part: 'hablar' as const, open })),
    ...e.writing.map((open) => ({ part: 'escribir' as const, open })),
  ];
}

/** Nota de cada parte, de 0 a 1, y la más floja: hay que aprobarlas todas. */
export function gradeExam(items: ExamItem[], points: number[]) {
  const parts = PARTS.map(({ id, title }) => {
    const mine = items.map((x, i) => ({ x, p: points[i] ?? 0 })).filter(({ x }) => x.part === id);
    return { id, title, score: mine.reduce((n, { p }) => n + p, 0) / mine.length };
  });
  return { parts, weakest: Math.min(...parts.map((p) => p.score)) };
}
