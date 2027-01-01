import { parseSounds } from '../../data/dsl.ts';

export const SOUNDS = parseSounds(`
th-sorda|th|La zeta de Madrid|Lengua entre los dientes y aire, como la z de «zapato». No es «t» ni «f».|think = pensar = zink ; three = tres = zri ; bath = baño = baz ; thanks = gracias = zanks
th-sonora|th|La d de «cada»|Misma postura, pero con voz: como la d suave entre vocales. Es la de las palabritas más usadas.|this = este = dis ; mother = madre = máda ; they = ellos = déi ; brother = hermano = bráda
i-larga|ee, ea / i|Larga o corta|La larga es una i sonriendo y sostenida. La corta queda entre i y e, relajada. Cambia el significado: sheep es oveja y ship, barco.|sheep = oveja = shiip ; ship = barco = ship ; leave = irse = liiv ; live = vivir = liv
schwa|a, e, o sin acento|La vocal perezosa|La más frecuente del inglés: una vocal neutra, sin abrir casi la boca. Aparece donde no cae el acento.|about = sobre = abáut ; teacher = profesor = tícha ; banana = plátano = banána ; problem = problema = próblem
a-cat|a / u|Cat y cut|La de «cat» se dice con la boca muy abierta, entre a y e. La de «cut» es una a corta y seca.|cat = gato = kat ; cut = cortar = kat, corta ; bag = bolso = bag ; bus = autobús = bas
s-inicial|sp, st, sk|Sin «e» delante|Empieza directamente por la s, como si pidieras silencio: ssspain. Nunca «espein».|Spain = España = spéin ; street = calle = strit ; school = colegio = skul ; stop = parar = stop
v-b|v y b|No son iguales|La v se dice con los dientes de arriba sobre el labio de abajo, y vibra. La b, cerrando los labios.|very = muy = véri ; berry = baya = béri ; vote = voto = vóut ; boat = barco = bóut
h|h|Solo aire|Como si empañaras un cristal. Es mucho más floja que la jota, y casi nunca es muda.|hello = hola = jelóu ; house = casa = jáus ; hungry = hambriento = jángri ; hour = hora = áua, muda
sh-ch|sh y ch|Silencio y chocolate|«Sh» es pedir silencio; «ch», nuestra ch.|shoes = zapatos = shus ; choose = elegir = chus ; wash = lavar = uósh ; watch = reloj = uóch
j-y|j, g suave / y|Ni jota ni y|La j empieza con un golpe de d: «dy». La y es una i rápida. Yes y jazz no empiezan igual.|job = empleo = dyob ; yes = sí = iés ; orange = naranja = órindch ; year = año = íer
r|r|Sin vibrar|La lengua se curva hacia atrás y no toca nada. En inglés británico, la r al final no se pronuncia.|red = rojo = red ; right = derecha = ráit ; car = coche = kaa ; water = agua = uóta
mudas|kn, wr, mb, gh, l|Letras que no suenan|La ortografía engaña: aprende cada palabra oyéndola, no leyéndola.|know = saber = nóu ; write = escribir = ráit ; lamb = cordero = lam ; night = noche = náit ; walk = caminar = uók
ed|-ed|El pasado, de tres formas|Suena «t» tras p, k, f, s, sh y ch; «d» en casi todo lo demás. Solo se oye «id» si el verbo acaba en t o d.|worked = trabajó = uérkt ; lived = vivió = livd ; wanted = quiso = uóntid ; stopped = paró = stopt
`);
