import type { FilterInfo, Question, Rng, Row, Tense } from '../../data/types.ts';
import { shuffle } from '../../lib/exercises.ts';
import type { Level } from '../../lib/levels.ts';
import { isThing, meaning } from '../../lib/meaning.ts';
import { spanishOf, type Spanish } from '../../lib/spanish.ts';

export type Kind = 'regular' | 'irregular' | 'modal';
export type Verb = {
  id: string; inf: string; es: string; level: Level; kind: Kind;
  impersonal?: boolean; stative?: boolean;
  /** Primera palabra y, en los compuestos («get up»), el resto. */
  base: string; rest: string;
  third: string; past: string; part: string; ing: string;
  pattern?: string; note?: string;
  spanish: Spanish;
};

/** Irregulares: pasado y participio. Los compuestos con prefijo (understand, overcome) están escritos aparte. */
const ODD: Record<string, string> = Object.fromEntries(`
be was been;have had had;do did done;go went gone;say said said;get got got;make made made;know knew known;think thought thought;take took taken;see saw seen;come came come
find found found;give gave given;tell told told;feel felt felt;become became become;leave left left;put put put;mean meant meant;keep kept kept;let let let;begin began begun;show showed shown
hear heard heard;run ran run;bring brought brought;write wrote written;sit sat sat;stand stood stood;lose lost lost;pay paid paid;meet met met;set set set;lead led led;understand understood understood
speak spoke spoken;read read read;spend spent spent;grow grew grown;win won won;buy bought bought;send sent sent;build built built;fall fell fallen;cut cut cut;sell sold sold;drive drove driven
eat ate eaten;drink drank drunk;sleep slept slept;sing sang sung;swim swam swum;fly flew flown;break broke broken;choose chose chosen;wear wore worn;wake woke woken;forget forgot forgotten
teach taught taught;catch caught caught;cost cost cost;hurt hurt hurt;hit hit hit;shut shut shut;throw threw thrown;draw drew drawn;ride rode ridden;hold held held;lend lent lent;steal stole stolen
hide hid hidden;bite bit bitten;blow blew blown;fight fought fought;feed fed fed;shake shook shaken;shine shone shone;shoot shot shot;ring rang rung;rise rose risen;light lit lit;deal dealt dealt
lie lay lain;lay laid laid;bend bent bent;freeze froze frozen;forgive forgave forgiven;quit quit quit;spread spread spread;stick stuck stuck;swear swore sworn;sweep swept swept;tear tore torn
bet bet bet;bleed bled bled;burst burst burst;dig dug dug;hang hung hung;overcome overcame overcome;seek sought sought;shrink shrank shrunk;sink sank sunk;split split split;spring sprang sprung
strike struck struck;swing swung swung;undertake undertook undertaken;withdraw withdrew withdrawn;withstand withstood withstood;bear bore borne;beat beat beaten;arise arose arisen;bind bound bound;overtake overtook overtaken
foresee foresaw foreseen;mislead misled misled;undergo underwent undergone;weep wept wept;overhear overheard overheard;misunderstand misunderstood misunderstood;rebuild rebuilt rebuilt;undo undid undone;uphold upheld upheld;cling clung clung;flee fled fled
`.trim().split(/[;\n]/).map((x) => { const [k, ...f] = x.trim().split(' '); return [k, f.join(' ')]; }));

const MODALS: Record<string, { past: string; no: string; pastNo: string; noEs?: string }> = {
  can: { past: 'could', no: "can't", pastNo: "couldn't" },
  must: { past: 'had to', no: "mustn't", pastNo: "didn't have to" },
  should: { past: 'should have…', no: "shouldn't", pastNo: "shouldn't have…" },
  may: { past: 'may have…', no: 'may not', pastNo: 'may not have…', noEs: 'no puedo · puede que no' },
  might: { past: 'might have…', no: 'might not', pastNo: 'might not have…', noEs: 'puede que no' },
};

/** Con varias sílabas, la consonante se dobla si el acento cae al final. Las en -l la doblan siempre en inglés británico. */
const DOUBLE = /^(prefer|refer|admit|permit|commit|regret|occur|control|cancel|travel|label|fulfil|equip|transfer|rebel|begin|forget|submit|omit|quarrel|model|signal|quit|input)$/;
const doubles = (b: string) => DOUBLE.test(b) || (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(b) && b.length > 2);
const twice = (b: string) => (doubles(b) ? b + b.slice(-1) : b);

