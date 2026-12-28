import type { Level } from '../lib/levels.ts';
import { VOCAB_UNITS } from './vocab.ts';

export const CLASSES = ['sustantivo', 'adjetivo', 'determinante', 'pronombre', 'verbo', 'adverbio', 'preposición', 'conjunción', 'interjección'] as const;
export type WordClass = (typeof CLASSES)[number];
export type Word = { nl: string; es: string; level: Level; example?: { nl: string; es: string } };

export type ClassInfo = { title: string; nl: string; what: string; compare: string[]; mistake?: { wrong: string; right: string; es: string } };
export const CLASS_INFO: Record<WordClass, ClassInfo> = {
  sustantivo: {
    title: 'Sustantivos', nl: 'zelfstandig naamwoord', what: 'Nombran personas, cosas, lugares o ideas: «casa», «amigo», «tiempo».',
    compare: ['El género no coincide con el español: «de» o «het» se aprende con cada palabra.', 'El plural acaba en -en o en -s, y siempre lleva «de»: het huis, de huizen.', 'Se escriben juntos cuando forman una sola idea: «cepillo de dientes» es tandenborstel.'],
    mistake: { wrong: 'de huis', right: 'het huis', es: 'la casa' },
  },
  adjetivo: {
    title: 'Adjetivos', nl: 'bijvoeglijk naamwoord', what: 'Dicen cómo es algo: «grande», «rojo», «cansado».',
    compare: ['Van delante del sustantivo: «una casa grande» es een groot huis.', 'Delante del sustantivo suelen llevar -e: de grote stad. Con een + palabra de «het», no: een groot huis.', 'Detrás del verbo no cambian nunca, ni en plural: de huizen zijn groot.'],
    mistake: { wrong: 'een huis groot', right: 'een groot huis', es: 'una casa grande' },
  },
  determinante: {
    title: 'Determinantes', nl: 'lidwoord en determinator', what: 'Van delante del sustantivo y lo concretan: «el», «una», «este», «mi», «muchos».',
    compare: ['«El», «la», «los» y «las» se reparten entre de y het. «Un» y «una» son siempre een.', '«Este» depende del sustantivo: deze con palabras de «de», dit con las de «het».', 'Para negar algo sin artículo, o con een, se usa geen: «no tengo coche» es ik heb geen auto.'],
    mistake: { wrong: 'Ik heb niet auto', right: 'Ik heb geen auto', es: 'No tengo coche' },
  },
  pronombre: {
    title: 'Pronombres', nl: 'voornaamwoord', what: 'Sustituyen a un sustantivo: «yo», «lo», «alguien», «quién».',
    compare: ['El sujeto no se puede omitir: «trabajo» es ik werk.', 'Van detrás del verbo conjugado, no delante: «te veo» es ik zie je.', 'Muchos tienen forma fuerte y débil: jij y je, wij y we. La fuerte destaca a la persona.'],
    mistake: { wrong: 'Ik je zie', right: 'Ik zie je', es: 'Te veo' },
  },
  verbo: {
    title: 'Verbos', nl: 'werkwoord', what: 'Expresan acciones o estados: «ir», «comer», «ser».',
    compare: ['Solo hay dos o tres formas por tiempo: ik werk, jij werkt, wij werken.', 'El verbo conjugado va en segundo lugar, y el infinitivo o participio, al final.', 'Toca un verbo para ver todos sus tiempos.'],
    mistake: { wrong: 'Morgen ik werk', right: 'Morgen werk ik', es: 'Mañana trabajo' },
  },
  adverbio: {
    title: 'Adverbios', nl: 'bijwoord', what: 'Dicen cuándo, dónde, cuánto o de qué manera: «hoy», «aquí», «muy», «bien».',
    compare: ['No hay -mente: el adjetivo sin -e hace de adverbio. «Rápidamente» es snel.', 'El orden habitual es tiempo, manera y lugar: ik ga morgen met de trein naar Gent.', 'Si la frase empieza por un adverbio, el sujeto pasa detrás del verbo.'],
    mistake: { wrong: 'Vandaag ik blijf thuis', right: 'Vandaag blijf ik thuis', es: 'Hoy me quedo en casa' },
  },
  'preposición': {
    title: 'Preposiciones', nl: 'voorzetsel', what: 'Unen palabras e indican lugar, tiempo o relación: «en», «con», «para».',
    compare: ['Casi ninguna tiene una traducción única: «en» puede ser in, op, aan o met.', 'No hay «a» de persona: «veo a Ana» es ik zie Ana.', 'No existe «al» ni «del»: naar de dokter, van de buurman.'],
    mistake: { wrong: 'Ik zie aan Ana', right: 'Ik zie Ana', es: 'Veo a Ana' },
  },
  'conjunción': {
    title: 'Conjunciones', nl: 'voegwoord', what: 'Unen frases o palabras: «y», «pero», «porque», «si».',
    compare: ['En, maar, of, want y dus no cambian el orden de la frase.', 'Las demás (omdat, als, dat, hoewel…) mandan el verbo al final.', '«Porque» es want u omdat: want ik ben moe, pero omdat ik moe ben.'],
    mistake: { wrong: 'omdat ik ben ziek', right: 'omdat ik ziek ben', es: 'porque estoy enfermo' },
  },
  'interjección': {
    title: 'Interjecciones', nl: 'tussenwerpsel', what: 'Expresan una reacción por sí solas: «¡ay!», «¡vaya!», «¡venga!».',
    compare: ['Muchas no se traducen palabra por palabra: importa cuándo se dicen.', 'Hè, hoor y nou se oyen a todas horas y hacen que suenes natural.', 'Algunas son muy informales. Lo indicamos en la traducción.'],
  },
};

