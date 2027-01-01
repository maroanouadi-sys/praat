import { parseExams } from '../../data/dsl.ts';
import type { Exam } from '../../data/types.ts';
import type { Level } from '../../lib/levels.ts';

/** Los simulacros son propios. Los exámenes reales tienen derechos de autor: solo se enlazan. */
export const EXAMS: Exam[] = parseExams(`
== A0 | No existe un examen oficial de A0. Este simulacro comprueba que tienes la base.
LEER Un mensaje | Cześć! Mam na imię Tomek. Jestem z Gdańska, ale mieszkam w Warszawie. Mówię po polsku i trochę po hiszpańsku. Jak masz na imię?
? ¿Dónde vive? | En la capital | En España | En su ciudad natal | «Mieszkam w Warszawie»: vivo en Varsovia.
? ¿Cuánto español habla? | Un poco | Nada | Muy bien | «Trochę» es «un poco».
? ¿Qué te pregunta? | Cómo te llamas | Dónde vives | Qué tal estás | «Jak masz na imię?».
LEER En la carta | Kawa 12 zł\\nHerbata 8 zł\\nSok 10 zł\\nKanapka z serem 15 zł
? ¿Qué es lo más barato? | El té | El café | El zumo | «Herbata» es té.
? ¿Qué lleva el bocadillo? | Queso | Jamón | Huevo | «Ser» es queso.
LEER En la puerta | Dzisiaj zamknięte. Otwieramy jutro, we wtorek, o dziewiątej. Dziękujemy!
? ¿Qué día es hoy? | Lunes | Martes | Miércoles | Mañana es martes, «wtorek».
? ¿A qué hora abren mañana? | A las nueve | A las cinco | A las diez | «O dziewiątej»: a las nueve.
? ¿Está abierto hoy? | No | Sí | Solo por la tarde | «Zamknięte» es cerrado.
OIR Dobry wieczór! Co chcesz pić?
? ¿Qué te preguntan? | Qué quieres beber | Qué quieres comer | Cómo te llamas | «Pić» es beber.
OIR Poproszę wodę i kawę.
? ¿Qué pide? | Agua y café | Agua y té | Leche y café | «Woda» y «kawa».
OIR Mój numer to trzy, pięć, osiem.
? ¿Qué número dice? | 3 5 8 | 3 9 8 | 6 5 8 | Trzy, pięć, osiem.
OIR Toaleta jest tam, po lewej stronie.
? ¿Dónde está el baño? | A la izquierda | A la derecha | Al fondo | «Po lewej»: a la izquierda.
OIR Mam dwadzieścia lat.
? ¿Cuántos años tiene? | 20 | 12 | 30 | «Dwadzieścia» es veinte; «dwanaście», doce.
HABLAR Jak masz na imię? | ¿Cómo te llamas? | Mam na imię Ana.
HABLAR Skąd jesteś? | ¿De dónde eres? | Jestem z Hiszpanii.
HABLAR Gdzie mieszkasz? | ¿Dónde vives? | Mieszkam w Madrycie.
HABLAR Jak się masz? | ¿Cómo estás? | Dobrze, dziękuję. A ty?
HABLAR Co chcesz pić? | ¿Qué quieres beber? | Poproszę herbatę.
ESCRIBIR Preséntate en dos frases: di tu nombre y de dónde vienes. | Nombre y procedencia. | Cześć, mam na imię Ana. Jestem z Hiszpanii.
ESCRIBIR Escribe una lista de la compra con cuatro cosas. | Cuatro alimentos. | Chleb, mleko, jabłka i ser.

== A1 | El certificado estatal de polaco para adultos empieza en B1. Este simulacro te sirve para medir tu A1.
LEER Mensaje de Kasia | Cześć, Marto!\\nW sobotę mam urodziny i robię imprezę w domu. Chcesz przyjść? Zaczynamy o siódmej wieczorem. Nie musisz nic przynosić.\\nKasia
? ¿Por qué hay una fiesta? | Es su cumpleaños | Tiene casa nueva | Se casa | «Urodziny» es cumpleaños.
? ¿A qué hora empieza? | A las siete de la tarde | A las seis de la tarde | A las ocho de la tarde | «O siódmej wieczorem».
? ¿Qué tiene que llevar Marta? | Nada | Una tarta | Bebidas | «Nie musisz nic przynosić»: no tienes que traer nada.
LEER Se alquila habitación | Pokój w cichym mieszkaniu, drugie piętro. 1500 zł miesięcznie. Bez zwierząt. Proszę dzwonić po osiemnastej.
? ¿Qué no se puede tener? | Un perro | Un coche | Una bicicleta | «Bez zwierząt»: sin animales.
? ¿Cuándo se puede llamar? | Por la tarde, desde las seis | Por la mañana | A mediodía | «Po osiemnastej»: a partir de las 18.
LEER En la puerta del médico | Dzisiaj gabinet jest zamknięty, bo doktor Nowak jest chory. W sprawie nowego terminu proszę dzwonić. Nagły przypadek? Doktor Lis, ulica Parkowa 8.
? ¿Por qué está cerrada la consulta? | El médico está enfermo | Es domingo | El médico está de vacaciones | «Chory» es enfermo.
? ¿Cómo cambias la cita? | Por teléfono | Por correo | En la calle Parkowa | «Dzwonić» es llamar por teléfono.
? Es urgente. ¿Qué haces? | Ir al número 8 | Esperar a mañana | Escribir una carta | Para urgencias hay otro médico, en el número 8.
OIR Uwaga! Pociąg do Krakowa nie odjeżdża z peronu czwartego. Odjeżdża z peronu siódmego.
? ¿De qué vía sale el tren? | De la 7 | De la 4 | De la 11 | «Siódmy» es séptimo.
OIR Proszę iść prosto, a potem w drugą ulicę w lewo. Sklep jest obok banku.
? ¿Dónde está la tienda? | Al lado del banco | Detrás del banco | Enfrente de la escuela | «Obok» es «al lado de».
OIR Cześć, tu Piotr. Spóźnię się dziesięć minut, bo autobus ma opóźnienie.
? ¿Por qué llega tarde? | Por el autobús | Está enfermo | Está trabajando | «Opóźnienie» es retraso.
OIR Dzisiaj promocja: dwa kilo jabłek za sześć złotych.
? ¿Cuánto cuestan dos kilos de manzanas? | 6 eslotis | 2 eslotis | 16 eslotis | «Sześć» es seis.
OIR Pracuję w poniedziałki, wtorki i czwartki. W środę mam wolne.
? ¿Qué día no trabaja? | El miércoles | El martes | El jueves | «Środa» es miércoles.
HABLAR Proszę opowiedzieć o swojej rodzinie. | Hábleme de su familia. | Mam męża i dwoje dzieci.
HABLAR Co jesz na śniadanie? | ¿Qué desayunas? | Jem chleb z serem i piję kawę.
HABLAR Jak jeździsz do pracy? | ¿Cómo vas al trabajo? | Jeżdżę do pracy rowerem.
HABLAR Co lubisz robić w weekend? | ¿Qué te gusta hacer el fin de semana? | Lubię gotować i spotykać się z przyjaciółmi.
HABLAR Dzień dobry! Co podać? | Está en una cafetería. ¿Qué va a tomar? | Poproszę herbatę i kawałek ciasta.
ESCRIBIR Una amiga te invita a su fiesta. Di que sí y pregunta la dirección. | Acepta la invitación. | Cześć! Dziękuję za zaproszenie. Chętnie przyjdę! Jaki jest twój adres?
ESCRIBIR Estás enfermo. Escribe un mensaje corto a tu clase. | Avisa de que no vas. | Cześć! Dzisiaj jestem chora i nie mogę przyjść. Do zobaczenia w poniedziałek! Ana

== A2 | El certificado estatal de polaco para adultos empieza en B1. Este simulacro te sirve para medir tu A2.
LEER Correo del trabajo | Szanowni Państwo,\\nw piątek biuro będzie zamknięte od godziny dwunastej, ponieważ wymieniamy okna. Prosimy pracować tego dnia z domu. Komputery można zabrać w czwartek. W poniedziałek wszystko będzie jak zwykle.
? ¿Por qué cierra la oficina? | Cambian las ventanas | Es fiesta | Se mudan | «Okna» son ventanas.
? ¿Qué hay que hacer el viernes? | Trabajar desde casa | Coger vacaciones | Ir por la tarde | «Pracować z domu».
? ¿Cuándo se pueden llevar los ordenadores? | El jueves | El lunes | El viernes | «Czwartek» es jueves.
LEER Nota del vecino | Dzień dobry! W sobotę robimy remont kuchni i będzie głośno od dziewiątej do piętnastej. Przepraszamy za kłopot. Jeśli ma Pani małe dziecko, proszę powiedzieć, kiedy śpi, a wtedy zrobimy przerwę. Marek z trzeciego piętra
? ¿Qué pasará el sábado? | Habrá ruido por unas obras | Habrá una fiesta | Cortarán el agua | «Remont» es reforma.
? ¿Qué ofrece el vecino? | Parar cuando duerma el niño | Cuidar al niño | Pagar un hotel | «Zrobimy przerwę»: haremos una pausa.
LEER Un viaje | W zeszłym roku pojechaliśmy w góry. Pogoda była zła, ale hotel był świetny. Pierwszego dnia zgubiłem telefon na szlaku. Na szczęście znalazła go starsza pani i oddała w recepcji.
? ¿Qué fue lo malo? | El tiempo | El hotel | La comida | «Pogoda była zła».
? ¿Qué perdió? | El teléfono | El pasaporte | El dinero | «Zgubiłem telefon».
? ¿Quién lo encontró? | Una señora mayor | Un policía | Su mujer | «Starsza pani».
OIR Dzień dobry, tu przychodnia. Pani wizyta nie jest w środę o dziesiątej, tylko w czwartek o jedenastej.
? ¿Cuándo es la cita? | El jueves a las once | El miércoles a las diez | El jueves a las diez | Corrigen el día y la hora.
OIR Chciałam kupić tę sukienkę, ale była za mała, więc kupiłam buty.
? ¿Qué compró? | Zapatos | Un vestido | Un abrigo | «Buty» son zapatos.
OIR Proszę brać te tabletki dwa razy dziennie, po jedzeniu, przez pięć dni.
? ¿Cuándo se toman las pastillas? | Después de comer | Antes de comer | Antes de dormir | «Po jedzeniu».
OIR Jutro rano będzie padać, ale po południu wyjdzie słońce.
? ¿Qué tiempo hará mañana por la tarde? | Sol | Lluvia | Nieve | Llueve por la mañana; luego sale el sol.
OIR Kiedyś jeździłem do pracy samochodem, a teraz jeżdżę rowerem, bo jest szybciej.
? ¿Por qué va en bici ahora? | Es más rápido | Es más barato | No tiene coche | «Szybciej» es «más rápido».
HABLAR Co robiłeś wczoraj? | ¿Qué hiciste ayer? | Wczoraj pracowałam, a wieczorem obejrzałam film.
HABLAR Jakie masz plany na wakacje? | ¿Qué planes tienes para las vacaciones? | Pojadę nad morze z rodziną.
HABLAR Dlaczego uczysz się polskiego? | ¿Por qué estudias este idioma? | Uczę się, bo lubię języki i chcę podróżować.
HABLAR Opisz swoje mieszkanie. | Describe tu piso. | Mam małe mieszkanie z balkonem. Kuchnia jest jasna.
HABLAR Dzień dobry, w czym mogę pomóc? | Estás en la farmacia y te duele la garganta. | Dzień dobry, boli mnie gardło. Poproszę jakieś tabletki.
ESCRIBIR Escribe a tu casero: la calefacción no funciona. Di desde cuándo y pide una solución. | Avisa de una avería. | Dzień dobry! Od wczoraj nie działa ogrzewanie i jest zimno. Czy może Pan przysłać kogoś jutro? Dziękuję, Ana
ESCRIBIR Cuenta en tres frases qué hiciste el fin de semana. | Usa el pasado. | W sobotę poszłam na zakupy. Potem ugotowałam obiad. W niedzielę odpoczywałam.

== B1 | El examen oficial es el certificado estatal de polaco, nivel B1. Es el que suelen pedir para la nacionalidad polaca: comprueba siempre qué te exigen.
@ Certificado estatal: modelo de B1 | https://certyfikatpolski.pl/wp-content/uploads/2019/09/B1_test.pdf
LEER Opinión: menos coches | Miasto chce zamknąć centrum dla samochodów. Mieszkańcy są podzieleni. Jedni cieszą się, że będzie ciszej i czyściej. Inni, przede wszystkim właściciele sklepów, boją się, że stracą klientów. Burmistrz obiecał, że wcześniej powstanie nowa linia tramwajowa.
? ¿Qué temen los comerciantes? | Perder clientes | Pagar multas | El ruido | «Stracą klientów».
? ¿Qué se hará antes de cerrar el centro? | Una línea de tranvía | Un aparcamiento | Una votación | «Linia tramwajowa».
? ¿Qué piensan los vecinos? | Hay opiniones distintas | Todos están a favor | Todos están en contra | Están divididos: «podzieleni».
LEER Oferta de trabajo | Szukamy osoby do pracy w recepcji. Wymagamy znajomości angielskiego; hiszpański będzie dodatkowym atutem. Doświadczenie nie jest konieczne, bo zapewniamy szkolenie. Praca także w weekendy. CV prosimy wysyłać do końca miesiąca.
? ¿Qué es obligatorio? | Saber inglés | Saber español | Tener experiencia | El español solo suma puntos.
? ¿Qué se dice del horario? | Incluye fines de semana | Solo mañanas | Es a elegir | «Także w weekendy»: también en fin de semana.
LEER Un correo de un amigo | Gdybym wiedział, że przeprowadzka jest taka męcząca, zostałbym w starym mieszkaniu. Ale teraz jestem zadowolony: mam więcej miejsca i milszych sąsiadów. Brakuje mi tylko parku, który widziałem z okna. Chciałbym, żebyś mnie odwiedził, zanim zacznie się zima.
? ¿Cómo está ahora? | Contento con el cambio | Arrepentido del cambio | Buscando otro piso | «Jestem zadowolony».
? ¿Qué echa de menos? | El parque | A los vecinos | El espacio | «Brakuje mi parku».
? ¿Qué le pide a su amigo? | Que lo visite antes del invierno | Que lo ayude a mudarse | Que le busque piso | «Zanim zacznie się zima».
OIR Nie zgadzam się z tobą. Praca z domu jest wygodna, ale człowiek czuje się samotny.
? ¿Qué desventaja menciona? | La soledad | El sueldo | El ruido | «Samotny» es solo, solitario.
OIR Gdybym miał więcej czasu, nauczyłbym się grać na gitarze.
? ¿Toca la guitarra? | No, no tiene tiempo | Sí, desde hace años | Está aprendiendo | Es una hipótesis: si tuviera tiempo.
OIR Zwracam ten czajnik. Kupiłam go tydzień temu, a już nie działa. Chciałabym odzyskać pieniądze.
? ¿Qué quiere la clienta? | Que le devuelvan el dinero | Otro hervidor | Que lo reparen | «Odzyskać pieniądze»: recuperar el dinero.
OIR Szef powiedział, że zebranie będzie dopiero w przyszłym tygodniu, bo wielu kolegów jest chorych.
? ¿Por qué se retrasa la reunión? | Hay compañeros enfermos | El jefe viaja | No hay sala | «Chorych»: enfermos.
OIR Radzę ci zarezerwować bilety wcześniej, bo latem są dwa razy droższe.
? ¿Qué aconseja? | Reservar con tiempo | Viajar en verano | No viajar | «Wcześniej» es «antes, con antelación».
HABLAR Co myślisz o pracy z domu? | ¿Qué opinas del teletrabajo? | Moim zdaniem to dobre rozwiązanie, bo oszczędza się czas, ale czasem brakuje mi kolegów.
HABLAR Co byś zrobił, gdybyś wygrał milion? | ¿Qué harías si ganaras un millón? | Gdybym wygrała milion, kupiłabym dom nad morzem.
HABLAR Opowiedz o książce, która ci się podobała. | Habla de un libro que te gustó. | Podobała mi się książka, która opowiada o podróży dookoła świata.
HABLAR Dlaczego chce pan tu pracować? | Entrevista: ¿por qué quiere trabajar aquí? | Chcę się rozwijać i lubię pracować z ludźmi.
HABLAR Co poradziłbyś komuś, kto źle śpi? | ¿Qué le aconsejarías a alguien que duerme mal? | Poradziłabym mu, żeby nie pił kawy wieczorem.
ESCRIBIR Reclama a una tienda en línea: el pedido llegó roto. Explica qué pasó y qué quieres. | Carta de reclamación. | Dzień dobry! Wczoraj otrzymałam paczkę, ale lampa jest zepsuta. Chciałabym ją wymienić albo odzyskać pieniądze. Czekam na odpowiedź. Ana García
ESCRIBIR Da tu opinión: ¿es mejor vivir en la ciudad o en un pueblo? Da dos motivos. | Opinión con argumentos. | Moim zdaniem lepiej mieszkać w mieście. Po pierwsze, łatwiej znaleźć pracę. Po drugie, jest więcej kin i muzeów.

== B2 | El examen oficial es el certificado estatal de polaco, nivel B2.
@ Certificado estatal: modelo de B2 | https://certyfikatpolski.pl/wp-content/uploads/2017/03/5_B2_test.pdf
LEER Artículo: la semana de cuatro días | Coraz więcej firm testuje czterodniowy tydzień pracy. Zwolennicy twierdzą, że wypoczęci pracownicy popełniają mniej błędów. Krytycy odpowiadają, że w szpitalach czy szkołach takie rozwiązanie wymagałoby zatrudnienia dodatkowych osób, na co często brakuje pieniędzy. Mimo to większość firm, które wzięły udział w testach, nie zamierza wracać do starego systemu.
? ¿Qué argumento dan los partidarios? | Se cometen menos errores | Se ahorra en luz | Se trabaja más rápido | «Mniej błędów»: menos errores.
? ¿Cuál es el problema en hospitales y escuelas? | Haría falta más personal | Los pacientes se quejan | Está prohibido | Habría que contratar a más gente.
? ¿Qué harán la mayoría de las empresas que probaron? | Seguir con cuatro días | Volver a cinco días | Cerrar los viernes solo en verano | No piensan volver al sistema antiguo.
LEER Carta al director | Nie mam nic przeciwko turystom, sam chętnie podróżuję. Trudno jednak nie zauważyć, że w naszej kamienicy zostało już tylko trzech stałych mieszkańców. Reszta to mieszkania na wynajem. Nie chodzi o to, żeby zakazać wynajmu, lecz żeby ustalić rozsądne granice.
? ¿Qué propone el autor? | Poner límites | Prohibir los alquileres | Subir los precios | «Rozsądne granice»: límites razonables.
? ¿Qué actitud tiene hacia los turistas? | No está en contra de ellos | Los odia | Le dan igual las consecuencias | «Nie mam nic przeciwko»: no tengo nada en contra.
LEER Reseña | Film zaczyna się powoli i przyznaję, że po dwudziestu minutach chciałem wyjść z kina. Dobrze, że tego nie zrobiłem. Druga połowa wynagradza cierpliwość widza, a zakończenie, choć smutne, nie jest banalne. Szkoda tylko, że muzyka zagłusza dialogi.
? ¿Qué hizo el crítico a los veinte minutos? | Se quedó | Se fue | Se durmió | Quiso irse, pero no lo hizo.
? ¿Qué critica? | La música | El final | A los actores | La música tapa los diálogos.
? ¿Cómo es el final? | Triste, pero original | Alegre | Previsible | «Smutne», pero no «banalne».
OIR Rozumiem pana argumenty, ale nie mogę się zgodzić na ten termin. Możemy spotkać się w połowie drogi?
? ¿Qué propone? | Llegar a un acuerdo intermedio | Cancelar el contrato | Aceptar el plazo | Rechaza el plazo, pero busca un punto medio.
OIR Gdybyś zadzwonił wcześniej, nie musielibyśmy teraz wszystkiego zmieniać.
? ¿Qué se sabe? | No llamó a tiempo | Llamó a tiempo | Nada ha cambiado | Es un reproche: no llamó antes.
OIR Niby wszystko jest w porządku, ale mam wrażenie, że ona coś przede mną ukrywa.
? ¿Qué sospecha? | Que ella le oculta algo | Que está enferma | Que se va a mudar | «Ukrywa»: oculta.
OIR Wbrew temu, co pisały gazety, liczba wypadków nie wzrosła, lecz spadła.
? ¿Qué pasó con los accidentes? | Bajaron | Subieron | Siguen igual | «Spadła»: bajó.
OIR Nie powiem, żeby było źle, ale spodziewałem się czegoś więcej.
? ¿Qué le pareció? | Algo decepcionante | Excelente | Horrible | Esperaba más.
HABLAR Czy reklamy dla dzieci powinny być zakazane? | ¿Debería prohibirse la publicidad infantil? | Uważam, że powinny być ograniczone, ponieważ dzieci nie odróżniają reklamy od rzeczywistości. Z drugiej strony całkowity zakaz byłby trudny do wprowadzenia.
HABLAR Jakie są zalety i wady życia za granicą? | ¿Qué ventajas e inconvenientes tiene vivir en el extranjero? | Największą zaletą jest to, że poznaje się inną kulturę. Wadą jest tęsknota za rodziną.
HABLAR Kolega przypisuje sobie twoje pomysły. Co mu powiesz? | Un compañero se apropia de tus ideas. ¿Qué le dices? | Zauważyłam, że przedstawiłeś mój pomysł jako swój. Wolałabym, żebyś następnym razem o mnie wspomniał.
HABLAR Jak zmieniła się komunikacja dzięki internetowi? | ¿Cómo ha cambiado internet la comunicación? | Dzięki internetowi jesteśmy w stałym kontakcie, jednak rozmowy stały się krótsze i mniej osobiste.
HABLAR Opowiedz o trudnej decyzji, którą podjąłeś. | Habla de una decisión difícil que tomaste. | Najtrudniejszą decyzją była zmiana zawodu. Gdybym się nie odważyła, żałowałabym do dziś.
ESCRIBIR Carta formal al ayuntamiento: pide más carriles bici y da argumentos. | Carta formal. | Szanowni Państwo, zwracam się z prośbą o budowę nowych ścieżek rowerowych. Dzięki nim zmniejszyłaby się liczba samochodów, a jazda byłaby bezpieczniejsza. Z poważaniem, Ana García
ESCRIBIR Resume las dos caras de este debate: ¿exámenes sí o no en primaria? | Texto argumentativo. | Zwolennicy egzaminów podkreślają, że motywują one do nauki. Przeciwnicy zwracają uwagę na stres. Moim zdaniem najlepszy byłby kompromis.
`);
export const examOf = (level: Level) => EXAMS.find((e) => e.level === level)!;
