import { parseExams } from '../../data/dsl.ts';
import type { Exam } from '../../data/types.ts';
import type { Level } from '../../lib/levels.ts';

/** Los simulacros son propios. Los exámenes reales tienen derechos de autor: solo se enlazan. */
export const EXAMS: Exam[] = parseExams(`
== A0 | No existe un examen oficial de A0. Este simulacro comprueba que tienes la base.
LEER Un mensaje | Привет! Меня зовут Антон. Я из Казани, но живу в Москве. Я говорю по-русски и немного по-испански. Как тебя зовут?
? ¿Dónde vive? | En la capital | En España | En su ciudad natal | «Живу в Москве»: vivo en Moscú.
? ¿Cuánto español habla? | Un poco | Nada | Muy bien | «Немного» es «un poco».
? ¿Qué te pregunta? | Cómo te llamas | Dónde vives | Qué tal estás | «Как тебя зовут?».
LEER En la carta | Кофе 200 ₽\\nЧай 100 ₽\\nСок 150 ₽\\nБутерброд с сыром 250 ₽
? ¿Qué es lo más barato? | El té | El café | El zumo | «Чай» es té.
? ¿Qué lleva el bocadillo? | Queso | Jamón | Huevo | «Сыр» es queso.
LEER En la puerta | Сегодня закрыто. Мы откроемся завтра, во вторник, в девять часов. Спасибо!
? ¿Qué día es hoy? | Lunes | Martes | Miércoles | Mañana es martes, «вторник».
? ¿A qué hora abren mañana? | A las nueve | A las cinco | A las diez | «В девять часов»: a las nueve.
? ¿Está abierto hoy? | No | Sí | Solo por la tarde | «Закрыто» es cerrado.
OIR Добрый вечер! Что ты хочешь пить?
? ¿Qué te preguntan? | Qué quieres beber | Qué quieres comer | Cómo te llamas | «Пить» es beber.
OIR Воду и кофе, пожалуйста.
? ¿Qué pide? | Agua y café | Agua y té | Leche y café | «Вода» y «кофе».
OIR Мой номер: три, пять, восемь.
? ¿Qué número dice? | 3 5 8 | 3 9 8 | 6 5 8 | Три, пять, восемь.
OIR Туалет там, слева.
? ¿Dónde está el baño? | A la izquierda | A la derecha | Al fondo | «Слева»: a la izquierda.
OIR Мне двадцать лет.
? ¿Cuántos años tiene? | 20 | 12 | 30 | «Двадцать» es veinte; «двенадцать», doce.
HABLAR Как тебя зовут? | ¿Cómo te llamas? | Меня зовут Ана.
HABLAR Откуда ты? | ¿De dónde eres? | Я из Испании.
HABLAR Где ты живёшь? | ¿Dónde vives? | Я живу в Мадриде.
HABLAR Как дела? | ¿Cómo estás? | Хорошо, спасибо. А у тебя?
HABLAR Что ты хочешь пить? | ¿Qué quieres beber? | Чай, пожалуйста.
ESCRIBIR Preséntate en dos frases: di tu nombre y de dónde vienes. | Nombre y procedencia. | Привет, меня зовут Ана. Я из Испании.
ESCRIBIR Escribe una lista de la compra con cuatro cosas. | Cuatro alimentos. | Хлеб, молоко, яблоки и сыр.

== A1 | El examen oficial es el TORFL (ТРКИ), nivel elemental. Los modelos son de la Universidad de San Petersburgo y están en ruso.
@ TORFL A1: modelo | https://testingcenter.spbu.ru/images/files/A1_demo.pdf
@ Todos los modelos de la universidad | https://testingcenter.spbu.ru/ru/materials.html
LEER Mensaje de Катя | Привет, Марта!\\nВ субботу у меня день рождения, и я приглашаю друзей домой. Хочешь прийти? Начинаем в семь вечера. Ничего приносить не нужно.\\nКатя
? ¿Por qué hay una fiesta? | Es su cumpleaños | Tiene casa nueva | Se casa | «День рождения» es cumpleaños.
? ¿A qué hora empieza? | A las siete de la tarde | A las seis de la tarde | A las ocho de la tarde | «В семь вечера».
? ¿Qué tiene que llevar Marta? | Nada | Una tarta | Bebidas | «Ничего приносить не нужно»: no hace falta traer nada.
LEER Se alquila habitación | Комната в тихой квартире, третий этаж. 30 000 рублей в месяц. Без животных. Звоните после шести вечера.
? ¿Qué no se puede tener? | Un perro | Un coche | Una bicicleta | «Без животных»: sin animales.
? ¿Cuándo se puede llamar? | Por la tarde, desde las seis | Por la mañana | A mediodía | «После шести вечера»: después de las seis de la tarde.
LEER En la puerta del médico | Сегодня кабинет закрыт, потому что доктор Иванов болеет. Чтобы выбрать новое время, звоните. Это срочно? Доктор Белова, Парковая улица, 8.
? ¿Por qué está cerrada la consulta? | El médico está enfermo | Es domingo | El médico está de vacaciones | «Болеет» es «está enfermo».
? ¿Cómo cambias la cita? | Por teléfono | Por correo | En la calle Парковая | «Звоните» es «llame».
? Es urgente. ¿Qué haces? | Ir al número 8 | Esperar a mañana | Escribir una carta | Para urgencias hay otro médico, en el número 8.
OIR Внимание! Поезд в Казань отправляется не с четвёртого пути, а с седьмого.
? ¿De qué vía sale el tren? | De la 7 | De la 4 | De la 11 | «Седьмой» es séptimo.
OIR Идите прямо, потом вторая улица налево. Магазин рядом с банком.
? ¿Dónde está la tienda? | Al lado del banco | Detrás del banco | Enfrente de la escuela | «Рядом с» es «al lado de».
OIR Привет, это Пётр. Я опоздаю на десять минут, потому что автобус задерживается.
? ¿Por qué llega tarde? | Por el autobús | Está enfermo | Está trabajando | «Задерживается»: se retrasa.
OIR Сегодня скидка: два килограмма яблок за сто рублей.
? ¿Cuánto cuestan dos kilos de manzanas? | 100 rublos | 20 rublos | 200 rublos | «Сто» es cien.
OIR Я работаю в понедельник, вторник и четверг. В среду у меня выходной.
? ¿Qué día no trabaja? | El miércoles | El martes | El jueves | «Среда» es miércoles.
HABLAR Расскажите о своей семье. | Hábleme de su familia. | У меня есть муж и двое детей.
HABLAR Что ты ешь на завтрак? | ¿Qué desayunas? | Я ем хлеб с сыром и пью кофе.
HABLAR Как ты ездишь на работу? | ¿Cómo vas al trabajo? | Я езжу на работу на велосипеде.
HABLAR Что ты любишь делать в выходные? | ¿Qué te gusta hacer el fin de semana? | Я люблю готовить и встречаться с друзьями.
HABLAR Здравствуйте! Что вы будете заказывать? | Está en una cafetería. ¿Qué va a tomar? | Чай и кусок торта, пожалуйста.
ESCRIBIR Una amiga te invita a su fiesta. Di que sí y pregunta la dirección. | Acepta la invitación. | Привет! Спасибо за приглашение. Я с удовольствием приду! Какой у тебя адрес?
ESCRIBIR Estás enfermo. Escribe un mensaje corto a tu clase. | Avisa de que no vas. | Привет! Сегодня я болею и не могу прийти. До понедельника! Ана

== A2 | El examen oficial es el TORFL (ТРКИ), nivel básico.
@ TORFL A2: modelo | https://testingcenter.spbu.ru/images/files/A2_demo_new.pdf
LEER Correo del trabajo | Уважаемые коллеги!\\nВ пятницу офис будет закрыт с двенадцати часов, потому что мы меняем окна. В этот день просим работать из дома. Компьютеры можно взять в четверг. В понедельник всё будет как обычно.
? ¿Por qué cierra la oficina? | Cambian las ventanas | Es fiesta | Se mudan | «Окна» son ventanas.
? ¿Qué hay que hacer el viernes? | Trabajar desde casa | Coger vacaciones | Ir por la tarde | «Работать из дома».
? ¿Cuándo se pueden llevar los ordenadores? | El jueves | El lunes | El viernes | «Четверг» es jueves.
LEER Nota del vecino | Здравствуйте! В субботу мы делаем ремонт на кухне, и будет шумно с девяти до трёх. Извините за неудобства. Если у вас маленький ребёнок, скажите, когда он спит, и мы сделаем перерыв. Марк с третьего этажа
? ¿Qué pasará el sábado? | Habrá ruido por unas obras | Habrá una fiesta | Cortarán el agua | «Ремонт» es reforma.
? ¿Qué ofrece el vecino? | Parar cuando duerma el niño | Cuidar al niño | Pagar un hotel | «Мы сделаем перерыв»: haremos una pausa.
LEER Un viaje | В прошлом году мы поехали в горы. Погода была плохая, но отель был отличный. В первый день я потерял телефон на тропе. К счастью, его нашла пожилая женщина и отдала на ресепшен.
? ¿Qué fue lo malo? | El tiempo | El hotel | La comida | «Погода была плохая».
? ¿Qué perdió? | El teléfono | El pasaporte | El dinero | «Я потерял телефон».
? ¿Quién lo encontró? | Una señora mayor | Un policía | Su mujer | «Пожилая женщина».
OIR Здравствуйте, это поликлиника. Ваш приём не в среду в десять, а в четверг в одиннадцать.
? ¿Cuándo es la cita? | El jueves a las once | El miércoles a las diez | El jueves a las diez | Corrigen el día y la hora.
OIR Я хотела купить это платье, но оно было мало, поэтому я купила туфли.
? ¿Qué compró? | Zapatos | Un vestido | Un abrigo | «Туфли» son zapatos.
OIR Принимайте эти таблетки два раза в день, после еды, пять дней.
? ¿Cuándo se toman las pastillas? | Después de comer | Antes de comer | Antes de dormir | «После еды».
OIR Завтра утром будет дождь, а днём выйдет солнце.
? ¿Qué tiempo hará mañana por la tarde? | Sol | Lluvia | Nieve | Llueve por la mañana; luego sale el sol.
OIR Раньше я ездил на работу на машине, а теперь езжу на велосипеде, потому что это быстрее.
? ¿Por qué va en bici ahora? | Es más rápido | Es más barato | No tiene coche | «Быстрее» es «más rápido».
HABLAR Что ты делал вчера? | ¿Qué hiciste ayer? | Вчера я работала, а вечером посмотрела фильм.
HABLAR Какие у тебя планы на отпуск? | ¿Qué planes tienes para las vacaciones? | Я поеду на море с семьёй.
HABLAR Почему ты учишь русский? | ¿Por qué estudias este idioma? | Я учу русский, потому что люблю языки и хочу путешествовать.
HABLAR Опиши свою квартиру. | Describe tu piso. | У меня маленькая квартира с балконом. Кухня светлая.
HABLAR Здравствуйте, чем я могу помочь? | Estás en la farmacia y te duele la garganta. | Здравствуйте, у меня болит горло. Дайте, пожалуйста, какие-нибудь таблетки.
ESCRIBIR Escribe a tu casero: la calefacción no funciona. Di desde cuándo y pide una solución. | Avisa de una avería. | Здравствуйте! Со вчерашнего дня не работает отопление, и очень холодно. Вы можете прислать кого-нибудь завтра? Спасибо, Ана
ESCRIBIR Cuenta en tres frases qué hiciste el fin de semana. | Usa el pasado. | В субботу я пошла в магазин. Потом приготовила обед. В воскресенье я отдыхала.

== B1 | El examen oficial es el TORFL (ТРКИ), primer nivel.
@ TORFL B1: modelo | https://testingcenter.spbu.ru/images/files/TRKI1_demo.pdf
LEER Opinión: menos coches | Город хочет закрыть центр для машин. Мнения жителей разделились. Одни рады, что станет тише и чище. Другие, прежде всего владельцы магазинов, боятся, что потеряют клиентов. Мэр пообещал, что сначала построят новую трамвайную линию.
? ¿Qué temen los comerciantes? | Perder clientes | Pagar multas | El ruido | «Потеряют клиентов».
? ¿Qué se hará antes de cerrar el centro? | Una línea de tranvía | Un aparcamiento | Una votación | «Трамвайная линия».
? ¿Qué piensan los vecinos? | Hay opiniones distintas | Todos están a favor | Todos están en contra | Están divididos: «мнения разделились».
LEER Oferta de trabajo | Ищем сотрудника на ресепшен. Требуется знание английского; испанский будет преимуществом. Опыт не обязателен, потому что мы проводим обучение. Работа в том числе в выходные. Резюме присылайте до конца месяца.
? ¿Qué es obligatorio? | Saber inglés | Saber español | Tener experiencia | El español solo suma puntos.
? ¿Qué se dice del horario? | Incluye fines de semana | Solo mañanas | Es a elegir | «В том числе в выходные»: también en fin de semana.
LEER Un correo de un amigo | Если бы я знал, что переезд такой утомительный, я бы остался в старой квартире. Но теперь я доволен: у меня больше места и соседи приятнее. Мне не хватает только парка, который я видел из окна. Я хочу, чтобы ты приехал ко мне, пока не началась зима.
? ¿Cómo está ahora? | Contento con el cambio | Arrepentido del cambio | Buscando otro piso | «Я доволен».
? ¿Qué echa de menos? | El parque | A los vecinos | El espacio | «Мне не хватает парка».
? ¿Qué le pide a su amigo? | Que lo visite antes del invierno | Que lo ayude a mudarse | Que le busque piso | «Пока не началась зима».
OIR Я с тобой не согласен. Работать из дома удобно, но человек чувствует себя одиноко.
? ¿Qué desventaja menciona? | La soledad | El sueldo | El ruido | «Одиноко» es «solo, en soledad».
OIR Если бы у меня было больше времени, я бы научился играть на гитаре.
? ¿Toca la guitarra? | No, no tiene tiempo | Sí, desde hace años | Está aprendiendo | Es una hipótesis: si tuviera tiempo.
OIR Я возвращаю этот чайник. Я купила его неделю назад, а он уже не работает. Я хотела бы вернуть деньги.
? ¿Qué quiere la clienta? | Que le devuelvan el dinero | Otro hervidor | Que lo reparen | «Вернуть деньги»: recuperar el dinero.
OIR Начальник сказал, что собрание будет только на следующей неделе, потому что многие коллеги болеют.
? ¿Por qué se retrasa la reunión? | Hay compañeros enfermos | El jefe viaja | No hay sala | «Болеют»: están enfermos.
OIR Советую тебе забронировать билеты заранее, потому что летом они в два раза дороже.
? ¿Qué aconseja? | Reservar con tiempo | Viajar en verano | No viajar | «Заранее» es «con antelación».
HABLAR Что ты думаешь о работе из дома? | ¿Qué opinas del teletrabajo? | По-моему, это хорошее решение, потому что экономишь время, но иногда мне не хватает коллег.
HABLAR Что бы ты сделал, если бы выиграл миллион? | ¿Qué harías si ganaras un millón? | Если бы я выиграла миллион, я бы купила дом у моря.
HABLAR Расскажи о книге, которая тебе понравилась. | Habla de un libro que te gustó. | Мне понравилась книга, которая рассказывает о путешествии вокруг света.
HABLAR Почему вы хотите здесь работать? | Entrevista: ¿por qué quiere trabajar aquí? | Я хочу развиваться и люблю работать с людьми.
HABLAR Что бы ты посоветовал человеку, который плохо спит? | ¿Qué le aconsejarías a alguien que duerme mal? | Я бы посоветовала ему не пить кофе вечером.
ESCRIBIR Reclama a una tienda en línea: el pedido llegó roto. Explica qué pasó y qué quieres. | Carta de reclamación. | Здравствуйте! Вчера я получила посылку, но лампа разбита. Я хотела бы обменять её или вернуть деньги. Жду ответа. Ана Гарсия
ESCRIBIR Da tu opinión: ¿es mejor vivir en la ciudad o en un pueblo? Da dos motivos. | Opinión con argumentos. | По-моему, лучше жить в городе. Во-первых, легче найти работу. Во-вторых, там больше кинотеатров и музеев.

== B2 | El examen oficial es el TORFL (ТРКИ), segundo nivel.
@ TORFL B2: modelo | https://testingcenter.spbu.ru/images/files/TRKI2_demo.pdf
LEER Artículo: la semana de cuatro días | Всё больше компаний пробуют четырёхдневную рабочую неделю. Сторонники утверждают, что отдохнувшие сотрудники делают меньше ошибок. Критики отвечают, что в больницах и школах такое решение потребовало бы дополнительных сотрудников, на что часто не хватает денег. Несмотря на это, большинство компаний, участвовавших в эксперименте, не собирается возвращаться к старой системе.
? ¿Qué argumento dan los partidarios? | Se cometen menos errores | Se ahorra en luz | Se trabaja más rápido | «Меньше ошибок»: menos errores.
? ¿Cuál es el problema en hospitales y escuelas? | Haría falta más personal | Los pacientes se quejan | Está prohibido | Habría que contratar a más gente.
? ¿Qué harán la mayoría de las empresas que probaron? | Seguir con cuatro días | Volver a cinco días | Cerrar los viernes solo en verano | No piensan volver al sistema antiguo.
LEER Carta al director | Я ничего не имею против туристов, я и сам охотно путешествую. Однако трудно не заметить, что в нашем доме осталось всего трое постоянных жильцов. Остальное — квартиры посуточно. Речь не о том, чтобы запретить аренду, а о том, чтобы установить разумные границы.
? ¿Qué propone el autor? | Poner límites | Prohibir los alquileres | Subir los precios | «Разумные границы»: límites razonables.
? ¿Qué actitud tiene hacia los turistas? | No está en contra de ellos | Los odia | Le dan igual las consecuencias | «Ничего не имею против»: no tengo nada en contra.
LEER Reseña | Фильм начинается медленно, и, признаюсь, через двадцать минут мне захотелось уйти из кино. Хорошо, что я этого не сделал. Вторая половина вознаграждает терпение зрителя, а финал, хоть и грустный, не банален. Жаль только, что музыка заглушает диалоги.
? ¿Qué hizo el crítico a los veinte minutos? | Se quedó | Se fue | Se durmió | Quiso irse, pero no lo hizo.
? ¿Qué critica? | La música | El final | A los actores | La música tapa los diálogos.
? ¿Cómo es el final? | Triste, pero original | Alegre | Previsible | «Грустный», pero no «банален».
OIR Я понимаю ваши аргументы, но не могу согласиться на этот срок. Может, найдём компромисс?
? ¿Qué propone? | Llegar a un acuerdo intermedio | Cancelar el contrato | Aceptar el plazo | Rechaza el plazo, pero busca un punto medio.
OIR Если бы ты позвонил раньше, нам не пришлось бы сейчас всё менять.
? ¿Qué se sabe? | No llamó a tiempo | Llamó a tiempo | Nada ha cambiado | Es un reproche: no llamó antes.
OIR Вроде бы всё в порядке, но у меня такое чувство, что она от меня что-то скрывает.
? ¿Qué sospecha? | Que ella le oculta algo | Que está enferma | Que se va a mudar | «Скрывает»: oculta.
OIR Вопреки тому, что писали газеты, количество аварий не выросло, а снизилось.
? ¿Qué pasó con los accidentes? | Bajaron | Subieron | Siguen igual | «Снизилось»: bajó.
OIR Не скажу, что было плохо, но я ожидал большего.
? ¿Qué le pareció? | Algo decepcionante | Excelente | Horrible | Esperaba más.
HABLAR Нужно ли запретить рекламу для детей? | ¿Debería prohibirse la publicidad infantil? | Я считаю, что её следует ограничить, так как дети не отличают рекламу от реальности. С другой стороны, полный запрет было бы трудно ввести.
HABLAR Какие плюсы и минусы у жизни за границей? | ¿Qué ventajas e inconvenientes tiene vivir en el extranjero? | Главный плюс в том, что узнаёшь другую культуру. Минус — тоска по семье.
HABLAR Коллега выдаёт твои идеи за свои. Что ты ему скажешь? | Un compañero se apropia de tus ideas. ¿Qué le dices? | Я заметила, что ты представил мою идею как свою. Я бы хотела, чтобы в следующий раз ты упомянул меня.
HABLAR Как изменилось общение благодаря интернету? | ¿Cómo ha cambiado internet la comunicación? | Благодаря интернету мы постоянно на связи, однако разговоры стали короче и менее личными.
HABLAR Расскажи о трудном решении, которое ты принял. | Habla de una decisión difícil que tomaste. | Самым трудным решением была смена профессии. Если бы я не решилась, я бы жалела до сих пор.
ESCRIBIR Carta formal al ayuntamiento: pide más carriles bici y da argumentos. | Carta formal. | Уважаемые господа! Обращаюсь к вам с просьбой построить новые велодорожки. Благодаря им стало бы меньше машин, а ездить было бы безопаснее. С уважением, Ана Гарсия
ESCRIBIR Resume las dos caras de este debate: ¿exámenes sí o no en primaria? | Texto argumentativo. | Сторонники экзаменов подчёркивают, что они мотивируют учиться. Противники обращают внимание на стресс. По-моему, лучше всего был бы компромисс.
`);
export const examOf = (level: Level) => EXAMS.find((e) => e.level === level)!;
