import { mergeWords, parseWords, themed } from '../../data/dsl.ts';
import type { ClassInfo, Word, WordClass } from '../../data/types.ts';
import { ADJECTIVE_LESSON, VOCAB_UNITS } from './vocab.ts';

export const CLASS_INFO: Record<WordClass, ClassInfo> = {
  sustantivo: {
    title: 'Sustantivos', nl: 'noun', what: 'Nombran personas, cosas, lugares o ideas: «casa», «amigo», «tiempo».',
    compare: ['No tienen género: the table, the car. Solo se distingue al sustituirlos: he, she, it.', 'El plural se hace con -s o -es. Irregulares: men, women, children, feet, teeth, people.', 'Muchos no se cuentan y no llevan «a» ni plural: advice, furniture, information.'],
    mistake: { wrong: 'two childs', right: 'two children', es: 'dos niños' },
  },
  adjetivo: {
    title: 'Adjetivos', nl: 'adjective', what: 'Dicen cómo es algo: «grande», «rojo», «cansado».',
    compare: ['Van delante del nombre: a red car.', 'Nunca cambian: a tall girl, tall girls.', 'Los en -ed dicen cómo te sientes y los en -ing, cómo es algo: I’m bored, it’s boring.'],
    mistake: { wrong: 'the cars reds', right: 'the red cars', es: 'los coches rojos' },
  },
  determinante: {
    title: 'Determinantes', nl: 'determiner', what: 'Van delante del sustantivo y lo concretan: «el», «una», «este», «mi», «muchos».',
    compare: ['«The» sirve para el, la, los y las.', 'Este es this y estos, these; ese y aquel, that; esos y aquellos, those.', 'My, your o his no cambian en plural: my friends.'],
    mistake: { wrong: 'this books', right: 'these books', es: 'estos libros' },
  },
  pronombre: {
    title: 'Pronombres', nl: 'pronoun', what: 'Sustituyen a un sustantivo: «yo», «lo», «alguien», «quién».',
    compare: ['El sujeto es obligatorio: it’s raining.', 'Tras un verbo o una preposición cambian: I, me; he, him; she, her; we, us; they, them.', '«You» vale para tú, usted, vosotros y ustedes.'],
    mistake: { wrong: 'I saw he', right: 'I saw him', es: 'Lo vi' },
  },
  verbo: {
    title: 'Verbos', nl: 'verb', what: 'Expresan acciones o estados: «ir», «comer», «ser».',
    compare: ['Apenas cambian: solo hay que añadir -s con he, she e it.', 'Para preguntar y negar ayuda «do»: do you know?, I don’t know.', 'Con una partícula cambian de significado: give, dar; give up, rendirse.'],
    mistake: { wrong: 'She don’t know', right: 'She doesn’t know', es: 'Ella no lo sabe' },
  },
  adverbio: {
    title: 'Adverbios', nl: 'adverb', what: 'Dicen cuándo, dónde, cómo o cuánto: «hoy», «aquí», «bien», «muy».',
    compare: ['Muchos se forman con -ly: slow, slowly.', '«Bien» es well; good es «bueno».', '«Muy» es very; «mucho», a lot. Nunca «very much people».'],
    mistake: { wrong: 'She sings good', right: 'She sings well', es: 'Canta bien' },
  },
  'preposición': {
    title: 'Preposiciones', nl: 'preposition', what: 'Unen palabras e indican lugar, tiempo o relación: «en», «con», «para».',
    compare: ['No hay «a» delante de personas: I see Peter.', 'En las preguntas suelen ir al final: who are you talking to?', 'Detrás, el verbo va en -ing: without looking.'],
    mistake: { wrong: 'With who are you?', right: 'Who are you with?', es: '¿Con quién estás?' },
  },
  'conjunción': {
    title: 'Conjunciones', nl: 'conjunction', what: 'Unen frases: «y», «pero», «porque», «aunque».',
    compare: ['«Y» es and y «o», or; no cambian ante vocal.', '«Si» es if; no lo confundas con yes.', '«Que» a menudo se omite: I think you’re right.'],
    mistake: { wrong: 'because of I was ill', right: 'because I was ill', es: 'porque estaba enfermo' },
  },
  'interjección': {
    title: 'Interjecciones', nl: 'interjection', what: 'Palabras sueltas que expresan una reacción: «¡ay!», «¡anda!», «¡uf!».',
    compare: ['«¡Ay!» de dolor es ouch!, no ay!', '«Eh…» para pensar es um… o er…', 'Los animales también cambian: el gallo dice cock-a-doodle-doo.'],
    mistake: { wrong: 'Ay! My foot!', right: 'Ouch! My foot!', es: '¡Ay! ¡Mi pie!' },
  },
};