/** Cada línea: nivel | neerlandés | español | ejemplo | traducción. */
const parse = (text: string): Word[] => text.trim().split('\n').map((line) => {
  const [level, nl, es, a, b] = line.split('|');
  return { level: level as Level, nl, es, example: a ? { nl: a, es: b } : undefined };
});

// En los sustantivos, el ejemplo es el plural cuando lo tienen.
const NOUNS = parse(`
A0|de man|el hombre|de mannen|los hombres
A0|de vrouw|la mujer|de vrouwen|las mujeres
A0|het kind|el niño|de kinderen|los niños
A0|de vriend|el amigo|de vrienden|los amigos
A0|de vriendin|la amiga|de vriendinnen|las amigas
A0|de naam|el nombre|de namen|los nombres
A0|de dag|el día|de dagen|los días
A0|de week|la semana|de weken|las semanas
A0|het jaar|el año|de jaren|los años
A0|het land|el país|de landen|los países
A0|de stad|la ciudad|de steden|las ciudades
A0|het water|el agua|een glas water|un vaso de agua
A1|de familie|la familia|de families|las familias
A1|de moeder|la madre|de moeders|las madres
A1|de vader|el padre|de vaders|los padres
A1|de broer|el hermano|de broers|los hermanos
A1|de zus|la hermana|de zussen|las hermanas
A1|de zoon|el hijo|de zonen|los hijos
A1|de dochter|la hija|de dochters|las hijas
A1|de buurman|el vecino|de buren|los vecinos
A1|de maand|el mes|de maanden|los meses
A1|het uur|la hora|de uren|las horas
A1|de avond|la noche, hasta acostarse|de avonden|las noches
A1|het werk|el trabajo|Ik ga naar mijn werk|Voy al trabajo
A1|de winkel|la tienda|de winkels|las tiendas
A1|het geld|el dinero|Ik heb geen geld|No tengo dinero
A1|de vraag|la pregunta|de vragen|las preguntas
A1|het woord|la palabra|de woorden|las palabras
A1|de taal|el idioma|de talen|los idiomas
A1|de trein|el tren|de treinen|los trenes
A2|de afspraak|la cita|de afspraken|las citas
A2|de collega|el compañero de trabajo|de collega's|los compañeros de trabajo
A2|de baan|el empleo|de banen|los empleos
A2|de baas|el jefe|de bazen|los jefes
A2|het gesprek|la conversación|de gesprekken|las conversaciones
A2|de reis|el viaje|de reizen|los viajes
A2|het verhaal|la historia, el relato|de verhalen|las historias
A2|het probleem|el problema|de problemen|los problemas
A2|de oplossing|la solución|de oplossingen|las soluciones
A2|de ziekte|la enfermedad|de ziektes|las enfermedades
A2|het bericht|el mensaje|de berichten|los mensajes
A2|de tijd|el tiempo que pasa|Ik heb geen tijd|No tengo tiempo
A2|het weer|el tiempo que hace|Het weer is slecht|Hace mal tiempo
B1|de mening|la opinión|de meningen|las opiniones
B1|de ervaring|la experiencia|de ervaringen|las experiencias
B1|de reden|el motivo|de redenen|los motivos
B1|de keuze|la elección|de keuzes|las elecciones
B1|het gevoel|el sentimiento|de gevoelens|los sentimientos
B1|de gewoonte|la costumbre|de gewoontes|las costumbres
B1|het doel|el objetivo|de doelen|los objetivos
B1|de toekomst|el futuro|in de toekomst|en el futuro
B1|het verschil|la diferencia|de verschillen|las diferencias
B1|de kans|la oportunidad|de kansen|las oportunidades
B1|de vergadering|la reunión|de vergaderingen|las reuniones
B2|de ontwikkeling|el desarrollo|de ontwikkelingen|los avances
B2|het gevolg|la consecuencia|de gevolgen|las consecuencias
B2|de invloed|la influencia|de invloeden|las influencias
B2|het vooroordeel|el prejuicio|de vooroordelen|los prejuicios
B2|de verantwoordelijkheid|la responsabilidad|de verantwoordelijkheden|las responsabilidades
B2|het standpunt|la postura|de standpunten|las posturas
B2|de aanpak|el enfoque|een andere aanpak|otro enfoque
B2|het voorbehoud|la reserva, la condición|onder voorbehoud|con reservas
B2|de overeenkomst|el acuerdo, la semejanza|de overeenkomsten|los acuerdos
`);

