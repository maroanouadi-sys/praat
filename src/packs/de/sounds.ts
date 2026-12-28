import { parseSounds } from '../../data/dsl.ts';

export const SOUNDS = parseSounds(`
umlaut-u|ü|La i con labios de u|Di una «i» larga y, sin mover la lengua, pon los labios como para silbar. Si la confundes con la u, cambia la palabra: schon (ya) y schön (bonito) hacen lo mismo con la ö.|fünf = cinco = fünf ; über = sobre = üüba ; Tür = puerta = tüüa ; Bücher = libros = büüja
umlaut-o|ö|La e con labios de o|Di una «e» y redondea los labios. No es una «o» ni una «oe».|schön = bonito = shöön ; hören = oír = höören ; Köln = Colonia = köln ; zwölf = doce = tsvölf
ich|ch suave|El susurro de «ich»|Tras e, i, ä, ö, ü y consonante. Di una «i» y sopla sin voz: no llega a ser ni nuestra j ni una sh.|ich = yo = ij ; nicht = no = nijt ; Milch = leche = milj ; Mädchen = chica = méetjen
ach|ch fuerte|Nuestra jota|Tras a, o, u y au. Es la j española: aquí juegas con ventaja.|acht = ocho = ajt ; Buch = libro = buuj ; auch = también = áuj ; Nacht = noche = najt
z|z|Siempre «ts»|Nunca es nuestra z. Es una t y una s muy pegadas, incluso al principio.|zehn = diez = tseen ; Zeit = tiempo = tsait ; Zucker = azúcar = tsúka ; Platz = plaza = plats
w-v|w y v|La w vibra; la v es f|La «w» se dice con los dientes sobre el labio y vibrando, distinta de la b. La «v» suele ser una f.|Wasser = agua = vása ; wir = nosotros = víia ; Vater = padre = fáata ; vier = cuatro = fíia
s-sch|sch, sp, st|La sh de pedir silencio|«Sch» es el «shh» de pedir silencio. «Sp» y «st» al principio de palabra también empiezan así.|Schule = escuela = shúule ; Straße = calle = shtráase ; sprechen = hablar = shpréjen ; Tisch = mesa = tish
s-sonora|s delante de vocal|Una s que zumba|Delante de vocal la s vibra como una abeja. «ss» y «ß» son la s española.|Sonne = sol = sóne ; sehen = ver = séen ; Straße = calle = shtráase ; Wasser = agua = vása
larga|vocal larga o corta|La duración cambia la palabra|Vocal + h, vocal doble o una sola consonante detrás: larga. Dos consonantes detrás: corta y seca.|Staat = estado = shtaat ; Stadt = ciudad = shtat ; Miete = alquiler = míite ; Mitte = centro = míte
er|r final|Casi una «a»|Al final de sílaba la r no se pronuncia: «-er» suena como una «a» corta. Al principio se hace en la garganta.|Lehrer = profesor = léera ; Wetter = tiempo = véta ; Uhr = hora = úa ; rot = rojo = root
final|b, d, g finales|Se endurecen|Al final de palabra, b suena p, d suena t y g suena k.|halb = medio = jalp ; Hund = perro = junt ; Tag = día = taak ; Geld = dinero = guelt
`);
