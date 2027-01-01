import { slavic, type Forms } from '../slavic.ts';

export type { Kind, Verb } from '../slavic.ts';

/** El «się» reflexivo va detrás de la forma; en condicional la terminación queda pegada al verbo. */
const split = (f: string) => { const [a, ...b] = f.split(' '); return [a, b.length ? ` ${b.join(' ')}` : '']; };
const add = (f: string, end: string) => { const [a, b] = split(f); return a + end + b; };
/** mógł → mogłem: la «ó» solo aguanta sin terminación. */
const first = (f: string, end: string) => add(f.replace(/ó([gs]ł)(?= |$)/, 'o$1'), end);

const past = ({ past: [m, f, mm, ff] }: Forms) => [
  { who: 'ja (m.)', form: first(m, 'em') }, { who: 'ja (f.)', form: add(f, 'm') }, { who: 'ty (m.)', form: first(m, 'eś') }, { who: 'ty (f.)', form: add(f, 'ś') },
  { who: 'on', form: m }, { who: 'ona', form: f }, { who: 'my (m.)', form: add(mm, 'śmy') }, { who: 'my (f.)', form: add(ff, 'śmy') },
  { who: 'wy (m.)', form: add(mm, 'ście') }, { who: 'wy (f.)', form: add(ff, 'ście') }, { who: 'oni', form: mm }, { who: 'one', form: ff },
  { who: 'to', form: add(f.replace(/a(?= |$)/, 'o'), '') },
];
const cond = ({ past: [m, f, mm, ff] }: Forms) => [
  { who: 'ja (m.)', form: add(m, 'bym') }, { who: 'ja (f.)', form: add(f, 'bym') }, { who: 'ty (m.)', form: add(m, 'byś') }, { who: 'ty (f.)', form: add(f, 'byś') },
  { who: 'on', form: add(m, 'by') }, { who: 'ona', form: add(f, 'by') }, { who: 'my (m.)', form: add(mm, 'byśmy') }, { who: 'my (f.)', form: add(ff, 'byśmy') },
  { who: 'wy (m.)', form: add(mm, 'byście') }, { who: 'wy (f.)', form: add(ff, 'byście') }, { who: 'oni', form: add(mm, 'by') }, { who: 'one', form: add(ff, 'by') },
  { who: 'to', form: add(f.replace(/a(?= |$)/, 'o'), 'by') },
];

const ASCII: Record<string, string> = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };
const people = ['ja', 'ty', 'on / ona', 'my', 'wy', 'oni / one'];
const both = (k: string, es: string) => [[`${k} (m.)`, `${es}, hombre`], [`${k} (f.)`, `${es}, mujer`]];

export const { parseVerb, nameOf, tenses, imperative, chief, spoken, summary, searchForms, extra, explain, FILTERS, formQuestion, auxQuestion, WHO } = slavic({
  lang: 'pl', people, thing: 'to', past, cond,
  who: {
    ja: 'yo', ty: 'tú', 'on / ona': 'él, ella, usted', my: 'nosotros', wy: 'vosotros', 'oni / one': 'ellos, ellas', on: 'él', ona: 'ella', oni: 'ellos', one: 'ellas', to: 'eso',
    ...Object.fromEntries([...both('ja', 'yo'), ...both('ty', 'tú'), ['my (m.)', 'nosotros'], ['my (f.)', 'nosotras'], ['wy (m.)', 'vosotros'], ['wy (f.)', 'vosotras']]),
  },
  future: ['będę', 'będziesz', 'będzie', 'będziemy', 'będziecie', 'będą'],
  join: (aux, inf) => (inf.endsWith(' się') ? `${aux} się ${inf.slice(0, -4)}` : `${aux} ${inf}`),
  reflexive: / się$/,
  pattern: (f) => {
    const inf = f.inf.replace(' się', '');
    const you = f.fin[1].replace(' się', '');
    if (/ować$/.test(inf) && you === `${inf.slice(0, -4)}ujesz`) return '-ować pasa a -uję, -ujesz';
    if (/ywać$/.test(inf) && you === `${inf.slice(0, -4)}ujesz`) return '-ywać pasa a -uję, -ujesz';
    if (/ać$/.test(inf) && you === `${inf.slice(0, -2)}asz`) return '-ać pasa a -am, -asz';
    if (/ić$/.test(inf) && you === `${inf.slice(0, -2)}isz`) return '-ić pasa a -ę, -isz';
    if (/yć$/.test(inf) && you === `${inf.slice(0, -2)}ysz`) return '-yć pasa a -ę, -ysz';
    if (/eć$/.test(inf) && you === `${inf.slice(0, -2)}ysz`) return '-eć pasa a -ę, -ysz';
    return null;
  },
  slug: (s) => s.replace(/[ąćęłńóśźż]/g, (c) => ASCII[c]).replace(/ /g, '-'),
  be: 'być',
  names: { pres: 'Czas teraźniejszy', imp: 'Czas przeszły niedokonany', perf: 'Czas przeszły dokonany', fut: 'Czas przyszły złożony', once: 'Czas przyszły prosty', cond: 'Tryb przypuszczający' },
  motion: ['iść', 'jechać', 'chodzić', 'podróżować', 'przychodzić', 'wychodzić', 'wracać', 'biegać', 'pływać', 'latać', 'prowadzić', 'nosić', 'przynosić', 'przeprowadzać się'],
  about: {
    search: 'Busca en español o en polaco, también por una forma conjugada y sin tildes: «robie», «zrobil».',
    patterns: 'El presente sale del infinitivo: czytać, czytam; robić, robię; pracować, pracuję.',
    reflexive: 'Llevan «się» para todas las personas: myję się, me lavo; myjemy się, nos lavamos.',
    motion: '«Iść» es ir a pie y «jechać», en vehículo. «Chodzić», ir a menudo o de un lado a otro.',
  },
});
