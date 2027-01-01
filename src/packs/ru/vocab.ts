import { parseUnits, withPron } from '../../data/dsl.ts';
import { read } from './read.ts';

/** Vocabulario por temas. */
export const VOCAB_UNITS = withPron(parseUnits(`
== u11|A0|Lo que te rodea
# Gente y familia|12 palabras para hablar de personas
мама | la madre, mamá
папа | el padre, papá
брат | el hermano
сестра | la hermana
сын | el hijo
дочь | la hija
друг | el amigo
женщина | la mujer
мужчина | el hombre
ребёнок | el niño, la niña |  | Plural: «дети».
бабушка | la abuela
дедушка | el abuelo
> Enseñas una foto.
< Кто это? | ¿Quién es?
- Это моя сестра. | Es mi hermana.
< А эта женщина? | ¿Y esta mujer?
- Это моя мама. | Es mi madre.
# Comer y beber|12 palabras de la mesa
хлеб | el pan
вода | el agua
молоко | la leche
кофе | el café
чай | el té
сыр | el queso
мясо | la carne
рыба | el pescado
суп | la sopa
яйцо | el huevo
сахар | el azúcar
масло | la mantequilla
> Desayunas en casa de un amigo.
< Кофе или чай? | ¿Café o té?
- Чай, пожалуйста. | Té, por favor.
< Вот хлеб, сыр и масло. | Aquí hay pan, queso y mantequilla.
- Спасибо! Очень вкусно. | ¡Gracias! Muy rico.
# Cosas de cada día|12 cosas que usas a diario
телефон | el teléfono
ключ | la llave
деньги | el dinero |  | En ruso es plural.
сумка | el bolso, la bolsa
книга | el libro
билет | el billete
часы | el reloj |  | En ruso es plural.
стол | la mesa
стул | la silla
дверь | la puerta
окно | la ventana
машина | el coche
> Sales de casa con prisa.
< У тебя есть ключ? | ¿Tienes la llave?
- Да. А где телефон? | Sí. ¿Dónde está el teléfono?
< На столе. | En la mesa.
- Спасибо! | ¡Gracias!

== u12|A1|Mercado y casa
# Fruta y verdura|12 palabras del mercado
яблоко | la manzana
банан | el plátano
апельсин | la naranja
лимон | el limón
клубника | la fresa |  | No tiene plural: es un nombre colectivo.
виноград | la uva |  | No tiene plural.
картошка | la patata |  | Nombre colectivo: «картошка» son «las patatas».
помидор | el tomate
огурец | el pepino
лук | la cebolla |  | No tiene plural.
морковь | la zanahoria
капуста | la col
> Compras en el mercado.
< Что вам? | ¿Qué le pongo?
- Килограмм яблок, пожалуйста. | Un kilo de manzanas, por favor.
< Что-нибудь ещё? | ¿Algo más?
- Да, три огурца. | Sí, tres pepinos.
# La casa|12 palabras de tu piso
дом | la casa
квартира | el piso
комната | la habitación
кухня | la cocina
ванная | el baño |  | Es un adjetivo usado como nombre.
кровать | la cama
шкаф | el armario
холодильник | la nevera
лампа | la lámpara
зеркало | el espejo
лестница | la escalera
пол | el suelo
> Enseñas tu piso nuevo.
< Сколько комнат? | ¿Cuántas habitaciones hay?
- Две комнаты и кухня. | Dos habitaciones y una cocina.
< Где ванная? | ¿Dónde está el baño?
- Здесь, справа. | Aquí, a la derecha.
# Ropa|12 prendas
рубашка | la camisa
брюки | los pantalones
платье | el vestido
юбка | la falda
пальто | el abrigo |  | No cambia nunca.
куртка | la chaqueta
туфли | los zapatos
носки | los calcetines
шапка | el gorro
шарф | la bufanda
перчатки | los guantes
свитер | el jersey
> Fuera hace mucho frío.
< Холодно. У тебя есть перчатки? | Hace frío. ¿Tienes guantes?
- Да, но у меня нет шапки. | Sí, pero no tengo gorro.
< Возьми мою. | Toma el mío.
- Спасибо! | ¡Gracias!

== u13|A2|Cuerpo, calle y adjetivos
# El cuerpo y la salud|12 palabras para el médico
голова | la cabeza
рука | la mano, el brazo |  | La misma palabra para mano y brazo.
нога | el pie, la pierna |  | La misma palabra para pie y pierna.
глаз | el ojo |  | Plural: «глаза».
ухо | la oreja, el oído |  | Plural irregular: «уши».
зуб | el diente, la muela
горло | la garganta
спина | la espalda
живот | la barriga, el estómago
сердце | el corazón |  | La «д» no suena.
лекарство | la medicina
аптека | la farmacia
> Estás en la farmacia.
< Чем могу помочь? | ¿En qué puedo ayudarle?
- У меня болит зуб. | Me duele una muela.
< Это лекарство очень хорошее. | Esta medicina es muy buena.
- Спасибо. Сколько оно стоит? | Gracias. ¿Cuánto cuesta?
# La ciudad|12 sitios
улица | la calle
магазин | la tienda
вокзал | la estación de tren
аэропорт | el aeropuerto
больница | el hospital
школа | la escuela
церковь | la iglesia
мост | el puente
площадь | la plaza
парк | el parque
библиотека | la biblioteca
почта | el correo, la oficina de correos
> Un turista te pregunta.
< Здесь есть парк? | ¿Hay un parque por aquí?
- Да, за церковью. | Sí, detrás de la iglesia.
< А вокзал? | ¿Y la estación de tren?
- Около моста. | Cerca del puente.
# Cómo son las cosas|12 adjetivos muy usados
большой | grande |  | Cambia: большой (m.), большая (f.), большое (n.).
маленький | pequeño
новый | nuevo
старый | viejo
хороший | bueno
плохой | malo
дорогой | caro |  | También es «querido».
дешёвый | barato
красивый | bonito
трудный | difícil
лёгкий | fácil |  | La «г» suena «j».
холодный | frío
> Comparáis dos teléfonos.
< Этот телефон хороший, но дорогой. | Este teléfono es bueno, pero caro.
- А тот? | ¿Y aquel?
< Он дешёвый, но старый. | Es barato, pero viejo.
- Я возьму новый. | Me llevo el nuevo.

== u14|B1|Trabajo, naturaleza y emociones
# En el trabajo|12 palabras de oficina
работа | el trabajo
начальник | el jefe
коллега | el compañero de trabajo
компания | la empresa
зарплата | el sueldo
совещание | la reunión
договор | el contrato
отпуск | las vacaciones
опыт | la experiencia
увольнение | el despido
повышение | el ascenso
клиент | el cliente
> Hablas con una compañera.
< Когда совещание? | ¿Cuándo es la reunión?
- В десять, с начальником. | A las diez, con el jefe.
< А когда у тебя отпуск? | ¿Y cuándo tienes vacaciones?
- В августе. | En agosto.
# Naturaleza y tiempo|12 palabras de fuera de casa
солнце | el sol |  | La «л» no suena.
дождь | la lluvia
снег | la nieve
ветер | el viento
лес | el bosque
озеро | el lago
река | el río
гора | la montaña
дерево | el árbol
цветок | la flor
животное | el animal
небо | el cielo
> Preparáis una excursión.
< В горах будет снег? | ¿Habrá nieve en la montaña?
- Нет, будет солнце. | No, habrá sol.
< Пойдём на озеро или на реку? | ¿Vamos al lago o al río?
- На озеро. Там красивый лес. | Al lago. Allí hay un bosque precioso.
# Sentimientos|12 palabras para decir cómo estás
радость | la alegría
грусть | la tristeza
страх | el miedo
злость | la rabia
любовь | el amor
надежда | la esperanza
сюрприз | la sorpresa
гордость | el orgullo
зависть | la envidia
доверие | la confianza
усталость | el cansancio
счастье | la felicidad
> Hablas de una película.
< О чём фильм? | ¿De qué trata la película?
- О любви и надежде. | Del amor y de la esperanza.
< Он грустный? | ¿Y es triste?
- Немного, но хорошо заканчивается. | Un poco, pero acaba bien.

== u15|B2|Mundo de hoy
# Sociedad y política|12 palabras de las noticias
правительство | el gobierno
выборы | las elecciones
закон | la ley
право на что-то | el derecho a algo
гражданин | el ciudadano
общество | la sociedad
свобода | la libertad
равенство | la igualdad
война | la guerra
мир | la paz |  | «Мир» es «paz» y también «mundo».
власть | el poder
граница | la frontera
> Comentáis las noticias.
< Когда выборы? | ¿Cuándo son las elecciones?
- В октябре. | En octubre.
< Думаешь, правительство сменится? | ¿Crees que cambiará el gobierno?
- Трудно сказать. | Es difícil decirlo.
# Economía|12 palabras de dinero
цена | el precio
налог | el impuesto
долг | la deuda
кредит | el crédito
расходы | los gastos
доходы | los ingresos
прибыль | el beneficio
убыток | la pérdida
конкуренция | la competencia
спрос | la demanda
предложение | la oferta
рост | el crecimiento
> Habláis de la empresa.
< Как дела у компании? | ¿Cómo va la empresa?
- Спрос растёт, но расходы тоже. | La demanda crece, pero los gastos también.
< Прибыль есть? | ¿Hay beneficios?
- Пока нет. | Todavía no.
# Medio ambiente y tecnología|12 palabras de futuro
окружающая среда | el medio ambiente
загрязнение | la contaminación
мусор | la basura
переработка отходов | el reciclaje
изменение климата | el cambio climático
развитие | el desarrollo
исследование | la investigación
открытие | el descubrimiento
устройство | el dispositivo
сеть | la red
безопасность | la seguridad
данные | los datos
> Habláis de una noticia científica.
< Есть новое открытие. | Hay un nuevo descubrimiento.
- В какой области? | ¿En qué campo?
< В охране окружающей среды. | En la protección del medio ambiente.
- Очень интересно. | Qué interesante.
`, true), read);

/** Lecciones cuyas palabras no son sustantivos. */
export const ADJECTIVE_LESSON = 'Cómo son las cosas';
