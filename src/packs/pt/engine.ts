import type { FilterInfo, Question, Rng, Row, Tense } from '../../data/types.ts';
import { shuffle } from '../../lib/exercises.ts';
import type { Level } from '../../lib/levels.ts';
import { isThing, meaning } from '../../lib/meaning.ts';
import { spanishOf, type Spanish } from '../../lib/spanish.ts';

export type Kind = 'regular' | 'cambio' | 'irregular';
export type Verb = {
  id: string; inf: string; es: string; level: Level; kind: Kind;
  refl?: boolean; impersonal?: boolean;
  /** Todas las listas: eu, tu, ele, nós, eles. */
  pres: string[]; pret: string[]; impf: string[]; subj: string[];
  part: string; fut: string;
  pattern?: string; note?: string;
  spanish: Spanish;
};

type Odd = { pres: string; pret?: string; impf?: string; part?: string; fut?: string; subj?: string };
/** Irregulares de base. Los compuestos (manter, compor, prever) se forman a partir de ellos. */
const ODD: Record<string, Odd> = {
  ser: { pres: 'sou és é somos são', pret: 'fui foste foi fomos foram', impf: 'era eras era éramos eram', subj: 'seja sejas seja sejamos sejam' },
  estar: { pres: 'estou estás está estamos estão', pret: 'estive estiveste esteve estivemos estiveram', subj: 'esteja estejas esteja estejamos estejam' },
  ter: { pres: 'tenho tens tem temos têm', pret: 'tive tiveste teve tivemos tiveram', impf: 'tinha tinhas tinha tínhamos tinham' },
  haver: { pres: 'hei hás há havemos hão', pret: 'houve houveste houve houvemos houveram', subj: 'haja hajas haja hajamos hajam' },
  ir: { pres: 'vou vais vai vamos vão', pret: 'fui foste foi fomos foram', subj: 'vá vás vá vamos vão' },
  vir: { pres: 'venho vens vem vimos vêm', pret: 'vim vieste veio viemos vieram', impf: 'vinha vinhas vinha vínhamos vinham', part: 'vindo' },
  ver: { pres: 'vejo vês vê vemos veem', pret: 'vi viste viu vimos viram', part: 'visto' },
  dar: { pres: 'dou dás dá damos dão', pret: 'dei deste deu demos deram', subj: 'dê dês dê dêmos deem' },
  fazer: { pres: 'faço fazes faz fazemos fazem', pret: 'fiz fizeste fez fizemos fizeram', part: 'feito', fut: 'far' },
  dizer: { pres: 'digo dizes diz dizemos dizem', pret: 'disse disseste disse dissemos disseram', part: 'dito', fut: 'dir' },
  trazer: { pres: 'trago trazes traz trazemos trazem', pret: 'trouxe trouxeste trouxe trouxemos trouxeram', fut: 'trar' },
  poder: { pres: 'posso podes pode podemos podem', pret: 'pude pudeste pôde pudemos puderam' },
  querer: { pres: 'quero queres quer queremos querem', pret: 'quis quiseste quis quisemos quiseram', subj: 'queira queiras queira queiramos queiram' },
  saber: { pres: 'sei sabes sabe sabemos sabem', pret: 'soube soubeste soube soubemos souberam', subj: 'saiba saibas saiba saibamos saibam' },
  'pôr': { pres: 'ponho pões põe pomos põem', pret: 'pus puseste pôs pusemos puseram', impf: 'punha punhas punha púnhamos punham', part: 'posto', fut: 'por' },
  ler: { pres: 'leio lês lê lemos leem' },
  crer: { pres: 'creio crês crê cremos creem' },
  rir: { pres: 'rio ris ri rimos riem' },
  perder: { pres: 'perco perdes perde perdemos perdem' },
  valer: { pres: 'valho vales vale valemos valem' },
  pedir: { pres: 'peço pedes pede pedimos pedem' },
  medir: { pres: 'meço medes mede medimos medem' },
  ouvir: { pres: 'ouço ouves ouve ouvimos ouvem' },
  abrir: { pres: 'abro abres abre abrimos abrem', part: 'aberto' },
  escrever: { pres: 'escrevo escreves escreve escrevemos escrevem', part: 'escrito' },
  inscrever: { pres: 'inscrevo inscreves inscreve inscrevemos inscrevem', part: 'inscrito' },
  ganhar: { pres: 'ganho ganhas ganha ganhamos ganham', part: 'ganho' },
  gastar: { pres: 'gasto gastas gasta gastamos gastam', part: 'gasto' },
  pagar: { pres: 'pago pagas paga pagamos pagam', part: 'pago' },
  cobrir: { pres: 'cubro cobres cobre cobrimos cobrem', part: 'coberto' },
  descobrir: { pres: 'descubro descobres descobre descobrimos descobrem', part: 'descoberto' },
  mediar: { pres: 'medeio medeias medeia mediamos medeiam' },
  odiar: { pres: 'odeio odeias odeia odiamos odeiam' },
  doer: { pres: 'doo dóis dói doemos doem', pret: 'doí doeste doeu doemos doeram', impf: 'doía doías doía doíamos doíam', part: 'doído' },
};
/** Solo cambian en el participio: por lo demás son regulares. */
const ONLY_PART = ['abrir', 'escrever', 'inscrever', 'ganhar', 'gastar', 'pagar'];
const oddOf = (inf: string): [string, Odd] | null => {
  const key = Object.keys(ODD).filter((k) => {
    const stem = k === 'pôr' ? 'por' : k;
    if (inf === k) return true;
    // Compuestos reales, no coincidencias: «viver» no viene de «ver».
    return (stem === 'ter' && /^(man|ob|con|de|re|entre)ter$/.test(inf)) || (stem === 'por' && /^(com|dis|ex|im|pro|su|o|pres?su|trans)por$/.test(inf))
      || (stem === 'ver' && /^(pre|re|entre)ver$/.test(inf)) || (stem === 'vir' && /^(con|inter|pro)vir$/.test(inf)) || (stem === 'dizer' && /^(contra|pre|des)dizer$/.test(inf))
      || (stem === 'fazer' && /^(des|satis|re)fazer$/.test(inf)) || (stem === 'pedir' && /^(des|im)pedir$/.test(inf)) || (stem === 'ler' && inf === 'reler') || (stem === 'rir' && inf === 'sorrir')
      || (stem === 'escrever' && /^(d|pr)escrever$/.test(inf));
  })[0];
  return key ? [key, ODD[key]] : null;
};

