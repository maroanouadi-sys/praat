import { FILTERS, searchForms, type Verb } from '../data/engine.ts';

export const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').trim();

/** Busca por infinitivo, traducción o cualquier forma: «ging» encuentra gaan. */
export function findVerbs(verbs: Verb[], text: string, filter: string): Verb[] {
  const t = plain(text);
  return verbs
    .filter(FILTERS.find((f) => f.value === filter)!.test)
    .filter((v) => !t || [...searchForms(v), v.es, v.spanish.pres, v.spanish.pret].some((f) => plain(f).startsWith(t)))
    .sort((a, b) => a.inf.localeCompare(b.inf));
}
