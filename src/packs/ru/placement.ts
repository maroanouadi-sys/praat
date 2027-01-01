import type { LevelQuestion } from '../../data/types.ts';
import { placement as q } from '../../data/topic.ts';

export const PLACEMENT: LevelQuestion[] = [
  q('A0', "¿Qué significa «До свидания»?", "Adiós", ["Buenos días", "Por favor"], "Es la despedida formal."),
  q('A0', "«No entiendo»", "Я не понимаю", ["Я не знаю", "Я нет понимаю"], "Para negar, «не» delante del verbo."),
  q('A0', "«Soy estudiante»", "Я студент", ["Я есть студент", "Меня студент"], "En presente, «ser» no se dice."),
  q('A0', "«Casa nueva»", "новый дом", ["новая дом", "новое дом"], "«Дом» es masculino."),
  q('A1', "«Bebo agua»", "Я пью воду", ["Я пью вода", "Я пью водой"], "Lo que bebes va en acusativo: -у."),
  q('A1', "«Tengo un coche»", "У меня есть машина", ["Я имею машина", "Мне машина"], "Literalmente, «en mí hay coche»."),
  q('A1', "«Vivo en Moscú»", "Я живу в Москве", ["Я живу в Москва", "Я живу в Москву"], "Lugar quieto: «в» + -е."),
  q('A1', "Habla Ana: «Estuve en casa»", "Я была дома", ["Я был дома", "Я было дома"], "El pasado tiene género."),
  q('A2', "«Ayer compré pan» (ya está en casa)", "Вчера я купил хлеб", ["Вчера я покупал хлеб", "Вчера я куплю хлеб"], "Hay resultado: «купить»."),
  q('A2', "«Cinco años»", "пять лет", ["пять года", "пять год"], "De cinco en adelante, genitivo plural."),
  q('A2', "«Nadie lo sabe»", "Никто этого не знает", ["Никто это знает", "Никто этого знает"], "La doble negación es obligatoria."),
  q('A2', "«Ayudo a mi madre»", "Я помогаю маме", ["Я помогаю маму", "Я помогаю мама"], "«Помогать» pide dativo."),
  q('B1', "«Quiero que vengas»", "Я хочу, чтобы ты пришёл", ["Я хочу, что ты придёшь", "Я хочу тебя прийти"], "«Чтобы» + pasado."),
  q('B1', "«Si tuviera tiempo, iría»", "Если бы у меня было время, я бы пошёл", ["Если у меня есть время, я бы пошёл", "Если бы у меня есть время, я пойду"], "«Бы» en las dos partes, con pasado."),
  q('B1', "«Mejor que»", "лучше, чем", ["более хорошо, чем", "самый хороший, что"], "«Хорошо» tiene comparativo propio."),
  q('B1', "«Ana quiere a su madre» (la suya)", "Анна любит свою маму", ["Анна любит её маму", "Анна любит ей маму"], "«Свой» es del propio sujeto."),
  q('B2', "«Aquí no se puede fumar»", "Здесь нельзя курить", ["Здесь не можно курить", "Здесь нет курить"], "«Можно» se niega con «нельзя»."),
  q('B2', "«Saliendo de casa, vi a Ana»", "Выходя из дома, я увидел Ану", ["Выходящий из дома, я увидел Ану", "Выходил из дома, я увидел Ану"], "Gerundio en -я."),
  q('B2', "«Dijo que vendría»", "Он сказал, что придёт", ["Он сказал, что пришёл бы", "Он сказал, чтобы придёт"], "Se conserva el futuro."),
  q('B2', "«A pesar de la lluvia»", "несмотря на дождь", ["хотя дождь", "несмотря на дождём"], "«Несмотря на» + acusativo."),
];
