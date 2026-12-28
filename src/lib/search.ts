import { nameOf, type Kind, type Verb } from './conjugate.ts';

export type Filter = 'todos' | 'regular' | 'irregular' | 'modal' | 'separable' | 'reflexivo' | 'zijn';

export const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const IRREGULAR: Kind[] = ['irregular', 'mixto', 'modal'];

/** Busca por infinitivo, traducción o cualquier forma: «ging» encuentra gaan. */
export function findVerbs(verbs: Verb[], text: string, filter: Filter): Verb[] {
  const t = plain(text);
  return verbs
    .filter((v) =>
      filter === 'todos' ? true
      : filter === 'irregular' ? IRREGULAR.includes(v.kind)
      : filter === 'separable' ? !!v.prefix
      : filter === 'reflexivo' ? !!v.refl
      : filter === 'zijn' ? v.aux !== 'hebben'
      : v.kind === filter)
    .filter((v) => !t || [v.inf, nameOf(v), v.es, v.ik, v.hij, v.pastSg, v.pastPl, v.part, v.spanish.pres, v.spanish.pret].some((f) => plain(f).startsWith(t)))
    .sort((a, b) => a.inf.localeCompare(b.inf));
}