const NOUNS = parseWords(`
A0|time|el tiempo, la hora|I don't have time|No tengo tiempo
A0|a day|el día|It's a nice day|Hace un buen día
A0|a week|la semana|See you next week|Hasta la semana que viene
A0|a year|el año|Happy New Year!|¡Feliz Año Nuevo!
A0|a city|la ciudad|London is a big city|Londres es una ciudad grande
A0|a country|el país|Spain is a warm country|España es un país cálido
A0|a name|el nombre|What a nice name!|¡Qué nombre tan bonito!
A0|work|el trabajo|I'm at work|Estoy en el trabajo
A1|a month|el mes|I start next month|Empiezo el mes que viene
A1|weather|el tiempo que hace|The weather is awful|Hace un tiempo horrible
A1|a job|el empleo|She has a new job|Tiene un empleo nuevo
A1|a neighbour|el vecino|My neighbour is very nice|Mi vecino es muy majo
A1|a question|la pregunta|I have a question|Tengo una pregunta
A1|a word|la palabra|I don't know that word|No conozco esa palabra
A1|a language|el idioma|She speaks three languages|Habla tres idiomas
A1|a price|el precio|The price is too high|El precio es demasiado alto
A1|a shirt|la camisa|a white shirt|una camisa blanca
A2|advice|los consejos|Can you give me some advice?|¿Me das un consejo?
A2|news|las noticias|I have good news|Tengo buenas noticias
A2|a dream|el sueño|I had a strange dream|Tuve un sueño raro
A2|an experience|la experiencia|It was a great experience|Fue una gran experiencia
A2|a chance|la oportunidad|Give me a chance|Dame una oportunidad
A2|health|la salud|Health comes first|La salud es lo primero
A2|a reason|el motivo|There's a reason for it|Hay un motivo
B1|behaviour|el comportamiento|His behaviour was strange|Su comportamiento fue raro
B1|a purpose|el propósito|I did it on purpose|Lo hice a propósito
B1|an opportunity|la ocasión|Don't miss this opportunity|No pierdas esta ocasión
B1|knowledge|el conocimiento|Knowledge is power|El conocimiento es poder
B1|a relationship|la relación|They have a good relationship|Tienen buena relación
B1|success|el éxito|The party was a success|La fiesta fue un éxito
B1|an attempt|el intento|It was my first attempt|Fue mi primer intento
B1|trust|la confianza|Trust takes time|La confianza lleva tiempo
B2|awareness|la concienciación|We need to raise awareness|Tenemos que concienciar
B2|a drawback|el inconveniente|The main drawback is the price|El principal inconveniente es el precio
B2|an outcome|el resultado|The outcome was unexpected|El resultado fue inesperado
B2|a concern|la preocupación|I understand your concern|Entiendo tu preocupación
B2|a trend|la tendencia|It's a global trend|Es una tendencia mundial
B2|evidence|las pruebas|There is no evidence|No hay pruebas
B2|a consequence|la consecuencia|Think about the consequences|Piensa en las consecuencias
`);