const thirdOf = (b: string) => (({ be: 'is', have: 'has' } as Record<string, string>)[b] ?? (/(s|sh|ch|x|z|o)$/.test(b) ? `${b}es` : /[^aeiou]y$/.test(b) ? `${b.slice(0, -1)}ies` : `${b}s`));
const ingOf = (b: string) => (/ie$/.test(b) ? `${b.slice(0, -2)}ying` : /[^eoy]e$/.test(b) && b !== 'be' ? `${b.slice(0, -1)}ing` : `${twice(b)}ing`);
const edOf = (b: string) => (/e$/.test(b) ? `${b}d` : /[^aeiou]y$/.test(b) ? `${b.slice(0, -1)}ied` : `${twice(b)}ed`);

/** Verbo: nivel | infinitivo | español | marcas (i impersonal, s de estado, m modal, r regular pese a la lista) | nota | formas en español. */
export function parseVerb(line: string): Verb {
  const [level, inf, es, flags = '', note = '', forms = ''] = line.split('|').map((x) => x.trim());
  const [base, ...more] = inf.split(' ');
  const rest = more.length ? ` ${more.join(' ')}` : '';
  const common = { id: inf.replace(/ /g, '-'), inf, es, level: level as Level, base, rest, note: note || undefined, spanish: spanishOf(es, forms), impersonal: flags.includes('i') || undefined, stative: flags.includes('s') || undefined };
  const modal = flags.includes('m') ? MODALS[base] : undefined;
  if (modal) return { ...common, kind: 'modal', third: base, past: modal.past, part: '', ing: '', pattern: 'modal' };
  const odd = flags.includes('r') ? undefined : ODD[base]?.split(' ');
  const [past, part] = odd ?? [edOf(base), edOf(base)];
  const pattern = !odd ? undefined
    : past === base && part === base ? 'las tres formas iguales'
    : past === part ? 'pasado y participio iguales'
    : part === base ? 'el participio vuelve a la base'
    : /i.*a.*u/.test(base + past + part) && base.length <= 6 ? 'i – a – u' : /e?n$/.test(part) ? 'participio en -n' : 'único';
  return { ...common, kind: odd ? 'irregular' : 'regular', third: thirdOf(base), past, part, ing: ingOf(base), pattern };
}

const PEOPLE = ['I', 'you', 'he / she / it', 'we', 'they'];
export const WHO: Record<string, string> = { I: 'yo', you: 'tú, usted, vosotros', 'he / she / it': 'él, ella, ello', we: 'nosotros', they: 'ellos', it: 'impersonal' };

export const nameOf = (v: Verb) => v.inf;
const presOf = (v: Verb, i: number) => (v.base === 'be' ? ['am', 'are', 'is', 'are', 'are'][i] : i === 2 ? v.third : v.base) + v.rest;
const pastOf = (v: Verb, i: number) => (v.base === 'be' ? ['was', 'were', 'was', 'were', 'were'][i] : v.past) + v.rest;
const be = (i: number) => ['am', 'are', 'is', 'are', 'are'][i];
const was = (i: number) => (i === 0 || i === 2 ? 'was' : 'were');
const notPres = (v: Verb, i: number) => (v.kind === 'modal' ? MODALS[v.base].no : v.base === 'be' ? ["am not", "aren't", "isn't", "aren't", "aren't"][i] + v.rest : `${i === 2 ? "doesn't" : "don't"} ${v.inf}`);

/** Gerundio español, desde la tercera persona del pasado: pidió → pidiendo, leyó → leyendo. */
function gerund(v: Verb): string {
  const [head, ...tail] = v.es.split(' ');
  const inf = head.replace(/se$/, '');
  const end = tail.length ? ` ${tail.join(' ')}` : '';
  const odd: Record<string, string> = { ir: 'yendo', decir: 'diciendo', venir: 'viniendo', poder: 'pudiendo', 'reír': 'riendo', 'sonreír': 'sonriendo', 'freír': 'friendo', predecir: 'prediciendo', contradecir: 'contradiciendo' };
  if (odd[inf]) return odd[inf] + end;
  const root = inf.slice(0, -2);
  if (inf.endsWith('ar')) return `${root}ando${end}`;
  if (/[aeou]$/.test(root) && !/[gq]u$/.test(root)) return `${root}yendo${end}`;
  if (inf.endsWith('ir')) {
    const el = meaning({ ...v, inf: '-' }, true, 1)[1].replace(/[«»]/g, '').replace(/^él /, '').replace(/^(se|le|me) /, '').split(' ')[0];
    if (/[^aeiou]ió$/.test(el) || /uió$/.test(el)) return `${el.slice(0, -2)}iendo${end}`;
  }
  return `${root}iendo${end}`;
}