const E_TO_I = /^(sent|consent|prefer|refer|transfer|difer|sugr|suger|fer|inger|diger|interfer|consegu|segu|persegu|prossegu|vest|desp|investe?|serv|ment|desment|repet|compet|divert|advert|convert|refle[ct]*t|invest|ader)$/;
const O_TO_U = /^(dorm|adorm|cobr|descobr|toss|engol)$/;
const U_TO_O = /^(sub|fug|sacud|consum|acud|cusp|sum)$/;

const tail = (inf: string) => (inf.endsWith('ôr') ? 'or' : inf.slice(-2));
/** La letra que mantiene el sonido delante de cada vocal: ficar → fiquei, conhecer → conheço. */
const soft = (root: string) => root.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/ç$/, 'c');

function regular(inf: string) {
  const end = tail(inf);
  const root = inf.slice(0, -2);
  const add = (r: string, list: string) => list.split(' ').map((x) => r + (x === '-' ? '' : x));
  let kind: Kind = 'regular';
  let pattern: string | undefined;
  let pres: string[]; let pret: string[]; let impf: string[]; let part: string;
  if (end === 'ar') {
    pres = add(root, 'o as a amos am');
    if (/e$/.test(root)) { pres = [`${root}io`, `${root}ias`, `${root}ia`, `${root}amos`, `${root}iam`]; kind = 'cambio'; pattern = '-ear: passeio, passeias'; }
    pret = [`${soft(root)}ei`, ...add(root, 'aste ou ámos aram')];
    impf = add(root, 'ava avas ava ávamos avam'); part = `${root}ado`;
  } else {
    const h = root.endsWith('gu') ? root.slice(0, -1) : /g$/.test(root) ? root.replace(/g$/, 'j') : root.replace(/c$/, 'ç');
    pres = [`${h}o`, ...add(root, end === 'er' ? 'es e emos em' : 'es e imos em')];
    pret = add(root, end === 'er' ? 'i este eu emos eram' : 'i iste iu imos iram');
    impf = add(root, 'ia ias ia íamos iam'); part = `${root}ido`;
    if (end === 'ir') {
      if (E_TO_I.test(root)) { pres[0] = pres[0].replace(/e(?=[^e]*o$)/, 'i'); kind = 'cambio'; pattern = 'e → i en «eu»'; }
      if (O_TO_U.test(root)) { pres[0] = pres[0].replace(/o(?=[^o]*o$)/, 'u'); kind = 'cambio'; pattern = 'o → u en «eu»'; }
      if (U_TO_O.test(root)) { const o = root.replace(/u(?=[^u]*$)/, 'o'); pres = [pres[0], `${o}es`, `${o}e`, pres[3], `${o}em`]; kind = 'cambio'; pattern = 'u → o en «tu», «ele» y «eles»'; }
      if (/a$/.test(root)) {
        // sair, cair
        pres = [`${root}io`, `${root}is`, `${root}i`, `${root}ímos`, `${root}em`];
        pret = [`${root}í`, `${root}íste`, `${root}iu`, `${root}ímos`, `${root}íram`];
        impf = [`${root}ía`, `${root}ías`, `${root}ía`, `${root}íamos`, `${root}íam`]; part = `${root}ído`; kind = 'irregular'; pattern = 'sair, cair';
      } else if (/u$/.test(root) && !/[gq]u$/.test(root)) {
        const o = /str$/.test(root.slice(0, -1)) && !/instr/.test(root) ? `${root.slice(0, -1)}ó` : root;
        pres = o === root ? [`${root}o`, `${root}is`, `${root}i`, `${root}ímos`, `${root}em`] : [`${root}o`, `${o}is`, `${o}i`, `${root}ímos`, `${root.slice(0, -1)}oem`];
        pret = [`${root}í`, `${root}íste`, `${root}iu`, `${root}ímos`, `${root}íram`];
        impf = [`${root}ía`, `${root}ías`, `${root}ía`, `${root}íamos`, `${root}íam`]; part = `${root}ído`; kind = 'cambio'; pattern = '-uir: incluo, incluis';
      } else if (/zir$/.test(inf)) { pres[2] = pres[2].slice(0, -1); kind = 'cambio'; pattern = '-zir: ele traduz'; }
      if (inf === 'proibir') { pres = 'proíbo proíbes proíbe proibimos proíbem'.split(' '); }
      if (inf === 'reunir') { pres = 'reúno reúnes reúne reunimos reúnem'.split(' '); }
    }
  }
  return { pres, pret, impf, part, kind, pattern, fut: inf };
}