const ADJECTIVES = parse(`
A0|groot|grande|een groot huis|una casa grande
A0|klein|pequeño|een kleine tas|un bolso pequeño
A0|goed|bueno|een goed idee|una buena idea
A0|slecht|malo|slecht weer|mal tiempo
A0|mooi|bonito|een mooie stad|una ciudad bonita
A0|nieuw|nuevo|mijn nieuwe fiets|mi bici nueva
A0|oud|viejo, mayor|een oude man|un hombre mayor
A0|warm|caliente|warme melk|leche caliente
A0|koud|frío|koud water|agua fría
A0|lekker|rico, sabroso|een lekkere appel|una manzana rica
A0|rood|rojo|een rode trui|un jersey rojo
A0|blauw|azul|de blauwe zee|el mar azul
A0|wit|blanco|witte wijn|vino blanco
A0|zwart|negro|zwarte koffie|café solo
A0|groen|verde|een groen boek|un libro verde
A0|geel|amarillo|een gele bloem|una flor amarilla
A1|duur|caro|een duur hotel|un hotel caro
A1|goedkoop|barato|een goedkope kamer|una habitación barata
A1|jong|joven|een jonge vrouw|una mujer joven
A1|lang|largo, alto|een lange straat|una calle larga
A1|kort|corto|kort haar|pelo corto
A1|snel|rápido|een snelle trein|un tren rápido
A1|langzaam|lento|een langzame bus|un autobús lento
A1|moe|cansado|Ik ben moe|Estoy cansado
A1|ziek|enfermo|een ziek kind|un niño enfermo
A1|blij|contento|een blij gezicht|una cara contenta
A1|makkelijk|fácil|een makkelijke vraag|una pregunta fácil
A1|moeilijk|difícil|een moeilijk woord|una palabra difícil
A1|druk|ajetreado, concurrido|een drukke dag|un día ajetreado
A1|leuk|divertido, agradable|een leuke film|una película divertida
A1|aardig|amable|een aardige buurman|un vecino amable
A1|dicht|cerrado|De winkel is dicht|La tienda está cerrada
A1|schoon|limpio|schone kleren|ropa limpia
A1|vies|sucio|vieze handen|manos sucias
A2|zwaar|pesado|een zware koffer|una maleta pesada
A2|licht|ligero, claro|een lichte jas|un abrigo ligero
A2|sterk|fuerte|sterke koffie|café fuerte
A2|zwak|débil|een zwak hart|un corazón débil
A2|rustig|tranquilo|een rustige buurt|un barrio tranquilo
A2|gezellig|acogedor, agradable en compañía|een gezellig café|un bar acogedor
A2|gevaarlijk|peligroso|een gevaarlijke weg|una carretera peligrosa
A2|veilig|seguro, sin peligro|een veilige plek|un lugar seguro
A2|vol|lleno|een volle trein|un tren lleno
A2|leeg|vacío|een lege fles|una botella vacía
A2|nat|mojado|natte schoenen|zapatos mojados
A2|droog|seco|droge was|ropa seca
A2|boos|enfadado|een boze klant|un cliente enfadado
A2|bang|asustado, con miedo|een bang kind|un niño asustado
A2|gezond|sano|gezond eten|comida sana
A2|kapot|roto, averiado|De lift is kapot|El ascensor está averiado
A2|belangrijk|importante|een belangrijke brief|una carta importante
A2|verschillend|diferente|verschillende kleuren|colores diferentes
B1|beschikbaar|disponible|een beschikbare kamer|una habitación disponible
B1|tevreden|satisfecho|een tevreden klant|un cliente satisfecho
B1|teleurgesteld|decepcionado|Ik ben teleurgesteld|Estoy decepcionado
B1|zenuwachtig|nervioso|een zenuwachtige student|un estudiante nervioso
B1|eerlijk|sincero, justo|een eerlijk antwoord|una respuesta sincera
B1|beleefd|educado|een beleefde vraag|una pregunta educada
B1|brutaal|descarado|een brutaal kind|un niño descarado
B1|nieuwsgierig|curioso|nieuwsgierige buren|vecinos curiosos
B1|zelfstandig|independiente|een zelfstandige vrouw|una mujer independiente
B1|noodzakelijk|necesario|een noodzakelijke stap|un paso necesario
B1|geschikt|adecuado|een geschikte kandidaat|un candidato adecuado
B1|ingewikkeld|complicado|een ingewikkeld verhaal|una historia complicada
B1|verantwoordelijk|responsable|de verantwoordelijke persoon|la persona responsable
B1|verslaafd|adicto|Hij is verslaafd aan koffie|Es adicto al café
B2|uitgebreid|extenso, detallado|een uitgebreid verslag|un informe detallado
B2|doorslaggevend|decisivo|een doorslaggevend argument|un argumento decisivo
B2|achterhaald|superado, desfasado|een achterhaald idee|una idea desfasada
B2|omstreden|controvertido|een omstreden besluit|una decisión controvertida
B2|haalbaar|viable|een haalbaar plan|un plan viable
B2|overbodig|superfluo|overbodige kosten|gastos superfluos
B2|nauwkeurig|preciso|een nauwkeurige meting|una medición precisa
B2|terughoudend|reservado, prudente|een terughoudende reactie|una reacción prudente
B2|vanzelfsprekend|obvio|een vanzelfsprekende keuze|una elección obvia
B2|hardnekkig|persistente|een hardnekkig probleem|un problema persistente
B2|ingrijpend|drástico|een ingrijpende verandering|un cambio drástico
`);

