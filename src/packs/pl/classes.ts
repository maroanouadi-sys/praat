import { mergeWords, parseWords, themed } from '../../data/dsl.ts';
import type { ClassInfo, Word, WordClass } from '../../data/types.ts';
import { ADJECTIVE_LESSON, VOCAB_UNITS } from './vocab.ts';

export const CLASS_INFO: Record<WordClass, ClassInfo> = {
  "sustantivo": {
    title: "Sustantivos", nl: "rzeczownik", what: "Nombran personas, cosas e ideas: «casa», «Ana», «amor».",
    compare: ["No llevan artículo: «dom» es «casa», «la casa» y «una casa».", "El género se ve al final: -a femenino, -o y -e neutro, consonante masculino.", "La terminación cambia según la función: kawa, kawę, kawy."],
    mistake: { wrong: "Piję kawa", right: "Piję kawę", es: "Bebo café" },
  },
  "adjetivo": {
    title: "Adjetivos", nl: "przymiotnik", what: "Dicen cómo es algo: «grande», «rojo», «bueno».",
    compare: ["Van casi siempre delante: «nowy dom».", "Concuerdan en género: dobry, dobra, dobre.", "También cambian con los casos, igual que el nombre."],
    mistake: { wrong: "dom nowa", right: "nowy dom", es: "casa nueva" },
  },
  "determinante": {
    title: "Determinantes", nl: "określnik", what: "Acompañan al nombre y lo concretan: «mi», «este», «cada».",
    compare: ["No existen «el», «la», «un» ni «una».", "Cambian de género: ten, ta, to.", "«Swój» es «su» cuando es del propio sujeto."],
    mistake: { wrong: "ten kawa", right: "ta kawa", es: "este café" },
  },
  "pronombre": {
    title: "Pronombres", nl: "zaimek", what: "Sustituyen a un nombre: «yo», «lo», «nadie».",
    compare: ["El de sujeto suele sobrar: «mówię» ya es «yo hablo».", "Usted es «pan» o «pani», con el verbo en tercera persona.", "«Nikt» y «nic» llevan además «nie»."],
    mistake: { wrong: "Nikt wie", right: "Nikt nie wie", es: "Nadie lo sabe" },
  },
  "verbo": {
    title: "Verbos", nl: "czasownik", what: "Expresan acciones o estados: «ir», «comer», «ser».",
    compare: ["Van en parejas: uno para el proceso y otro para el resultado.", "Solo hay un presente, un pasado y un futuro.", "El pasado dice si habla un hombre o una mujer."],
    mistake: { wrong: "Anna był", right: "Anna była", es: "Ana estaba" },
  },
  "adverbio": {
    title: "Adverbios", nl: "przysłówek", what: "Dicen cuándo, dónde, cómo o cuánto: «hoy», «aquí», «bien».",
    compare: ["Nunca cambian: un descanso.", "Muchos salen del adjetivo: szybki, szybko.", "«Bardzo» es «muy»; «mucho» con cosas es «dużo»."],
    mistake: { wrong: "Mówisz dobry", right: "Mówisz dobrze", es: "Hablas bien" },
  },
  "preposición": {
    title: "Preposiciones", nl: "przyimek", what: "Unen palabras e indican lugar, tiempo o relación: «en», «con», «para».",
    compare: ["Cada una pide un caso: «bez» + genitivo.", "«W» y «z» son una sola letra y se pegan a la palabra siguiente.", "No hay «a» delante de personas: «widzę Annę»."],
    mistake: { wrong: "kawa bez cukier", right: "kawa bez cukru", es: "café sin azúcar" },
  },
  "conjunción": {
    title: "Conjunciones", nl: "spójnik", what: "Unen frases: «y», «pero», «porque», «aunque».",
    compare: ["Hay dos «y»: «i» suma y «a» compara.", "Delante de «że», «bo» o «który» siempre hay coma.", "«Si» tiene tres formas: jeśli, gdyby y czy."],
    mistake: { wrong: "Wiem to prawda", right: "Wiem, że to prawda", es: "Sé que es verdad" },
  },
  "interjección": {
    title: "Interjecciones", nl: "wykrzyknik", what: "Palabras sueltas que expresan una reacción: «¡ay!», «¡anda!», «¡uf!».",
    compare: ["«¡Ay!» de dolor es «au!».", "«No» no niega: significa «pues» o «sí, claro».", "El perro hace «hau hau» y el gallo, «kukuryku»."],
  },
};