const ADJECTIVES = parseWords(`
A0|good|bueno|This soup is good|Esta sopa está buena
A0|bad|malo|It's a bad idea|Es una mala idea
A0|big|grande|a big dog|un perro grande
A0|small|pequeño|My room is small|Mi habitación es pequeña
A0|new|nuevo|I have a new phone|Tengo un teléfono nuevo
A0|old|viejo|an old house|una casa vieja
A0|hot|caliente|The tea is very hot|El té está muy caliente
A0|cold|frío|cold water|agua fría
A0|happy|feliz|We're very happy|Somos muy felices
A0|tired|cansado|Are you tired?|¿Estás cansado?
A0|red|rojo|a red apple|una manzana roja
A0|blue|azul|The sky is blue|El cielo es azul
A0|green|verde|green eyes|ojos verdes
A0|easy|fácil|English is easy!|¡El inglés es fácil!
A1|beautiful|precioso|What a beautiful day!|¡Qué día tan precioso!
A1|cheap|barato|It's a cheap hotel|Es un hotel barato
A1|expensive|caro|That's too expensive|Eso es demasiado caro
A1|fast|rápido|a fast car|un coche rápido
A1|slow|lento|The bus is slow|El autobús es lento
A1|busy|ocupado|I'm busy today|Hoy estoy ocupado
A1|hungry|hambriento|The baby is hungry|El bebé tiene hambre
A1|ill|enfermo|My son is ill|Mi hijo está enfermo
A1|young|joven|She's very young|Es muy joven
A1|tall|alto|He's a tall man|Es un hombre alto
A1|short|bajo, corto|a short film|una película corta
A1|dirty|sucio|My shoes are dirty|Tengo los zapatos sucios
A1|clean|limpio|a clean plate|un plato limpio
A1|funny|gracioso|He's so funny!|¡Es graciosísimo!
A1|difficult|difícil|a difficult question|una pregunta difícil
A1|free|libre, gratis|Is this seat free?|¿Está libre este sitio?
A2|bored|aburrido (cómo te sientes)|I'm bored|Estoy aburrido
A2|boring|aburrido (cómo es algo)|The film was boring|La película era aburrida
A2|worried|preocupado|You look worried|Pareces preocupado
A2|quiet|tranquilo, silencioso|a quiet street|una calle tranquila
A2|loud|ruidoso|The music is too loud|La música está demasiado alta
A2|empty|vacío|The fridge is empty|La nevera está vacía
A2|full|lleno|I'm full, thanks|Estoy lleno, gracias
A2|dangerous|peligroso|This road is dangerous|Esta carretera es peligrosa
A2|safe|seguro, sin peligro|Is it safe here?|¿Es seguro esto?
A2|heavy|pesado|a heavy bag|una bolsa pesada
A2|light|ligero|This laptop is light|Este portátil es ligero
A2|wet|mojado|My coat is wet|Tengo el abrigo mojado
A2|friendly|simpático|The people are friendly|La gente es simpática
A2|lazy|vago|Don't be lazy|No seas vago
A2|angry|enfadado|Are you angry with me?|¿Estás enfadado conmigo?
A2|broken|estropeado|The lift is broken|El ascensor está estropeado
B1|embarrassed|avergonzado|I was so embarrassed|Me dio mucha vergüenza
B1|disappointed|decepcionado|I'm disappointed with you|Estoy decepcionado contigo
B1|proud|orgulloso|a proud father|un padre orgulloso
B1|jealous|celoso, envidioso|He's jealous of his brother|Tiene celos de su hermano
B1|polite|educado|Be polite|Sé educado
B1|rude|maleducado|That was rude|Eso fue de mala educación
B1|useful|útil|a useful app|una aplicación útil
B1|available|disponible|Are you available on Monday?|¿Estás disponible el lunes?
B1|successful|exitoso|a successful company|una empresa de éxito
B1|weird|raro|That's weird|Qué raro
B1|exhausted|agotado|I'm exhausted|Estoy agotado
B1|brave|valiente|What a brave girl!|¡Qué niña tan valiente!
B2|reluctant|reacio|He was reluctant to talk|Era reacio a hablar
B2|thorough|minucioso|a thorough report|un informe minucioso
B2|overwhelmed|desbordado|I feel overwhelmed|Me siento desbordado
B2|straightforward|sencillo, directo|It's quite straightforward|Es bastante sencillo
B2|outdated|anticuado|an outdated system|un sistema anticuado
B2|unlikely|improbable|It's unlikely to rain|Es improbable que llueva
B2|worthwhile|que merece la pena|It was worthwhile|Mereció la pena
B2|eager|ansioso, con ganas|She's eager to learn|Tiene muchas ganas de aprender
`);

