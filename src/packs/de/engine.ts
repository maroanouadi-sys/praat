import type { FilterInfo, Question, Rng, Row, Tense } from '../../data/types.ts';
import { shuffle } from '../../lib/exercises.ts';
import type { Level } from '../../lib/levels.ts';
import { isThing, meaning } from '../../lib/meaning.ts';
import { spanishOf, type Spanish } from '../../lib/spanish.ts';

export type Kind = 'regular' | 'irregular' | 'mixto' | 'modal';
export type Verb = {
  id: string; inf: string; es: string; level: Level; kind: Kind;
  aux: 'haben' | 'sein' | 'beide';
  /** Prefijo separable: «auf» en aufstehen. */
  prefix: string;
  /** Reflexivo, con mich o con mir. */
  refl?: 'mich' | 'mir';
  impersonal?: boolean;
  /** Presente: ich, du, er, wir, ihr, sie. */
  pres: string[];
  /** Präteritum: ich, du, er, wir, ihr, sie. */
  past: string[];
  part: string;
  /** Konjunktiv II propio de los verbos muy frecuentes; el resto usa «würde». */
  konj?: string;
  pattern?: string; note?: string;
  spanish: Spanish;
};

/** Tras el prefijo queda un verbo entero, con su vocal: «be-stellen» sí, «bellen» no. */
const INSEPARABLE = /^(umarmen$)|^(be|ge|er|ver|zer|ent|emp|miss|hinter|über|unter|wider|wieder)(?=.*[aeiouäöü].*(en|[lr]n)$)/;
/** Hacen falta para pronunciar la terminación: arbeit-e-st, öffn-e-t, pero lern-t. */
const needsE = (stem: string) => /[td]$|[^aeiouäöülrh][mn]$|ch[mn]$/.test(stem) && !/(mm|nn)$/.test(stem);
const hiss = (stem: string) => /[sßzx]$/.test(stem);
export const stemOf = (inf: string) => (/e[lr]n$/.test(inf) ? inf.slice(0, -1) : inf.replace(/e?n$/, ''));

const PRESENT: Record<string, string> = {
  sein: 'bin bist ist sind seid sind', haben: 'habe hast hat haben habt haben', werden: 'werde wirst wird werden werdet werden',
  wissen: 'weiß weißt weiß wissen wisst wissen', tun: 'tue tust tut tun tut tun',
  können: 'kann kannst kann können könnt können', müssen: 'muss musst muss müssen müsst müssen', dürfen: 'darf darfst darf dürfen dürft dürfen',
  sollen: 'soll sollst soll sollen sollt sollen', wollen: 'will willst will wollen wollt wollen', mögen: 'mag magst mag mögen mögt mögen',
};
const KONJ: Record<string, string> = { sein: 'wäre', haben: 'hätte', werden: 'würde', können: 'könnte', müssen: 'müsste', dürfen: 'dürfte', sollen: 'sollte', wollen: 'wollte', mögen: 'möchte', wissen: 'wüsste' };
const MODAL = ['können', 'müssen', 'dürfen', 'sollen', 'wollen', 'mögen'];

function present(base: string, er?: string): string[] {
  if (PRESENT[base]) return PRESENT[base].split(' ');
  const stem = stemOf(base);
  const e = needsE(stem) ? 'e' : '';
  // sammeln → ich sammle; ändern → ich ändere.
  const ich = /[^aeiouäöü]el$/.test(stem) && base.endsWith('eln') ? `${stem.slice(0, -2)}le` : `${stem}e`;
  const third = er ?? `${stem}${e}t`;
  const changed = er && er !== `${stem}${e}t`;
  // El cambio de vocal también afecta a «du»: er fährt → du fährst, er liest → du liest, er hält → du hältst.
  const du = !changed ? `${stem}${e}${hiss(stem) ? '' : 's'}t`
    : /[td]$/.test(stem) && !/dt$/.test(er) ? `${er}st` : hiss(er.slice(0, -1)) ? er : `${er.slice(0, -1)}st`;
  return [ich, du, third, base, `${stem}${e}t`, base];
}

function preterite(sg: string): string[] {
  if (sg.endsWith('te')) return [sg, `${sg}st`, sg, `${sg}n`, `${sg}t`, `${sg}n`];
  const e = /[td]$/.test(sg) || hiss(sg) ? 'e' : '';
  return [sg, `${sg}${e}st`, sg, `${sg}${sg.endsWith('e') ? '' : 'e'}n`, `${sg}${/[td]$/.test(sg) ? 'e' : ''}t`, `${sg}${sg.endsWith('e') ? '' : 'e'}n`];
}

