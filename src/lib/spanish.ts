import { FORMS } from './spanish-forms.ts';

/** Primera persona en español, más si el verbo español es irregular. */
export type Spanish = { pres: string; pret: string; impf: string; part: string; fut: string; irregular: boolean };

/** Español: calcula las formas regulares; `forms` = «presente,indefinido,imperfecto,participio,futuro». */
export function spanish(inf: string, forms?: string): Spanish {
  const [verb, ...tail] = inf.split(' ');
  const rest = tail.length ? ` ${tail.join(' ')}` : '';
  const se = verb.endsWith('se');
  const base = se ? verb.slice(0, -2) : verb;
  const root = base.slice(0, -2);
  const ar = base.endsWith('ar');
  // La letra cambia para que el sonido no cambie: pegar → pegué, rezar → recé, averiguar → averigüé; coger → cojo, vencer → venzo.
  const before = ar ? root.replace(/gu$/, 'gü').replace(/g$/, 'gu').replace(/c$/, 'qu').replace(/z$/, 'c') : root;
  const first = ar ? root : root.replace(/g$/, 'j').replace(/gu$/, 'g').replace(/([^aeiou])c$/, '$1z');
  const regular = ar
    ? [`${root}o`, `${before}é`, `${root}aba`, `${root}ado`, `${base}é`]
    : [`${first}o`, `${root}í`, `${root}ía`, `${root}ido`, `${base}é`];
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


/** Formas en español a partir del diccionario de irregulares. */
export function spanishOf(es: string, forms?: string): Spanish {
  const key = es.split(' ')[0].replace(/se$/, '');
  if (forms || FORMS[key]) return spanish(es, forms || FORMS[key]);
  // Compuestos: sostener como tener, presuponer como poner.
  const base = ['tener', 'poner', 'venir', 'hacer', 'traer'].find((b) => key.endsWith(b));
  return spanish(es, base && FORMS[base]?.split(',').map((f) => (f && key.slice(0, -base.length) + f)).join(','));
}
