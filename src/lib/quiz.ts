import { STRUCTURES, TENSES, TOPICS } from '../data/grammar.ts';
import { IDIOMS } from '../data/idioms.ts';
import { VERBS } from '../data/verbs.ts';
import { nameOf, tenses, type Verb } from './conjugate.ts';
import { isThing, meaning } from './meaning.ts';
import { shuffle } from './exercises.ts';
import { LEVELS, upTo, type Level } from './levels.ts';

export type Question = { ask: string; /** Lo que hay que decir, en español. */ es?: string; hint?: string; options: string[]; answer: string; why: string; say?: string };
type Rng = () => number;

const pick = <T>(list: T[], rng: Rng): T => list[Math.floor(rng() * list.length)];
const uniq = (list: string[]) => [...new Set(list)];

/** Errores verosímiles: otras formas del verbo y la terminación contraria (-te / -de). */
function wrongForms(v: Verb, right: string, all: string[]): string[] {
  const swapped = v.kind === 'regular' ? [right.replace(/te(n?)$/, 'de$1'), right.replace(/de(n?)$/, 'te$1')] : [`${v.ik}te`, `${v.ik}de`];
  return uniq([...swapped, ...all]).filter((f) => f !== right);
}

function formQuestion(v: Verb, rng: Rng): Question {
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

function auxQuestion(v: Verb): Question {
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

function kindQuestion(v: Verb): Question {
  return {
    ask: `«${nameOf(v)}» (${v.es}), ¿regular o irregular?`,
    options: ['Regular', 'Irregular'],
    answer: v.kind === 'regular' ? 'Regular' : 'Irregular',
    why: `${v.inf}, ${v.pastSg}${v.prefix ? ` ${v.prefix}` : ''}, ${v.part}.`,
  };
}

function topicQuestions(levels: Level[]): Question[] {
  return TOPICS.filter((t) => t.mistake && levels.includes(t.level)).map((t) => ({
    ask: `«${t.mistake!.es}»`,
    hint: t.title,
    options: [t.mistake!.wrong, t.mistake!.right],
    answer: t.mistake!.right,
    why: t.how,
    say: t.mistake!.right,
  }));
}

/** Práctica mezclada hasta el nivel elegido. */
export function buildPractice(level: Level, rng: Rng = Math.random, size = 12): Question[] {
  const levels = upTo(level);
  // La mitad son del nivel elegido; el resto repasa los anteriores.
  const mixed = shuffle(VERBS.filter((v) => levels.includes(v.level)), rng);
  const own = mixed.filter((v) => v.level === level);
  const rest = mixed.filter((v) => v.level !== level);
  const pool = rest.length ? own.flatMap((v, i) => (rest[i] ? [v, rest[i]] : [v])) : own;
  const topics = shuffle(topicQuestions(levels), rng).slice(0, 4).map((q) => ({ ...q, options: shuffle(q.options, rng) }));
  const out: Question[] = [...topics];
  for (const [i, v] of pool.entries()) {
    if (out.length >= size) break;
    if (v.impersonal || (isThing(v) && i % 4 === 1)) out.push(kindQuestion(v));
    else if (i % 4 === 1 && v.kind !== 'modal' && v.aux !== 'beide') out.push(auxQuestion(v));
    else if (i % 4 === 3) out.push(kindQuestion(v));
    else out.push(formQuestion(v, rng));
  }
  return shuffle(out, rng);
}

/** Modismos: se ve el original y se elige el equivalente español. */
export function buildIdioms(level: Level, rng: Rng = Math.random, size = 10): Question[] {
  const levels = upTo(level);
  const mixed = shuffle(IDIOMS.filter((x) => levels.includes(x.level)), rng);
  const chosen = [...mixed.filter((x) => x.level === level), ...mixed.filter((x) => x.level !== level)].slice(0, size);
  return shuffle(chosen, rng).map((x) => ({
    ask: `«${x.nl}»`,
    hint: '¿Cómo lo dirías en español?',
    options: shuffle([x.es, ...shuffle(IDIOMS.filter((o) => o.id !== x.id), rng).slice(0, 2).map((o) => o.es)], rng),
    answer: x.es,
    why: `Palabra por palabra: «${x.literal}». ${x.use}`,
    say: x.nl,
  }));
}

export type LevelQuestion = Question & { level: Level };
const q = (level: Level, ask: string, answer: string, wrong: [string, string], why: string): LevelQuestion => ({ level, ask, answer, options: [answer, ...wrong], why });

const PLACEMENT: LevelQuestion[] = [
  q('A0', '¿Qué significa «Tot ziens»?', 'Adiós', ['Gracias', 'Buenos días'], 'Es la despedida habitual.'),
  q('A0', '«Me llamo Ana»', 'Ik heet Ana', ['Ik heb Ana', 'Mij heet Ana'], 'Heten no es reflexivo.'),
  q('A0', '«¿Dónde vives?»', 'Waar woon je?', ['Waar je woont?', 'Hoe woon je?'], 'En las preguntas el verbo va antes del sujeto.'),
  q('A0', '«Tengo treinta años»', 'Ik ben dertig jaar', ['Ik heb dertig jaar', 'Ik ben drie jaar'], 'La edad va con zijn.'),
  q('A1', '«Mañana trabajo»', 'Morgen werk ik', ['Morgen ik werk', 'Morgen werken ik'], 'El verbo ocupa el segundo lugar.'),
  q('A1', '«No tengo tiempo»', 'Ik heb geen tijd', ['Ik heb niet tijd', 'Ik niet heb tijd'], 'Geen niega nombres sin artículo.'),
  q('A1', '«Het is half acht». ¿Qué hora es?', '7:30', ['8:30', '8:00'], 'Media hora antes de las ocho.'),
  q('A1', '«Quiero comprar un café»', 'Ik wil een koffie kopen', ['Ik wil kopen een koffie', 'Ik wil een koffie te kopen'], 'El infinitivo va al final y sin «te».'),
  q('A2', '«Fui a Ámsterdam»', 'Ik ben naar Amsterdam gegaan', ['Ik heb naar Amsterdam gegaan', 'Ik ben naar Amsterdam gegaat'], 'Gaan se conjuga con zijn, y el participio va al final.'),
  q('A2', 'Ik kom niet, omdat …', 'ik ziek ben', ['ik ben ziek', 'ben ik ziek'], 'Tras omdat, el verbo va al final.'),
  q('A2', '«Llevo dos años viviendo aquí»', 'Ik woon hier al twee jaar', ['Ik heb hier twee jaar gewoond', 'Ik woonde hier twee jaar'], 'Sigue siendo verdad: presente + al.'),
  q('A2', 'Pasado de «reizen»: ik …', 'reisde', ['reiste', 'ries'], 'La raíz es «reiz-», y la z no está en ’t kofschip.'),
  q('B1', '«Si tuviera tiempo, iría»', 'Als ik tijd had, zou ik gaan', ['Als ik tijd had, ik zou gaan', 'Als ik tijd zal hebben, ga ik'], 'Imperfectum + zou, con inversión.'),
  q('B1', '«Cuando era pequeño…»', 'Toen ik klein was…', ['Als ik klein was…', 'Wanneer was ik klein…'], 'Toen para una época del pasado.'),
  q('B1', '«He tenido que trabajar»', 'Ik heb moeten werken', ['Ik heb gemoeten werken', 'Ik ben moeten werken'], 'Doble infinitivo.'),
  q('B2', '«Cuanto más esperas, más caro se vuelve»', 'Hoe langer je wacht, hoe duurder het wordt', ['Hoe meer je wacht, meer duur het wordt', 'Hoe langer wacht je, hoe duurder wordt het'], 'Hoe + comparativo en las dos partes, con el verbo al final.'),
  q('B2', '«Dat valt best mee» significa…', 'No es para tanto', ['Se cae enseguida', 'Viene con nosotros'], 'Meevallen: resultar mejor de lo esperado.'),
  q('B2', '«Eso tendría que haberse hecho ayer»', 'Dat had gisteren gedaan moeten worden', ['Dat had gisteren moeten doen', 'Dat heeft gisteren gemoeten gedaan'], 'Pasiva con modal: participio + moeten + worden.'),
  q('B2', '«De minister zou aftreden», en una noticia:', 'Se dice que va a dimitir', ['Ha dimitido seguro', 'Le gustaría dimitir'], '«Zou» marca que es una información sin confirmar.'),
  q('B1', '«Aquí se habla neerlandés»', 'Hier wordt Nederlands gesproken', ['Hier spreekt zich Nederlands', 'Hier is Nederlands spreken'], 'Pasiva con worden.'),
];

export const buildPlacement = (rng: Rng = Math.random): LevelQuestion[] =>
  LEVELS.flatMap((l) => PLACEMENT.filter((x) => x.level === l)).map((x) => ({ ...x, options: shuffle(x.options, rng) }));

/** Empiezas en el primer nivel en el que fallas más de una de cuatro. */
export function placementLevel(results: { level: Level; ok: boolean }[]): Level {
  return LEVELS.find((l) => results.filter((r) => r.level === l && r.ok).length < 3) ?? 'B2';
}

export const COUNTS = { verbs: VERBS.length, tenses: TENSES.length, structures: STRUCTURES.length };
