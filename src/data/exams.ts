import type { Level } from '../lib/levels.ts';

/** La primera opción es la correcta; se barajan al mostrarlas. */
export type Choice = { ask: string; options: [string, string, string]; why: string };
export type Open = { ask: string; es: string; model: string };
export type Official = { label: string; url: string };
export type Exam = {
  level: Level;
  reading: { title: string; text: string; qs: Choice[] }[];
  listening: { text: string; q: Choice }[];
  speaking: Open[];
  writing: Open[];
  /** Qué examen real corresponde a este nivel. */
  about: string;
  official: Official[];
};

const c = (ask: string, right: string, a: string, b: string, why: string): Choice => ({ ask, options: [right, a, b], why });
const o = (ask: string, es: string, model: string): Open => ({ ask, es, model });

const DUO = 'https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/';
const duo = (part: string, ids: string[]): Official[] => ids.map((id, i) => ({ label: `${part} ${i + 1}`, url: DUO + id }));
const NT2: Official[] = [
  { label: 'Exámenes de práctica oficiales', url: 'https://oefenexamensnt2.nl' },
  { label: 'Cómo es el examen, parte por parte', url: 'https://www.staatsexamensnt2.nl/voorbereiden/hoe-ziet-het-examen-eruit' },
];

/**
 * Simulacros propios. No copian preguntas oficiales: esos textos llevan derechos de autor,
 * así que los exámenes reales se enlazan en `official`.
 */
