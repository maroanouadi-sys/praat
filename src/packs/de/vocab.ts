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
< Ja. Die Kaution beträgt zwei Mieten. | Sí. La fianza son dos meses.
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
eingebildet | creído | áinguebildet | Falso amigo de «inteligente»: viene de «imaginarse».
ausgeglichen | equilibrado | áusguegliijen
die Eigenschaft | la cualidad, la característica | di áiguenshaft
die Schwäche | la debilidad | di shvéje
> Habláis de una nueva compañera.
< Wie ist die neue Kollegin? | ¿Cómo es la nueva compañera?
- Zuverlässig, aber ein bisschen schüchtern | De fiar, pero un poco tímida
< Und ihre Schwäche? | ¿Y su punto débil?
- Manchmal ist sie stur | A veces es terca
`, true);
