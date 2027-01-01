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

/** Lo que da la vuelta a la frase. Sin esa palabra se entiende lo contrario, por bien que suene el resto. */
const NOT = {
  nl: /^(niet|geen|nooit)$/, de: /^(nicht|nie|kein(e[nmrs]?)?)$/, pt: /^(nao|nunca)$/, pl: /^(nie|nigdy)$/, ru: /^(не|нет|никогда|ni|nit)$/,
  en: /^(not|never|cannot|(ai|ca|could|did|do|does|had|has|have|is|are|must|need|should|was|were|wo|would)nt)$/,
}[info.base] ?? /^$/;
/** Casi iguales a una negación, pero dicen lo contrario: «een» y «geen», «can» y «can't». */
const YES = { nl: /^een$/, de: /^eine?[nmrs]?$/, en: /^(can|could|did|do|does|had|has|have|is|are|must|need|should|was|were|would)$/ }[info.base] ?? /^$/;

function scoreOne(target: string, heard: string): Score {
  const shown = target.split(/\s+/).filter(Boolean);
  const plain = shown.map((s) => normalize(s).join(''));
  // Los puntos suspensivos y las rayas no se dicen.
  const at = plain.flatMap((w, i) => (w ? [i] : []));
  const want = at.map((i) => plain[i]);
  const got = normalize(heard);
  const n = want.length;
  const m = got.length;

  // Alineación que maximiza el parecido conservando el orden de las palabras.
  // Los reconocedores separan palabras unidas («goede morgen») y al revés: por eso un paso puede juntar hasta tres.
  type Step = { score: number; i: number; j: number; credit: number };
  const best: Step[][] = Array.from({ length: n + 1 }, () => Array.from({ length: m + 1 }, () => ({ score: 0, i: 0, j: 0, credit: 0 })));
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      const from = (di: number, dj: number, c: number): Step => ({ score: best[i - di][j - dj].score + c * di, i: di, j: dj, credit: c });
      const steps = [
        ...(i ? [from(1, 0, 0)] : []),
        ...(j ? [from(0, 1, 0)] : []),
        ...(i && j ? [from(1, 1, credit(want[i - 1], got[j - 1]))] : []),
        ...JOINS.filter(([di, dj]) => di <= i && dj <= j).map(([di, dj]) => {
          const [a, b] = [want.slice(i - di, i), got.slice(j - dj, j)];
          const gap = distance(a.join(''), b.join(''));
          // Si falta tanto como mide la palabra más corta, no está pegada: no se ha dicho.
          const close = gap < Math.min(...[...a, ...b].map((x) => x.length));
          const s = 1 - gap / Math.max(a.join('').length, b.join('').length);
          // Una palabra partida admite una letra mal oída. Dos pegadas, menos: «der Mieter» no es «Vermieter».
          return from(di, dj, close && (s >= 0.9 || (di === 1 && gap === 1)) ? s : 0);
        }),
      ];
      if (steps.length) best[i][j] = steps.reduce((a, b) => (b.score > a.score ? b : a));
    }
  }
  const match = new Array<number>(n).fill(0);
  let extra = m - n;
  let opposite = false;
  for (let i = n, j = m; i > 0 || j > 0; ) {
    const step = best[i][j];
    const [w, g] = [want[i - 1] ?? '', got[j - 1] ?? ''];
    if (step.credit) {
      for (let k = 1; k <= step.i; k++) match[i - k] = step.credit;
      extra -= step.j - step.i;
      if (step.i === 1 && step.j === 1 && ((NOT.test(w) && YES.test(g)) || (YES.test(w) && NOT.test(g)))) opposite = true;
    } else if ((step.i && NOT.test(w)) || (step.j && NOT.test(g))) opposite = true;
    i -= step.i;
    j -= step.j;
  }

  const letters = want.reduce((sum, w) => sum + w.length, 0) || 1;
  const hit = want.reduce((sum, w, i) => sum + w.length * match[i], 0) / letters;
  const value = Math.max(0, hit - Math.max(0, extra) * 0.05);
  const words = shown.map((word): WordResult => ({ word, state: 'bien' }));
  at.forEach((i, k) => { words[i].state = match[k] >= 0.85 ? 'bien' : match[k] > 0 ? 'casi' : 'falta'; });
  return { value: opposite ? Math.min(value, PASS - 0.01) : value, words };
}

/** Cuántas palabras del original y de lo oído se pueden leer como una sola. */
const JOINS = [[1, 2], [2, 1], [1, 3], [3, 1]];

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
