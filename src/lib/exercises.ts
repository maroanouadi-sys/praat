import type { DialogueLine, Lesson, Phrase } from '../data/course';
import type { Frame } from '../data/frames';

export type Exercise =
  | { kind: 'repetir'; phrase: Phrase }
  | { kind: 'escuchar'; phrase: Phrase; options: string[] }
  | { kind: 'ordenar'; phrase: Phrase; tiles: string[] }
  | { kind: 'recordar'; phrase: Phrase }
  | { kind: 'dialogo'; scene: string; lines: DialogueLine[] };

type Rng = () => number;

export function shuffle<T>(items: T[], rng: Rng = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Sin signos: una raya o unos puntos suspensivos sueltos no son una ficha. */
const words = (p: Phrase) => p.nl.replace(/[?!,.]/g, '').split(' ').filter((w) => /[\p{L}\d]/u.test(w));

function listen(phrase: Phrase, pool: Phrase[], rng: Rng): Exercise {
  const others = shuffle(pool.filter((p) => p.es !== phrase.es), rng).slice(0, 2);
  return { kind: 'escuchar', phrase, options: shuffle([phrase.es, ...others.map((p) => p.es)], rng) };
}

function order(phrase: Phrase, rng: Rng): Exercise {
  const right = words(phrase);
  let tiles = shuffle(right, rng);
  // Nunca entregamos la frase ya resuelta.
  if (tiles.join(' ') === right.join(' ')) tiles = [...right.slice(1), right[0]];
  return { kind: 'ordenar', phrase, tiles };
}

/**
 * Primero se oye y se repite; poco después se recupera de memoria.
 * Termina con un diálogo para usar las frases en contexto.
 */
export function buildLesson(lesson: Lesson, rng: Rng = Math.random): Exercise[] {
  const out: Exercise[] = [];
  const p = lesson.phrases;
  // Con palabras sueltas, grupos de tres: la lección tiene más elementos y no debe hacerse larga.
  const size = lesson.words ? 3 : 2;
  const longest = [...p].sort((a, b) => words(b).length - words(a).length).slice(0, 2);
  for (let i = 0; i < p.length; i += size) {
    const pair = p.slice(i, i + size);
    pair.forEach((phrase) => out.push({ kind: 'repetir', phrase }));
    out.push(listen(pair[0], p, rng));
    pair.filter((x) => longest.includes(x) && words(x).length > 2).forEach((x) => out.push(order(x, rng)));
    pair.slice(1).forEach((phrase) => out.push({ kind: 'recordar', phrase }));
  }
  out.push({ kind: 'dialogo', scene: lesson.dialogue.scene, lines: lesson.dialogue.lines });
  return out;
}

export function buildReview(due: Phrase[]): Exercise[] {
  return due.slice(0, 12).map((phrase) => ({ kind: 'recordar', phrase }));
}

/** «A el» y «de el» se juntan delante del artículo; «él» y los nombres propios («de El Cairo») no cambian. */
export const contract = (es: string) => es.replace(/(?<!\p{L})(a|de) el(?!\p{L})/giu, (all, w: string) => (all.endsWith('el') ? w + 'l' : all));

const fill = (frame: Frame, i: number): Phrase => {
  const [nl, es] = frame.slots[i];
  return { id: `${frame.id}-${i}`, nl: frame.nl.replace('{x}', nl), es: contract(frame.es.replace('{x}', es)), pron: '', tip: frame.tip };
};

/** Frases por bloques: se oye un modelo y se construyen otras tres cambiando la pieza. */
export function buildDrill(frames: Frame[], rng: Rng = Math.random): Exercise[] {
  return shuffle(frames, rng).slice(0, 3).flatMap((frame) => {
    const [model, ...rest] = shuffle(frame.slots.map((_, i) => i), rng).slice(0, 4).map((i) => fill(frame, i));
    return [{ kind: 'repetir' as const, phrase: model }, ...rest.map((phrase) => ({ kind: 'recordar' as const, phrase }))];
  });
}

export function isOrderRight(phrase: Phrase, picked: string[]): boolean {
  return picked.join(' ') === words(phrase).join(' ');
}
