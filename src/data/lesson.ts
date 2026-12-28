import type { Level } from '../lib/levels.ts';

type RawPhrase = [nl: string, es: string, pron: string, tip?: string];

export type Phrase = { id: string; nl: string; es: string; pron: string; tip?: string };
export type DialogueLine = { who: 'otro' | 'tu'; nl: string; es: string };
export type Lesson = {
  id: string;
  title: string;
  goal: string;
  phrases: Phrase[];
  /** Lección de vocabulario: palabras sueltas con su artículo. */
  words?: boolean;
  dialogue: { scene: string; lines: DialogueLine[] };
};
export type Unit = { id: string; level: Level; title: string; lessons: Lesson[] };

export const lesson = (
  id: string,
  title: string,
  goal: string,
  phrases: RawPhrase[],
  scene: string,
  lines: [who: 'otro' | 'tu', nl: string, es: string][],
): Lesson => ({
  id,
  title,
  goal,
  phrases: phrases.map(([nl, es, pron, tip], i) => ({ id: `${id}-${i}`, nl, es, pron, tip })),
  dialogue: { scene, lines: lines.map(([who, nl, es]) => ({ who, nl, es })) },
});