/** Conjuntivo: sale de la forma «eu», cambiando la vocal final. */
function subjunctive(inf: string, eu: string): string[] {
  const root = eu.slice(0, -1);
  if (inf.endsWith('ar')) {
    const r = soft(root); const nos = soft(inf.slice(0, -2));
    return [`${r}e`, `${r}es`, `${r}e`, `${nos}emos`, `${r}em`];
  }
  return [`${root}a`, `${root}as`, `${root}a`, `${root.replace('í', inf === 'proibir' ? 'i' : 'í').replace('ú', 'u')}amos`, `${root}am`];
}

/** Verbo: nivel | infinitivo | español | marcas (r reflexivo, i impersonal) | nota | formas en español. */
export function parseVerb(line: string): Verb {
  const [level, inf, es, flags = '', note = '', forms = ''] = line.split('|').map((x) => x.trim());
  const base = regular(inf);
  const found = oddOf(inf);
  let { pres, pret, impf, part, kind, pattern, fut } = base;
  let subj: string[] | null = null;
  if (found) {
    const [key, odd] = found;
    const stem = key === 'pôr' ? 'por' : key;
    const pre = inf === key ? '' : inf.slice(0, -stem.length);
    const give = (s: string | undefined, or: string[]) => (s ? s.split(' ').map((x) => pre + x) : or);
    pres = give(odd.pres, pres);
    pret = give(odd.pret, pret); impf = give(odd.impf, impf); subj = odd.subj ? give(odd.subj, []) : null;
    part = odd.part ? pre + odd.part : part; fut = pre + (odd.fut ?? stem);
    // Los compuestos de una sílaba llevan tilde: mantém, convém.
    if (pre && (key === 'ter' || key === 'vir')) { pres[1] = pres[1].replace('ens', 'éns'); pres[2] = pres[2].replace(/em$/, 'ém'); }
    kind = 'irregular';
    pattern = ONLY_PART.includes(key) ? 'solo el participio' : pre ? `como ${key}` : 'único';
  }
  return {
    id: inf + (flags.includes('r') ? '-se' : ''), inf, es, level: level as Level, kind, refl: flags.includes('r') || undefined, impersonal: flags.includes('i') || undefined,
    pres, pret, impf, subj: subj ?? subjunctive(inf, pres[0]), part, fut, pattern, note: note || undefined, spanish: spanishOf(es, forms),
  };
}