export function tenses(v: Verb): Tense[] {
  const rows = (f: (i: number) => string): Row[] => (v.impersonal ? [{ who: 'it', form: f(2) }] : PEOPLE.map((who, i) => ({ who, form: f(i) })));
  const s = v.spanish;
  if (v.kind === 'modal') {
    const m = MODALS[v.base];
    const have = m.past.endsWith('…');
    const done = `${m.past.replace('…', '')}${have ? ' done' : ''}`;
    return [
      { id: 'pres', nl: 'Present', es: 'Presente: igual en todas las personas', spanish: s.pres, rows: rows(() => v.base) },
      { id: 'neg', nl: 'Negative', es: 'Negativo, sin «don’t»', spanish: m.noEs ?? `no ${s.pres}`, rows: rows(() => m.no) },
      { id: 'past', nl: have ? 'Modal + have done' : 'Past', es: have ? 'Para hablar del pasado' : 'Pasado', spanish: have ? `${s.pres} haber hecho` : `${s.pret} · ${s.impf}`, rows: rows(() => done) },
    ];
  }
  const me = /^me /.test(s.pres) ? 'me ' : '';
  const far = /á( |$)/.test(s.fut);
  const has = far ? 'ha' : 'he';
  const go = `${me}${far ? 'va' : 'voy'} a ${v.es.replace(/se( |$)/, '$1')}`;
  const ger = gerund(v);
  const list: Tense[] = [
    { id: 'pres', nl: 'Present simple', es: 'Presente: hábitos y hechos', spanish: s.pres, rows: rows((i) => presOf(v, i)) },
    { id: 'neg', nl: 'Present negative', es: 'Presente en negativo', spanish: `no ${s.pres}`, rows: rows((i) => notPres(v, i)) },
    { id: 'cont', nl: 'Present continuous', es: 'Lo que pasa ahora mismo', spanish: `${me}${far ? 'está' : 'estoy'} ${ger}`, rows: rows((i) => `${be(i)} ${v.ing}${v.rest}`) },
    { id: 'past', nl: 'Past simple', es: 'Indefinido e imperfecto', spanish: `${s.pret} · ${s.impf}`, rows: rows((i) => pastOf(v, i)) },
    { id: 'pcont', nl: 'Past continuous', es: 'Lo que estaba pasando', spanish: `${me}estaba ${ger}`, rows: rows((i) => `${was(i)} ${v.ing}${v.rest}`) },
    { id: 'used', nl: 'Used to', es: 'Antes sí, ahora ya no', spanish: `antes ${s.impf}`, rows: rows(() => `used to ${v.inf}`) },
    { id: 'perf', nl: 'Present perfect', es: 'Perfecto: sin decir cuándo', spanish: `${me}${has} ${s.part}`, rows: rows((i) => `${i === 2 ? 'has' : 'have'} ${v.part}${v.rest}`) },
    { id: 'plus', nl: 'Past perfect', es: 'Pluscuamperfecto', spanish: `${me}había ${s.part}`, rows: rows(() => `had ${v.part}${v.rest}`) },
    { id: 'near', nl: 'Going to', es: 'Ir a + infinitivo: planes', spanish: go, rows: rows((i) => `${be(i)} going to ${v.inf}`) },
    { id: 'fut', nl: 'Will', es: 'Futuro: decisiones y predicciones', spanish: s.fut, rows: rows(() => `will ${v.inf}`) },
    { id: 'cond', nl: 'Would', es: 'Condicional', spanish: s.fut.replace(/[éá]( |$)/, 'ía$1'), rows: rows(() => `would ${v.inf}`) },
    { id: 'pcond', nl: 'Would have', es: 'Condicional compuesto', spanish: `${me}habría ${s.part}`, rows: rows(() => `would have ${v.part}${v.rest}`) },
  ];
  // Los verbos de estado no se usan en continuo: «I know», nunca «I'm knowing».
  return v.stative ? list.filter((t) => t.id !== 'cont' && t.id !== 'pcont') : list;
}

