import type { FilterInfo, Question, Rng, Row, Tense } from '../data/types.ts';
import { shuffle } from '../lib/exercises.ts';
import type { Level } from '../lib/levels.ts';
import { isThing, meaning } from '../lib/meaning.ts';
import { spanishOf, type Spanish } from '../lib/spanish.ts';

/** Lo que comparten el polaco y el ruso: verbos en pareja (proceso y resultado) y pasado con género. */
export type Kind = 'regular' | 'irregular' | 'modal';
/** fin: las seis personas. past: él, ella, ellos y, en polaco, ellas. */
export type Forms = { inf: string; fin: string[]; past: string[]; order?: string };
export type Verb = {
  id: string; inf: string; es: string; level: Level; kind: Kind;
  /** Proceso o costumbre, y resultado. Falta uno en los verbos sin pareja. */
  impf?: Forms; pf?: Forms;
  impersonal?: boolean; pattern?: string; note?: string; spanish: Spanish;
};

export type Grammar = {
  lang: 'pl' | 'ru';
  people: string[]; who: Record<string, string>; thing: string;
  /** Pasado por filas: nombre y forma. */
  past: (f: Forms) => Row[]; cond: (f: Forms) => Row[];
  future: string[];
  /** Cómo se junta el futuro o el infinitivo con la partícula reflexiva. */
  join: (aux: string, inf: string) => string;
  reflexive: RegExp;
  /** Patrón del presente, o null si hay que memorizarlo. */
  pattern: (f: Forms) => string | null;
  slug: (s: string) => string;
  be: string; names: Record<'pres' | 'imp' | 'perf' | 'fut' | 'once' | 'cond', string>;
  motion: string[]; about: { search: string; patterns: string; reflexive: string; motion: string };
};

const uniq = (list: string[]) => [...new Set(list)];
const pick = <T>(list: T[], rng: Rng): T => list[Math.floor(rng() * list.length)];