const PEOPLE = ['eu', 'tu', 'ele / ela', 'nós', 'eles / vocês'];
export const WHO: Record<string, string> = { eu: 'yo', tu: 'tú', 'ele / ela': 'él / usted', 'nós': 'nosotros', 'eles / vocês': 'ellos / vosotros', '—': 'impersonal' };
const SE = ['me', 'te', 'se', 'nos', 'se'];
const TINHA = ODD.ter.impf!.split(' ');
const VOU = ODD.ir.pres.split(' ');

export const nameOf = (v: Verb) => (v.refl ? `${v.inf}-se` : v.inf);
/** En Portugal el pronombre va detrás, con guion: chamo-me, chamamo-nos. */
const after = (v: Verb, f: string, i: number) => (v.refl ? `${i === 3 ? f.replace(/s$/, '') : f}-${SE[i]}` : f);
const before = (v: Verb, f: string, i: number) => (v.refl ? `${SE[i]} ${f}` : f);
const inside = (v: Verb, end: string, i: number) => (v.refl ? `${v.fut}-${SE[i]}-${end}` : v.fut + end);

/** Español en subjuntivo, primera persona. */
function spanishSubj(v: Verb): { now: string; past: string } {
  const s = v.spanish;
  const me = /^me /.test(s.pres) ? 'me ' : '';
  const [head, ...rest] = s.pres.replace(/^me /, '').split(' ');
  const inf = v.es.split(' ')[0].replace(/se$/, '');
  const odd: Record<string, string> = { ser: 'sea', estar: 'esté', ir: 'vaya', dar: 'dé', saber: 'sepa', haber: 'haya', gustar: 'guste', jugar: 'juegue' };
  const ar = inf.endsWith('ar');
  const stem = head.slice(0, -1);
  const third = !/[oy]$/.test(head) || inf === 'gustar';
  // «Tiene», «conviene»: la tercera persona vuelve a la raíz del yo.
  const full = /(t|v)iene$/.test(head) && !ar ? head.replace(/iene$/, 'enga') : undefined;
  const now = odd[inf] ?? full ?? (third ? stem + (ar ? 'e' : 'a') : ar ? `${stem.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c')}e` : `${stem}a`);
  const el = meaning({ ...v, es: v.es }, true, 1)[1].replace(/[«»]/g, '').replace(/^él /, '').replace(/^(se|le|me) /, '').split(' ')[0];
  const past = inf === 'ser' || inf === 'ir' ? 'fuera' : ar && /ó$/.test(el) ? `${el.slice(0, -1)}ara` : /yó$/.test(el) ? `${el.slice(0, -1)}era` : /ió$/.test(el) || /^(dio|vio|rio|frio)$/.test(el) ? `${el.slice(0, -1)}era` : /jo$/.test(el) ? `${el.slice(0, -1)}era` : `${el.slice(0, -1).replace(/z$/, 'c')}iera`;
  const end = rest.length ? ` ${rest.join(' ')}` : '';
  return { now: me + now + end, past: me + past + end };
}

