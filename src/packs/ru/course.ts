import { lessonsOf, parseUnits, phrasesOf, weave, withPron } from '../../data/dsl.ts';
import { read } from './read.ts';
import { VOCAB_UNITS } from './vocab.ts';

export type { Lesson, Phrase, Unit } from '../../data/lesson.ts';

/** Las claves dependen del orden: añade unidades y lecciones siempre al final. */
const MAIN = withPron(parseUnits(`
== u1|A0|Primeras palabras
# Saludar|Saludar, despedirte y dar las gracias
Привет! | ¡Hola! (a un amigo) |  | Solo con confianza. Con desconocidos, la siguiente.
Здравствуйте! | Buenos días (formal) |  | A cualquier hora. La primera «в» no suena.
Добрый вечер! | Buenas noches, al llegar |  | Para saludar desde las seis o así.
Как дела? | ¿Qué tal? |  | Literalmente: «¿cómo los asuntos?». No hay verbo.
Спасибо! | Gracias |  | La o sin acento suena «a».
До свидания! | Adiós (formal) |  | Literalmente: «hasta el encuentro».
> Entras en una tienda pequeña por la mañana.
< Здравствуйте! | ¡Buenos días!
- Здравствуйте! | ¡Buenos días!
< Вот, пожалуйста. | Aquí tiene.
- Спасибо! До свидания! | ¡Gracias! Adiós.
# Presentarte|Decir tu nombre y de dónde eres
Как тебя зовут? | ¿Cómo te llamas? |  | Literalmente: «¿cómo te llaman?».
Меня зовут Ана | Me llamo Ana |  | Cambia solo el nombre.
Я из Испании | Soy de España |  | En presente no hay verbo «ser»: «yo de España».
Очень приятно | Encantado, mucho gusto |  | Literalmente: «muy agradable».
А ты? | ¿Y tú? |  | Formal: «А вы?».
Я немного говорю по-русски | Hablo un poco de ruso |  | «По-русски»: en ruso.
> Conoces a alguien en una fiesta.
< Привет! Как тебя зовут? | ¡Hola! ¿Cómo te llamas?
- Меня зовут Ана. А ты? | Me llamo Ana. ¿Y tú?
< Иван. Откуда ты? | Yo, Iván. ¿De dónde eres?
- Я из Испании. Очень приятно. | Soy de España. Mucho gusto.
# Entenderse|Salir del paso cuando no entiendes
Да, пожалуйста | Sí, por favor |  | «Пожалуйста» es por favor y también de nada.
Нет, спасибо | No, gracias
Извините | Perdone, disculpe |  | Para pedir perdón y para llamar la atención.
Я не понимаю | No entiendo |  | La negación siempre va delante del verbo.
Говорите медленнее, пожалуйста | Más despacio, por favor
Вы говорите по-английски? | ¿Habla usted inglés? |  | Una pregunta es la misma frase con otra entonación.
> Te paran en la calle y hablan muy deprisa.
< Извините, который час? | Perdone, ¿sabe qué hora es?
- Извините, я не понимаю. | Perdone, no entiendo.
< Вы говорите по-английски? | ¿Habla usted inglés?
- Да, немного. | Sí, un poco.

== u2|A0|Primeros recados
# En la cafetería|Pedir algo de beber y de comer
Кофе, пожалуйста | Un café, por favor |  | «Кофе» no cambia nunca.
Чай с лимоном | Un té con limón |  | Detrás de «с» (con), la palabra cambia.
У вас есть вода без газа? | ¿Tienen agua sin gas? |  | «У вас есть…?» es «¿tienen…?».
Это очень вкусно | Está muy rico
Счёт, пожалуйста | La cuenta, por favor |  | La «ё» siempre lleva el acento.
Можно оплатить картой? | ¿Puedo pagar con tarjeta? |  | «Можно?» sirve para pedir permiso de cualquier cosa.
> Te sientas en una cafetería.
< Что вы хотите? | ¿Qué desea?
- Кофе, пожалуйста. | Un café, por favor.
< Что-нибудь ещё? | ¿Algo más?
- Нет, спасибо. Можно оплатить картой? | No, gracias. ¿Puedo pagar con tarjeta?
# Números y precios|Contar hasta diez y preguntar cuánto cuesta
Один, два, три | Uno, dos, tres
Четыре, пять, шесть | Cuatro, cinco, seis
Семь, восемь, девять, десять | Siete, ocho, nueve, diez
Сколько это стоит? | ¿Cuánto cuesta esto?
Это стоит сто рублей | Cuesta cien rublos |  | «Сто» es cien.
Это слишком дорого | Es demasiado caro
> Preguntas en un puesto del mercado.
- Сколько это стоит? | ¿Cuánto cuesta esto?
< Сто рублей. | Cien rublos.
- Хорошо. Два, пожалуйста. | Bien. Dos, por favor.
< Вот, пожалуйста. | Aquí tiene.
# Encontrar lo básico|Preguntar dónde está algo y pedir ayuda
Где туалет? | ¿Dónde está el baño? |  | Sin verbo: «¿dónde baño?».
Это справа | Está a la derecha
Это слева | Está a la izquierda
Это близко | Está aquí cerca
Вы можете мне помочь? | ¿Me puede ayudar?
Мне нужен врач | Necesito un médico |  | Literalmente: «a mí necesario médico».
> Estás en una estación y no encuentras el baño.
- Извините, где туалет? | Perdone, ¿dónde está el baño?
< Это справа. | Está a la derecha.
- Это далеко? | ¿Está lejos?
< Нет, это близко. | No, está aquí cerca.

== u3|A1|Por la ciudad
# Preguntar el camino|Pedir indicaciones y entenderlas
Как пройти в центр? | ¿Cómo se va al centro? |  | A pie. En vehículo: «Как проехать…?».
Идите прямо | Siga todo recto
На светофоре поверните направо | Gire a la derecha en el semáforo
Это рядом с банком | Está al lado del banco |  | Tras «рядом с» el nombre cambia: банк → банком.
Это далеко отсюда? | ¿Está lejos de aquí?
Я заблудился | Me he perdido |  | Si eres mujer: «Я заблудилась».
> Buscas el museo.
- Извините, как пройти в музей? | Perdone, ¿cómo se va al museo?
< Идите прямо, а потом направо. | Siga todo recto y luego a la derecha.
- Это далеко отсюда? | ¿Está lejos de aquí?
< Нет, пять минут пешком. | No, cinco minutos a pie.
# Transporte|Comprar un billete y coger el tren
Билет до Москвы, пожалуйста | Un billete a Moscú, por favor |  | «До» + lugar: Москва → Москвы.
Во сколько отправляется поезд? | ¿A qué hora sale el tren?
С какой платформы? | ¿De qué vía?
Где остановка автобуса? | ¿Dónde está la parada de autobús?
Мне нужно сделать пересадку | Tengo que hacer transbordo
Поезд опаздывает | El tren lleva retraso
> Estás en la taquilla de la estación.
- Билет до Москвы, пожалуйста. | Un billete a Moscú, por favor.
< На сегодня? | ¿Para hoy?
- Да. Во сколько отправляется поезд? | Sí. ¿A qué hora sale el tren?
< В три часа, со второй платформы. | A las tres, de la vía dos.
# De compras|Comprar ropa y comida
Я просто смотрю, спасибо | Solo estoy mirando, gracias
Я ищу чёрную куртку | Busco una chaqueta negra |  | «Чёрная куртка» pasa a «чёрную куртку» porque es lo que buscas.
Можно примерить? | ¿Me la puedo probar?
Есть размер побольше? | ¿Tiene una talla más grande?
Я возьму это | Me lo llevo
Полкило помидоров, пожалуйста | Medio kilo de tomates, por favor |  | Tras una cantidad, los nombres van en genitivo.
> Entras en una tienda de ropa.
< Вам помочь? | ¿Le puedo ayudar?
- Да, я ищу чёрную куртку. | Sí, busco una chaqueta negra.
< Вот, пожалуйста. Примерочная слева. | Aquí tiene. El probador está a la izquierda.
- Спасибо. Я возьму её. | Gracias. Me la llevo.

== u4|A1|Mi vida
# La familia|Hablar de tu familia
Я женат | Estoy casado, tengo mujer |  | Una mujer dice «Я замужем».
У меня двое детей | Tengo dos hijos |  | «Tengo» se dice «en mí»: «у меня».
Моя сестра живёт в Мадриде | Mi hermana vive en Madrid |  | «Мадрид» pasa a «Мадриде» tras «в».
Сколько тебе лет? | ¿Cuántos años tienes? |  | Literalmente: «¿cuántos a ti años?».
Мне тридцать лет | Tengo treinta años |  | «A mí treinta años». Con 2, 3 y 4 se dice «года».
Мои родители уже на пенсии | Mis padres ya están jubilados
> Un compañero te pregunta por tu familia.
< У тебя есть братья или сёстры? | ¿Tienes hermanos?
- Да, моя сестра живёт в Мадриде. | Sí, mi hermana vive en Madrid.
< А дети у тебя есть? | ¿Y tienes hijos?
- Да, у меня двое детей. | Sí, tengo dos hijos.
# Trabajo y rutina|Contar a qué te dedicas y cómo es tu día
Кем ты работаешь? | ¿A qué te dedicas?
Я работаю в большой компании | Trabajo en una empresa grande
Я учитель | Soy profesor |  | En presente no hace falta verbo ni artículo.
Я встаю в семь часов | Me levanto a las siete
Я начинаю работать в девять | Empiezo a trabajar a las nueve
Вечером я читаю или смотрю телевизор | Por la noche leo o veo la tele
> Hablas con un vecino en el ascensor.
< Кем ты работаешь? | ¿A qué te dedicas?
- Я работаю в большой компании. А ты? | Trabajo en una empresa grande. ¿Y tú?
< Я врач. Начинаю в семь. | Soy médico. Empiezo a las siete.
- Так рано! Я начинаю в девять. | ¡Qué pronto! Yo empiezo a las nueve.
# Quedar|Proponer un plan, aceptar y decir la hora
У тебя есть время в субботу? | ¿Tienes tiempo el sábado?
Пойдём в кино? | ¿Vamos al cine?
С удовольствием | Con mucho gusto
К сожалению, я не могу | Por desgracia, no puedo
Во сколько встретимся? | ¿A qué hora quedamos?
Встретимся в шесть у входа | Quedamos a las seis en la entrada
> Un amigo te propone un plan.
< У тебя есть время в субботу? | ¿Tienes tiempo el sábado?
- Да. Пойдём в кино? | Sí. ¿Vamos al cine?
< С удовольствием. Во сколько встретимся? | Con mucho gusto. ¿A qué hora quedamos?
- В шесть у входа. | A las seis en la entrada.

== u5|A2|Resolver cosas
# En el médico|Explicar qué te pasa
У меня болит голова | Me duele la cabeza |  | Literalmente: «en mí duele cabeza».
У меня температура и кашель | Tengo fiebre y tos
Давно у вас болит? | ¿Desde cuándo le duele?
Уже три дня | Desde hace tres días
У меня аллергия на пенициллин | Soy alérgico a la penicilina
Принимайте по одной таблетке в день | Tome una pastilla al día
> Estás en la consulta.
< На что жалуетесь? | ¿Qué le ocurre?
- У меня болит горло и есть температура. | Me duele la garganta y tengo fiebre.
< Давно? | ¿Desde cuándo?
- Уже три дня. | Desde hace tres días.
# En el hotel|Alojarte y pedir que arreglen algo
У меня бронь на имя Гарсия | Tengo una reserva a nombre de García
Завтрак включён в стоимость? | ¿Está incluido el desayuno?
До которого часа нужно освободить номер? | ¿Hasta qué hora hay que dejar la habitación?
Отопление не работает | La calefacción no funciona
Нет горячей воды | No hay agua caliente |  | «No hay» es «нет» + genitivo.
Можно оставить здесь багаж? | ¿Puedo dejar aquí el equipaje?
> Llegas a la recepción.
- Добрый вечер. У меня бронь на имя Гарсия. | Buenas noches. Tengo una reserva a nombre de García.
< Ваш паспорт, пожалуйста. | Su pasaporte, por favor.
- Вот. Завтрак включён в стоимость? | Aquí tiene. ¿Está incluido el desayuno?
< Да, с семи до десяти. | Sí, de siete a diez.
# Teléfono y papeleo|Llamar, pedir cita y rellenar papeles
Можно поговорить с директором? | ¿Puedo hablar con el director?
Я звоню по объявлению | Le llamo por el anuncio
Я хотел бы записаться на приём | Quería pedir cita |  | Una mujer dice «Я хотела бы».
Какие документы нужны? | ¿Qué documentos hacen falta?
Нужно заполнить эту анкету | Tiene que rellenar este formulario
Распишитесь здесь, пожалуйста | Firme aquí, por favor
> Llamas a una oficina pública.
- Здравствуйте. Я хотел бы записаться на приём. | Buenos días. Quería pedir cita.
< Вторник в десять вам подходит? | ¿El martes a las diez le va bien?
- Да. Какие документы нужны? | Sí. ¿Qué documentos hacen falta?
< Паспорт и фотография. | El pasaporte y una foto.

== u6|A2|Contar y planear
# Lo que hice ayer|Contar el fin de semana en pasado
Что ты делал вчера? | ¿Qué hiciste ayer? |  | A una mujer: «Что ты делала?».
Я весь день был дома | Estuve en casa todo el día |  | Mujer: «была».
Я прочитал книгу до конца | Leí el libro hasta el final |  | Acción terminada: «прочитать», no «читать».
Мы ходили к друзьям | Fuimos a ver a unos amigos
Я никогда не был в Польше | Nunca he estado en Polonia |  | Doble negación, como «no… nunca».
Мы отлично провели время | Nos lo pasamos muy bien
> El lunes, en el trabajo.
< Что ты делал в выходные? | ¿Qué hiciste el fin de semana?
- В субботу был дома. Прочитал книгу. | El sábado estuve en casa. Leí un libro.
< А в воскресенье? | ¿Y el domingo?
- Мы ходили к друзьям. | Fuimos a ver a unos amigos.
# Planes|Hablar del futuro
Что ты будешь делать завтра? | ¿Qué vas a hacer mañana?
Завтра я буду работать весь день | Mañana voy a trabajar todo el día |  | Futuro que dura: «буду» + infinitivo.
Я позвоню тебе вечером | Te llamo esta noche, seguro |  | Futuro de una vez: un solo verbo perfectivo.
Летом мы едем на море | En verano vamos al mar
Если будет хорошая погода, мы пойдём в лес | Si hace buen tiempo, iremos al bosque |  | Tras «если» va el futuro: «si hará bueno».
Я ещё не знаю | Todavía no lo sé
> Hablas de las vacaciones.
< Что вы будете делать летом? | ¿Qué vais a hacer en verano?
- Мы едем на море. А вы? | Vamos al mar. ¿Y vosotros?
< Я ещё не знаю. Может быть, в горы. | Todavía no lo sé. Quizá a la montaña.
- Позвони мне, поговорим. | Llámame y lo hablamos.
# Gustos y comparaciones|Decir qué prefieres y comparar
Я люблю готовить | Me gusta cocinar |  | «Люблю» es «me gusta» con la persona como sujeto.
Мне нравится этот город | Me gusta esta ciudad |  | Funciona como en español: la ciudad es el sujeto.
Я больше люблю чай, чем кофе | Prefiero el té al café
Эта квартира больше, чем та | Este piso es más grande que aquel
Это лучший ресторан в городе | Es el mejor restaurante de la ciudad
Мне всё равно | A mí me da igual
> Elegís dónde cenar.
< Ты любишь итальянскую кухню? | ¿Te gusta la cocina italiana?
- Да, но грузинскую я люблю больше. | Sí, pero prefiero la georgiana.
< Тогда пойдём в центр. | Entonces vamos al centro.
- Хорошо. Это лучший ресторан в городе. | Vale. Es el mejor restaurante de la ciudad.

== u7|B1|Decir lo que piensas
# Dar tu opinión|Opinar y mostrar acuerdo o desacuerdo
По-моему, это хорошая идея | En mi opinión, es una buena idea
Я думаю, что ты прав | Creo que tienes razón |  | A una mujer: «ты права». Delante de «что» siempre hay coma.
Я с тобой не согласен | No estoy de acuerdo contigo |  | Una mujer dice «не согласна».
Это зависит от ситуации | Depende de la situación
С одной стороны, дёшево, с другой — далеко | Por un lado es barato, por otro está lejos
Мне кажется, что будет дождь | Me parece que va a llover
> Decidís si alquilar una casa en el campo.
< Что ты думаешь об этом доме? | ¿Qué piensas de esta casa?
- С одной стороны, он дешёвый, с другой — далеко. | Por un lado es barata, por otro está lejos.
< Я думаю, что стоит. | Creo que merece la pena.
- Может быть, ты прав. | Quizá tengas razón.
# Consejos e hipótesis|Aconsejar y decir qué harías
Тебе надо бы отдохнуть | Deberías descansar
На твоём месте я бы поговорил с ним | En tu lugar, hablaría con él |  | Mujer: «поговорила».
Если бы у меня было время, я бы больше путешествовал | Si tuviera tiempo, viajaría más |  | «Если бы» + pasado en las dos partes. Mujer: «путешествовала».
Что бы ты сделал? | ¿Qué harías tú?
Я хочу, чтобы ты пришёл завтра | Quiero que vengas mañana |  | «Чтобы» + pasado hace de subjuntivo.
Лучше поздно, чем никогда | Más vale tarde que nunca
> Una amiga tiene problemas en el trabajo.
< Я устала, а начальник меня не слушает. | Estoy cansada y mi jefe no me escucha.
- На твоём месте я бы поговорил с ним. | En tu lugar, hablaría con él.
< А если ничего не изменится? | ¿Y si no cambia nada?
- Тогда тебе надо искать другую работу. | Entonces deberías buscar otro trabajo.
# Emociones|Decir cómo te sientes y reaccionar
Я очень рад за тебя | Me alegro mucho por ti |  | Mujer: «рада».
Я беспокоюсь о маме | Estoy preocupado por mi madre
Жаль, что ты не пришёл! | ¡Qué pena que no vinieras!
Мне стыдно | Me da vergüenza
Мне надоело ждать | Estoy harto de esperar
Не волнуйся, всё будет хорошо | No te preocupes, todo saldrá bien
> Tu amigo no aprobó un examen.
< Я не сдал экзамен. Мне стыдно. | No he aprobado el examen. Me da vergüenza.
- Не волнуйся, всё будет хорошо. | No te preocupes, todo saldrá bien.
< Спасибо. А как ты? | Gracias. ¿Y tú qué tal?
- Я нашёл работу. | He encontrado trabajo.

== u8|B1|Vida adulta
# Buscar piso|Visitar un piso y preguntar condiciones
Квартира ещё свободна? | ¿Sigue libre el piso?
Какой залог? | ¿Cuánto es la fianza?
Коммунальные услуги оплачиваются отдельно | Los gastos van aparte
Когда можно въехать? | ¿Cuándo puedo mudarme?
Я хотел бы подписать договор на год | Me gustaría firmar un contrato de un año
Можно с животными? | ¿Se permiten animales?
> Llamas a la dueña de un piso.
- Здравствуйте. Квартира ещё свободна? | Buenos días. ¿Sigue libre el piso?
< Да. Можете посмотреть её завтра. | Sí. Puede verlo mañana.
- Какой залог? | ¿Cuánto es la fianza?
< Месячная плата. | Un mes de alquiler.
# Entrevista de trabajo|Presentar tu experiencia
Я пять лет работал бухгалтером | Trabajé cinco años de contable
Я изучал экономику | Estudié económicas
Я ищу более ответственную работу | Busco un trabajo con más responsabilidad
Я быстро учусь и хорошо работаю в команде | Aprendo rápido y trabajo bien en equipo
Какой график работы? | ¿Cómo es el horario?
Я могу начать со следующего месяца | Puedo empezar el mes que viene
> Estás en una entrevista.
< Расскажите о вашем опыте. | Hábleme de su experiencia.
- Я пять лет работал бухгалтером. | Trabajé cinco años de contable.
< Почему вы хотите сменить работу? | ¿Por qué quiere cambiar?
- Я ищу более ответственную работу. | Busco un trabajo con más responsabilidad.
# Reclamar|Quejarte con educación y pedir una solución
Я хочу подать жалобу | Quiero presentar una reclamación
Телефон перестал работать через два дня | El teléfono dejó de funcionar a los dos días
Вот чек | Aquí tiene el recibo
Я хотел бы вернуть деньги | Me gustaría que me devolvieran el dinero
Я жду уже две недели | Llevo esperando dos semanas |  | «Llevo esperando» es simple presente: «жду уже».
Когда это решится? | ¿Cuándo estará resuelto?
> Vuelves a la tienda con un teléfono roto.
- Телефон перестал работать через два дня. | El teléfono dejó de funcionar a los dos días.
< У вас есть чек? | ¿Tiene el recibo?
- Да. Я хотел бы вернуть деньги. | Sí. Me gustaría que me devolvieran el dinero.
< Сначала мы должны его проверить. | Primero tenemos que revisarlo.

== u9|B2|Argumentar y matizar
# Debatir|Conceder, rebatir y concretar
Я понимаю твою точку зрения, но смотрю на это иначе | Entiendo tu punto de vista, pero lo veo de otra manera
В этом что-то есть | En eso hay algo de verdad
Это не совсем так | No es del todo así
Данные говорят об обратном | Los datos dicen lo contrario
Хотя это дорого, оно того стоит | Aunque sea caro, merece la pena
Другими словами, у нас нет выбора | Dicho de otro modo, no hay elección
> Discutís si cerrar el centro a los coches.
< Закрытие центра для машин разорит магазины. | Cerrar el centro al tráfico arruinará las tiendas.
- Это не совсем так. Данные говорят об обратном. | No es del todo así. Los datos dicen lo contrario.
< Может быть, но люди будут жаловаться. | Puede ser, pero la gente se quejará.
- В этом что-то есть. | En eso hay algo de verdad.
# Sonar natural|Las palabritas que usan los nativos
Я же тебе говорил! | ¡Pero si te lo dije! |  | «Же» recuerda algo que el otro ya sabe.
Ну ладно, хорошо | Bueno, vale, de acuerdo |  | «Ну» es «pues, bueno».
Правда? Не может быть! | ¿De verdad? No me digas
Как раз сейчас я не могу | Justo ahora no puedo
Кстати, ты видел Ану? | Por cierto, ¿has visto a Ana?
Это займёт у меня максимум час | Como mucho, tardaré una hora
> Tu compañero ha olvidado una reunión.
< Какая встреча? Я ничего не знал. | ¿Qué reunión? No sabía nada.
- Я же тебе говорил! | ¡Pero si te lo dije!
< Правда? Как раз сейчас я не могу. | ¿De verdad? Justo ahora no puedo.
- Ну ладно. Начнём без тебя. | Bueno, vale. Empezamos sin ti.
# Actualidad|Comentar noticias, causas y consecuencias
Согласно докладу, цены выросли | Según el informe, los precios han subido
Это связано с нехваткой персонала | Esto se debe a la falta de personal
В результате завод закрыли | Como consecuencia, cerraron la fábrica |  | Plural sin sujeto: «cerraron».
Ожидается, что ситуация улучшится | Se espera que la situación mejore
Всё больше людей живут одни | Cada vez más gente vive sola
Нельзя отрицать, что это серьёзная проблема | No se puede negar que es un problema grave
> Comentáis una noticia.
< Ты читал, что цены опять выросли? | ¿Has leído que los precios han vuelto a subir?
- Да. Это связано с нехваткой персонала. | Sí. Se debe a la falta de personal.
< Думаешь, станет лучше? | ¿Crees que mejorará?
- Ожидается, что ситуация улучшится. | Se espera que la situación mejore.

== u10|B2|Vida profesional
# Negociar|Pedir condiciones y llegar a un acuerdo
Мы готовы пойти на уступки | Estamos dispuestos a hacer concesiones
При условии, что срок будет больше | A condición de que el plazo sea más largo
Это предложение нас не устраивает | Esa oferta no nos conviene
Как вы смотрите на скидку? | ¿Qué les parecería un descuento?
Давайте придём к соглашению | Lleguemos a un acuerdo
Мы примем это во внимание | Lo tendremos en cuenta
> Negocias un pedido.
< Цена — десять тысяч. | El precio es de diez mil.
- Это предложение нас не устраивает. | Esa oferta no nos conviene.
< А со скидкой десять процентов? | ¿Y con un descuento del diez por ciento?
- Да, при условии, что срок будет больше. | Sí, a condición de que el plazo sea más largo.
# Presentar|Exponer un tema con orden
Я хотел бы начать с примера | Me gustaría empezar por un ejemplo
Перейдём к следующему пункту | Pasemos al siguiente punto
Как видно на графике, продажи растут | Como se ve en el gráfico, las ventas crecen
Хочу подчеркнуть одну вещь | Me gustaría subrayar una cosa
Подводя итог, скажу: проект удался | En resumen, el proyecto fue un éxito
Есть ли вопросы? | ¿Hay alguna pregunta?
> Presentas resultados a tu equipo.
- Как видно на графике, продажи растут. | Como se ve en el gráfico, las ventas crecen.
< С чем это связано? | ¿A qué se debe?
- В основном с новым сайтом. | Sobre todo a la nueva página web.
< Понятно. Перейдём к следующему пункту. | Entendido. Pasemos al siguiente punto.
# Resolver conflictos|Aclarar malentendidos y pedir disculpas
Я не это имел в виду | No lo decía en ese sentido |  | Una mujer dice «имела».
Это было недоразумение | Ha sido un malentendido
Прошу прощения за опоздание | Pido disculpas por el retraso
Я понимаю, что ты расстроен | Entiendo que estés molesto
Как мы можем это исправить? | ¿Cómo podemos arreglarlo?
Давай помиримся | Hagamos las paces
> Un compañero se ha ofendido.
< Ты обидел меня при всех. | Me ofendiste delante de todos.
- Прости, я не это имел в виду. | Lo siento, no lo decía en ese sentido.
< Ну, это прозвучало очень плохо. | Pues sonó muy mal.
- Я понимаю, что ты расстроен. Как мы можем это исправить? | Entiendo que estés molesto. ¿Cómo podemos arreglarlo?
`), read);

export const COURSE = weave(MAIN, VOCAB_UNITS);
export const LESSONS = lessonsOf(COURSE);
export const PHRASES = phrasesOf(LESSONS);
