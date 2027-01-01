/** Pronunciación aproximada para hispanohablantes. El polaco se lee por reglas; la tilde marca el acento. */
const TILDE: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', y: 'ý' };
const VOWEL = 'aeiouyąęó';
/** Cultismos con el acento una sílaba antes de lo normal. */
const EARLY = /^(muzyk[aięą]|polityk[aięą]|matematyk[aięą]|gramatyk[aięą]|fizyk[aięą]|klinik[aięą]|uniwersytet|logik[aięą]|publik[aięą]|okolic[ayęą]$|.*(liśmy|łyśmy|liście|łyście))$/;
const WOULD = /(.*[łlayio])(byśmy|byście|bym|byś|by)$/;
const SOFT: Record<string, string> = { s: 'sh', c: 'ch', z: 'zh', n: 'ñ', dz: 'dzh' };
const HARD: Record<string, string> = { szcz: 'shch', sz: 'sh', cz: 'ch', ch: 'j', h: 'j', rz: 'zh', 'ż': 'zh', 'ź': 'zh', 'ś': 'sh', 'ć': 'ch', 'ń': 'ñ', 'dź': 'dzh', 'dż': 'dzh', dz: 'dz', c: 'ts', w: 'v', 'ł': 'u' };
const MUTE: Record<string, string> = { b: 'p', d: 't', g: 'k', z: 's', w: 'f', 'ż': 'sh', rz: 'sh', 'ź': 'sh', dz: 'ts', 'dź': 'ch', 'dż': 'ch' };
const VOICELESS = /^(p|t|k|s|f|c|ch|h|sz|cz|ś|ć|szcz)$/;
const CONS = ['szcz', 'sz', 'cz', 'ch', 'rz', 'dź', 'dż', 'dz'];

type Part = { text: string; nucleus: boolean };

function word(w: string, next: string): string {
  const units: string[] = [];
  for (let i = 0; i < w.length;) {
    const two = CONS.find((c) => w.startsWith(c, i)) ?? w[i];
    units.push(two);
    i += two.length;
  }
  const isVowel = (u?: string) => !!u && u.length === 1 && VOWEL.includes(u);
  const parts: Part[] = [];
  units.forEach((u, i) => {
    const after = units[i + 1];
    const before = units[i - 1];
    const put = (text: string, nucleus = false) => parts.push({ text, nucleus });
    if (isVowel(u)) {
      // La «i» ante otra vocal solo ablanda la consonante.
      if (u === 'i' && isVowel(after)) return before && (SOFT[before] || before === 'l') ? undefined : put(before ? 'i' : 'y');
      if (u === 'u' && (before === 'a' || before === 'e') && !/^nau/.test(w) && after) return put('u');
      const end = !after;
      if (u === 'ą') return put(/^[łl]$/.test(after ?? '') ? 'o' : /^[pb]$/.test(after ?? '') ? 'om' : 'on', true);
      if (u === 'ę') return put(end || /^[łl]$/.test(after) ? 'e' : /^[pb]$/.test(after) ? 'em' : 'en', true);
      return put(u === 'ó' ? 'u' : u, true);
    }
    if (after === 'i' && SOFT[u]) return put(u === 'n' && !isVowel(units[i + 2]) ? 'n' : SOFT[u]);
    if (u === 'j') return put(isVowel(after) ? 'y' : 'i');
    if (u === 'rz' && /^(p|t|k|ch)$/.test(before ?? '')) return put('sh');
    if (MUTE[u] && (!after && !(w.length === 1 && !VOICELESS.test(next)) || VOICELESS.test(after ?? ''))) return put(MUTE[u]);
    if (u === 'g' && /^[ei]$/.test(after ?? '')) return put('gu');
    put(HARD[u] ?? u);
  });
  const spots = parts.map((p, i) => (p.nucleus ? i : -1)).filter((i) => i >= 0);
  if (spots.length > 1) {
    const would = WOULD.exec(w);
    const tail = would ? (would[2].length > 3 ? 2 : 1) : 0;
    const back = Math.min(spots.length, tail ? tail + 2 : EARLY.test(w) ? 3 : 2);
    const at = parts[spots[spots.length - back]];
    at.text = at.text.replace(/[aeiouy]/, (v) => TILDE[v]);
  }
  return parts.map((p) => p.text).join('').replace(/yy/, 'y');
}

export const read = (text: string): string => {
  const list = text.toLowerCase().match(/\p{L}+|\P{L}+/gu) ?? [];
  return list.map((w, i) => {
    // Los nombres españoles se quedan igual.
    if (/[^a-ząćęłńóśźż]/.test(w)) return w;
    const next = list[i + 2] ?? '';
    return word(w, CONS.find((c) => next.startsWith(c)) ?? next[0] ?? 'a');
  }).join('');
};
