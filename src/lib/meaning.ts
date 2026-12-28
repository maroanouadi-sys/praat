import type { Verb } from './conjugate.ts';

/** Verbos que en la práctica solo tienen sentido con una cosa como sujeto: «cuesta», «sabe bien». */
const THINGS = ['kosten', 'smaken'];
export const isThing = (v: Verb) => THINGS.includes(v.inf);

/** Presente irregular: él y nosotros. El resto sale de la forma «yo». */
const PRES: Record<string, [string, string]> = {
  ser: ['es', 'somos'], tener: ['tiene', 'tenemos'], ir: ['va', 'vamos'], venir: ['viene', 'venimos'], hacer: ['hace', 'hacemos'],
  dar: ['da', 'damos'], ver: ['ve', 'vemos'], estar: ['está', 'estamos'], decir: ['dice', 'decimos'], saber: ['sabe', 'sabemos'],
  conocer: ['conoce', 'conocemos'], poner: ['pone', 'ponemos'], oír: ['oye', 'oímos'], conducir: ['conduce', 'conducimos'],
};
/** Indefinido irregular: él y nosotros. */
const PRET: Record<string, [string, string]> = {
  ser: ['fue', 'fuimos'], ir: ['fue', 'fuimos'], tener: ['tuvo', 'tuvimos'], venir: ['vino', 'vinimos'], hacer: ['hizo', 'hicimos'],
  dar: ['dio', 'dimos'], ver: ['vio', 'vimos'], estar: ['estuvo', 'estuvimos'], decir: ['dijo', 'dijimos'], saber: ['supo', 'supimos'],
  poner: ['puso', 'pusimos'], poder: ['pudo', 'pudimos'], querer: ['quiso', 'quisimos'], oír: ['oyó', 'oímos'], leer: ['leyó', 'leímos'],
  conducir: ['condujo', 'condujimos'], dormir: ['durmió', 'dormimos'], pedir: ['pidió', 'pedimos'], repetir: ['repitió', 'repetimos'],
  servir: ['sirvió', 'servimos'], seguir: ['siguió', 'seguimos'],
};
const WHO = ['yo', 'él', 'nosotros'];
const SELF = ['me', 'se', 'nos'];
const LE = ['me', 'le', 'nos'];

type Person = 0 | 1 | 2;

/** Lo que significa una forma en español: «él trabajaba» o «él trabajó». Persona: 0 ik, 1 hij, 2 wij. */
export function meaning(v: Verb, past: boolean, person: Person): string[] {
  const s = v.spanish;
  const quote = (f: string) => `«${f}»`;
  if (isThing(v)) return (past ? [s.impf, s.pret] : [s.pres]).map(quote);
  if (v.es === 'gustar') return (past ? [s.impf, s.pret] : [s.pres]).map((f) => quote(f.replace(/^me/, LE[person])));

  const [first, ...tail] = v.es.split(' ');
  const self = first.endsWith('se');
  const inf = self ? first.slice(0, -2) : first;
  const root = inf.slice(0, -2);
  const end = inf.slice(-2).replace('í', 'i');
  // «Estamos sentados», en plural.
  const rest = tail.length ? ` ${tail.join(' ')}`.replace(/ado$/, person === 2 ? 'ados' : 'ado') : '';
  const verbOf = (f: string) => f.replace(/^me /, '').split(' ')[0];

  const pres = () => {
    if (person === 0) return verbOf(s.pres);
    if (PRES[inf]) return PRES[inf][person - 1];
    if (person === 2) return root + { ar: 'amos', er: 'emos', ir: 'imos' }[end];
    // La raíz del yo ya trae el cambio de vocal: duermo → duerme. «Sigo» y «recojo» recuperan su letra.
    const stem = verbOf(s.pres).slice(0, -1);
    const spelled = inf.endsWith('guir') ? `${stem}u` : /g[ei]r$/.test(inf) ? stem.replace(/j$/, 'g') : stem;
    return spelled + (end === 'ar' ? 'a' : 'e');
  };
  const impf = () => {
    const f = verbOf(s.impf);
    if (person < 2) return f;
    return f === 'era' ? 'éramos' : f === 'iba' ? 'íbamos' : f.replace(/aba$/, 'ábamos').replace(/ía$/, 'íamos');
  };
  const pret = () => {
    const f = verbOf(s.pret);
    if (person === 0) return f;
    if (PRET[inf]) return PRET[inf][person - 1];
    if (person === 2) return root + (end === 'ar' ? 'amos' : 'imos');
    return end === 'ar' ? `${root}ó` : f.replace(/í$/, 'ió');
  };
  return (past ? [impf(), pret()] : [pres()]).map((f) => quote(`${WHO[person]} ${self ? `${SELF[person]} ` : ''}${f}${rest}`));
}