const vowel = (s: string) => s.match(/(ei|ie|au|eu|äu|[aeiouäöü])[^aeiouäöü]*$/)?.[1] ?? '';

/**
 * Verbo: nivel | infinitivo (auf·stehen si es separable) | español | «er, pasado, participio» si es irregular | marcas | nota | formas en español.
 * Marcas: s = sein, b = haben o sein, r = reflexivo, d = reflexivo con mir, i = impersonal.
 */
export function parseVerb(line: string): Verb {
  const [level, raw, es, irregular = '', flags = '', note = '', forms = ''] = line.split('|').map((x) => x.trim());
  const [a, b] = raw.split('·');
  const prefix = b ? a : '';
  const base = b ?? a;
  const inf = prefix + base;
  const stem = stemOf(base);
  const e = needsE(stem) ? 'e' : '';
  const [er, pastSg, core] = irregular ? irregular.split(' ') : [undefined, `${stem}${e}te`, `${INSEPARABLE.test(base) || /ier(en)$/.test(base) ? '' : 'ge'}${stem}${e}t`];
  const kind: Kind = MODAL.includes(base) ? 'modal' : !irregular ? 'regular' : pastSg!.endsWith('te') ? 'mixto' : 'irregular';
  return {
    id: inf + (flags.includes('r') ? '-sich' : flags.includes('d') ? '-mir' : ''), inf, es, level: level as Level, kind, prefix,
    aux: flags.includes('s') ? 'sein' : flags.includes('b') ? 'beide' : 'haben',
    refl: flags.includes('r') ? 'mich' : flags.includes('d') ? 'mir' : undefined,
    impersonal: flags.includes('i') || undefined,
    pres: present(base, er === '=' ? undefined : er), past: preterite(pastSg!), part: prefix + core!, konj: prefix ? undefined : KONJ[base],
    pattern: kind === 'irregular' && !PRESENT[base] ? `${vowel(stem)} – ${vowel(pastSg!)} – ${vowel(core!.replace(/ien$/, 'ie').replace(/e?n$/, ''))}` : kind === 'irregular' ? 'único' : undefined,
    note: note || undefined, spanish: spanishOf(es, forms),
  };
}

const PEOPLE = ['ich', 'du', 'er / sie', 'wir', 'ihr', 'sie / Sie'];
export const WHO: Record<string, string> = { ich: 'yo', du: 'tú', 'er / sie': 'él / ella', wir: 'nosotros', ihr: 'vosotros', 'sie / Sie': 'ellos / usted', es: 'impersonal' };
const MICH = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
const MIR = ['mir', 'dir', 'sich', 'uns', 'euch', 'sich'];
const HABEN = PRESENT.haben.split(' ');
const SEIN = PRESENT.sein.split(' ');
const ends = (f: string) => [f, `${f}st`, f, `${f}n`, `${f}t`, `${f}n`];
const join = (...parts: string[]) => parts.filter(Boolean).join(' ');
const self = (v: Verb, i: number) => (v.refl ? (v.refl === 'mir' ? MIR : MICH)[i] : '');

export const nameOf = (v: Verb) => (v.refl ? `sich ${v.inf}` : v.inf);

export function tenses(v: Verb): Tense[] {
  const rows = (f: (i: number) => string): Row[] => (v.impersonal ? [{ who: 'es', form: f(2) }] : PEOPLE.map((who, i) => ({ who, form: f(i) })));
  const s = v.spanish;
  const me = /^me /.test(s.pres) ? 'me ' : '';
  const sein = v.aux === 'sein';
  const had = sein ? preterite('war') : preterite('hatte');
  return [
    { id: 'pres', nl: 'Präsens', es: 'Presente', spanish: s.pres, rows: rows((i) => join(v.pres[i], self(v, i), v.prefix)) },
    { id: 'perf', nl: 'Perfekt', es: 'Indefinido o perfecto', spanish: `${s.pret} · ${me}${/á( |$)/.test(s.fut) ? 'ha' : 'he'} ${s.part}`, rows: rows((i) => join((sein ? SEIN : HABEN)[i], self(v, i), v.part)) },
    { id: 'past', nl: 'Präteritum', es: 'Imperfecto o indefinido, en textos', spanish: `${s.impf} · ${s.pret}`, rows: rows((i) => join(v.past[i], self(v, i), v.prefix)) },
    { id: 'plus', nl: 'Plusquamperfekt', es: 'Pluscuamperfecto', spanish: `${me}había ${s.part}`, rows: rows((i) => join(had[i], self(v, i), v.part)) },
    { id: 'fut', nl: 'Futur I', es: 'Futuro', spanish: s.fut, rows: rows((i) => join(PRESENT.werden.split(' ')[i], self(v, i), v.inf)) },
    { id: 'cond', nl: 'Konjunktiv II', es: 'Condicional', spanish: s.fut.replace(/[éá]( |$)/, 'ía$1'), rows: rows((i) => (v.konj ? join(ends(v.konj)[i], self(v, i)) : join(ends('würde')[i], self(v, i), v.inf))) },
  ];
}

