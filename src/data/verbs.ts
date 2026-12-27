import { spanish, weak, withT, type Aux, type Kind, type Verb } from '../lib/conjugate.ts';
import type { Level } from '../lib/levels.ts';

type Extra = { aux?: Aux; prefix?: string; note?: string; kind?: Kind; jij?: string; u?: string; id?: string };

const MOVE = 'Con destino o cambio de lugar lleva «zijn»; si solo hablas de la actividad, «hebben».';

/** Regular: basta la forma «ik»; el resto lo calcula la regla de 't kofschip. */
function R(level: Level, inf: string, ik: string, es: string, forms?: string, x: Extra = {}): Verb {
  const prefix = x.prefix ?? '';
  const base = inf.slice(prefix.length);
  const w = weak(base, ik);
  return {
    id: inf, inf, es, level, kind: 'regular', aux: x.aux ?? 'hebben', prefix, ik, jij: withT(ik), hij: withT(ik), wij: base,
    pastSg: w.pastSg, pastPl: w.pastPl, part: prefix + w.part, note: x.note, spanish: spanish(es, forms),
  };
}

/** Irregular: stem = «ik, hij, pasado singular, pasado plural, participio». */
function I(level: Level, inf: string, stem: string, pattern: string, es: string, forms?: string, x: Extra = {}): Verb {
  const prefix = x.prefix ?? '';
  const [ik, hij, pastSg, pastPl, part] = stem.split(' ');
  return {
    id: inf, inf, es, level, kind: x.kind ?? 'irregular', aux: x.aux ?? 'hebben', prefix, ik, jij: x.jij ?? hij, hij, u: x.u,
    wij: inf.slice(prefix.length), pastSg, pastPl, part, pattern, note: x.note, spanish: spanish(es, forms),
  };
}

