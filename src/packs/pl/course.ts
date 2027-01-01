import { lessonsOf, parseUnits, phrasesOf, weave, withPron } from '../../data/dsl.ts';
import { read } from './read.ts';
import { VOCAB_UNITS } from './vocab.ts';

export type { Lesson, Phrase, Unit } from '../../data/lesson.ts';

/** Las claves dependen del orden: añade unidades y lecciones siempre al final. */
const MAIN = withPron(parseUnits(`
== u1|A0|Primeras palabras
# Saludar|Saludar, despedirte y dar las gracias
Cześć! | ¡Hola! (a un amigo) |  | Vale para «hola» y para «adiós», solo con confianza.
Dzień dobry! | Buenos días (formal) |  | Sirve todo el día, también por la tarde.
Dobry wieczór! | Buenas noches, al llegar |  | Desde que anochece.
Co słychać? | ¿Qué tal? |  | Literalmente: «¿qué se oye?».
Dziękuję! | Gracias |  | La «ę» final suena casi como una e normal.
Do widzenia! | Adiós (formal) |  | Literalmente: «hasta la vista».
> Entras en una tienda pequeña por la mañana.
< Dzień dobry! | ¡Buenos días!
- Dzień dobry! | ¡Buenos días!
< Proszę bardzo. | Aquí tiene.
- Dziękuję! Do widzenia! | ¡Gracias! Adiós.
# Presentarte|Decir tu nombre y de dónde eres
Jak masz na imię? | ¿Cómo te llamas? |  | Literalmente: «¿cómo tienes de nombre?».
Mam na imię Ana | Me llamo Ana |  | Con nombre y apellido: «Nazywam się…».
Jestem z Hiszpanii | Soy de España |  | «Hiszpania» cambia a «Hiszpanii» detrás de «z».
Bardzo mi miło | Encantado, mucho gusto |  | Literalmente: «muy agradable para mí».
A ty? | ¿Y tú? |  | Formal: «A pan?» a un hombre, «A pani?» a una mujer.
Mówię trochę po polsku | Hablo un poco de polaco |  | «Po polsku»: en polaco.
> Conoces a alguien en una fiesta.
< Cześć! Jak masz na imię? | ¡Hola! ¿Cómo te llamas?
- Mam na imię Ana. A ty? | Me llamo Ana. ¿Y tú?
< Marek. Skąd jesteś? | Yo, Marek. ¿De dónde eres?
- Jestem z Hiszpanii. Bardzo mi miło. | Soy de España. Mucho gusto.
# Entenderse|Salir del paso cuando no entiendes
Tak, proszę | Sí, por favor |  | «Proszę» es por favor, de nada, aquí tiene y adelante.
Nie, dziękuję | No, gracias
Przepraszam | Perdone, disculpe |  | Para pedir perdón y para llamar la atención.
Nie rozumiem | No entiendo |  | La negación siempre va delante del verbo.
Proszę mówić wolniej | Más despacio, por favor
Czy mówi pan po angielsku? | ¿Habla usted inglés? |  | A una mujer: «Czy mówi pani…?».
> Te paran en la calle y hablan muy deprisa.
< Przepraszam, która jest godzina? | Perdone, ¿sabe qué hora es?
- Przepraszam, nie rozumiem. | Perdone, no entiendo.
< Czy mówi pan po angielsku? | ¿Habla usted inglés?
- Tak, trochę. | Sí, un poco.

== u2|A0|Primeros recados
# En la cafetería|Pedir algo de beber y de comer
Poproszę kawę | Un café, por favor |  | «Poproszę» es «póngame, por favor». «Kawa» pasa a «kawę».
Herbata z cytryną | Un té con limón |  | Detrás de «z» (con), la palabra cambia.
Czy jest woda niegazowana? | ¿Tienen agua sin gas? |  | «Czy» abre las preguntas de sí o no.
To jest bardzo smaczne | Está muy rico
Poproszę rachunek | La cuenta, por favor
Czy mogę zapłacić kartą? | ¿Puedo pagar con tarjeta? |  | «Mogę» es «puedo».
> Te sientas en una cafetería.
< Co podać? | ¿Qué desea?
- Poproszę kawę. | Un café, por favor.
< Coś jeszcze? | ¿Algo más?
- Nie, dziękuję. Czy mogę zapłacić kartą? | No, gracias. ¿Puedo pagar con tarjeta?
# Números y precios|Contar hasta diez y preguntar cuánto cuesta
Jeden, dwa, trzy | Uno, dos, tres
Cztery, pięć, sześć | Cuatro, cinco, seis
Siedem, osiem, dziewięć, dziesięć | Siete, ocho, nueve, diez
Ile to kosztuje? | ¿Cuánto cuesta esto?
To kosztuje dwadzieścia złotych | Cuesta veinte eslotis |  | «Złoty» significa «dorado».
To jest za drogie | Es demasiado caro |  | «Za» delante de un adjetivo es «demasiado».
> Preguntas en un puesto del mercado.
- Ile to kosztuje? | ¿Cuánto cuesta esto?
< Dziesięć złotych. | Diez eslotis.
- Dobrze. Poproszę dwa. | Bien. Dos, por favor.
< Proszę. | Aquí tiene.
# Encontrar lo básico|Preguntar dónde está algo y pedir ayuda
Gdzie jest toaleta? | ¿Dónde está el baño?
Jest po prawej stronie | Está a la derecha
Jest po lewej | Está a la izquierda
To jest blisko | Está aquí cerca
Czy może mi pan pomóc? | ¿Me puede ayudar? |  | A una mujer: «Czy może mi pani pomóc?».
Potrzebuję lekarza | Necesito un médico
> Estás en una estación y no encuentras el baño.
- Przepraszam, gdzie jest toaleta? | Perdone, ¿dónde está el baño?
< Jest po prawej stronie. | Está a la derecha.
- Czy to daleko? | ¿Está lejos?
< Nie, to jest blisko. | No, está aquí cerca.

== u3|A1|Por la ciudad
# Preguntar el camino|Pedir indicaciones y entenderlas
Jak dojść do centrum? | ¿Cómo se va al centro? |  | A pie. En vehículo: «Jak dojechać…?».
Proszę iść prosto | Siga todo recto
Proszę skręcić w prawo na światłach | Gire a la derecha en el semáforo
To jest obok banku | Está al lado del banco |  | Tras «obok» el nombre cambia: bank → banku.
Czy to daleko stąd? | ¿Está lejos de aquí?
Zgubiłem się | Me he perdido |  | Si eres mujer: «Zgubiłam się».
> Buscas el museo.
- Przepraszam, jak dojść do muzeum? | Perdone, ¿cómo se va al museo?
< Proszę iść prosto, a potem w prawo. | Siga todo recto y luego a la derecha.
- Czy to daleko stąd? | ¿Está lejos de aquí?
< Nie, pięć minut pieszo. | No, cinco minutos a pie.
# Transporte|Comprar un billete y coger el tren
Poproszę bilet do Krakowa | Un billete a Cracovia, por favor |  | «Do» + lugar: Kraków → Krakowa.
O której odjeżdża pociąg? | ¿A qué hora sale el tren?
Z którego peronu? | ¿De qué vía?
Gdzie jest przystanek autobusowy? | ¿Dónde está la parada de autobús?
Muszę się przesiąść | Tengo que hacer transbordo
Pociąg jest opóźniony | El tren lleva retraso
> Estás en la taquilla de la estación.
- Poproszę bilet do Krakowa. | Un billete a Cracovia, por favor.
< Na dzisiaj? | ¿Para hoy?
- Tak. O której odjeżdża pociąg? | Sí. ¿A qué hora sale el tren?
< O trzeciej, z peronu drugiego. | A las tres, de la vía dos.
# De compras|Comprar ropa y comida
Tylko się rozglądam, dziękuję | Solo estoy mirando, gracias
Szukam czarnej kurtki | Busco una chaqueta negra |  | «Szukać» pide genitivo: «czarna kurtka» → «czarnej kurtki».
Czy mogę przymierzyć? | ¿Me la puedo probar?
Czy jest większy rozmiar? | ¿Tiene una talla más grande?
Wezmę to | Me lo llevo
Poproszę pół kilo pomidorów | Medio kilo de tomates, por favor |  | Tras una cantidad, los nombres van en genitivo.
> Entras en una tienda de ropa.
< Czy mogę w czymś pomóc? | ¿Le puedo ayudar?
- Tak, szukam czarnej kurtki. | Sí, busco una chaqueta negra.
< Proszę. Przymierzalnia jest po lewej. | Aquí tiene. El probador está a la izquierda.
- Dziękuję. Wezmę ją. | Gracias. Me la llevo.

== u4|A1|Mi vida
# La familia|Hablar de tu familia
Jestem żonaty | Estoy casado, tengo mujer |  | Una mujer dice «Jestem mężatką».
Mam dwoje dzieci | Tengo dos hijos |  | Con niños se usa «dwoje», no «dwa».
Moja siostra mieszka w Madrycie | Mi hermana vive en Madrid |  | «Madryt» pasa a «Madrycie» tras «w».
Ile masz lat? | ¿Cuántos años tienes?
Mam trzydzieści lat | Tengo treinta años |  | Con 2, 3 y 4 se dice «lata», no «lat».
Moi rodzice są już na emeryturze | Mis padres ya están jubilados
> Un compañero te pregunta por tu familia.
< Masz rodzeństwo? | ¿Tienes hermanos?
- Tak, moja siostra mieszka w Madrycie. | Sí, mi hermana vive en Madrid.
< A masz dzieci? | ¿Y tienes hijos?
- Tak, mam dwoje dzieci. | Sí, tengo dos hijos.
# Trabajo y rutina|Contar a qué te dedicas y cómo es tu día
Czym się zajmujesz? | ¿A qué te dedicas?
Pracuję w dużej firmie | Trabajo en una empresa grande
Jestem nauczycielem | Soy profesor |  | Tras «ser», la profesión va en instrumental: -em. «Profesora»: nauczycielką.
Wstaję o siódmej | Me levanto a las siete
Zaczynam pracę o dziewiątej | Empiezo a trabajar a las nueve
Wieczorem czytam albo oglądam telewizję | Por la noche leo o veo la tele
> Hablas con un vecino en el ascensor.
< Czym się zajmujesz? | ¿A qué te dedicas?
- Pracuję w dużej firmie. A ty? | Trabajo en una empresa grande. ¿Y tú?
< Jestem lekarzem. Zaczynam o siódmej. | Soy médico. Empiezo a las siete.
- Tak wcześnie! Ja zaczynam o dziewiątej. | ¡Qué pronto! Yo empiezo a las nueve.
# Quedar|Proponer un plan, aceptar y decir la hora
Masz czas w sobotę? | ¿Tienes tiempo el sábado?
Pójdziemy do kina? | ¿Vamos al cine?
Bardzo chętnie | Con mucho gusto
Niestety nie mogę | Por desgracia, no puedo
O której się spotkamy? | ¿A qué hora quedamos?
Spotkajmy się o szóstej przy wejściu | Quedamos a las seis en la entrada
> Un amigo te propone un plan.
< Masz czas w sobotę? | ¿Tienes tiempo el sábado?
- Tak. Pójdziemy do kina? | Sí. ¿Vamos al cine?
< Bardzo chętnie. O której się spotkamy? | Con mucho gusto. ¿A qué hora quedamos?
- O szóstej przy wejściu. | A las seis en la entrada.

== u5|A2|Resolver cosas
# En el médico|Explicar qué te pasa
Boli mnie głowa | Me duele la cabeza |  | «La cabeza» es el sujeto, como en español.
Mam gorączkę i kaszel | Tengo fiebre y tos
Od kiedy pana boli? | ¿Desde cuándo le duele?
Od trzech dni | Desde hace tres días
Mam alergię na penicylinę | Soy alérgico a la penicilina
Proszę brać jedną tabletkę dziennie | Tome una pastilla al día
> Estás en la consulta.
< Co panu dolega? | ¿Qué le ocurre?
- Boli mnie gardło i mam gorączkę. | Me duele la garganta y tengo fiebre.
< Od kiedy? | ¿Desde cuándo?
- Od trzech dni. | Desde hace tres días.
# En el hotel|Alojarte y pedir que arreglen algo
Mam rezerwację na nazwisko García | Tengo una reserva a nombre de García
Czy śniadanie jest wliczone w cenę? | ¿Está incluido el desayuno?
Do której trzeba opuścić pokój? | ¿Hasta qué hora hay que dejar la habitación?
Ogrzewanie nie działa | La calefacción no funciona
Nie ma ciepłej wody | No hay agua caliente |  | «No hay» es «nie ma» + genitivo.
Czy mogę zostawić tu bagaż? | ¿Puedo dejar aquí el equipaje?
> Llegas a la recepción.
- Dobry wieczór. Mam rezerwację na nazwisko García. | Buenas noches. Tengo una reserva a nombre de García.
< Poproszę paszport. | Su pasaporte, por favor.
- Proszę. Czy śniadanie jest wliczone w cenę? | Aquí tiene. ¿Está incluido el desayuno?
< Tak, od siódmej do dziesiątej. | Sí, de siete a diez.
# Teléfono y papeleo|Llamar, pedir cita y rellenar papeles
Czy mogę rozmawiać z dyrektorem? | ¿Puedo hablar con el director?
Dzwonię w sprawie ogłoszenia | Le llamo por el anuncio
Chciałbym umówić się na wizytę | Quería pedir cita |  | Una mujer dice «Chciałabym».
Jakie dokumenty są potrzebne? | ¿Qué documentos hacen falta?
Trzeba wypełnić ten formularz | Tiene que rellenar este formulario
Proszę tu podpisać | Firme aquí, por favor
> Llamas a una oficina pública.
- Dzień dobry. Chciałbym umówić się na wizytę. | Buenos días. Quería pedir cita.
< Czy wtorek o dziesiątej panu pasuje? | ¿El martes a las diez le va bien?
- Tak. Jakie dokumenty są potrzebne? | Sí. ¿Qué documentos hacen falta?
< Paszport i zdjęcie. | El pasaporte y una foto.

== u6|A2|Contar y planear
# Lo que hice ayer|Contar el fin de semana en pasado
Co robiłeś wczoraj? | ¿Qué hiciste ayer? |  | A una mujer: «Co robiłaś?».
Cały dzień byłem w domu | Estuve en casa todo el día |  | Mujer: «byłam».
Przeczytałem książkę do końca | Leí el libro hasta el final |  | Acción terminada: «przeczytać», no «czytać».
Poszliśmy do przyjaciół | Fuimos a ver a unos amigos |  | Un grupo de mujeres dice «poszłyśmy».
Nigdy nie byłem w Rosji | Nunca he estado en Rusia |  | Doble negación, como «no… nunca».
Świetnie się bawiliśmy | Nos lo pasamos muy bien
> El lunes, en el trabajo.
< Co robiłeś w weekend? | ¿Qué hiciste el fin de semana?
- W sobotę byłem w domu. Przeczytałem książkę. | El sábado estuve en casa. Leí un libro.
< A w niedzielę? | ¿Y el domingo?
- Poszliśmy do przyjaciół. | Fuimos a ver a unos amigos.
# Planes|Hablar del futuro
Co będziesz robić jutro? | ¿Qué vas a hacer mañana?
Jutro będę pracować cały dzień | Mañana voy a trabajar todo el día |  | Futuro que dura: «będę» + infinitivo.
Zadzwonię do ciebie wieczorem | Te llamo esta noche, seguro |  | Futuro de una vez: un solo verbo perfectivo.
Latem jedziemy nad morze | En verano vamos al mar
Jeśli będzie ładna pogoda, pójdziemy do lasu | Si hace buen tiempo, iremos al bosque |  | Tras «jeśli» va el futuro: «si hará bueno».
Jeszcze nie wiem | Todavía no lo sé
> Hablas de las vacaciones.
< Co będziecie robić latem? | ¿Qué vais a hacer en verano?
- Jedziemy nad morze. A wy? | Vamos al mar. ¿Y vosotros?
< Jeszcze nie wiem. Może w góry. | Todavía no lo sé. Quizá a la montaña.
- Zadzwoń, to porozmawiamy. | Llámame y lo hablamos.
# Gustos y comparaciones|Decir qué prefieres y comparar
Lubię gotować | Me gusta cocinar |  | «Lubię» es «me gusta» con la persona como sujeto.
Podoba mi się to miasto | Me gusta esta ciudad |  | Para la primera impresión, funciona como en español.
Wolę herbatę niż kawę | Prefiero el té al café
To mieszkanie jest większe niż tamto | Este piso es más grande que aquel
To najlepsza restauracja w mieście | Es el mejor restaurante de la ciudad
Jest mi wszystko jedno | A mí me da igual
> Elegís dónde cenar.
< Lubisz włoską kuchnię? | ¿Te gusta la cocina italiana?
- Tak, ale wolę gruzińską. | Sí, pero prefiero la georgiana.
< To chodźmy do centrum. | Entonces vamos al centro.
- Dobrze. To najlepsza restauracja w mieście. | Vale. Es el mejor restaurante de la ciudad.

== u7|B1|Decir lo que piensas
# Dar tu opinión|Opinar y mostrar acuerdo o desacuerdo
Moim zdaniem to dobry pomysł | En mi opinión, es una buena idea
Myślę, że masz rację | Creo que tienes razón |  | Delante de «że» siempre hay coma.
Nie zgadzam się z tobą | No estoy de acuerdo contigo
To zależy od sytuacji | Depende de la situación
Z jednej strony jest tanio, z drugiej daleko | Por un lado es barato, por otro está lejos
Wydaje mi się, że będzie padać | Me parece que va a llover
> Decidís si alquilar una casa en el campo.
< Co myślisz o tym domu? | ¿Qué piensas de esta casa?
- Z jednej strony jest tani, z drugiej daleko. | Por un lado es barata, por otro está lejos.
< Myślę, że warto. | Creo que merece la pena.
- Może masz rację. | Quizá tengas razón.
# Consejos e hipótesis|Aconsejar y decir qué harías
Powinieneś odpocząć | Deberías descansar |  | A una mujer: «Powinnaś».
Na twoim miejscu porozmawiałbym z nim | En tu lugar, hablaría con él |  | Mujer: «porozmawiałabym».
Gdybym miał czas, więcej bym podróżował | Si tuviera tiempo, viajaría más |  | «Gdyby» + pasado en las dos partes. Mujer: «miała, podróżowała».
Co byś zrobił? | ¿Qué harías tú?
Chcę, żebyś przyszedł jutro | Quiero que vengas mañana |  | «Żeby» + pasado hace de subjuntivo.
Lepiej późno niż wcale | Más vale tarde que nunca
> Una amiga tiene problemas en el trabajo.
< Jestem zmęczona, a szef mnie nie słucha. | Estoy cansada y mi jefe no me escucha.
- Na twoim miejscu porozmawiałbym z nim. | En tu lugar, hablaría con él.
< A jeśli nic się nie zmieni? | ¿Y si no cambia nada?
- Wtedy powinnaś poszukać innej pracy. | Entonces deberías buscar otro trabajo.
# Emociones|Decir cómo te sientes y reaccionar
Bardzo się cieszę z twojego powodu | Me alegro mucho por ti
Martwię się o mamę | Estoy preocupado por mi madre
Szkoda, że nie przyszedłeś! | ¡Qué pena que no vinieras!
Wstyd mi | Me da vergüenza
Mam dość czekania | Estoy harto de esperar
Nie martw się, wszystko będzie dobrze | No te preocupes, todo saldrá bien
> Tu amigo no aprobó un examen.
< Nie zdałem egzaminu. Wstyd mi. | No he aprobado el examen. Me da vergüenza.
- Nie martw się, wszystko będzie dobrze. | No te preocupes, todo saldrá bien.
< Dzięki. A co u ciebie? | Gracias. ¿Y tú qué tal?
- Znalazłem pracę. | He encontrado trabajo.

== u8|B1|Vida adulta
# Buscar piso|Visitar un piso y preguntar condiciones
Czy mieszkanie jest jeszcze wolne? | ¿Sigue libre el piso?
Ile wynosi kaucja? | ¿Cuánto es la fianza?
Opłaty są osobno | Los gastos van aparte
Kiedy mogę się wprowadzić? | ¿Cuándo puedo mudarme?
Chciałbym podpisać umowę na rok | Me gustaría firmar un contrato de un año
Czy można mieć zwierzęta? | ¿Se permiten animales?
> Llamas a la dueña de un piso.
- Dzień dobry. Czy mieszkanie jest jeszcze wolne? | Buenos días. ¿Sigue libre el piso?
< Tak. Może je pan jutro obejrzeć. | Sí. Puede verlo mañana.
- Ile wynosi kaucja? | ¿Cuánto es la fianza?
< Jeden miesięczny czynsz. | Un mes de alquiler.
# Entrevista de trabajo|Presentar tu experiencia
Przez pięć lat pracowałem jako księgowy | Trabajé cinco años de contable
Studiowałem ekonomię | Estudié económicas
Szukam bardziej odpowiedzialnej pracy | Busco un trabajo con más responsabilidad
Szybko się uczę i dobrze pracuję w zespole | Aprendo rápido y trabajo bien en equipo
Jakie są godziny pracy? | ¿Cómo es el horario?
Mogę zacząć od przyszłego miesiąca | Puedo empezar el mes que viene
> Estás en una entrevista.
< Proszę opowiedzieć o swoim doświadczeniu. | Hábleme de su experiencia.
- Przez pięć lat pracowałem jako księgowy. | Trabajé cinco años de contable.
< Dlaczego chce pan zmienić pracę? | ¿Por qué quiere cambiar?
- Szukam bardziej odpowiedzialnej pracy. | Busco un trabajo con más responsabilidad.
# Reclamar|Quejarte con educación y pedir una solución
Chcę złożyć reklamację | Quiero presentar una reclamación
Telefon przestał działać po dwóch dniach | El teléfono dejó de funcionar a los dos días
Oto paragon | Aquí tiene el recibo
Chciałbym odzyskać pieniądze | Me gustaría que me devolvieran el dinero
Czekam już od dwóch tygodni | Llevo esperando dos semanas |  | «Llevo esperando» es simple presente: «czekam już».
Kiedy to będzie załatwione? | ¿Cuándo estará resuelto?
> Vuelves a la tienda con un teléfono roto.
- Telefon przestał działać po dwóch dniach. | El teléfono dejó de funcionar a los dos días.
< Czy ma pan paragon? | ¿Tiene el recibo?
- Tak. Chciałbym odzyskać pieniądze. | Sí. Me gustaría que me devolvieran el dinero.
< Najpierw musimy go sprawdzić. | Primero tenemos que revisarlo.

== u9|B2|Argumentar y matizar
# Debatir|Conceder, rebatir y concretar
Rozumiem twój punkt widzenia, ale widzę to inaczej | Entiendo tu punto de vista, pero lo veo de otra manera
Coś w tym jest | En eso hay algo de verdad
To nie do końca tak | No es del todo así
Dane wskazują na coś innego | Los datos dicen lo contrario
Chociaż to drogie, warto | Aunque sea caro, merece la pena
Innymi słowy, nie mamy wyboru | Dicho de otro modo, no hay elección
> Discutís si cerrar el centro a los coches.
< Zamknięcie centrum dla ruchu zrujnuje sklepy. | Cerrar el centro al tráfico arruinará las tiendas.
- To nie do końca tak. Dane wskazują na coś innego. | No es del todo así. Los datos dicen lo contrario.
< Być może, ale ludzie będą narzekać. | Puede ser, pero la gente se quejará.
- Coś w tym jest. | En eso hay algo de verdad.
# Sonar natural|Las palabritas que usan los nativos
Przecież ci mówiłem! | ¡Pero si te lo dije! |  | «Przecież» recuerda algo que el otro ya sabe.
No dobrze, niech będzie | Bueno, vale, de acuerdo |  | Ojo: «no» en polaco no niega; es «pues, bueno».
Naprawdę? Nie mów! | ¿De verdad? No me digas
Akurat teraz nie mogę | Justo ahora no puedo
À propos, widziałeś Anę? | Por cierto, ¿has visto a Ana?
Zajmie mi to najwyżej godzinę | Como mucho, tardaré una hora
> Tu compañero ha olvidado una reunión.
< Jakie spotkanie? Nic nie wiedziałem. | ¿Qué reunión? No sabía nada.
- Przecież ci mówiłem! | ¡Pero si te lo dije!
< Naprawdę? Akurat teraz nie mogę. | ¿De verdad? Justo ahora no puedo.
- No dobrze. Zaczniemy bez ciebie. | Bueno, vale. Empezamos sin ti.
# Actualidad|Comentar noticias, causas y consecuencias
Według raportu ceny wzrosły | Según el informe, los precios han subido
Wynika to z braku pracowników | Esto se debe a la falta de personal
W rezultacie zamknięto fabrykę | Como consecuencia, cerraron la fábrica |  | «Zamknięto»: pasado sin sujeto, «se cerró».
Oczekuje się, że sytuacja się poprawi | Se espera que la situación mejore
Coraz więcej osób mieszka samotnie | Cada vez más gente vive sola
Nie da się zaprzeczyć, że to poważny problem | No se puede negar que es un problema grave
> Comentáis una noticia.
< Czytałeś, że ceny znowu wzrosły? | ¿Has leído que los precios han vuelto a subir?
- Tak. Wynika to z braku pracowników. | Sí. Se debe a la falta de personal.
< Myślisz, że będzie lepiej? | ¿Crees que mejorará?
- Oczekuje się, że sytuacja się poprawi. | Se espera que la situación mejore.

== u10|B2|Vida profesional
# Negociar|Pedir condiciones y llegar a un acuerdo
Jesteśmy gotowi na ustępstwa | Estamos dispuestos a hacer concesiones
Pod warunkiem, że termin będzie dłuższy | A condición de que el plazo sea más largo
Ta oferta nam nie odpowiada | Esa oferta no nos conviene
Co państwo powiedzą na rabat? | ¿Qué les parecería un descuento?
Dojdźmy do porozumienia | Lleguemos a un acuerdo
Weźmiemy to pod uwagę | Lo tendremos en cuenta
> Negocias un pedido.
< Cena wynosi dziesięć tysięcy. | El precio es de diez mil.
- Ta oferta nam nie odpowiada. | Esa oferta no nos conviene.
< A z rabatem dziesięć procent? | ¿Y con un descuento del diez por ciento?
- Tak, pod warunkiem, że termin będzie dłuższy. | Sí, a condición de que el plazo sea más largo.
# Presentar|Exponer un tema con orden
Chciałbym zacząć od przykładu | Me gustaría empezar por un ejemplo
Przejdźmy do następnego punktu | Pasemos al siguiente punto
Jak widać na wykresie, sprzedaż rośnie | Como se ve en el gráfico, las ventas crecen
Chciałbym podkreślić jedną rzecz | Me gustaría subrayar una cosa
Podsumowując, projekt się udał | En resumen, el proyecto fue un éxito
Czy są jakieś pytania? | ¿Hay alguna pregunta?
> Presentas resultados a tu equipo.
- Jak widać na wykresie, sprzedaż rośnie. | Como se ve en el gráfico, las ventas crecen.
< Z czego to wynika? | ¿A qué se debe?
- Głównie z nowej strony internetowej. | Sobre todo a la nueva página web.
< Rozumiem. Przejdźmy do następnego punktu. | Entendido. Pasemos al siguiente punto.
# Resolver conflictos|Aclarar malentendidos y pedir disculpas
Nie o to mi chodziło | No lo decía en ese sentido
To było nieporozumienie | Ha sido un malentendido
Przepraszam za spóźnienie | Pido disculpas por el retraso
Rozumiem, że jesteś zdenerwowany | Entiendo que estés molesto
Jak możemy to naprawić? | ¿Cómo podemos arreglarlo?
Pogódźmy się | Hagamos las paces
> Un compañero se ha ofendido.
< Obraziłeś mnie przy wszystkich. | Me ofendiste delante de todos.
- Przepraszam, nie o to mi chodziło. | Lo siento, no lo decía en ese sentido.
< No, zabrzmiało to bardzo źle. | Pues sonó muy mal.
- Rozumiem, że jesteś zdenerwowany. Jak możemy to naprawić? | Entiendo que estés molesto. ¿Cómo podemos arreglarlo?
`), read);

export const COURSE = weave(MAIN, VOCAB_UNITS);
export const LESSONS = lessonsOf(COURSE);
export const PHRASES = phrasesOf(LESSONS);