const DETERMINERS = parse(`
A0|de|el, la, los, las|de tafel, de tafels|la mesa, las mesas
A0|het|el, la, solo en singular|het boek|el libro
A0|een|un, una|een vraag|una pregunta
A0|geen|ningún, no… nada de|Ik heb geen auto|No tengo coche
A0|mijn|mi, mis|mijn ouders|mis padres
A0|jouw|tu, tus|jouw tas|tu bolso
A0|uw|su, de usted|uw naam|su nombre
A0|zijn|su, de él|zijn jas|su abrigo (de él)
A0|haar|su, de ella|haar jas|su abrigo (de ella)
A1|ons|nuestro, con palabras de «het»|ons huis|nuestra casa
A1|onze|nuestro, con palabras de «de»|onze straat|nuestra calle
A1|jullie|vuestro|jullie kinderen|vuestros hijos
A1|hun|su, de ellos|hun hond|su perro (de ellos)
A1|deze|este, con palabras de «de»|deze stoel|esta silla
A1|dit|este, con palabras de «het»|dit boek|este libro
A1|die|ese, con palabras de «de»|die man|ese hombre
A1|dat|ese, con palabras de «het»|dat huis|esa casa
A1|veel|mucho, muchos|veel mensen|mucha gente
A1|weinig|poco, pocos|weinig tijd|poco tiempo
A1|alle|todos los|alle winkels|todas las tiendas
A1|welke|qué, con palabras de «de»|Welke kleur wil je?|¿Qué color quieres?
A1|welk|qué, con palabras de «het»|Welk boek lees je?|¿Qué libro lees?
A2|elke|cada, con palabras de «de»|elke dag|cada día
A2|elk|cada, con palabras de «het»|elk jaar|cada año
A2|sommige|algunos|sommige mensen|algunas personas
A2|een paar|un par de, unos pocos|een paar vrienden|unos pocos amigos
A2|genoeg|suficiente|genoeg geld|suficiente dinero
A2|allebei de|los dos, ambos|allebei de kinderen|los dos niños
B1|enkele|unos cuantos|enkele weken|unas cuantas semanas
B1|meerdere|varios|meerdere keren|varias veces
B1|dezelfde|el mismo, con palabras de «de»|dezelfde trein|el mismo tren
B1|hetzelfde|el mismo, con palabras de «het»|hetzelfde probleem|el mismo problema
B1|zo'n|un… así|zo'n fiets|una bici así
B1|beide|ambos|beide handen|ambas manos
B2|menig|más de un|menig student|más de un estudiante
B2|ieder|cada, más formal que «elk»|ieder mens|cada ser humano
B2|dergelijke|semejantes|dergelijke problemen|semejantes problemas
B2|diverse|diversos|diverse redenen|diversos motivos
`);