export function tenses(v: Verb): Tense[] {
  const rows = (f: (i: number) => string): Row[] => (v.impersonal ? [{ who: '—', form: f(2) }] : PEOPLE.map((who, i) => ({ who, form: f(i) })));
  const s = v.spanish;
  const sub = spanishSubj(v);
  const me = /^me /.test(s.pres) ? 'me ' : '';
  const has = /á( |$)/.test(s.fut) ? 'ha' : 'he';
  // Del pretérito de «eles» salen dos tiempos: fizeram → fizesse, fizer.
  const third = v.pret[4].replace(/ram$/, '');
  const open = third.replace(/í$/, 'i');
  const accent: Record<string, string> = { a: 'á', i: 'í', 'í': 'í', o: 'ô', e: v.kind === 'irregular' && v.pattern !== 'solo el participio' && !/[^aeiou]er$/.test(v.inf) && v.inf !== 'doer' || (v.inf !== 'doer' && oddOf(v.inf)?.[1].pret) ? 'é' : 'ê' };
  const imp = (i: number) => (i === 3 ? `${third.slice(0, -1)}${accent[third.slice(-1)]}ssemos` : `${third}sse${['', 's', '', '', 'm'][i]}`);
  const fsub = (i: number) => (i === 0 || i === 2 ? `${open}r` : i === 3 ? `${open}rmos` : `${third}re${i === 1 ? 's' : 'm'}`);
  const pin = (i: number) => (i === 0 || i === 2 ? v.inf : (v.inf.replace('ô', 'o').replace(/([au])ir$/, (m, x) => (/[gq]uir$/.test(v.inf) || i === 3 ? m : `${x}ír`))) + ['', 'es', '', 'mos', 'em'][i]);
  const go = `${/^me /.test(s.pres) ? 'me ' : ''}${has === 'ha' ? 'va' : 'voy'} a ${v.es.replace(/se( |$)/, '$1')}`;
  return [
    { id: 'pres', nl: 'Presente', es: 'Presente', spanish: s.pres, rows: rows((i) => after(v, v.pres[i], i)) },
    { id: 'pret', nl: 'Pretérito perfeito', es: 'Indefinido o perfecto', spanish: `${s.pret} · ${me}${has} ${s.part}`, rows: rows((i) => after(v, v.pret[i], i)) },
    { id: 'impf', nl: 'Pretérito imperfeito', es: 'Imperfecto', spanish: s.impf, rows: rows((i) => after(v, v.impf[i], i)) },
    { id: 'plus', nl: 'Mais-que-perfeito', es: 'Pluscuamperfecto', spanish: `${me}había ${s.part}`, rows: rows((i) => `${after(v, TINHA[i], i)} ${v.part}`) },
    { id: 'near', nl: 'Futuro próximo', es: 'Ir a + infinitivo', spanish: go, rows: rows((i) => `${VOU[i]} ${v.inf}${v.refl ? `-${SE[i]}` : ''}`) },
    { id: 'fut', nl: 'Futuro', es: 'Futuro', spanish: s.fut, rows: rows((i) => inside(v, ['ei', 'ás', 'á', 'emos', 'ão'][i], i)) },
    { id: 'cond', nl: 'Condicional', es: 'Condicional', spanish: s.fut.replace(/[éá]( |$)/, 'ía$1'), rows: rows((i) => inside(v, ['ia', 'ias', 'ia', 'íamos', 'iam'][i], i)) },
    { id: 'subj', nl: 'Conjuntivo presente', es: 'Subjuntivo presente', spanish: `que ${sub.now}`, rows: rows((i) => before(v, v.subj[i], i)) },
    { id: 'subp', nl: 'Conjuntivo imperfeito', es: 'Subjuntivo imperfecto', spanish: `si ${sub.past}`, rows: rows((i) => before(v, imp(i), i)) },
    { id: 'subf', nl: 'Conjuntivo futuro', es: 'Tras «quando» y «se»: aquí el español usa otro tiempo', spanish: `cuando ${sub.now}`, rows: rows((i) => before(v, fsub(i), i)) },
    { id: 'pinf', nl: 'Infinitivo pessoal', es: 'Infinitivo con persona, no existe en español', spanish: has === 'ha' ? `para ${v.es === 'gustar' ? 'gustarme' : v.es}` : `para ${v.es.replace(/se( |$)/, 'me$1')} (yo)`, rows: rows((i) => before(v, pin(i), i)) },
  ];
}