const all = themed(VOCAB_UNITS);
const adjectives = new Set(VOCAB_UNITS.flatMap((u) => u.lessons).find((l) => l.title === ADJECTIVE_LESSON)!.phrases.map((p) => p.nl));

/** Los verbos no están aquí: tienen su propia lista con todas las formas. */
export const WORDS_BY_CLASS: Record<Exclude<WordClass, 'verbo'>, Word[]> = {
  "sustantivo": mergeWords(parseWords(`
A0|dom|la casa|Mój dom jest mały|Mi casa es pequeña
A0|miasto|la ciudad|To ładne miasto|Es una ciudad bonita
A0|dzień|el día|Dzisiaj jest dobry dzień|Hoy es un buen día
A0|język|la lengua, el idioma|To trudny język|Es un idioma difícil
A1|czas|el tiempo|Nie mam czasu|No tengo tiempo
A1|tydzień|la semana|Tydzień ma siedem dni|La semana tiene siete días
A1|zadanie|el trabajo escolar, la tarea|Zadanie jest łatwe|La tarea es fácil
A2|podróż|el viaje|Dobrej podróży!|¡Buen viaje!
A2|problem|el problema|Nie ma problemu|No hay ningún problema
A2|pytanie|la pregunta|Mam pytanie|Tengo una pregunta
B1|decyzja|la decisión|To ważna decyzja|Es una decisión importante
B1|szansa|la oportunidad|To moja szansa|Es mi oportunidad
B2|wiedza|el conocimiento|Wiedza to potęga|El conocimiento es poder
B2|wpływ|la influencia|Ma duży wpływ|Tiene mucha influencia
`), all.filter((w) => !adjectives.has(w.nl))),
  "adjetivo": mergeWords(parseWords(`
A0|czerwony|rojo|To czerwony samochód|Es un coche rojo
A0|biały|blanco|Poproszę białe wino|Quiero vino blanco
A0|czarny|negro|Poproszę czarną kawę|Un café solo (negro), por favor
A0|smaczny|rico, sabroso|Zupa jest smaczna|La sopa está rica
A1|gorący|caliente|Herbata jest gorąca|El té está caliente
A1|młody|joven|To młody mężczyzna|Es un hombre joven
A1|wolny|libre|Czy to miejsce jest wolne?|¿Está libre este sitio?
A1|niebieski|azul|Mam niebieski sweter|Tengo un jersey azul
B1|zmęczony|cansado|Wygląda na zmęczonego|Parece cansado
B1|ważny|importante|To ważne pytanie|Es una pregunta importante
B1|pewny|seguro de algo|To pewny siebie człowiek|Es una persona segura de sí misma
B2|złożony|complejo|To złożony proces|Es un proceso complejo
B2|niezbędny|imprescindible|To niezbędny warunek|Es una condición imprescindible
B2|głęboki|profundo|To głębokie jezioro|Es un lago profundo
`), all.filter((w) => adjectives.has(w.nl))),
  "determinante": parseWords(`
A0|mój|mi|Mój brat tu mieszka|Mi hermano vive aquí
A0|twój|tu|Czy to twoja książka?|¿Es tu libro?
A0|ten|este|Ten pociąg jedzie do centrum|Este tren va al centro
A0|jeden|uno solo, un|Poproszę jeden bilet|Un billete, por favor
A1|tamten|aquel|Tamten budynek to muzeum|Aquel edificio es un museo
A1|nasz|nuestro|Nasze mieszkanie jest małe|Nuestro piso es pequeño
A1|wasz|vuestro|Gdzie jest wasz dom?|¿Dónde está vuestra casa?
A1|każdy|cada|Każdego dnia jadę autobusem|Cada día voy en autobús
A2|cały|todo entero|Padało cały dzień|Llovió todo el día
A2|kilka|varios|Mam kilka pytań|Tengo varias preguntas
A2|żaden|ningún|Nie ma żadnego problemu|No hay ningún problema
A2|jaki|qué clase de|Jaki to film?|¿Qué película es?
B1|jakiś|algún|Przyszedł jakiś mężczyzna|Ha venido un hombre
B1|taki|tal, semejante|Nie chcę takiej pracy|No quiero un trabajo así
B1|ten sam|el mismo|Mieszkamy w tym samym budynku|Vivimos en el mismo edificio
B2|dowolny|cualquier|Proszę wybrać dowolny termin|Elija cualquier fecha
B2|większość|la mayoría de|Większość ludzi to wie|La mayoría de la gente lo sabe
B2|inny|otro más, otro distinto|To inna sprawa|Es otra cuestión
`),
  "pronombre": parseWords(`
A0|ja|yo|To ja|Soy yo
A0|ty|tú|A ty?|¿Y tú?
A0|on|él|On tu mieszka|Él vive aquí
A0|ona|ella|Ona nie wie|Ella no lo sabe
A0|my|nosotros|My zostajemy|Nosotros nos quedamos
A0|kto|quién|Kto to jest?|¿Quién es?
A0|co|qué|Co to jest?|¿Qué es esto?
A1|wy|vosotros|Wy idziecie?|¿Vosotros venís?
A1|mi|a mí, me (dativo)|Daj mi to|Dámelo
A1|go|a él, lo (acusativo)|Nie znam go|No lo conozco
A2|nikt|nadie|Nikogo nie ma w domu|No hay nadie en casa
A2|nic|nada|Nic się nie stało|No pasa nada
A2|ktoś|alguien|Ktoś puka do drzwi|Alguien llama a la puerta
A2|coś|algo|Coś tu pachnie|Huele a algo
B1|który|el que, que (relativo)|Mężczyzna, który tu pracuje|El hombre que trabaja aquí
B1|siebie|uno mismo|On wierzy w siebie|Cree en sí mismo
B1|się nawzajem|el uno al otro|Pomagają sobie nawzajem|Se ayudan el uno al otro
B2|ktokolwiek|cualquiera, quien sea|Ktokolwiek może to zrobić|Cualquiera puede hacerlo
B2|cokolwiek|cualquier cosa|Powiedz cokolwiek|Di cualquier cosa
B2|sam|en persona, propio|On sam to zrobił|Lo hizo él en persona
`),
  "adverbio": parseWords(`
A0|tu|aquí|Mieszkam tu|Vivo aquí
A0|tam|allí|To jest tam|Está allí
A0|dzisiaj|hoy|Dzisiaj pracuję|Hoy trabajo
A0|jutro|mañana|Do zobaczenia jutro|Nos vemos mañana
A0|bardzo|muy|To jest bardzo dobre|Es muy bueno
A1|wczoraj|ayer|Wczoraj padało|Ayer llovió
A1|teraz|ahora|Teraz nie mogę|Ahora no puedo
A1|zawsze|siempre|Zawsze piję herbatę|Siempre tomo té
A1|nigdy|nunca|Nigdy nie palę|Nunca fumo
A1|często|a menudo|Często chodzę do kina|Voy a menudo al cine
A2|już|ya|Już jest późno|Ya es tarde
A2|jeszcze|todavía|Jeszcze nie|Todavía no
A2|szybko|deprisa|Mówisz szybko|Hablas deprisa
A2|może|quizá|Może jutro|Quizá mañana
B1|prawie|casi|Prawie skończyłem|Casi he terminado
B1|nagle|de repente|Nagle zgasło światło|De repente se apagó la luz
B1|nareszcie|por fin|Nareszcie w domu!|¡Por fin en casa!
B2|na szczęście|por suerte|Na szczęście nic się nie stało|Por suerte no pasó nada
B2|mniej więcej|aproximadamente|Trwa mniej więcej godzinę|Dura aproximadamente una hora
B2|specjalnie|a propósito, adrede|Zrobił to specjalnie|Lo hizo adrede
`),
  "preposición": parseWords(`
A0|w|en (dentro)|Jestem w domu|Estoy en casa
A0|na|sobre, en (encima)|Jest na stole|Está en la mesa
A0|z|con|Herbata z cytryną|Té con limón
A0|bez|sin|Kawa bez cukru|Café sin azúcar
A1|do|hasta|Pracuję do piątej|Trabajo hasta las cinco
A1|dla|para alguien|To dla ciebie|Es para ti
A1|po|después de|Po pracy|Después del trabajo
A1|pod|debajo de|Kot jest pod stołem|El gato está debajo de la mesa
A2|między|entre|Między domem a parkiem|Entre la casa y el parque
A2|obok|al lado de, cerca de|Obok banku|Junto al banco
A2|za|detrás de|Za domem|Detrás de la casa
A2|przed|delante de|Przed sklepem|Delante de la tienda
B1|przez|a través de|Przez park|A través del parque
B1|przeciwko|contra|Jestem przeciwko wojnie|Estoy en contra de la guerra
B1|oprócz|además de, salvo|Wszyscy oprócz Anny|Todos menos Ana
B2|mimo|a pesar de|Mimo deszczu|A pesar de la lluvia
B2|dzięki|gracias a|Dzięki pomocy Anny|Gracias a la ayuda de Ana
B2|zamiast|en lugar de|Herbata zamiast kawy|Té en lugar de café
`),
  "conjunción": parseWords(`
A0|i|y|Chleb i ser|Pan y queso
A0|albo|o|Herbata albo kawa|Té o café
A0|a|y, en cambio (contraste)|Ja jestem z Hiszpanii, a ty?|Yo soy de España, ¿y tú?
A0|ale|pero|To jest dobre, ale drogie|Es bueno, pero caro
A1|bo|porque|Nie idę, bo jestem chory|No voy porque estoy enfermo
A1|kiedy|cuando|Kiedy pada, zostaję w domu|Cuando llueve, me quedo en casa
A1|że|que (unión)|Wiem, że to prawda|Sé que es verdad
A2|jeśli|si (condición)|Jeśli chcesz, chodźmy|Si quieres, vamos
A2|więc|así que|Pada, więc nie wychodzę|Llueve, así que no salgo
A2|czy|si, duda (pregunta indirecta)|Nie wiem, czy przyjdzie|No sé si vendrá
B1|żeby|para que|Dzwonię, żeby zapytać o godzinę|Llamo para saber la hora
B1|chociaż|aunque|Chociaż jest późno, pracuję|Aunque es tarde, trabajo
B1|zanim|antes de que|Pomyśl, zanim coś powiesz|Piensa antes de hablar
B2|jednak|sin embargo|Jednak nie jestem pewien|Sin embargo, no estoy seguro
B2|ponieważ|ya que|Idę, ponieważ jest późno|Me voy, ya que es tarde
B2|jakby|como si|Mówi, jakby wszystko wiedział|Habla como si lo supiera todo
`),
  "interjección": parseWords(`
A0|cześć!|¡hola!|Cześć, Aniu!|¡Hola, Ana!
A0|au!|¡ay! (dolor)|Au, boli!|¡Ay, duele!
A0|brawo!|¡bravo!|Brawo, świetnie!|¡Bravo, muy bien!
A1|o!|¡oh!, ¡vaya! (sorpresa)|O, ile ludzi!|¡Vaya, cuánta gente!
A1|ratunku!|¡socorro!|Ratunku, policja!|¡Socorro, policía!
A1|uwaga!|¡cuidado!|Uwaga, samochód!|¡Cuidado, un coche!
A2|dalej!|¡venga!, ¡vamos!|Dalej, szybciej!|¡Venga, más rápido!
A2|fuj!|¡puaj!|Fuj, ohyda!|¡Puaj, qué asco!
A2|uff!|¡uf! (alivio)|Uff, nareszcie!|¡Uf, por fin!
B1|o Boże!|¡Dios mío!|O Boże, jak późno!|¡Dios mío, qué tarde es!
B1|oby!|¡ojalá!|Oby nie padało!|¡Ojalá no llueva!
B1|no co ty!|¡venga ya!, ¡qué dices!|No co ty, niemożliwe!|¡Venga ya, no puede ser!
B2|cholera!|¡jolín!, ¡maldita sea!|Cholera, zgubiłem klucz!|¡Maldita sea, he perdido la llave!
B2|e tam!|¡bah!, ¡qué más da!|E tam, nieważne!|¡Bah, no importa!
B2|całe szczęście!|¡menos mal!|Całe szczęście, że jesteś!|¡Menos mal que estás aquí!
`),
};