const PRONOUNS = parse(`
A0|ik|yo|Ik woon hier|Vivo aquí
A0|jij|tú, con énfasis|Woon jij hier?|¿Tú vives aquí?
A0|je|tú, te|Ik zie je morgen|Te veo mañana
A0|u|usted|Hoe heet u?|¿Cómo se llama usted?
A0|hij|él|Hij komt uit Peru|Él es de Perú
A0|zij|ella, ellos|Zij werkt vandaag|Ella trabaja hoy
A0|wij|nosotros|Wij eten thuis|Comemos en casa
A0|jullie|vosotros|Komen jullie ook?|¿Venís también?
A0|dit|esto|Wat is dit?|¿Qué es esto?
A0|dat|eso|Dat is duur|Eso es caro
A0|wie|quién|Wie is dat?|¿Quién es ese?
A0|wat|qué|Wat doe je?|¿Qué haces?
A1|mij|me, a mí, con énfasis|Dat is van mij|Eso es mío
A1|me|me|Hij belt me|Me llama
A1|jou|te, a ti, con énfasis|Dit is voor jou|Esto es para ti
A1|hem|lo, le, a él|Ik ken hem|Lo conozco
A1|haar|la, le, a ella|Ik ken haar|La conozco
A1|het|ello, lo|Ik weet het|Lo sé
A1|ons|nos|Zij helpt ons|Ella nos ayuda
A1|ze|ellos, los|Ik koop ze|Los compro
A1|iets|algo|Wil je iets drinken?|¿Quieres beber algo?
A1|niets|nada|Ik zie niets|No veo nada
A1|iemand|alguien|Er is iemand|Hay alguien
A1|niemand|nadie|Niemand weet het|Nadie lo sabe
A1|iedereen|todo el mundo|Iedereen is er|Está todo el mundo
A1|alles|todo|Alles is goed|Todo está bien
A2|hen|los, a ellos|Ik wacht op hen|Los espero a ellos
A2|zich|se, reflexivo|Hij wast zich|Él se lava
A2|welke|cuál|Welke is van jou?|¿Cuál es el tuyo?
A2|die|que, con palabras de «de»|de man die daar staat|el hombre que está allí
A2|elkaar|el uno al otro|Wij kennen elkaar|Nos conocemos
A2|men|se, impersonal formal|Men zegt dat hij rijk is|Se dice que es rico
B1|zelf|mismo, uno mismo|Ik doe het zelf|Lo hago yo mismo
B1|allemaal|todos, todas|Ze zijn allemaal ziek|Están todos enfermos
B1|degene die|el que, la que|degene die belt|el que llama
B1|wiens|cuyo, con un hombre|de man wiens auto kapot is|el hombre cuyo coche está averiado
B1|de mijne|el mío, la mía|Dat is de mijne|Ese es el mío
B1|die van jou|el tuyo, la tuya|Is dit die van jou?|¿Este es el tuyo?
B2|hetgeen|lo que, formal|hetgeen u zegt|lo que usted dice
B2|wier|cuyo, con una mujer o en plural|de vrouw wier zoon hier werkt|la mujer cuyo hijo trabaja aquí
B2|deze|este último, formal|Deze is niet akkoord|Este último no está de acuerdo
B2|eenieder|cada cual, formal|Eenieder is welkom|Cada cual es bienvenido
`);