/** Imperativo de «du». */
export function imperative(v: Verb): string | null {
  if (v.kind === 'modal' || v.impersonal || isThing(v)) return null;
  const base = v.inf.slice(v.prefix.length);
  const stem = stemOf(base);
  const special: Record<string, string> = { sein: 'sei', haben: 'hab', werden: 'werde', wissen: 'wisse', tun: 'tu' };
  // Solo e → i pasa al imperativo (nimm, lies); la diéresis no (fahr, no «fähr»).
  const shifted = /i/.test(vowel(v.pres[1].replace(/s?t$/, ''))) && /^[eäö]$/.test(vowel(stem));
  const form = special[base] ?? (shifted ? (/tt$/.test(v.pres[2]) ? v.pres[2] : v.pres[2].slice(0, -1)) : /[^aeiouäöü]e[lr]$|ig$/.test(stem) || needsE(stem) ? v.pres[0] : stem);
  return join(form, v.refl ? (v.refl === 'mir' ? 'dir' : 'dich') : '', v.prefix);
}

const er = (v: Verb) => `${v.pres[2]}${v.prefix ? ` ${v.prefix}` : ''}`;
const auxOf = (v: Verb) => (v.aux === 'sein' ? 'ist' : v.aux === 'beide' ? 'hat / ist' : 'hat');
export const chief = (v: Verb) => `${er(v)} · ${auxOf(v)} ${v.part}`;
export const spoken = (v: Verb) => `${nameOf(v)}. ${v.past[2]}. ${v.part}`;
export const summary = (v: Verb) => `${v.inf}, ${er(v)}, ${v.past[2]}${v.prefix ? ` ${v.prefix}` : ''}, ${auxOf(v)} ${v.part}.`;
export const searchForms = (v: Verb) => [v.inf, nameOf(v), v.inf.slice(v.prefix.length), ...v.pres, ...v.past, v.part];
export const extra = (v: Verb) => (v.kind === 'modal' ? `Con otro verbo, el Perfekt usa dos infinitivos: «ich habe arbeiten ${v.inf}». Al hablar se prefiere el Präteritum: «ich ${v.past[0]} arbeiten».` : null);

/** En el sur se dice «ich bin gesessen»: con estos no se pregunta el auxiliar. */
const SOUTH = /^(sitzen|stehen|liegen)$/;

export function explain(v: Verb): string {
  const rule = v.kind === 'regular' ? `Regular: en pasado lleva -te y el participio acaba en -t.${/ieren$/.test(v.inf) ? ' Los verbos en -ieren no llevan ge-.' : ''}`
    : v.kind === 'mixto' ? (v.part.endsWith('n') || vowel(stemOf(v.inf)) === vowel(v.past[0].replace(/te$/, '')) ? 'Mixto: mezcla formas regulares e irregulares.' : 'Mixto: cambia la vocal, pero lleva las terminaciones regulares.')
    : v.kind === 'modal' ? 'Se usa con otro infinitivo al final de la frase, sin «zu».'
    : v.pattern === 'único' ? 'No sigue un patrón: apréndelo de memoria.'
    : `Patrón: ${v.pattern}.`;
  const shift = v.kind !== 'modal' && v.pattern !== 'único' && v.kind !== 'regular' && vowel(stemOf(v.inf)) !== vowel(v.pres[2].replace(/e?t$/, '')) ? ` En presente cambia con ${v.inf === 'wissen' ? 'ich, du y er' : 'du y er'}: ${er(v)}.` : '';
  return `${rule}${shift} Auxiliar: ${v.aux === 'beide' ? 'haben o sein' : v.aux}.${v.impersonal ? ' Solo se usa con «es».' : ''}`;
}

