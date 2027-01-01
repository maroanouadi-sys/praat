import { parseUnits, withPron } from '../../data/dsl.ts';
import { read } from './read.ts';

/** Vocabulario por temas. */
export const VOCAB_UNITS = withPron(parseUnits(`
== u11|A0|Lo que te rodea
# Gente y familia|12 palabras para hablar de personas
mama | la madre, mamá
tata | el padre, papá
brat | el hermano
siostra | la hermana
syn | el hijo
córka | la hija
przyjaciel | el amigo
kobieta | la mujer
mężczyzna | el hombre
dziecko | el niño, la niña |  | Es neutro. Plural: «dzieci».
babcia | la abuela
dziadek | el abuelo
> Enseñas una foto.
< Kto to jest? | ¿Quién es?
- To moja siostra. | Es mi hermana.
< A ta kobieta? | ¿Y esta mujer?
- To moja mama. | Es mi madre.
# Comer y beber|12 palabras de la mesa
chleb | el pan
woda | el agua
mleko | la leche
kawa | el café
herbata | el té
ser | el queso
mięso | la carne
ryba | el pescado
zupa | la sopa
jajko | el huevo
cukier | el azúcar
masło | la mantequilla
> Desayunas en casa de un amigo.
< Kawa czy herbata? | ¿Café o té?
- Poproszę herbatę. | Té, por favor.
< Tu jest chleb, ser i masło. | Aquí hay pan, queso y mantequilla.
- Dziękuję! Bardzo smaczne. | ¡Gracias! Muy rico.
# Cosas de cada día|12 cosas que usas a diario
telefon | el teléfono
klucz | la llave
pieniądze | el dinero |  | En polaco es plural.
torba | el bolso, la bolsa
książka | el libro
bilet | el billete
zegarek | el reloj |  | El de pulsera. El de pared es «zegar».
stół | la mesa
krzesło | la silla
drzwi | la puerta |  | En polaco es plural.
okno | la ventana
samochód | el coche
> Sales de casa con prisa.
< Masz klucz? | ¿Tienes la llave?
- Tak. Gdzie jest telefon? | Sí. ¿Dónde está el teléfono?
< Na stole. | En la mesa.
- Dzięki! | ¡Gracias!

== u12|A1|Mercado y casa
# Fruta y verdura|12 palabras del mercado
jabłko | la manzana
banan | el plátano
pomarańcza | la naranja
cytryna | el limón
truskawka | la fresa
winogrona | la uva |  | En polaco es plural.
ziemniak | la patata
pomidor | el tomate
ogórek | el pepino
cebula | la cebolla
marchewka | la zanahoria
kapusta | la col
> Compras en el mercado.
< Co podać? | ¿Qué le pongo?
- Kilogram jabłek, proszę. | Un kilo de manzanas, por favor.
< Coś jeszcze? | ¿Algo más?
- Tak, trzy ogórki. | Sí, tres pepinos.
# La casa|12 palabras de tu piso
dom | la casa
mieszkanie | el piso
pokój | la habitación
kuchnia | la cocina
łazienka | el baño
łóżko | la cama
szafa | el armario
lodówka | la nevera
lampa | la lámpara
lustro | el espejo
schody | la escalera |  | En polaco es plural.
podłoga | el suelo
> Enseñas tu piso nuevo.
< Ile jest pokoi? | ¿Cuántas habitaciones hay?
- Dwa pokoje i kuchnia. | Dos habitaciones y una cocina.
< Gdzie jest łazienka? | ¿Dónde está el baño?
- Tutaj, po prawej. | Aquí, a la derecha.
# Ropa|12 prendas
koszula | la camisa
spodnie | los pantalones
sukienka | el vestido
spódnica | la falda
płaszcz | el abrigo
kurtka | la chaqueta
buty | los zapatos
skarpetki | los calcetines
czapka | el gorro
szalik | la bufanda
rękawiczki | los guantes
sweter | el jersey
> Fuera hace mucho frío.
< Jest zimno. Masz rękawiczki? | Hace frío. ¿Tienes guantes?
- Tak, ale nie mam czapki. | Sí, pero no tengo gorro.
< Weź moją. | Toma el mío.
- Dziękuję! | ¡Gracias!

== u13|A2|Cuerpo, calle y adjetivos
# El cuerpo y la salud|12 palabras para el médico
głowa | la cabeza
ręka | la mano, el brazo |  | Plural irregular: «ręce».
noga | la pierna, el pie
oko | el ojo |  | Plural irregular: «oczy».
ucho | la oreja, el oído |  | Plural irregular: «uszy».
ząb | el diente, la muela
gardło | la garganta
plecy | la espalda |  | En polaco es plural.
brzuch | la barriga, el estómago
serce | el corazón
lekarstwo | la medicina
apteka | la farmacia
> Estás en la farmacia.
< W czym mogę pomóc? | ¿En qué puedo ayudarle?
- Boli mnie ząb. | Me duele una muela.
< To lekarstwo jest bardzo dobre. | Esta medicina es muy buena.
- Dziękuję. Ile kosztuje? | Gracias. ¿Cuánto cuesta?
# La ciudad|12 sitios
ulica | la calle
sklep | la tienda
dworzec | la estación de tren
lotnisko | el aeropuerto
szpital | el hospital
szkoła | la escuela
kościół | la iglesia
most | el puente
plac | la plaza
park | el parque
biblioteka | la biblioteca
poczta | el correo, la oficina de correos
> Un turista te pregunta.
< Czy jest tu jakiś park? | ¿Hay un parque por aquí?
- Tak, za kościołem. | Sí, detrás de la iglesia.
< A dworzec? | ¿Y la estación de tren?
- Blisko mostu. | Cerca del puente.
# Cómo son las cosas|12 adjetivos muy usados
duży | grande |  | Cambia: duży (m.), duża (f.), duże (n.).
mały | pequeño
nowy | nuevo
stary | viejo
dobry | bueno
zły | malo
drogi | caro |  | También es «querido».
tani | barato
ładny | bonito
trudny | difícil
łatwy | fácil
zimny | frío
> Comparáis dos teléfonos.
< Ten telefon jest dobry, ale drogi. | Este teléfono es bueno, pero caro.
- A tamten? | ¿Y aquel?
< Jest tani, ale stary. | Es barato, pero viejo.
- Wezmę nowy. | Me llevo el nuevo.

== u14|B1|Trabajo, naturaleza y emociones
# En el trabajo|12 palabras de oficina
praca | el trabajo
szef | el jefe
kolega z pracy | el compañero de trabajo
firma | la empresa
pensja | el sueldo
spotkanie | la reunión
umowa | el contrato
urlop | las vacaciones
doświadczenie | la experiencia
zwolnienie | el despido
awans | el ascenso
klient | el cliente
> Hablas con una compañera.
< Kiedy jest spotkanie? | ¿Cuándo es la reunión?
- O dziesiątej, z szefem. | A las diez, con el jefe.
< A kiedy masz urlop? | ¿Y cuándo tienes vacaciones?
- W sierpniu. | En agosto.
# Naturaleza y tiempo|12 palabras de fuera de casa
słońce | el sol |  | La «ł» suena como una u corta.
deszcz | la lluvia
śnieg | la nieve
wiatr | el viento
las | el bosque
jezioro | el lago
rzeka | el río
góra | la montaña
drzewo | el árbol
kwiat | la flor
zwierzę | el animal
niebo | el cielo
> Preparáis una excursión.
< Czy w górach będzie śnieg? | ¿Habrá nieve en la montaña?
- Nie, będzie słońce. | No, habrá sol.
< Idziemy nad jezioro czy nad rzekę? | ¿Vamos al lago o al río?
- Nad jezioro. Tam jest piękny las. | Al lago. Allí hay un bosque precioso.
# Sentimientos|12 palabras para decir cómo estás
radość | la alegría
smutek | la tristeza
strach | el miedo
złość | la rabia
miłość | el amor
nadzieja | la esperanza
niespodzianka | la sorpresa
duma | el orgullo
zazdrość | la envidia
zaufanie | la confianza
zmęczenie | el cansancio
szczęście | la felicidad |  | También es «suerte».
> Hablas de una película.
< O czym jest film? | ¿De qué trata la película?
- O miłości i nadziei. | Del amor y de la esperanza.
< Czy jest smutny? | ¿Y es triste?
- Trochę, ale dobrze się kończy. | Un poco, pero acaba bien.

== u15|B2|Mundo de hoy
# Sociedad y política|12 palabras de las noticias
rząd | el gobierno
wybory | las elecciones
ustawa | la ley
prawo do czegoś | el derecho a algo
obywatel | el ciudadano
społeczeństwo | la sociedad
wolność | la libertad
równość | la igualdad
wojna | la guerra
pokój na świecie | la paz |  | «Pokój» es «paz» y también «habitación».
władza | el poder
granica | la frontera
> Comentáis las noticias.
< Kiedy są wybory? | ¿Cuándo son las elecciones?
- W październiku. | En octubre.
< Myślisz, że rząd się zmieni? | ¿Crees que cambiará el gobierno?
- Trudno powiedzieć. | Es difícil decirlo.
# Economía|12 palabras de dinero
cena | el precio
podatek | el impuesto
dług | la deuda
kredyt | el crédito
wydatki | los gastos
dochody | los ingresos
zysk | el beneficio
strata | la pérdida
konkurencja | la competencia
popyt | la demanda
podaż | la oferta |  | La del mercado. Una oferta concreta es «oferta».
wzrost | el crecimiento
> Habláis de la empresa.
< Jak idzie firmie? | ¿Cómo va la empresa?
- Popyt rośnie, ale wydatki też. | La demanda crece, pero los gastos también.
< Jest zysk? | ¿Hay beneficios?
- Jeszcze nie. | Todavía no.
# Medio ambiente y tecnología|12 palabras de futuro
środowisko | el medio ambiente
zanieczyszczenie | la contaminación
śmieci | la basura |  | En polaco es plural.
recykling | el reciclaje
zmiana klimatu | el cambio climático
rozwój | el desarrollo
badanie | la investigación
odkrycie | el descubrimiento
urządzenie | el dispositivo
sieć | la red
bezpieczeństwo | la seguridad
dane | los datos
> Habláis de una noticia científica.
< Jest nowe odkrycie. | Hay un nuevo descubrimiento.
- W jakiej dziedzinie? | ¿En qué campo?
< W ochronie środowiska. | En la protección del medio ambiente.
- Bardzo ciekawe. | Qué interesante.
`, true), read);

/** Lecciones cuyas palabras no son sustantivos. */
export const ADJECTIVE_LESSON = 'Cómo son las cosas';
