/** Compara lo que ha entendido el reconocedor con la frase objetivo, palabra por palabra. */
export type WordResult = { word: string; state: 'bien' | 'casi' | 'falta' };
export type Score = { value: number; words: WordResult[] };

export const PASS = 0.8;
export const ALMOST = 0.5;

// Los reconocedores suelen devolver cifras ("10 uur"), así que las pasamos a palabras.
const NUMBERS: Record<string, string> = {
  '1': 'een', '2': 'twee', '3': 'drie', '4': 'vier', '5': 'vijf', '6': 'zes', '7': 'zeven',
  '8': 'acht', '9': 'negen', '10': 'tien', '11': 'elf', '12': 'twaalf', '30': 'dertig', '0': 'nul', '06': 'nul zes', '€5': 'vijf euro',
  '7:30': 'half acht', '07:30': 'half acht', '9:00': 'negen uur', '09:00': 'negen uur', '10:00': 'tien uur',
};

export function normalize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/\s+/)
    .map((t) => {
      const bare = t.replace(/[.,!?]+$/, '');
      return NUMBERS[bare.replace('.', ':')] ?? bare;
    })
    .join(' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    // «negen uur uur»: la hora en cifras ya incluye «uur».
    .replace(/\buur uur\b/g, 'uur')
    .split(/\s+/)
    .filter(Boolean);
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

  // El neerlandés une palabras y los reconocedores las separan («goede morgen»):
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

/** El reconocedor da varias hipótesis: nos quedamos con la que más favorece al alumno. */
export function score(target: string, hypotheses: string[]): Score {
  return hypotheses
    .map((h) => scoreOne(target, h))
    .reduce((a, b) => (b.value > a.value ? b : a), scoreOne(target, ''));
}