export const FILTERS: FilterInfo<Verb>[] = [
  { value: 'todos', label: 'Todos', test: () => true, about: 'Busca en español o en alemán, también por una forma conjugada: «ging», «gegessen».' },
  { value: 'regular', label: 'Regulares', test: (v) => v.kind === 'regular', about: 'Raíz + te en pasado y ge- + raíz + t en el participio: machen, machte, gemacht.' },
  { value: 'irregular', label: 'Irregulares', test: (v) => v.kind !== 'regular', about: 'Cambian la vocal, y el participio suele acabar en -en. Muchos siguen un patrón: trinken, trank, getrunken.' },
  { value: 'modal', label: 'Modales', test: (v) => v.kind === 'modal', about: 'Llevan otro verbo en infinitivo al final, sin «zu». Ich y er tienen la misma forma.' },
  { value: 'separable', label: 'Separables', test: (v) => !!v.prefix, about: 'El prefijo se va al final: anrufen, ich rufe dich an. En el participio, «ge» queda en medio: angerufen.' },
  { value: 'reflexivo', label: 'Reflexivos', test: (v) => !!v.refl, about: 'Llevan mich, dich, sich, uns, euch, sich. Si ya hay otro complemento directo, mir y dir.' },
  { value: 'sein', label: 'Con sein', test: (v) => v.aux !== 'haben', about: 'Forman el Perfekt con sein: movimiento de un sitio a otro o cambio de estado, más sein y bleiben.' },
];

const pick = <T>(list: T[], rng: Rng): T => list[Math.floor(rng() * list.length)];
const uniq = (list: string[]) => [...new Set(list)];
/** Formas que también son correctas y no pueden salir como error: «er backt» o «er bäckt». */
const ALSO: Record<string, string> = { backen: 'backt' };
const easy = (v: Verb) => v.level === 'A0' || v.level === 'A1';

export function formQuestion(v: Verb, rng: Rng): Question {
  // El pasado se practica sobre todo en Perfekt, que es el que se usa al hablar.
  const which = rng() < 0.4 ? 'pres' : v.kind === 'modal' || ['sein', 'haben'].includes(v.inf) || rng() < 0.35 ? 'past' : 'perf';
  const t = tenses(v).find((x) => x.id === which)!;
  const person = isThing(v) ? 1 : pick([0, 1, 2] as const, rng);
  const i = [0, 2, 3][person];
  const who = isThing(v) ? 'das' : PEOPLE[i].split(' /')[0];
  const right = t.rows[i].form;
  let wrong: string[];
  if (which === 'perf') {
    const aux = (v.aux === 'sein' ? SEIN : HABEN)[i];
    const other = (v.aux === 'sein' ? HABEN : SEIN)[i];
    const base = v.inf.slice(v.prefix.length);
    const ge = v.part.startsWith(`${v.prefix}ge`) && !base.startsWith('ge') ? 'ge' : '';
    // Terminación contraria: «gekaufen» o «getrinkt».
    const fake = v.prefix + ge + (v.kind === 'regular' ? base : `${stemOf(base)}${needsE(stemOf(base)) ? 'e' : ''}t`);
    const tail = (a: string, p: string) => join(a, self(v, i), p);
    wrong = [...(v.aux === 'beide' || SOUTH.test(v.inf) ? [] : [tail(other, v.part)]), tail(aux, fake), tail(aux, v.inf)];
  } else {
    const tail = (f: string) => join(f, self(v, i), v.prefix);
    wrong = shuffle([...v.pres, ...v.past.slice(0, 4), `${stemOf(v.inf.slice(v.prefix.length))}te`], rng).map(tail);
  }
  const options = uniq(wrong).filter((f) => f !== right && f !== ALSO[v.inf]).slice(0, 2);
  const es = meaning(v, which !== 'pres', person);
  return {
    ask: `${who} … (${nameOf(v)})`,
    es: easy(v) ? (which === 'perf' ? es[1] : es.join(' o ')) : undefined,
    hint: `${t.nl}: ${t.es.toLowerCase()} de «${v.es}»`,
    options: shuffle([right, ...options], rng), answer: right,
    why: `${v.kind === 'regular' ? 'Regular: ' : ''}${summary(v)}${v.kind === 'regular' ? '' : ' Hay que memorizarlo.'}`,
    say: `${who} ${right}`,
  };
}

export function auxQuestion(v: Verb): Question | null {
  if (v.kind === 'modal' || v.aux === 'beide' || SOUTH.test(v.inf)) return null;
  const tail = join(self(v, 0), v.part);
  const right = `Ich ${v.aux === 'sein' ? 'bin' : 'habe'} ${tail}`;
  return {
    ask: `¿Haben o sein? «${nameOf(v)}»`, es: easy(v) ? `«${v.spanish.pret}»` : undefined, hint: v.es,
    options: [`Ich habe ${tail}`, `Ich bin ${tail}`], answer: right,
    why: v.aux === 'sein' ? 'Con «sein»: expresa un cambio de lugar o de estado (o es sein / bleiben).' : 'Con «haben», como la mayoría de los verbos y todos los reflexivos.',
    say: right,
  };
}
