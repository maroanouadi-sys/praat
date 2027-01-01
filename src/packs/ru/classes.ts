import { mergeWords, parseWords, themed } from '../../data/dsl.ts';
import type { ClassInfo, Word, WordClass } from '../../data/types.ts';
import { ADJECTIVE_LESSON, VOCAB_UNITS } from './vocab.ts';

export const CLASS_INFO: Record<WordClass, ClassInfo> = {
  "sustantivo": {
    title: "Sustantivos", nl: "существительное", what: "Nombran personas, cosas e ideas: «casa», «Ana», «amor».",
    compare: ["No llevan artículo: «дом» es «casa», «la casa» y «una casa».", "El género se ve al final: -а y -я femenino, -о y -е neutro, consonante masculino.", "La terminación cambia según la función: вода, воду, воды."],
    mistake: { wrong: "Я пью вода", right: "Я пью воду", es: "Bebo agua" },
  },
  "adjetivo": {
    title: "Adjetivos", nl: "прилагательное", what: "Dicen cómo es algo: «grande», «rojo», «bueno».",
    compare: ["Van casi siempre delante: «новый дом».", "Concuerdan en género: новый, новая, новое.", "También cambian con los casos, igual que el nombre."],
    mistake: { wrong: "дом новая", right: "новый дом", es: "casa nueva" },
  },
  "determinante": {
    title: "Determinantes", nl: "определитель", what: "Acompañan al nombre y lo concretan: «mi», «este», «cada».",
    compare: ["No existen «el», «la», «un» ni «una».", "Cambian de género: этот, эта, это.", "«Свой» es «su» cuando es del propio sujeto."],
    mistake: { wrong: "этот книга", right: "эта книга", es: "este libro" },
  },
  "pronombre": {
    title: "Pronombres", nl: "местоимение", what: "Sustituyen a un nombre: «yo», «lo», «nadie».",
    compare: ["El de sujeto se suele decir: «я говорю».", "Usted y vosotros son «вы».", "«Никто» y «ничего» llevan además «не»."],
    mistake: { wrong: "Никто знает", right: "Никто не знает", es: "Nadie lo sabe" },
  },
  "verbo": {
    title: "Verbos", nl: "глагол", what: "Expresan acciones o estados: «ir», «comer», «ser».",
    compare: ["Van en parejas: uno para el proceso y otro para el resultado.", "Solo hay un presente, un pasado y un futuro.", "El pasado dice si es un hombre o una mujer."],
    mistake: { wrong: "Анна был", right: "Анна была", es: "Ana estaba" },
  },
  "adverbio": {
    title: "Adverbios", nl: "наречие", what: "Dicen cuándo, dónde, cómo o cuánto: «hoy», «aquí», «bien».",
    compare: ["Nunca cambian: un descanso.", "Muchos salen del adjetivo: быстрый, быстро.", "«Очень» es «muy»; «mucho» con cosas es «много»."],
    mistake: { wrong: "Ты говоришь хороший", right: "Ты говоришь хорошо", es: "Hablas bien" },
  },
  "preposición": {
    title: "Preposiciones", nl: "предлог", what: "Unen palabras e indican lugar, tiempo o relación: «en», «con», «para».",
    compare: ["Cada una pide un caso: «без» + genitivo.", "«В», «к» y «с» son una sola letra y se pegan a la palabra siguiente.", "No hay «a» delante de personas: «я вижу Анну»."],
    mistake: { wrong: "кофе без сахар", right: "кофе без сахара", es: "café sin azúcar" },
  },
  "conjunción": {
    title: "Conjunciones", nl: "союз", what: "Unen frases: «y», «pero», «porque», «aunque».",
    compare: ["Hay dos «y»: «и» suma y «а» compara.", "Delante de «что», «потому что» o «который» siempre hay coma.", "«Si» tiene tres formas: если, если бы y ли."],
    mistake: { wrong: "Я знаю это правда", right: "Я знаю, что это правда", es: "Sé que es verdad" },
  },
  "interjección": {
    title: "Interjecciones", nl: "междометие", what: "Palabras sueltas que expresan una reacción: «¡ay!», «¡anda!», «¡uf!».",
    compare: ["«¡Ay!» de dolor es «ой!».", "«Ну» es un comodín: «pues», «venga», «bueno».", "El perro hace «гав-гав» y el gallo, «кукареку»."],
  },
};

