import { parseIdioms } from '../../data/dsl.ts';

export const IDIOMS = parseIdioms(`
A0 | Приятного аппетита! | De agradable apetito | ¡Que aproveche! | Se dice al empezar a comer. | Приятного аппетита! Спасибо. | ¡Que aproveche! Gracias.
A0 | Будьте здоровы! | Estén sanos | ¡Salud! | Cuando alguien estornuda. A un amigo: «Будь здоров!». | Апчхи! Будьте здоровы! | ¡Achís! ¡Salud!
A0 | Не за что | No hay por qué | No hay de qué | Respuesta a «спасибо». | Спасибо! Не за что. | ¡Gracias! No hay de qué.
A0 | Ничего страшного | Nada terrible | No pasa nada | Para quitar importancia a una disculpa. | Извините! Ничего страшного. | ¡Perdone! No pasa nada.
A0 | Ни пуха ни пера! | Ni pelusa ni pluma | ¡Mucha suerte! | Antes de un examen. Se responde «К чёрту!» (¡al diablo!), y no es de mala educación. | У тебя экзамен? Ни пуха ни пера! | ¿Tienes examen? ¡Mucha suerte!
A0 | С днём рождения! | Con el día del nacimiento | ¡Feliz cumpleaños! | «С» + instrumental sirve para felicitar cualquier fiesta. | С днём рождения, Анна! | ¡Feliz cumpleaños, Ana!
A1 | проще простого | Más simple que lo simple | pan comido | Algo muy fácil. | Этот тест проще простого. | Este examen es pan comido.
A1 | вешать нос | Colgar la nariz | desanimarse | Casi siempre en negativo, para animar. | Не вешай нос! | ¡No te desanimes!
A1 | льёт как из ведра | Cae como de un cubo | llueve a cántaros | Cuando cae muchísima agua. | Возьми зонт, льёт как из ведра. | Coge el paraguas, llueve a cántaros.
A1 | Всё в порядке | Todo en orden | Todo bien | Para preguntar y para tranquilizar. | У тебя всё в порядке? | ¿Todo bien?
A1 | держать кулаки | Sujetar los puños | cruzar los dedos | Desear suerte a alguien. | Я держу за тебя кулаки! | ¡Cruzo los dedos por ti!
A1 | рукой подать | A distancia de una mano | a un tiro de piedra | Muy cerca. | До метро рукой подать. | El metro está a un tiro de piedra.
A2 | вешать лапшу на уши | Colgar fideos de las orejas | tomar el pelo | Contar mentiras a alguien. | Не вешай мне лапшу на уши! | ¡No me tomes el pelo!
A2 | делать из мухи слона | Hacer de una mosca un elefante | hacer una montaña de un grano de arena | Exagerar un problema. | Не делай из мухи слона. | No hagas una montaña de un grano de arena.
A2 | спать как убитый | Dormir como un muerto | dormir como un tronco | Dormir profundamente. | После работы я спал как убитый. | Después del trabajo dormí como un tronco.
A2 | встать не с той ноги | Levantarse con el pie que no es | levantarse con el pie izquierdo | Estar de mal humor desde la mañana. | Он сегодня встал не с той ноги. | Hoy se ha levantado con el pie izquierdo.
A2 | ни рыба ни мясо | Ni pescado ni carne | ni fu ni fa | Alguien o algo sin carácter. | Фильм ни рыба ни мясо. | La película, ni fu ni fa.
A2 | бить баклуши | Partir tacos de madera | rascarse la barriga | No hacer nada. Hacer esos tacos se consideraba un trabajo muy fácil. | Хватит бить баклуши! | ¡Deja de rascarte la barriga!
A2 | моя хата с краю | Mi choza está en las afueras | no es asunto mío | Para no meterse en líos ajenos. | Моя хата с краю, я ничего не знаю. | No es asunto mío, yo no sé nada.
B1 | кот в мешке | Un gato en un saco | gato por liebre | Comprar sin mirar. | Не покупай кота в мешке. | Que no te den gato por liebre.
B1 | ходить вокруг да около | Andar alrededor y cerca | andarse por las ramas | Dar rodeos. | Хватит ходить вокруг да около! | ¡Deja de andarte por las ramas!
B1 | когда рак на горе свистнет | Cuando el cangrejo silbe en la montaña | cuando las ranas críen pelo | Nunca. | Он вернёт деньги, когда рак на горе свистнет. | Devolverá el dinero cuando las ranas críen pelo.
B1 | как две капли воды | Como dos gotas de agua | como dos gotas de agua | Para personas muy parecidas. | Они похожи как две капли воды. | Se parecen como dos gotas de agua.
B1 | взять себя в руки | Cogerse en las propias manos | controlarse, calmarse | Recuperar el control. | Возьми себя в руки! | ¡Contrólate!
B1 | Тише едешь, дальше будешь | Si vas más despacio, llegarás más lejos | vísteme despacio, que tengo prisa | Sin prisa se llega antes. | Не спеши: тише едешь, дальше будешь. | No corras: vísteme despacio, que tengo prisa.
B2 | Не имей сто рублей, а имей сто друзей | No tengas cien rublos, ten cien amigos | quien tiene un amigo tiene un tesoro | Los amigos valen más que el dinero. | Он всегда поможет. Не имей сто рублей, а имей сто друзей. | Siempre ayuda. Quien tiene un amigo tiene un tesoro.
B2 | Без труда не вытащишь и рыбку из пруда | Sin trabajo no sacas ni un pececillo del estanque | el que algo quiere, algo le cuesta | Todo pide esfuerzo. | Надо учиться: без труда не вытащишь и рыбку из пруда. | Hay que estudiar: el que algo quiere, algo le cuesta.
B2 | остаться у разбитого корыта | Quedarse junto a la artesa rota | quedarse con una mano delante y otra detrás | Perderlo todo por ambición. Viene de un cuento de Pushkin. | В итоге он остался у разбитого корыта. | Al final se quedó con una mano delante y otra detrás.
B2 | после драки кулаками не машут | Tras la pelea no se agitan los puños | a buenas horas, mangas verdes | Ya es tarde para quejarse. | Поздно спорить: после драки кулаками не машут. | Es tarde para discutir: a buenas horas, mangas verdes.
B2 | играть с огнём | Jugar con fuego | jugar con fuego | Correr un riesgo innecesario. | Будь осторожен, ты играешь с огнём. | Ten cuidado, estás jugando con fuego.
`);
