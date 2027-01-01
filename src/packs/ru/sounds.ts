import { parseSounds } from '../../data/dsl.ts';
import { read } from './read.ts';

export const SOUNDS = parseSounds(`
acento | acento | Dónde va la fuerza | Puede caer en cualquier sílaba y no se escribe. Por eso la app pone la tilde en la pronunciación. Si hay «ё», el acento está ahí. | вода = agua ; книга = libro ; хорошо = bien ; самолёт = avión
о | о → a | La o que se vuelve a | La «о» solo suena «o» si lleva el acento. Sin él, suena «a». | молоко = leche ; окно = ventana ; город = ciudad ; она = ella
е | е / я | Vocales que se encogen | Sin acento, «е» y «я» suenan casi como una i. | сестра = hermana ; река = río ; язык = lengua ; девять = nueve
ы | ы / и | Dos íes | «И» es la nuestra. «Ы» se hace con la lengua más atrás, como si dijeras u sin redondear los labios. | ты = tú ; мы = nosotros ; сыр = queso ; сын = hijo
ж | ж / ш | Zumbido y silencio | «Ш» es «shhh». «Ж» es lo mismo con zumbido: la ll argentina de «lluvia». | жена = esposa ; нож = cuchillo ; школа = escuela ; каша = gachas
щ | щ / ч | Más finas | «Щ» es una sh larga y sonriente. «Ч» es nuestra ch. | борщ = sopa de remolacha ; площадь = plaza ; чай = té ; час = hora
ц | ц / з | ts y zumbido | «Ц» suena «ts», como en «pizza». «З» es una s que zumba como una abeja. | цена = precio ; отец = padre ; зима = invierno ; роза = rosa
х | х / г | Jota y ge | «Х» es nuestra jota, más suave. «Г» es la g de «gato», también delante de e, i. | хлеб = pan ; хорошо = bien ; гора = montaña ; книги = libros
в | в / б | Uve y be | «В» es una v de verdad: los dientes tocan el labio. «Б» es la nuestra de «bomba». | вино = vino ; вода = agua ; банк = banco ; брат = hermano
ь | ь | El signo blando | No suena: ablanda la consonante anterior, como si fuera a seguir una i. «Нь» es nuestra ñ. | день = día ; соль = sal ; мать = madre ; семь = siete
final | б д г в ж з | Al final se apagan | En último lugar pierden el zumbido: б suena p, д suena t, г suena k. | хлеб = pan ; год = año ; друг = amigo ; нож = cuchillo
racimos | вст / здр | Consonantes en fila | No metas ninguna vocal. Algunas ni se pronuncian. | здравствуйте = buenos días ; встреча = encuentro ; взгляд = mirada ; праздник = fiesta
`).map((s) => ({ ...s, words: s.words.map((w) => ({ ...w, pron: read(w.nl) })) }));
