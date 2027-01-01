import type { Level } from '../../lib/levels.ts';
import { shuffle } from '../../lib/exercises.ts';
import { isThing, meaning } from '../../lib/meaning.ts';
import type { FilterInfo, Question, Rng, Tense, Row } from '../../data/types.ts';
import type { Spanish } from '../../lib/spanish.ts';

export type Kind = 'regular' | 'irregular' | 'mixto' | 'modal';
export type Aux = 'hebben' | 'zijn' | 'beide';

/** Formas ya resueltas de un verbo neerlandés. Los separables guardan el prefijo aparte. */
export type Verb = {
  id: string;
  inf: string;
  es: string;
  level: Level;
  kind: Kind;
  aux: Aux;
  prefix: string;
  /** Reflexivo: lleva me, je, zich, ons. */
  refl?: boolean;
  /** Impersonal: solo se usa con «het». */
  impersonal?: boolean;
  /** Presente: ik, jij, hij/zij, wij/jullie/zij. `u` solo si difiere de jij. */
  ik: string; jij: string; hij: string; wij: string; u?: string;
  pastSg: string; pastPl: string;
  part: string;
  pattern?: string;
  note?: string;
  spanish: Spanish;
};

// Prefijo átono + raíz con vocal: «be-talen» sí, pero «bellen» no.
const INSEPARABLE = /^(be|ver|ont|her|ge|er)(?=.*[aeiou].*en$)/;
/** Regla de 't kofschip: se mira la consonante del infinitivo, no la del yo (reizen → reisde). */
export const isKofschip = (inf: string) => /(t|k|f|s|ch|p|x)$/.test(inf.replace(/en$/, ''));

/** Pasado y participio de un verbo regular a partir del infinitivo simple y la forma «ik». */
export function weak(inf: string, ik: string, inseparable = INSEPARABLE.test(inf)) {
  const t = isKofschip(inf) ? 't' : 'd';
  return {
    pastSg: `${ik}${t}e`,
    pastPl: `${ik}${t}en`,
    // Diéresis para no leer «gee-» o «gei-»: geëindigd, geïnvesteerd.
    part: `${inseparable ? '' : 'ge'}${inseparable ? ik : ik.replace(/^e/, 'ë').replace(/^i(?!j)/, 'ï')}${ik.endsWith(t) ? '' : t}`,
  };
}

export const withT = (ik: string) => (ik.endsWith('t') ? ik : `${ik}t`);

const PEOPLE = ['ik', 'jij', 'hij / zij', 'wij', 'jullie', 'zij'];
const SELF = ['me', 'je', 'zich', 'ons', 'je', 'zich'];
/** Infinitivo tal y como se busca en el diccionario. */
export const nameOf = (v: Verb) => (v.refl ? `zich ${v.inf}` : v.inf);

const HEB = ['heb', 'hebt', 'heeft', 'hebben', 'hebben', 'hebben'];
const BEN = ['ben', 'bent', 'is', 'zijn', 'zijn', 'zijn'];

