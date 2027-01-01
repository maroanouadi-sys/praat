import { PAIRS, STRESS } from './stress.ts';

/** Pronunciación aproximada para hispanohablantes. El acento sale de una lista: en ruso no se puede deducir. */
const ODD: Record<string, string> = {
  // Presente de узнавать y futuro de узнать: se escriben igual y solo cambia el acento.
  'узнаю': 'uznayú / uznáyu', 'узнают': 'uznayút / uznáyut',
  'что': 'shto', 'чтобы': 'shtóby', 'конечно': 'kaniéshna', 'здравствуйте': 'zdrástvuitie', 'здравствуй': 'zdrástvui', 'пожалуйста': 'pazhálusta', 'солнце': 'sóntse',
  'сегодня': 'sivódnia', 'его': 'yivó', 'него': 'nivó', 'ничего': 'nichivó', 'сейчас': 'sichás', 'скучно': 'skúshna', 'чего': 'chivó', 'праздник': 'práznik', 'поздно': 'pózna', 'сердце': 'siértse', 'счастье': 'shshástye', 'счастлив': 'shshásliv', 'нарочно': 'naróshna', 'кого': 'kavó', 'того': 'tavó', 'мужчина': 'mushshína', 'женщина': 'zhénshshina', 'лёгкий': 'lióijki', 'мягкий': 'miájki', 'много': 'mnóga', 'немного': 'nimnóga', 'строго': 'stróga', 'дорого': 'dóraga', 'чувствую': 'chústvuyu', 'чувствовать': 'chústvavat',
};
const TILDE: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', y: 'ý' };
const VOWEL = 'аеёиоуыэюя';
const PLAIN: Record<string, string> = { 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'ж': 'zh', 'з': 'z', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'ф': 'f', 'х': 'j', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shsh' };
const MUTE: Record<string, string> = { 'б': 'p', 'в': 'f', 'г': 'k', 'д': 't', 'ж': 'sh', 'з': 's' };
/** Delante de б, г, д, ж, з la consonante se contagia: вокзал suena «vagzál». */
const VOICED: Record<string, string> = { 'к': 'g', 'с': 'z', 'т': 'd', 'п': 'b' };
const DEAF = 'кпстфхцчшщ';
/** Palabras de fuera en las que la «е» suena dura, «e» y no «ie»: отель. */
const HARD_E = /^(отел|тест|свитер|компьютер|интернет|бутерброд|стресс|ресепшен|теннис)/;
/** Van pegadas a la palabra siguiente y sin acento propio: «до свидания» suena «da svidániya». */
const WEAK = ['до', 'по', 'от', 'об', 'о', 'со', 'во'];
const PREPOSITIONS = ['в', 'из', 'без', 'об', 'под', 'над', 'перед', 'через'];
const marked: Record<string, number> = {};
for (const w of STRESS.split(/\s+/)) marked[w.replace('+', '')] = w.indexOf('+');

/** Dónde va el acento: la posición de la vocal, o -1 si no se sabe o no hace falta. */
export function stressOf(w: string, prev = ''): number {
  const pair = PAIRS[`${prev} ${w}`];
  if (pair) return pair.indexOf('+');
  if (w.includes('ё')) return w.indexOf('ё');
  if (marked[w] !== undefined) return marked[w];
  const spots = [...w].map((c, i) => (VOWEL.includes(c) ? i : -1)).filter((i) => i >= 0);
  return spots.length === 1 ? spots[0] : -1;
}

/** ¿Se ensordece la consonante i? Mira lo que sigue, saltando la «ь»: «дождь» acaba en «sht». */
function deaf(w: string, i: number, glued: boolean): boolean {
  const j = w[i + 1] === 'ь' ? i + 2 : i + 1;
  if (!MUTE[w[i]]) return false;
  if (j >= w.length) return !glued;
  return DEAF.includes(w[j]) || (w[j] !== 'в' && deaf(w, j, glued));
}

function word(text: string, next: string, prev: string): string {
  if (ODD[text]) return ODD[text];
  const at = WEAK.includes(text) && /^[а-яё]/.test(next) ? -2 : stressOf(text, prev);
  const w = text.replace(HARD_E, (x) => x.replace(/е/g, 'э'));
  const single = [...w].filter((c) => VOWEL.includes(c)).length < 2;
  let out = '';
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    const before = w[i - 1] ?? '';
    const after = w[i + 1] ?? '';
    const last = i === w.length - 1;
    // Una preposición se pronuncia pegada: «об этом» no ensordece la «б».
    const glued = PREPOSITIONS.includes(w) && !/^[кпстфхцчшщ]/.test(next);
    if (VOWEL.includes(c)) {
      const on = i === at || at === -1;
      const open = !before || VOWEL.includes(before) || before === 'ь' || before === 'ъ';
      const hush = 'жшц'.includes(before) && !!before;
      const soft = 'чщ'.includes(before) && !!before;
      let v = c;
      if (c === 'а') v = 'a';
      else if (c === 'о') v = on ? 'o' : 'a';
      else if (c === 'э') v = 'e';
      else if (c === 'у') v = 'u';
      else if (c === 'ы') v = 'y';
      else if (c === 'и') v = hush ? 'y' : 'i';
      else if (c === 'е') v = hush ? (on || last ? 'e' : 'y') : soft ? (on || last ? 'e' : 'i') : open ? (on || last ? 'ye' : 'yi') : on || last ? 'ie' : 'i';
      else if (c === 'ё') v = hush || soft ? 'o' : open ? 'yo' : 'io';
      else if (c === 'ю') v = hush || soft ? 'u' : open ? 'yu' : 'iu';
      else if (c === 'я') v = open ? (on || last || i > 0 ? 'ya' : 'yi') : on || last || after === 'х' || after === 'м' ? 'ia' : 'i';
      if (i === at && !single) v = v.replace(/[aeiouy](?=$)/, (x) => TILDE[x]);
      out += v;
    } else if (c === 'ь' || c === 'ъ') continue;
    else if (c === 'й') out += VOWEL.includes(after) && after ? 'y' : /[иы]/.test(before) && last ? '' : 'i';
    else if (c === 'н' && after === 'ь') out += 'ñ';
    else if (c === 'т' && /^т(ся|ься)$/.test(w.slice(i))) { out += 'tsa'; break; }
    else if (c === 'г' && /[ое]/.test(before) && w.slice(i) === 'го' && w.length > 4) { out += 'v'; }
    else if (c === 'г' && /[еиё]/.test(after) && after) out += 'gu';
    // Letras que no se dicen: лестница, чувство.
    else if (c === 'т' && before === 'с' && after === 'н') continue;
    else if (c === 'в' && /^(чу|здра)вств/.test(w) && after === 'с') continue;
    else if (c === 'с' && after === 'ч') { out += 'shsh'; i++; }
    else if (c === 'г' && /[кч]/.test(after) && after) out += 'j';
    else if (/[зс]/.test(c) && /[жш]/.test(after) && after) out += PLAIN[after];
    else if (deaf(w, i, glued)) out += MUTE[c];
    else if (c === 'з' && /^зд[кц]/.test(w.slice(i))) out += 's';
    else if (VOICED[c] && /^ь?[бгджз]/.test(w.slice(i + 1))) out += VOICED[c];
    else out += PLAIN[c] ?? c;
  }
  return out.replace(/([yý])y/, '$1');
}

export const read = (text: string): string => {
  const list = text.toLowerCase().match(/[а-яё]+|[^а-яё]+/g) ?? [];
  return list.map((w, i) => (/[а-яё]/.test(w) ? word(w, list[i + 2] ?? '', list[i - 2] ?? '') : w)).join('');
};

/** Transliteración llana, letra a letra, para aceptar respuestas escritas sin teclado ruso. */
const LATIN: Record<string, string> = { ...PLAIN, 'а': 'a', 'е': 'e', 'ё': 'yo', 'и': 'i', 'й': 'y', 'о': 'o', 'у': 'u', 'ы': 'y', 'э': 'e', 'ю': 'yu', 'я': 'ya', 'ь': '', 'ъ': '' };
export const latin = (text: string): string => [...text.toLowerCase()].map((c) => LATIN[c] ?? c).join('');