export const imperative = (v: Verb): string | null => (v.impersonal || v.kind === 'modal' || (v.stative && v.inf !== 'be') ? null : v.inf);
export const chief = (v: Verb) => (v.kind === 'modal' ? `${v.base} · ${MODALS[v.base].no}` : v.base === 'be' ? 'am / is / are · was / were · been' : `${v.inf} · ${v.past}${v.rest} · ${v.part}${v.rest}`);
export const spoken = (v: Verb) => (v.kind === 'modal' ? `${v.base}. ${MODALS[v.base].no}` : `${v.inf}. ${pastOf(v, 2)}. ${v.part}${v.rest}`);
export const summary = (v: Verb) => (v.kind === 'modal' ? `${v.base}, ${MODALS[v.base].no}: igual en todas las personas y sin «to» detrás.` : v.base === 'be' ? 'I am, you are, he is; I was, you were; been.' : `${v.inf}, ${v.past}${v.rest}, ${v.part}${v.rest}.`);
export const searchForms = (v: Verb) => (v.kind === 'modal' ? [v.base, MODALS[v.base].past, MODALS[v.base].no] : [v.inf, v.base, v.third, v.past, v.part, v.ing, ...(v.base === 'be' ? ['am', 'are', 'is', 'were'] : [])]);
export const extra = (v: Verb) => (v.kind === 'modal' ? `Pregunta: ${v.base === 'can' ? 'Can' : v.base[0].toUpperCase() + v.base.slice(1)} I…? Detrás va el verbo sin «to».`
  : v.base === 'be' ? 'Pregunta sin «do», cambiando el orden: Are you…? Is he…? Was it…?'
  : v.impersonal ? `Preguntas: Does it ${v.inf}? Did it ${v.inf}?`
  : `Preguntas: Do you ${v.inf}? Does he ${v.inf}? Did you ${v.inf}? Negativo en pasado: I didn't ${v.inf}.`);

/** Varias palabras no siempre son un verbo con partícula: «get married» o «have to» no lo son. */
const FIXED = /^(be born|fall asleep|have to|get (dressed|married|rid of|used to)|take (part in|care of|advantage of|for granted))$/;
const phrasal = (v: Verb) => !!v.rest && !FIXED.test(v.inf);

export function explain(v: Verb): string {
  if (v.kind === 'modal') return 'Verbo modal: no lleva -s, ni «do», ni «to» detrás.';
  const sound = /[td]e?$/.test(v.base) ? '«id»' : /([pkxs]|sh|ch|ce|pe|ke|ff|augh|cough)$/.test(v.base) ? '«t»' : null;
  const rule = v.kind === 'regular' ? `Regular: ${v.past}.${sound ? ` La -ed suena ${sound}.` : ' En la -ed no se pronuncia la e.'}`
    : v.base === 'be' ? 'El más irregular: tiene formas propias para cada persona.'
    : v.pattern === 'único' ? 'Irregular: apréndelo de memoria.' : `Irregular. Patrón: ${v.pattern}.`;
  const particle = phrasal(v) ? ' Es un verbo con partícula: su significado no siempre se deduce de las palabras sueltas.' : '';
  return `${rule}${particle}${v.stative && v.base !== 'be' ? ' Verbo de estado: normalmente no se usa en continuo.' : ''}${v.impersonal ? ' Solo se usa con «it».' : ''}`;
}