const DETERMINERS = parseWords(`
A0|the|el, la, los, las|the house, the houses|la casa, las casas
A0|a|un, una (ante consonante)|a car|un coche
A0|an|un, una (ante vocal)|an egg|un huevo
A0|my|mi, mis|my friends|mis amigos
A0|your|tu, vuestro|your phone|tu teléfono
A0|this|este, esta|this street|esta calle
A0|that|ese, aquella|that man|ese hombre
A1|his|su (de él)|his car|su coche, de él
A1|her|su (de ella)|her car|su coche, de ella
A1|its|su (de una cosa o animal)|The dog has lost its ball|El perro ha perdido su pelota
A1|our|nuestro|our house|nuestra casa
A1|their|su (de ellos)|their children|sus hijos, de ellos
A1|these|estos, estas|these shoes|estos zapatos
A1|those|esos, aquellas|those trees|esos árboles
A1|some|algo de, unos|some bread|algo de pan
A1|any|algún (en preguntas)|Do you have any questions?|¿Tienes alguna pregunta?
A1|many|muchos (contables)|many people|mucha gente
A1|much|mucho (incontable)|I don't have much time|No tengo mucho tiempo
A1|no|ningún|There's no milk|No hay leche
A1|every|cada, todos|every day|todos los días
A2|all|todos|all my friends|todos mis amigos
A2|both|ambos|both hands|las dos manos
A2|another|otro|another coffee, please|otro café, por favor
A2|other|otros|the other door|la otra puerta
A2|a few|unos pocos|a few days|unos días
A2|a little|un poco de|a little sugar|un poco de azúcar
A2|enough|bastante, suficiente|We have enough food|Tenemos comida suficiente
A2|which|cuál, qué (al elegir)|Which bus is it?|¿Qué autobús es?
B1|each|cada uno por separado|Each student has a book|Cada alumno tiene un libro
B1|several|varios|several times|varias veces
B1|most|la mayoría de|most people|la mayoría de la gente
B1|few|pocos|Few people know it|Poca gente lo sabe
B1|either|cualquiera de los dos|Either day is fine|Cualquiera de los dos días va bien
B1|neither|ninguno de los dos|Neither answer is right|Ninguna de las dos respuestas es correcta
B1|whose|de quién|Whose coat is this?|¿De quién es este abrigo?
B2|such|semejante, tan|such a good idea|una idea tan buena
B2|whatever|cualquiera que sea|whatever reason you have|sea cual sea tu motivo
B2|plenty of|de sobra|There's plenty of room|Hay sitio de sobra
B2|certain|cierto|a certain age|cierta edad
B2|further|adicional|further information|más información
`);

const PRONOUNS = parseWords(`
A0|I|yo|I live here|Vivo aquí
A0|you|tú, usted, vosotros|You speak well|Hablas bien
A0|he|él|He's my friend|Es mi amigo
A0|she|ella|She's a doctor|Es médica
A0|it|ello, eso|It's cold|Hace frío
A0|we|nosotros|We are friends|Somos amigos
A0|they|ellos, ellas|They live in Leeds|Viven en Leeds
A0|what|qué|What's this?|¿Qué es esto?
A0|who|quién|Who's that?|¿Quién es ese?
A1|me|me, mí|Call me|Llámame
A1|him|lo, le (a él)|I know him|Lo conozco
A1|her|la, le (a ella)|I saw her yesterday|La vi ayer
A1|us|nos|Come with us|Ven con nosotros
A1|them|los, las, les|I like them|Me gustan
A1|mine|el mío|This book is mine|Este libro es mío
A1|yours|el tuyo|Is this yours?|¿Es tuyo esto?
A1|something|algo|I want something to eat|Quiero algo de comer
A1|nothing|nada|There's nothing here|Aquí no hay nada
A1|someone|alguien|Someone is at the door|Hay alguien en la puerta
A1|everyone|todo el mundo|Everyone is here|Está todo el mundo
A2|anything|cualquier cosa, algo (en preguntas)|Do you need anything?|¿Necesitas algo?
A2|nobody|nadie|Nobody knows|Nadie lo sabe
A2|everything|todo|Everything is ready|Todo está listo
A2|myself|yo mismo, a mí mismo|I hurt myself|Me hice daño
A2|yourself|tú mismo|Do it yourself|Hazlo tú mismo
A2|one|uno|I want the blue one|Quiero el azul
A2|ours|el nuestro|That table is ours|Esa mesa es la nuestra
A2|theirs|el suyo (de ellos)|The dog is theirs|El perro es suyo
B1|each other|el uno al otro|They love each other|Se quieren
B1|himself|él mismo|He made it himself|Lo hizo él mismo
B1|herself|ella misma|She lives by herself|Vive sola
B1|themselves|ellos mismos|They paid for it themselves|Lo pagaron ellos mismos
B1|none|ninguno|None of us went|Ninguno de nosotros fue
B1|anyone|cualquiera|Anyone can do it|Lo puede hacer cualquiera
B2|whoever|quienquiera|Whoever did it, thank you|Lo hiciera quien lo hiciera, gracias
B2|whom|a quien (formal)|To whom it may concern|A quien corresponda
B2|oneself|uno mismo|It's hard to judge oneself|Es difícil juzgarse a uno mismo
B2|the former|el primero de los dos (formal)|I prefer the former|Prefiero el primero
`);