export function tenses(v: Verb): Tense[] {
  const join = (...parts: string[]) => parts.filter(Boolean).join(' ');
  const self = (i: number) => (v.refl ? SELF[i] : '');
  const zijn = v.aux === 'zijn';
  const aux = zijn ? BEN : HEB;
  const auxPast = zijn ? ['was', 'waren'] : ['had', 'hadden'];
  const rows = (f: (i: number) => string): Row[] => v.impersonal ? [{ who: 'het', form: f(2) }] : PEOPLE.map((who, i) => ({ who, form: f(i) }));
  const s = v.spanish;
  // En español el pronombre reflexivo va delante del auxiliar: «me he levantado».
  const me = /^me /.test(s.pres) ? 'me ' : '';
  const out: Tense[] = [
    { id: 'pres', nl: 'Presens', es: 'Presente', spanish: s.pres, rows: rows((i) => join([v.ik, v.jij, v.hij, v.wij, v.wij, v.wij][i], self(i), v.prefix)) },
    { id: 'impf', nl: 'Imperfectum', es: 'Imperfecto o indefinido', spanish: `${s.impf} · ${s.pret}`, rows: rows((i) => join(i < 3 ? v.pastSg : v.pastPl, self(i), v.prefix)) },
    { id: 'perf', nl: 'Perfectum', es: 'Perfecto o indefinido', spanish: `${me}${/á( |$)/.test(s.fut) ? 'ha' : 'he'} ${s.part} · ${s.pret}`, rows: rows((i) => join(aux[i], self(i), v.part)) },
    { id: 'plus', nl: 'Plusquamperfectum', es: 'Pluscuamperfecto', spanish: `${me}había ${s.part}`, rows: rows((i) => join(auxPast[i < 3 ? 0 : 1], self(i), v.part)) },
    { id: 'fut', nl: 'Futurum', es: 'Futuro', spanish: s.fut, rows: rows((i) => join(['zal', 'zult', 'zal', 'zullen', 'zullen', 'zullen'][i], self(i), v.inf)) },
    { id: 'cond', nl: 'Conditionalis', es: 'Condicional', spanish: s.fut.replace(/[éá]( |$)/, 'ía$1'), rows: rows((i) => join(i < 3 ? 'zou' : 'zouden', self(i), v.inf)) },
  ];
  return out;
}

/** Imperativo: la forma de «ik». No lo tienen los modales ni lo que solo hace una cosa (kosten). */
export function imperative(v: Verb): string | null {
  if (v.kind === 'modal' || v.impersonal || isThing(v)) return null;
  if (v.inf === 'zijn') return 'wees';
  return [v.ik, v.refl ? 'je' : '', v.prefix].filter(Boolean).join(' ');
}

export const WHO: Record<string, string> = { ik: 'yo', jij: 'tú', 'hij / zij': 'él / ella', wij: 'nosotros', jullie: 'vosotros', zij: 'ellos', het: 'impersonal' };
const pick = <T>(list: T[], rng: Rng): T => list[Math.floor(rng() * list.length)];
const uniq = (list: string[]) => [...new Set(list)];

/** Formas principales: «ging · gegaan». */
export const chief = (v: Verb) => `${v.pastSg}${v.prefix ? ` ${v.prefix}` : ''} · ${v.part}`;
export const spoken = (v: Verb) => `${nameOf(v)}. ${v.pastSg}. ${v.part}`;
export const summary = (v: Verb) => `${v.inf}, ${v.pastSg}${v.prefix ? ` ${v.prefix}` : ''}, ${v.part}.`;
export const searchForms = (v: Verb) => [v.inf, nameOf(v), v.ik, v.hij, v.pastSg, v.pastPl, v.part];
export const extra = (v: Verb) => (v.kind === 'modal' ? `Con otro verbo, el perfectum usa dos infinitivos: «ik heb ${v.inf} werken».` : null);

export function explain(v: Verb): string {
  const base = v.inf.slice(v.prefix.length);
  const rule = v.kind === 'regular'
    ? `Raíz «${base.replace(/en$/, '')}-»: ${isKofschip(base) ? 'acaba en consonante de ’t kofschip, así que lleva t.' : 'no acaba en consonante de ’t kofschip, así que lleva d.'}`
    : v.kind === 'mixto' ? 'Mezcla formas regulares e irregulares.'
    : v.kind === 'modal' ? 'Se usa con otro infinitivo al final de la frase.'
    : v.pattern === 'único' ? 'No sigue un patrón: apréndelo de memoria.'
    : `Patrón: ${v.pattern}.`;
  return `${rule} Auxiliar: ${v.aux === 'beide' ? 'hebben o zijn' : v.aux}.${v.impersonal ? ' Solo se usa en tercera persona.' : ''}`;
}

