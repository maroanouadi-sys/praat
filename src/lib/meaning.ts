import { info } from '../data/info.ts';
import type { Spanish } from './spanish.ts';

type Verb = { inf: string; es: string; spanish: Spanish };

/** Verbos que en la práctica solo tienen sentido con una cosa como sujeto: «cuesta», «sabe bien». */
export const isThing = (v: Verb) => info.things.includes(v.inf);

/** Familias irregulares: valen también para sus compuestos (mantener, proponer). Presente: él, nosotros. */
const PRES: Record<string, [string, string]> = {
  ser: ['es', 'somos'], ir: ['va', 'vamos'], dar: ['da', 'damos'], ver: ['ve', 'vemos'], estar: ['está', 'estamos'], 'oír': ['oye', 'oímos'], haber: ['ha', 'hemos'], prever: ['prevé', 'prevemos'],
};
const PRES_FAMILY: [RegExp, string][] = [
  [/tener$/, 'tiene'], [/venir$/, 'viene'], [/decir$/, 'dice'], [/(hacer|poner|traer|caer|valer|salir|saber|caber)$/, ''], [/(cer|cir)$/, ''],
];
/** Indefinido irregular: él y nosotros. El resto sale por reglas. */
const PRET: Record<string, [string, string]> = {
  ser: ['fue', 'fuimos'], ir: ['fue', 'fuimos'], dar: ['dio', 'dimos'], ver: ['vio', 'vimos'], 'reír': ['rio', 'reímos'], 'sonreír': ['sonrió', 'sonreímos'], 'freír': ['frio', 'freímos'], criar: ['crio', 'criamos'], guiar: ['guio', 'guiamos'],
};
const WHO = ['yo', 'él', 'nosotros'];
const SELF = ['me', 'se', 'nos'];
const LE = ['me', 'le', 'nos'];

type Person = 0 | 1 | 2;

/** Lo que significa una forma en español: «él trabajaba» o «él trabajó». Persona: 0 yo, 1 él, 2 nosotros. */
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
  // «Estamos sentados», en plural; pero «tenemos cuidado» y «damos por sentado».
  const rest = tail.length ? ` ${tail.join(' ')}`.replace(/ado$/, inf === 'estar' && person === 2 ? 'ados' : 'ado') : '';
  const verbOf = (f: string) => f.replace(/^me /, '').split(' ')[0];

  const pres = () => {
    if (person === 0) return verbOf(s.pres);
    if (PRES[inf]) return PRES[inf][person - 1];
    if (person === 2) return root + { ar: 'amos', er: 'emos', ir: /[aeo]$/.test(root) ? 'ímos' : 'imos' }[end];
    const family = PRES_FAMILY.find(([r]) => r.test(inf));
    // «Convenzo» y «conozco» pierden su letra; «cuezo» y «tuerzo» conservan el cambio de vocal.
    if (family && !/^(coc|torc|retorc)/.test(inf)) return family[1] ? inf.replace(family[0], family[1]) : `${root}e`;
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
    // Ya viene en tercera persona: hizo viento, estuvo vigente.
    if (person === 1 && /[aeiou][^aeiou]+o$/.test(f)) return f;
    // Fuertes: puse → puso, hice → hizo, traje → trajo.
    if (/[^é]e$/.test(f)) return person === 1 ? `${f.slice(0, -1).replace(/([hf])ic$/, '$1iz')}o` : `${f.slice(0, -1)}imos`;
    if (person === 2) return root + (end === 'ar' ? 'amos' : /[aeo]$/.test(root) ? 'ímos' : 'imos');
    if (end === 'ar') return `${root}ó`;
    if (/[aeou]$/.test(root) && !/[gq]u$/.test(root)) return `${root}yó`;
    // Los que cambian la vocal en presente y acaban en -ir la cierran aquí: siento → sintió, muero → murió.
    const now = verbOf(s.pres);
    const shifted = end === 'ir' && /(ie|ue|i)[^aeiou]+[oa]?$/.test(now.slice(0, -1) + 'x') && now.slice(0, -1).replace(/j$/, 'g') !== root.replace(/gu$/, 'g');
    const closed = shifted ? root.replace(/e(?=[^aeiou]*u?$)/, 'i').replace(/o(?=[^aeiou]*$)/, 'u') : root;
    return `${closed}ió`;
  };
  return (past ? [impf(), pret()] : [pres()]).map((f) => quote(`${WHO[person]} ${self ? `${SELF[person]} ` : ''}${f}${rest}`));
}