const ADVERBS = parse(`
A0|hier|aquí|Ik woon hier|Vivo aquí
A0|daar|allí|De bus stopt daar|El autobús para allí
A0|nu|ahora|Ik moet nu gaan|Tengo que irme ahora
A0|vandaag|hoy|Vandaag is het maandag|Hoy es lunes
A0|morgen|mañana|Tot morgen|Hasta mañana
A0|gisteren|ayer|Gisteren was ik ziek|Ayer estuve enfermo
A0|niet|no|Ik kom niet|No vengo
A0|ook|también|Ik ook|Yo también
A0|waar|dónde|Waar ben je?|¿Dónde estás?
A0|hoe|cómo|Hoe gaat het?|¿Qué tal?
A0|heel|muy|heel goed|muy bien
A1|wanneer|cuándo|Wanneer kom je?|¿Cuándo vienes?
A1|waarom|por qué|Waarom lach je?|¿Por qué te ríes?
A1|altijd|siempre|Hij is altijd laat|Siempre llega tarde
A1|nooit|nunca|Ik rook nooit|Nunca fumo
A1|vaak|a menudo|Wij koken vaak|Cocinamos a menudo
A1|soms|a veces|Soms fiets ik|A veces voy en bici
A1|graag|con gusto|Ik dans graag|Me gusta bailar
A1|thuis|en casa|Ik ben thuis|Estoy en casa
A1|links|a la izquierda|Ga hier links|Aquí, a la izquierda
A1|rechts|a la derecha|De bank is rechts|El banco está a la derecha
A1|rechtdoor|todo recto|Ga rechtdoor|Siga todo recto
A1|erg|muy, bastante fuerte|Het is erg koud|Hace mucho frío
A1|te|demasiado|Het is te duur|Es demasiado caro
A1|samen|juntos|Wij eten samen|Comemos juntos
A1|straks|luego, dentro de poco|Ik bel je straks|Te llamo luego
A2|al|ya|Ik ben er al|Ya estoy aquí
A2|nog|todavía|Slaapt hij nog?|¿Todavía duerme?
A2|er|allí; en «hay»|Er zijn twee kamers|Hay dos habitaciones
A2|bijna|casi|Ik ben bijna klaar|Casi he terminado
A2|net|justo ahora|Hij is net weg|Se acaba de ir
A2|meestal|normalmente|Meestal werk ik thuis|Normalmente trabajo en casa
A2|misschien|quizá|Misschien regent het|Quizá llueva
A2|natuurlijk|por supuesto|Natuurlijk kom ik|Por supuesto que voy
A2|vroeger|antes, en otra época|Vroeger woonde ik daar|Antes vivía allí
A2|buiten|fuera|De kinderen spelen buiten|Los niños juegan fuera
A2|binnen|dentro|Kom binnen|Pasa
A2|boven|arriba|Zij slaapt boven|Ella duerme arriba
A2|beneden|abajo|De keuken is beneden|La cocina está abajo
A2|weer|otra vez|Hij is weer ziek|Está enfermo otra vez
A2|ongeveer|aproximadamente|ongeveer tien euro|unos diez euros
B1|eigenlijk|en realidad|Eigenlijk heb ik geen tijd|En realidad no tengo tiempo
B1|toch|sin embargo; ¿verdad?|Jij komt toch?|Tú vienes, ¿verdad?
B1|meteen|enseguida|Ik kom meteen|Voy enseguida
B1|helaas|por desgracia|Helaas kan ik niet|Por desgracia no puedo
B1|tenminste|por lo menos|Hij belde tenminste|Por lo menos llamó
B1|waarschijnlijk|probablemente|Hij komt waarschijnlijk later|Probablemente venga más tarde
B1|daarom|por eso|Daarom bel ik|Por eso llamo
B1|ergens|en algún sitio|Hij is ergens in Gent|Está en algún sitio de Gante
B1|nergens|en ningún sitio|Ik zie hem nergens|No lo veo en ningún sitio
B1|overal|en todas partes|Er is overal water|Hay agua en todas partes
B1|waarmee|con qué, con el que|Waarmee schrijf je?|¿Con qué escribes?
B1|ervan|de ello|Ik weet niets ervan|No sé nada de ello
B1|vooral|sobre todo|Ik lees vooral romans|Leo sobre todo novelas
B2|bovendien|además|Bovendien is het duur|Además, es caro
B2|echter|no obstante|Hij was echter te laat|No obstante, llegó tarde
B2|desondanks|a pesar de ello|Desondanks ging ze door|A pesar de ello, siguió
B2|nauwelijks|apenas|Ik slaap nauwelijks|Apenas duermo
B2|geleidelijk|gradualmente|De prijs stijgt geleidelijk|El precio sube gradualmente
B2|vermoedelijk|presumiblemente|Vermoedelijk was hij moe|Presumiblemente estaba cansado
B2|kennelijk|por lo visto|Kennelijk weet hij het|Por lo visto lo sabe
B2|uitsluitend|exclusivamente|uitsluitend voor leden|exclusivamente para socios
B2|ternauwernood|por los pelos|Hij ontsnapte ternauwernood|Escapó por los pelos
`);

