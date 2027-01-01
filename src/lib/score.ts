import { info } from '../data/info.ts';

/** Compara lo que ha entendido el reconocedor con la frase objetivo, palabra por palabra. */
export type WordResult = { word: string; state: 'bien' | 'casi' | 'falta' };
export type Score = { value: number; words: WordResult[] };

export const PASS = 0.8;
export const ALMOST = 0.5;

export function normalize(text: string): string[] {
  const flat = text
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/ł/g, 'l')
    .split(/\s+/)
    .map((t) => {
      const bare = t.replace(/[.,!?]+$/, '');
      return info.numbers[bare.replace('.', ':')] ?? bare;
    })
    .join(' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zа-я0-9\s]/g, '');
  return info.tidy(flat).split(/\s+/).filter(Boolean);
}

export function distance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

const similarity = (a: string, b: string) => 1 - distance(a, b) / Math.max(a.length, b.length, 1);

function scoreOne(target: string, heard: string): Score {
  const shown = target.split(/\s+/).filter(Boolean);
  const want = shown.map((s) => normalize(s).join(''));
  const got = normalize(heard);
  const n = want.length;
  const m = got.length;

  // El neerlandés y el alemán unen palabras y los reconocedores las separan («goede morgen»):
  // si junto suena casi igual, vale.
  if (m !== n) {
    const joined = similarity(want.join(''), got.join(''));
    if (joined >= 0.9) return { value: joined, words: shown.map((word) => ({ word, state: 'bien' })) };
  }

  // Alineación que maximiza el parecido conservando el orden de las palabras.
  const best = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      best[i][j] = Math.max(best[i - 1][j], best[i][j - 1], best[i - 1][j - 1] + credit(want[i - 1], got[j - 1]));
    }
  }
  const match = new Array<number>(n).fill(0);
  for (let i = n, j = m; i > 0 && j > 0; ) {
    if (best[i][j] === best[i - 1][j]) i--;
    else if (best[i][j] === best[i][j - 1]) j--;
    else {
      match[i - 1] = credit(want[i - 1], got[j - 1]);
      i--;
      j--;
    }
  }

  const letters = want.reduce((sum, w) => sum + w.length, 0) || 1;
  const hit = want.reduce((sum, w, i) => sum + w.length * match[i], 0) / letters;
  const extra = Math.max(0, m - n) * 0.05;
  return {
    value: Math.max(0, hit - extra),
    words: shown.map((word, i) => ({
      word,
      state: match[i] >= 0.85 ? 'bien' : match[i] > 0 ? 'casi' : 'falta',
    })),
  };
}

/** Un parecido por debajo de la mitad es otra palabra, no un intento. */
function credit(a: string, b: string): number {
  const s = similarity(a, b);
  // En palabras muy cortas una letra lo cambia todo: «oog» no es «oor».
  if (s < 1 && Math.max(a.length, b.length) <= 3) return s >= 0.5 ? 0.5 : 0;
  return s >= 0.5 ? s : 0;
}

/** Las maneras más comunes de escribir ruso con letras latinas, reducidas a una. */
const loose = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').replace(/shsh|shch|sch/g, 'x').replace(/zh|sh/g, 'x').replace(/kh|h/g, (m, i: number, all: string) => (all[i - 1] === 'c' ? m : 'j'))
  .replace(/gu(?=[ei])/g, 'g').replace(/v/g, 'b').replace(/z/g, 's').replace(/y|ñ/g, (m) => (m === 'y' ? 'i' : 'n')).replace(/ie|ii/g, 'i').replace(/e/g, 'i').replace(/o/g, 'a').replace(/aa/g, 'a');

/** El reconocedor da varias hipótesis: nos quedamos con la que más favorece al alumno. */
export function score(target: string, hypotheses: string[]): Score {
  const typed = info.latin && hypotheses.some((h) => h.trim()) && !hypotheses.some((h) => /[а-яё]/i.test(h)) ? info.latin(target) : null;
  // Escrito con letras latinas: «spasibo» vale por «спасибо». Se compara a grandes rasgos y se enseña la palabra original.
  if (typed) {
    const shown = target.split(/\s+/).filter(Boolean);
    return typed.map((t) => {
      const s = hypotheses.map((h) => scoreOne(loose(t), loose(h))).reduce((a, b) => (b.value > a.value ? b : a));
      return { value: s.value, words: shown.map((word, i) => ({ word, state: s.words[i]?.state ?? 'bien' })) };
    }).reduce((a, b) => (b.value > a.value ? b : a));
  }
  return hypotheses
    .flatMap((h) => (info.alt ? [h, info.alt(h)] : [h]))
    .map((h) => scoreOne(target, h))
    .reduce((a, b) => (b.value > a.value ? b : a), scoreOne(target, ''));
}
