import type { Level } from '../lib/levels.ts';

/** `literal`: palabra por palabra. `es`: cómo lo diríamos en español. */
export type Idiom = { id: string; level: Level; nl: string; literal: string; es: string; use: string; example: { nl: string; es: string } };

const i = (level: Level, nl: string, literal: string, es: string, use: string, exNl: string, exEs: string): Idiom =>
  ({ id: nl, level, nl, literal, es, use, example: { nl: exNl, es: exEs } });

export const IDIOMS: Idiom[] = [
  i('A0', 'Eet smakelijk!', 'come sabrosamente', '¡Que aproveche!', 'Se dice siempre antes de empezar a comer.', 'Eet smakelijk allemaal!', '¡Que aproveche a todos!'),
  i('A0', 'Komt goed', 'viene bien', 'Todo saldrá bien', 'Para tranquilizar o confirmar que te encargas.', 'Komt goed, geen stress.', 'Todo saldrá bien, sin agobios.'),
  i('A0', 'Doe maar', 'haz no más', 'Adelante, vale', 'Para aceptar algo que te ofrecen o dar permiso.', 'Koffie? Ja, doe maar.', '¿Café? Sí, venga.'),
  i('A0', 'Tot zo!', 'hasta así', '¡Hasta ahora!', 'Cuando vuelves a ver a la persona en un rato.', 'Ik ben er bijna, tot zo!', 'Ya casi estoy, ¡hasta ahora!'),
  i('A0', 'Veel plezier!', 'mucho placer', '¡Que te diviertas!', 'Antes de una fiesta, un viaje o una clase.', 'Veel plezier vanavond!', '¡Pásalo bien esta noche!'),
  i('A0', 'Sterkte!', 'fuerza', '¡Mucho ánimo!', 'Ante una enfermedad, un examen o una mala noticia.', 'Sterkte met alles.', 'Mucho ánimo con todo.'),

  i('A1', 'Lekker bezig!', 'ricamente ocupado', '¡Muy bien, sigue así!', '«Lekker» no es solo para la comida: vale para casi todo lo agradable.', 'Al tien lessen? Lekker bezig!', '¿Ya diez lecciones? ¡Sigue así!'),
  i('A1', 'Helaas pindakaas', 'por desgracia, crema de cacahuete', 'Mala suerte, ¡qué se le va a hacer!', 'Una broma que rima. Informal; no la uses con algo grave.', 'De winkel is al dicht. Helaas pindakaas!', 'La tienda ya ha cerrado. ¡Qué se le va a hacer!'),
  i('A1', 'Appeltje-eitje', 'manzanita, huevito', 'Pan comido', 'Algo muy fácil.', 'Die toets was appeltje-eitje.', 'Ese examen fue pan comido.'),
  i('A1', 'Doe maar gewoon, dan doe je al gek genoeg', 'actúa normal, que ya haces bastante el loco', 'No hace falta llamar la atención', 'Resume una idea muy neerlandesa: no presumir.', 'Een gouden auto? Doe maar gewoon, dan doe je al gek genoeg.', '¿Un coche de oro? Anda, no te pases.'),
  i('A1', 'Het regent pijpenstelen', 'llueven cañas de pipa', 'Llueve a cántaros', 'Lluvia muy fuerte.', 'Neem een paraplu mee, het regent pijpenstelen.', 'Llévate un paraguas, llueve a cántaros.'),
  i('A1', 'Oost west, thuis best', 'este, oeste, en casa lo mejor', 'Hogar, dulce hogar', 'Al volver a casa.', 'Mooie reis, maar oost west, thuis best.', 'Bonito viaje, pero como en casa, en ningún sitio.'),
  i('A1', 'Wat een weer!', '¡qué tiempo!', '¡Vaya tiempo!', 'El inicio de conversación más seguro del país.', 'Wat een weer, hè?', 'Vaya tiempo, ¿eh?'),
  i('A1', 'Zo fris als een hoentje', 'tan fresco como un pollito', 'Fresco como una rosa', 'Descansado y con energía.', 'Na acht uur slaap ben ik zo fris als een hoentje.', 'Tras ocho horas de sueño estoy fresco como una rosa.'),
  i('A1', 'Ik heb honger als een paard', 'tengo hambre como un caballo', 'Tengo un hambre de lobo', 'Mucha hambre. Cambia el animal.', 'Wanneer eten we? Ik heb honger als een paard.', '¿Cuándo comemos? Tengo un hambre de lobo.'),
  i('A1', 'Slapen als een roos', 'dormir como una rosa', 'Dormir como un tronco', 'Dormir muy bien.', 'Ik heb geslapen als een roos.', 'He dormido como un tronco.'),

  i('A2', 'De kat uit de boom kijken', 'mirar al gato hasta que baje del árbol', 'Esperar a ver qué pasa', 'Observar antes de actuar, sobre todo entre gente nueva.', 'Op feestjes kijk ik eerst de kat uit de boom.', 'En las fiestas primero observo y luego me suelto.'),
  i('A2', 'Een kat in de zak kopen', 'comprar un gato en el saco', 'Que te den gato por liebre', 'Comprar algo que resulta malo.', 'Met die tweedehands fiets heb ik een kat in de zak gekocht.', 'Con esa bici de segunda mano me dieron gato por liebre.'),
  i('A2', 'Dat kost een rib uit je lijf', 'eso cuesta una costilla de tu cuerpo', 'Cuesta un ojo de la cara', 'Algo carísimo.', 'Een taxi naar huis kost een rib uit je lijf.', 'Un taxi a casa cuesta un ojo de la cara.'),
  i('A2', 'Voor een appel en een ei', 'por una manzana y un huevo', 'Por cuatro duros', 'Muy barato. No lo confundas con «appeltje-eitje».', 'Ik heb die kast voor een appel en een ei gekocht.', 'Compré ese armario por cuatro duros.'),
  i('A2', 'Alsof er een engeltje over je tong piest', 'como si un angelito te hiciera pis en la lengua', 'Está de muerte', 'Comida deliciosa. Informal, y sí, es real.', 'Deze soep! Alsof er een engeltje over je tong piest.', '¡Esta sopa! Está de muerte.'),
  i('A2', 'Met de deur in huis vallen', 'caer en casa con la puerta', 'Ir directo al grano', 'Decir lo importante sin rodeos.', 'Ik val met de deur in huis: ik ga weg.', 'Voy directo al grano: me voy.'),
  i('A2', 'Iemand in de maling nemen', 'tomar a alguien en la molienda', 'Tomarle el pelo a alguien', 'Hacer una broma o engañar un poco.', 'Neem je me in de maling?', '¿Me estás tomando el pelo?'),
  i('A2', 'Met de Franse slag', 'con el golpe francés', 'Deprisa y mal', 'Trabajo hecho sin cuidado.', 'Hij heeft met de Franse slag schoongemaakt.', 'Ha limpiado deprisa y mal.'),
  i('A2', 'Zo gezegd, zo gedaan', 'así dicho, así hecho', 'Dicho y hecho', 'Casi idéntico al español.', 'We wilden naar zee. Zo gezegd, zo gedaan.', 'Queríamos ir al mar. Dicho y hecho.'),
  i('A2', 'Een oogje dichtknijpen', 'cerrar un ojito', 'Hacer la vista gorda', 'Tolerar una pequeña falta.', 'De conducteur kneep een oogje dicht.', 'El revisor hizo la vista gorda.'),
  i('A2', 'Twee vliegen in één klap', 'dos moscas de un golpe', 'Matar dos pájaros de un tiro', 'Resolver dos cosas a la vez.', 'Op de fiets naar het werk: twee vliegen in één klap.', 'Ir en bici al trabajo: matas dos pájaros de un tiro.'),
  i('A2', 'De appel valt niet ver van de boom', 'la manzana no cae lejos del árbol', 'De tal palo, tal astilla', 'Los hijos se parecen a los padres.', 'Hij zingt net als zijn moeder. De appel valt niet ver van de boom.', 'Canta igual que su madre. De tal palo, tal astilla.'),

  i('B1', 'Water bij de wijn doen', 'echar agua al vino', 'Ceder un poco', 'Buscar un acuerdo entre dos posturas.', 'We moeten allebei water bij de wijn doen.', 'Tenemos que ceder los dos un poco.'),
  i('B1', 'De knoop doorhakken', 'cortar el nudo', 'Tomar por fin la decisión', 'Dejar de dudar.', 'Morgen hak ik de knoop door.', 'Mañana tomo la decisión.'),
  i('B1', 'Ergens geen kaas van gegeten hebben', 'no haber comido queso de algo', 'No tener ni idea de algo', 'No saber nada de un tema.', 'Van computers heb ik geen kaas gegeten.', 'De ordenadores no tengo ni idea.'),
  i('B1', 'De draad kwijt zijn', 'haber perdido el hilo', 'Perder el hilo', 'Igual que en español.', 'Sorry, ik ben de draad kwijt.', 'Perdona, he perdido el hilo.'),
  i('B1', 'Met je neus in de boter vallen', 'caer de narices en la mantequilla', 'Llegar en el mejor momento', 'Aparecer justo cuando pasa algo bueno.', 'Er is taart! Je valt met je neus in de boter.', '¡Hay tarta! Llegas en el mejor momento.'),
  i('B1', 'De hond in de pot vinden', 'encontrar al perro en la olla', 'Llegar cuando ya no queda comida', 'Llegar tarde a cenar.', 'Ik was te laat en vond de hond in de pot.', 'Llegué tarde y ya no quedaba nada de cena.'),
  i('B1', 'Mosterd na de maaltijd', 'mostaza después de la comida', 'A buenas horas, mangas verdes', 'Algo útil que llega demasiado tarde.', 'Dat advies is mosterd na de maaltijd.', 'Ese consejo llega tarde: a buenas horas, mangas verdes.'),
  i('B1', 'Over koetjes en kalfjes praten', 'hablar de vaquitas y terneritos', 'Hablar de todo y de nada', 'Charla ligera sin importancia.', 'We praatten wat over koetjes en kalfjes.', 'Charlamos un poco de todo y de nada.'),
  i('B1', 'Iets onder de knie hebben', 'tener algo bajo la rodilla', 'Dominar algo', 'Haber aprendido bien una habilidad.', 'Ik heb het Nederlands bijna onder de knie.', 'Ya casi domino el neerlandés.'),
  i('B1', 'Je beste beentje voorzetten', 'poner delante tu mejor piernecita', 'Dar lo mejor de uno mismo', 'Esforzarse por causar buena impresión.', 'Tijdens het gesprek zette ze haar beste beentje voor.', 'En la entrevista dio lo mejor de sí.'),
  i('B1', 'Iets uit je duim zuigen', 'chuparse algo del pulgar', 'Sacarse algo de la manga', 'Inventarse algo.', 'Dat heb je uit je duim gezogen!', '¡Eso te lo has sacado de la manga!'),
  i('B1', 'De bloemetjes buitenzetten', 'sacar fuera las florecitas', 'Irse de juerga', 'Salir a divertirse a lo grande.', 'Vanavond zetten we de bloemetjes buiten.', 'Esta noche nos vamos de juerga.'),
  i('B1', 'Een olifant in een porseleinkast', 'un elefante en una vitrina de porcelana', 'Como un elefante en una cacharrería', 'Alguien torpe o con poco tacto.', 'Hij gedroeg zich als een olifant in een porseleinkast.', 'Se comportó como un elefante en una cacharrería.'),
  i('B1', 'Zonder slag of stoot', 'sin golpe ni empujón', 'Sin oponer resistencia', 'Conseguir algo sin lucha.', 'Hij gaf zich niet zonder slag of stoot gewonnen.', 'No se rindió sin luchar.'),

  i('B2', 'Boter op je hoofd hebben', 'tener mantequilla en la cabeza', 'Ver la paja en el ojo ajeno', 'Criticar a otros por algo que tú también haces.', 'Zij heeft boter op haar hoofd: ze komt zelf altijd te laat.', 'Mira quién habla: ella siempre llega tarde.'),
  i('B2', 'De kool en de geit sparen', 'salvar la col y la cabra', 'Nadar y guardar la ropa', 'Querer contentar a las dos partes.', 'Je kunt niet altijd de kool en de geit sparen.', 'No siempre se puede contentar a todos.'),
  i('B2', 'De pot verwijt de ketel dat hij zwart ziet', 'la olla le reprocha al caldero que es negro', 'Le dijo la sartén al cazo', 'Reprochar un defecto que uno también tiene. Suele cortarse: «de pot verwijt de ketel».', 'Ben ik slordig? De pot verwijt de ketel!', '¿Desordenado yo? ¡Le dijo la sartén al cazo!'),
  i('B2', 'Van de regen in de drup', 'de la lluvia al goteo', 'De Guatemala a Guatepeor', 'Ir de mal en peor al cambiar.', 'Met die nieuwe baan kwam hij van de regen in de drup.', 'Con ese trabajo nuevo fue de Guatemala a Guatepeor.'),
  i('B2', 'Iemand het hemd van het lijf vragen', 'preguntar a alguien hasta quitarle la camisa', 'Someter a alguien a un interrogatorio', 'Preguntar sin parar por todo.', 'Mijn tante vroeg me het hemd van het lijf.', 'Mi tía me sometió a un interrogatorio.'),
  i('B2', 'Je kop in het zand steken', 'meter la cabeza en la arena', 'Esconder la cabeza como el avestruz', 'No querer ver un problema.', 'We kunnen onze kop niet in het zand steken.', 'No podemos esconder la cabeza como el avestruz.'),
  i('B2', 'Spijkers op laag water zoeken', 'buscar clavos con marea baja', 'Buscarle tres pies al gato', 'Criticar detalles sin importancia.', 'Je zoekt spijkers op laag water.', 'Le estás buscando tres pies al gato.'),
  i('B2', 'Roeien met de riemen die je hebt', 'remar con los remos que tienes', 'Apañarse con lo que hay', 'Hacer lo posible con medios limitados.', 'Er is weinig geld, dus we roeien met de riemen die we hebben.', 'Hay poco dinero, así que nos apañamos con lo que hay.'),
  i('B2', 'Oude koeien uit de sloot halen', 'sacar vacas viejas de la zanja', 'Remover el pasado', 'Volver a sacar un conflicto antiguo.', 'Laten we geen oude koeien uit de sloot halen.', 'No removamos el pasado.'),
  i('B2', 'Het kind met het badwater weggooien', 'tirar al niño con el agua del baño', 'Tirar lo bueno junto con lo malo', 'Descartarlo todo por un solo defecto.', 'Verbeter het plan, maar gooi het kind niet met het badwater weg.', 'Mejora el plan, pero no tires lo bueno con lo malo.'),
  i('B2', 'Als puntje bij paaltje komt', 'cuando el puntito llega al palito', 'A la hora de la verdad', 'En el momento decisivo.', 'Als puntje bij paaltje komt, kun je op haar rekenen.', 'A la hora de la verdad, puedes contar con ella.'),
  i('B2', 'De spijker op de kop slaan', 'golpear el clavo en la cabeza', 'Dar en el clavo', 'Decir exactamente lo que es.', 'Met die opmerking sloeg je de spijker op de kop.', 'Con ese comentario diste en el clavo.'),
  i('B2', 'Wie A zegt, moet ook B zeggen', 'quien dice A debe decir también B', 'Lo que se empieza, se acaba', 'Hay que asumir las consecuencias de lo empezado.', 'Je hebt het beloofd. Wie A zegt, moet ook B zeggen.', 'Lo has prometido. Lo que se empieza, se acaba.'),
  i('B2', 'Beter één vogel in de hand dan tien in de lucht', 'mejor un pájaro en la mano que diez en el aire', 'Más vale pájaro en mano que ciento volando', 'Lo seguro antes que lo posible. Aquí solo vuelan diez.', 'Neem die baan: beter één vogel in de hand dan tien in de lucht.', 'Acepta ese trabajo: más vale pájaro en mano.'),
];