const PREPOSITIONS = parse(`
A0|in|en, dentro de|in de keuken|en la cocina
A0|op|sobre, encima de|op de tafel|sobre la mesa
A0|uit|de, procedencia|Ik kom uit Chili|Soy de Chile
A0|met|con|met mijn zus|con mi hermana
A0|van|de, posesión|de fiets van Ana|la bici de Ana
A0|voor|para, delante de|een brief voor jou|una carta para ti
A0|naar|a, hacia un lugar|Ik ga naar school|Voy a la escuela
A1|zonder|sin|koffie zonder melk|café sin leche
A1|bij|en casa de, junto a|bij de dokter|en el médico
A1|naast|al lado de|naast de bank|al lado del banco
A1|onder|debajo de|onder het bed|debajo de la cama
A1|achter|detrás de|achter het huis|detrás de la casa
A1|tussen|entre dos|tussen twee en drie uur|entre las dos y las tres
A1|tegenover|enfrente de|tegenover het station|enfrente de la estación
A1|na|después de|na het eten|después de comer
A1|om|a, con horas|om acht uur|a las ocho
A1|aan|en, pegado a|aan de muur|en la pared
A1|over|sobre, acerca de; dentro de|over tien minuten|dentro de diez minutos
A2|door|por, a través de|door het park|por el parque
A2|langs|a lo largo de|langs de rivier|a lo largo del río
A2|tegen|contra|tegen de muur|contra la pared
A2|tot|hasta|tot vijf uur|hasta las cinco
A2|tijdens|durante|tijdens de les|durante la clase
A2|sinds|desde, en el tiempo|sinds januari|desde enero
A2|vanaf|a partir de|vanaf morgen|a partir de mañana
A2|boven|por encima de|boven de deur|encima de la puerta
A2|binnen|en menos de|binnen een week|en menos de una semana
A2|buiten|fuera de|buiten de stad|fuera de la ciudad
B1|vanwege|a causa de|vanwege de regen|a causa de la lluvia
B1|ondanks|a pesar de|ondanks het weer|a pesar del tiempo
B1|dankzij|gracias a|dankzij jou|gracias a ti
B1|volgens|según|volgens mij|en mi opinión
B1|behalve|excepto|iedereen behalve Tom|todos excepto Tom
B1|per|por, cada|twee keer per week|dos veces por semana
B1|in plaats van|en lugar de|thee in plaats van koffie|té en lugar de café
B2|omtrent|en torno a, acerca de; formal|vragen omtrent de wet|preguntas acerca de la ley
B2|wegens|por, a causa de; formal|gesloten wegens ziekte|cerrado por enfermedad
B2|jegens|para con, hacia alguien; formal|respect jegens anderen|respeto hacia los demás
B2|namens|en nombre de|namens het team|en nombre del equipo
B2|ten opzichte van|respecto a|ten opzichte van vorig jaar|respecto al año pasado
B2|met betrekking tot|en relación con|met betrekking tot uw vraag|en relación con su pregunta
`);

const CONJUNCTIONS = parse(`
A0|en|y|brood en kaas|pan y queso
A0|of|o|thee of koffie|té o café
A0|maar|pero|klein maar mooi|pequeño pero bonito
A1|want|porque, sin cambiar el orden|Ik blijf thuis, want ik ben ziek|Me quedo en casa porque estoy enfermo
A1|dus|así que|Het regent, dus ik neem de bus|Llueve, así que cojo el autobús
A1|als|si, cuando|Als het regent, blijf ik thuis|Si llueve, me quedo en casa
A2|omdat|porque, con el verbo al final|Ik eet, omdat ik honger heb|Como porque tengo hambre
A2|dat|que|Ik denk dat hij komt|Creo que viene
A2|toen|cuando, una vez en el pasado|Toen ik jong was, zong ik|Cuando era joven, cantaba
A2|voordat|antes de que|Bel me voordat je komt|Llámame antes de venir
A2|nadat|después de que|Nadat hij had gegeten, ging hij weg|Después de comer, se fue
A2|terwijl|mientras|Ik kook terwijl hij leest|Cocino mientras él lee
A2|totdat|hasta que|Wacht totdat ik bel|Espera hasta que llame
B1|hoewel|aunque|Hoewel het laat is, werk ik nog|Aunque es tarde, todavía trabajo
B1|zodat|para que, de modo que|Spreek hard, zodat ik je hoor|Habla alto para que te oiga
B1|zodra|en cuanto|Zodra ik thuis ben, bel ik je|En cuanto esté en casa, te llamo
B1|sinds|desde que|Sinds ik hier woon, fiets ik|Desde que vivo aquí, voy en bici
B1|zolang|mientras, siempre que dure|Zolang het droog is, blijven we|Mientras no llueva, nos quedamos
B1|tenzij|a no ser que|Ik kom, tenzij ik moet werken|Voy, a no ser que tenga que trabajar
B1|alsof|como si|Hij doet alsof hij slaapt|Hace como si durmiera
B2|mits|siempre y cuando|Je mag mee, mits je op tijd bent|Puedes venir, siempre y cuando seas puntual
B2|aangezien|dado que|Aangezien u er niet was, bel ik nu|Dado que usted no estaba, llamo ahora
B2|opdat|a fin de que; formal|Ik zeg het nog eens, opdat u het weet|Lo repito, a fin de que lo sepa
B2|naarmate|a medida que|Naarmate je ouder wordt, slaap je minder|A medida que envejeces, duermes menos
B2|ofschoon|si bien, literario|Ofschoon hij moe was, werkte hij door|Si bien estaba cansado, siguió trabajando
B2|zowel … als|tanto… como|zowel Ana als Tom|tanto Ana como Tom
B2|noch … noch|ni… ni|noch vlees noch vis|ni carne ni pescado
`);