/** Imperativo de «tu»: coincide con la forma de «ele». */
export function imperative(v: Verb): string | null {
  if (v.impersonal || ['poder', 'haver', 'querer'].includes(v.inf)) return null;
  return v.inf === 'ser' ? 'sê' : v.refl ? `${v.pres[2]}-te` : v.pres[2];
}

export const chief = (v: Verb) => `${after(v, v.pres[0], 0)} · ${after(v, v.pret[0], 0)} · ${v.part}`;
export const spoken = (v: Verb) => `${nameOf(v)}. ${after(v, v.pres[v.impersonal ? 2 : 0], v.impersonal ? 2 : 0)}. ${after(v, v.pret[v.impersonal ? 2 : 0], v.impersonal ? 2 : 0)}`;
export const summary = (v: Verb) => `${nameOf(v)}: ${v.impersonal ? `${v.pres[2]}, ${v.pret[2]}` : `eu ${after(v, v.pres[0], 0)}, eu ${after(v, v.pret[0], 0)}`}, ${v.part}.`;
export const searchForms = (v: Verb) => [v.inf, nameOf(v), ...v.pres, ...v.pret, ...v.impf, ...v.subj, v.part];
export const extra = (v: Verb) => (v.refl ? 'Detrás de «não», «que», «quando», «já» o una pregunta con interrogativo, el pronombre pasa delante: «não me chamo».' : null);

export function explain(v: Verb): string {
  const end = v.inf.replace('ô', 'o').slice(-2);
  const rule = v.kind === 'regular' ? `Regular, grupo -${end}.`
    : v.pattern === 'solo el participio' ? `Se conjuga como un regular en -${end}, pero su participio es «${v.part}».`
    : v.kind === 'cambio' ? `Casi regular: ${v.pattern}.`
    : v.pattern === 'único' ? 'Irregular: apréndelo de memoria.'
    : v.pattern!.startsWith('como') ? `Irregular. Se conjuga ${v.pattern}.` : `Irregular. Patrón: ${v.pattern}.`;
  return `${rule} El auxiliar es «ter».${v.impersonal ? ' Solo se usa en tercera persona.' : ''}`;
}

