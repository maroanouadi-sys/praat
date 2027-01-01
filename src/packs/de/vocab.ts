import { parseUnits } from '../../data/dsl.ts';

/** Casas de vocabulario por temas, con der, die o das siempre delante. */
export const VOCAB_UNITS = parseUnits(`
== u21 | A0 | Comida y casa
# La fruta y la verdura | Nombrarlas y pedirlas
der Apfel | la manzana | dea ápfel | Plural: die Äpfel.
die Banane | el plátano | di banáane | Casi todo lo que acaba en -e es «die».
die Orange | la naranja | di oráanshe
die Traube | la uva | di tráube | Plural: die Trauben.
die Erdbeere | la fresa | di éatbeere | «Baya de tierra».
die Zitrone | el limón | di tsitróone
die Tomate | el tomate | di tomáate
die Kartoffel | la patata | di kartófel | En Austria: der Erdapfel.
die Zwiebel | la cebolla | di tsvíibel
der Knoblauch | el ajo | dea knóoplauj
die Gurke | el pepino | di gúrke
der Salat | la lechuga, la ensalada | dea saláat
> En un puesto del mercado.
< Was darf es sein? | ¿Qué desea?
- Ein Kilo Äpfel, bitte | Un kilo de manzanas, por favor
< Sonst noch etwas? | ¿Algo más?
- Ja, zwei Zwiebeln | Sí, dos cebollas
# El desayuno | Hablar de lo que desayunas
das Brot | el pan | das broot | El orgullo nacional: hay cientos de tipos.
das Brötchen | el panecillo | das bröötjen | Todo lo que acaba en -chen es «das».
die Butter | la mantequilla | di búta
der Käse | el queso | dea kéese
das Ei | el huevo | das ai | Plural: die Eier.
die Milch | la leche | di milj
der Zucker | el azúcar | dea tsúka
die Marmelade | la mermelada | di marmeláade
der Honig | la miel | dea jóonij | La -ig final suena «ij».
der Saft | el zumo | dea saft
der Tee | el té | dea tee
das Frühstück | el desayuno | das früüshtük | «Trozo temprano».
> Desayunas en casa de unos amigos.
< Was isst du zum Frühstück? | ¿Qué desayunas?
- Brot mit Käse, bitte | Pan con queso, por favor
< Möchtest du Tee oder Saft? | ¿Quieres té o zumo?
- Tee mit Milch, danke | Té con leche, gracias
# La casa | Nombrar las partes de la casa
das Haus | la casa | das jaus | Plural: die Häuser.
die Küche | la cocina | di küüje
das Wohnzimmer | el salón | das vóontsima | «Habitación de vivir».
das Schlafzimmer | el dormitorio | das shláaftsima
das Badezimmer | el cuarto de baño | das báadetsima
die Tür | la puerta | di tüüa
das Fenster | la ventana | das fénsta
der Tisch | la mesa | dea tish
der Stuhl | la silla | dea shtuul
das Bett | la cama | das bet
der Schrank | el armario | dea shrank
der Schlüssel | la llave | dea shlüsel
> Enseñas tu casa nueva.
< Wo ist die Küche? | ¿Dónde está la cocina?
- Hier links, neben der Tür | Aquí a la izquierda, junto a la puerta
< Und das Schlafzimmer? | ¿Y el dormitorio?
- Das Schlafzimmer ist oben | El dormitorio está arriba
== u22 | A1 | La compra y el barrio
# La carne y el pescado | Comprar en la carnicería y la pescadería
das Fleisch | la carne | das flaish
das Hähnchen | el pollo | das jéenjen
das Rindfleisch | la carne de vaca | das ríntflaish
das Schweinefleisch | la carne de cerdo | das shváineflaish
das Hackfleisch | la carne picada | das jákflaish
die Wurst | la salchicha, el embutido | di vurst | Hay más de mil variedades.
der Schinken | el jamón | dea shínken
der Fisch | el pescado | dea fish
der Lachs | el salmón | dea laks
der Thunfisch | el atún | dea túunfish
der Hering | el arenque | dea jéering
die Garnele | la gamba | di garnéele
> En la carnicería.
< Bitte schön? | ¿Dígame?
- Ein halbes Kilo Hackfleisch, bitte | Medio kilo de carne picada, por favor
< Vom Rind oder vom Schwein? | ¿De vaca o de cerdo?
- Vom Rind. Und vier Würste | De vaca. Y cuatro salchichas
# El barrio | Describir dónde vives
die Straße | la calle | di shtráase
der Platz | la plaza | dea plats
der Supermarkt | el supermercado | dea súupermarkt
die Bäckerei | la panadería | di bekerái | Los negocios en -ei son «die».
die Apotheke | la farmacia | di apotéeke | Falso amigo de «bodega».
das Krankenhaus | el hospital | das kránkenjaus | «Casa de enfermos».
die Haltestelle | la parada | di jálteshtele
der Bahnhof | la estación de tren | dea báanjoof
die Brücke | el puente | di brüke
das Rathaus | el ayuntamiento | das ráatjaus | «Casa del consejo», no de las ratas.
die Ampel | el semáforo | di ámpel
der Radweg | el carril bici | dea ráatveek | No camines por él.
> Un turista te pregunta.
< Gibt es hier eine Apotheke? | ¿Hay una farmacia por aquí?
- Ja, neben dem Supermarkt | Sí, al lado del supermercado
< Und wo ist der Bahnhof? | ¿Y dónde está la estación?
- Hinter der Brücke, bei der Ampel | Detrás del puente, junto al semáforo
# La ropa | Hablar de lo que llevas puesto
die Hose | el pantalón | di jóose | En singular.
das Hemd | la camisa | das jemt
das T-Shirt | la camiseta | das tíishöat
der Pullover | el jersey | dea pulóova
die Jacke | la chaqueta | di yáke
der Mantel | el abrigo | dea mántel | Falso amigo: no es un mantel.
das Kleid | el vestido | das klait
der Rock | la falda | dea rok
die Schuhe | los zapatos | di shúue
die Socken | los calcetines | di sóken
der Schal | la bufanda | dea shaal
die Mütze | el gorro | di mütse
> Hace frío y vais a salir.
< Nimm eine Jacke mit! | ¡Llévate una chaqueta!
- Wo ist mein Schal? | ¿Dónde está mi bufanda?
< Neben der Mütze. | Al lado del gorro.
- Gut, ich ziehe die Schuhe an | Bien, me pongo los zapatos
== u23 | A2 | En casa y en forma
# Cocinar | Seguir una receta
die Pfanne | la sartén | di pfáne | Pronuncia la p y la f juntas.
der Topf | la olla | dea topf
das Messer | el cuchillo | das mésa
die Gabel | el tenedor | di gáabel
der Löffel | la cuchara | dea lööfel | Un cubierto de cada género: das, die, der.
der Teller | el plato | dea téla
das Glas | el vaso | das glaas
das Rezept | la receta | das retsépt | De cocina y también del médico.
das Mehl | la harina | das meel
das Öl | el aceite | das ööl
das Salz | la sal | das salts
der Pfeffer | la pimienta | dea pféfa
> Cocinas con un amigo.
< Was brauchen wir zuerst? | ¿Qué necesitamos primero?
- Das Mehl und zwei Eier | La harina y dos huevos
< Kommt Öl in die Pfanne? | ¿Va aceite en la sartén?
- Ja, und danach etwas Salz | Sí, y después un poco de sal
# Aparatos y limpieza | Hablar de las tareas de casa
der Kühlschrank | el frigorífico | dea küülshrank | «Armario frío».
der Backofen | el horno | dea bákoofen
die Waschmaschine | la lavadora | di váshmashiine
die Spülmaschine | el lavavajillas | di shpüülmashiine
der Staubsauger | la aspiradora | dea shtáupsauga | «Chupapolvo».
die Heizung | la calefacción | di jáitsung | Todo lo que acaba en -ung es «die».
die Steckdose | el enchufe | di shtékdoose
der Müll | la basura | dea mül | Se separa: papel, envases, orgánico y resto.
der Eimer | el cubo | dea áima
der Besen | la escoba | dea béesen
das Waschmittel | el detergente | das váshmitel
der Fleck | la mancha | dea flek
> Repartís las tareas.
< Wer bringt den Müll raus? | ¿Quién saca la basura?
- Ich! Und du machst die Küche | ¡Yo! Y tú, la cocina
< Wo ist der Staubsauger? | ¿Dónde está la aspiradora?
- Neben der Waschmaschine | Al lado de la lavadora
# El cuerpo | Decir qué te duele
der Kopf | la cabeza | dea kopf
das Auge | el ojo | das áugue
das Ohr | la oreja, el oído | das óoa
die Nase | la nariz | di náase
der Mund | la boca | dea munt
der Zahn | el diente | dea tsaan | Plural: die Zähne.
der Hals | el cuello, la garganta | dea jals
der Rücken | la espalda | dea rüken
der Arm | el brazo | dea arm
die Hand | la mano | di jant
das Bein | la pierna | das bain
der Fuß | el pie | dea fuus
> En la farmacia.
< Was tut Ihnen weh? | ¿Qué le duele?
- Der Hals und der Kopf | La garganta y la cabeza
< Haben Sie auch Husten? | ¿Tiene también tos?
- Nein, aber die Nase ist zu | No, pero tengo la nariz tapada
== u24 | B1 | Vivir allí
# Alquilar | Entender un contrato de alquiler
der Mieter | el inquilino | dea míita | En femenino: die Mieterin.
der Vermieter | el casero | dea fermíita | El prefijo ver- invierte el papel.
die Miete | el alquiler | di míite
die Nebenkosten | los gastos comunes | di néebenkosten | Siempre en plural.
die Kaution | la fianza | di kautsióon
der Vertrag | el contrato | dea fertráak
die Kündigung | la rescisión, el despido | di kündigung | Vale para el piso y para el trabajo.
die Frist | el plazo | di frist
der Makler | el agente inmobiliario | dea máakla
der Einzug | la entrada a vivir | dea áintsuuk
der Nachbar | el vecino | dea nájbaa
die Hausordnung | las normas de la casa | di jáusordnung
> Firmas el contrato.
< Hier ist der Vertrag. | Aquí tiene el contrato.
- Sind die Nebenkosten inklusive? | ¿Los gastos están incluidos?
< Ja. Die Kaution beträgt zwei Monatsmieten. | Sí. La fianza son dos meses.
- Und wie lang ist die Kündigungsfrist? | ¿Y qué plazo hay para rescindirlo?
# El trabajo | Moverte en una empresa
die Firma | la empresa | di fírma | Falso amigo: la firma es «die Unterschrift».
der Lebenslauf | el currículum | dea léebenslauf | «Curso de la vida».
die Bewerbung | la solicitud de empleo | di bevérbung
das Gehalt | el sueldo | das guejált
der Feierabend | el fin de la jornada | dea fáiaraabent | «Schönen Feierabend!» se desea al salir.
die Überstunde | la hora extra | di üübashtunde
der Urlaub | las vacaciones | dea úalaup | De trabajo. Las escolares son «die Ferien».
die Besprechung | la reunión | di beshpréjung
die Abteilung | el departamento | di aptáilung | De una empresa, no un piso.
die Steuer | el impuesto | di shtóia | Con «das» sería el volante.
die Rente | la jubilación, la pensión | di rénte | Falso amigo: no es la renta.
die Versicherung | el seguro | di fersíjerung
> Tu primer día en la empresa.
< Ihre Abteilung ist im zweiten Stock. | Su departamento está en la segunda planta.
- Wann ist die Besprechung? | ¿Cuándo es la reunión?
< Um neun. Haben Sie schon Urlaub geplant? | A las nueve. ¿Ya ha planeado vacaciones?
- Noch nicht. Erst einmal Feierabend! | Todavía no. ¡Primero, acabar la jornada!
# Naturaleza y tiempo | Hablar del campo y del clima
der Wald | el bosque | dea valt | Pasear por él es casi una religión.
der Berg | la montaña | dea berk
der See | el lago | dea see | ¡Ojo! «Die See» es el mar.
das Meer | el mar | das meea
der Fluss | el río | dea flus
der Baum | el árbol | dea baum
die Blume | la flor | di blúume
der Himmel | el cielo | dea jímel
die Wolke | la nube | di vólke
der Regen | la lluvia | dea réeguen
der Schnee | la nieve | dea shnee
das Gewitter | la tormenta | das guevíta
> Planeáis una excursión.
< Fahren wir an den See? | ¿Vamos al lago?
- Lieber in die Berge | Mejor a la montaña
< Es soll ein Gewitter geben. | Dicen que habrá tormenta.
- Dann gehen wir in den Wald | Entonces vamos al bosque
== u25 | B2 | Vocabulario fino
# Dinero | Hablar de bancos e impuestos
die Steuererklärung | la declaración de la renta | di shtóiaercleerung
das Einkommen | los ingresos | das áinkomen
die Ausgabe | el gasto | di áusgaabe
die Schulden | las deudas | di shúlden | En singular, «die Schuld» es la culpa.
der Kredit | el préstamo | dea kredíit
der Zins | el interés | dea tsins
die Überweisung | la transferencia | di üübaváisung
das Konto | la cuenta bancaria | das kónto
die Aktie | la acción de bolsa | di áktsie
der Haushalt | el presupuesto, el hogar | dea jáusjalt
die Kaufkraft | el poder adquisitivo | di káufkraft
die Mehrwertsteuer | el IVA | di méeavertshtoia
> En el banco.
< Wie hoch ist Ihr Einkommen? | ¿A cuánto ascienden sus ingresos?
- Genug, und ich habe keine Schulden | Suficiente, y no tengo deudas
< Dann bekommen Sie den Kredit. | Entonces le damos el préstamo.
- Wie hoch sind die Zinsen? | ¿De cuánto es el interés?
# Sociedad y política | Seguir las noticias
die Wahl | la elección | di vaal
die Partei | el partido político | di partái
die Regierung | el Gobierno | di reguíarung
der Bundestag | el Parlamento alemán | dea búndestaak
der Kanzler | el canciller | dea kántsla
das Gesetz | la ley | das guesétz
der Bürger | el ciudadano | dea büürga | No es una hamburguesa.
die Gesellschaft | la sociedad | di gueséljaft
die Gleichberechtigung | la igualdad de derechos | di gláijberejtigung
die Maßnahme | la medida | di máasnaame
der Streik | la huelga | dea shtraik
die Umwelt | el medio ambiente | di úmvelt | «Mundo alrededor».
> Hablas de política con un colega.
< Gehst du zur Wahl? | ¿Vas a votar?
- Klar. Die Umwelt ist mir wichtig | Claro. El medio ambiente me importa
< Und das neue Gesetz? | ¿Y la nueva ley?
- Die Maßnahme kommt zu spät | La medida llega demasiado tarde
# Carácter y matices | Describir a las personas con precisión
zuverlässig | fiable, de fiar | tsúferlesij
ehrgeizig | ambicioso | éeagaitsij
schüchtern | tímido | shüjtern
stur | terco | shtúua
großzügig | generoso | gróostsüüguij
geizig | tacaño | gáitsij | «Geiz» es la avaricia.
aufgeschlossen | abierto, receptivo | áufgueshlosen
rücksichtsvoll | considerado | rüksijtsfol
eingebildet | creído | áinguebildet | Viene de «sich einbilden», imaginarse algo. «Culto» es «gebildet».
ausgeglichen | equilibrado | áusguegliijen
die Eigenschaft | la cualidad, la característica | di áiguenshaft
die Schwäche | la debilidad | di shvéje
> Habláis de una nueva compañera.
< Wie ist die neue Kollegin? | ¿Cómo es la nueva compañera?
- Zuverlässig, aber ein bisschen schüchtern | De fiar, pero un poco tímida
< Und ihre Schwäche? | ¿Y su punto débil?
- Manchmal ist sie stur | A veces es terca
== u26 | A0 | Tu gente y tus cosas
# La gente | Nombrar a la familia y a la gente
die Mutter | la madre | di múta
der Vater | el padre | dea fáata | La v suena como una f.
die Eltern | los padres | di éltean | El padre y la madre.
das Kind | el niño | das kint | Plural: die Kinder.
der Sohn | el hijo | dea soon
die Tochter | la hija | di tójta
der Bruder | el hermano | dea brúda
die Schwester | la hermana | di shvésta
die Oma | la abuela | di óoma
der Opa | el abuelo | dea óopa
der Freund | el amigo | dea froint | «Mein Freund» suele ser mi novio; un amigo, «ein Freund von mir».
das Baby | el bebé | das béebi
> Enseñas fotos de tu familia.
< Ist das dein Bruder? | ¿Es tu hermano?
- Nein, das ist mein Vater! | ¡No, es mi padre!
< Und das Baby? | ¿Y el bebé?
- Der Sohn meiner Schwester | El hijo de mi hermana
# Los muebles | Amueblar tu habitación
das Sofa | el sofá | das sóofa
die Lampe | la lámpara | di lámpe
das Regal | la estantería | das regáal | No es un regalo: eso es «Geschenk».
der Teppich | la alfombra | dea tépij
der Spiegel | el espejo | dea shpíiguel
das Kissen | la almohada, el cojín | das kísen
die Decke | la manta, el techo | di déke
der Vorhang | la cortina | dea fóajang
der Schreibtisch | el escritorio | dea shráiptish | «Mesa de escribir».
die Schublade | el cajón | di shúuplaade
das Bild | el cuadro, la foto | das bilt
der Sessel | el sillón | dea sésel
> Amueblas tu piso nuevo.
< Was brauchst du noch? | ¿Qué te falta todavía?
- Eine Lampe und ein Regal | Una lámpara y una estantería
< Und ein Sofa? | ¿Y un sofá?
- Ein Sofa habe ich schon | Sofá ya tengo
# Cosas de diario | Lo que llevas siempre encima
das Handy | el móvil | das jéndi | Parece inglés, pero solo se dice así en alemán.
die Tasche | el bolso, el bolsillo | di táshe
das Geld | el dinero | das guelt
die Brille | las gafas | di bríle | En singular.
die Uhr | el reloj, la hora | di úua
das Buch | el libro | das buuj
der Stift | el bolígrafo, el lápiz | dea shtift
das Papier | el papel | das papíia
der Ausweis | el documento de identidad | dea áusvais
die Karte | la tarjeta | di kárte | También es mapa, entrada y carta de restaurante.
der Regenschirm | el paraguas | dea réeguenshiam
das Ladegerät | el cargador | das láadegueréet
> Vas a salir de casa.
< Hast du alles? | ¿Lo tienes todo?
- Ja, das Handy und die Karte | Sí, el móvil y la tarjeta
< Und den Regenschirm? | ¿Y el paraguas?
- Nein! Wo ist er? | ¡No! ¿Dónde está?
== u27 | A1 | Moverse y llenar la despensa
# La despensa | Llenar la cocina de lo básico
die Nudeln | la pasta | di núudeln | Casi siempre en plural.
der Reis | el arroz | dea rais
die Bohne | la judía, el grano de café | di bóone
die Linse | la lenteja | di línse
der Essig | el vinagre | dea ésij
die Soße | la salsa | di sóose
der Senf | la mostaza | dea senf
die Suppe | la sopa | di súpe
die Schokolade | el chocolate | di shokoláade
der Kuchen | el pastel, la tarta | dea kúujen
der Pilz | la seta | dea pilts
die Nuss | el fruto seco, la nuez | di nus | Plural: die Nüsse.
> Haces la lista de la compra.
< Haben wir noch Nudeln? | ¿Nos queda pasta?
- Ja, aber keinen Reis | Sí, pero no arroz
< Und für die Soße? | ¿Y para la salsa?
- Wir brauchen Pilze und Senf | Necesitamos setas y mostaza
# Medios de transporte | Moverte por tierra, mar y aire
das Auto | el coche | das áuto
der Zug | el tren | dea tsuuk
der Bus | el autobús | dea bus
das Fahrrad | la bicicleta | das fáarat
die U-Bahn | el metro | di úubaan
die Straßenbahn | el tranvía | di shtráasenbaan
das Flugzeug | el avión | das flúuktsoik
das Schiff | el barco | das shif
die Fahrkarte | el billete | di fáakarte
der Führerschein | el carné de conducir | dea füürashain
die Tankstelle | la gasolinera | di tánkshtele
der Stau | el atasco | dea shtau
> Decidís cómo ir a una boda.
< Nehmen wir das Auto? | ¿Cogemos el coche?
- Nein, es gibt immer Stau | No, siempre hay atasco
< Also den Zug? | ¿Entonces el tren?
- Ja, die Fahrkarte ist billig | Sí, el billete es barato
# Tiempo libre y deporte | Hablar de planes y aficiones
das Kino | el cine | das kíino
der Film | la película | dea film
das Spiel | el juego, el partido | das shpiil
der Ball | la pelota | dea bal
die Mannschaft | el equipo | di mánshaft
das Schwimmbad | la piscina | das shvímbaat
die Ausstellung | la exposición | di áus-shtelung
das Konzert | el concierto | das kontséat
die Reise | el viaje | di ráise
der Verein | la asociación, el club | dea feaáin | Casi todo se hace en un «Verein»: deporte, coro, huerto…
die Eintrittskarte | la entrada | di áintritskarte
das Hobby | la afición | das jóbi
> Buscáis plan para el sábado.
< Gehen wir ins Kino? | ¿Vamos al cine?
- Welcher Film läuft? | ¿Qué película ponen?
< Keine Ahnung. Oder ins Konzert? | Ni idea. ¿O al concierto?
- Hast du schon Eintrittskarten? | ¿Ya tienes entradas?
== u28 | A2 | Mundo propio
# Los animales | Hablar de mascotas y animales
der Hund | el perro | dea junt
die Katze | el gato | di kátse | En femenino para la especie.
der Vogel | el pájaro | dea fóoguel
das Pferd | el caballo | das pféeat
die Kuh | la vaca | di kuu
das Schwein | el cerdo | das shvain
das Schaf | la oveja | das shaaf
das Huhn | la gallina | das juun
die Maus | el ratón | di maus
der Bär | el oso | dea béea
die Biene | la abeja | di bíine
die Mücke | el mosquito | di müke
> Paseáis por el campo.
< Magst du Tiere? | ¿Te gustan los animales?
- Ja, ich habe einen Hund | Sí, tengo un perro
< Schau, ein Pferd! | ¡Mira, un caballo!
- Schön! Aber hier sind viele Mücken | ¡Qué bonito! Pero aquí hay muchos mosquitos
# Salud | Entenderte en la consulta y la farmacia
die Tablette | la pastilla | di tabléte
das Medikament | el medicamento | das medikamént
das Fieber | la fiebre | das fíiba
der Husten | la tos | dea júusten
der Schnupfen | el resfriado, los mocos | dea shnúpfen
die Kopfschmerzen | el dolor de cabeza | di kópfshmeatsen | En plural.
die Wunde | la herida | di vúnde
das Pflaster | la tirita | das pflásta
der Verband | la venda | dea feabánt
die Impfung | la vacuna | di ímpfung
die Krankenkasse | el seguro médico | di kránkenkase | Obligatorio para vivir en Alemania.
der Termin | la cita | dea teamíin
> Pides cita por teléfono.
< Haben Sie Fieber? | ¿Tiene fiebre?
- Nein, aber Husten und Kopfschmerzen | No, pero sí tos y dolor de cabeza
< Welche Krankenkasse haben Sie? | ¿Qué seguro médico tiene?
- Moment… Haben Sie heute einen Termin? | Un momento… ¿Tiene cita para hoy?
# Estudiar y trabajar | Las cosas de clase y de oficina
die Schule | el colegio | di shúule
der Lehrer | el profesor | dea léera | La profesora: die Lehrerin.
der Kurs | el curso | dea kuas
die Prüfung | el examen | di prüüfung
die Hausaufgabe | los deberes | di jáusaufgaabe | Plural: die Hausaufgaben.
der Fehler | el error | dea féela
das Heft | el cuaderno | das jeft
das Wörterbuch | el diccionario | das vöatabuuj
der Drucker | la impresora | dea drúka
der Bildschirm | la pantalla | dea bíltshiam
die Datei | el archivo | di datái
das Büro | la oficina | das büróo
> Antes de una clase de alemán.
< Hast du die Hausaufgaben gemacht? | ¿Has hecho los deberes?
- Ja, aber mit vielen Fehlern | Sí, pero con muchos errores
< Wann ist die Prüfung? | ¿Cuándo es el examen?
- Am Freitag. Hast du ein Wörterbuch? | El viernes. ¿Tienes un diccionario?
`, true);