export const EXAMS: Exam[] = [
  {
    level: 'A0',
    about: 'No existe un examen oficial de A0: el primero es el de A1. Este simulacro comprueba que tienes la base.',
    official: [],
    reading: [
      {
        title: 'Een bericht', text: 'Hallo! Ik ben Lucía. Ik kom uit Spanje en ik woon in Utrecht. Ik ben dertig jaar. Ik spreek Spaans en een beetje Nederlands.',
        qs: [
          c('¿Dónde vive Lucía?', 'En Utrecht', 'En España', 'En Ámsterdam', '«Ik woon in Utrecht». «Ik kom uit Spanje» dice de dónde es.'),
          c('¿Cuántos años tiene?', '30', '13', '3', 'Dertig es 30; dertien es 13.'),
          c('¿Cuánto neerlandés habla?', 'Un poco', 'Nada', 'Muy bien', '«Een beetje» es «un poco».'),
        ],
      },
      {
        title: 'Boodschappen', text: 'Brood, melk, zes eieren, appels en kaas. Geen vlees!',
        qs: [
          c('¿Qué NO hay que comprar?', 'Carne', 'Queso', 'Leche', '«Geen vlees»: nada de carne.'),
          c('¿Cuántos huevos hacen falta?', 'Seis', 'Siete', 'Dos', 'Zes es 6; zeven es 7.'),
        ],
      },
      {
        title: 'Bakkerij Jansen', text: 'Open: maandag tot en met zaterdag, van 8.00 tot 17.00 uur.\nZondag gesloten.',
        qs: [
          c('¿Qué día está cerrada?', 'El domingo', 'El sábado', 'El lunes', 'Zondag es domingo y gesloten, cerrado.'),
          c('¿Qué vende esta tienda?', 'Pan', 'Ropa', 'Pescado', 'Una bakkerij es una panadería.'),
          c('¿A qué hora abre?', 'A las ocho', 'A las cinco', 'A las diez', '«Van 8.00 tot 17.00 uur»: de ocho a cinco.'),
        ],
      },
    ],
    listening: [
      { text: 'Goedemorgen! Ik heet Tom.', q: c('¿Cuándo saluda Tom?', 'Por la mañana', 'Por la tarde', 'Por la noche', 'Goedemorgen es «buenos días», por la mañana.') },
      { text: 'Een koffie en een water, alsjeblieft.', q: c('¿Qué pide?', 'Un café y un agua', 'Un té y un agua', 'Dos cafés', 'Koffie es café y water, agua.') },
      { text: 'Dat is vijf euro, alstublieft.', q: c('¿Cuánto cuesta?', '5 euros', '15 euros', '4 euros', 'Vijf es 5; vijftien es 15.') },
      { text: 'Vandaag is het dinsdag. Morgen is het woensdag.', q: c('¿Qué día es hoy?', 'Martes', 'Miércoles', 'Jueves', 'Dinsdag es martes. Miércoles es mañana.') },
      { text: 'Sorry, ik begrijp het niet. Kunt u dat herhalen?', q: c('¿Qué quiere esta persona?', 'Que se lo repitan', 'Pagar', 'Irse a casa', 'Herhalen es repetir.') },
    ],
    speaking: [
      o('Hoe heet je?', '¿Cómo te llamas?', 'Ik heet Ana.'),
      o('Waar kom je vandaan?', '¿De dónde eres?', 'Ik kom uit Spanje.'),
      o('Waar woon je?', '¿Dónde vives?', 'Ik woon in Rotterdam.'),
      o('Hoe gaat het met je?', '¿Cómo estás?', 'Goed, dank je. En met jou?'),
      o('Wat wil je drinken?', '¿Qué quieres beber?', 'Een thee, alsjeblieft.'),
    ],
    writing: [
      o('Preséntate en dos frases: di tu nombre y de dónde vienes.', 'Nombre y procedencia.', 'Hallo, ik heet Ana. Ik kom uit Spanje.'),
      o('Escribe una lista de la compra con cuatro cosas.', 'Cuatro alimentos.', 'Brood, melk, appels en kaas.'),
    ],
  },
  {
    level: 'A1',
    about: 'El examen oficial de A1 es el «basisexamen inburgering», que se hace en embajadas y consulados. Su lectura tiene 19 preguntas en 35 minutos y la parte hablada, 22 en 30 minutos.',
    official: [
      { label: 'Exámenes de práctica de A1', url: 'https://www.naarnederland.nl/oefenexamens-maken' },
      { label: 'Todas las preguntas reales de hablar', url: 'https://www.naarnederland.nl/documenten/2026/examens/spreken-a1-maart-2024' },
    ],
    reading: [
      {
        title: 'Bericht van Karin', text: 'Hoi Marta,\nZaterdag ben ik jarig. Ik geef een feest bij mij thuis. Kom je ook? Het begint om half acht. Je hoeft niets mee te nemen.\nGroetjes, Karin',
        qs: [
          c('Waarom geeft Karin een feest?', 'Ze is jarig', 'Ze heeft een nieuw huis', 'Ze gaat trouwen', '«Ik ben jarig»: es su cumpleaños.'),
          c('Hoe laat begint het feest?', 'Om 19.30 uur', 'Om 20.30 uur', 'Om 20.00 uur', '«Half acht» es media hora antes de las ocho.'),
          c('Wat moet Marta meenemen?', 'Niets', 'Een taart', 'Drinken', '«Je hoeft niets mee te nemen»: no hace falta que lleves nada.'),
        ],
      },
      {
        title: 'Te huur', text: 'Kamer te huur in Leiden. 18 m², tweede verdieping. € 550 per maand, met gas, water en licht. Geen huisdieren. Bel na 18.00 uur.',
        qs: [
          c('Wat mag niet in de kamer?', 'Een hond hebben', 'Koken', 'Muziek luisteren', '«Geen huisdieren»: no se admiten mascotas.'),
          c('Wanneer kun je bellen?', "'s Avonds", "'s Ochtends", "'s Middags", '«Na 18.00 uur»: a partir de las seis de la tarde.'),
        ],
      },
      {
        title: 'Bij de dokter', text: 'De huisarts is vandaag ziek. Uw afspraak gaat niet door. Maak een nieuwe afspraak via 071-555 01 23. Hebt u snel hulp nodig? Ga dan naar dokter De Wit, Kerkstraat 8.',
        qs: [
          c('Wat is het probleem?', 'De huisarts is er niet', 'De telefoon is kapot', 'De patiënt is te laat', '«Is vandaag ziek»: hoy está enfermo.'),
          c('Wat betekent «Uw afspraak gaat niet door»?', 'De afspraak is afgezegd', 'De afspraak is later vandaag', 'De afspraak is bij u thuis', '«Niet doorgaan» es cancelarse.'),
          c('U hebt nú hulp nodig. Wat doet u?', 'Naar de Kerkstraat gaan', 'Een brief schrijven', 'Tot morgen wachten', 'Para una urgencia, el doctor De Wit, en Kerkstraat 8.'),
        ],
      },
    ],
    listening: [
      { text: 'De trein naar Amsterdam vertrekt niet van spoor vier, maar van spoor zeven.', q: c('Van welk spoor vertrekt de trein?', 'Spoor 7', 'Spoor 4', 'Spoor 5', '«Niet van vier, maar van zeven»: no del 4, sino del 7.') },
      { text: 'Ga hier rechtdoor en dan de tweede straat links. De supermarkt is naast de bank.', q: c('Waar is de supermarkt?', 'Naast de bank', 'Tegenover de bank', 'Achter de kerk', 'Naast es «al lado de».') },
      { text: 'Hoi, met Peter. Ik kom tien minuten later, want de bus is te laat.', q: c('Waarom komt Peter later?', 'De bus is te laat', 'Hij is ziek', 'Hij moet werken', '«Want» da el motivo: el autobús llega tarde.') },
      { text: 'De appels zijn vandaag in de aanbieding: twee kilo voor drie euro.', q: c('Hoeveel kosten twee kilo appels?', '3 euro', '2 euro', '6 euro', 'Dos kilos por tres euros. «In de aanbieding» es «de oferta».') },
      { text: 'Ik werk op maandag, dinsdag en donderdag. Op woensdag ben ik vrij.', q: c('Wanneer werkt deze persoon niet?', 'Op woensdag', 'Op dinsdag', 'Op donderdag', '«Ik ben vrij»: libro, no trabajo.') },
    ],
    speaking: [
      o('Hoe ziet uw familie eruit?', '¿Cómo es su familia?', 'Ik heb een man en twee kinderen.'),
      o('Wat eet u meestal als ontbijt?', '¿Qué suele desayunar?', 'Ik eet brood met kaas en ik drink koffie.'),
      o('Hoe gaat u naar de supermarkt?', '¿Cómo va al supermercado?', 'Ik ga met de fiets.'),
      o('Maak de zin af: Marta heeft geen melk meer. Ze gaat …', 'Termina la frase: a Marta no le queda leche. Va…', 'Ze gaat naar de supermarkt.'),
      o('Maak de zin af: Het regent hard. Ik neem …', 'Termina la frase: llueve mucho. Cojo…', 'Ik neem de bus.'),
    ],
    writing: [
      o('Karin nodigt je uit voor haar feest op zaterdag. Schrijf een kort antwoord: je komt, en je vraagt wat je kunt meenemen.', 'Karin te invita el sábado. Di que vas y pregunta qué puedes llevar.', 'Hoi Karin, leuk! Ik kom graag. Wat kan ik meenemen? Tot zaterdag!'),
      o('Vul in: voornaam, land, beroep. Schrijf hele zinnen.', 'Nombre, país y profesión, con frases completas.', 'Mijn voornaam is Marta. Ik kom uit Spanje. Ik ben kok.'),
    ],
  },
  {
    level: 'A2',
    about: 'El examen oficial es el «inburgeringsexamen» A2, de DUO. Tiene cuatro partes de idioma: leer (65 minutos), escuchar (45), escribir (40) y hablar (35). Hay otra sobre la sociedad neerlandesa. Los de práctica son gratuitos.',
    official: [
      ...duo('Leer', ['RV5Y', 'JJPV', 'QCA1', '6N1Z']),
      ...duo('Escuchar', ['NCJ5', 'J845', '5QCB']),
      ...duo('Hablar', ['DZ66', 'N94P', 'TKWW']),
      ...[1, 2, 3].map((n) => ({ label: `Escribir ${n} (PDF)`, url: `https://www.inburgeren.nl/images/oefenexamen-schrijven-${n}.pdf` })),
      ...duo('Sociedad', ['VJMM', 'VY2K']),
      { label: 'Página oficial de DUO', url: 'https://www.inburgeren.nl/examen-doen/oefenen.jsp' },
    ],
    reading: [
      {
        title: 'Brief van de gemeente', text: 'Geachte heer Ruiz,\nU bent op 1 maart verhuisd naar de Molenstraat 12. U moet uw nieuwe adres binnen vijf dagen doorgeven. Dat kan via onze website of aan de balie. Voor de balie maakt u eerst een afspraak. Neem uw paspoort en uw huurcontract mee.',
        qs: [
          c('Waarom krijgt meneer Ruiz deze brief?', 'Hij is verhuisd', 'Zijn paspoort is verlopen', 'Hij moet belasting betalen', '«U bent verhuisd»: se ha mudado.'),
          c('Hoe kan hij zijn adres doorgeven?', 'Online of aan de balie', 'Alleen per telefoon', 'Alleen per brief', '«Via onze website of aan de balie».'),
          c('Wat moet hij doen voordat hij naar de balie gaat?', 'Een afspraak maken', 'Een brief schrijven', 'Een pasfoto maken', '«Maakt u eerst een afspraak»: primero hay que pedir cita.'),
        ],
      },
      {
        title: 'In de lift', text: 'Beste bewoners,\nDonderdag wordt de lift gerepareerd. Tussen 9.00 en 15.00 uur kunt u de lift niet gebruiken. Kunt u de trap niet op of af? Bel dan de huismeester. Hij helpt u graag.',
        qs: [
          c('Wat gebeurt er donderdag?', 'De lift wordt gemaakt', 'Er komt een nieuwe trap', 'De huismeester verhuist', '«Wordt gerepareerd» es una pasiva: se repara.'),
          c('Voor wie is het telefoontje naar de huismeester?', 'Voor mensen die niet goed kunnen lopen', 'Voor alle bewoners', 'Voor mensen met een klacht', 'Para quien no puede usar la escalera.'),
        ],
      },
      {
        title: 'E-mail van school', text: 'Beste ouders,\nVolgende week vrijdag gaan de kinderen van groep 5 naar het museum. We vertrekken om 8.45 uur, dus kom op tijd. Geef uw kind een lunch en iets te drinken mee, maar geen geld of telefoon. We zoeken nog twee ouders die mee willen gaan. Interesse? Stuur een mail naar juf Anneke.',
        qs: [
          c('Wat moeten de kinderen meenemen?', 'Eten en drinken', 'Geld voor de lunch', 'Een telefoon', '«Een lunch en iets te drinken». El dinero y el móvil, no.'),
          c('Wat vraagt de school aan de ouders?', 'Of iemand mee wil gaan', 'Of iemand kan rijden', 'Of iemand wil koken', '«We zoeken nog twee ouders die mee willen gaan».'),
          c('Wanneer is het bezoek?', 'Volgende week', 'Morgen', 'Volgende maand', '«Volgende week vrijdag».'),
        ],
      },
    ],
    listening: [
      { text: 'U spreekt met tandartspraktijk Smile. Wij zijn nu gesloten. Hebt u veel pijn? Bel dan de spoeddienst. Voor een afspraak kunt u morgen vanaf acht uur terugbellen.', q: c('U wilt een gewone afspraak maken. Wat doet u?', 'Morgen terugbellen', 'De spoeddienst bellen', 'Een bericht inspreken', 'La «spoeddienst» es solo para urgencias.') },
      { text: 'Dag Sofia, met Henk van het werk. Kun jij morgen de avonddienst doen in plaats van de ochtenddienst? Karim is namelijk ziek. Laat je het me vandaag nog weten?', q: c('Wat vraagt Henk?', 'Of Sofia later kan werken', 'Of Sofia vrij wil nemen', 'Of Sofia Karim wil bellen', 'Turno de tarde «in plaats van» (en lugar de) el de mañana.') },
      { text: 'Dames en heren, door een storing rijden er geen treinen tussen Gouda en Utrecht. Er rijden bussen. Houd rekening met een half uur extra reistijd.', q: c('Hoe kunnen de reizigers nu naar Utrecht?', 'Met de bus', 'Met een andere trein', 'Met een taxi', 'No hay trenes por una avería (storing), pero sí autobuses.') },
      { text: 'Ik heb deze broek gisteren gekocht, maar hij is te klein. Ik heb het bonnetje nog. Ik wil hem graag ruilen voor een maat groter.', q: c('Wat wil de klant?', 'Een grotere broek', 'Zijn geld terug', 'Een andere kleur', 'Ruilen es cambiar; «een maat groter», una talla más.') },
      { text: 'Neem deze pillen drie keer per dag, na het eten. U mag er geen alcohol bij drinken. Komt u over een week terug als het niet beter gaat.', q: c('Wanneer moet de patiënt de pillen nemen?', 'Na het eten', 'Voor het slapen', 'Voor het ontbijt', '«Na het eten»: después de comer.') },
    ],
    speaking: [
      o('Wat hebt u afgelopen weekend gedaan?', '¿Qué hizo el fin de semana pasado?', 'Ik heb met mijn vrienden gegeten en ik ben naar het strand gegaan.'),
      o('U bent ziek en kunt niet werken. U belt uw baas. Wat zegt u?', 'Está enfermo y llama a su jefe. ¿Qué dice?', 'Goedemorgen, met Ana. Ik ben ziek, dus ik kan vandaag niet komen werken.'),
      o('Woont u liever in een stad of in een dorp? Vertel ook waarom.', '¿Prefiere vivir en ciudad o en un pueblo? ¿Por qué?', 'Ik woon liever in een stad, omdat er veel te doen is.'),
      o('Uw buren maken veel lawaai. Wat zegt u tegen ze?', 'Sus vecinos hacen mucho ruido. ¿Qué les dice?', 'Sorry, kan de muziek wat zachter? Ik moet morgen vroeg opstaan.'),
      o('Wat gaat u volgend jaar doen?', '¿Qué va a hacer el año que viene?', 'Ik ga een cursus volgen en ik wil een nieuwe baan zoeken.'),
    ],
    writing: [
      o('U kunt morgen niet naar de Nederlandse les. Schrijf een e-mail aan uw docent: waarom komt u niet, en wat vraagt u over het huiswerk?', 'No puede ir a clase. Explique el motivo y pregunte por los deberes.', 'Beste Anneke,\nMorgen kan ik niet naar de les komen, omdat ik naar de dokter moet. Wat is het huiswerk voor volgende week?\nGroetjes, Ana'),
      o('Schrijf een kort bericht aan uw buren: u geeft zaterdag een feest. Schrijf hoe laat het begint en wat ze kunnen doen als ze last hebben.', 'Avise a los vecinos de una fiesta: hora y qué hacer si les molesta.', 'Beste buren,\nZaterdag geef ik een feest. Het begint om acht uur. Hebt u last van het lawaai? Bel mij dan even.\nGroeten, Ana van nummer 12'),
    ],
  },
  {
    level: 'B1',
    about: 'El examen oficial es el Staatsexamen Nt2, Programma I. En la parte hablada hay 16 tareas en unos 25 minutos, con 20 o 30 segundos para cada respuesta. La de escribir dura 100 minutos. Para practicarlo necesitas un ordenador.',
    official: NT2,
    reading: [
      {
        title: 'Thuiswerken bevalt, maar niet altijd', text: 'Steeds meer mensen werken een paar dagen per week thuis. De meesten zijn daar tevreden over: ze besparen reistijd en kunnen zich beter concentreren. Toch zijn er ook nadelen. Vooral jonge werknemers missen het contact met collega’s, waardoor ze minder snel leren. Veel bedrijven kiezen daarom voor een vaste dag waarop iedereen op kantoor is.',
        qs: [
          c('Wat vinden de meeste mensen van thuiswerken?', 'Ze zijn er blij mee', 'Ze vinden het eenzaam', 'Ze werken liever op kantoor', '«De meesten zijn daar tevreden over».'),
          c('Waarom leren jonge werknemers thuis minder snel?', 'Ze hebben minder contact met collega’s', 'Ze kunnen zich niet concentreren', 'Ze werken minder uren', '«Waardoor» une la causa (falta de contacto) con el efecto.'),
          c('Waarom kiezen bedrijven voor een vaste kantoordag?', 'Om collega’s elkaar te laten ontmoeten', 'Om reiskosten te besparen', 'Om werknemers te controleren', '«Daarom» remite a la desventaja anterior: la falta de contacto.'),
        ],
      },
      {
        title: 'Reactie op uw klacht', text: 'Geachte mevrouw Gil,\nU schreef ons dat uw wasmachine na twee maanden al kapot is. Dat vinden wij erg vervelend. Omdat het apparaat nog onder de garantie valt, betaalt u niets voor de reparatie. Mocht de monteur het probleem niet kunnen oplossen, dan ontvangt u een nieuwe machine.',
        qs: [
          c('Wie betaalt de reparatie?', 'Het bedrijf', 'Mevrouw Gil', 'De verzekering', 'Está en garantía: «betaalt u niets».'),
          c('Wanneer krijgt mevrouw Gil een nieuwe machine?', 'Als repareren niet lukt', 'Als ze bijbetaalt', 'Na twee maanden', '«Mocht de monteur…» = «si el técnico no pudiera…».'),
        ],
      },
      {
        title: 'Vrijwilligers gezocht', text: 'Buurthuis De Linde zoekt mensen die één keer per week willen helpen in de taalgroep. Je hoeft geen docent te zijn; geduld is belangrijker dan een diploma. Je krijgt vooraf een korte training en we vergoeden je reiskosten. Een salaris is er niet, maar je leert er wel veel van.',
        qs: [
          c('Wat moet een vrijwilliger vooral hebben?', 'Geduld', 'Een diploma', 'Ervaring als docent', '«Geduld is belangrijker dan een diploma».'),
          c('Wat krijgt een vrijwilliger?', 'Een training en reiskosten', 'Een klein salaris', 'Gratis taalles', '«Vergoeden» es reembolsar. Sueldo no hay.'),
          c('Hoe vaak help je?', 'Elke week', 'Elke dag', 'Elke maand', '«Één keer per week».'),
        ],
      },
    ],
    listening: [
      { text: 'Ik had eigenlijk verwacht dat de cursus moeilijker zou zijn. Het tempo lag laag, maar daardoor heb ik wel durven praten. En dat was precies wat ik nodig had.', q: c('Wat vindt de spreker van de cursus?', 'Positief: ze heeft durven praten', 'Negatief: het ging te snel', 'Negatief: het was te moeilijk', '«Precies wat ik nodig had»: justo lo que necesitaba.') },
      { text: 'We hebben uw sollicitatie met interesse gelezen. Helaas hebben we gekozen voor iemand met meer ervaring. We bewaren uw gegevens graag, want in het najaar komt er waarschijnlijk weer een plek vrij.', q: c('Wat is de boodschap?', 'U krijgt de baan nu niet', 'U bent aangenomen', 'U moet uw brief opnieuw sturen', '«Helaas» anuncia la negativa: han elegido a otra persona.') },
      { text: 'Als je de verwarming één graad lager zet, scheelt dat al snel honderd euro per jaar. Dure maatregelen zijn dus niet altijd nodig.', q: c('Wat is het advies?', 'De verwarming lager zetten', 'Nieuwe ramen kopen', 'Een andere woning zoeken', '«Schelen» aquí es «suponer un ahorro».') },
      { text: 'De vergadering van dinsdag is verplaatst naar donderdag, omdat de directeur in het buitenland zit. De tijd blijft hetzelfde: tien uur.', q: c('Wat is er veranderd?', 'De dag', 'De tijd', 'De plaats', 'Verplaatst: del martes al jueves. La hora sigue igual.') },
      { text: 'Vroeger ging ik altijd met de auto naar mijn werk. Sinds de parkeerplaats betaald is, neem ik de fiets. Dat had ik veel eerder moeten doen.', q: c('Waarom fietst de spreker nu?', 'Parkeren kost geld', 'De auto is kapot', 'Zijn werk is dichterbij', '«Sinds de parkeerplaats betaald is»: desde que el aparcamiento es de pago.') },
    ],
    speaking: [
      o('Uw collega wil Nederlands leren. Geef hem twee adviezen.', 'Da dos consejos a un compañero que quiere aprender neerlandés.', 'Ik zou elke dag een beetje oefenen. En je moet veel met Nederlanders praten, ook als je fouten maakt.'),
      o('U hebt online een jas gekocht, maar u kreeg de verkeerde maat. U belt de winkel. Leg het probleem uit en zeg wat u wilt.', 'Te ha llegado una talla equivocada. Explica el problema y qué quieres.', 'Goedemiddag, ik heb vorige week een jas besteld, maar ik heb de verkeerde maat gekregen. Ik wil hem graag ruilen voor maat M.'),
      o('Vindt u dat kinderen op school een telefoon mogen gebruiken? Geef uw mening met een argument.', '¿Móviles en la escuela? Opina con un argumento.', 'Ik vind van niet, omdat ze zich dan slechter kunnen concentreren. In de pauze mag het van mij wel.'),
      o('Wat zou u doen als u een jaar niet hoefde te werken?', '¿Qué harías si no tuvieras que trabajar durante un año?', 'Als ik een jaar vrij had, zou ik door Europa reizen en een cursus koken volgen.'),
      o('Vertel over een moment waarop u hulp nodig had. Wat gebeurde er, en wie hielp u?', 'Cuenta una vez que necesitaste ayuda.', 'Toen ik net in Nederland woonde, begreep ik een brief niet. Mijn buurvrouw heeft me toen geholpen.'),
    ],
    writing: [
      o('U hebt al drie weken een lekkende kraan. De verhuurder reageert niet op uw telefoontjes. Schrijf een e-mail: beschrijf het probleem, zeg wat u al hebt gedaan en vraag om een oplossing.', 'Reclama por un grifo que gotea: problema, qué has hecho ya y qué pides.', 'Geachte heer Bakker,\nAl drie weken lekt de kraan in mijn keuken. Ik heb u drie keer gebeld, maar ik heb nog geen antwoord gekregen. Kunt u deze week een loodgieter sturen? Ik ben elke dag na vijf uur thuis.\nMet vriendelijke groet, Ana Gil'),
      o('Maak de zinnen af.\n1. Ik leer Nederlands, zodat …\n2. Hoewel het regende, …', 'Completa: «para que…» y «aunque llovía, …».', '1. Ik leer Nederlands, zodat ik een betere baan kan vinden.\n2. Hoewel het regende, zijn we gaan wandelen.'),
    ],
  },
  {
    level: 'B2',
    about: 'El examen oficial es el Staatsexamen Nt2, Programma II, que suele pedirse para estudios superiores. En la parte hablada hay 13 tareas en unos 25 minutos, incluida una presentación de dos minutos. La de escribir dura 100 minutos. Para practicarlo necesitas un ordenador.',
    official: NT2,
    reading: [
      {
        title: 'Gratis openbaar vervoer: een goed idee?', text: 'Wie het openbaar vervoer gratis maakt, haalt automobilisten uit de auto. Zo luidt althans de redenering. In de praktijk valt dat tegen: in steden waar de proef werd gedaan, waren het vooral fietsers en voetgangers die overstapten op de bus. De files werden nauwelijks korter. Dat betekent niet dat de maatregel zinloos is, want mensen met een laag inkomen gingen vaker op pad. Wie echter minder auto’s wil, doet er beter aan om te investeren in snellere verbindingen.',
        qs: [
          c('Wat bleek uit de proef?', 'Vooral fietsers en voetgangers gingen met de bus', 'Veel automobilisten lieten de auto staan', 'Bijna niemand gebruikte de bus', '«Waren het vooral fietsers en voetgangers die overstapten».'),
          c('Welk voordeel noemt de schrijver wel?', 'Mensen met weinig geld gingen meer reizen', 'De files verdwenen', 'De bussen werden sneller', '«Want mensen met een laag inkomen gingen vaker op pad».'),
          c('Wat is de conclusie van de schrijver?', 'Snellere verbindingen helpen beter tegen autoverkeer', 'Gratis vervoer moet overal worden ingevoerd', 'Gratis vervoer is altijd geldverspilling', '«Doet er beter aan om…»: haría mejor en invertir en conexiones más rápidas.'),
        ],
      },
      {
        title: 'Uit een onderzoeksverslag', text: 'Hoewel de deelnemers aangaven beter te slapen, was er in de metingen geen verschil te zien met de controlegroep. De onderzoekers sluiten niet uit dat de verwachting van de deelnemers een rol heeft gespeeld. Zij pleiten dan ook voor een grootschaliger vervolgonderzoek voordat het middel wordt aanbevolen.',
        qs: [
          c('Wat lieten de metingen zien?', 'Geen verschil met de controlegroep', 'De deelnemers sliepen langer', 'De controlegroep sliep slechter', 'Los participantes lo decían, pero las mediciones no lo mostraban.'),
          c('Wat willen de onderzoekers?', 'Eerst meer onderzoek doen', 'Het middel meteen aanbevelen', 'Het onderzoek stoppen', '«Pleiten voor» es abogar por; «vervolgonderzoek», un estudio posterior.'),
        ],
      },
      {
        title: 'Ingezonden brief', text: 'Met verbazing las ik dat de bibliotheek in onze wijk dreigt te sluiten. Het zou te duur zijn. Alsof een bibliotheek alleen een plek is waar je boeken leent! Er wordt huiswerk gemaakt, er worden taallessen gegeven en ouderen drinken er koffie. Wie hier bezuinigt, betaalt later de rekening.',
        qs: [
          c('Wat is de toon van de schrijver?', 'Verontwaardigd', 'Opgelucht', 'Neutraal', '«Met verbazing» y «alsof…!» muestran indignación.'),
          c('Wat bedoelt hij met «betaalt later de rekening»?', 'De sluiting levert later problemen op', 'De bibliotheek wordt later duurder', 'De bezoekers moeten later betalen', 'Es figurado: el recorte saldrá caro a la sociedad.'),
          c('Waarom staat er «Het zóu te duur zijn»?', 'Dat beweren anderen', 'De schrijver weet het zeker', 'De schrijver hoopt het', '«Zou» marca una afirmación ajena de la que se distancia.'),
        ],
      },
    ],
    listening: [
      { text: 'Op zich ben ik niet tegen het plan, maar ik zet wel vraagtekens bij de planning. Als we nu beginnen, zitten we midden in de vakantieperiode en is de helft van het team er niet.', q: c('Wat is het bezwaar van de spreker?', 'Het moment is slecht gekozen', 'Het plan is te duur', 'Het team is te klein', '«Vraagtekens zetten bij» es poner en duda; aquí, las fechas.') },
      { text: 'De minister benadrukte dat er nog niets besloten is. Wel gaf ze toe dat bezuinigen onvermijdelijk lijkt, al wilde ze niet zeggen waarop.', q: c('Wat weten we nu?', 'Er komen waarschijnlijk bezuinigingen', 'De bezuinigingen zijn al besloten', 'Er wordt niet bezuinigd', '«Onvermijdelijk lijkt»: parece inevitable, aunque no está decidido.') },
      { text: 'Ik dacht dat het een ramp zou worden, zo zonder voorbereiding. Maar het viel reuze mee. Sterker nog, ik kreeg achteraf complimenten.', q: c('Hoe ging het?', 'Beter dan verwacht', 'Zo slecht als verwacht', 'Slechter dan verwacht', '«Meevallen» es salir mejor de lo esperado.') },
      { text: 'We kunnen u tegemoetkomen in de prijs, mits u het contract met twee jaar verlengt. Lager dan dit kunnen we echt niet gaan.', q: c('Onder welke voorwaarde krijgt de klant korting?', 'Als hij twee jaar langer klant blijft', 'Als hij direct betaalt', 'Als hij meer bestelt', '«Mits» es «siempre que»; «tegemoetkomen», ceder en parte.') },
      { text: 'Dat jongeren niet meer lezen, is een hardnekkig misverstand. Ze lezen juist veel, alleen niet de boeken die wij van ze verwachten.', q: c('Wat beweert de spreker?', 'Jongeren lezen wel, maar iets anders', 'Jongeren lezen te weinig', 'Jongeren lezen alleen schoolboeken', '«Juist» contradice la idea anterior: leen, y mucho.') },
    ],
    speaking: [
      o('Uw collega komt vaak te laat op vergaderingen. Spreek hem erop aan, maar blijf vriendelijk.', 'Un compañero llega tarde a las reuniones. Díselo con tacto.', 'Mag ik iets met je bespreken? Het valt me op dat je de laatste tijd vaak later binnenkomt. Is er iets aan de hand? Het zou fijn zijn als we op tijd konden beginnen.'),
      o('Uw werkgever wil dat iedereen weer vijf dagen op kantoor komt. Geef een voordeel, een nadeel en uw eigen standpunt.', 'Vuelta a la oficina cinco días: ventaja, inconveniente y tu postura.', 'Enerzijds is het goed voor de samenwerking. Anderzijds kost reizen veel tijd. Al met al lijkt drie dagen op kantoor me een beter idee.'),
      o('Iemand zegt: «Wie hard werkt, heeft altijd succes.» Reageer op deze stelling en gebruik een voorbeeld.', 'Reacciona a esa afirmación con un ejemplo.', 'Daar ben ik het maar gedeeltelijk mee eens. Hard werken helpt, maar geluk speelt ook een rol. Een goede vriend van me werkte dag en nacht en moest zijn zaak toch sluiten.'),
      o('U hebt een voorstel nodig om afval op het werk te verminderen. Leg uw idee uit aan de directie.', 'Propón a la dirección cómo reducir residuos.', 'Ik stel voor om de plastic bekers te vervangen door kopjes. Dat is op termijn goedkoper, en het levert meteen minder afval op.'),
      o('Houd een korte presentatie van twee minuten: hoe verandert technologie de manier waarop we een taal leren? Zorg voor een inleiding, twee punten en een conclusie.', 'Presentación de dos minutos: la tecnología y el aprendizaje de idiomas. Introducción, dos puntos y conclusión.', 'Vandaag wil ik het hebben over technologie en taal leren. Ten eerste kun je tegenwoordig overal oefenen, zelfs in de trein. Ten tweede krijg je direct feedback. Daar staat tegenover dat een app geen echt gesprek vervangt. Kortom: technologie is een goed hulpmiddel, maar je leert een taal uiteindelijk van mensen.'),
    ],
    writing: [
      o('Uw gemeente wil een park bebouwen. Schrijf een korte brief waarin u bezwaar maakt. Geef twee argumenten en doe een alternatief voorstel.', 'Carta contra la construcción en un parque: dos argumentos y una alternativa.', 'Geachte leden van de gemeenteraad,\nMet zorg heb ik gelezen dat u het Lindepark wilt bebouwen. Ten eerste is dit het enige groen in onze wijk, waar dagelijks kinderen spelen. Ten tweede zorgen bomen voor verkoeling in warme zomers. Ik begrijp dat er woningen nodig zijn. Daarom stel ik voor om eerst de leegstaande kantoren te verbouwen.\nHoogachtend, Ana Gil'),
      o('Maak de zinnen af.\n1. Hoe langer ik hier woon, …\n2. Het rapport had vorige week …', 'Completa: «cuanto más tiempo vivo aquí…» y «el informe tendría que haber…».', '1. Hoe langer ik hier woon, hoe beter ik de humor begrijp.\n2. Het rapport had vorige week al klaar moeten zijn.'),
    ],
  },
];

export const examOf = (level: Level): Exam => EXAMS.find((e) => e.level === level)!;
