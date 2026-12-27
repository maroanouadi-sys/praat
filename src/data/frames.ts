import type { Level } from '../lib/levels.ts';

/** Una estructura con un hueco {x}: cambiando la pieza se construyen frases propias. */
export type Frame = { id: string; level: Level; nl: string; es: string; tip: string; slots: [nl: string, es: string][] };

const f = (id: string, level: Level, nl: string, es: string, tip: string, slots: string): Frame => ({
  id, level, nl, es, tip,
  slots: slots.split(';').map((s) => s.split('|').map((x) => x.trim()) as [string, string]),
});

export const FRAMES: Frame[] = [
  f('f-quiero', 'A0', 'Ik wil graag {x}', 'Quiero {x}, por favor', '«Ik wil graag» + lo que quieres. Vale en cualquier tienda o bar.',
    'koffie|café; thee|té; een glas water|un vaso de agua; een broodje kaas|un bocadillo de queso; een biertje|una cerveza; de rekening|la cuenta'),
  f('f-donde', 'A0', 'Waar is {x}?', '¿Dónde está {x}?', 'Waar + is + lo que buscas. «Is» vale para ser y para estar.',
    'de wc|el baño; het station|la estación; de supermarkt|el supermercado; de bushalte|la parada de autobús; mijn jas|mi abrigo; de ingang|la entrada'),
  f('f-notengo', 'A0', 'Ik heb geen {x}', 'No tengo {x}', '«Geen» niega un nombre sin artículo: no digas «niet».',
    'tijd|tiempo; geld|dinero; honger|hambre; kinderen|hijos; auto|coche; fiets|bici'),
  f('f-voy', 'A0', 'Ik ga naar {x}', 'Voy {x}', 'Ir a un sitio es «gaan naar».',
    'huis|a casa; school|al colegio; mijn werk|al trabajo; de markt|al mercado; Spanje|a España; de dokter|al médico'),

  f('f-planes', 'A1', 'Zullen we {x}?', '¿{x}?', '«Zullen we» propone un plan. El otro verbo va al final, en infinitivo.',
    'koffie drinken|Tomamos un café; naar het park gaan|Vamos al parque; samen eten|Comemos juntos; een film kijken|Vemos una película; naar huis gaan|Nos vamos a casa; even pauzeren|Hacemos una pausa'),
  f('f-manana', 'A1', 'Morgen {x}', 'Mañana {x}', 'Si empiezas por «morgen», el verbo va justo detrás y luego «ik».',
    'werk ik thuis|trabajo en casa; ga ik naar Utrecht|voy a Utrecht; heb ik vrij|libro; kook ik|cocino yo; bel ik je|te llamo; kom ik later|llego más tarde'),
  f('f-tengoque', 'A1', 'Ik moet {x}', 'Tengo que {x}', '«Moeten» + infinitivo al final, sin traducir el «que».',
    'werken|trabajar; boodschappen doen|hacer la compra; de trein halen|coger el tren; mijn moeder bellen|llamar a mi madre; vroeg opstaan|madrugar; Nederlands leren|aprender neerlandés'),
  f('f-megusta', 'A1', 'Ik {x} graag', 'Me gusta {x}', 'Para actividades: verbo conjugado + «graag».',
    'zwem|nadar; kook|cocinar; dans|bailar; reis|viajar; lees|leer; fiets|ir en bici'),

  f('f-ayerheb', 'A2', 'Gisteren heb ik {x}', 'Ayer {x}', 'Al hablar, «ayer hice» se dice con hebben + participio al final.',
    'tot laat gewerkt|trabajé hasta tarde; mijn oma gebeld|llamé a mi abuela; een fiets gekocht|compré una bici; goed geslapen|dormí bien; paella gemaakt|hice paella; veel Nederlands gesproken|hablé mucho neerlandés'),
  f('f-ayerben', 'A2', 'Gisteren ben ik {x}', 'Ayer {x}', 'Moverse a un sitio, quedarse o cambiar de estado: con «zijn».',
    'thuisgebleven|me quedé en casa; naar Den Haag gegaan|fui a La Haya; laat opgestaan|me levanté tarde; te laat gekomen|llegué tarde; met de fiets gevallen|me caí con la bici; vroeg vertrokken|salí temprano'),
  f('f-omdat', 'A2', 'Ik bel je omdat {x}', 'Te llamo porque {x}', 'Después de «omdat», el verbo se va al final.',
    'ik me niet lekker voel|no me encuentro bien; ik je hulp nodig heb|necesito tu ayuda; de trein niet rijdt|el tren no circula; ik later kom|llego más tarde; ik een vraag heb|tengo una pregunta; het morgen niet lukt|mañana no puede ser'),
  f('f-antes', 'A2', 'Vroeger {x}', 'Antes {x}', 'Costumbres del pasado: imperfectum. «Vroeger» primero, verbo segundo.',
    'woonde ik in een dorp|vivía en un pueblo; rookte ik|fumaba; had ik geen auto|no tenía coche; werkte ik in Spanje|trabajaba en España; sprak ik geen Nederlands|no hablaba neerlandés; speelden we op straat|jugábamos en la calle'),

  f('f-creoque', 'B1', 'Ik vind dat {x}', 'Creo que {x}', 'Opinión: «ik vind dat» + frase con el verbo al final.',
    'je te hard werkt|trabajas demasiado; het te lang duurt|tarda demasiado; we moeten wachten|debemos esperar; dit beter is|esto es mejor; hij het goed doet|él lo hace bien; iedereen moet helpen|todos deben ayudar'),
  f('f-hipotesis', 'B1', 'Als ik rijk was, zou ik {x}', 'Si fuera rico, {x}', 'Als + pasado; después «zou ik» y el infinitivo al final.',
    'veel reizen|viajaría mucho; stoppen met werken|dejaría de trabajar; een huis kopen|compraría una casa; mijn familie helpen|ayudaría a mi familia; aan zee wonen|viviría junto al mar; minder klagen|me quejaría menos'),
  f('f-intento', 'B1', 'Ik probeer {x}', 'Intento {x}', '«Proberen» pide «te» delante del infinitivo.',
    'elke dag te oefenen|practicar cada día; minder te roken|fumar menos; op tijd te komen|llegar a tiempo; gezond te eten|comer sano; beter te luisteren|escuchar mejor; iedereen te verstaan|entender a todo el mundo'),
  f('f-aquise', 'B1', 'Hier wordt {x}', 'Aquí {x}', 'El «se» impersonal: wordt + participio al final.',
    'Spaans gesproken|se habla español; hard gewerkt|se trabaja mucho; niet gerookt|no se fuma; lekker gekookt|se cocina bien; veel gelachen|se ríe mucho; alles gerepareerd|se repara todo'),

  f('f-deberia', 'B2', 'Ik had {x}', 'Debería haber {x}', 'Reproche: had + moeten + infinitivo. No se usa el participio.',
    'eerder moeten bellen|llamado antes; beter moeten luisteren|escuchado mejor; meer moeten oefenen|practicado más; minder moeten uitgeven|gastado menos; op tijd moeten vertrekken|salido a tiempo; om hulp moeten vragen|pedido ayuda'),
  f('f-cuanto', 'B2', 'Hoe {x}', 'Cuanto {x}', 'Hoe + comparativo en las dos mitades, y el verbo al final.',
    'meer je oefent, hoe makkelijker het wordt|más practicas, más fácil es; sneller je praat, hoe minder ik begrijp|más rápido hablas, menos entiendo; eerder we vertrekken, hoe beter het is|antes salgamos, mejor; langer ik hier woon, hoe leuker ik het vind|más tiempo vivo aquí, más me gusta; minder je slaapt, hoe slechter je werkt|menos duermes, peor trabajas; ouder ik word, hoe rustiger ik ben|mayor me hago, más tranquilo soy'),
  f('f-aunque', 'B2', 'Hoewel {x}, ga ik door', 'Aunque {x}, sigo adelante', 'Hoewel manda el verbo al final; la segunda parte empieza por el verbo.',
    'het moeilijk is|es difícil; het laat is|es tarde; niemand me helpt|nadie me ayuda; het regent|llueve; ik fouten maak|cometo errores; het veel tijd kost|lleva mucho tiempo'),
  f('f-hayque', 'B2', 'Dit moet {x} worden', 'Esto hay que {x}', 'Moet + participio + worden: lo que hay que hacer, sin decir quién.',
    'opgelost|resolverlo; vandaag betaald|pagarlo hoy; beter uitgelegd|explicarlo mejor; opnieuw gedaan|hacerlo de nuevo; goed voorbereid|prepararlo bien; in het Nederlands geschreven|escribirlo en neerlandés'),
];