const INTERJECTIONS = parse(`
A0|hallo|hola|Hallo, Eva!|¡Hola, Eva!
A0|hoi|hola, informal|Hoi, hoe is het?|Hola, ¿qué tal?
A0|ja|sí|Ja, graag|Sí, por favor
A0|nee|no|Nee, dank je|No, gracias
A0|sorry|perdón|Sorry, ik ben laat|Perdón, llego tarde
A0|doei|adiós, informal|Doei, tot morgen!|¡Adiós, hasta mañana!
A0|proost|¡salud!, al brindar|Proost, op Ana!|¡Salud, por Ana!
A1|au|¡ay!, de dolor|Au, mijn voet!|¡Ay, mi pie!
A1|oké|vale|Oké, tot straks|Vale, hasta luego
A1|bah|¡puaj!|Bah, wat vies!|¡Puaj, qué asco!
A1|mmm|¡qué rico!|Mmm, lekker!|¡Mmm, qué rico!
A1|hoera|¡hurra!|Hoera, je bent jarig!|¡Hurra, es tu cumpleaños!
A1|kijk|mira|Kijk, daar is de zee|Mira, ahí está el mar
A1|gefeliciteerd|felicidades|Gefeliciteerd met je baan!|¡Felicidades por el trabajo!
A2|oeps|¡uy!, al equivocarse|Oeps, verkeerde deur|Uy, puerta equivocada
A2|hè hè|¡por fin!, con alivio|Hè hè, we zijn er|Por fin, ya hemos llegado
A2|hè|¿verdad?, al final de la frase|Lekker weer, hè?|Buen tiempo, ¿verdad?
A2|hoor|de verdad, suaviza la frase|Nee hoor, dat hoeft niet|Que no, de verdad, no hace falta
A2|nou|pues, bueno|Nou, ik weet het niet|Pues no lo sé
A2|wauw|¡guau!|Wauw, wat mooi!|¡Guau, qué bonito!
A2|jammer|¡qué pena!|Jammer, hij is al weg|Qué pena, ya se ha ido
A2|gatver|¡qué asco!, informal|Gatver, een spin!|¡Qué asco, una araña!
B1|jeetje|¡madre mía!|Jeetje, wat duur!|¡Madre mía, qué caro!
B1|tja|en fin, qué le vamos a hacer|Tja, zo is het leven|En fin, así es la vida
B1|goh|anda, vaya|Goh, dat wist ik niet|Anda, no lo sabía
B1|verdorie|¡jolín!, enfado suave|Verdorie, mijn sleutels!|¡Jolín, mis llaves!
B1|pfff|¡uf!|Pfff, wat een dag|Uf, menudo día
B1|succes|¡suerte!|Succes met je examen!|¡Suerte en el examen!
B2|nou en|¿y qué?|Nou en? Dat is mijn zaak|¿Y qué? Es asunto mío
B2|kom op|¡venga!, para animar|Kom op, nog even!|¡Venga, un poco más!
B2|ach|bah, da igual|Ach, het maakt niet uit|Bah, no importa
B2|allemachtig|¡cielo santo!|Allemachtig, wat groot!|¡Cielo santo, qué grande!
`);

const themed = VOCAB_UNITS.flatMap((u) => u.lessons.flatMap((l) => l.phrases.map((p) => ({ nl: p.nl, es: p.es, level: u.level }))));
const isNoun = (w: Word) => /^(de|het) /.test(w.nl);
const merge = (own: Word[], extra: Word[]) => [...own, ...extra.filter((x) => !own.some((o) => o.nl === x.nl))];

/** Los verbos no están aquí: tienen su propia lista con todas las formas. */
export const WORDS_BY_CLASS: Record<Exclude<WordClass, 'verbo'>, Word[]> = {
  sustantivo: merge(NOUNS, themed.filter(isNoun)),
  adjetivo: merge(ADJECTIVES, themed.filter((w) => !isNoun(w))),
  determinante: DETERMINERS,
  pronombre: PRONOUNS,
  adverbio: ADVERBS,
  'preposición': PREPOSITIONS,
  'conjunción': CONJUNCTIONS,
  'interjección': INTERJECTIONS,
};
