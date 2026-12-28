import type { LevelQuestion } from '../../data/types.ts';
import { placement as q } from '../../data/topic.ts';

export const PLACEMENT: LevelQuestion[] = [
  q('A0', '¿Qué significa «Tot ziens»?', 'Adiós', ['Gracias', 'Buenos días'], 'Es la despedida habitual.'),
  q('A0', '«Me llamo Ana»', 'Ik heet Ana', ['Ik heb Ana', 'Mij heet Ana'], 'Heten no es reflexivo.'),
  q('A0', '«¿Dónde vives?»', 'Waar woon je?', ['Waar je woont?', 'Hoe woon je?'], 'En las preguntas el verbo va antes del sujeto.'),
  q('A0', '«Tengo treinta años»', 'Ik ben dertig jaar', ['Ik heb dertig jaar', 'Ik ben drie jaar'], 'La edad va con zijn.'),
  q('A1', '«Mañana trabajo»', 'Morgen werk ik', ['Morgen ik werk', 'Morgen werken ik'], 'El verbo ocupa el segundo lugar.'),
  q('A1', '«No tengo tiempo»', 'Ik heb geen tijd', ['Ik heb niet tijd', 'Ik niet heb tijd'], 'Geen niega nombres sin artículo.'),
  q('A1', '«Het is half acht». ¿Qué hora es?', '7:30', ['8:30', '8:00'], 'Media hora antes de las ocho.'),
  q('A1', '«Quiero comprar un café»', 'Ik wil een koffie kopen', ['Ik wil kopen een koffie', 'Ik wil een koffie te kopen'], 'El infinitivo va al final y sin «te».'),
  q('A2', '«Fui a Ámsterdam»', 'Ik ben naar Amsterdam gegaan', ['Ik heb naar Amsterdam gegaan', 'Ik ben naar Amsterdam gegaat'], 'Gaan se conjuga con zijn, y el participio va al final.'),
  q('A2', 'Ik kom niet, omdat …', 'ik ziek ben', ['ik ben ziek', 'ben ik ziek'], 'Tras omdat, el verbo va al final.'),
  q('A2', '«Llevo dos años viviendo aquí»', 'Ik woon hier al twee jaar', ['Ik heb hier twee jaar gewoond', 'Ik woonde hier twee jaar'], 'Sigue siendo verdad: presente + al.'),
  q('A2', 'Pasado de «reizen»: ik …', 'reisde', ['reiste', 'ries'], 'La raíz es «reiz-», y la z no está en ’t kofschip.'),
  q('B1', '«Si tuviera tiempo, iría»', 'Als ik tijd had, zou ik gaan', ['Als ik tijd had, ik zou gaan', 'Als ik tijd zal hebben, ga ik'], 'Imperfectum + zou, con inversión.'),
  q('B1', '«Cuando era pequeño…»', 'Toen ik klein was…', ['Als ik klein was…', 'Wanneer was ik klein…'], 'Toen para una época del pasado.'),
  q('B1', '«He tenido que trabajar»', 'Ik heb moeten werken', ['Ik heb gemoeten werken', 'Ik ben moeten werken'], 'Doble infinitivo.'),
  q('B2', '«Cuanto más esperas, más caro se vuelve»', 'Hoe langer je wacht, hoe duurder het wordt', ['Hoe meer je wacht, meer duur het wordt', 'Hoe langer wacht je, hoe duurder wordt het'], 'Hoe + comparativo en las dos partes, con el verbo al final.'),
  q('B2', '«Dat valt best mee» significa…', 'No es para tanto', ['Se cae enseguida', 'Viene con nosotros'], 'Meevallen: resultar mejor de lo esperado.'),
  q('B2', '«Eso tendría que haberse hecho ayer»', 'Dat had gisteren gedaan moeten worden', ['Dat had gisteren moeten doen', 'Dat heeft gisteren gemoeten gedaan'], 'Pasiva con modal: participio + moeten + worden.'),
  q('B2', '«De minister zou aftreden», en una noticia:', 'Se dice que va a dimitir', ['Ha dimitido seguro', 'Le gustaría dimitir'], '«Zou» marca que es una información sin confirmar.'),
  q('B1', '«Aquí se habla neerlandés»', 'Hier wordt Nederlands gesproken', ['Hier spreekt zich Nederlands', 'Hier is Nederlands spreken'], 'Pasiva con worden.'),
];