export const VERBS: Verb[] = [
  // Los imprescindibles
  I('A0', 'zijn', 'ben is was waren geweest', 'único', 'ser', 'soy,fui,era,sido', { aux: 'zijn', jij: 'bent', note: 'Vale por «ser» y por «estar». Al invertir: «ben jij», sin t.' }),
  I('A0', 'hebben', 'heb heeft had hadden gehad', 'único', 'tener', 'tengo,tuve,tenía,tenido,tendré', { jij: 'hebt', note: 'También es el auxiliar «haber». Con u: «u heeft» o «u hebt».' }),
  I('A0', 'gaan', 'ga gaat ging gingen gegaan', 'único', 'ir', 'voy,fui,iba,ido', { aux: 'zijn' }),
  I('A0', 'komen', 'kom komt kwam kwamen gekomen', 'único', 'venir', 'vengo,vine,venía,venido,vendré', { aux: 'zijn', note: '«Ik kom uit Spanje»: soy de España.' }),
  I('A0', 'doen', 'doe doet deed deden gedaan', 'único', 'hacer', 'hago,hice,hacía,hecho,haré', { note: '«Doen» es realizar algo; «maken», fabricar o crear.' }),
  I('A0', 'heten', 'heet heet heette heetten geheten', 'único', 'llamarse', '~', { note: 'En neerlandés no es reflexivo: «ik heet Ana».' }),
  R('A0', 'wonen', 'woon', 'vivir', undefined, { note: 'Vivir en un sitio. Estar vivo es «leven».' }),
  R('A0', 'werken', 'werk', 'trabajar'),
  R('A0', 'leren', 'leer', 'aprender', undefined, { note: 'También significa enseñar: «Ik leer je Spaans».' }),
  I('A0', 'spreken', 'spreek spreekt sprak spraken gesproken', 'e – a – o', 'hablar'),
  I('A0', 'begrijpen', 'begrijp begrijpt begreep begrepen begrepen', 'ij – ee – e', 'entender', 'entiendo'),

  // Modales
  I('A1', 'kunnen', 'kan kan kon konden gekund', 'modal', 'poder', 'puedo,pude,podía,podido,podré', { kind: 'modal', jij: 'kunt', note: 'Capacidad o posibilidad. También «jij kan».' }),
  I('A1', 'moeten', 'moet moet moest moesten gemoeten', 'modal', 'tener que', 'tengo,tuve,tenía,tenido,tendré', { kind: 'modal' }),
  I('A1', 'mogen', 'mag mag mocht mochten gemogen', 'modal', 'poder', 'puedo,pude,podía,podido,podré', { kind: 'modal', note: 'Permiso: «¿Puedo pasar?» = «Mag ik binnenkomen?»' }),
  I('A1', 'willen', 'wil wil wilde wilden gewild', 'modal', 'querer', 'quiero,quise,quería,querido,querré', { kind: 'modal', jij: 'wilt', note: 'En pasado también se oye «wou». También «jij wil».' }),

  // A1 regulares
  R('A1', 'maken', 'maak', 'hacer', 'hago,hice,hacía,hecho,haré', { note: 'Fabricar, preparar, crear: «eten maken».' }),
  R('A1', 'praten', 'praat', 'hablar', undefined, { note: 'Charlar. Un idioma se «spreekt».' }),
  R('A1', 'koken', 'kook', 'cocinar'),
  R('A1', 'betalen', 'betaal', 'pagar', '~,pagué'),
  R('A1', 'luisteren', 'luister', 'escuchar', undefined, { note: 'Con «naar»: «luisteren naar muziek».' }),
  R('A1', 'spelen', 'speel', 'jugar', 'juego,jugué'),
  R('A1', 'wachten', 'wacht', 'esperar', undefined, { note: 'Con «op»: «ik wacht op de bus».' }),
  R('A1', 'bellen', 'bel', 'llamar'),
  R('A1', 'fietsen', 'fiets', 'montar en bici', undefined, { aux: 'beide', note: MOVE }),
  R('A1', 'studeren', 'studeer', 'estudiar'),
  R('A1', 'gebruiken', 'gebruik', 'usar'),
  R('A1', 'huren', 'huur', 'alquilar'),
  R('A1', 'kosten', 'kost', 'costar', 'cuesto'),
  R('A1', 'reizen', 'reis', 'viajar', undefined, { aux: 'beide', note: `La raíz es «reiz-», por eso hace «reisde» y no «reiste». ${MOVE}` }),
  R('A1', 'opbellen', 'bel', 'llamar', undefined, { prefix: 'op' }),

  // A1 irregulares
  I('A1', 'eten', 'eet eet at aten gegeten', 'e – a – e', 'comer'),
  I('A1', 'drinken', 'drink drinkt dronk dronken gedronken', 'i – o – o', 'beber'),
  I('A1', 'slapen', 'slaap slaapt sliep sliepen geslapen', 'aa – ie – aa', 'dormir', 'duermo'),
  I('A1', 'lezen', 'lees leest las lazen gelezen', 'e – a – e', 'leer', '~,,,leído'),
  I('A1', 'schrijven', 'schrijf schrijft schreef schreven geschreven', 'ij – ee – e', 'escribir', ',,,escrito'),
  I('A1', 'zien', 'zie ziet zag zagen gezien', 'único', 'ver', 'veo,vi,veía,visto'),
  I('A1', 'kijken', 'kijk kijkt keek keken gekeken', 'ij – ee – e', 'mirar'),
  I('A1', 'nemen', 'neem neemt nam namen genomen', 'e – a – o', 'tomar'),
  I('A1', 'geven', 'geef geeft gaf gaven gegeven', 'e – a – e', 'dar', 'doy,di'),
  I('A1', 'kopen', 'koop koopt kocht kochten gekocht', 'pasado en -cht', 'comprar'),
  I('A1', 'zoeken', 'zoek zoekt zocht zochten gezocht', 'pasado en -cht', 'buscar', '~,busqué'),
  I('A1', 'denken', 'denk denkt dacht dachten gedacht', 'pasado en -cht', 'pensar', 'pienso'),
  I('A1', 'brengen', 'breng brengt bracht brachten gebracht', 'pasado en -cht', 'llevar'),
  I('A1', 'vinden', 'vind vindt vond vonden gevonden', 'i – o – o', 'encontrar', 'encuentro', { note: 'También sirve para opinar: «ik vind het leuk».' }),
  I('A1', 'beginnen', 'begin begint begon begonnen begonnen', 'i – o – o', 'empezar', 'empiezo,empecé', { aux: 'zijn' }),
  I('A1', 'staan', 'sta staat stond stonden gestaan', 'único', 'estar de pie', 'estoy,estuve'),
  I('A1', 'zitten', 'zit zit zat zaten gezeten', 'i – a – e', 'estar sentado', 'estoy,estuve'),
  I('A1', 'liggen', 'lig ligt lag lagen gelegen', 'i – a – e', 'estar tumbado', 'estoy,estuve'),
  I('A1', 'lopen', 'loop loopt liep liepen gelopen', 'pasado en ie', 'caminar', undefined, { aux: 'beide', note: MOVE }),
  I('A1', 'rijden', 'rijd rijdt reed reden gereden', 'ij – ee – e', 'conducir', 'conduzco,conduje', { aux: 'beide', note: MOVE }),
  I('A1', 'zeggen', 'zeg zegt zei zeiden gezegd', 'mixto', 'decir', 'digo,dije,decía,dicho,diré', { kind: 'mixto' }),
  I('A1', 'vragen', 'vraag vraagt vroeg vroegen gevraagd', 'mixto', 'preguntar', undefined, { kind: 'mixto', note: 'Pasado irregular, participio regular.' }),
  I('A1', 'weten', 'weet weet wist wisten geweten', 'único', 'saber', 'sé,supe,sabía,sabido,sabré', { note: 'Saber un dato. Conocer a alguien es «kennen».' }),
  R('A1', 'kennen', 'ken', 'conocer', 'conozco'),
  I('A1', 'opstaan', 'sta staat stond stonden opgestaan', 'único', 'levantarse', '~', { prefix: 'op', aux: 'zijn', note: 'No es reflexivo en neerlandés.' }),
  I('A1', 'blijven', 'blijf blijft bleef bleven gebleven', 'ij – ee – e', 'quedarse', '~', { aux: 'zijn' }),
  I('A1', 'helpen', 'help helpt hielp hielpen geholpen', 'pasado en ie', 'ayudar'),

  // A2
  R('A2', 'voelen', 'voel', 'sentir', 'siento'),
  R('A2', 'leven', 'leef', 'vivir', undefined, { note: 'Estar vivo. La raíz es «lev-», por eso «leefde» y no «leefte».' }),
  R('A2', 'proberen', 'probeer', 'intentar'),
  R('A2', 'wandelen', 'wandel', 'pasear', undefined, { aux: 'beide', note: MOVE }),
  R('A2', 'missen', 'mis', 'echar de menos', undefined, { note: 'También es perder un tren.' }),
  R('A2', 'hopen', 'hoop', 'esperar', undefined, { note: 'Tener esperanza. Esperar el bus es «wachten».' }),
  R('A2', 'invullen', 'vul', 'rellenar', undefined, { prefix: 'in' }),
  R('A2', 'opruimen', 'ruim', 'ordenar', undefined, { prefix: 'op' }),
  R('A2', 'uitleggen', 'leg', 'explicar', '~,expliqué', { prefix: 'uit' }),
  R('A2', 'verhuizen', 'verhuis', 'mudarse', undefined, { aux: 'zijn', note: 'La raíz es «verhuiz-»: «verhuisde».' }),
  R('A2', 'ontmoeten', 'ontmoet', 'conocer', 'conozco', { note: 'Conocer a alguien por primera vez, o encontrarse.' }),
  I('A2', 'krijgen', 'krijg krijgt kreeg kregen gekregen', 'ij – ee – e', 'recibir'),
  I('A2', 'worden', 'word wordt werd werden geworden', 'único', 'volverse', 'vuelvo,volví,volvía,vuelto', { aux: 'zijn', note: 'También forma la voz pasiva.' }),
  I('A2', 'vergeten', 'vergeet vergeet vergat vergaten vergeten', 'e – a – e', 'olvidar', undefined, { aux: 'beide', note: '«Ik ben zijn naam vergeten» (no me acuerdo); «ik heb mijn sleutels vergeten» (me las dejé).' }),
  I('A2', 'laten', 'laat laat liet lieten gelaten', 'aa – ie – aa', 'dejar'),
  I('A2', 'houden', 'houd houdt hield hielden gehouden', 'pasado en ie', 'mantener', 'mantengo,mantuve,mantenía,mantenido,mantendré', { note: '«Houden van» es querer o encantar. Se oye «ik hou».' }),
  I('A2', 'dragen', 'draag draagt droeg droegen gedragen', 'aa – oe – aa', 'llevar', undefined, { note: 'Llevar ropa o cargar con algo.' }),
  I('A2', 'sluiten', 'sluit sluit sloot sloten gesloten', 'ui – oo – o', 'cerrar', 'cierro'),
  I('A2', 'verliezen', 'verlies verliest verloor verloren verloren', 'ie – oo – o', 'perder', 'pierdo'),
  I('A2', 'winnen', 'win wint won wonnen gewonnen', 'i – o – o', 'ganar'),
  I('A2', 'vliegen', 'vlieg vliegt vloog vlogen gevlogen', 'ie – oo – o', 'volar', 'vuelo', { aux: 'beide', note: MOVE }),
  I('A2', 'zwemmen', 'zwem zwemt zwom zwommen gezwommen', 'e – o – o', 'nadar', undefined, { aux: 'beide', note: MOVE }),
  I('A2', 'vertrekken', 'vertrek vertrekt vertrok vertrokken vertrokken', 'e – o – o', 'salir', 'salgo,,,,saldré', { aux: 'zijn' }),
  I('A2', 'verkopen', 'verkoop verkoopt verkocht verkochten verkocht', 'pasado en -cht', 'vender'),
  I('A2', 'kiezen', 'kies kiest koos kozen gekozen', 'ie – oo – o', 'elegir', 'elijo'),
  I('A2', 'vallen', 'val valt viel vielen gevallen', 'pasado en ie', 'caerse', 'caigo,caí,caía,caído', { aux: 'zijn' }),
  I('A2', 'lachen', 'lach lacht lachte lachten gelachen', 'mixto', 'reír', 'río,reí,reía,reído,reiré', { kind: 'mixto', note: 'Pasado regular, participio irregular.' }),
  I('A2', 'wassen', 'was wast waste wasten gewassen', 'mixto', 'lavar', undefined, { kind: 'mixto', note: 'Pasado regular, participio irregular.' }),
  I('A2', 'aankomen', 'kom komt kwam kwamen aangekomen', 'único', 'llegar', '~,llegué', { prefix: 'aan', aux: 'zijn' }),
  I('A2', 'afspreken', 'spreek spreekt sprak spraken afgesproken', 'e – a – o', 'quedar', undefined, { prefix: 'af' }),
  I('A2', 'meenemen', 'neem neemt nam namen meegenomen', 'e – a – o', 'llevarse', '~', { prefix: 'mee' }),

  // B1
  R('B1', 'solliciteren', 'solliciteer', 'solicitar un trabajo', undefined, { note: 'Presentarse a un puesto. Con «naar» o «op».' }),
  R('B1', 'beslissen', 'beslis', 'decidir'),
  R('B1', 'veranderen', 'verander', 'cambiar', undefined, { aux: 'beide', note: '«Ik ben veranderd» (he cambiado yo); «ik heb het veranderd» (lo he cambiado).' }),
  R('B1', 'verbeteren', 'verbeter', 'mejorar'),
  R('B1', 'regelen', 'regel', 'organizar', '~,organicé'),
  R('B1', 'voorstellen', 'stel', 'proponer', 'propongo,propuse,proponía,propuesto,propondré', { prefix: 'voor' }),
  I('B1', 'inschrijven', 'schrijf schrijft schreef schreven ingeschreven', 'ij – ee – e', 'inscribir', ',,,inscrito', { prefix: 'in' }),
  I('B1', 'sterven', 'sterf sterft stierf stierven gestorven', 'pasado en ie', 'morir', 'muero,,,muerto', { aux: 'zijn' }),
  I('B1', 'schrikken', 'schrik schrikt schrok schrokken geschrokken', 'i – o – o', 'asustarse', '~', { aux: 'zijn' }),
  I('B1', 'bespreken', 'bespreek bespreekt besprak bespraken besproken', 'e – a – o', 'comentar'),
  I('B1', 'verbieden', 'verbied verbiedt verbood verboden verboden', 'ie – oo – o', 'prohibir', '~prohíbo'),
  I('B1', 'bedriegen', 'bedrieg bedriegt bedroog bedrogen bedrogen', 'ie – oo – o', 'engañar'),
];
