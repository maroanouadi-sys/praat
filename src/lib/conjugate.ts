import type { Level } from './levels.ts';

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
  /** Presente: ik, jij, hij/zij, wij/jullie/zij. `u` solo si difiere de jij. */
  ik: string; jij: string; hij: string; wij: string; u?: string;
  pastSg: string; pastPl: string;
  part: string;
  pattern?: string;
  note?: string;
  spanish: Spanish;
};

/** Primera persona en español, más si el verbo español es irregular. */
export type Spanish = { pres: string; pret: string; impf: string; part: string; fut: string; irregular: boolean };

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
    part: `${inseparable ? '' : 'ge'}${ik}${ik.endsWith(t) ? '' : t}`,
  };
}

export const withT = (ik: string) => (ik.endsWith('t') ? ik : `${ik}t`);

/** Español: calcula las formas regulares; `forms` = «presente,indefinido,imperfecto,participio,futuro». */
export function spanish(inf: string, forms?: string): Spanish {
  const [verb, ...tail] = inf.split(' ');
  const rest = tail.length ? ` ${tail.join(' ')}` : '';
  const se = verb.endsWith('se');
  const base = se ? verb.slice(0, -2) : verb;
  const root = base.slice(0, -2);
  const ar = base.endsWith('ar');
  const regular = ar
    ? [`${root}o`, `${root}é`, `${root}aba`, `${root}ado`, `${base}é`]
    : [`${root}o`, `${root}í`, `${root}ía`, `${root}ido`, `${base}é`];
  // «~» marca cambios solo de ortografía (busqué), que no hacen irregular al verbo.
  const spelling = forms?.startsWith('~');
  const given = forms?.replace('~', '').split(',') ?? [];
  const [pres, pret, impf, part, fut] = regular.map((f, i) => given[i]?.trim() || f);
  const me = se ? 'me ' : '';
  return {
    pres: me + pres + rest, pret: me + pret + rest, impf: me + impf + rest,
    part: part + rest, fut: me + fut + rest, irregular: !!forms && !spelling,
  };
}

export type Row = { who: string; form: string };
export type Tense = { id: string; nl: string; es: string; spanish: string; rows: Row[] };

const PEOPLE = ['ik', 'jij', 'hij / zij', 'wij', 'jullie', 'zij'];
const HEB = ['heb', 'hebt', 'heeft', 'hebben', 'hebben', 'hebben'];
const BEN = ['ben', 'bent', 'is', 'zijn', 'zijn', 'zijn'];

export function tenses(v: Verb): Tense[] {
  const split = (form: string) => (v.prefix ? `${form} ${v.prefix}` : form);
  const zijn = v.aux === 'zijn';
  const aux = zijn ? BEN : HEB;
  const auxPast = zijn ? ['was', 'waren'] : ['had', 'hadden'];
  const rows = (f: (i: number) => string): Row[] => PEOPLE.map((who, i) => ({ who, form: f(i) }));
  const s = v.spanish;
  // En español el pronombre reflexivo va delante del auxiliar: «me he levantado».
  const me = /^me /.test(s.pres) ? 'me ' : '';
  const out: Tense[] = [
    { id: 'pres', nl: 'Presens', es: 'Presente', spanish: s.pres, rows: rows((i) => split([v.ik, v.jij, v.hij, v.wij, v.wij, v.wij][i])) },
    { id: 'impf', nl: 'Imperfectum', es: 'Imperfecto o indefinido', spanish: `${s.impf} · ${s.pret}`, rows: rows((i) => split(i < 3 ? v.pastSg : v.pastPl)) },
    { id: 'perf', nl: 'Perfectum', es: 'Perfecto o indefinido', spanish: `${me}he ${s.part} · ${s.pret}`, rows: rows((i) => `${aux[i]} ${v.part}`) },
    { id: 'plus', nl: 'Plusquamperfectum', es: 'Pluscuamperfecto', spanish: `${me}había ${s.part}`, rows: rows((i) => `${auxPast[i < 3 ? 0 : 1]} ${v.part}`) },
    { id: 'fut', nl: 'Futurum', es: 'Futuro', spanish: s.fut, rows: rows((i) => `${['zal', 'zult', 'zal', 'zullen', 'zullen', 'zullen'][i]} ${v.inf}`) },
    { id: 'cond', nl: 'Conditionalis', es: 'Condicional', spanish: s.fut.replace(/é( |$)/, 'ía$1'), rows: rows((i) => `${i < 3 ? 'zou' : 'zouden'} ${v.inf}`) },
  ];
  return out;
}

/** Imperativo: la forma de «ik». Los modales no lo tienen. */
export function imperative(v: Verb): string | null {
  if (v.kind === 'modal') return null;
  if (v.inf === 'zijn') return 'wees';
  return v.prefix ? `${v.ik} ${v.prefix}` : v.ik;
}