export const FILTERS: FilterInfo<Verb>[] = [
  { value: 'todos', label: 'Todos', test: () => true,
    about: 'Busca en español o en neerlandés, también por una forma conjugada: «ging», «gegeten».' },
  { value: 'regular', label: 'Regulares', test: (v) => v.kind === 'regular',
    about: 'Raíz + te o de, y ge- + raíz + t o d. Llevan t si el infinitivo sin -en acaba en una consonante de ’t kofschip (t, k, f, s, ch, p). Si no, d.' },
  { value: 'irregular', label: 'Irregulares', test: (v) => v.kind !== 'regular',
    about: 'Cambian la vocal, y el participio suele acabar en -en. Muchos siguen un patrón: schrijven, schreef, geschreven.' },
  { value: 'modal', label: 'Modales', test: (v) => v.kind === 'modal',
    about: 'Llevan otro verbo en infinitivo al final, sin «te». Ik y hij tienen la misma forma.' },
  { value: 'separable', label: 'Separables', test: (v) => !!v.prefix,
    about: 'El prefijo se va al final: opbellen, ik bel je op. En el participio, «ge» queda en medio.' },
  { value: 'reflexivo', label: 'Reflexivos', test: (v) => !!v.refl,
    about: 'Llevan me, je, zich, ons, je, zich: ik vergis me. No siempre coinciden con los reflexivos del español.' },
  { value: 'zijn', label: 'Con zijn', test: (v) => v.aux !== 'hebben',
    about: 'Forman el perfectum con zijn, siempre o cuando hay destino o cambio de estado.' },
];

/** Errores verosímiles: otras formas del verbo y la terminación contraria (-te / -de). */
function wrongForms(v: Verb, right: string, all: string[]): string[] {
  const swapped = v.kind === 'regular' ? [right.replace(/te(n?)$/, 'de$1'), right.replace(/de(n?)$/, 'te$1')] : [`${v.ik}te`, `${v.ik}de`];
  return uniq([...swapped, ...all]).filter((f) => f !== right && f !== 'zegde'); // «Zegde» se usa en Bélgica: no es un error.
}

export function formQuestion(v: Verb, rng: Rng): Question {
  const list = tenses(v);
  const past = rng() < 0.6;
  const t = list[past ? 1 : 0];
  const person = isThing(v) ? 1 : pick([0, 1, 2] as const, rng);
  const i = [0, 2, 3][person];
  const who = isThing(v) ? 'het' : t.rows[i].who.split(' /')[0];
  const right = t.rows[i].form;
  // Lo que sigue al verbo (me, op…) es igual en todas las opciones.
  const suffix = right.includes(' ') ? right.slice(right.indexOf(' ')) : '';
  const main = v.prefix ? ` ${v.prefix}` : '';
  const others = wrongForms(v, right.split(' ')[0], [v.ik, v.hij, v.wij, v.pastSg, v.pastPl]).map((f) => f + suffix);
  return {
    ask: `${who} … (${nameOf(v)})`,
    es: v.level === 'A0' || v.level === 'A1' ? meaning(v, past, person).join(' o ') : undefined,
    hint: `${t.nl}: ${t.es.toLowerCase()} de «${v.es}»`,
    options: shuffle([right, ...others.slice(0, 2)], rng),
    answer: right,
    why: v.kind === 'regular'
      ? `Regular: ${v.inf}, ${v.pastSg}${main}, ${v.part}.`
      : `${v.inf}, ${v.pastSg}${main}, ${v.part}. Hay que memorizarlo.`,
    say: `${who} ${right}`,
  };
}

export function auxQuestion(v: Verb): Question | null {
  if (v.kind === 'modal' || v.aux === 'beide') return null;
  const tail = v.refl ? `me ${v.part}` : v.part;
  const right = `Ik ${v.aux === 'zijn' ? 'ben' : 'heb'} ${tail}`;
  return {
    ask: `¿Hebben o zijn? «${nameOf(v)}»`,
    es: v.level === 'A0' || v.level === 'A1' ? `«${tenses(v)[2].spanish.split(' · ')[0]}»` : undefined,
    hint: v.es,
    options: [`Ik heb ${tail}`, `Ik ben ${tail}`],
    answer: right,
    why: v.aux === 'zijn' ? 'Con «zijn»: expresa un cambio de lugar o de estado (o es zijn / blijven).' : 'Con «hebben», como la mayoría de los verbos.',
    say: right,
  };
}
