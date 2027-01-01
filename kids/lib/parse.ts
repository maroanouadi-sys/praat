export type Cls = 'n' | 'd' | 'a' | 'v' | 'p' | 'i' | 'r' | 'c' | 'x';
/** Trozo de frase. Sin clase es un signo de puntuación. */
export type Tok = { t: string; c?: Cls };
export type Pair = { en: Tok[]; es: Tok[] };
export type Word = { en: string; es: string; pic: string; c: Cls };
export type Ask = { ask: string; options: string[]; answer: string };
export type Stage = { id: string; c: Cls; title: string; topic: string; tips: (Pair & { text: string })[]; words: Word[]; lines: Pair[]; asks: Ask[] };
export type World = { c: Cls; stages: Stage[] };

const toks = (s: string): Tok[] => s.split(/\s+/).map((w) => {
  const m = w.match(/^(.+)\/([ndavpircx])$/);
  if (m) return { t: m[1].replace(/_/g, ' '), c: m[2] as Cls };
  if (!/^[.,!?¡¿]$/.test(w)) throw new Error(`Falta la clase de «${w}» en «${s}»`);
  return { t: w };
});

export function parseWorlds(text: string): World[] {
  const worlds: World[] = [];
  for (const line of text.split('\n')) {
    const mark = line.slice(0, 2);
    const cut = (from: number) => line.slice(from).split('|').map((x) => x.trim());
    const world = worlds[worlds.length - 1];
    const stage = world?.stages[world.stages.length - 1];
    if (!line.trim()) continue;
    if (mark === '==') worlds.push({ c: line.slice(3).trim() as Cls, stages: [] });
    else if (mark === '# ') {
      const [title, topic] = cut(2);
      world.stages.push({ id: world.c + (world.stages.length + 1), c: world.c, title, topic, tips: [], words: [], lines: [], asks: [] });
    } else if (mark === '! ') {
      const [text2, es, en] = cut(2);
      stage.tips.push({ text: text2, es: toks(es), en: toks(en) });
    } else if (mark === '> ') {
      const [en, es] = cut(2);
      stage.lines.push({ en: toks(en), es: toks(es) });
    } else if (mark === '? ') {
      const [ask, answer, ...rest] = cut(2);
      stage.asks.push({ ask, answer, options: [answer, ...rest] });
    } else {
      const [en, es, pic, c] = cut(0);
      stage.words.push({ en, es, pic, c: (c as Cls) || stage.c });
    }
  }
  return worlds;
}

/** Junta los trozos como se escriben: sin espacio antes de un punto ni después de «¿». */
export const text = (list: Tok[]) => list.map((k, i) => (i && !/^[.,!?]$/.test(k.t) && !/^[¡¿]$/.test(list[i - 1].t) ? ' ' : '') + k.t).join('');

/** Cada palabra con los signos que la tocan, para que un punto no salte solo a la línea siguiente. «i» es su sitio en la frase. */
export const chunks = (list: Tok[]) => {
  const out: { k: Tok; i: number; before: string; after: string }[] = [];
  let before = '';
  list.forEach((k, i) => {
    if (k.c) { out.push({ k, i, before, after: '' }); before = ''; } else if (/^[¡¿]$/.test(k.t) || !out.length) before += k.t;
    else out[out.length - 1].after += k.t;
  });
  return out;
};
