import { parseUnits } from '../../data/dsl.ts';

/** Casas de vocabulario por temas. Con «a» o «an» si se puede contar; sin nada si no se cuenta o es plural. */
export const VOCAB_UNITS = parseUnits(`
== u21 | A0 | Comida y casa
# La fruta y la verdura | Nombrarlas y pedirlas
an apple | la manzana | an ápol | «An» delante de sonido vocal.
a banana | el plátano | a banána
an orange | la naranja | an órinch
grapes | las uvas | gréips
a strawberry | la fresa | a stróbri | Plural: strawberries.
a lemon | el limón | a lémon
a tomato | el tomate | a tomátou | Plural: tomatoes.
a potato | la patata | a potéitou | Plural: potatoes.
an onion | la cebolla | an ánion
garlic | el ajo | gárlik | No se cuenta: «a clove of garlic» es un diente.
a carrot | la zanahoria | a károt
lettuce | la lechuga | létis
> En un puesto del mercado.
< Good morning, what can I get you? | Buenos días, ¿qué le pongo?
- A kilo of apples, please | Un kilo de manzanas, por favor
< Anything else? | ¿Algo más?
- Yes, two onions | Sí, dos cebollas
# El desayuno | Hablar de lo que desayunas
bread | el pan | bred | No se cuenta: «a loaf» es una barra.
butter | la mantequilla | báta
cheese | el queso | chis
an egg | el huevo | an eg
milk | la leche | milk
sugar | el azúcar | shúga | Aquí la s suena «sh».
jam | la mermelada | dyam | «Marmalade» es solo la de cítricos.
honey | la miel | jáni
juice | el zumo | dyus | La i no suena.
tea | el té | ti
toast | la tostada | tóust | No se cuenta: «a slice of toast».
breakfast | el desayuno | brékfast
> Desayunas en una cafetería.
< What would you like for breakfast? | ¿Qué quiere desayunar?
- Toast with butter, please | Tostadas con mantequilla, por favor
< Tea or juice? | ¿Té o zumo?
- Tea with milk, thanks | Té con leche, gracias
# La casa | Nombrar las partes de la casa
a house | la casa | a jáus
a flat | el piso | a flat | En EE. UU., «apartment».
a kitchen | la cocina | a kíchen | «Cooker» es el aparato para cocinar.
a bedroom | el dormitorio | a bédrum
a bathroom | el cuarto de baño | a bázrum
a living room | el salón | a lívin rum
a door | la puerta | a dor
a window | la ventana | a uíndou
stairs | la escalera | sters | La de mano es «ladder».
a garden | el jardín | a gárden
a wall | la pared | a uól
a key | la llave | a ki
> Enseñas tu casa a una amiga.
< Is this the living room? | ¿Este es el salón?
- Yes, and that's the kitchen | Sí, y esa es la cocina
< Do you have a garden? | ¿Tienes jardín?
- No, but the bedroom has a big window | No, pero el dormitorio tiene una ventana grande

== u22 | A1 | La compra y el barrio
# La carne y el pescado | Comprar en la carnicería y la pescadería
chicken | el pollo | chíken
beef | la ternera | bif | El animal es «cow»; su carne, «beef».
pork | el cerdo (carne) | pork | El animal es «pig».
lamb | el cordero | lam | La b no suena.
ham | el jamón | jam
a sausage | la salchicha | a sósich
bacon | el beicon | béikon
fish | el pescado | fish | El pez y el pescado se dicen igual.
salmon | el salmón | sámon | La l no suena.
tuna | el atún | tiúna
prawns | las gambas | prons
cod | el bacalao | kod
> En el supermercado.
< Can I help you? | ¿Le puedo ayudar?
- Half a kilo of chicken, please | Medio kilo de pollo, por favor
< Would you like some sausages? | ¿Quiere unas salchichas?
- No, but I'd like some salmon | No, pero quiero salmón
# El barrio | Describir dónde vives
a street | la calle | a strit
a square | la plaza | a skuér
a shop | la tienda | a shop
a supermarket | el supermercado | a súpamarket
a bakery | la panadería | a béikeri
a chemist's | la farmacia | a kémists | En EE. UU., «pharmacy».
a hospital | el hospital | a jóspital
a school | el colegio | a skul
a library | la biblioteca | a láibreri | Falso amigo: la librería es «bookshop».
a park | el parque | a park | Aparcar también es «park».
a church | la iglesia | a cherch
a bridge | el puente | a brich
> Un vecino nuevo te pregunta.
< Is there a chemist's near here? | ¿Hay una farmacia cerca?
- Yes, next to the library | Sí, al lado de la biblioteca
< And a supermarket? | ¿Y un supermercado?
- In the square, behind the church | En la plaza, detrás de la iglesia
# La ropa | Hablar de lo que llevas puesto
a blouse | la blusa | a bláuz
a T-shirt | la camiseta | a tíshert
trousers | los pantalones | tráusas | Siempre en plural. En EE. UU., «pants».
a skirt | la falda | a skert
a dress | el vestido | a dres
a jumper | el jersey | a dyámpa
a coat | el abrigo | a kóut
shoes | los zapatos | shus
socks | los calcetines | soks
a hat | el sombrero | a jat
gloves | los guantes | glavs
a belt | el cinturón | a belt
> Te preparas para un viaje a Escocia.
< Do you have a warm coat? | ¿Tienes un abrigo que abrigue?
- Yes, and a jumper too | Sí, y también un jersey
< Don't forget your gloves. | No olvides los guantes.
- I need socks! | ¡Necesito calcetines!

== u23 | A2 | En casa y en forma
# Cocinar | Seguir una receta
a recipe | la receta de cocina | a résipi | La del médico es «prescription».
a frying pan | la sartén | a fráin pan
a saucepan | el cazo | a sóspan
an oven | el horno | an áven
a knife | el cuchillo | a náif | La k no suena. Plural: knives.
a spoon | la cuchara | a spun
a fork | el tenedor | a fork
a plate | el plato | a pléit | El plato que comes es «dish».
a bowl | el cuenco | a bóul
oil | el aceite | óil
salt | la sal | solt
flour | la harina | fláua | Suena igual que «flower», flor.
> Cocinas con un amigo.
< Where's the frying pan? | ¿Dónde está la sartén?
- Next to the oven | Al lado del horno
< What does the recipe say? | ¿Qué dice la receta?
- Oil, salt and two eggs | Aceite, sal y dos huevos
# Aparatos y limpieza | Hablar de las tareas de casa
a fridge | la nevera | a frich
a washing machine | la lavadora | a uóshin mashín
a dishwasher | el lavavajillas | a díshuosha
a vacuum cleaner | la aspiradora | a vákium klína
an iron | la plancha | an áion | La r no suena.
a bin | el cubo de basura | a bin
rubbish | la basura | rábish | En EE. UU., «trash» o «garbage».
a broom | la escoba | a brum
a towel | la toalla | a táuel
soap | el jabón | sóup | «Soup» es sopa: suena «sup».
a light bulb | la bombilla | a láit balb
a plug | el enchufe | a plag
> Reparto de tareas.
< Who takes out the rubbish? | ¿Quién saca la basura?
- I can do it. Where's the vacuum cleaner? | Lo hago yo. ¿Dónde está la aspiradora?
< Behind the fridge. | Detrás de la nevera.
- And the dishwasher is full | Y el lavavajillas está lleno
# El cuerpo | Decir qué te duele
a head | la cabeza | a jed
an eye | el ojo | an ái
an ear | la oreja | an íer
a nose | la nariz | a nóus
a mouth | la boca | a máuz
a tooth | el diente | a tuz | Plural: teeth.
a neck | el cuello | a nek
a shoulder | el hombro | a shóulda
an arm | el brazo | an arm
a hand | la mano | a jand
a leg | la pierna | a leg
a foot | el pie | a fut | Plural: feet.
> Te has caído de la bici.
< Where does it hurt? | ¿Dónde te duele?
- My shoulder and my hand | El hombro y la mano
< Can you move your arm? | ¿Puedes mover el brazo?
- Yes, but my foot hurts too | Sí, pero también me duele el pie

== u24 | B1 | Vivir allí
# Alquilar | Entender un contrato de alquiler
a landlord | el casero | a lándlord | Si es mujer, «landlady».
a tenant | el inquilino | a ténant
a lease | el contrato de alquiler | a lis
rent | el alquiler | rent
a deposit | la fianza | a dipósit
a bill | la factura | a bil
an estate agent | el agente inmobiliario | an istéit éidyent
furniture | los muebles | férnicha | No se cuenta y va en singular: the furniture is new.
heating | la calefacción | jítin
a flatmate | el compañero de piso | a flátmeit
an inventory | el inventario | an ínventri
a repair | la reparación | a ripér
> Firmas el contrato.
< This is the lease. It's for a year. | Este es el contrato. Es por un año.
- How much is the deposit? | ¿Cuánto es la fianza?
< One month's rent. | Un mes de alquiler.
- Is the furniture included? | ¿Están incluidos los muebles?
# El trabajo | Moverte en una empresa
a colleague | el colega | a kólig
a boss | el jefe | a bos
a salary | el sueldo | a sálari
a contract | el contrato | a kóntrakt
a meeting | la reunión | a mítin
a deadline | la fecha límite | a dédlain
a skill | la habilidad | a skil
staff | la plantilla | staf | El personal. Sin «a», y a menudo con verbo en plural: the staff are friendly.
a branch | la sucursal | a branch
a payslip | la nómina | a péislip
a day off | el día libre | a déi of
a trade union | el sindicato | a tréid iúnion
> Tu primer día en la empresa.
< This is your colleague Emma. | Esta es tu colega Emma.
- Nice to meet you. When's the meeting? | Encantado. ¿Cuándo es la reunión?
< At ten. The deadline is tomorrow! | A las diez. ¡La fecha límite es mañana!
- I already need a day off | Ya necesito un día libre
# Naturaleza y tiempo | Hablar del campo y del clima
a forest | el bosque | a fórist
a hill | la colina | a jil
a field | el campo | a fild
a lake | el lago | a léik
a coast | la costa | a kóust
a storm | la tormenta | a storm
lightning | los relámpagos | láitnin | No se cuenta.
thunder | los truenos | zánda | No se cuenta.
fog | la niebla | fog
a rainbow | el arcoíris | a réinbou
a shadow | la sombra | a shádou | La de estar a la sombra es «shade».
a path | el sendero | a paz
> Excursión por el campo.
< Look at that fog over the lake! | ¡Mira qué niebla hay sobre el lago!
- Yes, let's stay on the path | Sí, no nos salgamos del sendero
< Is that thunder? | ¿Eso son truenos?
- A storm is coming. Back to the forest! | Viene una tormenta. ¡Volvamos al bosque!

== u25 | B2 | Vocabulario fino
# Dinero | Hablar de bancos e impuestos
a loan | el préstamo | a lóun
a mortgage | la hipoteca | a mórguich | La t no suena.
savings | los ahorros | séivins
a tax | el impuesto | a taks
income | los ingresos | ínkam
debt | la deuda | det | La b no suena.
an interest rate | el tipo de interés | an íntrest réit
a share | la acción | a sher
a budget | el presupuesto | a bádyit
a pension | la pensión | a pénshon
insurance | el seguro | inshúrans
a fine | la multa | a fáin
> En el banco.
< Do you have any savings? | ¿Tiene ahorros?
- A few, but I need a mortgage | Unos pocos, pero necesito una hipoteca
< What's your income? | ¿Cuáles son sus ingresos?
- Enough. What's the interest rate? | Suficientes. ¿Cuál es el tipo de interés?
# Sociedad y política | Seguir las noticias
a government | el gobierno | a gávament
an election | las elecciones | an ilékshon
a law | la ley | a lo
a vote | el voto | a vóut
a political party | el partido político | a polítikol páati
a policy | la política (medida) | a pólisi | «Politics» es la política en general.
a citizen | el ciudadano | a sítisen
a strike | la huelga | a stráik
unemployment | el desempleo | animplóiment
a court | el tribunal | a kort
a headline | el titular | a jédlain
an issue | el asunto, el problema | an íshu
> Escucháis la radio en el trabajo.
< What's the headline today? | ¿Cuál es el titular de hoy?
- The government has a new policy on unemployment | El gobierno tiene una nueva política contra el desempleo
< Before the election, of course! | ¡Antes de las elecciones, cómo no!
- And there's a strike on Monday | Y el lunes hay huelga
# Carácter y matices | Describir a las personas con precisión
stubborn | terco | stábon
reliable | de fiar | riláiabol
sensible | sensato | sénsibol | Falso amigo: sensible es «sensitive».
sensitive | sensible | sénsitiv
outgoing | extrovertido | áutgouin
shy | tímido | shái
selfish | egoísta | sélfish
generous | generoso | dyéneras
bossy | mandón | bósi
easy-going | tranquilo, de trato fácil | ísi góuin
ambitious | ambicioso | ambíshas
moody | de humor cambiante | múdi
> Habláis de una nueva compañera de piso.
< What's she like? | ¿Cómo es?
- She's outgoing and very reliable | Es extrovertida y muy de fiar
< Not bossy? | ¿No es mandona?
- A bit stubborn, but easy-going | Un poco terca, pero de trato fácil

== u26 | A0 | Tu gente y tus cosas
# La gente | Nombrar a la familia y a la gente
a man | el hombre | a man | Plural: men.
a woman | la mujer | a uúman | Plural: women, que suena «uímin».
a child | el niño | a cháild | Plural: children.
a boy | el chico | a bói
a girl | la chica | a guerl
a friend | el amigo | a frend
a father | el padre | a fáda
a mother | la madre | a máda
a husband | el marido | a jásband
a wife | la esposa | a uáif
a baby | el bebé | a béibi
people | la gente | pípol | Es plural: people are nice.
> Enseñas una foto de una boda.
< Who's this woman? | ¿Quién es esta mujer?
- A friend, with her husband | Una amiga, con su marido
< And the children? | ¿Y los niños?
- The boy is her son | El chico es su hijo
# Los muebles | Amueblar tu habitación
a table | la mesa | a téibol
a chair | la silla | a cher
a bed | la cama | a bed
a sofa | el sofá | a sóufa
a lamp | la lámpara | a lamp
a mirror | el espejo | a míra
a shelf | la estantería | a shelf | Plural: shelves.
a wardrobe | el armario | a uórdroub
a carpet | la alfombra, la moqueta | a kárpit | Falso amigo: la carpeta es «folder».
a curtain | la cortina | a kérten
a picture | el cuadro | a píkcha
a cushion | el cojín | a kúshon
> En una tienda de muebles.
< What do you need? | ¿Qué necesita?
- A table and two chairs | Una mesa y dos sillas
< And a bed? | ¿Y una cama?
- No, but I'd like a lamp | No, pero quiero una lámpara
# Cosas de diario | Lo que llevas siempre encima
a phone | el teléfono | a fóun
a wallet | la cartera | a uólit
a bag | el bolso | a bag
glasses | las gafas | glásis | Siempre en plural.
an umbrella | el paraguas | an ambréla
money | el dinero | máni | No se cuenta.
a book | el libro | a buk
a pen | el bolígrafo | a pen
a watch | el reloj de pulsera | a uóch | El de pared es «clock».
a ticket | el billete, la entrada | a tíkit
a charger | el cargador | a chárdya
a bottle | la botella | a bótol
> Sales de casa con prisa.
< Do you have your phone? | ¿Llevas el teléfono?
- Yes, and my wallet | Sí, y la cartera
< And the umbrella? | ¿Y el paraguas?
- Oh no! And my glasses! | ¡Ay, no! ¡Y las gafas!

== u27 | A1 | Moverse y llenar la despensa
# La despensa | Llenar la cocina de lo básico
rice | el arroz | ráis
pasta | la pasta | pásta
beans | las alubias | bins
lentils | las lentejas | léntils
pepper | la pimienta | pépa | «A pepper» es un pimiento.
vinegar | el vinagre | vínega
a biscuit | la galleta | a bískit | La ui suena i. En EE. UU., «cookie».
chocolate | el chocolate | chóklet
yoghurt | el yogur | iógat
water | el agua | uóta
wine | el vino | uáin
beer | la cerveza | bíer | «Bear», con a, es un oso.
> Hacéis la lista de la compra.
< Do we need rice? | ¿Necesitamos arroz?
- Yes, and some beans | Sí, y unas alubias
< And something sweet? | ¿Y algo dulce?
- Chocolate biscuits! | ¡Galletas de chocolate!
# Medios de transporte | Moverte por tierra, mar y aire
a car | el coche | a kar
a train | el tren | a tréin
a bus | el autobús | a bas
a bike | la bici | a báik
a motorbike | la moto | a móutabaik
a plane | el avión | a pléin
a ship | el barco | a ship | i breve; «sheep», larga, es una oveja.
the underground | el metro | di ándagraund | En Londres, «the Tube».
a taxi | el taxi | a táksi
a lorry | el camión | a lóri | En EE. UU., «truck».
a station | la estación | a stéishon
an airport | el aeropuerto | an érport
> Planeáis cómo ir al aeropuerto.
< Shall we take a taxi? | ¿Cogemos un taxi?
- The underground is cheaper | El metro es más barato
< When does the plane leave? | ¿Cuándo sale el avión?
- At nine. The train is faster | A las nueve. El tren es más rápido
# Tiempo libre y deporte | Hablar de planes y aficiones
a film | la película | a film
a song | la canción | a song
a game | el juego | a guéim
a match | el partido (deporte) | a mach
a team | el equipo | a tim
a ball | la pelota | a bol
a beach | la playa | a bich
a swimming pool | la piscina | a suímin pul
a trip | el viaje, la excursión | a trip | «Travel» es viajar en general.
holidays | las vacaciones | jólideis
a museum | el museo | a miusíam
a party | la fiesta | a párti
> Habláis del fin de semana.
< Are you watching the match? | ¿Vas a ver el partido?
- No, I'm going to the beach | No, voy a la playa
< And in the evening? | ¿Y por la noche?
- There's a party at Tom's | Hay una fiesta en casa de Tom

== u28 | A2 | Mundo propio
# Los animales | Hablar de mascotas y animales
a dog | el perro | a dog
a cat | el gato | a kat
a bird | el pájaro | a berd
a horse | el caballo | a jors
a cow | la vaca | a káu
a sheep | la oveja | a shiip | i larga. El plural es igual: two sheep.
a pig | el cerdo | a pig
a rabbit | el conejo | a rábit
a mouse | el ratón | a máus | Plural: mice.
a bear | el oso | a ber
a bee | la abeja | a bi
a spider | la araña | a spáida
> Visitas una granja con un niño.
< Look, a horse! | ¡Mira, un caballo!
- And there's a cow | Y ahí hay una vaca
< Do you have a dog? | ¿Tienes perro?
- No, I have a cat and a rabbit | No, tengo un gato y un conejo
# Salud | Entenderte en la consulta y la farmacia
an appointment | la cita médica | an apóintment
a tablet | la pastilla | a táblit | También «pill».
a plaster | la tirita | a plásta | En EE. UU., «Band-Aid».
a fever | la fiebre | a fíva
a cough | la tos | a kof
a cold | el resfriado | a kóuld
flu | la gripe | flu
pain | el dolor | péin
an injury | la lesión | an índyuri
a nurse | la enfermera | a ners
an allergy | la alergia | an áladyi
an ambulance | la ambulancia | an ámbiulans
> Llamas al centro de salud.
< What's the problem? | ¿Qué le pasa?
- I have a fever and a cough | Tengo fiebre y tos
< It may be flu. | Puede que sea gripe.
- Can I have an appointment today? | ¿Me puede dar cita hoy?
# Estudiar y trabajar | Las cosas de clase y de oficina
a teacher | el profesor | a tícha
a student | el estudiante | a stiúdent
homework | los deberes | jóumuerk | No se cuenta: «do my homework».
a mistake | el error | a mistéik
an exam | el examen | an iksám
a degree | la carrera | a digrí | «Career» es la trayectoria profesional.
a notebook | el cuaderno | a nóutbuk
a dictionary | el diccionario | a díkshonri
a screen | la pantalla | a skrin
a file | el archivo | a fáil
a printer | la impresora | a prínta
an office | la oficina | an ófis
> Antes de una clase de inglés.
< Have you done your homework? | ¿Has hecho los deberes?
- Yes, but with a lot of mistakes | Sí, pero con muchos errores
< When's the exam? | ¿Cuándo es el examen?
- On Friday. Do you have a dictionary? | El viernes. ¿Tienes un diccionario?
`, true);

/** Lecciones cuyas palabras no son sustantivos. */
export const ADJECTIVE_LESSON = 'Carácter y matices';