export const FILTERS: FilterInfo<Verb>[] = [
  { value: 'todos', label: 'Todos', test: () => true, about: 'Busca en español o en inglés, también por una forma conjugada: «went», «bought».' },
  { value: 'regular', label: 'Regulares', test: (v) => v.kind === 'regular', about: 'Pasado y participio en -ed: work, worked, worked.' },
  { value: 'irregular', label: 'Irregulares', test: (v) => v.kind === 'irregular', about: 'Hay que memorizar tres formas: go, went, gone. Son los más usados.' },
  { value: 'iguales', label: 'Sin cambios', test: (v) => v.pattern === 'las tres formas iguales', about: 'Las tres formas se escriben igual: put, put, put. Ojo: «read» en pasado suena «red».' },
  { value: 'dos', label: 'Dos formas', test: (v) => v.pattern === 'pasado y participio iguales', about: 'Pasado y participio coinciden: buy, bought, bought.' },
  { value: 'iau', label: 'i – a – u', test: (v) => v.pattern === 'i – a – u', about: 'La vocal cambia siempre igual: sing, sang, sung.' },
  { value: 'frasal', label: 'Con partícula', test: phrasal, about: 'Phrasal verbs: la partícula cambia el significado. «Look» es mirar; «look for», buscar.' },
  { value: 'estado', label: 'De estado', test: (v) => !!v.stative, about: 'Gustos, ideas y posesión. Normalmente no van en continuo: «I want», no «I’m wanting».' },
  { value: 'modal', label: 'Modales', test: (v) => v.kind === 'modal', about: 'Can, must, should, may y might: sin -s, sin «do» y sin «to».' },
];

const pick = <T>(list: T[], rng: Rng): T => list[Math.floor(rng() * list.length)];
const uniq = (list: string[]) => [...new Set(list)];

/** Variantes también correctas: no pueden salir como respuesta falsa. */
const ALSO: Record<string, string> = { quit: 'quitted', bet: 'betted', show: 'showed' };

export function formQuestion(v: Verb, rng: Rng): Question {
  const easy = v.level === 'A0' || v.level === 'A1';
  if (v.kind === 'modal') {
    const right = MODALS[v.base].no;
    return {
      ask: `he … (${v.inf})`, es: easy ? meaning(v, false, 1)[0].replace('«él ', '«él no ') : undefined, hint: `Negativo de «${v.es}»`,
      options: shuffle([right, `doesn't ${v.base}`, `don't ${v.base}`], rng), answer: right, why: summary(v), say: `he ${right}`,
    };
  }
  const x = rng();
  const which = x < 0.35 ? 'pres' : easy || x < 0.7 ? 'past' : 'perf';
  const person = isThing(v) ? 1 : pick([0, 1, 1, 2] as const, rng);
  const i = [0, 2, 3][person];
  const who = isThing(v) ? 'it' : ['I', 'he', 'we'][person];
  const form = { pres: presOf(v, i), past: pastOf(v, i), perf: v.part + v.rest }[which];
  // Errores típicos: -s donde no toca, o tratar como regular un irregular.
  const wrong = [...shuffle([v.base === 'be' ? 'be' : v.base, v.third, v.past, v.part], rng), v.kind === 'irregular' && v.base !== 'be' ? edOf(v.base) : v.ing, v.ing].map((f) => f + v.rest);
  const options = uniq(wrong).filter((f) => f !== form && !(which !== 'pres' && f === ALSO[v.inf]) && !(which !== 'pres' && v.base === 'be' && f === 'was')).slice(0, 2);
  const names = { pres: 'Present simple: hábito', past: 'Past simple: pasado', perf: 'Present perfect: participio' };
  const all = meaning(v, which !== 'pres', person);
  return {
    ask: `${who}${which === 'perf' ? (person === 1 ? ' has' : ' have') : ''} … (${v.inf})`,
    es: easy ? all[which === 'past' ? 1 : 0] : undefined,
    hint: `${names[which]} de «${v.es}»`,
    options: shuffle([form, ...options], rng), answer: form,
    why: `${summary(v)}${which === 'pres' && person === 1 && v.base !== 'be' ? ' Con he, she e it, el presente lleva -s.' : v.kind === 'regular' ? ' Regular.' : ' Hay que memorizarlo.'}`,
    say: `${who}${which === 'perf' ? (person === 1 ? ' has' : ' have') : ''} ${form}`,
  };
}

/** Lo que más cuesta desde el español: negar con «do». */
export function auxQuestion(v: Verb): Question | null {
  if (v.kind === 'modal' || v.base === 'be' || v.impersonal) return null;
  const right = `He doesn't ${v.inf}`;
  return {
    ask: `Di que no: «He ${v.third}${v.rest}»`, hint: meaning(v, false, 1)[0].replace('«él ', '«él no '),
    options: [right, `He doesn't ${v.third}${v.rest}`, `He not ${v.third}${v.rest}`], answer: right,
    why: 'La -s pasa a «does»: el verbo vuelve a su forma base.', say: right,
  };
}
