import { parseIdioms } from '../../data/dsl.ts';

export const IDIOMS = parseIdioms(`
A0 | Smacznego! | Algo sabroso | ¡Que aproveche! | Se dice siempre al empezar a comer. | Smacznego! — Dziękuję, nawzajem. | ¡Que aproveche! Gracias, igualmente.
A0 | Na zdrowie! | A la salud | ¡Salud! | Para brindar y cuando alguien estornuda. | No to na zdrowie! | ¡Pues salud!
A0 | Nie ma za co | No hay por qué | No hay de qué | Respuesta a «dziękuję» entre conocidos. | Dzięki! — Nie ma za co. | ¡Gracias! No hay de qué.
A0 | Nie ma sprawy | No hay asunto | Sin problema | Para aceptar un favor o quitar importancia. | Pomożesz mi? — Nie ma sprawy. | ¿Me ayudas? Sin problema.
A0 | Sto lat! | Cien años | ¡Cumpleaños feliz! | También es la canción de cumpleaños: te desean vivir cien años. | Sto lat, Aniu! | ¡Feliz cumpleaños, Ana!
A0 | Powodzenia! | Que haya éxito | ¡Mucha suerte! | Antes de un examen o una entrevista. | Masz egzamin? Powodzenia! | ¿Tienes examen? ¡Mucha suerte!
A1 | bułka z masłem | Un panecillo con mantequilla | pan comido | Algo muy fácil. | Ten test to bułka z masłem. | Este examen es pan comido.
A1 | trzymać kciuki | Sujetar los pulgares | cruzar los dedos | Desear suerte a alguien: cierras el puño con el pulgar dentro. | Trzymam za ciebie kciuki! | ¡Cruzo los dedos por ti!
A1 | raz na ruski rok | Una vez cada año ruso | de Pascuas a Ramos | Casi nunca. | Widzimy się raz na ruski rok. | Nos vemos de Pascuas a Ramos.
A1 | Wszystko w porządku | Todo en orden | Todo bien | Para preguntar y para tranquilizar. | Wszystko w porządku? | ¿Todo bien?
A1 | mieć dwie lewe ręce | Tener dos manos izquierdas | ser un manazas | Ser torpe con las manos. | Nie naprawię tego, mam dwie lewe ręce. | No lo arreglaré, soy un manazas.
A1 | leje jak z cebra | Llueve como de un cubo | llueve a cántaros | Cuando cae muchísima agua. | Weź parasol, leje jak z cebra. | Coge el paraguas, llueve a cántaros.
A2 | Nie mój cyrk, nie moje małpy | No es mi circo, no son mis monos | no es asunto mío | Para no meterse en líos ajenos. | Kłócą się? Nie mój cyrk, nie moje małpy. | ¿Discuten? No es asunto mío.
A2 | Gdzie kucharek sześć, tam nie ma co jeść | Donde hay seis cocineras no hay qué comer | muchas manos en un plato hacen garabato | Cuando demasiada gente lleva lo mismo. | Niech jedna osoba zdecyduje. Gdzie kucharek sześć, tam nie ma co jeść. | Que decida uno solo. Muchas manos en un plato hacen garabato.
A2 | spać jak suseł | Dormir como un suslik | dormir como un tronco | Un suslik es un roedor que duerme mucho. | Po pracy spałem jak suseł. | Después del trabajo dormí como un tronco.
A2 | robić z igły widły | Hacer de una aguja una horca | hacer una montaña de un grano de arena | Exagerar un problema. | Nie rób z igły widły! | ¡No hagas una montaña de un grano de arena!
A2 | mieć muchy w nosie | Tener moscas en la nariz | estar de morros | Estar de mal humor. | Od rana masz muchy w nosie. | Estás de morros desde la mañana.
A2 | wpaść na pomysł | Caer en una idea | ocurrírsele algo a alguien | Tener una idea de repente. | Wpadłem na świetny pomysł. | Se me ha ocurrido una idea genial.
A2 | Prosto z mostu | Derecho desde el puente | sin rodeos | Decir algo tal cual. | Powiedz mi prosto z mostu. | Dímelo sin rodeos.
B1 | mieć węża w kieszeni | Tener una serpiente en el bolsillo | ser un tacaño | Le da miedo meter la mano para pagar. | Nie zapłaci, ma węża w kieszeni. | No pagará, es un tacaño.
B1 | kupić kota w worku | Comprar un gato en un saco | que te den gato por liebre | Comprar sin mirar. | Obejrzyj mieszkanie, nie kupuj kota w worku. | Mira el piso, que no te den gato por liebre.
B1 | nie wywołuj wilka z lasu | No llames al lobo desde el bosque | no tientes a la suerte | No hables de un problema, que aparece. | Nic nie mów, nie wywołuj wilka z lasu. | No digas nada, no tientes a la suerte.
B1 | owijać w bawełnę | Envolver en algodón | andarse por las ramas | Dar rodeos. | Nie owijaj w bawełnę! | ¡No te andes por las ramas!
B1 | rzucać słowa na wiatr | Tirar palabras al viento | hablar por hablar | Prometer sin cumplir. | On nie rzuca słów na wiatr. | No habla por hablar.
B1 | być w gorącej wodzie kąpanym | Haber sido bañado en agua caliente | ser un impaciente | Actuar sin pensar, con prisa. | Poczekaj, jesteś w gorącej wodzie kąpany. | Espera, eres un impaciente.
B2 | Kto pod kim dołki kopie, ten sam w nie wpada | Quien cava hoyos a otro cae en ellos | quien a hierro mata, a hierro muere | El mal que haces te vuelve. | Uważaj: kto pod kim dołki kopie, ten sam w nie wpada. | Cuidado: quien a hierro mata, a hierro muere.
B2 | nie chwal dnia przed zachodem słońca | No alabes el día antes de la puesta de sol | no cantes victoria antes de tiempo | Espera al final para celebrar. | Jeszcze nie wygraliśmy, nie chwal dnia przed zachodem słońca. | Aún no hemos ganado, no cantes victoria antes de tiempo.
B2 | wyjść jak Zabłocki na mydle | Salir como Zabłocki con el jabón | salir trasquilado | Perder dinero en un negocio. Según cuentan, el jabón se le deshizo en el río. | Wyszedł na tym jak Zabłocki na mydle. | Salió trasquilado del negocio.
B2 | wiercić komuś dziurę w brzuchu | Taladrarle a alguien un agujero en la barriga | dar la lata | Insistir sin parar. | Przestań mi wiercić dziurę w brzuchu! | ¡Deja de darme la lata!
B2 | musztarda po obiedzie | Mostaza después de comer | a buenas horas, mangas verdes | Algo que llega demasiado tarde. | Teraz to już musztarda po obiedzie. | Ahora ya, a buenas horas, mangas verdes.
`);