export function slavic(g: Grammar) {
  const forms = (inf: string, cell: string): Forms | undefined => {
    if (inf === '-') return undefined;
    const [fin, past, order] = cell.split(';').map((x) => x.trim());
    return { inf, fin: fin.split(' ').map((x) => x.replace('_', ' ')), past: past.split(' ').map((x) => x.replace('_', ' ')), order: order && order !== '-' ? order.replace('_', ' ') : undefined };
  };

  /** nivel | español | proceso | resultado | formas del proceso | formas del resultado | marcas | nota */
  const parseVerb = (line: string): Verb => {
    const [level, es, a, b, fa, fb, marks, note] = line.split('|').map((x) => x.trim());
    const impf = forms(a, fa);
    const pf = forms(b, fb);
    const main = (impf ?? pf)!;
    const pattern = g.pattern(main);
    return {
      id: g.slug(main.inf), inf: main.inf, es, level: level as Level, kind: pattern ? 'regular' : 'irregular', impf, pf,
      impersonal: marks.includes('i') || undefined, pattern: pattern ?? 'único', note: note || undefined, spanish: spanishOf(es),
    };
  };

  const nameOf = (v: Verb) => v.inf;
  const isBe = (v: Verb) => v.inf === g.be;
  const noPresent = (v: Verb) => isBe(v) && g.lang === 'ru';
  /** Costar y ocurrir solo se enseñan en tercera persona. */
  const six = (v: Verb, f: string[]): Row[] => (['costar', 'ocurrir'].includes(v.es) ? [2, 5] : [0, 1, 2, 3, 4, 5]).map((i) => ({ who: g.people[i], form: f[i] })).filter((r, _, all) => !v.impersonal || r === all[2]).map((r) => (v.impersonal ? { ...r, who: '(impersonal)' } : r));
  const neuter = (v: Verb, rows: Row[]) => (v.impersonal ? [{ who: '(impersonal)', form: rows.find((r) => r.who === g.thing)?.form ?? rows[0].form }] : rows);

  function tenses(v: Verb): Tense[] {
    const s = v.spanish;
    const list: Tense[] = [];
    const cond = s.fut.replace(/[éá]( |$)/, 'ía$1');
    if (v.impf && !noPresent(v)) list.push({ id: 'pres', nl: g.names.pres, es: 'Presente', spanish: s.pres, rows: six(v, v.impf.fin) });
    if (v.impf) list.push({ id: 'past', nl: g.names.imp, es: v.pf ? `Pasado: proceso (${v.impf.inf})` : 'Pasado', spanish: v.pf ? s.impf : `${s.impf} · ${s.pret}`, rows: neuter(v, g.past(v.impf)) });
    if (v.pf) list.push({ id: 'done', nl: g.names.perf, es: `Pasado: resultado (${v.pf.inf})`, spanish: s.pret, rows: neuter(v, g.past(v.pf)) });
    if (v.impf) list.push({ id: 'fut', nl: g.names.fut, es: 'Futuro: lo que dura o se repite', spanish: s.fut, rows: six(v, g.future.map((aux) => (isBe(v) ? aux : g.join(aux, v.impf!.inf)))) });
    if (v.pf) list.push({ id: 'once', nl: g.names.once, es: 'Futuro: una vez, hasta el final', spanish: s.fut, rows: six(v, v.pf.fin).filter((x) => x.form !== '—') });
    list.push({ id: 'cond', nl: g.names.cond, es: 'Condicional', spanish: cond, rows: neuter(v, g.cond((v.pf ?? v.impf)!)) });
    return list;
  }

  const imperative = (v: Verb): string | null => (v.impersonal || isThing(v) ? null : v.pf?.order ?? v.impf?.order ?? null);
  const main = (v: Verb) => (v.impf ?? v.pf)!;
  const head = (v: Verb) => (noPresent(v) ? g.future[0] : main(v).fin[v.impersonal || isThing(v) ? 2 : 0]);
  const chief = (v: Verb) => [v.pf && v.impf ? v.pf.inf : null, head(v), main(v).past[0]].filter(Boolean).join(' · ');
  const spoken = (v: Verb) => [v.inf, v.impf ? v.pf?.inf : null].filter(Boolean).join('. ');
  const pair = (v: Verb) => (v.impf && v.pf ? `Pareja: ${v.impf.inf} para el proceso o la costumbre, ${v.pf.inf} para el resultado.` : v.impf ? 'Solo tiene forma de proceso: vale también para lo terminado.' : 'Solo para algo que pasa una vez: no tiene presente.');
  const summary = (v: Verb) => `${v.inf}: ${head(v)}, ${main(v).past[0]}.`;
  const searchForms = (v: Verb) => [v.impf, v.pf].flatMap((f) => (f ? [f.inf, ...f.fin.filter((x) => x !== '—'), ...f.past, f.order ?? ''] : [])).filter(Boolean);
  const extra = (v: Verb) => (noPresent(v) ? 'En presente no se dice: «Я дома» es «estoy en casa».' : v.impersonal ? 'No lleva sujeto.' : '');
  const explain = (v: Verb) => `${v.kind === 'regular' ? `Presente previsible: ${v.pattern}.` : 'Presente irregular: apréndelo con «yo» y «tú»; los demás salen de ahí.'} ${pair(v)}`;

  const FILTERS: FilterInfo<Verb>[] = [
    { value: 'todos', label: 'Todos', test: () => true, about: g.about.search },
    { value: 'regular', label: 'Regulares', test: (v) => v.kind === 'regular', about: g.about.patterns },
    { value: 'irregular', label: 'Irregulares', test: (v) => v.kind === 'irregular', about: 'El presente no se adivina desde el infinitivo. El pasado casi siempre es fácil.' },
    { value: 'pareja', label: 'En pareja', test: (v) => !!v.impf && !!v.pf, about: 'Uno para el proceso y otro para el resultado, como «leía» y «leí».' },
    { value: 'solo', label: 'Sin pareja', test: (v) => !v.impf || !v.pf, about: 'Estados y actividades sin final claro: una sola forma.' },
    { value: 'reflexivo', label: 'Reflexivos', test: (v) => g.reflexive.test(v.inf), about: g.about.reflexive },
    { value: 'movimiento', label: 'Movimiento', test: (v) => g.motion.includes(v.inf), about: g.about.motion },
  ];

  const easyOf = (v: Verb) => v.level === 'A0' || v.level === 'A1';
  const she = (s: string) => s.replace('«él ', '«ella ');

  function formQuestion(v: Verb, rng: Rng): Question {
    const thing = isThing(v) || !!v.impersonal;
    const choices = [v.impf && !noPresent(v) ? 'pres' : 'past', 'past', ...(easyOf(v) || !v.pf ? [] : ['once'])];
    const which = pick(choices, rng);
    if (which === 'past') {
      const f = v.impf && v.pf ? (rng() < 0.5 ? v.impf : v.pf) : main(v);
      const done = f === v.pf;
      const rows = g.past(f);
      const at = thing ? rows.findIndex((r) => r.who === g.thing) : Math.floor(rng() * 4);
      const list = [rows.find((r) => r.who === g.people[0] + ' (m.)')!, rows.find((r) => r.who === g.people[0] + ' (f.)')!, ...rows.filter((r) => r.who === (g.lang === 'pl' ? 'on' : 'он') || r.who === (g.lang === 'pl' ? 'ona' : 'она'))];
      const row = thing ? rows[at] : list[at];
      const means = meaning(v, true, thing || at > 1 ? 1 : 0)[done ? 1 : 0];
      const es = !thing && at === 3 ? she(means) : means;
      const who = v.impersonal ? '' : `${row.who} `;
      const wrong = uniq(shuffle(rows.map((r) => r.form), rng)).filter((x) => x !== row.form);
      return {
        ask: `${who}… (${f.inf})`, es: easyOf(v) ? es : undefined, hint: `Pasado, ${done ? 'resultado' : 'proceso'} de «${v.es}»`,
        options: shuffle([row.form, ...wrong.slice(0, 2)], rng), answer: row.form,
        why: `El pasado cambia con el género: ${rows.slice(0, 2).map((r) => r.form).filter((x, i, l) => l.indexOf(x) === i).join(' él, ')} ella.`, say: `${who.replace(/ \(.*\)/, '')}${row.form}`,
      };
    }
    const f = which === 'once' ? v.pf! : v.impf!;
    // «Победить» no tiene primera persona.
    const person = thing || f.fin[0] === '—' ? 1 : pick([0, 1, 2] as const, rng);
    const i = [0, 2, 3][person];
    const who = v.impersonal ? '' : isThing(v) ? `${g.thing} ` : `${g.people[i].split(' /')[0]} `;
    const wrong = uniq(shuffle(f.fin.filter((x, k) => k !== i && x !== '—'), rng)).filter((x) => x !== f.fin[i]);
    return {
      ask: `${who}… (${f.inf})`, es: easyOf(v) ? meaning(v, false, person)[0] : undefined,
      hint: `${which === 'once' ? 'Futuro de una vez' : 'Presente'} de «${v.es}»`,
      options: shuffle([f.fin[i], ...wrong.slice(0, 2)], rng), answer: f.fin[i],
      why: `${g.people[0]} ${f.fin[0]}, ${g.people[1]} ${f.fin[1]}, ${g.people[5].split(' /')[0]} ${f.fin[5]}.`, say: `${who}${f.fin[i]}`,
    };
  }

  /** Lo que más cuesta desde el español: elegir entre proceso y resultado. */
  function auxQuestion(v: Verb): Question | null {
    if (!v.impf || !v.pf || isThing(v) || v.impersonal || v.es === 'gustar') return null;
    const he = g.people[2].split(' /')[0];
    const right = `${he} ${v.pf.past[0]}`;
    const was = `${he} ${v.impf.past[0]}`;
    const [a, b] = meaning(v, true, 1);
    return {
      ask: `Di ${b}`, hint: 'Una vez, y ya está terminado',
      options: [right, was, `${he} ${v.pf.fin[2]}`], answer: right,
      why: `«${v.pf.inf}» es el resultado. «${was}» es ${a}.`, say: right,
    };
  }

  return { parseVerb, nameOf, tenses, imperative, chief, spoken, summary, searchForms, extra, explain, FILTERS, formQuestion, auxQuestion, WHO: { ...g.who, '(impersonal)': 'sin sujeto' } as Record<string, string> };
}
