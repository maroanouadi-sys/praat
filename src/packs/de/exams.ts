import { parseExams } from '../../data/dsl.ts';
import type { Exam } from '../../data/types.ts';
import type { Level } from '../../lib/levels.ts';

/** Los simulacros son propios. Los exámenes reales tienen derechos de autor: solo se enlazan. */
export const EXAMS: Exam[] = parseExams(`
== A0 | No existe un examen oficial de A0: el primero es el de A1. Este simulacro comprueba que tienes la base.
LEER Un mensaje | Hallo! Ich heiße Tom. Ich komme aus Köln und wohne in Berlin. Ich spreche Deutsch und ein bisschen Spanisch. Wie heißt du?
? ¿Dónde vive Tom? | En Berlín | En Colonia | En España | «Ich wohne in Berlin». De Colonia viene: «ich komme aus Köln».
? ¿Cuánto español habla? | Un poco | Nada | Muy bien | «Ein bisschen» es «un poco».
? ¿Qué te pregunta? | Cómo te llamas | Dónde vives | Qué tal estás | «Wie heißt du?».
LEER En la carta | Kaffee 3 €\\nTee 2 €\\nSaft 4 €\\nBrot mit Käse 5 €
? ¿Qué es lo más barato? | El té | El café | El zumo | Tee, dos euros.
? ¿Qué lleva el pan? | Queso | Huevo | Mantequilla | «Mit Käse»: con queso.
LEER En la puerta | Heute ist Montag. Wir öffnen um neun Uhr. Danke!
? ¿Qué día es? | Lunes | Domingo | Viernes | «Montag» es lunes.
? ¿A qué hora abren? | A las nueve | A las seis | A las diez | «Neun» es nueve.
? ¿Qué significa «Danke»? | Gracias | Perdón | Adiós | Es el agradecimiento más corto.
OIR Guten Abend! Was möchten Sie?
? ¿Cuándo te hablan? | Por la noche | Por la mañana | A mediodía | «Guten Abend» se usa desde la tarde.
OIR Ich möchte ein Wasser und einen Kaffee, bitte.
? ¿Qué pide? | Agua y café | Agua y té | Leche y café | «Ein Wasser und einen Kaffee».
OIR Meine Nummer ist drei, fünf, acht.
? ¿Qué número dice? | 3 5 8 | 2 5 8 | 3 4 8 | Drei, fünf, acht.
OIR Die Toilette ist links.
? ¿Dónde está el baño? | A la izquierda | A la derecha | Al fondo | «Links» es izquierda.
OIR Ich bin zwanzig Jahre alt.
? ¿Cuántos años tiene? | 20 | 12 | 30 | «Zwanzig» es veinte; «zwölf», doce.
HABLAR Wie heißt du? | ¿Cómo te llamas? | Ich heiße Ana.
HABLAR Woher kommst du? | ¿De dónde eres? | Ich komme aus Spanien.
HABLAR Wo wohnst du? | ¿Dónde vives? | Ich wohne in Madrid.
HABLAR Wie geht es dir? | ¿Qué tal estás? | Mir geht es gut, danke.
HABLAR Was möchtest du trinken? | ¿Qué quieres beber? | Einen Tee, bitte.
ESCRIBIR Preséntate en dos frases: di tu nombre y de dónde vienes. | Nombre y procedencia. | Hallo, ich heiße Ana. Ich komme aus Spanien.
ESCRIBIR Escribe una lista de la compra con cuatro cosas. | Cuatro alimentos. | Brot, Milch, Äpfel und Käse.

== A1 | El examen oficial es el «Goethe-Zertifikat A1: Start Deutsch 1». Tiene cuatro partes: escuchar (unos 20 minutos), leer (25), escribir (20) y hablar en grupo (unos 15). Los modelos son gratuitos.
@ Modelo completo (PDF) | https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf
@ Práctica y audios | https://www.goethe.de/ins/pt/de/spr/prf/gzsd1/ueb.html
LEER Nachricht von Karin | Hallo Marta,\\nam Samstag habe ich Geburtstag. Ich mache eine Party zu Hause. Kommst du auch? Es beginnt um halb acht. Du musst nichts mitbringen.\\nLiebe Grüße, Karin
? Warum macht Karin eine Party? | Sie hat Geburtstag | Sie hat eine neue Wohnung | Sie heiratet | «Ich habe Geburtstag»: es su cumpleaños.
? Wann beginnt die Party? | Um 19:30 Uhr | Um 20:30 Uhr | Um 20:00 Uhr | «Halb acht» es media hora antes de las ocho.
? Was soll Marta mitbringen? | Nichts | Einen Kuchen | Getränke | «Du musst nichts mitbringen»: no hace falta llevar nada.
LEER Zimmer frei | Zimmer in Leipzig, 18 m², zweiter Stock. 350 € im Monat, alles inklusive. Keine Haustiere. Bitte nach 18 Uhr anrufen.
? Was ist im Zimmer verboten? | Ein Hund | Kochen | Musik | «Keine Haustiere»: no se admiten mascotas.
? Wann kann man anrufen? | Am Abend | Am Morgen | Am Mittag | «Nach 18 Uhr»: a partir de las seis de la tarde.
LEER An der Tür der Praxis | Die Praxis ist heute geschlossen. Frau Dr. Wolf ist krank. Neue Termine: 030 555 01 23. Brauchen Sie schnell Hilfe? Dann gehen Sie zu Dr. Klein, Gartenstraße 8.
? Warum ist die Praxis geschlossen? | Die Ärztin ist krank | Es ist Sonntag | Sie hat Urlaub | «Ist krank»: está enferma.
? Wie bekommt man einen neuen Termin? | Man ruft an | Man schreibt einen Brief | Man geht zu Dr. Klein | Dan un número de teléfono.
? Sie brauchen jetzt Hilfe. Was machen Sie? | In die Gartenstraße gehen | Bis morgen warten | Eine E-Mail schreiben | Para una urgencia, el doctor Klein, en Gartenstraße 8.
OIR Der Zug nach Hamburg fährt heute nicht von Gleis vier, sondern von Gleis sieben.
? Von welchem Gleis fährt der Zug? | Gleis 7 | Gleis 4 | Gleis 5 | «Nicht… sondern…»: no del 4, sino del 7.
OIR Gehen Sie geradeaus und dann die zweite Straße links. Der Supermarkt ist neben der Bank.
? Wo ist der Supermarkt? | Neben der Bank | Hinter der Bank | Gegenüber der Schule | «Neben» es «al lado de».
OIR Hallo, hier ist Peter. Ich komme zehn Minuten später, der Bus hat Verspätung.
? Warum kommt Peter später? | Der Bus hat Verspätung | Er ist krank | Er muss arbeiten | «Verspätung» es retraso.
OIR Heute im Angebot: zwei Kilo Äpfel für drei Euro.
? Was kosten zwei Kilo Äpfel? | 3 Euro | 2 Euro | 6 Euro | «Im Angebot» es «de oferta».
OIR Ich arbeite am Montag, Dienstag und Donnerstag. Am Mittwoch habe ich frei.
? Wann arbeitet die Person nicht? | Am Mittwoch | Am Dienstag | Am Donnerstag | «Ich habe frei»: libro.
HABLAR Erzählen Sie von Ihrer Familie. | Hable de su familia. | Ich habe einen Mann und zwei Kinder.
HABLAR Was essen Sie zum Frühstück? | ¿Qué desayuna? | Ich esse Brot mit Käse und trinke Kaffee.
HABLAR Wie kommen Sie zur Arbeit? | ¿Cómo va al trabajo? | Ich fahre mit dem Fahrrad.
HABLAR Was machen Sie gern am Wochenende? | ¿Qué le gusta hacer el fin de semana? | Ich koche gern und treffe Freunde.
HABLAR Bitten Sie um ein Glas Wasser. | Pida un vaso de agua. | Kann ich bitte ein Glas Wasser haben?
ESCRIBIR Karin lädt Sie zum Geburtstag ein. Schreiben Sie: Sie kommen gern. Fragen Sie nach der Adresse. | Acepta la invitación y pregunta la dirección. | Liebe Karin, danke für die Einladung. Ich komme gern. Wie ist deine Adresse? Viele Grüße, Ana
ESCRIBIR Sie sind krank. Schreiben Sie Ihrem Kurs eine kurze Nachricht. | Avisa a tu clase de que estás enfermo. | Hallo! Ich bin heute krank und kann nicht kommen. Bis Montag! Ana

== A2 | El examen oficial es el «Goethe-Zertifikat A2». Leer, escuchar y escribir duran 30 minutos cada una, y hablar por parejas, unos 15. Los modelos son gratuitos.
@ Modelo completo (PDF) | https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf
@ Examen de práctica (PDF) | https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Uebungssatz_Erwachsene.pdf
LEER E-Mail von der Hausverwaltung | Liebe Mieterinnen und Mieter,\\nam Donnerstag wird zwischen 8 und 12 Uhr die Heizung repariert. In dieser Zeit gibt es kein warmes Wasser. Bitte lassen Sie den Schlüssel beim Nachbarn, wenn Sie nicht zu Hause sind.\\nIhre Hausverwaltung
? Was passiert am Donnerstag? | Die Heizung wird repariert | Neue Nachbarn ziehen ein | Die Miete wird teurer | «Wird repariert»: la están arreglando, en pasiva.
? Was gibt es am Vormittag nicht? | Warmes Wasser | Strom | Internet | «Kein warmes Wasser»: no hay agua caliente.
? Was soll man tun, wenn man arbeitet? | Den Schlüssel beim Nachbarn lassen | Die Tür offen lassen | Einen neuen Termin machen | «Lassen Sie den Schlüssel beim Nachbarn».
LEER Aus dem Blog von Lucía | Vor drei Jahren bin ich nach Bremen gezogen. Am Anfang war es schwer, weil ich niemanden kannte. Dann habe ich in einem Chor gesungen und dort meine besten Freunde kennengelernt.
? Warum war es am Anfang schwer? | Sie kannte keine Leute | Sie hatte keine Arbeit | Das Wetter war schlecht | «Weil ich niemanden kannte»: no conocía a nadie.
? Wo hat sie Freunde gefunden? | In einem Chor | Im Sprachkurs | Bei der Arbeit | «Chor» es coro.
LEER Schwimmbad am Park | Öffnungszeiten: täglich 7–21 Uhr, sonntags nur bis 18 Uhr. Kinder unter 6 Jahren schwimmen kostenlos. Montags ist das große Becken bis 10 Uhr für Vereine reserviert.
? Bis wann ist sonntags geöffnet? | Bis 18 Uhr | Bis 21 Uhr | Bis 10 Uhr | «Sonntags nur bis 18 Uhr».
? Wer zahlt nichts? | Ein Kind mit fünf Jahren | Ein Kind mit acht Jahren | Studenten | «Unter 6 Jahren kostenlos»: gratis para menores de seis.
? Wann ist das große Becken nicht für alle frei? | Montagmorgen | Sonntagabend | Jeden Nachmittag | Está reservado para clubes los lunes hasta las diez.
OIR Guten Tag, hier ist die Praxis Klein. Ihr Termin morgen um neun fällt leider aus. Können Sie am Freitag um elf kommen?
? Was ist mit dem Termin? | Er wird verschoben | Er beginnt früher | Er ist in einer anderen Stadt | «Ausfallen» es cancelarse; proponen otro día.
OIR Am Wochenende bleibt es kalt, aber trocken. Erst am Montag kommt Regen.
? Wann regnet es? | Am Montag | Am Samstag | Am Sonntag | «Erst am Montag»: no antes del lunes.
OIR Ich wollte eigentlich ins Kino, aber es gab keine Karten mehr. Dann sind wir essen gegangen.
? Was haben sie gemacht? | Sie waren im Restaurant | Sie waren im Kino | Sie sind zu Hause geblieben | «Wir sind essen gegangen»: salimos a comer.
OIR Liebe Kunden, unser Geschäft schließt in zehn Minuten. Bitte gehen Sie jetzt zur Kasse.
? Was sollen die Kunden tun? | Bezahlen | Warten | Morgen wiederkommen | «Zur Kasse gehen»: ir a la caja.
OIR Früher bin ich mit dem Auto gefahren. Jetzt nehme ich das Rad, das ist gesünder.
? Warum fährt die Person Rad? | Es ist gesünder | Es ist billiger | Das Auto ist kaputt | «Gesünder» es más sano.
HABLAR Was haben Sie am letzten Wochenende gemacht? | ¿Qué hizo el fin de semana pasado? | Am Samstag habe ich lange geschlafen und dann bin ich ins Kino gegangen.
HABLAR Beschreiben Sie Ihre Wohnung. | Describa su vivienda. | Meine Wohnung hat zwei Zimmer und einen kleinen Balkon. Sie ist hell und ruhig.
HABLAR Warum lernen Sie Deutsch? | ¿Por qué aprende alemán? | Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.
HABLAR Sie möchten mit einer Freundin essen gehen. Machen Sie einen Vorschlag. | Proponga a una amiga salir a comer. | Hast du am Freitag Zeit? Wollen wir um sieben italienisch essen gehen?
HABLAR Was machen Sie, wenn Sie krank sind? | ¿Qué hace cuando está enfermo? | Dann bleibe ich im Bett, trinke Tee und rufe im Büro an.
ESCRIBIR Sie kommen zu spät zu einem Treffen. Schreiben Sie eine SMS: Entschuldigung, Grund, neue Uhrzeit. | Discúlpate, da el motivo y la nueva hora. | Hallo Tim, tut mir leid, ich komme zu spät, weil der Zug Verspätung hat. Ich bin um halb neun da. Bis gleich! Ana
ESCRIBIR Schreiben Sie Ihrer Chefin: Sie brauchen am Montag frei. Sagen Sie warum und danken Sie. | Pide el lunes libre, explica por qué y da las gracias. | Liebe Frau Weber, ich brauche am Montag frei, weil ich einen Termin beim Amt habe. Vielen Dank! Mit freundlichen Grüßen, Ana García

== B1 | El examen oficial es el «Goethe-Zertifikat B1», que suele pedirse para la nacionalidad. Tiene cuatro módulos que se pueden hacer por separado: leer (65 minutos), escuchar (40), escribir (60) y hablar (unos 15). Se aprueba con un 60 % en cada uno.
@ Modelo completo (PDF) | https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf
@ Examen de práctica (PDF) | https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf
@ Audios y práctica en línea | https://www.goethe.de/ins/nz/de/spr/prf/gzb1/ueb.html
LEER Ein Jahr ohne Auto | Als mein altes Auto kaputtging, wollte ich zuerst sofort ein neues kaufen. Dann habe ich beschlossen, es ein Jahr lang ohne zu versuchen. Die ersten Wochen waren anstrengend, denn der Bus fährt in unserem Dorf nur einmal pro Stunde. Inzwischen plane ich besser, spare ungefähr 200 Euro im Monat und lese viel mehr. Nur beim Einkaufen vermisse ich das Auto noch.
? Warum hat der Autor kein Auto mehr? | Das alte ging kaputt | Es war ihm zu teuer | Er hat es verkauft | «Als mein altes Auto kaputtging».
? Was war am Anfang schwierig? | Der Bus fährt selten | Die Fahrkarten sind teuer | Er musste früher aufstehen | «Nur einmal pro Stunde»: solo uno por hora.
? Wann fehlt ihm das Auto noch? | Beim Einkaufen | Auf dem Weg zur Arbeit | Im Urlaub | «Nur beim Einkaufen vermisse ich das Auto».
LEER Hausordnung | Ab 22 Uhr sowie sonntags ist Ruhezeit. Fahrräder dürfen nicht im Treppenhaus stehen, sondern gehören in den Keller. Wer grillen möchte, muss vorher mit den Nachbarn sprechen.
? Wohin kommen die Fahrräder? | In den Keller | Ins Treppenhaus | Vor die Tür | «Gehören in den Keller»: su sitio es el sótano.
? Was gilt für das Grillen? | Man muss vorher mit den Nachbarn reden | Es ist verboten | Es ist nur sonntags erlaubt | «Muss vorher mit den Nachbarn sprechen».
LEER Leserbrief | Viele fordern, dass Schulen später beginnen. Ich verstehe das, denn Jugendliche brauchen Schlaf. Trotzdem bin ich dagegen: Eltern müssen früh zur Arbeit, und wer später anfängt, hat am Nachmittag weniger Zeit für Sport und Freunde.
? Was meint die Autorin? | Sie ist gegen einen späteren Beginn | Sie ist für einen späteren Beginn | Sie hat keine Meinung | «Trotzdem bin ich dagegen»: aun así, estoy en contra.
? Welches Argument der anderen Seite akzeptiert sie? | Jugendliche brauchen Schlaf | Der Bus fährt später | Lehrer sind müde | «Ich verstehe das, denn…».
? Was wäre ein Nachteil? | Weniger Freizeit am Nachmittag | Schlechtere Noten | Mehr Hausaufgaben | «Weniger Zeit für Sport und Freunde».
OIR Das Konzert findet wegen des Wetters nicht im Park, sondern in der Stadthalle statt. Die Karten bleiben gültig.
? Was ändert sich? | Der Ort | Der Tag | Der Preis | «Nicht im Park, sondern in der Stadthalle».
OIR Ich hätte die Stelle gern genommen, aber der Weg zur Arbeit wäre einfach zu lang gewesen.
? Was hat die Person gemacht? | Sie hat die Stelle abgelehnt | Sie hat die Stelle angenommen | Sie hat gekündigt | «Hätte gern genommen»: le habría gustado, pero no lo hizo.
OIR Wenn Sie eine Rechnung reklamieren möchten, drücken Sie die Zwei. Für neue Verträge drücken Sie die Eins.
? Ihre Rechnung ist falsch. Was drücken Sie? | Die Zwei | Die Eins | Die Drei | «Reklamieren» es reclamar.
OIR Früher fand ich Yoga langweilig. Seit ich Rückenschmerzen habe, gehe ich zweimal pro Woche hin.
? Warum macht die Person Yoga? | Wegen der Rückenschmerzen | Aus Langeweile | Wegen einer Freundin | «Seit ich Rückenschmerzen habe».
OIR Die Bibliothek bleibt im August geschlossen. Ausgeliehene Bücher können Sie bis Mitte September zurückgeben.
? Bis wann kann man Bücher zurückgeben? | Bis Mitte September | Bis Ende August | Bis Anfang August | «Bis Mitte September».
HABLAR Sind Sie dafür, dass Kinder ein Handy haben? Begründen Sie Ihre Meinung. | ¿Está a favor de que los niños tengan móvil? | Ich finde, dass Kinder erst mit zwölf ein Handy brauchen, weil sie vorher mehr spielen sollten.
HABLAR Planen Sie mit einem Kollegen ein Abschiedsfest. Machen Sie zwei Vorschläge. | Organice con un colega una despedida. | Wie wäre es mit Freitagabend? Wir könnten zusammen kochen, und jeder bringt etwas mit.
HABLAR Was würden Sie machen, wenn Sie ein Jahr frei hätten? | ¿Qué haría con un año libre? | Wenn ich ein Jahr frei hätte, würde ich durch Südamerika reisen und ein Buch schreiben.
HABLAR Erzählen Sie von einem Problem und wie Sie es gelöst haben. | Cuente un problema y cómo lo resolvió. | Mein Nachbar war oft laut. Ich habe mit ihm gesprochen, und wir haben eine Lösung gefunden.
HABLAR Was sind die Vorteile und Nachteile vom Leben in der Stadt? | Ventajas y desventajas de vivir en la ciudad. | Einerseits gibt es viel Kultur, andererseits ist es laut und die Mieten sind hoch.
ESCRIBIR Sie haben online eine Lampe gekauft, die kaputt ist. Beschweren Sie sich und sagen Sie, was Sie möchten. | Reclama por una lámpara rota y di qué quieres. | Sehr geehrte Damen und Herren, die Lampe, die ich bestellt habe, ist leider kaputt. Ich hätte gern mein Geld zurück. Die Rechnung finden Sie im Anhang. Mit freundlichen Grüßen, Ana García
ESCRIBIR Schreiben Sie einem Freund über Ihren Urlaub: Wie war es? Was hat Ihnen am besten gefallen? Schlagen Sie ein Treffen vor. | Cuenta tus vacaciones y propón veros. | Lieber Jan, der Urlaub war toll! Am besten hat mir das Meer gefallen, obwohl das Wasser kalt war. Hast du nächste Woche Zeit? Dann zeige ich dir die Fotos. Liebe Grüße, Ana

== B2 | El examen oficial es el «Goethe-Zertifikat B2». Tiene cuatro módulos: leer (65 minutos), escuchar (unos 40), escribir (75) y hablar (unos 15). En la parte hablada se expone un tema y después se debate.
@ Modelo completo (PDF) | https://www.goethe.de/pro/relaunch/prf/materialien/B2/b2_modellsatz_erwachsene.pdf
LEER Die Vier-Tage-Woche | Immer mehr Firmen testen die Vier-Tage-Woche bei vollem Lohn. Erste Ergebnisse deuten darauf hin, dass die Produktivität nicht sinkt, während die Beschäftigten seltener krank sind. Kritiker geben allerdings zu bedenken, dass an den Versuchen vor allem Firmen teilnehmen, die ohnehin gut organisiert sind. In der Pflege oder im Handel ließe sich das Modell kaum ohne zusätzliches Personal umsetzen.
? Was zeigen die ersten Ergebnisse? | Die Leistung bleibt gleich | Die Löhne sinken | Die Kosten steigen stark | «Die Produktivität nicht sinkt».
? Was kritisieren die Kritiker? | Die Auswahl der Firmen | Die hohen Löhne | Die Dauer der Versuche | Participan sobre todo empresas ya bien organizadas.
? Was gilt für die Pflege? | Man bräuchte mehr Personal | Das Modell funktioniert dort am besten | Niemand möchte es dort | «Kaum ohne zusätzliches Personal».
LEER Kommentar | Wer behauptet, junge Leute läsen nicht mehr, macht es sich zu einfach. Sie lesen durchaus, nur eben anders: kürzer, häufiger und meist auf dem Bildschirm. Ob dabei die Fähigkeit verloren geht, langen Gedanken zu folgen, bleibt abzuwarten.
? Was meint der Autor zur Behauptung? | Sie ist zu einfach | Sie stimmt völlig | Sie ist bewiesen | «Macht es sich zu einfach»: simplifica demasiado.
? Was ist laut Text noch offen? | Ob man langen Texten noch folgen kann | Ob junge Leute lesen | Ob Bildschirme teuer sind | «Bleibt abzuwarten»: está por ver.
LEER Aus einem Mietvertrag | Der Mieter ist verpflichtet, Schäden unverzüglich zu melden. Unterlässt er dies, haftet er für die daraus entstehenden Kosten. Kleinreparaturen bis 100 Euro trägt der Mieter selbst, höchstens jedoch 300 Euro im Jahr.
? Wann muss man einen Schaden melden? | Sofort | Am Monatsende | Nur bei hohen Kosten | «Unverzüglich» es «sin demora».
? Was passiert, wenn man nichts meldet? | Man muss die Folgekosten zahlen | Der Vertrag endet | Der Vermieter zahlt alles | «Haftet für die Kosten»: responde de los gastos.
? Eine Reparatur kostet 80 Euro. Wer zahlt? | Der Mieter | Der Vermieter | Beide zur Hälfte | Hasta 100 euros las paga el inquilino.
OIR Die Verhandlungen wurden zwar fortgesetzt, eine Einigung ist jedoch nicht in Sicht.
? Wie ist die Lage? | Es gibt noch keine Lösung | Man hat sich geeinigt | Die Gespräche sind beendet | «Zwar… jedoch…»: siguen, pero sin acuerdo.
OIR Ehrlich gesagt hatte ich mir von dem Film mehr versprochen, obwohl die Schauspieler großartig waren.
? Wie fand die Person den Film? | Enttäuschend | Großartig | Zu lang | «Sich mehr versprechen»: esperar más.
OIR Der Minister soll von den Problemen gewusst haben. Er selbst bestreitet das.
? Was sagt der Minister? | Er wusste nichts davon | Er wusste alles | Er tritt zurück | «Bestreiten» es negar. «Soll» marca un rumor.
OIR Hätten wir früher gebucht, müssten wir jetzt nicht so viel bezahlen.
? Was ist passiert? | Sie haben zu spät gebucht | Sie haben früh gebucht | Sie haben nicht gebucht | Es una condición irreal: no reservaron antes.
OIR An sich spricht nichts gegen den Vorschlag, nur der Zeitplan erscheint mir unrealistisch.
? Was kritisiert die Person? | Den Zeitplan | Die Kosten | Die Idee selbst | «Nur der Zeitplan»: solo el calendario.
HABLAR Sollte der öffentliche Nahverkehr kostenlos sein? Nennen Sie Argumente dafür und dagegen. | ¿Debería ser gratis el transporte público? | Einerseits würden mehr Leute das Auto stehen lassen. Andererseits muss jemand die Kosten tragen. Ich wäre dafür, solange das Angebot nicht schlechter wird.
HABLAR Stellen Sie kurz ein Thema aus Ihrem Beruf vor. | Presente un tema de su profesión. | Ich möchte über Teamarbeit sprechen. Zunächst gehe ich auf die Vorteile ein, danach nenne ich ein Beispiel.
HABLAR Ihr Kollege behauptet: «Im Homeoffice arbeitet niemand.» Widersprechen Sie höflich. | Rebata a un colega con educación. | Da ist vielleicht etwas dran, aber meine Erfahrung ist eine andere: Zu Hause werde ich seltener unterbrochen.
HABLAR Was hätten Sie in Ihrer Schulzeit anders machen sollen? | ¿Qué debería haber hecho de otra forma en el colegio? | Ich hätte mehr Sprachen lernen sollen, denn heute fehlt mir oft die Zeit dafür.
HABLAR Wie verändert künstliche Intelligenz die Arbeit? Nennen Sie eine Chance und ein Risiko. | Una oportunidad y un riesgo de la IA. | Eine Chance ist, dass Routineaufgaben wegfallen. Ein Risiko besteht darin, dass man Ergebnisse nicht mehr überprüft.
ESCRIBIR Schreiben Sie einen Forumsbeitrag: Sollte man weniger Fleisch essen? Meinung, Gründe, Alternative. | Opina en un foro sobre comer menos carne. | Meiner Meinung nach sollten wir weniger Fleisch essen, da die Produktion der Umwelt schadet. Verbote halte ich jedoch für falsch. Besser wäre es, gute Alternativen in Kantinen anzubieten.
ESCRIBIR Schreiben Sie Ihrem Chef: Sie möchten zwei Tage pro Woche zu Hause arbeiten. Begründen Sie das höflich. | Pide a tu jefe teletrabajar dos días. | Sehr geehrter Herr Klein, ich würde gern zwei Tage pro Woche zu Hause arbeiten, weil ich dort konzentrierter bin. An den Besprechungen nehme ich selbstverständlich teil. Über ein Gespräch würde ich mich freuen. Mit freundlichen Grüßen, Ana García
`);

export const examOf = (level: Level): Exam => EXAMS.find((e) => e.level === level)!;
