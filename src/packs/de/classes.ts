import { mergeWords, parseWords, themed } from '../../data/dsl.ts';
import type { ClassInfo, Word, WordClass } from '../../data/types.ts';
import { VOCAB_UNITS } from './vocab.ts';

export const CLASS_INFO: Record<WordClass, ClassInfo> = {
  sustantivo: {
    title: 'Sustantivos', nl: 'das Substantiv', what: 'Nombran personas, cosas, lugares o ideas: «casa», «amigo», «tiempo».',
    compare: ['Hay tres géneros: der, die y das. No coinciden con el español, así que se aprenden con la palabra.', 'Se escriben siempre con mayúscula.', 'Se juntan en una sola palabra: «cepillo de dientes» es Zahnbürste.'],
    mistake: { wrong: 'die Tisch', right: 'der Tisch', es: 'la mesa' },
  },
  adjetivo: {
    title: 'Adjetivos', nl: 'das Adjektiv', what: 'Dicen cómo es algo: «grande», «rojo», «cansado».',
    compare: ['Van delante del sustantivo: «una casa grande» es ein großes Haus.', 'Delante del sustantivo llevan terminación; detrás del verbo, nunca: die Häuser sind groß.', 'El comparativo se hace con -er, no con «más»: kleiner, schneller.'],
    mistake: { wrong: 'ein Haus groß', right: 'ein großes Haus', es: 'una casa grande' },
  },
  determinante: {
    title: 'Determinantes', nl: 'der Artikel', what: 'Van delante del sustantivo y lo concretan: «el», «una», «este», «mi», «muchos».',
    compare: ['Cambian según el género y el caso: der Mann, den Mann, dem Mann.', 'Para negar algo sin artículo, o con ein, se usa kein: ich habe kein Auto.', 'Sein es «su» de él; ihr, «su» de ella: el español no los distingue.'],
    mistake: { wrong: 'Ich habe nicht Auto', right: 'Ich habe kein Auto', es: 'No tengo coche' },
  },
  pronombre: {
    title: 'Pronombres', nl: 'das Pronomen', what: 'Sustituyen a un sustantivo: «yo», «lo», «alguien», «quién».',
    compare: ['El sujeto no se puede omitir: «trabajo» es ich arbeite.', 'Van detrás del verbo conjugado: «te veo» es ich sehe dich.', 'Mich es «me» directo; mir, «me» indirecto: er sieht mich, er hilft mir.'],
    mistake: { wrong: 'Ich dich sehe', right: 'Ich sehe dich', es: 'Te veo' },
  },
  verbo: {
    title: 'Verbos', nl: 'das Verb', what: 'Expresan acciones o estados: «ir», «comer», «ser».',
    compare: ['El verbo conjugado va en segundo lugar, y el resto, al final.', 'Muchos se parten: anrufen, ich rufe an.', 'Para el pasado se usa haben o sein + participio.'],
    mistake: { wrong: 'Heute ich arbeite', right: 'Heute arbeite ich', es: 'Hoy trabajo' },
  },
  adverbio: {
    title: 'Adverbios', nl: 'das Adverb', what: 'Dicen cuándo, dónde, cómo o cuánto: «hoy», «aquí», «bien», «muy».',
    compare: ['No hay un «-mente»: el adjetivo sin terminación hace de adverbio. «Habla lentamente» es er spricht langsam.', 'Si uno abre la frase, el sujeto pasa detrás del verbo: heute komme ich.', '«Muy» es sehr; «mucho», viel.'],
    mistake: { wrong: 'viel gut', right: 'sehr gut', es: 'muy bien' },
  },
  'preposición': {
    title: 'Preposiciones', nl: 'die Präposition', what: 'Unen palabras e indican lugar, tiempo o relación: «en», «con», «para».',
    compare: ['Cada una pide un caso: mit, nach, bei, von, zu, aus y seit, dativo; für, ohne, durch, gegen y um, acusativo.', 'In, an, auf y otras llevan dativo si estás y acusativo si vas.', 'No hay «a» delante de personas: «veo a Ana» es ich sehe Ana.'],
    mistake: { wrong: 'mit mein Freund', right: 'mit meinem Freund', es: 'con mi amigo' },
  },
  'conjunción': {
    title: 'Conjunciones', nl: 'die Konjunktion', what: 'Unen frases: «y», «pero», «porque», «aunque».',
    compare: ['Und, aber, oder, denn y sondern no cambian el orden.', 'Weil, dass, wenn, ob u obwohl mandan el verbo al final.', '«Pero» es aber; «sino», sondern.'],
    mistake: { wrong: 'weil ich bin müde', right: 'weil ich müde bin', es: 'porque estoy cansado' },
  },
  'interjección': {
    title: 'Interjecciones', nl: 'die Interjektion', what: 'Expresan una reacción: «¡ay!», «¡vaya!», «¡venga!».',
    compare: ['Van solas o al principio, separadas por una coma.', 'Hacen que suenes natural enseguida: «Ach so!» se oye a todas horas.', 'El tono cambia el sentido: «na ja» puede ser duda o resignación.'],
  },
};