const ADVERBS = parseWords(`
A0|here|aquí|Come here|Ven aquí
A0|there|allí|The bank is there|El banco está allí
A0|now|ahora|I'm busy now|Ahora estoy ocupado
A0|today|hoy|Today is Monday|Hoy es lunes
A0|tomorrow|mañana|See you tomorrow|Hasta mañana
A0|very|muy|very good|muy bueno
A0|not|no (con verbos)|I'm not ready|No estoy listo
A0|too|también, demasiado|Me too|Yo también
A0|well|bien|She sings well|Canta bien
A1|yesterday|ayer|I called you yesterday|Te llamé ayer
A1|always|siempre|He's always late|Siempre llega tarde
A1|never|nunca|I never drink coffee|Nunca bebo café
A1|sometimes|a veces|I sometimes cook|A veces cocino
A1|often|a menudo|I often walk to work|A menudo voy andando al trabajo
A1|usually|normalmente|I usually get up early|Suelo madrugar
A1|again|otra vez|Try again|Inténtalo otra vez
A1|early|temprano|We left early|Salimos temprano
A1|late|tarde|Sorry I'm late|Perdona que llegue tarde
A1|really|de verdad|I really like it|Me gusta de verdad
A1|maybe|quizá|Maybe later|Quizá más tarde
A1|together|juntos|Let's go together|Vamos juntos
A1|only|solo|Only one, please|Solo uno, por favor
A1|also|asimismo|I also speak French|También hablo francés
A2|already|ya|I've already eaten|Ya he comido
A2|still|todavía|I'm still here|Todavía estoy aquí
A2|yet|aún (en negativas y preguntas)|Not yet|Aún no
A2|just|acabar de, justo|I've just arrived|Acabo de llegar
A2|ago|hace (en el pasado)|two days ago|hace dos días
A2|quickly|rápidamente|She answered quickly|Respondió rápidamente
A2|slowly|despacio|Speak slowly, please|Habla despacio, por favor
A2|almost|casi|It's almost ready|Está casi listo
A2|soon|pronto|See you soon|Hasta pronto
A2|everywhere|por todas partes|There's water everywhere|Hay agua por todas partes
A2|probably|probablemente|He's probably at home|Probablemente esté en casa
A2|outside|fuera|It's cold outside|Fuera hace frío
B1|actually|en realidad|Actually, I'm Spanish|En realidad soy español
B1|even|incluso|Even my dad danced|Bailó hasta mi padre
B1|hardly|apenas|I can hardly hear you|Apenas te oigo
B1|instead|en su lugar|Let's walk instead|Mejor vayamos andando
B1|anyway|de todos modos|Thanks anyway|Gracias de todos modos
B1|quite|bastante|It's quite cold|Hace bastante frío
B1|especially|sobre todo|I love fruit, especially apples|Me encanta la fruta, sobre todo las manzanas
B1|recently|últimamente|Have you seen him recently?|¿Lo has visto últimamente?
B1|suddenly|de repente|Suddenly, it stopped|De repente, se paró
B1|unfortunately|por desgracia|Unfortunately, it's closed|Por desgracia, está cerrado
B1|abroad|en el extranjero|She lives abroad|Vive en el extranjero
B2|eventually|al final, con el tiempo|Eventually, we found it|Al final lo encontramos
B2|therefore|por lo tanto|I think, therefore I am|Pienso, luego existo
B2|nevertheless|no obstante|It was hard; nevertheless, we won|Fue difícil; no obstante, ganamos
B2|rather|más bien|It's rather strange|Es más bien raro
B2|barely|a duras penas|We barely made it|Llegamos a duras penas
B2|meanwhile|mientras tanto|Meanwhile, I'll cook|Mientras tanto, cocinaré
B2|somehow|de algún modo|We'll do it somehow|Lo haremos de algún modo
B2|thoroughly|a fondo|Clean it thoroughly|Límpialo a fondo
`);

