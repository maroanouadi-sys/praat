import { parseSounds } from '../../data/dsl.ts';
import { read } from './read.ts';

export const SOUNDS = parseSounds(`
acento | acento | Dónde va la fuerza | Casi siempre en la penúltima sílaba, como «casa» o «mañana». Da igual lo larga que sea la palabra. | herbata = té ; samochód = coche ; kobieta = mujer ; wieczorem = por la noche
sz | sz / ś / si | Dos formas de pedir silencio | «Sz» es el «shhh» de toda la vida, con la lengua hacia atrás. «Ś» es más fina, casi sonriendo. Delante de vocal se escribe «si». | szkoła = escuela ; kasza = cereal cocido ; środa = miércoles ; siostra = hermana
cz | cz / ć / ci | Dos ches | «Cz» es una ch fuerte. «Ć» es más suave y sonriente. Delante de vocal se escribe «ci». | czas = tiempo ; czekolada = chocolate ; cześć = hola ; ciasto = pastel
rz | ż / rz / ź / zi | Un zumbido | «Ż» y «rz» suenan igual: la ll argentina de «lluvia». «Ź» es lo mismo, más fina. | żaba = rana ; morze = mar ; rzeka = río ; źle = mal
c | c / dz | La c nunca es k | «C» suena «ts», como en «pizza». «Dz» es la misma, con zumbido. Pero «ch» es nuestra jota. | noc = noche ; cena = precio ; pieniądze = dinero ; chleb = pan
dź | dź / dzi / dż | La «y» de «yo» | Suena como la «y» de «yo» dicha con fuerza. | dzień = día ; dziecko = niño ; dziadek = abuelo ; dżem = mermelada
ł | ł / w | La l cruzada y la uve | «Ł» es una u rápida, como en «hueso». «W» es una v de verdad: los dientes tocan el labio. | ładny = bonito ; mały = pequeño ; woda = agua ; wino = vino
ą | ą / ę | Vocales con nariz | «Ą» suena «on», no «an». «Ę» suena «en». Al final de palabra, «ę» es casi una e. | są = son ; wąż = serpiente ; ręka = mano ; pięć = cinco
y | y / i | Dos íes | «I» es la nuestra. «Y» se hace con la lengua más atrás, entre i y e. | ty = tú ; my = nosotros ; syn = hijo ; miły = amable
z | z / s | La zeta zumba | «Z» es una s con zumbido, como una abeja. Nunca la zeta española. | zupa = sopa ; zero = cero ; koza = cabra ; ser = queso
ó | ó / u | Una u con sombrero | «Ó» y «u» suenan exactamente igual: u. | góra = montaña ; córka = hija ; stół = mesa ; ulica = calle
racimos | szcz / prz / trz | Consonantes en fila | No metas ninguna vocal. Empieza despacio: sh-ch. | szczęście = felicidad ; przepraszam = perdón ; trzy = tres ; deszcz = lluvia
`).map((s) => ({ ...s, words: s.words.map((w) => ({ ...w, pron: read(w.nl) })) }));