const NOUNS = parseWords(`
A0|der Mann|el hombre|Der Mann ist alt|El hombre es mayor
A0|die Frau|la mujer|Die Frau heißt Eva|La mujer se llama Eva
A0|das Kind|el niño, la niña|Das Kind schläft|El niño duerme
A0|der Freund|el amigo, el novio|Er ist mein Freund|Es mi amigo, o mi novio
A0|der Name|el nombre|Wie ist Ihr Name?|¿Cuál es su nombre?
A0|der Tag|el día|Der Tag ist schön|El día es bonito
A0|die Nacht|la noche|Die Nacht ist kurz|La noche es corta
A0|die Zeit|el tiempo|Ich habe keine Zeit|No tengo tiempo
A0|das Buch|el libro|Das Buch ist gut|El libro es bueno
A0|das Auto|el coche|Das Auto ist neu|El coche es nuevo
A1|die Familie|la familia|Meine Familie ist groß|Mi familia es grande
A1|die Mutter|la madre|Meine Mutter kocht|Mi madre cocina
A1|der Vater|el padre|Mein Vater arbeitet|Mi padre trabaja
A1|der Bruder|el hermano|Ich habe einen Bruder|Tengo un hermano
A1|die Schwester|la hermana|Meine Schwester kommt|Viene mi hermana
A1|die Arbeit|el trabajo|Die Arbeit beginnt um acht|El trabajo empieza a las ocho
A1|die Schule|la escuela|Die Schule ist aus|Ha terminado la escuela
A1|das Geld|el dinero|Ich spare Geld|Ahorro dinero
A1|der Zug|el tren|Der Zug kommt|Viene el tren
A1|das Fahrrad|la bicicleta|Mein Fahrrad ist rot|Mi bicicleta es roja
A2|die Reise|el viaje|Gute Reise!|¡Buen viaje!
A2|die Prüfung|el examen|Die Prüfung war schwer|El examen fue difícil
A2|der Fehler|el error|Das war mein Fehler|Fue error mío
A2|die Sprache|el idioma|Ich lerne eine Sprache|Aprendo un idioma
A2|das Geschenk|el regalo|Danke für das Geschenk|Gracias por el regalo
B1|die Erfahrung|la experiencia|Ich habe Erfahrung|Tengo experiencia
B1|die Meinung|la opinión|Das ist meine Meinung|Esa es mi opinión
B1|die Lösung|la solución|Es gibt eine Lösung|Hay una solución
B1|die Gesundheit|la salud|Gesundheit ist wichtig|La salud es importante
B1|das Ziel|el objetivo|Mein Ziel ist B1|Mi objetivo es el B1
B2|der Vorteil|la ventaja|Das hat einen Vorteil|Eso tiene una ventaja
B2|der Nachteil|la desventaja|Der Nachteil ist der Preis|La desventaja es el precio
B2|die Folge|la consecuencia|Das hat Folgen|Eso tiene consecuencias
B2|der Zusammenhang|la relación, el contexto|Ich sehe keinen Zusammenhang|No veo la relación
A1|die Wohnung|el piso|Die Wohnung ist hell|El piso es luminoso
A1|die Stadt|la ciudad|Die Stadt ist groß|La ciudad es grande
A1|das Wochenende|el fin de semana|Schönes Wochenende!|¡Buen fin de semana!
A1|der Morgen|la mañana|Der Morgen ist kalt|La mañana está fría
A2|die Hilfe|la ayuda|Danke für die Hilfe|Gracias por la ayuda
A2|das Gespräch|la conversación|Das Gespräch war gut|La conversación estuvo bien
A2|die Antwort|la respuesta|Ich warte auf eine Antwort|Espero una respuesta
A2|die Frage|la pregunta|Ich habe eine Frage|Tengo una pregunta
B1|die Entscheidung|la decisión|Das ist deine Entscheidung|Es decisión tuya
B1|der Grund|el motivo|Es gibt einen Grund|Hay un motivo
B2|die Voraussetzung|el requisito|Das ist die Voraussetzung|Ese es el requisito
B2|die Auswirkung|la repercusión|Die Auswirkungen sind groß|Las repercusiones son grandes
`);
const ADJECTIVES = parseWords(`
A0|gut|bueno|Der Kaffee ist gut|El café está bueno
A0|schlecht|malo|Das Wetter ist schlecht|Hace mal tiempo
A0|groß|grande, alto|Berlin ist groß|Berlín es grande
A0|klein|pequeño|Die Wohnung ist klein|El piso es pequeño
A0|neu|nuevo|Ich bin neu hier|Soy nuevo aquí
A0|alt|viejo, mayor|Das Haus ist alt|La casa es vieja
A0|schön|bonito|Das ist schön|Es bonito
A0|müde|cansado|Ich bin müde|Estoy cansado
A0|krank|enfermo|Er ist krank|Está enfermo
A0|teuer|caro|Das ist zu teuer|Es demasiado caro
A1|billig|barato|Das Brot ist billig|El pan es barato
A1|kalt|frío|Mir ist kalt|Tengo frío
A1|warm|caliente, cálido|Heute ist es warm|Hoy hace calor
A1|schnell|rápido|Der Zug ist schnell|El tren es rápido
A1|langsam|lento|Der Bus ist langsam|El autobús es lento
A1|einfach|fácil|Das ist einfach|Es fácil
A1|schwer|difícil, pesado|Deutsch ist schwer|El alemán es difícil
A1|lecker|rico, sabroso|Die Suppe ist lecker|La sopa está rica
A1|laut|ruidoso|Es ist laut hier|Aquí hay ruido
A1|leise|silencioso|Sei bitte leise|No hagas ruido, por favor
A1|rot|rojo|Der Apfel ist rot|La manzana es roja
A1|blau|azul|Der Himmel ist blau|El cielo es azul
A2|fertig|terminado, listo|Bist du fertig?|¿Has terminado?
A2|kaputt|roto|Das Rad ist kaputt|La bici está rota
A2|sauber|limpio|Die Küche ist sauber|La cocina está limpia
A2|schmutzig|sucio|Die Schuhe sind schmutzig|Los zapatos están sucios
A2|nett|simpático|Die Nachbarn sind nett|Los vecinos son simpáticos
A2|gesund|sano|Obst ist gesund|La fruta es sana
A2|wichtig|importante|Das ist wichtig|Es importante
A2|traurig|triste|Warum bist du traurig?|¿Por qué estás triste?
B1|möglich|posible|Das ist möglich|Es posible
B1|gemütlich|acogedor|Das Café ist gemütlich|El café es acogedor
B1|peinlich|que da vergüenza|Das ist mir peinlich|Me da vergüenza
B1|stolz|orgulloso|Ich bin stolz auf dich|Estoy orgulloso de ti
B1|nützlich|útil|Der Tipp ist nützlich|El consejo es útil
B2|zufällig|casual|Das war rein zufällig|Fue pura casualidad
B2|umstritten|controvertido|Das Thema ist umstritten|El tema es controvertido
B2|eindeutig|inequívoco|Die Antwort ist eindeutig|La respuesta es inequívoca
B2|nachhaltig|sostenible|Das Projekt ist nachhaltig|El proyecto es sostenible
A0|gelb|amarillo|Die Banane ist gelb|El plátano es amarillo
A0|grün|verde|Der Salat ist grün|La lechuga es verde
A0|schwarz|negro|Der Kaffee ist schwarz|El café es negro
A0|weiß|blanco|Das Hemd ist weiß|La camisa es blanca
A0|braun|marrón|Der Hund ist braun|El perro es marrón
A0|satt|lleno, sin hambre|Ich bin satt|Estoy lleno
A1|offen|abierto|Die Tür ist offen|La puerta está abierta
A1|voll|lleno|Der Bus ist voll|El autobús está lleno
A1|leer|vacío|Die Flasche ist leer|La botella está vacía
A1|dick|gordo, grueso|Das Buch ist dick|El libro es gordo
A1|dünn|delgado, fino|Das Papier ist dünn|El papel es fino
A1|lang|largo|Der Film ist lang|La película es larga
A1|kurz|corto|Der Rock ist kurz|La falda es corta
A1|süß|dulce, mono|Der Kuchen ist süß|El pastel es dulce
A1|scharf|picante, afilado|Die Soße ist scharf|La salsa es picante
A2|nass|mojado|Die Schuhe sind nass|Los zapatos están mojados
A2|trocken|seco|Das Handtuch ist trocken|La toalla está seca
A2|hell|claro, luminoso|Die Wohnung ist hell|El piso es luminoso
A2|dunkel|oscuro|Es ist schon dunkel|Ya es de noche
A2|stark|fuerte|Der Wind ist stark|El viento es fuerte
A2|schwach|débil, flojo|Der Kaffee ist schwach|El café está flojo
A2|pünktlich|puntual|Der Zug ist pünktlich|El tren es puntual
A2|fleißig|trabajador|Du bist aber fleißig!|¡Qué trabajador eres!
A2|faul|vago, perezoso|Heute bin ich faul|Hoy estoy vago
A2|lustig|gracioso|Der Film ist lustig|La película es graciosa
A2|bequem|cómodo|Das Sofa ist bequem|El sofá es cómodo
B1|höflich|educado|Sei bitte höflich|Sé educado, por favor
B1|ehrlich|sincero|Sei ehrlich!|¡Sé sincero!
B1|neugierig|curioso|Das Kind ist neugierig|El niño es curioso
B1|geduldig|paciente|Die Lehrerin ist geduldig|La profesora es paciente
B1|notwendig|necesario|Das ist nicht notwendig|No es necesario
B1|gewöhnlich|habitual, corriente|Ein ganz gewöhnlicher Tag|Un día de lo más corriente
B2|angemessen|adecuado|Der Preis ist angemessen|El precio es adecuado
B2|vielfältig|variado|Das Angebot ist vielfältig|La oferta es variada
B2|glaubwürdig|creíble|Der Zeuge ist glaubwürdig|El testigo es creíble
B2|gründlich|minucioso|Er arbeitet gründlich|Trabaja a conciencia
`);
const DETERMINERS = parseWords(`
A0|der|el, con masculinos|der Kaffee|el café
A0|die|la, los, las|die Sonne|el sol
A0|das|el, la, con neutros|das Haus|la casa
A0|ein|un, con masculinos y neutros|ein Haus|una casa
A0|eine|una, con femeninos|eine Frau|una mujer
A0|mein|mi, con masculinos y neutros|mein Name|mi nombre
A0|dein|tu, con masculinos y neutros|dein Buch|tu libro
A0|kein|ningún, no… ningún|Ich habe kein Geld|No tengo dinero
A1|den|el, como complemento directo|Ich sehe den Zug|Veo el tren
A1|sein|su, de él|sein Auto|su coche, de él
A1|ihr|su, de ella o de ellos|ihr Auto|su coche, de ella
A1|unser|nuestro|unser Haus|nuestra casa
A1|euer|vuestro|euer Hund|vuestro perro
A1|dieser|este|dieser Mann|este hombre
A1|viele|muchos, muchas|viele Leute|mucha gente
A1|alle|todos, todas|alle Kinder|todos los niños
A2|dem|al, con dativo|mit dem Bus|en autobús
A2|jeder|cada, masculino|jeder Tag|cada día
A2|wenig|poco|wenig Zeit|poco tiempo
A2|einige|algunos, algunas|einige Fragen|algunas preguntas
A2|welcher|qué, cuál|Welcher Bus fährt?|¿Qué autobús va?
B1|mehrere|varios, varias|mehrere Tage|varios días
B1|beide|ambos, los dos|beide Brüder|los dos hermanos
B1|solche|tales, así|solche Leute|gente así
B2|des|del, con genitivo|am Ende des Jahres|al final del año
B2|jeglicher|cualquier, todo tipo de|jeglicher Zweifel|cualquier duda
B2|sämtliche|la totalidad de|sämtliche Unterlagen|la totalidad de los papeles
B1|irgendein|algún, cualquiera|irgendein Buch|un libro cualquiera
B1|solcher|semejante|ein solcher Fehler|un error semejante
B2|derselbe|el mismo|derselbe Mann|el mismo hombre
`);
const PRONOUNS = parseWords(`
A0|ich|yo|Ich bin Ana|Yo soy Ana
A0|du|tú|Du bist nett|Eres simpático
A0|er|él|Er kommt|Viene él
A0|sie|ella, ellos|Sie wohnt hier|Ella vive aquí
A0|es|ello, impersonal|Es regnet|Llueve
A0|wir|nosotros|Wir essen|Comemos
A0|Sie|usted, ustedes, con mayúscula|Sind Sie Herr Weber?|¿Es usted el señor Weber?
A0|wer|quién|Wer ist das?|¿Quién es?
A0|was|qué|Was ist das?|¿Qué es eso?
A1|ihr|vosotros|Kommt ihr?|¿Venís?
A1|mich|me, a mí|Er sieht mich|Me ve
A1|dich|te, a ti|Ich liebe dich|Te quiero
A1|ihn|lo, a él|Ich kenne ihn|Lo conozco
A1|uns|nos|Sie besucht uns|Nos visita
A1|euch|os|Ich höre euch|Os oigo
A1|man|uno, se|Man darf hier parken|Aquí se puede aparcar
A1|etwas|algo|Möchtest du etwas?|¿Quieres algo?
A1|nichts|nada|Ich sehe nichts|No veo nada
A2|mir|me, con dativo|Hilf mir!|¡Ayúdame!
A2|dir|te, con dativo|Ich gebe dir das Buch|Te doy el libro
A2|ihm|le, a él|Ich danke ihm|Le doy las gracias
A2|ihnen|les, a ellos|Ich helfe ihnen|Les ayudo
A2|jemand|alguien|Ist da jemand?|¿Hay alguien?
A2|niemand|nadie|Niemand ist da|No hay nadie
A2|sich|se|Er wäscht sich|Se lava
B1|einander|el uno al otro|Wir helfen einander|Nos ayudamos el uno al otro
B1|selbst|mismo|Ich mache es selbst|Lo hago yo mismo
B1|dessen|cuyo, masculino|Der Mann, dessen Auto brennt|El hombre cuyo coche arde
B1|womit|con qué|Womit schreibst du?|¿Con qué escribes?
B2|derjenige|aquel, el|Derjenige, der fragt, lernt|El que pregunta aprende
B2|meinesgleichen|la gente como yo|Hier bin ich unter meinesgleichen|Aquí estoy entre gente como yo
B2|irgendjemand|alguien, quien sea|Irgendjemand muss es tun|Alguien tiene que hacerlo
A2|alles|todo|Alles ist fertig|Todo está listo
B1|irgendwas|algo, lo que sea|Sag irgendwas!|¡Di algo!
B2|jener|aquel|dieser und jener|este y aquel
`);
const ADVERBS = parseWords(`
A0|heute|hoy|Heute ist Montag|Hoy es lunes
A0|morgen|mañana|Bis morgen!|¡Hasta mañana!
A0|hier|aquí|Ich wohne hier|Vivo aquí
A0|da|ahí|Da ist der Bus|Ahí está el autobús
A0|jetzt|ahora|Ich komme jetzt|Voy ahora
A0|sehr|muy|Sehr gut!|¡Muy bien!
A0|auch|también|Ich auch|Yo también
A0|nicht|no, con verbos|Ich komme nicht|No vengo
A1|gestern|ayer|Gestern war ich krank|Ayer estuve enfermo
A1|immer|siempre|Er ist immer müde|Siempre está cansado
A1|nie|nunca|Ich rauche nie|No fumo nunca
A1|oft|a menudo|Ich koche oft|Cocino a menudo
A1|links|a la izquierda|Gehen Sie links|Vaya a la izquierda
A1|rechts|a la derecha|Das Bad ist rechts|El baño está a la derecha
A1|gern|con gusto|Ich lese gern|Me gusta leer
A1|dann|entonces, luego|Dann gehen wir|Luego nos vamos
A1|schon|ya|Bist du schon da?|¿Ya estás ahí?
A1|noch|todavía|Ich bin noch hier|Todavía estoy aquí
A1|zusammen|juntos|Wir essen zusammen|Comemos juntos
A2|vielleicht|quizá|Vielleicht komme ich|Quizá venga
A2|manchmal|a veces|Manchmal koche ich|A veces cocino
A2|bald|pronto|Bis bald!|¡Hasta pronto!
A2|draußen|fuera|Es ist kalt draußen|Fuera hace frío
A2|leider|por desgracia|Leider nicht|Por desgracia, no
A2|fast|casi|Ich bin fast fertig|Casi he terminado
A2|wieder|otra vez|Er ist wieder da|Está aquí otra vez
B1|eigentlich|en realidad|Eigentlich wollte ich gehen|En realidad quería irme
B1|wahrscheinlich|probablemente|Wahrscheinlich regnet es|Probablemente llueva
B1|trotzdem|aun así|Ich gehe trotzdem|Voy aun así
B1|deshalb|por eso|Deshalb bin ich hier|Por eso estoy aquí
B1|ziemlich|bastante|Das ist ziemlich teuer|Es bastante caro
B2|allerdings|eso sí, sin embargo|Es ist gut, allerdings teuer|Es bueno; eso sí, caro
B2|ohnehin|de todas formas|Ich muss ohnehin hin|Tengo que ir de todas formas
B2|keineswegs|en absoluto|Das ist keineswegs sicher|No es seguro en absoluto
B2|inzwischen|entretanto|Inzwischen geht es besser|Entretanto va mejor
A0|dort|allí|Der Bus ist dort|El autobús está allí
A1|oben|arriba|Das Bad ist oben|El baño está arriba
A1|unten|abajo|Ich warte unten|Espero abajo
A1|drinnen|dentro|Drinnen ist es warm|Dentro hace calor
A1|geradeaus|todo recto|Gehen Sie geradeaus|Vaya todo recto
A1|selten|rara vez|Er ruft selten an|Llama rara vez
A1|allein|solo|Ich wohne allein|Vivo solo
A2|plötzlich|de repente|Plötzlich war es dunkel|De repente se hizo de noche
A2|endlich|por fin|Endlich Wochenende!|¡Por fin es fin de semana!
A2|ungefähr|más o menos|Ungefähr zehn Euro|Unos diez euros
A2|zuerst|primero|Zuerst esse ich|Primero como
A2|überall|en todas partes|Überall liegt Schnee|Hay nieve por todas partes
A2|vorgestern|anteayer|Vorgestern war Montag|Anteayer fue lunes
A2|übermorgen|pasado mañana|Übermorgen habe ich frei|Pasado mañana libro
B1|hoffentlich|ojalá, espero que|Hoffentlich regnet es nicht|Espero que no llueva
B1|außerdem|además|Außerdem ist es billig|Además, es barato
B1|sogar|incluso|Sogar mein Opa tanzt|Baila hasta mi abuelo
B2|gewissermaßen|en cierto modo|Er ist gewissermaßen der Chef|En cierto modo es el jefe
`);
const PREPOSITIONS = parseWords(`
A0|in|en, dentro de|Ich wohne in Bonn|Vivo en Bonn
A0|aus|de, procedencia|Ich komme aus Peru|Soy de Perú
A0|mit|con|Tee mit Milch|Té con leche
A0|ohne|sin|Kaffee ohne Zucker|Café sin azúcar
A0|von|de|ein Freund von mir|un amigo mío
A1|nach|a, hacia; después de|Ich fahre nach Wien|Voy a Viena
A1|zu|a, hacia alguien o algo|Ich gehe zu Ana|Voy a casa de Ana
A1|für|para, por|Das ist für dich|Es para ti
A1|auf|sobre, encima de|auf dem Tisch|sobre la mesa
A1|unter|debajo de|unter dem Bett|debajo de la cama
A1|neben|al lado de|neben der Bank|al lado del banco
A1|um|a, con horas; alrededor de|um acht Uhr|a las ocho
A1|bis|hasta|bis Montag|hasta el lunes
A1|vor|delante de; antes de; hace|vor dem Haus|delante de la casa
A1|hinter|detrás de|hinter der Tür|detrás de la puerta
A2|seit|desde, desde hace|seit gestern|desde ayer
A2|bei|en casa de, junto a|Ich bin bei Ana|Estoy en casa de Ana
A2|durch|por, a través de|durch den Park|por el parque
A2|gegen|contra|gegen die Wand|contra la pared
A2|zwischen|entre dos|zwischen uns|entre nosotros
A2|über|por encima de; sobre un tema|über Politik reden|hablar de política
A2|während|durante|während der Woche|durante la semana
B1|wegen|a causa de|wegen des Regens|a causa de la lluvia
B1|trotz|a pesar de|trotz der Kälte|a pesar del frío
B1|außer|excepto|alle außer mir|todos excepto yo
B1|statt|en lugar de|Tee statt Kaffee|té en lugar de café
B1|innerhalb|dentro de un plazo|innerhalb einer Woche|en el plazo de una semana
B2|laut|según|laut Gesetz|según la ley
B2|aufgrund|debido a|aufgrund des Streiks|debido a la huelga
B2|hinsichtlich|respecto a|hinsichtlich der Kosten|respecto a los costes
B2|mithilfe|mediante, con ayuda de|mithilfe einer App|con ayuda de una app
A2|gegenüber|enfrente de|gegenüber der Schule|enfrente del colegio
B2|anhand|a partir de, mediante|anhand eines Beispiels|mediante un ejemplo
`);
const CONJUNCTIONS = parseWords(`
A0|und|y|Brot und Käse|pan y queso
A0|oder|o|Tee oder Kaffee?|¿Té o café?
A0|aber|pero|klein, aber schön|pequeño pero bonito
A1|denn|pues, porque|Ich bleibe, denn ich bin müde|Me quedo, porque estoy cansado
A1|wenn|si, cuando|Komm, wenn du willst|Ven si quieres
A1|sondern|sino|nicht rot, sondern blau|no rojo, sino azul
A2|weil|porque|Ich gehe, weil es spät ist|Me voy porque es tarde
A2|dass|que|Ich weiß, dass du kommst|Sé que vienes
A2|ob|si, en dudas|Ich weiß nicht, ob er kommt|No sé si viene
A2|als|cuando, en el pasado|Als ich klein war|Cuando era pequeño
B1|obwohl|aunque|Ich gehe, obwohl es regnet|Voy aunque llueve
B1|damit|para que|Ich rufe an, damit du es weißt|Llamo para que lo sepas
B1|bevor|antes de que|bevor du gehst|antes de que te vayas
B1|nachdem|después de que|nachdem er gegessen hatte|después de haber comido
B1|sobald|en cuanto|Ruf an, sobald du da bist|Llama en cuanto llegues
B1|entweder … oder|o… o…|entweder heute oder morgen|o hoy o mañana
B2|sofern|siempre que|sofern es möglich ist|siempre que sea posible
B2|indem|cuando expresa el modo: haciendo|Man lernt, indem man spricht|Se aprende hablando
B2|sodass|de modo que|Es war laut, sodass ich ging|Había ruido, de modo que me fui
B2|weder … noch|ni… ni…|weder warm noch kalt|ni caliente ni frío
B2|zumal|sobre todo porque|Ich bleibe, zumal es regnet|Me quedo, sobre todo porque llueve
B1|während|mientras|während ich koche|mientras cocino
B1|solange|mientras, tanto tiempo como|solange es regnet|mientras llueva
`);
const INTERJECTIONS = parseWords(`
A0|hallo|hola|Hallo, Eva!|¡Hola, Eva!
A0|ja|sí|Ja, gern!|¡Sí, con gusto!
A0|nein|no|Nein, danke|No, gracias
A0|bitte|por favor|Einen Tee, bitte|Un té, por favor
A0|prost|¡salud!, al brindar|Prost, auf Ana!|¡Salud, por Ana!
A0|danke|gracias|Danke, Tom!|¡Gracias, Tom!
A1|aua|¡ay!, de dolor|Aua, mein Fuß!|¡Ay, mi pie!
A1|okay|vale|Okay, bis gleich|Vale, hasta ahora
A1|igitt|¡puaj!|Igitt, eine Spinne!|¡Puaj, una araña!
A1|hurra|¡hurra!|Hurra, Ferien!|¡Hurra, vacaciones!
A1|tschüss|adiós|Tschüss, Mama!|¡Adiós, mamá!
A1|ach so|ah, ya entiendo|Ach so, danke!|¡Ah, ya entiendo, gracias!
A2|hoppla|¡uy!, al tropezar|Hoppla, Vorsicht!|¡Uy, cuidado!
A2|na ja|bueno, más o menos|Na ja, es geht|Bueno, más o menos
A2|genau|exacto|Genau, das meine ich|Exacto, eso digo
A2|schade|¡qué pena!|Schade, er ist weg|Qué pena, se ha ido
A2|wow|¡guau!|Wow, wie schön!|¡Guau, qué bonito!
B1|Mensch|¡hombre!, sorpresa o enfado|Mensch, pass auf!|¡Hombre, ten cuidado!
B1|tja|en fin, qué se le va a hacer|Tja, so ist das Leben|En fin, así es la vida
B1|los|¡venga, vamos!|Los, der Bus kommt!|¡Venga, que viene el autobús!
B1|Mist|¡jolín!, fastidio|Mist, mein Schlüssel!|¡Jolín, mi llave!
B2|von wegen|¡qué va!|Von wegen, er lügt!|¡Qué va, miente!
B2|meine Güte|¡madre mía!|Meine Güte, wie teuer!|¡Madre mía, qué caro!
B2|na also|¿ves?, por fin|Na also, es geht doch!|¿Ves? ¡Sí que funciona!
B2|ach was|¡anda ya!|Ach was, das stimmt nicht|¡Anda ya, eso no es verdad!
A1|achtung|¡cuidado!|Achtung, Stufe!|¡Cuidado, escalón!
A1|super|¡genial!|Super, danke!|¡Genial, gracias!
`);

const all = themed(VOCAB_UNITS);
const isNoun = (w: Word) => /^(der|die|das) /.test(w.nl);

/** Los verbos no están aquí: tienen su propia lista con todas las formas. */
export const WORDS_BY_CLASS: Record<Exclude<WordClass, 'verbo'>, Word[]> = {
  sustantivo: mergeWords(NOUNS, all.filter(isNoun)),
  adjetivo: mergeWords(ADJECTIVES, all.filter((w) => !isNoun(w))),
  determinante: DETERMINERS,
  pronombre: PRONOUNS,
  adverbio: ADVERBS,
  'preposición': PREPOSITIONS,
  'conjunción': CONJUNCTIONS,
  'interjección': INTERJECTIONS,
};