const all = themed(VOCAB_UNITS);
const adjectives = new Set(VOCAB_UNITS.flatMap((u) => u.lessons).find((l) => l.title === ADJECTIVE_LESSON)!.phrases.map((p) => p.nl));

/** Los verbos no están aquí: tienen su propia lista con todas las formas. */
export const WORDS_BY_CLASS: Record<Exclude<WordClass, 'verbo'>, Word[]> = {
  "sustantivo": mergeWords(parseWords(`
A0|дом|la casa|Мой дом маленький|Mi casa es pequeña
A0|город|la ciudad|Это красивый город|Es una ciudad bonita
A0|день|el día|Сегодня хороший день|Hoy es un buen día
A0|язык|la lengua, el idioma|Это трудный язык|Es un idioma difícil
A1|время|el tiempo|У меня нет времени|No tengo tiempo
A1|неделя|la semana|В неделе семь дней|La semana tiene siete días
A1|задание|el trabajo escolar, la tarea|Задание лёгкое|La tarea es fácil
A2|поездка|el viaje|Хорошей поездки!|¡Buen viaje!
A2|проблема|el problema|Нет проблем|No hay ningún problema
A2|вопрос|la pregunta|У меня вопрос|Tengo una pregunta
B1|решение|la decisión|Это важное решение|Es una decisión importante
B1|шанс|la oportunidad|Это мой шанс|Es mi oportunidad
B2|знание|el conocimiento|Знание — сила|El conocimiento es poder
B2|влияние|la influencia|Он имеет большое влияние|Tiene mucha influencia
`), all.filter((w) => !adjectives.has(w.nl))),
  "adjetivo": mergeWords(parseWords(`
A0|красный|rojo|Это красная машина|Es un coche rojo
A0|белый|blanco|Белое вино, пожалуйста|Quiero vino blanco
A0|чёрный|negro|Чёрный кофе, пожалуйста|Un café solo (negro), por favor
A0|вкусный|rico, sabroso|Суп вкусный|La sopa está rica
A1|горячий|caliente|Чай горячий|El té está caliente
A1|молодой|joven|Это молодой мужчина|Es un hombre joven
A1|свободный|libre|Это место свободно?|¿Está libre este sitio?
A1|синий|azul|У меня синий свитер|Tengo un jersey azul
B1|усталый|cansado|У него усталый вид|Parece cansado
B1|важный|importante|Это важный вопрос|Es una pregunta importante
B1|уверенный|seguro de algo|Это уверенный в себе человек|Es una persona segura de sí misma
B2|сложный|complejo|Это сложный процесс|Es un proceso complejo
B2|необходимый|imprescindible|Это необходимое условие|Es una condición imprescindible
B2|глубокий|profundo|Это глубокое озеро|Es un lago profundo
`), all.filter((w) => adjectives.has(w.nl))),
  "determinante": parseWords(`
A0|мой|mi|Мой брат живёт здесь|Mi hermano vive aquí
A0|твой|tu|Это твоя книга?|¿Es tu libro?
A0|этот|este|Этот поезд идёт в центр|Este tren va al centro
A0|один|uno solo, un|Один билет, пожалуйста|Un billete, por favor
A1|тот|aquel|То здание — музей|Aquel edificio es un museo
A1|наш|nuestro|Наша квартира маленькая|Nuestro piso es pequeño
A1|ваш|vuestro|Где ваш дом?|¿Dónde está vuestra casa?
A1|каждый|cada|Каждый день я езжу на автобусе|Cada día voy en autobús
A2|весь|todo entero|Весь день шёл дождь|Llovió todo el día
A2|несколько|varios|У меня несколько вопросов|Tengo varias preguntas
A2|никакой|ningún|Нет никакой проблемы|No hay ningún problema
A2|какой|qué clase de|Какой это фильм?|¿Qué película es?
B1|какой-то|algún|Пришёл какой-то мужчина|Ha venido un hombre
B1|такой|tal, semejante|Я не хочу такую работу|No quiero un trabajo así
B1|тот же|el mismo|Мы живём в том же доме|Vivimos en el mismo edificio
B2|любой|cualquier|Выберите любую дату|Elija cualquier fecha
B2|большинство|la mayoría de|Большинство людей это знает|La mayoría de la gente lo sabe
B2|другой|otro más, otro distinto|Это другое дело|Es otra cuestión
`),
  "pronombre": parseWords(`
A0|я|yo|Это я|Soy yo
A0|ты|tú|А ты?|¿Y tú?
A0|он|él|Он живёт здесь|Él vive aquí
A0|она|ella|Она не знает|Ella no lo sabe
A0|мы|nosotros|Мы остаёмся|Nosotros nos quedamos
A0|кто|quién|Кто это?|¿Quién es?
A0|что|qué|Что это?|¿Qué es esto?
A1|вы|vosotros|Вы идёте?|¿Vosotros venís?
A1|мне|a mí, me (dativo)|Дай мне это|Dámelo
A1|его|a él, lo (acusativo)|Я его не знаю|No lo conozco
A2|никто|nadie|Дома никого нет|No hay nadie en casa
A2|ничего|nada|Ничего не случилось|No ha pasado nada
A2|кто-то|alguien|Кто-то стучит в дверь|Alguien llama a la puerta
A2|что-то|algo|Здесь чем-то пахнет|Huele a algo
B1|который|el que, que (relativo)|Мужчина, который здесь работает|El hombre que trabaja aquí
B1|себя|uno mismo|Он верит в себя|Cree en sí mismo
B1|друг друга|el uno al otro|Они помогают друг другу|Se ayudan el uno al otro
B2|кто угодно|cualquiera, quien sea|Кто угодно может это сделать|Cualquiera puede hacerlo
B2|что угодно|cualquier cosa|Скажи что угодно|Di cualquier cosa
B2|сам|en persona, propio|Он сам это сделал|Lo hizo él en persona
`),
  "adverbio": parseWords(`
A0|здесь|aquí|Я живу здесь|Vivo aquí
A0|там|allí|Это там|Está allí
A0|сегодня|hoy|Сегодня я работаю|Hoy trabajo
A0|завтра|mañana|Увидимся завтра|Nos vemos mañana
A0|очень|muy|Это очень хорошо|Es muy bueno
A1|вчера|ayer|Вчера шёл дождь|Ayer llovió
A1|сейчас|ahora|Сейчас я не могу|Ahora no puedo
A1|всегда|siempre|Я всегда пью чай|Siempre tomo té
A1|никогда|nunca|Я никогда не курю|Nunca fumo
A1|часто|a menudo|Я часто хожу в кино|Voy a menudo al cine
A2|уже|ya|Уже поздно|Ya es tarde
A2|ещё|todavía|Ещё нет|Todavía no
A2|быстро|deprisa|Ты говоришь быстро|Hablas deprisa
A2|может быть|quizá|Может быть, завтра|Quizá mañana
B1|почти|casi|Я почти закончил|Casi he terminado
B1|вдруг|de repente|Вдруг погас свет|De repente se apagó la luz
B1|наконец|por fin|Наконец дома!|¡Por fin en casa!
B2|к счастью|por suerte|К счастью, ничего не случилось|Por suerte no pasó nada
B2|примерно|aproximadamente|Это длится примерно час|Dura aproximadamente una hora
B2|нарочно|a propósito, adrede|Он сделал это нарочно|Lo hizo adrede
`),
  "preposición": parseWords(`
A0|в|en (dentro)|Я в доме|Estoy dentro de la casa
A0|на|sobre, en (encima)|Это на столе|Está en la mesa
A0|с|con|Чай с лимоном|Té con limón
A0|без|sin|Кофе без сахара|Café sin azúcar
A1|до|hasta|Я работаю до пяти|Trabajo hasta las cinco
A1|для|para alguien|Это для тебя|Es para ti
A1|после|después de|После работы|Después del trabajo
A1|под|debajo de|Кот под столом|El gato está debajo de la mesa
A2|между|entre|Между домом и парком|Entre la casa y el parque
A2|около|al lado de, cerca de|Около банка|Junto al banco
A2|за|detrás de|За домом|Detrás de la casa
A2|перед|delante de|Перед магазином|Delante de la tienda
B1|через|a través de|Через парк|A través del parque
B1|против|contra|Я против войны|Estoy en contra de la guerra
B1|кроме|además de, salvo|Все, кроме Анны|Todos menos Ana
B2|несмотря на|a pesar de|Несмотря на дождь|A pesar de la lluvia
B2|благодаря|gracias a|Благодаря помощи Анны|Gracias a la ayuda de Ana
B2|вместо|en lugar de|Чай вместо кофе|Té en lugar de café
`),
  "conjunción": parseWords(`
A0|и|y|Хлеб и сыр|Pan y queso
A0|или|o|Чай или кофе|Té o café
A0|а|y, en cambio (contraste)|Я из Испании, а ты?|Yo soy de España, ¿y tú?
A0|но|pero|Это хорошо, но дорого|Es bueno, pero caro
A1|потому что|porque|Я не иду, потому что болею|No voy porque estoy enfermo
A1|когда|cuando|Когда идёт дождь, я остаюсь дома|Cuando llueve, me quedo en casa
A1|что|que (unión)|Я знаю, что это правда|Sé que es verdad
A2|если|si (condición)|Если хочешь, пойдём|Si quieres, vamos
A2|поэтому|así que|Идёт дождь, поэтому я не выхожу|Llueve, así que no salgo
A2|ли|si, duda (pregunta indirecta)|Не знаю, придёт ли он|No sé si vendrá
B1|чтобы|para que|Я звоню, чтобы узнать время|Llamo para saber la hora
B1|хотя|aunque|Хотя уже поздно, я работаю|Aunque es tarde, trabajo
B1|прежде чем|antes de que|Подумай, прежде чем говорить|Piensa antes de hablar
B2|однако|sin embargo|Однако я не уверен|Sin embargo, no estoy seguro
B2|так как|ya que|Я ухожу, так как уже поздно|Me voy, ya que es tarde
B2|как будто|como si|Он говорит, как будто всё знает|Habla como si lo supiera todo
`),
  "interjección": parseWords(`
A0|привет!|¡hola!|Привет, Анна!|¡Hola, Ana!
A0|ой!|¡ay! (dolor)|Ой, больно!|¡Ay, duele!
A0|браво!|¡bravo!|Браво, отлично!|¡Bravo, muy bien!
A1|ого!|¡oh!, ¡vaya! (sorpresa)|Ого, сколько людей!|¡Vaya, cuánta gente!
A1|помогите!|¡socorro!|Помогите, полиция!|¡Socorro, policía!
A1|осторожно!|¡cuidado!|Осторожно, машина!|¡Cuidado, un coche!
A2|давай!|¡venga!, ¡vamos!|Давай, быстрее!|¡Venga, más rápido!
A2|фу!|¡puaj!|Фу, гадость!|¡Puaj, qué asco!
A2|уф!|¡uf! (alivio)|Уф, наконец-то!|¡Uf, por fin!
B1|боже мой!|¡Dios mío!|Боже мой, как поздно!|¡Dios mío, qué tarde es!
B1|хоть бы!|¡ojalá!|Хоть бы не было дождя!|¡Ojalá no llueva!
B1|да ну!|¡venga ya!, ¡qué dices!|Да ну, не может быть!|¡Venga ya, no puede ser!
B2|чёрт!|¡jolín!, ¡maldita sea!|Чёрт, я потерял ключ!|¡Maldita sea, he perdido la llave!
B2|да ладно!|¡bah!, ¡qué más da!|Да ладно, неважно!|¡Bah, no importa!
B2|слава богу!|¡menos mal!|Слава богу, ты здесь!|¡Menos mal que estás aquí!
`),
};