const PREPOSITIONS = parseWords(`
A0|in|en, dentro de|in the house|en la casa
A0|on|sobre|on the table|en la mesa
A0|at|en, a (un punto)|at home, at three|en casa, a las tres
A0|to|a, hacia (destino)|I'm going to London|Voy a Londres
A0|from|de, desde (origen)|I'm from Spain|Soy de España
A0|with|con|with milk|con leche
A0|of|de (posesión, cantidad)|a glass of water|un vaso de agua
A0|for|para|This is for you|Esto es para ti
A1|without|sin|without sugar|sin azúcar
A1|under|debajo de|The cat is under the bed|El gato está debajo de la cama
A1|next to|al lado de|next to the bank|al lado del banco
A1|behind|detrás de|behind the door|detrás de la puerta
A1|in front of|delante de|in front of the shop|delante de la tienda
A1|between|entre dos|between you and me|entre tú y yo
A1|near|cerca de|near the station|cerca de la estación
A1|before|antes de|before lunch|antes de comer
A1|after|después de|after work|después del trabajo
A1|about|sobre, acerca de|a film about love|una película sobre el amor
A1|by|en (medio), por (autor)|by train|en tren
A1|opposite|enfrente de|opposite the church|enfrente de la iglesia
A2|since|desde (un momento)|since Monday|desde el lunes
A2|until|hasta (tiempo)|until tomorrow|hasta mañana
A2|during|durante|during the film|durante la película
A2|through|a través de|through the park|por el parque
A2|across|al otro lado de|across the street|al otro lado de la calle
A2|into|adentro de|She walked into the room|Entró en la habitación
A2|over|por encima de|over the bridge|por encima del puente
A2|against|contra|against the wall|contra la pared
A2|along|a lo largo de|along the river|a lo largo del río
B1|towards|en dirección a|He ran towards me|Corrió hacia mí
B1|among|entre varios|among friends|entre amigos
B1|within|en menos de|within two days|en menos de dos días
B1|except|excepto|everyone except me|todos excepto yo
B1|instead of|en vez de|tea instead of coffee|té en vez de café
B1|because of|a causa de|because of the rain|a causa de la lluvia
B1|like|como (parecido a)|You're like your mother|Eres como tu madre
B2|despite|a pesar de|despite the cold|a pesar del frío
B2|according to|según|according to the news|según las noticias
B2|throughout|durante todo|throughout the year|durante todo el año
B2|due to|debido a|due to the strike|debido a la huelga
B2|regarding|con respecto a|regarding your email|con respecto a su correo
B2|beyond|más allá de|beyond the hills|más allá de las colinas
`);

const CONJUNCTIONS = parseWords(`
A0|and|y|you and me|tú y yo
A0|or|o|tea or coffee|té o café
A0|but|pero|small but nice|pequeño pero bonito
A0|because|porque|because I like it|porque me gusta
A1|so|así que|It's late, so I'm leaving|Es tarde, así que me voy
A1|if|si|if you want|si quieres
A1|when|cuando|when I was young|cuando era joven
A1|that|que|I think that it's true|Creo que es verdad
A1|than|que (al comparar)|taller than me|más alto que yo
A2|while|mientras|while you sleep|mientras duermes
A2|as soon as|en cuanto|as soon as I arrive|en cuanto llegue
A2|although|aunque|although it's late|aunque es tarde
A2|both … and|tanto … como|both you and I|tanto tú como yo
A2|either … or|bien … bien|either today or tomorrow|o hoy o mañana
A2|as|según, a medida que|as time goes by|a medida que pasa el tiempo
B1|unless|a menos que|unless it rains|a menos que llueva
B1|neither … nor|ni … ni|neither you nor I|ni tú ni yo
B1|so that|para que|so that you can sleep|para que puedas dormir
B1|in case|por si|in case it rains|por si llueve
B1|as long as|siempre que|as long as you pay|siempre que pagues
B1|whether|si (o no)|I don't know whether he's coming|No sé si viene
B2|whereas|mientras que|I'm tall, whereas he's short|Yo soy alto, mientras que él es bajo
B2|even though|a pesar de que|even though I was tired|a pesar de que estaba cansado
B2|provided that|con la condición de que|provided that it's safe|con la condición de que sea seguro
B2|as if|como si|as if nothing had happened|como si nada hubiera pasado
B2|not only … but also|no solo … sino también|not only cheap but also good|no solo barato, sino también bueno
B2|given that|dado que|given that it's free|dado que es gratis
`);

