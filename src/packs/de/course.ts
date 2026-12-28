import { lessonsOf, parseUnits, phrasesOf, weave } from '../../data/dsl.ts';
import { VOCAB_UNITS } from './vocab.ts';

export type { DialogueLine, Lesson, Phrase, Unit } from '../../data/lesson.ts';

const MAIN = parseUnits(`
== u1 | A0 | Primeras palabras
# Saludar | Saludar, despedirte y dar las gracias
Hallo! | ¡Hola! | jaló | La h es un soplo suave, como al empañar un cristal.
Guten Morgen | Buenos días | gúten mórguen | Hasta media mañana. Después, «Guten Tag».
Guten Tag | Buenas tardes | gúten taak | Vale casi todo el día. La g final suena como una k.
Guten Abend | Buenas noches, al llegar | gúten áabent | Para saludar. Al irte a dormir se dice «Gute Nacht».
Danke schön | Muchas gracias | dánke shöön | «ö»: di una e con labios de o.
Bitte | Por favor / De nada | bíte | La misma palabra pide, ofrece y responde a un gracias.
Tschüss! | ¡Adiós! | chüs | «ü»: di una i con labios de u. Más formal: «Auf Wiedersehen».
> Te cruzas con tu vecina por la mañana.
< Guten Morgen! | ¡Buenos días!
- Guten Morgen! | ¡Buenos días!
< Bitte, ein Keks. | Toma, una galleta.
- Danke schön! | ¡Muchas gracias!
< Bitte! Tschüss! | ¡De nada! ¡Adiós!
- Tschüss! | ¡Adiós!
# Presentarte | Decir quién eres y de dónde vienes
Ich heiße Ana | Me llamo Ana | ij jáise ána | «ei» se lee «ai». La ß es una s larga.
Wie heißt du? | ¿Cómo te llamas? | vi jáist du | La w suena como una v que vibra.
Ich komme aus Spanien | Soy de España | ij kóme aus shpánien | «sp» y «st» al principio suenan «shp» y «sht».
Woher kommst du? | ¿De dónde eres? | vojéa komst du | La r final casi desaparece: suena como una a floja.
Ich wohne in Berlin | Vivo en Berlín | ij vóone in berlín | La h detrás de una vocal no suena: la alarga.
Ich spreche ein bisschen Deutsch | Hablo un poco de alemán | ij shpréje ain bísjen doich | «eu» se lee «oi». «tsch» es nuestra ch.
Freut mich | Encantado, encantada | froit mij | Es igual para hombres y mujeres.
> Conoces a alguien en una fiesta.
< Hallo! Wie heißt du? | ¡Hola! ¿Cómo te llamas?
- Ich heiße Ana | Me llamo Ana
< Freut mich. Woher kommst du? | Encantado. ¿De dónde eres?
- Ich komme aus Spanien | Soy de España
< Sprichst du Deutsch? | ¿Hablas alemán?
- Ich spreche ein bisschen Deutsch | Hablo un poco de alemán
# Hacerte entender | Seguir en alemán aunque te pierdas
Wie geht es dir? | ¿Qué tal estás? | vi gueet es díia | De usted: «Wie geht es Ihnen?».
Mir geht es gut | Estoy bien | mía gueet es guut | Literalmente, «a mí me va bien».
Ich verstehe das nicht | No lo entiendo | ij fershtée das nijt | La v suena como una f: «fer-».
Können Sie das wiederholen? | ¿Puede repetirlo? | köönen sii das viderjóolen | «Sie» con mayúscula es usted.
Bitte langsamer | Más despacio, por favor | bíte lángsaama | Corto y educado.
Wie sagt man das auf Deutsch? | ¿Cómo se dice eso en alemán? | vi sakt man das auf doich | «Man» es nuestro «se» impersonal.
Können wir Deutsch sprechen? | ¿Podemos hablar en alemán? | köönen via doich shpréjen | Úsala cuando te contesten en inglés.
> Un compañero te habla demasiado rápido.
< Hallo! Wie geht es dir? | ¡Hola! ¿Qué tal estás?
- Mir geht es gut | Estoy bien
< Kommst du gleich mit in die Mensa? | ¿Te vienes ahora al comedor?
- Ich verstehe das nicht | No lo entiendo
< Mittagessen! Kommst du mit? | ¡Comer! ¿Te vienes?
- Bitte langsamer | Más despacio, por favor
== u2 | A0 | Sobrevivir el primer día
# Números y edad | Contar y decir tu edad
eins, zwei, drei | uno, dos, tres | ains, tsvai, drai | La z suena «ts».
vier, fünf, sechs | cuatro, cinco, seis | fíia, fünf, seks | «chs» suena como una x.
sieben, acht, neun, zehn | siete, ocho, nueve, diez | síiben, ajt, noin, tseen | La «ch» de acht es nuestra j.
Ich bin dreißig Jahre alt | Tengo treinta años | ij bin dráisij yáare alt | La edad va con «sein»: «soy treinta años viejo».
Wie alt bist du? | ¿Cuántos años tienes? | vi alt bist du | «¿Cómo de viejo eres?», sin ofender.
Meine Nummer ist … | Mi número es … | máine núma ist | Los alemanes suelen decir las cifras de una en una.
> Te apuntas a un curso.
< Wie heißen Sie? | ¿Cómo se llama usted?
- Ich heiße Ana | Me llamo Ana
< Und wie alt sind Sie? | ¿Y cuántos años tiene?
- Ich bin dreißig Jahre alt | Tengo treinta años
# En el café | Pedir y pagar
Ich möchte einen Kaffee | Quiero un café | ij mööjte áinen káfe | «Möchte» es la forma amable de querer.
Ein Wasser, bitte | Un agua, por favor | ain vása bíte | Suele venir con gas. Sin gas: «still».
Mit Milch, ohne Zucker | Con leche, sin azúcar | mit milj, óone tsúka | «Ohne» es «sin».
Was kostet das? | ¿Cuánto cuesta? | vas kóstet das | También «Wie viel kostet das?».
Die Rechnung, bitte | La cuenta, por favor | di réjnung bíte | O «Zahlen, bitte!».
Zusammen oder getrennt? | ¿Junto o por separado? | tsusámen óoda guetrént | Te lo preguntarán siempre.
> El camarero se acerca a tu mesa.
< Guten Tag! Was möchten Sie? | ¡Buenas tardes! ¿Qué desea?
- Ich möchte einen Kaffee | Quiero un café
< Mit Milch? | ¿Con leche?
- Mit Milch, ohne Zucker | Con leche, sin azúcar
< Sonst noch etwas? | ¿Algo más?
- Die Rechnung, bitte | La cuenta, por favor
# Pedir ayuda | Encontrar lo básico
Entschuldigung! | ¡Perdone! | entshúldigung | Para llamar la atención o disculparte.
Wo ist die Toilette? | ¿Dónde está el baño? | vo ist di tualéte | «Ist» vale por «es» y por «está».
Ich brauche Hilfe | Necesito ayuda | ij bráuje jílfe | «Hilfe!» a gritos es «¡socorro!».
Sprechen Sie Spanisch? | ¿Habla usted español? | shpréjen sii shpáanish | El verbo va delante del sujeto en las preguntas.
Ich weiß es nicht | No lo sé | ij vais es nijt | La negación «nicht» va detrás del verbo.
Heute ist Montag | Hoy es lunes | jóite ist móontaak | Los días van sin artículo y con mayúscula.
> Estás perdido en una estación.
- Entschuldigung! | ¡Perdone!
< Ja, bitte? | ¿Sí, dígame?
- Wo ist die Toilette? | ¿Dónde está el baño?
< Da hinten, links. | Al fondo, a la izquierda.
- Danke schön | Muchas gracias
== u3 | A1 | En la calle
# De compras | Comprar ropa y comida
Ich suche eine Jacke | Busco una chaqueta | ij súuje áine yáke | «Suchen» no lleva preposición.
Haben Sie das in Größe M? | ¿Lo tiene en la talla M? | jáaben sii das in gröööse em | «Größe» es talla y también tamaño.
Kann ich das anprobieren? | ¿Me lo puedo probar? | kan ij das ánprobiiren | El infinitivo se va al final.
Das ist mir zu teuer | Es demasiado caro para mí | das ist mía tsu tóia | «Zu» delante de un adjetivo es «demasiado».
Ich nehme es | Me lo quedo | ij néeme es | «Nehmen» es tomar o coger.
Kann ich mit Karte zahlen? | ¿Puedo pagar con tarjeta? | kan ij mit kárte tsáalen | No en todas partes: lleva efectivo.
> En una tienda de ropa.
< Kann ich Ihnen helfen? | ¿Le puedo ayudar?
- Ich suche eine Jacke | Busco una chaqueta
< Die hier ist neu. Sie kostet 90 Euro. | Esta es nueva. Cuesta 90 euros.
- Das ist mir zu teuer | Es demasiado caro para mí
< Und diese für 40? | ¿Y esta por 40?
- Ich nehme es | Me lo quedo
# Moverse | Preguntar el camino y coger el tren
Wie komme ich zum Bahnhof? | ¿Cómo llego a la estación? | vi kóme ij tsum báanjoof | «Zum» es zu + dem.
Gehen Sie geradeaus | Siga todo recto | guéen sii gueraade-áus | Izquierda: links. Derecha: rechts.
Ist es weit von hier? | ¿Está lejos de aquí? | ist es vait fon jíia | Cerca: «in der Nähe».
Eine Fahrkarte nach Köln, bitte | Un billete a Colonia, por favor | áine fáarkarte naj köln bíte | A ciudades y países sin artículo: «nach».
Wann fährt der nächste Zug? | ¿Cuándo sale el próximo tren? | van feert dea néejste tsuuk | «Fahren»: moverse en vehículo.
Der Zug hat Verspätung | El tren lleva retraso | dea tsuuk jat fershpéetung | La oirás más de lo que imaginas.
> En la taquilla.
- Eine Fahrkarte nach Köln, bitte | Un billete a Colonia, por favor
< Einfach oder hin und zurück? | ¿Solo ida o ida y vuelta?
- Einfach. Wann fährt der nächste Zug? | Solo ida. ¿Cuándo sale el próximo tren?
< Um halb acht, Gleis drei. | A las siete y media, vía tres.
- Danke schön | Muchas gracias
# Quedar | Proponer un plan y una hora
Hast du heute Abend Zeit? | ¿Tienes tiempo esta noche? | jast du jóite áabent tsait | «Heute Abend»: «hoy noche».
Wollen wir ins Kino gehen? | ¿Vamos al cine? | vólen via ins kíino guéen | «Wollen wir…?» propone un plan.
Um wie viel Uhr? | ¿A qué hora? | um vi fil úa | Las horas llevan «um».
Um halb acht | A las siete y media | um jalp ajt | ¡Cuidado! «Halb acht» es media hora ANTES de las ocho.
Morgen kann ich leider nicht | Mañana no puedo, lo siento | mórguen kan ij láida nijt | Si empiezas por «morgen», el verbo va justo detrás.
Ich freue mich darauf | Tengo muchas ganas | ij fróie mij daráuf | Alegrarse de algo que va a pasar.
> Un amigo te llama.
< Hast du heute Abend Zeit? | ¿Tienes tiempo esta noche?
- Ja, gern. Wollen wir ins Kino gehen? | Sí, claro. ¿Vamos al cine?
< Gute Idee! Um wie viel Uhr? | ¡Buena idea! ¿A qué hora?
- Um halb acht | A las siete y media
< Super, bis später! | ¡Genial, hasta luego!
- Ich freue mich darauf | Tengo muchas ganas
== u4 | A1 | La vida diaria
# Tu trabajo | Decir a qué te dedicas
Was machst du beruflich? | ¿A qué te dedicas? | vas majst du berúuflij | Literalmente, «¿qué haces profesionalmente?».
Ich arbeite als Koch | Trabajo de cocinero | ij árbaite als koj | Profesión sin artículo. En femenino: Köchin.
Ich fange um acht Uhr an | Empiezo a las ocho | ij fángue um ajt úa an | «Anfangen» se parte: «an» va al final.
Ich arbeite von Montag bis Freitag | Trabajo de lunes a viernes | ij árbaite fon móontaak bis fráitaak | De… a: von… bis.
Am Wochenende habe ich frei | El fin de semana libro | am vójen-ende jáabe ij frai | Días y fines de semana: «am».
Meine Arbeit gefällt mir | Me gusta mi trabajo | máine árbait guefélt mía | «Gefallen» funciona como «gustar».
> Charlas con otro invitado en una cena.
< Was machst du beruflich? | ¿A qué te dedicas?
- Ich arbeite als Koch | Trabajo de cocinero
< Arbeitest du auch am Wochenende? | ¿Trabajas también el fin de semana?
- Nein, am Wochenende habe ich frei | No, el fin de semana libro
< Und macht es Spaß? | ¿Y es divertido?
- Meine Arbeit gefällt mir | Me gusta mi trabajo
# Familia y gustos | Hablar de los tuyos y de lo que te gusta
Ich habe zwei Geschwister | Tengo dos hermanos | ij jáabe tsvai gueshvísta | «Geschwister» incluye hermanos y hermanas.
Bist du verheiratet? | ¿Estás casado? | bist du ferjáiraatet | Soltero: ledig.
Ich koche gern | Me gusta cocinar | ij kóje guern | Verbo + «gern» para actividades que te gustan.
Ich mag keinen Fisch | No me gusta el pescado | ij maak káinen fish | «Mögen» para cosas. «Kein» niega un nombre.
Am liebsten esse ich Pasta | Lo que más me gusta es la pasta | am líipsten ése ij pásta | Gern, lieber, am liebsten: gusta, prefiero, lo que más.
Was machst du in deiner Freizeit? | ¿Qué haces en tu tiempo libre? | vas majst du in dáina fráitsait | «Tiempo libre» en una sola palabra.
> Conoces mejor a una compañera.
< Was machst du in deiner Freizeit? | ¿Qué haces en tu tiempo libre?
- Ich koche gern | Me gusta cocinar
< Toll! Kochst du Fisch? | ¡Qué bien! ¿Cocinas pescado?
- Nein, ich mag keinen Fisch | No, no me gusta el pescado
< Hast du Geschwister? | ¿Tienes hermanos?
- Ich habe zwei Geschwister | Tengo dos hermanos
# Un día normal | Contar tu rutina
Ich stehe um sieben Uhr auf | Me levanto a las siete | ij shtée um síiben úa auf | «Aufstehen» se parte y no es reflexivo.
Dann dusche ich | Luego me ducho | dan dúshe ij | Si empieza por «dann», el sujeto pasa detrás.
Ich fahre mit dem Fahrrad zur Arbeit | Voy en bici al trabajo | ij fáare mit deem fáarraat tsua árbait | «Mit» siempre lleva dativo: dem, der.
Mittags esse ich im Büro | A mediodía como en la oficina | mítaaks ése ij im büróo | «Mittags»: todos los mediodías.
Abends sehe ich fern | Por la noche veo la tele | áabents sée ij fern | «Fernsehen»: ver de lejos.
Ich gehe früh ins Bett | Me acuesto temprano | ij guée früü ins bet | «Voy a la cama».
> Una amiga te pregunta por tu día.
< Wann stehst du auf? | ¿Cuándo te levantas?
- Ich stehe um sieben Uhr auf | Me levanto a las siete
< Und wie fährst du zur Arbeit? | ¿Y cómo vas al trabajo?
- Ich fahre mit dem Fahrrad zur Arbeit | Voy en bici al trabajo
< Was machst du abends? | ¿Qué haces por la noche?
- Abends sehe ich fern | Por la noche veo la tele
== u5 | A2 | Resolver cosas
# En el médico | Explicar qué te pasa
Ich habe einen Termin um zehn | Tengo cita a las diez | ij jáabe áinen termíin um tseen | «Termin» es cita; «Date», la romántica.
Mir tut der Rücken weh | Me duele la espalda | mía tut dea rüüken vee | «Wehtun» se parte y funciona como «doler».
Ich habe seit gestern Fieber | Tengo fiebre desde ayer | ij jáabe sait guéstern fíiba | «Seit» + presente: sigue pasando.
Ich bin gegen Nüsse allergisch | Soy alérgico a los frutos secos | ij bin guéeguen nüüse alérguish | Alérgico «contra» algo.
Wie oft muss ich das nehmen? | ¿Cada cuánto tengo que tomarlo? | vi oft mus ij das néemen | «Wie oft»: con qué frecuencia.
Ich brauche eine Krankmeldung | Necesito un parte de baja | ij bráuje áine kránkmeldung | Imprescindible para faltar al trabajo.
> En la consulta.
< Was fehlt Ihnen? | ¿Qué le pasa?
- Mir tut der Rücken weh | Me duele la espalda
< Seit wann? | ¿Desde cuándo?
- Seit gestern. Und ich habe Fieber | Desde ayer. Y tengo fiebre
< Nehmen Sie diese Tabletten. | Tome estas pastillas.
- Wie oft muss ich das nehmen? | ¿Cada cuánto tengo que tomarlo?
# Papeleo | Manejarte en una oficina
Ich möchte mich anmelden | Quiero empadronarme | ij mööjte mij ánmelden | El primer trámite al llegar a Alemania.
Welche Unterlagen brauche ich? | ¿Qué papeles necesito? | vélje únterlaaguen bráuje ij | «Unterlagen» son los documentos.
Ich habe das Formular ausgefüllt | He rellenado el formulario | ij jáabe das formuláa áusguefült | Participio al final: aus-ge-füllt.
Wo muss ich unterschreiben? | ¿Dónde tengo que firmar? | vo mus ij untersháiben | «Escribir debajo»: firmar.
Wie lange dauert das? | ¿Cuánto tarda? | vi lángue dáuert das | «Dauern» es durar o tardar.
Können Sie mir das erklären? | ¿Me lo puede explicar? | köönen sii mía das ercléeren | «Mir» primero, la cosa después.
> En la oficina de empadronamiento.
< Guten Tag, was kann ich für Sie tun? | Buenos días, ¿qué puedo hacer por usted?
- Ich möchte mich anmelden | Quiero empadronarme
< Haben Sie das Formular dabei? | ¿Trae el formulario?
- Ja, ich habe das Formular ausgefüllt | Sí, he rellenado el formulario
< Dann fehlt nur Ihre Unterschrift. | Entonces solo falta su firma.
- Wo muss ich unterschreiben? | ¿Dónde tengo que firmar?
# Por teléfono | Llamar y dejar un recado
Hier spricht Ana García | Soy Ana García | jíia shprijt ána garsía | Por teléfono: «aquí habla…».
Kann ich mit Frau Weber sprechen? | ¿Puedo hablar con la señora Weber? | kan ij mit frau véeba shpréjen | Frau + apellido; para él, Herr.
Sie ist gerade nicht da | Ahora mismo no está | sii ist gueráade nijt daa | «Gerade» es «ahora mismo».
Können Sie etwas ausrichten? | ¿Puede darle un recado? | köönen sii étvas áusrijten | «Ausrichten»: transmitir un mensaje.
Ich rufe später noch einmal an | Volveré a llamar más tarde | ij rúufe shpéeta noj áinmaal an | «Anrufen» se parte. El futuro va en presente.
Auf Wiederhören | Adiós, por teléfono | auf víidahören | «Hasta volver a oírnos», solo al teléfono.
> Llamas a una empresa.
< Firma Weber, guten Tag. | Empresa Weber, buenos días.
- Guten Tag, hier spricht Ana García | Buenos días, soy Ana García
< Wie kann ich Ihnen helfen? | ¿En qué puedo ayudarle?
- Kann ich mit Frau Weber sprechen? | ¿Puedo hablar con la señora Weber?
< Sie ist gerade nicht da. | Ahora mismo no está.
- Ich rufe später noch einmal an | Volveré a llamar más tarde
== u6 | A2 | Contar tu vida
# Qué hiciste | Hablar del pasado
Was hast du am Wochenende gemacht? | ¿Qué hiciste el fin de semana? | vas jast du am vójen-ende guemájt | Al hablar, casi todo el pasado va en Perfekt.
Ich bin nach Hamburg gefahren | Fui a Hamburgo | ij bin naj jámburk guefáaren | Ir de un sitio a otro lleva «sein».
Ich habe viel geschlafen | Dormí mucho | ij jáabe fiil gueshláafen | Dormir no es moverse: «haben».
Wir haben Freunde besucht | Visitamos a unos amigos | via jáaben fróinde besúujt | Los verbos con be- no llevan ge-.
Es hat die ganze Zeit geregnet | Llovió todo el tiempo | es jat di gántse tsait gueréegnet | «Die ganze Zeit»: todo el rato.
Es war trotzdem schön | Aun así, estuvo bien | es vaa trótsdeem shöön | «War» es más natural que «ist gewesen».
> Lunes en la oficina.
< Was hast du am Wochenende gemacht? | ¿Qué hiciste el fin de semana?
- Ich bin nach Hamburg gefahren | Fui a Hamburgo
< Und wie war das Wetter? | ¿Y qué tiempo hizo?
- Es hat die ganze Zeit geregnet | Llovió todo el tiempo
< Oh, schade! | ¡Vaya, qué pena!
- Es war trotzdem schön | Aun así, estuvo bien
# Antes y ahora | Comparar épocas
Früher habe ich in Sevilla gewohnt | Antes vivía en Sevilla | früüa jáabe ij in sevíya guevóont | «Früher»: en otra época.
Ich hatte keine Zeit für Sport | No tenía tiempo para el deporte | ij játe káine tsait füa shport | Tener y ser: mejor «hatte» y «war».
Als ich klein war, hatten wir einen Hund | Cuando era pequeño, teníamos un perro | als ij klain vaa, játen via áinen junt | «Als» para una época pasada; el verbo, al final.
Jetzt wohne ich seit zwei Jahren hier | Ahora llevo dos años viviendo aquí | yetst vóone ij sait tsvai yáaren jíia | «Llevo dos años»: presente + seit.
Berlin ist größer als Sevilla | Berlín es más grande que Sevilla | berlín ist gröösa als sevíya | Comparativo en -er, a veces con diéresis.
Das Essen ist nicht so gut wie zu Hause | La comida no es tan buena como en casa | das ésen ist nijt soo guut vi tsu jáuse | Tan… como: so… wie.
> Alguien se interesa por tu historia.
< Wie lange bist du schon hier? | ¿Cuánto llevas aquí?
- Ich wohne seit zwei Jahren hier | Llevo dos años viviendo aquí
< Und wo hast du früher gewohnt? | ¿Y dónde vivías antes?
- Früher habe ich in Sevilla gewohnt | Antes vivía en Sevilla
< Vermisst du etwas? | ¿Echas algo de menos?
- Das Essen! Es ist nicht so gut wie zu Hause | ¡La comida! No es tan buena como en casa
# Planes | Hablar del futuro
Nächstes Jahr mache ich eine Prüfung | El año que viene hago un examen | néejstes yaa máje ij áine prüüfung | Con palabra de tiempo, basta el presente.
Ich habe vor, umzuziehen | Tengo intención de mudarme | ij jáabe foa, úmtsutsiien | «Zu» se mete dentro: um-zu-ziehen.
Ich möchte besser Deutsch lernen | Quiero aprender mejor alemán | ij mööjte bésa doich lérnen | «Besser» es mejor.
Vielleicht fliege ich im Sommer nach Hause | Quizá en verano vuelo a casa | filáijt flíigue ij im sóma naj jáuse | «Nach Hause» si vas; «zu Hause» si estás.
Ich werde dir helfen | Te ayudaré | ij véerde día jélfen | «Werden» + infinitivo para promesas.
Hoffentlich klappt es | Ojalá salga bien | jófentlij klapt es | «Hoffentlich» va con indicativo: más fácil que «ojalá».
> Habláis de los próximos meses.
< Was hast du dieses Jahr vor? | ¿Qué planes tienes este año?
- Ich habe vor, umzuziehen | Tengo intención de mudarme
< Oh, das ist viel Arbeit! | ¡Uf, eso es mucho trabajo!
- Hoffentlich klappt es | Ojalá salga bien
< Ich habe ein großes Auto. | Tengo un coche grande.
- Super! Vielleicht rufe ich dich an | ¡Genial! Quizá te llame
== u7 | B1 | Con criterio
# Dar tu opinión | Opinar y justificar
Ich finde, dass das eine gute Idee ist | Me parece que es una buena idea | ij fínde, das das áine gúute idée ist | Tras «dass», el verbo se va al final.
Meiner Meinung nach ist das falsch | En mi opinión, eso está mal | máina máinung naj ist das falsh | El verbo sigue en segundo lugar.
Da bin ich anderer Meinung | En eso no estoy de acuerdo | daa bin ij ándera máinung | Educado y claro.
Das stimmt, aber es ist teuer | Es verdad, pero es caro | das shtimt, áaba es ist tóia | «Stimmt!» solo ya significa «¡cierto!».
Es kommt darauf an | Depende | es komt daráuf an | La respuesta más útil del idioma.
Einerseits ist es praktisch, andererseits laut | Por un lado es práctico; por otro, ruidoso | áinasaits ist es práktish, ánderasaits laut | Cada parte lleva el verbo detrás.
> Debate sobre los coches en el centro.
< Wir sollten Autos im Zentrum verbieten. | Deberíamos prohibir los coches en el centro.
- Ich finde, dass das eine gute Idee ist | Me parece que es una buena idea
< Und die Geschäfte? | ¿Y las tiendas?
- Es kommt darauf an | Depende
< Worauf? | ¿De qué?
- Der Bus muss besser werden. Meiner Meinung nach ist er zu langsam | El autobús tiene que mejorar. En mi opinión es demasiado lento
# Consejos e hipótesis | Aconsejar y hablar de lo que harías
An deiner Stelle würde ich warten | Yo en tu lugar esperaría | an dáina shtéle vüürde ij várten | «Würde» + infinitivo es el condicional.
Du solltest mit ihm reden | Deberías hablar con él | du sóltest mit iim réeden | «Solltest» para consejos.
Wenn ich Zeit hätte, würde ich reisen | Si tuviera tiempo, viajaría | ven ij tsait jéte, vüürde ij ráisen | Dos verbos juntos en el centro: «hätte, würde».
Ich wäre lieber zu Hause geblieben | Habría preferido quedarme en casa | ij véere líiba tsu jáuse gueblíiben | «Lieber» expresa la preferencia.
Wie wäre es mit einem Spaziergang? | ¿Qué tal un paseo? | vi véere es mit áinem shpatsíagang | Para proponer sin presionar.
Es lohnt sich | Vale la pena | es loont sij | También en negativo: «Es lohnt sich nicht».
> Un amigo duda si cambiar de trabajo.
< Soll ich kündigen? | ¿Debería dejar el trabajo?
- An deiner Stelle würde ich warten | Yo en tu lugar esperaría
< Mein Chef hört nie zu. | Mi jefe nunca escucha.
- Du solltest mit ihm reden | Deberías hablar con él
< Und wenn es nicht hilft? | ¿Y si no sirve?
- Dann würde ich etwas Neues suchen | Entonces buscaría algo nuevo
# Reclamar | Quejarte con educación
Ich möchte mich beschweren | Quiero poner una queja | ij mööjte mij beshvéeren | «Sich beschweren über» algo.
Das Gerät funktioniert nicht mehr | El aparato ya no funciona | das gueréet funktsioníat nijt meea | «Nicht mehr»: ya no.
Ich hätte gern mein Geld zurück | Me gustaría que me devolvieran el dinero | ij jéte guern main guelt tsurüük | «Ich hätte gern» es muy educado.
Das kann doch nicht sein! | ¡No puede ser! | das kan doj nijt sain | «Doch» añade sorpresa o protesta.
Ich habe die Quittung noch | Todavía tengo el recibo | ij jáabe di kvítung noj | «Noch» va detrás del complemento.
Damit bin ich nicht einverstanden | No estoy de acuerdo con eso | damít bin ij nijt áinfershtanden | «Damit»: con eso.
> En la tienda, con una cafetera rota.
< Guten Tag, worum geht es? | Buenos días, ¿de qué se trata?
- Das Gerät funktioniert nicht mehr | El aparato ya no funciona
< Wir können es nur reparieren. | Solo podemos repararlo.
- Damit bin ich nicht einverstanden | No estoy de acuerdo con eso
< Haben Sie die Quittung? | ¿Tiene el recibo?
- Ja. Ich hätte gern mein Geld zurück | Sí. Me gustaría que me devolvieran el dinero
== u8 | B1 | Echar raíces
# Buscar piso | Visitar una vivienda y preguntar
Ich interessiere mich für die Wohnung | Me interesa el piso | ij interesíare mij füa di vóonung | «Sich interessieren für».
Wie hoch ist die Kaltmiete? | ¿Cuánto es el alquiler sin gastos? | vi jooj ist di káltmiite | «Kalt»: sin gastos. «Warm»: con ellos.
Sind Haustiere erlaubt? | ¿Se admiten mascotas? | sint jáustiire erláupt | «Erlaubt» es permitido; «verboten», prohibido.
Ab wann ist die Wohnung frei? | ¿Desde cuándo está libre el piso? | ap van ist di vóonung frai | «Ab»: a partir de.
Die Heizung wird noch repariert | Todavía están arreglando la calefacción | di jáitsung virt noj reparíat | Pasiva: werden + participio.
Wie viel Kaution muss ich zahlen? | ¿Cuánta fianza tengo que pagar? | vi fil kautsióon mus ij tsáalen | Suelen ser tres meses de alquiler.
> Visitas un piso con el propietario.
< Und, gefällt sie Ihnen? | ¿Qué, le gusta?
- Ja, ich interessiere mich für die Wohnung | Sí, me interesa el piso
< Schön. Haben Sie noch Fragen? | Bien. ¿Tiene más preguntas?
- Wie hoch ist die Kaltmiete? | ¿Cuánto es el alquiler sin gastos?
< 650 Euro. | 650 euros.
- Und ab wann ist die Wohnung frei? | ¿Y desde cuándo está libre el piso?
# La entrevista | Hablar de tu experiencia
Ich habe fünf Jahre in der Pflege gearbeitet | Trabajé cinco años en cuidados | ij jáabe fünf yáare in dea pflégue gueárbaitet | El periodo va sin preposición.
Ich bin für das Lager verantwortlich gewesen | He sido responsable del almacén | ij bin füa das láaga ferántvortlij guevéesen | Responsable «para»: verantwortlich für.
Meine Stärke ist die Geduld | Mi punto fuerte es la paciencia | máine shtérke ist di guedúlt | Punto débil: die Schwäche.
Ich lerne schnell und arbeite gern im Team | Aprendo rápido y me gusta trabajar en equipo | ij lérne shnel unt árbaite guern im tiim | La frase que nunca falla.
Obwohl ich wenig Erfahrung habe, bin ich motiviert | Aunque tengo poca experiencia, estoy motivado | opvóol ij véenij erfáarung jáabe, bin ij motivíat | «Obwohl» manda el verbo al final.
Wann könnte ich anfangen? | ¿Cuándo podría empezar? | van köönte ij ánfanguen | «Könnte» es más cortés que «kann».
> En una entrevista de trabajo.
< Erzählen Sie etwas über sich. | Cuénteme algo sobre usted.
- Ich habe fünf Jahre in der Pflege gearbeitet | Trabajé cinco años en cuidados
< Was ist Ihre Stärke? | ¿Cuál es su punto fuerte?
- Meine Stärke ist die Geduld | Mi punto fuerte es la paciencia
< Sehr gut. Haben Sie Fragen? | Muy bien. ¿Tiene preguntas?
- Wann könnte ich anfangen? | ¿Cuándo podría empezar?
# Con los vecinos | Resolver problemas de convivencia
Könnten Sie die Musik leiser machen? | ¿Podría bajar la música? | köönten sii di musíik láisa májen | «Leiser»: más bajo.
Ich kann nicht schlafen, weil es so laut ist | No puedo dormir porque hay mucho ruido | ij kan nijt shláafen, vail es soo laut ist | «Weil»: el verbo, al final.
Ab 22 Uhr ist Ruhezeit | A partir de las 22 es hora de silencio | ap tsvái-unt-tsvántsij úa ist rúuetsait | Se toma muy en serio, y el domingo todo el día.
Das war nicht so gemeint | No era mi intención | das vaa nijt soo guemáint | Para quitar hierro.
Es tut mir leid, das wusste ich nicht | Lo siento, no lo sabía | es tut mía lait, das vúste ij nijt | «Wusste» es el pasado de wissen.
Wir finden bestimmt eine Lösung | Seguro que encontramos una solución | via fínden beshtímt áine löösung | «Bestimmt»: seguro.
> Bajas a hablar con el vecino de abajo.
< Ja, bitte? | ¿Sí?
- Könnten Sie die Musik leiser machen? | ¿Podría bajar la música?
< Oh! Stört sie Sie? | ¡Oh! ¿Le molesta?
- Ich kann nicht schlafen, weil es so laut ist | No puedo dormir porque hay mucho ruido
< Das tut mir leid. | Lo siento.
- Kein Problem. Wir finden bestimmt eine Lösung | No pasa nada. Seguro que encontramos una solución
== u9 | B2 | Argumentar y matizar
# Debatir | Conceder, rebatir y concluir
Da ist etwas dran, aber ich sehe es anders | Algo de razón hay, pero yo lo veo de otra manera | daa ist étvas dran, áaba ij sée es ánders | Concede antes de rebatir.
Das mag sein, trotzdem überzeugt es mich nicht | Puede ser, pero aun así no me convence | das maak sain, trótsdeem übertsóikt es mij nijt | «Mag sein» admite una posibilidad.
Man darf nicht vergessen, dass es Folgen hat | No hay que olvidar que tiene consecuencias | man darf nijt ferguésen, das es fólguen jat | «Nicht dürfen»: no se debe.
Je länger wir warten, desto teurer wird es | Cuanto más esperemos, más caro será | yee lénga via várten, désto tóira virt es | Je… verbo al final; desto… verbo detrás.
Das ändert nichts daran, dass wir handeln müssen | Eso no cambia que tengamos que actuar | das éndert nijts darán, das via jándeln müüsen | «Daran» anuncia la frase que sigue.
Im Großen und Ganzen stimme ich Ihnen zu | En líneas generales estoy de acuerdo con usted | im gróosen unt gántsen shtíme ij íinen tsuu | «Zustimmen» lleva dativo.
> Un debate sobre el teletrabajo.
< Im Homeoffice arbeitet doch niemand richtig. | Desde casa nadie trabaja de verdad.
- Da ist etwas dran, aber ich sehe es anders | Algo de razón hay, pero yo lo veo de otra manera
< Inwiefern? | ¿En qué sentido?
- Man darf nicht vergessen, dass der Weg wegfällt | No hay que olvidar que desaparece el trayecto
< Und der Kontakt im Team? | ¿Y el contacto en el equipo?
- Im Großen und Ganzen stimme ich Ihnen da zu | En eso estoy de acuerdo con usted en líneas generales
# Sonar natural | Las palabritas doch, mal, ja, halt
Komm doch mit! | ¡Anda, vente! | kom doj mit | «Doch» anima e insiste con cariño.
Kannst du mal kurz schauen? | ¿Puedes mirar un momentito? | kanst du maal kurts sháuen | «Mal» quita peso a una petición.
Das ist ja toll! | ¡Pero qué bien! | das ist yaa tol | «Ja» en medio marca sorpresa.
So ist das halt | Es lo que hay | soo ist das jalt | «Halt» es resignación. En el sur, «eben».
Was machst du denn da? | Pero ¿qué haces ahí? | vas majst du den daa | «Denn» suaviza y da interés a la pregunta.
Du kommst doch, oder? | Vienes, ¿no? | du komst doj, óoda | «Oder?» es nuestro «¿no?».
> Una amiga te convence para salir.
< Wir gehen an den See. Komm doch mit! | Vamos al lago. ¡Anda, vente!
- Das ist ja toll! Wann denn? | ¡Pero qué bien! ¿Y cuándo?
< Jetzt gleich. | Ahora mismo.
- Ich muss leider arbeiten. So ist das halt | Por desgracia tengo que trabajar. Es lo que hay
< Schade! Morgen kommst du doch, oder? | ¡Qué pena! Mañana vienes, ¿no?
- Klar, ruf mich mal an! | ¡Claro, llámame!
# Actualidad | Comentar noticias y causas
Laut dem Bericht sind die Preise gestiegen | Según el informe, los precios han subido | laut deem beríjt sint di práise gueshtíiguen | «Laut» + dativo cita una fuente.
Der Minister soll zurückgetreten sein | Al parecer, el ministro ha dimitido | dea minísta sol tsurüükguetreeten sain | «Soll» marca que lo dicen otros.
Das liegt vor allem an der Inflation | Se debe sobre todo a la inflación | das liikt foa álem an dea inflatsióon | «Liegen an»: ser la causa.
Die Regierung wird dafür kritisiert | Critican al Gobierno por ello | di reguíarung virt dafüüa kritisíat | Pasiva: no se dice quién.
Im Vergleich zum Vorjahr ist es besser geworden | En comparación con el año pasado, ha mejorado | im fergláij tsum fóayaa ist es bésa guevórden | «Werden» como verbo pleno: participio «geworden».
Es bleibt abzuwarten, ob das reicht | Está por ver si es suficiente | es blaipt áptsuvarten, op das ráijt | «Ob» es el «si» de las dudas.
> Comentáis las noticias en el desayuno.
< Hast du das vom Minister gehört? | ¿Has oído lo del ministro?
- Er soll zurückgetreten sein | Al parecer, ha dimitido
< Und warum ist alles so teuer? | ¿Y por qué está todo tan caro?
- Das liegt vor allem an der Inflation | Se debe sobre todo a la inflación
< Jetzt gibt es ein neues Paket. | Ahora hay un nuevo paquete.
- Es bleibt abzuwarten, ob das reicht | Está por ver si es suficiente
== u10 | B2 | Vida profesional
# Negociar | Pedir condiciones y llegar a un acuerdo
Ich hatte mir etwas mehr vorgestellt | Me había imaginado algo más | ij játe mía étvas meea fóagueshtelt | Elegante para decir que es poco.
Darüber lässt sich reden | Eso se puede hablar | darüüba lest sij réeden | «Lässt sich» + infinitivo: se puede.
Unter der Bedingung, dass ich flexibel arbeiten kann | Con la condición de que pueda trabajar con flexibilidad | únta dea bedíngung, das ij fleksíibel árbaiten kan | Condición firme, tono amable.
Könnten Sie mir da entgegenkommen? | ¿Podría ceder un poco en eso? | köönten sii mía daa entguéeguenkomen | «Salir al encuentro»: ceder.
Ich würde gern eine Nacht darüber schlafen | Me gustaría consultarlo con la almohada | ij vüürde guern áine najt darüüba shláafen | Casi la misma imagen que en español.
Dann halten wir das schriftlich fest | Entonces lo dejamos por escrito | dan jálten via das shríftlij fest | «Festhalten»: dejar constancia.
> Hablas de tu sueldo.
< Wir bieten Ihnen 3.000 Euro an. | Le ofrecemos 3.000 euros.
- Ich hatte mir etwas mehr vorgestellt | Me había imaginado algo más
< Mehr ist im Moment schwierig. | Más es difícil de momento.
- Könnten Sie mir bei den Arbeitszeiten entgegenkommen? | ¿Podría ceder un poco en el horario?
< Darüber lässt sich reden. | Eso se puede hablar.
- Gut, dann halten wir das schriftlich fest | Bien, entonces lo dejamos por escrito
# Presentar | Exponer un tema con orden
Ich möchte Ihnen kurz unser Projekt vorstellen | Quiero presentarles brevemente nuestro proyecto | ij mööjte íinen kurts únsa proyékt fóashtelen | «Vorstellen» es presentar e imaginar.
Zunächst gehe ich auf die Zahlen ein | Primero me ocuparé de las cifras | tsunéejst guée ij auf di tsáalen ain | «Eingehen auf»: tratar un tema.
Wie Sie sehen, nimmt der Umsatz zu | Como ven, las ventas aumentan | vi sii séen, nimt dea úmsats tsuu | «Zunehmen»: aumentar, y también engordar.
Daraus ergibt sich eine wichtige Frage | De ahí surge una pregunta importante | daráus erguípt sij áine víjtigue fráague | «Sich ergeben aus»: resultar de.
Um es auf den Punkt zu bringen | Para ir al grano | um es auf den punkt tsu brínguen | Literalmente, «llevarlo al punto».
Gibt es dazu noch Fragen? | ¿Hay más preguntas sobre esto? | guipt es datsúu noj fráaguen | «Es gibt» es nuestro «hay».
> Presentas resultados a la dirección.
- Ich möchte Ihnen kurz unser Projekt vorstellen | Quiero presentarles brevemente nuestro proyecto
< Gern, wir haben zehn Minuten. | Adelante, tenemos diez minutos.
- Wie Sie sehen, nimmt der Umsatz zu | Como ven, las ventas aumentan
< Und die Kosten? | ¿Y los costes?
- Sie sinken. Um es auf den Punkt zu bringen: Es lohnt sich | Bajan. Para ir al grano: vale la pena
< Überzeugend! | ¡Convincente!
# Resolver conflictos | Aclarar malentendidos
Ich glaube, wir haben uns missverstanden | Creo que nos hemos entendido mal | ij gláube, via jáaben uns mísfershtanden | Sin culpar a nadie.
So habe ich das nicht gemeint | No lo decía en ese sentido | soo jáabe ij das nijt guemáint | «Meinen» es querer decir.
Das hätte ich früher ansprechen sollen | Debería haberlo planteado antes | das jéte ij früüa ánshprejen sólen | Al final, dos infinitivos: ansprechen sollen.
Ich kann deinen Ärger nachvollziehen | Entiendo tu enfado | ij kan dáinen érga náajfoltsiien | «Nachvollziehen»: ponerse en el lugar.
Lass uns einen Schritt nach dem anderen machen | Vayamos paso a paso | las uns áinen shrit naj deem ánderen májen | «Lass uns»: hagamos.
Schwamm drüber! | ¡Borrón y cuenta nueva! | shvam drüüba | «Esponja por encima».
> Un compañero está molesto contigo.
< Du hast mich vor allen kritisiert. | Me criticaste delante de todos.
- So habe ich das nicht gemeint | No lo decía en ese sentido
< Es hat mich trotzdem geärgert. | Aun así, me molestó.
- Ich kann deinen Ärger nachvollziehen | Entiendo tu enfado
< Sag es mir nächstes Mal direkt. | La próxima vez dímelo directamente.
- Abgemacht. Schwamm drüber? | Hecho. ¿Borrón y cuenta nueva?
== u11 | A0 | Cosas de cada día
# Preguntas básicas | Preguntar qué, quién, dónde y cuándo
Was ist das? | ¿Qué es esto? | vas ist das | Señala y pregunta. «Das» vale para todo.
Wer ist das? | ¿Quién es? | vea ist das | «Wer» es quién. No lo confundas con «wo», dónde.
Wo ist der Bahnhof? | ¿Dónde está la estación? | vo ist dea báanjoof | «Wo» suena «vo».
Wann kommst du? | ¿Cuándo vienes? | van komst du | «Wann» solo sirve para preguntar.
Warum nicht? | ¿Por qué no? | varúm nijt | También es una forma de aceptar un plan.
Wie viel kostet das? | ¿Cuánto cuesta esto? | vi fiil kóstet das | La v de «viel» suena como una f.
Welches Wort? | ¿Qué palabra? | vélshes vort | «Welcher, welche, welches»: cuál, según el género.
> Un niño de la familia te enseña un dibujo.
< Schau mal! | ¡Mira!
- Was ist das? | ¿Qué es esto?
< Das ist mein Haus. | Es mi casa.
- Und wer ist das? | ¿Y quién es este?
< Das bist du! | ¡Eres tú!
# Hambre y sed | Decir qué te apetece
Ich habe Hunger | Tengo hambre | ij jáabe júnga | Como en español: «tener» hambre.
Ich habe Durst | Tengo sed | ij jáabe duast
Ich möchte ein Wasser, bitte | Quiero un agua, por favor | ij móejte ain vása bíte | Sin más, te traerán agua con gas: pide «ohne Kohlensäure».
Möchtest du etwas essen? | ¿Quieres comer algo? | móejtest du étvas ésen | «Etwas» es algo.
Gern! | ¡Con mucho gusto! | guean | Para aceptar.
Nein danke, ich bin satt | No, gracias, estoy lleno | nain dánke ij bin sat | «Satt» solo se dice de la comida.
Das schmeckt gut | Está rico | das shmekt guut | «Schmecken» es saber, tener sabor.
> Estás en casa de una amiga.
< Hast du Hunger? | ¿Tienes hambre?
- Ja, ich habe Hunger | Sí, tengo hambre
< Hier, Brot und Käse. | Toma, pan y queso.
- Das schmeckt gut | Está rico
< Noch ein Brot? | ¿Otro trozo de pan?
- Nein danke, ich bin satt | No, gracias, estoy lleno
# Colores y tamaños | Describir cosas sencillas
Das Auto ist rot | El coche es rojo | das áuto ist root | Detrás del verbo, el adjetivo no cambia nunca.
Ich möchte die blaue Tasche | Quiero el bolso azul | ij móejte di bláue táshe | Delante del nombre, gana una -e.
Zu groß | Demasiado grande | tsu groos | «Zu» + adjetivo: demasiado.
Haben Sie das kleiner? | ¿Lo tiene más pequeño? | jáaben si das kláina | Más pequeño: kleiner. Más grande: größer.
Welche Farbe magst du? | ¿Qué color te gusta? | vélshe fárbe maakst du
Schwarz oder weiß? | ¿Negro o blanco? | shvarts óoda vais | La z suena «ts».
Das ist schön | Es bonito | das ist shöön | «sch» es «sh».
> En una tienda de bolsos.
< Diese Tasche ist neu. | Este bolso es nuevo.
- Das ist schön, aber zu groß | Es bonito, pero demasiado grande
< Und die hier? Schwarz oder weiß? | ¿Y este? ¿Negro o blanco?
- Schwarz, bitte | Negro, por favor
== u12 | A0 | Tu mundo
# La familia | Presentar a los tuyos
Das ist meine Mutter | Esta es mi madre | das ist máine múta | «Meine» con femeninos y plurales.
Mein Vater heißt Luis | Mi padre se llama Luis | main fáata jáist luís | «Mein» con masculinos y neutros.
Ich habe einen Bruder | Tengo un hermano | ij jáabe áinen brúda | «Einen»: el masculino cambia al ser complemento.
Hast du Kinder? | ¿Tienes hijos? | jast du kínda
Meine Tochter ist drei | Mi hija tiene tres años | máine tójta ist drai | La edad va con «ser».
Wir sind verheiratet | Estamos casados | via sint fea-jáiratet | La v suena como una f.
Meine Eltern wohnen in Spanien | Mis padres viven en España | máine éltean vóonen in shpánien | «Eltern» son los padres, los dos.
> Enseñas una foto en el móvil.
< Wer ist das? | ¿Quién es?
- Das ist meine Mutter | Esta es mi madre
< Und das Kind? | ¿Y la niña?
- Meine Tochter. Sie ist drei | Mi hija. Tiene tres años
< Wie süß! | ¡Qué mona!
# El tiempo | Hablar del tiempo que hace
Wie ist das Wetter? | ¿Qué tiempo hace? | vi ist das véta
Es regnet schon wieder | Está lloviendo otra vez | es réeguenet shoon víida | El sujeto «es» es obligatorio.
Heute ist es kalt | Hoy hace frío | jóite ist es kalt | «Hace» se dice con «ser».
Die Sonne scheint | Brilla el sol | di sóne shaint | El sol es femenino; la luna, «der Mond», masculina.
Morgen wird es warm | Mañana hará calor | mórguen virt es varm | «Warm» es cálido; «heiß», caluroso.
Mir ist kalt | Tengo frío | mia ist kalt | «A mí me es frío». «Ich bin kalt» diría que eres una persona fría.
Nimm eine Jacke mit | Llévate una chaqueta | nim áine yáke mit | «Mitnehmen» se separa: «mit» va al final.
> Vais a salir a pasear.
< Wie ist das Wetter? | ¿Qué tiempo hace?
- Die Sonne scheint, aber es ist kalt | Hace sol, pero hace frío
< Dann nimm eine Jacke mit! | ¡Entonces llévate una chaqueta!
- Ja, mir ist kalt | Sí, tengo frío
# Cómo te sientes | Decir cómo estás
Ich bin müde | Estoy cansado | ij bin müüde | Igual para hombre y mujer.
Mir geht es nicht gut | No me encuentro bien | mia gueet es nijt guut | «A mí no me va bien».
Ich bin krank | Estoy enfermo | ij bin krank
Ich freue mich | Me alegro | ij fróie mij | «eu» se lee «oi».
Hast du Angst? | ¿Tienes miedo? | jast du angst
Was ist los? | ¿Qué pasa? | vas ist loos | Para interesarte por alguien.
Gute Besserung! | ¡Que te mejores! | gúute bésserung | Se dice siempre a quien está enfermo.
> Una compañera te ve mala cara.
< Was ist los? | ¿Qué pasa?
- Mir geht es nicht gut | No me encuentro bien
< Bist du krank? | ¿Estás enfermo?
- Ja, und ich bin müde | Sí, y estoy cansado
< Geh nach Hause. Gute Besserung! | Vete a casa. ¡Que te mejores!
== u13 | A1 | Mi gente y yo
# Describir personas | Decir cómo es alguien
Wie sieht er aus? | ¿Qué aspecto tiene? | vi siit ea aus | «Aussehen» se separa: «aus» al final.
Sie hat lange Haare | Tiene el pelo largo | si jat lánge jáare | «Haare», en plural.
Er ist groß und schlank | Es alto y delgado | ea ist groos unt shlank | De personas, «groß» es alto.
Sie trägt eine Brille | Lleva gafas | si tréekt áine bríle | «Brille», en singular.
Mein Chef ist sehr nett | Mi jefe es muy majo | main shef ist séea net | Falso amigo: «Chef» es jefe; el chef es «Koch».
Sie ist jünger als ich | Es más joven que yo | si ist yünga als ij | Comparar: -er + als.
Er lacht viel | Se ríe mucho | ea lajt fiil | Aquí la ch es nuestra jota.
> Buscas a un amigo en una fiesta.
< Wie sieht er aus? | ¿Qué aspecto tiene?
- Er ist groß und schlank | Es alto y delgado
< Trägt er eine Brille? | ¿Lleva gafas?
- Ja, und er lacht viel | Sí, y se ríe mucho
< Ach, da drüben! | ¡Ah, allí!
# Tiempo libre | Hablar de aficiones
Ich spiele gern Fußball | Me gusta jugar al fútbol | ij shpíile guean fúusbal | Verbo + «gern»: me gusta hacerlo.
Kannst du schwimmen? | ¿Sabes nadar? | kanst du shvímen | «Können» es también saber hacer.
Ich höre lieber Musik | Prefiero escuchar música | ij jööre líiba musík | «Lieber» es la comparación de «gern».
Am liebsten bin ich draußen | Lo que más me gusta es estar al aire libre | am líibsten bin ij dráusen
Zweimal pro Woche | Dos veces por semana | tsváimal pro vóje
Spielst du ein Instrument? | ¿Tocas algún instrumento? | shpiilst du ain instrumént | «Spielen» sirve para jugar y tocar.
Hast du Lust? | ¿Te apetece? | jast du lust | «Lust haben»: tener ganas.
> Conoces a un compañero de deporte.
< Was machst du gern? | ¿Qué te gusta hacer?
- Ich spiele gern Fußball | Me gusta jugar al fútbol
< Wie oft? | ¿Con qué frecuencia?
- Zweimal pro Woche | Dos veces por semana
< Wir spielen heute. Hast du Lust? | Jugamos hoy. ¿Te apetece?
- Ja, gern! | ¡Sí, con mucho gusto!
# Invitar a casa | Recibir a alguien y ser buen invitado
Komm rein! | ¡Pasa! | kom rain | De usted: «Kommen Sie herein».
Soll ich die Schuhe ausziehen? | ¿Me quito los zapatos? | sol ij di shúue áustsiien | Es muy habitual: pregunta siempre.
Das ist für dich | Esto es para ti | das ist füa dij
Setz dich doch | Anda, siéntate | sets dij doj | «Doch» suaviza la orden.
Kann ich dir helfen? | ¿Puedo ayudarte? | kan ij dia jélfen | «Dir»: ayudar a ti, dativo.
Es war sehr lecker | Estaba muy rico | es vaa séea léka
Ich muss leider los | Me tengo que ir, lo siento | ij mus láida loos | Falta el verbo «ir» y se entiende.
> Llegas a cenar a casa de unos amigos.
< Hallo, komm rein! | ¡Hola, pasa!
- Soll ich die Schuhe ausziehen? | ¿Me quito los zapatos?
< Ja, bitte. | Sí, por favor.
- Das ist für dich | Esto es para ti
< Oh, Blumen! Danke! | ¡Oh, flores! ¡Gracias!
== u14 | A1 | Fuera de casa
# En el restaurante | Reservar, pedir y pagar
Einen Tisch für zwei, bitte | Una mesa para dos, por favor | áinen tish füa tsvai bíte
Haben Sie schon gewählt? | ¿Ya han elegido? | jáaben si shoon guevéelt | Lo pregunta el camarero.
Ich nehme die Suppe | Tomaré la sopa | ij néeme di súpe | El presente sirve para decidir.
Ist das vegetarisch? | ¿Es vegetariano? | ist das veguetáarish
Ohne Zwiebeln, bitte | Sin cebolla, por favor | óone tsvíibeln bíte
Wir möchten zahlen | Queremos pagar | via móejten tsáalen | Te preguntarán «Zusammen oder getrennt?»: ¿junto o separado?
Stimmt so | Quédese con el cambio | shtimt soo | Así se deja la propina: al pagar, no en la mesa.
> Cenáis en un restaurante pequeño.
< Haben Sie schon gewählt? | ¿Ya han elegido?
- Ich nehme die Suppe | Tomaré la sopa
< Und zu trinken? | ¿Y para beber?
- Ein Wasser, bitte | Un agua, por favor
< Zusammen oder getrennt? | ¿Junto o separado?
- Zusammen. Stimmt so | Junto. Quédese con el cambio
# En el hotel | Alojarte y resolver lo básico
Ich habe ein Zimmer reserviert | He reservado una habitación | ij jáabe ain tsíma reservíiat | El participio, al final.
Für drei Nächte | Para tres noches | füa drai néjte
Ist das Frühstück inklusive? | ¿El desayuno está incluido? | ist das früüshtük inklusíive
Wie ist das WLAN-Passwort? | ¿Cuál es la contraseña del wifi? | vi ist das véelan pásvort | Wifi se dice «WLAN».
Die Dusche funktioniert nicht | La ducha no funciona | di dúshe funktsioníiat nijt
Bis wann muss ich auschecken? | ¿Hasta qué hora puedo dejar la habitación? | bis van mus ij áuscheken
Kann ich das Gepäck hier lassen? | ¿Puedo dejar el equipaje aquí? | kan ij das guepék jíia lásen
> Llegas a la recepción.
< Guten Abend! | ¡Buenas noches!
- Ich habe ein Zimmer reserviert | He reservado una habitación
< Auf welchen Namen? | ¿A nombre de quién?
- García, für drei Nächte | García, para tres noches
< Zimmer zwölf, hier ist der Schlüssel. | Habitación doce, aquí tiene la llave.
- Danke. Ist das Frühstück inklusive? | Gracias. ¿El desayuno está incluido?
# En tren y en bus | Viajar sin perderte
Fährt dieser Bus zum Zentrum? | ¿Este autobús va al centro? | féeat díisa bus tsum tséntrum | «Zum» es zu + dem.
Wo muss ich umsteigen? | ¿Dónde tengo que hacer transbordo? | vo mus ij úmshtaiguen
Ist hier noch frei? | ¿Está libre este sitio? | ist jíia noj frai | Se pregunta antes de sentarse.
Der Zug fällt aus | El tren está cancelado | dea tsuuk felt aus | «Ausfallen»: suspenderse.
Von welchem Gleis? | ¿De qué vía? | fon vélshem glais
Ich habe den Anschluss verpasst | He perdido el enlace | ij jáabe den ánshlus feapást | «Verpassen»: perder un tren o una ocasión.
Nächste Haltestelle: Rathaus | Próxima parada: ayuntamiento | néekste jálteshtele ráatjaus
> En un andén, con anuncios por megafonía.
- Entschuldigung, fährt dieser Zug nach Ulm? | Perdone, ¿este tren va a Ulm?
< Nein, der Zug nach Ulm fällt aus. | No, el tren a Ulm está cancelado.
- Oh nein! Wo muss ich umsteigen? | ¡Oh, no! ¿Dónde tengo que hacer transbordo?
< In Stuttgart. | En Stuttgart.
- Und von welchem Gleis? | ¿Y de qué vía?
< Von Gleis neun. | De la vía nueve.
== u15 | A2 | Vida social
# Un cumpleaños | Felicitar y charlar en una fiesta
Alles Gute zum Geburtstag! | ¡Feliz cumpleaños! | áles gúute tsum guebúatstaak | Nunca antes del día: trae mala suerte.
Wie alt bist du geworden? | ¿Cuántos has cumplido? | vi alt bist du guevórden
Ich habe dir etwas mitgebracht | Te he traído algo | ij jáabe dia étvas mítguebrajt | El ge va en medio: mitgebracht.
Das wäre doch nicht nötig gewesen! | ¡No hacía falta! | das véere doj nijt nöötij guevéesen | Al recibir un regalo.
Woher kennt ihr euch? | ¿De qué os conocéis? | vojéa kent íia oij | La pregunta estrella de cualquier fiesta.
Lass uns anstoßen! | ¡Brindemos! | las uns ánshtoosen | Mira a los ojos al chocar el vaso.
Bedien dich! | ¡Sírvete! | bedíin dij
> Llegas a la fiesta de una compañera.
- Alles Gute zum Geburtstag! | ¡Feliz cumpleaños!
< Danke! Schön, dass du da bist. | ¡Gracias! Qué bien que hayas venido.
- Ich habe dir etwas mitgebracht | Te he traído algo
< Das wäre doch nicht nötig gewesen! | ¡No hacía falta!
- Doch! Woher kennt ihr euch? | ¡Claro que sí! ¿De qué os conocéis?
< Aus der Schule. Bedien dich! | Del colegio. ¡Sírvete!
# Comparar | Decir qué es mejor, igual o peor
Berlin ist größer als Bonn | Berlín es más grande que Bonn | berlín ist gröösa als bon | Nunca «mehr groß».
Das ist genauso teuer wie hier | Es igual de caro que aquí | das ist guenáusoo tóia vi jíia | Igual que: genauso… wie.
Der Kaffee war besser | El café era mejor | dea káfee vaa bésa | gut, besser, am besten.
Am billigsten ist der Bus | Lo más barato es el autobús | am bíligsten ist dea bus
Ich trinke mehr Tee als Kaffee | Bebo más té que café | ij trínke méea tee als káfee
Das ist nicht so schlimm wie gestern | No está tan mal como ayer | das ist nijt soo shlim vi guéstean
Im Sommer ist es viel schöner | En verano es mucho más bonito | im sóma ist es fiil shööna | «Mucho más»: viel + -er.
> Eliges dónde pasar el fin de semana.
< Fahren wir nach Bonn oder nach Berlin? | ¿Vamos a Bonn o a Berlín?
- Berlin ist größer als Bonn | Berlín es más grande que Bonn
< Aber auch teurer. | Pero también más caro.
- Am billigsten ist der Bus | Lo más barato es el autobús
< Stimmt. Und schneller? | Cierto. ¿Y más rápido?
- Der Zug, aber er ist teurer | El tren, pero es más caro
# Los vecinos | Presentarte y pedir favores
Ich bin gerade eingezogen | Acabo de mudarme | ij bin gueráade áinguetsooguen | «Gerade» + pasado: acabar de.
Ich wohne im dritten Stock | Vivo en el tercero | ij vóone im dríten shtok
Könnten Sie das Paket annehmen? | ¿Podría recoger el paquete? | kóenten si das pakéet ánneemen | Es normal que un vecino recoja paquetes.
Können Sie mir einen Eimer leihen? | ¿Me puede prestar un cubo? | kóenen si mia áinen áima láien
Wann wird der Müll abgeholt? | ¿Cuándo recogen la basura? | van virt dea mül ápguejolt
Kommen Sie doch mal vorbei | Pásese un día | kómen si doj mal fóabai | «Doch mal» le quita formalidad.
Am Sonntag ist Ruhetag | El domingo hay que guardar silencio | am sóntaak ist rúuetaak | Ni taladro ni aspiradora.
> Te cruzas con una vecina en la escalera.
- Guten Tag, ich bin gerade eingezogen | Buenas tardes, acabo de mudarme
< Ah, willkommen! In welchem Stock? | ¡Ah, bienvenido! ¿En qué piso?
- Ich wohne im dritten Stock | Vivo en el tercero
< Ich im ersten. Kommen Sie doch mal vorbei! | Yo en el primero. ¡Pásese un día!
- Gern! Wann wird der Müll abgeholt? | ¡Con gusto! ¿Cuándo recogen la basura?
< Am Dienstag. | El martes.
== u16 | A2 | Resolver problemas
# Banco y correo | Abrir una cuenta y enviar un paquete
Ich möchte ein Konto eröffnen | Quiero abrir una cuenta | ij móejte ain kóonto eaöfnen
Wo kann ich Geld abheben? | ¿Dónde puedo sacar dinero? | vo kan ij guelt ápjeeben | Mucha gente paga aún en efectivo: lleva algo.
Meine Karte ist weg | He perdido la tarjeta | máine kárte ist vek | «Weg sein»: no estar, haber desaparecido.
Können Sie sie sperren? | ¿Puede bloquearla? | kóenen si si shpéren
Ich möchte ein Paket nach Spanien schicken | Quiero enviar un paquete a España | ij móejte ain pakéet naj shpánien shíken
Wie lange dauert das? | ¿Cuánto tarda? | vi lánge dáuat das
Unterschreiben Sie hier, bitte | Firme aquí, por favor | untashráiben si jíia bíte
> En la oficina de correos.
- Ich möchte ein Paket nach Spanien schicken | Quiero enviar un paquete a España
< Normal oder Express? | ¿Normal o urgente?
- Normal. Wie lange dauert das? | Normal. ¿Cuánto tarda?
< Vier bis fünf Tage. | De cuatro a cinco días.
- Gut. Kann ich mit Karte zahlen? | Bien. ¿Puedo pagar con tarjeta?
# En la farmacia | Explicar síntomas y entender la dosis
Haben Sie etwas gegen Husten? | ¿Tiene algo para la tos? | jáaben si étvas guéeguen júusten | «Gegen» es contra: algo contra la tos.
Ich bin erkältet | Estoy resfriado | ij bin eakéltet
Brauche ich dafür ein Rezept? | ¿Necesito receta para eso? | bráuje ij dafüa ain retsépt | «Rezept» es receta médica y de cocina.
Dreimal täglich nach dem Essen | Tres veces al día después de comer | dráimal téeklij naj dem ésen
Das brennt ein bisschen | Escuece un poco | das brent ain bísjen
Bin ich dagegen allergisch? | ¿Soy alérgico a esto? | bin ij daguéeguen aléaguish
Wenn es nicht besser wird, gehen Sie zum Arzt | Si no mejora, vaya al médico | ven es nijt bésa virt guéen si tsum aatst
> En la farmacia, con mala voz.
- Guten Tag, haben Sie etwas gegen Husten? | Buenas, ¿tiene algo para la tos?
< Seit wann haben Sie Husten? | ¿Desde cuándo tiene tos?
- Seit Montag. Ich bin erkältet | Desde el lunes. Estoy resfriado
< Nehmen Sie diesen Saft, dreimal täglich. | Tome este jarabe, tres veces al día.
- Brauche ich dafür ein Rezept? | ¿Necesito receta para eso?
< Nein, brauchen Sie nicht. | No, no la necesita.
# Averías | Avisar de que algo no va
Die Heizung ist kaputt | La calefacción está rota | di jáitsung ist kapút | «Kaputt» sirve para todo lo que no funciona.
Das Wasser läuft nicht ab | El agua no se va | das vása loift nijt ap
Seit gestern haben wir keinen Strom | Desde ayer no tenemos luz | sait guéstean jáaben via káinen shtroom
Können Sie jemanden schicken? | ¿Puede enviar a alguien? | kóenen si yéemanden shíken
Wann passt es Ihnen? | ¿Cuándo le viene bien? | van past es íinen
Es tropft von der Decke | Gotea del techo | es tropft fon dea déke | «Decke» es techo y también manta.
Wer bezahlt die Reparatur? | ¿Quién paga la reparación? | vea betsáalt di reparatúua
> Llamas a tu casera.
- Guten Morgen, die Heizung ist kaputt | Buenos días, la calefacción está rota
< Seit wann? | ¿Desde cuándo?
- Seit gestern. Können Sie jemanden schicken? | Desde ayer. ¿Puede enviar a alguien?
< Ja, morgen um neun. Passt es Ihnen? | Sí, mañana a las nueve. ¿Le viene bien?
- Ja. Und wer bezahlt die Reparatur? | Sí. ¿Y quién paga la reparación?
< Natürlich ich. | Yo, por supuesto.
== u17 | B1 | Relaciones y emociones
# Emociones | Hablar de lo que sientes
Ich mache mir Sorgen um meinen Vater | Estoy preocupado por mi padre | ij máje mia sórguen um máinen fáata | «Sorgen machen» es preocuparse.
Das hat mich echt gefreut | Me ha alegrado mucho | das jat mij ejt guefróit | «Echt»: de verdad.
Ich bin enttäuscht von ihm | Estoy decepcionado con él | ij bin entóisht fon íim
Sie ist stolz auf dich | Está orgullosa de ti | si ist shtolts auf dij | «Stolz auf» + acusativo.
Ich ärgere mich über den Lärm | Me enfada el ruido | ij éaguere mij üba den léeam
Mir fehlt meine Familie | Echo de menos a mi familia | mia feelt máine famíilie | «Me falta mi familia».
Ich halte das nicht mehr aus | No lo aguanto más | ij jálte das nijt méea aus | «Aushalten»: aguantar.
> Una amiga nota que estás raro.
< Du bist so still. Was hast du? | Estás muy callado. ¿Qué te pasa?
- Ich mache mir Sorgen um meinen Vater | Estoy preocupado por mi padre
< Ist er krank? | ¿Está enfermo?
- Ja. Und mir fehlt meine Familie | Sí. Y echo de menos a mi familia
< Ruf ihn doch heute an. | Llámalo hoy, anda.
- Du hast recht | Tienes razón
# Pedir perdón | Disculparte y arreglar las cosas
Es tut mir wirklich leid | Lo siento de verdad | es tuut mia vírklij lait
Das war mein Fehler | Fue culpa mía | das vaa main féela
Ich wollte dich nicht verletzen | No quería hacerte daño | ij vólte dij nijt fealétsen
Kannst du mir verzeihen? | ¿Me perdonas? | kanst du mia featsáien
Schwamm drüber! | ¡Borrón y cuenta nueva! | shvam drüba | «La esponja por encima».
Das kommt nicht wieder vor | No volverá a pasar | das komt nijt víida foa | «Vorkommen»: ocurrir.
Ich nehme es dir nicht übel | No te guardo rencor | ij néeme es dia nijt üübel
> Olvidaste la cena con un amigo.
- Es tut mir wirklich leid | Lo siento de verdad
< Ich habe zwei Stunden gewartet. | Esperé dos horas.
- Das war mein Fehler | Fue culpa mía
< Ein Anruf hätte gereicht. | Habría bastado una llamada.
- Das kommt nicht wieder vor | No volverá a pasar
< Na gut. Schwamm drüber! | Bueno, vale. ¡Borrón y cuenta nueva!
# Contar lo que otros dicen | Transmitir mensajes y rumores
Er hat gesagt, dass er später kommt | Ha dicho que viene más tarde | ea jat guesáakt das ea shpéeta komt | Tras «dass», el verbo al final.
Sie fragt, ob du Zeit hast | Pregunta si tienes tiempo | si fraakt op du tsait jast | El «si» de las preguntas es «ob», no «wenn».
Ich soll dich von Eva grüßen | Recuerdos de Eva | ij sol dij fon éefa grüüsen | «Me encarga que te salude».
Angeblich ziehen sie um | Se supone que se mudan | ángueeplij tsíien si um | «Angeblich»: supuestamente.
Er wollte wissen, wo du arbeitest | Quería saber dónde trabajas | ea vólte vísen vo du árbaitest
Davon habe ich nichts gehört | No he oído nada de eso | dafón jáabe ij nijts guejööat
Sag ihr, sie soll mich anrufen | Dile que me llame | saak íia si sol mij ánruufen | «Que» + subjuntivo se dice con «sollen».
> Tu compañera vuelve de una reunión.
- Was hat der Chef gesagt? | ¿Qué ha dicho el jefe?
< Er hat gesagt, dass wir umziehen. | Ha dicho que nos mudamos.
- Davon habe ich nichts gehört | No he oído nada de eso
< Er fragt auch, ob du morgen Zeit hast. | También pregunta si tienes tiempo mañana.
- Sag ihm, er soll mich anrufen | Dile que me llame
== u18 | B1 | Vivir allí de verdad
# Cartas y papeles | Entender y responder a la administración
Ich habe einen Brief vom Finanzamt bekommen | He recibido una carta de Hacienda | ij jáabe áinen briif fom finántsamt bekómen
Was bedeutet dieses Wort? | ¿Qué significa esta palabra? | vas bedóitet díises vort
Bis wann muss ich antworten? | ¿Hasta cuándo tengo para responder? | bis van mus ij ántvorten | Fíjate en la «Frist»: el plazo.
Ich muss den Antrag noch abgeben | Todavía tengo que entregar la solicitud | ij mus den ántraak noj ápgueeben
Mir fehlt noch eine Bescheinigung | Me falta un certificado | mia feelt noj áine besháinigung
Ich habe Widerspruch eingelegt | He presentado un recurso | ij jáabe víidashpruj áingueleekt
Könnten Sie mir das schriftlich geben? | ¿Me lo podría dar por escrito? | kóenten si mia das shríftlij guéeben | Útil en cualquier trámite.
> En una oficina, con una carta en la mano.
- Ich habe einen Brief vom Finanzamt bekommen | He recibido una carta de Hacienda
< Zeigen Sie mal. Sie müssen den Antrag abgeben. | A ver. Tiene que entregar la solicitud.
- Bis wann? | ¿Hasta cuándo?
< Bis Ende des Monats. | Hasta fin de mes.
- Könnten Sie mir das schriftlich geben? | ¿Me lo podría dar por escrito?
# Hijos y colegio | Hablar con la guardería y el colegio
Ich möchte mein Kind anmelden | Quiero matricular a mi hijo | ij móejte main kint ánmelden
Gibt es noch freie Plätze? | ¿Quedan plazas? | guipt es noj fráie pléetse
Meine Tochter kann heute nicht kommen | Mi hija no puede ir hoy | máine tójta kan jóite nijt kómen
Wie kommt er im Unterricht mit? | ¿Cómo le va en clase? | vi komt ea im úntarijt mit | «Mitkommen» es también seguir el ritmo.
Wann ist der Elternabend? | ¿Cuándo es la reunión de padres? | van ist dea élteanaabent | Las reuniones suelen ser por la tarde-noche.
Sie wird von ihrer Oma abgeholt | La recoge su abuela | si virt fon íira óoma ápguejolt | Voz pasiva con «werden».
Er versteht sich gut mit den anderen | Se lleva bien con los demás | ea feashtéet sij guut mit den ánderen
> Hablas con la maestra de tu hijo.
< Guten Tag, Frau García. | Buenas tardes, señora García.
- Guten Tag. Wie kommt er im Unterricht mit? | Buenas tardes. ¿Cómo le va en clase?
< Gut, er spricht schon viel. | Bien, ya habla mucho.
- Und mit den anderen? | ¿Y con los demás?
< Er versteht sich gut mit allen. | Se lleva bien con todos.
- Das freut mich. Wann ist der Elternabend? | Me alegro. ¿Cuándo es la reunión de padres?
# Que no te cambien al inglés | Mantener la conversación en alemán
Ich würde lieber Deutsch sprechen | Preferiría hablar alemán | ij vürde líiba doich shpréjen
Ich lerne noch, haben Sie bitte Geduld | Estoy aprendiendo, tenga paciencia, por favor | ij léane noj jáaben si bíte guedúlt
Wie sagt man das auf Deutsch? | ¿Cómo se dice eso en alemán? | vi saakt man das auf doich | «Man» es nuestro «se».
Mir fällt das Wort nicht ein | No me sale la palabra | mia felt das vort nijt ain | «Einfallen»: venir a la cabeza.
Verbessern Sie mich ruhig | Corríjame sin problema | feabésan si mij rúuij | «Ruhig» aquí es «con toda tranquilidad».
Ich meine das Ding für die Suppe | Me refiero a la cosa para la sopa | ij máine das ding füa di súpe | Cuando falta una palabra, descríbela.
Habe ich das richtig verstanden? | ¿Lo he entendido bien? | jáabe ij das ríjtij feashtánden
> En una tienda te contestan en inglés.
< Can I help you? | ¿Puedo ayudarle?
- Ich würde lieber Deutsch sprechen | Preferiría hablar alemán
< Ach so, gern! Was suchen Sie? | ¡Ah, claro! ¿Qué busca?
- Mir fällt das Wort nicht ein. Das Ding für die Suppe | No me sale la palabra. La cosa para la sopa
< Eine Kelle? | ¿Un cucharón?
- Genau! Eine Kelle | ¡Exacto! Un cucharón
== u19 | B2 | Expresiones y registro
# Expresiones hechas | Usar frases hechas con naturalidad
Das kommt mir spanisch vor | Esto me huele raro | das komt mia shpáanish foa | «Me parece español»: justo al revés que nuestro «me suena a chino».
Ich stehe auf dem Schlauch | Me he quedado en blanco | ij shtée auf dem shlauj | «Estoy pisando la manguera».
Da bin ich überfragt | Ahí me pillas | da bin ij übafráakt | Forma elegante de decir que no sabes.
Jetzt mal Butter bei die Fische! | ¡Vamos al grano! | yetst mal búta bai di físhe | Gramática del norte: es así a propósito.
Das ist nicht der Rede wert | No tiene importancia | das ist nijt dea réede véeat | También para quitar mérito a un favor.
Er hat nicht alle Tassen im Schrank | Le falta un tornillo | ea jat nijt ále tásen im shrank | «No tiene todas las tazas en el armario».
Ich habe den Faden verloren | He perdido el hilo | ij jáabe den fáaden fealóoren
> Un colega te propone un negocio extraño.
< Du zahlst heute und bekommst morgen das Doppelte. | Pagas hoy y mañana recibes el doble.
- Das kommt mir spanisch vor | Esto me huele raro
< Ach, das ist ganz sicher! | ¡Bah, es segurísimo!
- Jetzt mal Butter bei die Fische: Wer steckt dahinter? | Vamos al grano: ¿quién está detrás?
< Da bin ich überfragt. | Ahí me pillas.
- Dann ohne mich | Entonces, sin mí
# Hablar formal | Escribir y hablar con distancia
Sehr geehrte Damen und Herren | Estimados señores | séea gueéeate dáamen unt jéren | Así empieza una carta formal.
Ich wende mich an Sie, weil ich eine Frage habe | Me dirijo a usted porque tengo una pregunta | ij vénde mij an si vail ij áine fráague jáabe
Wären Sie so freundlich, mir zu antworten? | ¿Sería tan amable de responderme? | véeren si soo fróintlij mia tsu ántvorten
Hiermit kündige ich den Vertrag | Por la presente rescindo el contrato | jíiamit kündigue ij den featráak
Für Rückfragen stehe ich gern zur Verfügung | Quedo a su disposición para cualquier duda | füa rükfraaguen shtée ij guean tsua feafüügung
Ich bedanke mich im Voraus | Le doy las gracias de antemano | ij bedánke mij im foráus
Mit freundlichen Grüßen | Atentamente | mit fróintlijen grüüsen | Cierra todo correo formal.
> Llamas a una empresa por un contrato.
- Guten Tag, ich wende mich an Sie wegen meines Vertrags | Buenos días, me dirijo a usted por mi contrato
< Worum geht es genau? | ¿De qué se trata exactamente?
- Ich möchte ihn kündigen | Quiero rescindirlo
< Schicken Sie uns das bitte schriftlich. | Envíenoslo por escrito, por favor.
- Wären Sie so freundlich, mir die Adresse zu geben? | ¿Sería tan amable de darme la dirección?
< Selbstverständlich. | Por supuesto.
# Reaccionar | Contestar como un nativo
Das darf doch nicht wahr sein! | ¡No puede ser verdad! | das darf doj nijt vaa sain
Na, siehst du! | ¡Ves como sí! | na siist du | Cuando el tiempo te da la razón.
Mach keinen Quatsch! | ¡No digas tonterías! | maj káinen kvach | «qu» suena «kv».
Von mir aus | Por mí, vale | fon mia aus | Aceptas sin entusiasmo.
Das kann ich mir gut vorstellen | Me lo imagino perfectamente | das kan ij mia guut fóashtelen
Kein Wunder! | ¡No me extraña! | kain vúnda
Da hast du auch wieder recht | Pues también tienes razón | da jast du auj víida rejt
> Un amigo te cuenta su día.
< Mein Zug hatte drei Stunden Verspätung. | Mi tren llegó con tres horas de retraso.
- Das darf doch nicht wahr sein! | ¡No puede ser verdad!
< Jetzt habe ich schlechte Laune. | Ahora estoy de mal humor.
- Kein Wunder! Gehen wir etwas trinken? | ¡No me extraña! ¿Vamos a tomar algo?
< Von mir aus. | Por mí, vale.
- Na, siehst du! | ¡Ves como sí!
== u20 | B2 | Temas de fondo
# Choque cultural | Comparar costumbres sin tópicos
Am Anfang kam mir alles fremd vor | Al principio todo me parecía extraño | am ánfang kaam mia áles fremt foa
Bei uns isst man viel später zu Abend | En mi país se cena mucho más tarde | bai uns ist man fiil shpéeta tsu áabent | «Bei uns»: en mi casa o en mi país.
Man gewöhnt sich an alles | Uno se acostumbra a todo | man guevöönt sij an áles
Das würde ich nicht verallgemeinern | Yo no generalizaría | das vürde ij nijt fealguemáinan
Ich fühle mich in beiden Ländern zu Hause | Me siento en casa en los dos países | ij füüle mij in báiden léndean tsu jáuse
Was mich überrascht hat, ist die Direktheit | Lo que me sorprendió es lo directos que son | vas mij übarásht jat ist di diréktjait
Es kommt darauf an, wie man es sagt | Depende de cómo se diga | es komt daráuf an vi man es saakt
> Te preguntan por tus primeros meses.
< Wie war es am Anfang in Deutschland? | ¿Cómo fue al principio en Alemania?
- Am Anfang kam mir alles fremd vor | Al principio todo me parecía extraño
< Sind die Deutschen kalt? | ¿Los alemanes son fríos?
- Das würde ich nicht verallgemeinern | Yo no generalizaría
< Und das Essen? | ¿Y la comida?
- Man gewöhnt sich an alles | Uno se acostumbra a todo
# Medio ambiente | Debatir sobre clima y consumo
Wir sollten weniger wegwerfen | Deberíamos tirar menos cosas | via sólten véeniga vékveafen | «Weniger» es menos y no cambia.
Der Klimawandel betrifft uns alle | El cambio climático nos afecta a todos | dea klíimavandel betríft uns ále
Es wäre sinnvoller, die Bahn zu fördern | Sería más sensato fomentar el tren | es véere sínfola di baan tsu föadean
Das allein reicht nicht aus | Eso solo no basta | das aláin raijt nijt aus
Je weniger wir verbrauchen, desto besser | Cuanto menos consumamos, mejor | yee véeniga via feabráujen désto bésa
Verbote bringen meiner Meinung nach wenig | Las prohibiciones, en mi opinión, sirven de poco | feabóote bríngen máina máinung naj véenij | «Meiner Meinung nach»: la preposición va detrás.
Jeder kann etwas dazu beitragen | Cada uno puede aportar algo | yéeda kan étvas datsúu báitraaguen
> Discutís sobre los vuelos baratos.
< Man sollte Kurzflüge verbieten. | Habría que prohibir los vuelos cortos.
- Verbote bringen meiner Meinung nach wenig | Las prohibiciones, en mi opinión, sirven de poco
< Was schlägst du vor? | ¿Qué propones?
- Es wäre sinnvoller, die Bahn zu fördern | Sería más sensato fomentar el tren
< Reicht das? | ¿Basta con eso?
- Das allein reicht nicht aus | Eso solo no basta
# Decisiones difíciles | Sopesar opciones y arrepentirte
Ich bin hin- und hergerissen | Estoy hecho un lío | ij bin jin unt jéaguerisen | «Desgarrado de acá para allá».
Einerseits reizt mich die Stelle, andererseits ist sie weit weg | Por un lado me atrae el puesto; por otro, está muy lejos | áinasaits raitst mij di shtéle ándarasaits ist si vait vek
Hätte ich das gewusst, wäre ich geblieben | De haberlo sabido, me habría quedado | jéte ij das guevúst véere ij gueblíiben | Sin «wenn», el verbo va primero.
Ich bereue es nicht | No me arrepiento | ij beróie es nijt
Im Nachhinein ist man immer klüger | A toro pasado todo se ve más claro | im nájjinain ist man íma klüüga
Du musst es ja nicht sofort entscheiden | Tampoco tienes que decidirlo ya | du must es ya nijt sofórt entsháiden
Egal, was du machst, ich stehe hinter dir | Hagas lo que hagas, te apoyo | egáal vas du majst ij shtée jínta dia
> Te ofrecen un trabajo en otra ciudad.
< Und, nimmst du die Stelle an? | ¿Y qué, aceptas el puesto?
- Ich bin hin- und hergerissen | Estoy hecho un lío
< Du musst es ja nicht sofort entscheiden. | Tampoco tienes que decidirlo ya.
- Einerseits reizt mich die Stelle, andererseits ist sie weit weg | Por un lado me atrae el puesto; por otro, está muy lejos
< Egal, was du machst, ich stehe hinter dir. | Hagas lo que hagas, te apoyo.
- Danke, das hilft mir | Gracias, eso me ayuda
`);

export const COURSE = weave(MAIN, VOCAB_UNITS);
export const LESSONS = lessonsOf(COURSE);
export const PHRASES = phrasesOf(LESSONS);