export const FILTERS: FilterInfo<Verb>[] = [
  { value: 'todos', label: 'Todos', test: () => true, about: 'Busca en español o en portugués, también por una forma conjugada: «fui», «trouxe».' },
  { value: 'regular', label: 'Regulares', test: (v) => v.kind === 'regular', about: 'Se conjugan como falar, comer o partir. A veces cambia una letra para mantener el sonido: fico, fiquei.' },
  { value: 'cambio', label: 'Casi regulares', test: (v) => v.kind === 'cambio', about: 'Solo cambian una vocal en el presente: durmo pero dormes, subo pero sobes.' },
  { value: 'irregular', label: 'Irregulares', test: (v) => v.kind === 'irregular', about: 'Son pocos, pero los más usados: ser, ter, ir, fazer… Sus compuestos se conjugan igual: manter, desfazer.' },
  { value: 'ar', label: '-ar', test: (v) => v.inf.endsWith('ar'), about: 'falo, falas, fala, falamos, falam. El grupo más grande.' },
  { value: 'er', label: '-er', test: (v) => v.inf.endsWith('er') || v.inf.endsWith('or') || v.inf.endsWith('ôr'), about: 'como, comes, come, comemos, comem. «Pôr» y sus compuestos vienen de aquí.' },
  { value: 'ir', label: '-ir', test: (v) => v.inf.endsWith('ir'), about: 'parto, partes, parte, partimos, partem. Muchos cambian la vocal en «eu».' },
  { value: 'reflexivo', label: 'Reflexivos', test: (v) => !!v.refl, about: 'El pronombre va detrás y con guion: chamo-me. Con «não» o un interrogativo pasa delante: não me chamo.' },
];

const pick = <T>(list: T[], rng: Rng): T => list[Math.floor(rng() * list.length)];
const uniq = (list: string[]) => [...new Set(list)];

export function formQuestion(v: Verb, rng: Rng): Question {
  const advanced = v.level === 'B1' || v.level === 'B2';
  const x = rng();
  const which = x < 0.35 ? 'pres' : x < 0.7 ? 'pret' : advanced && x > 0.85 ? 'subj' : 'impf';
  const all = tenses(v);
  const t = all.find((y) => y.id === which)!;
  const person = isThing(v) ? 1 : pick([0, 1, 2] as const, rng);
  const i = [0, 2, 3][person];
  const who = isThing(v) ? 'isto' : PEOPLE[i].split(' /')[0];
  const right = t.rows[i].form;
  const fill = (f: string) => (which === 'subj' ? before(v, f, i) : after(v, f, i));
  // Primero, la misma persona en otro tiempo; después, otras personas del mismo.
  const same = shuffle([v.pres, v.pret, v.impf, v.subj].map((l) => l[i]), rng);
  const others = shuffle({ pres: v.pres, pret: v.pret, impf: v.impf, subj: v.subj }[which], rng);
  const options = uniq([same[0], others[0], ...same, ...others].map(fill)).filter((f) => f !== right).slice(0, 2);
  const es = which === 'subj' ? undefined : meaning(v, which !== 'pres', person)[which === 'pret' ? 1 : 0];
  return {
    ask: `${which === 'subj' ? 'que ' : ''}${who} … (${nameOf(v)})`,
    es: v.level === 'A0' || v.level === 'A1' ? es : undefined,
    hint: `${t.nl}: ${t.es.toLowerCase()} de «${v.es}»`,
    options: shuffle([right, ...options], rng), answer: right,
    why: `${summary(v)}${v.kind === 'regular' ? ' Regular.' : v.kind === 'cambio' ? ` ${v.pattern}.` : ' Hay que memorizarlo.'}`,
    say: `${who} ${right}`,
  };
}

/** En portugués solo hay un auxiliar: en su lugar se practica la posición del pronombre. */
export function auxQuestion(v: Verb): Question | null {
  if (!v.refl) return null;
  const right = `Não me ${v.pres[0]}`;
  return {
    ask: `Di que no: «${after(v, v.pres[0], 0)}»`, hint: `«no ${v.spanish.pres}»`,
    options: [right, `Não ${after(v, v.pres[0], 0)}`], answer: right,
    why: 'Con «não», el pronombre pasa delante del verbo, como en español.', say: right,
  };
}