const INTERJECTIONS = parseWords(`
A0|oh!|¡ah!, ¡vaya!|Oh, I see!|¡Ah, ya veo!
A0|wow!|¡hala!|Wow, that's big!|¡Hala, qué grande!
A0|hey!|¡eh!, ¡oye!|Hey, wait for me!|¡Oye, espérame!
A0|bye!|¡adiós!|Bye, see you!|¡Adiós, nos vemos!
A0|please!|¡por favor!|Please, help me!|¡Por favor, ayúdame!
A0|OK!|¡vale!|OK, let's go!|¡Vale, vamos!
A1|ouch!|¡ay! (de dolor)|Ouch, my finger!|¡Ay, mi dedo!
A1|oops!|¡uy!|Oops, I dropped it!|¡Uy, se me ha caído!
A1|yuck!|¡puaj!|Yuck, this is cold!|¡Puaj, está frío!
A1|yummy!|¡qué rico!|Yummy, chocolate!|¡Qué rico, chocolate!
A1|great!|¡genial!|Great, thanks!|¡Genial, gracias!
A1|congratulations!|¡enhorabuena!|Congratulations on your baby!|¡Enhorabuena por el bebé!
A1|cheers!|¡salud! (al brindar)|Cheers, everybody!|¡Salud a todos!
A2|bless you!|¡Jesús! (al estornudar)|Achoo! Bless you!|¡Achís! ¡Jesús!
A2|come on!|¡venga!|Come on, we're late!|¡Venga, llegamos tarde!
A2|um…|eh… (al dudar)|Um… I'm not sure|Eh… no estoy seguro
A2|shh!|¡chsss!|Shh, the baby's sleeping!|¡Chsss, que duerme el bebé!
A2|hooray!|¡viva!|Hooray, we won!|¡Viva, hemos ganado!
B1|phew!|¡uf! (de alivio)|Phew, that was close!|¡Uf, por poco!
B1|gosh!|¡madre mía!|Gosh, it's late!|¡Madre mía, qué tarde es!
B1|well…|bueno… (para empezar)|Well, let me think|Bueno, déjame pensar
B1|ugh!|¡agh! (de fastidio)|Ugh, Monday again!|¡Agh, otra vez lunes!
B1|no way!|¡ni hablar!|No way, I'm not going!|¡Ni hablar, yo no voy!
B2|blimey!|¡caray! (británico)|Blimey, that's expensive!|¡Caray, qué caro!
B2|hang on!|¡un momento!|Hang on, that's wrong!|¡Un momento, eso está mal!
B2|for goodness' sake!|¡por el amor de Dios!|For goodness' sake, hurry up!|¡Por el amor de Dios, date prisa!
B2|fair enough!|¡me parece justo!|Fair enough, you're right|Me parece justo, tienes razón
`);

const all = themed(VOCAB_UNITS);
const adjectives = new Set(VOCAB_UNITS.flatMap((u) => u.lessons).find((l) => l.title === ADJECTIVE_LESSON)!.phrases.map((p) => p.nl));

/** Los verbos no están aquí: tienen su propia lista con todas las formas. */
export const WORDS_BY_CLASS: Record<Exclude<WordClass, 'verbo'>, Word[]> = {
  sustantivo: mergeWords(NOUNS, all.filter((w) => !adjectives.has(w.nl))),
  adjetivo: mergeWords(ADJECTIVES, all.filter((w) => adjectives.has(w.nl))),
  determinante: DETERMINERS,
  pronombre: PRONOUNS,
  adverbio: ADVERBS,
  'preposición': PREPOSITIONS,
  'conjunción': CONJUNCTIONS,
  'interjección': INTERJECTIONS,
};
