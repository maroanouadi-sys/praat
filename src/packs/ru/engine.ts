import { slavic, type Forms } from '../slavic.ts';
import { latin } from './read.ts';

export type { Kind, Verb } from '../slavic.ts';

const neuter = (f: string) => f.replace(/лась$/, 'лось').replace(/ла$/, 'ло');
const rows = (past: string[], end: string) => [
  { who: 'я (m.)', form: past[0] + end }, { who: 'я (f.)', form: past[1] + end }, { who: 'он', form: past[0] + end }, { who: 'она', form: past[1] + end },
  { who: 'это', form: neuter(past[1]) + end }, { who: 'мы / вы / они', form: past[2] + end },
];

export const { parseVerb, nameOf, tenses, imperative, chief, spoken, summary, searchForms, extra, explain, FILTERS, formQuestion, auxQuestion, WHO } = slavic({
  lang: 'ru', people: ['я', 'ты', 'он / она', 'мы', 'вы', 'они'], thing: 'это',
  past: (f: Forms) => rows(f.past, ''), cond: (f: Forms) => rows(f.past, ' бы'),
  who: {
    'я': 'yo', 'ты': 'tú', 'он / она': 'él, ella', 'мы': 'nosotros', 'вы': 'usted, vosotros', 'они': 'ellos', 'он': 'él, tú hombre', 'она': 'ella, tú mujer', 'это': 'eso', 'мы / вы / они': 'todos en plural',
    'я (m.)': 'yo, hombre', 'я (f.)': 'yo, mujer',
  },
  future: ['буду', 'будешь', 'будет', 'будем', 'будете', 'будут'],
  join: (aux, inf) => `${aux} ${inf}`,
  reflexive: /(ся|сь)$/,
  pattern: (f) => {
    const inf = f.inf.replace(/с[ья]$/, '');
    const you = f.fin[1].replace(/ся$/, '');
    const root = inf.slice(0, -2);
    if (/овать$/.test(inf) && you === `${inf.slice(0, -5)}уешь`) return '-овать pasa a -ую, -уешь';
    if (/[аяе]ть$/.test(inf) && you === `${root}ешь`) return `-${inf.slice(-3)} pasa a -${inf.slice(-3, -2)}ю, -${inf.slice(-3, -2)}ешь`;
    if (/ить$/.test(inf) && you === `${inf.slice(0, -3)}ишь`) return '-ить pasa a -ю, -ишь';
    return null;
  },
  slug: (s) => latin(s).replace(/ /g, '-'),
  be: 'быть',
  names: { pres: 'Настоящее время', imp: 'Прошедшее, несовершенный вид', perf: 'Прошедшее, совершенный вид', fut: 'Будущее сложное', once: 'Будущее простое', cond: 'Сослагательное наклонение' },
  motion: ['идти', 'ехать', 'ходить', 'путешествовать', 'приходить', 'выходить', 'возвращаться', 'бегать', 'плавать', 'летать', 'водить', 'носить', 'приносить', 'переезжать'],
  about: {
    search: 'Busca en español o en ruso, también por una forma conjugada: «иду», «сделал».',
    patterns: 'El presente sale del infinitivo: читать, читаю; говорить, говорю; советовать, советую.',
    reflexive: 'Acaban en -ся, o en -сь tras vocal, para todas las personas: моюсь, me lavo; моемся, nos lavamos.',
    motion: '«Идти» es ir a pie y «ехать», en vehículo. «Ходить», ir a menudo o de un lado a otro.',
  },
});
