import { lessonsOf, parseUnits, phrasesOf, weave } from '../../data/dsl.ts';
import { VOCAB_UNITS } from './vocab.ts';

export type { DialogueLine, Lesson, Phrase, Unit } from '../../data/lesson.ts';

/** Pronunciación aproximada: «z» es la th de think, «d» suave la de this, «sh» de silencio, «dy» la j de job y «j» una jota muy floja. */
const MAIN = parseUnits(`
== u1 | A0 | Primeras palabras
# Saludar | Saludar, despedirte y dar las gracias
Hello! | ¡Hola! | jelóu | La h es solo aire, mucho más floja que nuestra jota.
Good morning | Buenos días | gud mórnin | Hasta las doce del mediodía.
Good evening | Buenas tardes o noches, al llegar | gud ívnin | Para saludar. «Good night» es solo para despedirse.
Thank you | Gracias | zank iu | Pon la lengua entre los dientes, como la z de «zapato».
You're welcome | De nada | ior uélkam | No significa «eres bienvenido» en este caso.
See you later | Hasta luego | si iu léita
Have a nice day | Que tengas un buen día | jav a náis déi | Te lo dirán en casi todas las tiendas.
> Entras en una cafetería por la mañana.
< Good morning! | ¡Buenos días!
- Good morning! | ¡Buenos días!
< Here's your tea. | Aquí tiene su té.
- Thank you | Gracias
< You're welcome. Have a nice day! | De nada. ¡Que tenga un buen día!
- See you later | Hasta luego
# Presentarte | Decir quién eres y de dónde vienes
My name's Ana | Me llamo Ana | mai néims ána | «Name's» es «name is».
What's your name? | ¿Cómo te llamas? | uóts ior néim
I'm from Spain | Soy de España | aim from spéin | No digas «espein»: la palabra empieza directamente por la s.
Where are you from? | ¿De dónde eres? | uér ar iu from | «From» va al final de la pregunta.
I live in London | Vivo en Londres | ai liv in lándon | El «I» es obligatorio y siempre va en mayúscula.
I speak a little English | Hablo un poco de inglés | ai spík a lítol ínglish | Los idiomas se escriben con mayúscula.
Nice to meet you | Encantado de conocerte | náis tu mít iu
> Conoces a alguien en una fiesta.
< Hi! What's your name? | ¡Hola! ¿Cómo te llamas?
- My name's Ana | Me llamo Ana
< Nice to meet you. Where are you from? | Encantado. ¿De dónde eres?
- I'm from Spain | Soy de España
< Your English is very good! | ¡Hablas muy bien inglés!
- I speak a little English | Hablo un poco de inglés
# Hacerte entender | Seguir en inglés aunque te pierdas
Sorry, I don't understand | Perdona, no entiendo | sóri ai dóunt anderstánd | Para negar hace falta «don't».
Can you repeat that? | ¿Puedes repetirlo? | kan iu ripít dat
More slowly, please | Más despacio, por favor | mor slóuli plis
What does this mean? | ¿Qué significa esto? | uót das dis min
How do you say this? | ¿Cómo se dice esto? | jáu du iu séi dis | Nunca «how is said».
I'm learning English | Estoy aprendiendo inglés | aim lérnin ínglish
Just a moment | Un momento | dyast a móument
> En una tienda te hablan muy deprisa.
< That's twelve pounds fifty. Cash or card? | Son doce libras con cincuenta. ¿Efectivo o tarjeta?
- Sorry, I don't understand | Perdona, no entiendo
< Oh, sorry! Cash or card? | ¡Ay, perdona! ¿Efectivo o tarjeta?
- More slowly, please | Más despacio, por favor
< Of course. Cash… or card? | Claro. ¿Efectivo… o tarjeta?
- Card, please. I'm learning English | Tarjeta, por favor. Estoy aprendiendo inglés

== u2 | A0 | Sobrevivir el primer día
# Números y edad | Contar y decir tu edad
One, two, three | Uno, dos, tres | uán tu zri | «Three» se dice con la lengua entre los dientes.
Four, five, six | Cuatro, cinco, seis | for fáiv siks
Seven, eight, nine, ten | Siete, ocho, nueve, diez | séven éit náin ten
How old are you? | ¿Cuántos años tienes? | jáu óuld ar iu | Literalmente, «¿cómo de viejo eres?».
I'm thirty years old | Tengo treinta años | aim zérti iers óuld | La edad se dice con «ser», nunca con «have».
What's your phone number? | ¿Cuál es tu número de teléfono? | uóts ior fóun námba
> Te apuntas a un gimnasio.
< How old are you? | ¿Cuántos años tienes?
- I'm thirty years old | Tengo treinta años
< And your phone number? | ¿Y tu número de teléfono?
- Six, eight, nine, two… | Seis, ocho, nueve, dos…
# En el café | Pedir y pagar
A coffee, please | Un café, por favor | a kófi plis | «Please» casi nunca sobra en inglés.
I'd like a glass of water | Quiero un vaso de agua | aid láik a glas of uóta | «I'd like» es la forma educada de pedir.
Can I have the menu? | ¿Me trae la carta? | kan ai jav de méniu
How much is it? | ¿Cuánto es? | jáu mach is it
Can I pay by card? | ¿Puedo pagar con tarjeta? | kan ai péi bai kard
Anything else? | ¿Algo más? | énizin els | Lo oirás siempre después de pedir.
That's all, thanks | Eso es todo, gracias | dats ol zanks
> Pides en la barra.
< Hi, what can I get you? | Hola, ¿qué te pongo?
- A coffee, please | Un café, por favor
< Anything else? | ¿Algo más?
- That's all, thanks. How much is it? | Eso es todo, gracias. ¿Cuánto es?
< Three pounds twenty. | Tres libras con veinte.
- Can I pay by card? | ¿Puedo pagar con tarjeta?
# Pedir ayuda | Encontrar lo básico
Excuse me | Perdone | ekskiús mi | Para llamar la atención. «Sorry» es para disculparse.
Where's the toilet? | ¿Dónde está el baño? | uérs de tóilet | «Bathroom» es el de casa.
Can you help me? | ¿Me puede ayudar? | kan iu jelp mi
I'm looking for the station | Busco la estación | aim lúkin for de stéishon | «Look for» es buscar; «look at», mirar.
I need a doctor | Necesito un médico | ai nid a dókta
It's over there | Está allí | its óuva der
I'm lost | Me he perdido | aim lost
> Estás perdido en el centro.
- Excuse me, can you help me? | Perdone, ¿me puede ayudar?
< Sure. What do you need? | Claro. ¿Qué necesita?
- I'm looking for the station | Busco la estación
< It's over there, on the left. | Está allí, a la izquierda.
- Thank you. Where's the toilet? | Gracias. ¿Dónde está el baño?

== u3 | A1 | En la calle
# De compras | Comprar ropa y comida
I'm just looking, thanks | Solo estoy mirando, gracias | aim dyast lúkin zanks
Can I try this on? | ¿Me lo puedo probar? | kan ai trái dis on | «Try on» es probarse; «try» solo, intentar.
Do you have a bigger size? | ¿Tiene una talla más grande? | du iu jav a bíga sáis | Las preguntas en presente llevan «do».
It's too expensive | Es demasiado caro | its tu ekspénsiv
I'll take it | Me lo llevo | ail téik it | La decisión del momento va con «I'll».
A kilo of tomatoes, please | Un kilo de tomates, por favor | a kílou of tomátous plis
Where are the fitting rooms? | ¿Dónde están los probadores? | uér ar de fítin rums
> En una tienda de ropa.
< Can I help you? | ¿Le puedo ayudar?
- I'm just looking, thanks. Can I try this on? | Solo estoy mirando, gracias. ¿Me lo puedo probar?
< Of course. The fitting rooms are there. | Claro. Los probadores están ahí.
- Do you have a bigger size? | ¿Tiene una talla más grande?
< Yes, here you are. | Sí, aquí tiene.
- Perfect, I'll take it | Perfecto, me lo llevo
# Moverse | Preguntar el camino y coger el tren
How do I get to the museum? | ¿Cómo llego al museo? | jáu du ai guet tu de miusíam
Go straight on | Siga recto | góu stréit on
Turn left at the lights | Gire a la izquierda en el semáforo | tern left at de láits
Is it far from here? | ¿Está lejos de aquí? | is it far from jíer
A return to Oxford, please | Ida y vuelta a Oxford, por favor | a ritérn tu óksford plis | Solo ida es «a single».
What time does the train leave? | ¿A qué hora sale el tren? | uót táim das de tréin liiv | Con he, she e it, «do» pasa a «does».
Which platform? | ¿Qué andén? | uích plátform
> En la taquilla de la estación.
- A return to Oxford, please | Ida y vuelta a Oxford, por favor
< That's thirty pounds. | Son treinta libras.
- What time does the train leave? | ¿A qué hora sale el tren?
< In ten minutes. | En diez minutos.
- Which platform? | ¿Qué andén?
< Platform six. Go straight on. | Andén seis. Siga recto.
# Quedar | Proponer un plan y una hora
Are you free on Friday? | ¿Estás libre el viernes? | ar iu fri on fráidei | Con los días, «on».
Shall we have dinner together? | ¿Cenamos juntos? | shal uí jav dína tuguéda | «Shall we» propone un plan.
What time shall we meet? | ¿A qué hora quedamos? | uót táim shal uí mit
At half past seven | A las siete y media | at jaf past séven | Se cuenta desde la hora: «media pasadas las siete».
Sorry, I can't | Lo siento, no puedo | sóri ai kant
Let's meet at the station | Quedamos en la estación | lets mit at de stéishon
Sounds good! | ¡Me parece bien! | sáunds gud
> Un amigo te escribe para quedar.
< Are you free on Friday? | ¿Estás libre el viernes?
- Yes! What time shall we meet? | ¡Sí! ¿A qué hora quedamos?
< Is eight o'clock OK? | ¿Te va bien a las ocho?
- Sorry, I can't. At half past seven? | Lo siento, no puedo. ¿A las siete y media?
< OK. Let's meet at the station. | Vale. Quedamos en la estación.
- Sounds good! | ¡Me parece bien!

== u4 | A1 | La vida diaria
# Tu trabajo | Decir a qué te dedicas
What do you do? | ¿A qué te dedicas? | uót du iu du | No es «¿qué haces ahora?»: eso es «what are you doing?».
I'm a teacher | Soy profesora | aim a tícha | Las profesiones llevan «a»: nunca «I'm teacher».
I work in an office | Trabajo en una oficina | ai uérk in an ófis
I start at nine | Empiezo a las nueve | ai start at náin
I'm looking for a job | Busco trabajo | aim lúkin for a dyob | «A job» es un empleo; «work» no se cuenta.
She works from home | Ella trabaja desde casa | shi uérks from jóum | Con she, el verbo lleva -s.
I love my job | Me encanta mi trabajo | ai lav mai dyob
> Charlas con alguien en una boda.
< So, what do you do? | Bueno, ¿a qué te dedicas?
- I'm a teacher. And you? | Soy profesora. ¿Y tú?
< I work in an office. | Trabajo en una oficina.
- What time do you start? | ¿A qué hora empiezas?
< At eight! And you? | ¡A las ocho! ¿Y tú?
- I start at nine. I love my job | Empiezo a las nueve. Me encanta mi trabajo
# Familia y gustos | Hablar de los tuyos y de lo que te gusta
Do you have any children? | ¿Tienes hijos? | du iu jav éni chíldren | «Any» en preguntas y negaciones.
I have two brothers | Tengo dos hermanos | ai jav tu bráders
I like cooking | Me gusta cocinar | ai láik kúkin | El sujeto eres tú, y el verbo va en -ing.
I don't like football | No me gusta el fútbol | ai dóunt láik fútbol | Sin artículo: hablas del fútbol en general.
My sister loves music | A mi hermana le encanta la música | mai sísta lavs miúsik
We're married | Estamos casados | uír márid
What kind of films do you like? | ¿Qué tipo de películas te gustan? | uót káind of films du iu láik
> Tomas algo con una compañera nueva.
< Do you have any brothers or sisters? | ¿Tienes hermanos?
- I have two brothers | Tengo dos hermanos
< And what do you like doing? | ¿Y qué te gusta hacer?
- I like cooking. And you? | Me gusta cocinar. ¿Y a ti?
< I love films! | ¡Me encantan las películas!
- What kind of films do you like? | ¿Qué tipo de películas te gustan?
# Un día normal | Contar tu rutina
I get up at seven | Me levanto a las siete | ai guet ap at séven | Sin «me»: get up ya es levantarse.
I have a shower | Me ducho | ai jav a sháua
I have breakfast at home | Desayuno en casa | ai jav brékfast at jóum | Desayuno, comida y cena se dicen con «have».
I go to work by bus | Voy al trabajo en autobús | ai góu tu uérk bai bas
I usually finish at five | Suelo terminar a las cinco | ai iúsuali fínish at fáiv | «Soler» se dice con «usually».
In the evening I watch TV | Por la tarde veo la tele | in de ívnin ai uóch ti ví
I go to bed late | Me acuesto tarde | ai góu tu bed léit
> Un compañero de piso te pregunta por tu rutina.
< What time do you get up? | ¿A qué hora te levantas?
- I get up at seven | Me levanto a las siete
< That's early! And work? | ¡Qué pronto! ¿Y el trabajo?
- I go to work by bus. I usually finish at five | Voy al trabajo en autobús. Suelo terminar a las cinco
< Do you go to bed early? | ¿Te acuestas pronto?
- No, I go to bed late | No, me acuesto tarde

== u5 | A2 | Resolver cosas
# En el médico | Explicar qué te pasa
I'd like to make an appointment | Quisiera pedir cita | aid láik tu méik an apóintment | «Date» es una cita romántica o la fecha.
I don't feel well | No me encuentro bien | ai dóunt fil uél
I've had a headache since yesterday | Me duele la cabeza desde ayer | aiv jad a jédeik sins iésterdei | Lo que empezó antes y sigue va con «have» + participio.
I have a temperature | Tengo fiebre | ai jav a témpricha
It hurts here | Me duele aquí | it jerts jíer
Is it serious? | ¿Es grave? | is it síerias | «A grave», en inglés, es una tumba.
Do I need a prescription? | ¿Necesito receta? | du ai nid a priskrípshon | «Recipe» es la receta de cocina.
> En la consulta.
< What seems to be the problem? | ¿Qué le ocurre?
- I don't feel well. I have a temperature | No me encuentro bien. Tengo fiebre
< How long have you felt like this? | ¿Desde cuándo está así?
- I've had a headache since yesterday | Me duele la cabeza desde ayer
< It's just a virus. Rest and drink water. | Es solo un virus. Descanse y beba agua.
- Do I need a prescription? | ¿Necesito receta?
# Papeleo | Manejarte en una oficina
I have to fill in this form | Tengo que rellenar este formulario | ai jaf tu fil in dis form
I've brought my passport | He traído mi pasaporte | aiv brot mai pásport
Where do I sign? | ¿Dónde firmo? | uér du ai sáin | La g de «sign» no suena.
What documents do I need? | ¿Qué documentos necesito? | uót dókiuments du ai nid
I've just moved here | Acabo de mudarme aquí | aiv dyast muvd jíer | «Acabar de» se dice con «just».
How long will it take? | ¿Cuánto tardará? | jáu long uíl it téik
Could you spell that? | ¿Me lo puede deletrear? | kud iu spel dat | «Could» suena más educado que «can».
> Abres una cuenta de la biblioteca.
- What documents do I need? | ¿Qué documentos necesito?
< Your passport and proof of address. | Su pasaporte y un justificante de domicilio.
- I've brought my passport. I've just moved here | He traído mi pasaporte. Acabo de mudarme aquí
< No problem. Please fill in this form. | No hay problema. Rellene este formulario.
- Where do I sign? | ¿Dónde firmo?
# Por teléfono | Llamar y dejar un recado
Hello, this is Ana speaking | Hola, soy Ana | jelóu dis is ána spíkin | Al teléfono no se dice «I'm Ana».
Could I speak to Mr Brown? | ¿Podría hablar con el señor Brown? | kud ai spik tu místa bráun
Can I leave a message? | ¿Puedo dejar un mensaje? | kan ai liiv a mésich
I'll call back later | Llamaré más tarde | ail kol bak léita
Who's calling, please? | ¿De parte de quién? | jus kólin plis
The line's very bad | Se oye muy mal | de láins véri bad
Hold on a second | Espere un segundo | jóuld on a sékond
> Llamas a una empresa.
< Good morning, how can I help? | Buenos días, ¿en qué puedo ayudarle?
- Could I speak to Mr Brown? | ¿Podría hablar con el señor Brown?
< Who's calling, please? | ¿De parte de quién?
- This is Ana speaking | Soy Ana
< I'm afraid he's in a meeting. | Me temo que está en una reunión.
- Can I leave a message? | ¿Puedo dejar un mensaje?

== u6 | A2 | Contar tu vida
# Qué hiciste | Hablar del pasado
What did you do yesterday? | ¿Qué hiciste ayer? | uót did iu du iésterdei | «Did» ya marca el pasado; el verbo vuelve a su forma base.
I went to the beach | Fui a la playa | ai uént tu de bich | Alarga la i de «beach».
I didn't go out | No salí | ai dídent góu áut | Nunca «didn't went».
We had a great time | Lo pasamos genial | uí jad a gréit táim
I saw an old friend | Vi a un viejo amigo | ai so an óuld frend
It rained all day | Llovió todo el día | it réind ol déi | El «it» es obligatorio.
I was really tired | Estaba cansadísimo | ai uós ríli táiad
> Lunes por la mañana en el trabajo.
< What did you do at the weekend? | ¿Qué hiciste el fin de semana?
- I went to the beach. And you? | Fui a la playa. ¿Y tú?
< I stayed at home. It rained all day! | Me quedé en casa. ¡Llovió todo el día!
- We had a great time | Nosotros lo pasamos genial
< Did you go with your family? | ¿Fuiste con tu familia?
- No, I saw an old friend | No, vi a un viejo amigo
# Antes y ahora | Comparar épocas
I used to live in Seville | Antes vivía en Sevilla | ai iúst tu liv in sevíl | «Used to»: lo que hacías antes y ya no.
When I was a child, we had a dog | Cuando era pequeño, teníamos un perro | uén ai uós a cháild uí jad a dog
Life was cheaper then | La vida era más barata entonces | láif uós chípa den
I've lived here for two years | Llevo dos años viviendo aquí | aiv livd jíer for tu iers | «For» con una duración; «since» con una fecha.
I've never been to Ireland | Nunca he estado en Irlanda | aiv néva bin tu áialand
I'm used to the weather now | Ya estoy acostumbrado al tiempo | aim iúst tu de uéda náu | «Be used to» es estar acostumbrado.
Things have changed a lot | Las cosas han cambiado mucho | zings jav chéinchd a lot
> Hablas con una vecina mayor.
< How long have you lived here? | ¿Cuánto tiempo llevas viviendo aquí?
- I've lived here for two years. I used to live in Seville | Llevo dos años viviendo aquí. Antes vivía en Sevilla
< And do you like our weather? | ¿Y te gusta nuestro tiempo?
- I'm used to the weather now | Ya estoy acostumbrado al tiempo
< This street was different when I was young. | Esta calle era distinta cuando yo era joven.
- Yes, things have changed a lot | Sí, las cosas han cambiado mucho
# Planes | Hablar del futuro
I'm going to visit my parents | Voy a visitar a mis padres | aim góuin tu vísit mai pérents | «Relatives» son los parientes; «parents», solo tus padres.
We're leaving on Saturday | Nos vamos el sábado | uír lívin on sátadei | Un plan ya organizado va en presente continuo.
I'll help you with that | Te ayudo con eso | ail jelp iu uíz dat | Un ofrecimiento se hace con «I'll».
What are you doing tonight? | ¿Qué haces esta noche? | uót ar iu dúin tunáit
I hope it doesn't rain | Espero que no llueva | ai jóup it dásent réin | «Hope» es tener esperanza; «wait», aguardar.
I might stay at home | Quizá me quede en casa | ai máit stéi at jóum | «Might» ya contiene el «quizá».
I'm looking forward to it | Tengo muchas ganas | aim lúkin fóruard tu it
> Planeas las vacaciones con un amigo.
< What are you doing this summer? | ¿Qué haces este verano?
- I'm going to visit my parents | Voy a visitar a mis padres
< Nice! When? | ¡Qué bien! ¿Cuándo?
- We're leaving on Saturday | Nos vamos el sábado
< I still have to pack my things. | Yo todavía tengo que recoger mis cosas.
- I'll help you with that | Te ayudo con eso

== u7 | B1 | Con criterio
# Dar tu opinión | Opinar y justificar
In my opinion, it's a bad idea | En mi opinión, es una mala idea | in mai opínion its a bad aidía
I think you're right | Creo que tienes razón | ai zink ior ráit | «Tener razón» es «be right».
I don't think it's fair | No creo que sea justo | ai dóunt zink its fer | La negación va en «think», no en la segunda parte.
It depends on the price | Depende del precio | it dipénds on de práis | Siempre «on», nunca «of».
That's why I disagree | Por eso no estoy de acuerdo | dats uái ai disagrí
I see your point, but it's too risky | Te entiendo, pero es demasiado arriesgado | ai si ior póint bat its tu ríski
On the other hand, it saves time | Por otro lado, ahorra tiempo | on di óda jand it séivs táim
> Debatís si comprar un coche entre amigos.
< Let's buy a car together! | ¡Comprémonos un coche entre todos!
- In my opinion, it's a bad idea | En mi opinión, es una mala idea
< Why? It's cheaper. | ¿Por qué? Es más barato.
- It depends on the price | Depende del precio
< On the other hand, it saves time. | Por otro lado, ahorra tiempo.
- I see your point, but it's too risky | Te entiendo, pero es demasiado arriesgado
# Consejos e hipótesis | Aconsejar y hablar de lo que harías
You should talk to her | Deberías hablar con ella | iu shud tok tu jer | La l de «should» y «talk» no suena.
If I were you, I'd wait | Yo que tú, esperaría | if ai uér iu aid uéit
If I had more time, I'd travel | Si tuviera más tiempo, viajaría | if ai jad mor táim aid trável | «Si tuviera» es pasado simple: had.
What would you do? | ¿Qué harías tú? | uót uúd iu du
Why don't you ask your boss? | ¿Por qué no le preguntas a tu jefe? | uái dóunt iu ask ior bos
You'd better go now | Más vale que te vayas ya | iud béta góu náu
It's worth trying | Merece la pena intentarlo | its uérz tráin
> Un amigo no sabe si cambiar de trabajo.
< I hate my job. What would you do? | Odio mi trabajo. ¿Tú qué harías?
- If I were you, I'd wait | Yo que tú, esperaría
< But I'm so tired of it. | Pero estoy harto.
- Why don't you ask your boss? | ¿Por qué no le preguntas a tu jefe?
< To change my hours? Maybe. | ¿Que me cambie el horario? Puede ser.
- It's worth trying | Merece la pena intentarlo
# Reclamar | Quejarte con educación
I'd like to make a complaint | Quisiera poner una reclamación | aid láik tu méik a kompléint
It stopped working after a week | Dejó de funcionar a la semana | it stopt uérkin áfta a uík | «Stop» + -ing: dejar de hacer algo.
I'd like my money back | Quiero que me devuelvan el dinero | aid láik mai máni bak
I've already called twice | Ya he llamado dos veces | aiv olrédi kold tuáis
Could I speak to the manager? | ¿Podría hablar con el encargado? | kud ai spik tu de mánidya
I still have the receipt | Todavía tengo el tique | ai stil jav de risít | La p de «receipt» no suena.
That's not good enough | Con eso no basta | dats not gud ináf | «Enough» va detrás del adjetivo.
> Devuelves unos auriculares.
< Hello, what's the matter? | Hola, ¿qué ocurre?
- It stopped working after a week. I'd like my money back | Dejó de funcionar a la semana. Quiero que me devuelvan el dinero
< Do you have proof of purchase? | ¿Tiene justificante de compra?
- Yes, I still have the receipt | Sí, todavía tengo el tique
< I can offer you a voucher. | Le puedo ofrecer un vale.
- That's not good enough. Could I speak to the manager? | Con eso no basta. ¿Podría hablar con el encargado?

== u8 | B1 | Echar raíces
# Buscar piso | Visitar una vivienda y preguntar
I'm calling about the flat | Llamo por el piso | aim kólin abáut de flat | «Flat» es británico; en EE. UU., «apartment».
Is it still available? | ¿Sigue disponible? | is it stil avéilabol
Are bills included? | ¿Están incluidos los gastos? | ar bils inklúdid
How much is the deposit? | ¿Cuánto es la fianza? | jáu mach is de dipósit
When could I move in? | ¿Cuándo podría entrar a vivir? | uén kud ai muv in
I'd like to see it in person | Me gustaría verlo en persona | aid láik tu si it in pérson
Who should I contact if something breaks? | ¿A quién aviso si se rompe algo? | ju shud ai kóntakt if sámzin bréiks
> Llamas por un anuncio.
- I'm calling about the flat. Is it still available? | Llamo por el piso. ¿Sigue disponible?
< Yes, it is. Nine hundred a month. | Sí. Novecientas al mes.
- Are bills included? | ¿Están incluidos los gastos?
< Only water. | Solo el agua.
- When could I move in? | ¿Cuándo podría entrar a vivir?
< From the first of May. | A partir del uno de mayo.
# La entrevista | Hablar de tu experiencia
I've worked in sales for five years | Llevo cinco años trabajando en ventas | aiv uérkt in séils for fáiv iers
I'm good at solving problems | Se me da bien resolver problemas | aim gud at sólvin próblems | «Good at» + -ing.
I was in charge of a small team | Tenía a mi cargo un equipo pequeño | ai uós in charch of a smol tim
I'm used to working under pressure | Estoy acostumbrado a trabajar bajo presión | aim iúst tu uérkin ánda présha
I left because I wanted a change | Me fui porque quería un cambio | ai left bikós ai uóntid a chéinch
What are the working hours? | ¿Cuál es el horario? | uót ar de uérkin áuas
When will I hear from you? | ¿Cuándo me dirán algo? | uén uíl ai jíer from iu
> Entrevista de trabajo.
< Tell me about your experience. | Hábleme de su experiencia.
- I've worked in sales for five years. I was in charge of a small team | Llevo cinco años en ventas. Tenía a mi cargo un equipo pequeño
< Why did you leave your last job? | ¿Por qué dejó su último trabajo?
- I left because I wanted a change | Me fui porque quería un cambio
< Do you have any questions? | ¿Tiene alguna pregunta?
- Yes, what are the working hours? | Sí, ¿cuál es el horario?
# Con los vecinos | Resolver problemas de convivencia
Sorry to bother you | Perdona que te moleste | sóri tu bóda iu | «Molest» significa abusar: nunca lo uses para «molestar».
Could you turn the music down? | ¿Podrías bajar la música? | kud iu tern de miúsik dáun
I have to get up early tomorrow | Mañana tengo que madrugar | ai jaf tu guet ap érli tumórou
I didn't realise it was so loud | No me di cuenta de que estaba tan alto | ai dídent ríalais it uós sou láud | «Realise» es darse cuenta, no realizar.
It won't happen again | No volverá a pasar | it uóunt jápen aguén
Thanks for understanding | Gracias por tu comprensión | zanks for anderstándin
Whose turn is it to clean? | ¿A quién le toca limpiar? | jus tern is it tu klin
> Son las doce de la noche.
- Sorry to bother you. Could you turn the music down? | Perdona que te moleste. ¿Podrías bajar la música?
< Oh, I'm so sorry! Is it that late? | ¡Ay, lo siento mucho! ¿Tan tarde es?
- Yes, I have to get up early tomorrow | Sí, mañana tengo que madrugar
< I didn't realise it was so loud. It won't happen again. | No me di cuenta de que estaba tan alto. No volverá a pasar.
- Thanks for understanding | Gracias por tu comprensión

== u9 | B2 | Argumentar y matizar
# Debatir | Conceder, rebatir y concluir
That's a fair point, but there's more to it | Es un buen argumento, pero hay algo más | dats a fer póint bat ders mor tu it
I'm not entirely convinced | No me convence del todo | aim not intáiali konvínst | Una forma suave de decir «no».
Even so, we can't ignore the cost | Aun así, no podemos ignorar el coste | ívn sóu uí kant ignór de kost
It's not as simple as it looks | No es tan sencillo como parece | its not as símpol as it luks
Let me put it another way | Déjame decirlo de otra forma | let mi put it anóda uéi
We'll have to agree to disagree | Tendremos que aceptar que no opinamos igual | uíl jaf tu agrí tu disagrí
It all comes down to money | Al final todo se reduce al dinero | it ol kams dáun tu máni
> Debatís sobre cerrar el centro al tráfico.
< We should ban cars from the centre. | Habría que prohibir los coches en el centro.
- That's a fair point, but there's more to it | Es un buen argumento, pero hay algo más
< Pollution is killing people. | La contaminación está matando a gente.
- Even so, we can't ignore the cost | Aun así, no podemos ignorar el coste
< Health is worth more than money. | La salud vale más que el dinero.
- We'll have to agree to disagree | Tendremos que aceptar que no opinamos igual
# Sonar natural | Coletillas, énfasis y respuestas cortas
It's lovely today, isn't it? | Hoy hace un día precioso, ¿verdad? | its lávli tudéi ísent it | La coletilla repite el auxiliar al revés.
You haven't seen it, have you? | No la has visto, ¿a que no? | iu jávent sin it jav iu
I do like it, honestly | De verdad que me gusta, en serio | ai du láik it ónestli | «Do» en afirmativa da énfasis.
So do I | Yo también | sóu du ai | Responde a una frase en presente: «I love it». —«So do I».
Neither have I | Yo tampoco | náida jav ai | Responde a «I haven't…».
Fair enough | Me parece razonable | fer ináf
I was like, seriously? | Y yo en plan: ¿en serio? | ai uós láik síriasli | Muy coloquial.
> Hablas con una compañera sobre una serie.
< You haven't seen the last episode, have you? | No has visto el último capítulo, ¿a que no?
- No, have you? | No, ¿y tú?
< No, I haven't had time. | No, no he tenido tiempo.
- Neither have I. I do like it, honestly | Yo tampoco. De verdad que me gusta, en serio
< I love the main actor. | Me encanta el protagonista.
- So do I | A mí también
# Actualidad | Comentar noticias y causas
Prices have gone up again | Los precios han vuelto a subir | práisis jav gon ap aguén
It's said to be the worst in years | Dicen que es la peor en años | its sed tu bi de uérst in iers | «Se dice que» = «it's said».
The strike led to long delays | La huelga provocó grandes retrasos | de stráik led tu long diléis
It was caused by human error | Fue causado por un error humano | it uós kosd bai jiúman éra
They're expected to resign | Se espera que dimitan | déir ekspéktid tu risáin
It remains to be seen | Está por ver | it riméins tu bi sin
According to the news, it's under control | Según las noticias, está bajo control | akórdin tu de niús its ánda kontróul | «News» es singular: the news is good.
> Comentas las noticias en el descanso.
< Did you hear about the trains? | ¿Te has enterado de lo de los trenes?
- Yes, the strike led to long delays | Sí, la huelga provocó grandes retrasos
< And prices have gone up again. | Y los precios han vuelto a subir.
- It's said to be the worst in years | Dicen que es la peor en años
< Will the minister resign? | ¿Dimitirá el ministro?
- It remains to be seen | Está por ver

== u10 | B2 | Vida profesional
# Negociar | Pedir condiciones y llegar a un acuerdo
Is there any room for negotiation? | ¿Hay margen para negociar? | is der éni rum for nigoushiéishon
What did you have in mind? | ¿En qué había pensado? | uót did iu jav in máind
I was hoping for something closer to forty | Esperaba algo más cerca de cuarenta | ai uós jóupin for sámzin klóusa tu fórti | El pasado continuo suaviza la petición.
We could meet halfway | Podríamos quedar en un punto intermedio | uí kud mit jafuéi
As long as it's in writing | Siempre que sea por escrito | as long as its in ráitin
I'd need to think it over | Tendría que pensármelo | aid nid tu zink it óuva
You've got a deal | Trato hecho | iuv got a dil
> Negocias tu sueldo.
< We can offer thirty-five. | Podemos ofrecer treinta y cinco.
- Is there any room for negotiation? | ¿Hay margen para negociar?
< What did you have in mind? | ¿En qué había pensado?
- I was hoping for something closer to forty | Esperaba algo más cerca de cuarenta
< Thirty-eight, and one day from home. | Treinta y ocho, y un día en casa.
- As long as it's in writing, you've got a deal | Siempre que sea por escrito, trato hecho
# Presentar | Exponer un tema con orden
I'd like to start with a question | Me gustaría empezar con una pregunta | aid láik tu start uíz a kuéschon
As you can see from this chart | Como pueden ver en este gráfico | as iu kan si from dis chart
Let's move on to the next point | Pasemos al siguiente punto | lets muv on tu de nekst póint
I'll come back to that later | Volveré sobre eso más adelante | ail kam bak tu dat léita
To sum up, sales have doubled | En resumen, las ventas se han duplicado | tu sam ap séils jav dábold
What I mean is that we need time | Lo que quiero decir es que necesitamos tiempo | uót ai min is dat uí nid táim
Feel free to interrupt me | Interrumpidme sin problema | fil fri tu interápt mi
> Presentas resultados a tu equipo.
- I'd like to start with a question. Feel free to interrupt me | Me gustaría empezar con una pregunta. Interrumpidme sin problema
< Great. Go ahead. | Estupendo. Adelante.
- As you can see from this chart, sales have doubled | Como podéis ver en este gráfico, las ventas se han duplicado
< And the costs? | ¿Y los costes?
- I'll come back to that later. Let's move on to the next point | Volveré sobre eso más adelante. Pasemos al siguiente punto
# Resolver conflictos | Aclarar malentendidos
I think there's been a misunderstanding | Creo que ha habido un malentendido | ai zink ders bin a misanderstándin
That's not what I meant | No es eso lo que quería decir | dats not uót ai ment
I should have told you sooner | Debería habértelo dicho antes | ai shud jav tóuld iu súna | «Should have» + participio: reproche o arrepentimiento.
Let's clear the air | Aclaremos las cosas | lets klíer di er | Literalmente, «limpiar el aire».
I felt left out | Me sentí excluido | ai felt left áut
From now on, let's keep in touch | A partir de ahora, mantengamos el contacto | from náu on lets kip in tach
No hard feelings? | ¿Sin rencores? | nóu jard fílins
> Un compañero está molesto contigo.
< You decided without me. | Decidiste sin mí.
- I think there's been a misunderstanding. That's not what I meant | Creo que ha habido un malentendido. No es eso lo que quería decir
< I felt left out. | Me sentí excluido.
- I should have told you sooner | Debería habértelo dicho antes
< Thanks for saying that. | Gracias por decirlo.
- No hard feelings? | ¿Sin rencores?

== u11 | A0 | Cosas de cada día
# Preguntas básicas | Preguntar qué, quién, dónde y cuándo
What's this? | ¿Qué es esto? | uóts dis
Who's that? | ¿Quién es ese? | jus dat | La w de «who» no suena.
Where do you live? | ¿Dónde vives? | uér du iu liv
When is your birthday? | ¿Cuándo es tu cumpleaños? | uén is ior bérzdei
Why not? | ¿Por qué no? | uái not
Because I'm busy | Porque estoy ocupado | bikós aim bísi | «Why» pregunta y «because» responde.
What time is it? | ¿Qué hora es? | uót táim is it
> Un niño te hace muchas preguntas.
< What's your name? Where do you live? | ¿Cómo te llamas? ¿Dónde vives?
- I'm Ana. I live in London | Soy Ana. Vivo en Londres
< Who's that? | ¿Quién es ese?
- That's my brother | Es mi hermano
< Can you play with me? | ¿Puedes jugar conmigo?
- Not now, because I'm busy | Ahora no, porque estoy ocupada
# Hambre y sed | Decir qué te apetece
I'm hungry | Tengo hambre | aim jángri | Hambre, sed, frío y calor van con «be», no con «have».
I'm thirsty | Tengo sed | aim zérsti
Would you like some tea? | ¿Quieres un té? | uúd iu láik sam ti | Para ofrecer algo.
Yes, please | Sí, por favor | iés plis | Acepta con «please», no con «thanks».
No, thank you | No, gracias | nóu zank iu
I don't eat meat | No como carne | ai dóunt it mit
It's delicious | Está buenísimo | its dilíshas
> Estás en casa de una amiga.
< Are you hungry? | ¿Tienes hambre?
- Yes, I'm hungry, but I don't eat meat | Sí, tengo hambre, pero no como carne
< No problem, it's cheese. Would you like some tea? | No pasa nada, es queso. ¿Quieres un té?
- Yes, please | Sí, por favor
< Is it good? | ¿Está bueno?
- It's delicious | Está buenísimo
# Colores y tamaños | Describir cosas sencillas
It's a red car | Es un coche rojo | its a red kar | El color va delante del nombre.
The house is big | La casa es grande | de jáus is big
I want the small one | Quiero el pequeño | ai uónt de smol uán | «One» sustituye al nombre.
My bag is black | Mi bolso es negro | mai bag is blak
What colour is it? | ¿De qué color es? | uót kála is it
Two blue shirts | Dos camisas azules | tu blu sherts | El adjetivo nunca lleva -s de plural.
> Has perdido la mochila.
< What colour is it? | ¿De qué color es?
- My bag is black | Mi bolso es negro
< Is it big? | ¿Es grande?
- No, it's small | No, es pequeño
< Is this the one? | ¿Es este?
- Yes! Thank you | ¡Sí! Gracias

== u12 | A0 | Tu mundo
# La familia | Presentar a los tuyos
This is my mother | Esta es mi madre | dis is mai máda
He's my brother | Es mi hermano | jis mai bráda | «He» para él, «she» para ella: no lo omitas.
She's my sister | Es mi hermana | shis mai sísta
I have a son and a daughter | Tengo un hijo y una hija | ai jav a san and a dóta | La gh de «daughter» no suena.
Are you married? | ¿Estás casado? | ar iu márid
Her name's Marta | Ella se llama Marta | jer néims márta | «Her» es de ella; «his», de él.
His name's Leo | Él se llama Leo | jis néims líou
> Enseñas una foto en el móvil.
< Who's this? | ¿Quién es esta?
- This is my mother | Esta es mi madre
< And the boy? | ¿Y el chico?
- He's my brother. His name's Leo | Es mi hermano. Se llama Leo
< Do you have children? | ¿Tienes hijos?
- Yes, I have a son and a daughter | Sí, tengo un hijo y una hija
# El tiempo | Hablar del tiempo que hace
It's cold today | Hoy hace frío | its kóuld tudéi | El tiempo se dice con «it's».
It's raining | Está lloviendo | its réinin
It's sunny and warm | Hace sol y calor | its sáni and uórm
It's very windy | Hace mucho viento | its véri uíndi
What's the weather like? | ¿Qué tiempo hace? | uóts de uéda láik
Take an umbrella | Lleva un paraguas | téik an ambréla
> Vas a salir de casa.
- What's the weather like? | ¿Qué tiempo hace?
< It's raining. | Está lloviendo.
- Again? Is it cold? | ¿Otra vez? ¿Hace frío?
< Yes. Take an umbrella! | Sí. ¡Lleva un paraguas!
- Thanks! | ¡Gracias!
# Cómo te sientes | Decir cómo estás
How are you? | ¿Cómo estás? | jáu ar iu | Es casi un saludo: responde breve y devuelve la pregunta.
I'm fine, thanks | Estoy bien, gracias | aim fáin zanks
I'm very tired | Estoy muy cansado | aim véri táiad
Are you OK? | ¿Estás bien? | ar iu oukéi
I'm a bit sad | Estoy un poco triste | aim a bit sad
I'm so happy! | ¡Qué contento estoy! | aim sóu jápi
Not bad | No estoy mal | not bad | En inglés británico, suele querer decir «bastante bien».
> Te cruzas con un compañero.
< Hi! How are you? | ¡Hola! ¿Cómo estás?
- I'm fine, thanks. And you? | Estoy bien, gracias. ¿Y tú?
< Not bad. Are you OK? You look tired. | No estoy mal. ¿Estás bien? Pareces cansado.
- Yes, I'm very tired | Sí, estoy muy cansado
< Go home and sleep! | ¡Vete a casa a dormir!
- Good idea! | ¡Buena idea!

== u13 | A1 | Mi gente y yo
# Describir personas | Decir cómo es alguien
She's tall and thin | Es alta y delgada | shis tol and zin
He has short hair | Tiene el pelo corto | ji jas short jer | «Hair» es singular y sin artículo.
What's he like? | ¿Cómo es él? | uóts ji láik | Pregunta por el carácter; «how is he?», por la salud.
He's really funny | Es muy gracioso | jis ríli fáni
She looks like her father | Se parece a su padre | shi luks láik jer fáda
He's wearing a blue jacket | Lleva una chaqueta azul | jis uérin a blu dyáket
She's older than me | Es mayor que yo | shis óulda dan mi
> Una amiga te presentará a alguien.
< You have to meet my cousin! | ¡Tienes que conocer a mi primo!
- What's he like? | ¿Cómo es él?
< He's really funny. He's tall and has short hair. | Es muy gracioso. Es alto y tiene el pelo corto.
- Is he older than you? | ¿Es mayor que tú?
< Yes, he's thirty. Look, he's wearing a blue jacket! | Sí, tiene treinta. ¡Mira, lleva una chaqueta azul!
- Oh, he looks like you! | ¡Anda, se parece a ti!
# Tiempo libre | Hablar de aficiones
What do you do in your free time? | ¿Qué haces en tu tiempo libre? | uót du iu du in ior fri táim
I play the guitar | Toco la guitarra | ai pléi de guitár | «Play» sirve para tocar y para jugar.
I go swimming on Sundays | Voy a nadar los domingos | ai góu suímin on sándeis
I can't dance at all | No sé bailar nada | ai kant dans at ol | Saber hacer algo es «can», no «know».
Do you want to come with me? | ¿Quieres venir conmigo? | du iu uónt tu kam uíz mi
How often do you train? | ¿Cada cuánto entrenas? | jáu ófen du iu tréin
Twice a week | Dos veces por semana | tuáis a uík | «Una vez» es «once».
> Conoces a alguien en clase.
< What do you do in your free time? | ¿Qué haces en tu tiempo libre?
- I play the guitar. And you? | Toco la guitarra. ¿Y tú?
< I play tennis. | Juego al tenis.
- How often do you train? | ¿Cada cuánto entrenas?
< Twice a week. Do you want to come with me? | Dos veces por semana. ¿Quieres venir conmigo?
- Yes, I'd love to! | ¡Sí, me encantaría!
# Invitar a casa | Recibir a alguien y ser buen invitado
Come in, please | Pasa, por favor | kam in plis
Make yourself at home | Estás en tu casa | méik iorsélf at jóum
Can I get you a drink? | ¿Te traigo algo de beber? | kan ai guet iu a drink
I've brought some wine | He traído vino | aiv brot sam uáin
You have a lovely house | Tienes una casa preciosa | iu jav a lávli jáus
Help yourself to some cake | Sírvete tarta | jelp iorsélf tu sam kéik
Thanks for having me | Gracias por invitarme | zanks for jávin mi
> Llegas a cenar a casa de un amigo.
< Hello! Come in, please. | ¡Hola! Pasa, por favor.
- Thanks for having me. I've brought some wine | Gracias por invitarme. He traído vino
< Oh, lovely! Make yourself at home. | ¡Ay, qué bien! Estás en tu casa.
- You have a lovely house | Tienes una casa preciosa
< Thank you! Can I get you a drink? | ¡Gracias! ¿Te traigo algo de beber?
- Yes, please | Sí, por favor

== u14 | A1 | Fuera de casa
# En el restaurante | Reservar, pedir y pagar
A table for two, please | Una mesa para dos, por favor | a téibol for tu plis
I have a booking for eight o'clock | Tengo una reserva para las ocho | ai jav a búkin for éit oklók
Are you ready to order? | ¿Ya saben qué van a pedir? | ar iu rédi tu órda
I'll have the soup | Tomaré la sopa | ail jav de sup | Para pedir se usa «have», no «take».
Is there any fish in it? | ¿Lleva pescado? | is der éni fish in it
I'm allergic to nuts | Soy alérgico a los frutos secos | aim alérdyik tu nats
Could we have the bill, please? | ¿Nos trae la cuenta, por favor? | kud uí jav de bil plis
> Cenas fuera con una amiga.
- A table for two, please. I have a booking for eight o'clock | Una mesa para dos, por favor. Tengo una reserva para las ocho
< This way, please. Are you ready to order? | Por aquí, por favor. ¿Ya saben qué van a pedir?
- I'll have the soup. Is there any fish in it? | Tomaré la sopa. ¿Lleva pescado?
< No, only vegetables. | No, solo verduras.
- Perfect. Could we have the bill, please? | Perfecto. ¿Nos trae la cuenta, por favor?
# En el hotel | Alojarte y resolver lo básico
I've booked a double room | He reservado una habitación doble | aiv bukt a dábol rum
What time is breakfast? | ¿A qué hora es el desayuno? | uót táim is brékfast
Is wifi included? | ¿Está incluido el wifi? | is uáifai inklúdid
The heating doesn't work | La calefacción no funciona | de jítin dásent uérk
Can I leave my luggage here? | ¿Puedo dejar aquí el equipaje? | kan ai liiv mai láguich jíer | «Luggage» no tiene plural.
Which floor is it on? | ¿En qué piso está? | uích flor is it on | En el Reino Unido, «first floor» es el primero, como en España.
We're checking out tomorrow | Nos vamos del hotel mañana | uír chékin áut tumórou
> Llegas a la recepción.
- Hello, I've booked a double room | Hola, he reservado una habitación doble
< Welcome! Room twelve. | ¡Bienvenido! Habitación doce.
- Which floor is it on? | ¿En qué piso está?
< The second. Here's your key. | En el segundo. Aquí tiene la llave.
- What time is breakfast? | ¿A qué hora es el desayuno?
< From seven to ten. | De siete a diez.
# En tren y en bus | Viajar sin perderte
Does this bus go to the centre? | ¿Este autobús va al centro? | das dis bas góu tu de sénta
Where do I change trains? | ¿Dónde hago transbordo? | uér du ai chéinch tréins
Is this seat taken? | ¿Está ocupado este asiento? | is dis sit téiken
The train's delayed | El tren va con retraso | de tréins diléid
I missed the bus | He perdido el autobús | ai mist de bas | Perder un transporte es «miss»; un objeto, «lose».
Get off at the next stop | Bájate en la próxima parada | guet of at de nekst stop
Mind the gap | Cuidado con el hueco | máind de gap | El aviso más famoso del metro de Londres.
> Subes a un autobús.
- Does this bus go to the centre? | ¿Este autobús va al centro?
< Yes, it does. | Sí.
- Is this seat taken? | ¿Está ocupado este asiento?
< No, sit down. Where are you going? | No, siéntate. ¿Adónde vas?
- To the museum | Al museo
< Then get off at the next stop. | Entonces bájate en la próxima parada.

== u15 | A2 | Vida social
# Un cumpleaños | Felicitar y charlar en una fiesta
Happy birthday! | ¡Feliz cumpleaños! | jápi bérzdei
I've got something for you | Tengo algo para ti | aiv got sámzin for iu | «I've got» es lo mismo que «I have».
You shouldn't have! | ¡No tenías que haberte molestado! | iu shúdent jav
How do you know each other? | ¿De qué os conocéis? | jáu du iu nóu ich óda | «Each other» es el uno al otro.
We met at university | Nos conocimos en la universidad | uí met at iunivérsiti | «Meet» es conocer por primera vez.
Are you having a good time? | ¿Te lo estás pasando bien? | ar iu jávin a gud táim
I'd better get going | Debería irme ya | aid béta guet góuin
> Fiesta en casa de Tom.
- Happy birthday! I've got something for you | ¡Feliz cumpleaños! Tengo algo para ti
< You shouldn't have! This is my friend Lucy. | ¡No tenías que haberte molestado! Esta es mi amiga Lucy.
- Nice to meet you. How do you know each other? | Encantada. ¿De qué os conocéis?
< We met at university. | Nos conocimos en la universidad.
- Great party! But I'd better get going | ¡Qué fiesta! Pero debería irme ya
# Comparar | Decir qué es mejor, igual o peor
It's cheaper than the other one | Es más barato que el otro | its chípa dan di óda uán | Adjetivo corto: -er. Nunca «more cheap».
This one's more comfortable | Este es más cómodo | dis uáns mor kámftabol | Adjetivo largo: more.
It's the best pizza in town | Es la mejor pizza de la ciudad | its de best pítsa in táun | Tras un superlativo, los lugares van con «in», no con «of».
It's not as good as before | No es tan bueno como antes | its not as gud as bifór
Which do you prefer? | ¿Cuál prefieres? | uích du iu prifér
I'd rather stay here | Prefiero quedarme aquí | aid ráda stéi jíer | Con «would rather», el verbo va sin «to».
They're exactly the same | Son exactamente iguales | déir iksáktli de séim
> Elegís restaurante.
< Shall we go to Mario's or Luigi's? | ¿Vamos al de Mario o al de Luigi?
- Which do you prefer? | ¿Cuál prefieres?
< Mario's. It's the best pizza in town. | El de Mario. Es la mejor pizza de la ciudad.
- It's not as good as before. Luigi's is cheaper | No es tan buena como antes. El de Luigi es más barato
< Or we can cook at home. | O podemos cocinar en casa.
- Yes, I'd rather stay here | Sí, prefiero quedarme aquí
# Los vecinos | Presentarte y pedir favores
I've just moved in next door | Acabo de mudarme al lado | aiv dyast muvd in nekst dor
Could you do me a favour? | ¿Me harías un favor? | kud iu du mi a féiva | Hacer un favor es «do», no «make».
Could you water my plants? | ¿Me regarías las plantas? | kud iu uóta mai plants
When do they collect the rubbish? | ¿Cuándo recogen la basura? | uén du déi kolékt de rábish
Can I borrow your ladder? | ¿Me prestas la escalera? | kan ai bórou ior láda | «Borrow» es tomar prestado; «lend», prestar.
Let me know if you need anything | Avísame si necesitas algo | let mi nóu if iu nid énizin
That's very kind of you | Es muy amable por tu parte | dats véri káind of iu
> Llamas a la puerta de tu vecino.
- Hello! I've just moved in next door | ¡Hola! Acabo de mudarme al lado
< Welcome! Let me know if you need anything. | ¡Bienvenida! Avísame si necesitas algo.
- That's very kind of you. Can I borrow your ladder? | Es muy amable por tu parte. ¿Me prestas la escalera?
< Of course. Here you are. | Claro. Aquí tienes.
- When do they collect the rubbish? | ¿Cuándo recogen la basura?
< On Tuesdays. | Los martes.

== u16 | A2 | Resolver problemas
# Banco y correo | Abrir una cuenta y enviar un paquete
I'd like to open an account | Quisiera abrir una cuenta | aid láik tu óupen an akáunt
Is there a monthly fee? | ¿Tiene comisión mensual? | is der a mánzli fi
I've lost my bank card | He perdido la tarjeta del banco | aiv lost mai bank kard
I want to send this parcel to Spain | Quiero enviar este paquete a España | ai uónt tu send dis pársol tu spéin
When will it arrive? | ¿Cuándo llegará? | uén uíl it aráiv
Could you block it, please? | ¿Puede bloquearla, por favor? | kud iu blok it plis
I haven't received anything yet | Todavía no he recibido nada | ai jávent risívd énizin iet | «Yet» va al final, en negativas y preguntas.
> Llamas al banco con prisa.
- Hello, I've lost my bank card | Hola, he perdido la tarjeta del banco
< I'm sorry to hear that. When? | Lo siento. ¿Cuándo?
- This morning. Could you block it, please? | Esta mañana. ¿Puede bloquearla, por favor?
< Done. We'll send you a new one. | Hecho. Le enviaremos una nueva.
- When will it arrive? | ¿Cuándo llegará?
< In three to five days. | En tres a cinco días.
# En la farmacia | Explicar síntomas y entender la dosis
Do you have anything for a cough? | ¿Tiene algo para la tos? | du iu jav énizin for a kof | «Cough» suena «kof».
I've got a sore throat | Me duele la garganta | aiv got a sor zróut
How often should I take it? | ¿Cada cuánto debo tomarlo? | jáu ófen shud ai téik it
Three times a day after meals | Tres veces al día después de las comidas | zri táims a déi áfta mils
Does it make you sleepy? | ¿Da sueño? | das it méik iu slípi
I've got a cold | Estoy resfriado | aiv got a kóuld | Falso amigo clásico: «constipated» es estreñido.
I feel much better now | Ya me siento mucho mejor | ai fil mach béta náu
> En la farmacia del barrio.
- I've got a sore throat. Do you have anything for a cough? | Me duele la garganta. ¿Tiene algo para la tos?
< Try this syrup. | Pruebe este jarabe.
- How often should I take it? | ¿Cada cuánto debo tomarlo?
< Three times a day after meals. | Tres veces al día después de las comidas.
- Does it make you sleepy? | ¿Da sueño?
< A little. Don't drive. | Un poco. No conduzca.
# Averías | Avisar de que algo no va
The washing machine's broken | La lavadora está rota | de uóshin mashíns bróuken
There's no hot water | No hay agua caliente | ders nóu jot uóta
Can someone come and fix it? | ¿Puede venir alguien a arreglarlo? | kan sámuan kam and fiks it
The tap's been leaking for days | El grifo lleva días goteando | de taps bin líkin for déis
What time will you be here? | ¿A qué hora vendrán? | uót táim uíl iu bi jíer
I've tried turning it off and on | He probado a apagarlo y encenderlo | aiv tráid térnin it of and on | «Try» + -ing: probar algo a ver si funciona.
It's urgent | Es urgente | its érdyent
> Llamas al casero.
- Hello, there's no hot water | Hola, no hay agua caliente
< Have you checked the boiler? | ¿Ha mirado la caldera?
- Yes. I've tried turning it off and on | Sí. He probado a apagarla y encenderla
< I'll send a plumber. | Enviaré a un fontanero.
- It's urgent. What time will you be here? | Es urgente. ¿A qué hora vendrán?
< Before six. | Antes de las seis.

== u17 | B1 | Relaciones y emociones
# Emociones | Hablar de lo que sientes
I'm really proud of you | Estoy muy orgulloso de ti | aim ríli práud of iu
I'm worried about the exam | Me preocupa el examen | aim uórid abáut di iksám
It makes me angry | Me da rabia | it méiks mi ángri
I'm embarrassed about what I said | Me da vergüenza lo que dije | aim imbárast abáut uót ai sed | «Embarrassed» no es embarazada: eso es «pregnant».
I miss my family | Echo de menos a mi familia | ai mis mai fámili | Sin «a» y sin «of».
I can't stop thinking about it | No puedo dejar de pensar en ello | ai kant stop zínkin abáut it
Cheer up! | ¡Anímate! | chíer ap
> Una amiga te nota rara.
< Is everything all right? | ¿Va todo bien?
- I'm worried about the exam. I can't stop thinking about it | Me preocupa el examen. No puedo dejar de pensar en ello
< You've studied so much. I'm really proud of you. | Has estudiado muchísimo. Estoy muy orgullosa de ti.
- Thanks. And I miss my family | Gracias. Y echo de menos a mi familia
< Cheer up! Let's go out tonight. | ¡Anímate! Salgamos esta noche.
- You're right | Tienes razón
# Pedir perdón | Disculparte y arreglar las cosas
I'm so sorry I'm late | Siento muchísimo llegar tarde | aim sóu sóri aim léit
I didn't mean to hurt you | No quería hacerte daño | ai dídent min tu jert iu
It was my fault | Fue culpa mía | it uós mai folt
I shouldn't have said that | No debería haber dicho eso | ai shúdent jav sed dat
How can I make it up to you? | ¿Cómo puedo compensarte? | jáu kan ai méik it ap tu iu
Don't worry about it | No te preocupes por eso | dóunt uóri abáut it
I promise I'll call next time | Te prometo que llamaré la próxima vez | ai prómis ail kol nekst táim
> Llegas una hora tarde.
- I'm so sorry I'm late. It was my fault | Siento muchísimo llegar tarde. Fue culpa mía
< I waited for an hour! | ¡He esperado una hora!
- How can I make it up to you? | ¿Cómo puedo compensarte?
< You can pay for dinner! | ¡Puedes pagar la cena!
- Deal. I promise I'll call next time | Trato hecho. Te prometo que llamaré la próxima vez
< Don't worry about it. | No te preocupes.
# Contar lo que otros dicen | Transmitir mensajes y rumores
She said she was busy | Dijo que estaba ocupada | shi sed shi uós bísi | Al contarlo, el verbo da un paso atrás: is → was.
He told me he'd be late | Me dijo que llegaría tarde | ji tóuld mi jid bi léit | «Tell» + persona; «say» sin persona.
They asked me where I lived | Me preguntaron dónde vivía | déi askt mi uér ai livd | Sin inversión: nunca «where did I live».
She asked me to call you | Me pidió que te llamara | shi askt mi tu kol iu | «Pedir que» se dice con «to».
Apparently, they broke up | Por lo visto, han roto | apárentli déi bróuk ap
I heard he got the job | He oído que le han dado el trabajo | ai jerd ji got de dyob
Who told you that? | ¿Quién te ha dicho eso? | ju tóuld iu dat
> Hablas de un amigo común.
< Is Mark coming tonight? | ¿Viene Mark esta noche?
- He told me he'd be late | Me dijo que llegaría tarde
< And Sarah? | ¿Y Sarah?
- She said she was busy. Apparently, they broke up | Dijo que estaba ocupada. Por lo visto, han roto
< No! Who told you that? | ¡No! ¿Quién te ha dicho eso?
- Lucy. She asked me to call you | Lucy. Me pidió que te llamara

== u18 | B1 | Vivir allí de verdad
# Cartas y papeles | Entender y responder a la administración
I'm writing about your letter | Le escribo por su carta | aim ráitin abáut ior léta
The deadline is next Friday | El plazo acaba el próximo viernes | de dédlain is nekst fráidei
I've attached a copy | Adjunto una copia | aiv atácht a kópi
I haven't heard back from you | No he tenido respuesta suya | ai jávent jerd bak from iu
Could you confirm in writing? | ¿Podría confirmarlo por escrito? | kud iu konférm in ráitin
I'm entitled to a refund | Tengo derecho a un reembolso | aim intáitold tu a rífand
Please let me know as soon as possible | Infórmeme lo antes posible, por favor | plis let mi nóu as sun as pósibol
> Llamas al ayuntamiento por un impuesto.
- I'm writing… sorry, I'm calling about your letter | Le escribo… perdón, le llamo por su carta
< One moment. What's the reference number? | Un momento. ¿Cuál es el número de referencia?
- Four, six, two. I think I'm entitled to a refund | Cuatro, seis, dos. Creo que tengo derecho a un reembolso
< You're right. Please send us the receipt. | Tiene razón. Envíenos el recibo, por favor.
- Of course. Could you confirm in writing? | Por supuesto. ¿Podría confirmarlo por escrito?
< Yes. The deadline is next Friday. | Sí. El plazo acaba el próximo viernes.
# Hijos y colegio | Hablar con la guardería y el colegio
My daughter's starting school in September | Mi hija empieza el colegio en septiembre | mai dótas stártin skul in septémba
He's ill, so he's staying at home | Está enfermo, así que se queda en casa | jis il sóu jis stéiin at jóum
How is she getting on? | ¿Qué tal le va a ella? | jáu is shi guétin on
Who picks him up today? | ¿Quién lo recoge hoy? | ju piks jim ap tudéi | «Who» como sujeto: sin «does».
He's being bullied | Le están haciendo acoso | jis bíin búlid
She gets on well with her classmates | Se lleva bien con sus compañeros | shi guets on uél uíz jer klásmeits
What does she need to bring? | ¿Qué tiene que llevar ella? | uót das shi nid tu bring
> Reunión con la profesora.
- How is she getting on? | ¿Qué tal le va?
< Very well. She gets on well with her classmates. | Muy bien. Se lleva bien con sus compañeros.
- I'm glad. What does she need to bring for the trip? | Me alegro. ¿Qué tiene que llevar a la excursión?
< Just lunch and a coat. | Solo la comida y un abrigo.
- And her brother? He's ill, so he's staying at home | ¿Y su hermano? Está enfermo, así que se queda en casa
< No problem. I hope he feels better soon. | No pasa nada. Espero que se mejore pronto.
# Que te entiendan de verdad | Mantener la conversación en inglés
Please correct me if I'm wrong | Corrígeme si me equivoco, por favor | plis korékt mi if aim rong
Could we keep speaking English? | ¿Podemos seguir hablando en inglés? | kud uí kip spíkin ínglish | «Keep» + -ing: seguir haciendo algo.
I can't find the right word | No encuentro la palabra adecuada | ai kant fáind de ráit uérd
What's another word for that? | ¿De qué otra forma se dice eso? | uóts anóda uérd for dat
Does that sound natural? | ¿Suena natural? | das dat sáund náchural
Did I pronounce it right? | ¿Lo he pronunciado bien? | did ai pronáuns it ráit
It's on the tip of my tongue | Lo tengo en la punta de la lengua | its on de tip of mai tang | «Tongue» suena «tang».
> Practicas con una amiga inglesa que sabe español.
< Would you rather speak Spanish? | ¿Prefieres hablar en español?
- Could we keep speaking English? Please correct me if I'm wrong | ¿Podemos seguir hablando en inglés? Corrígeme si me equivoco, por favor
< Of course! So, what did you buy? | ¡Claro! Bueno, ¿qué compraste?
- A… it's on the tip of my tongue. I can't find the right word | Un… lo tengo en la punta de la lengua. No encuentro la palabra adecuada
< A lamp? | ¿Una lámpara?
- Yes! Did I pronounce it right? | ¡Sí! ¿Lo he pronunciado bien?

== u19 | B2 | Expresiones y registro
# Expresiones hechas | Usar frases hechas con naturalidad
It's not my cup of tea | No es lo mío | its not mai kap of ti | Literalmente, «no es mi taza de té».
Let's call it a day | Dejémoslo por hoy | lets kol it a déi
I'm feeling under the weather | Estoy algo pachucho | aim fílin ánda de uéda
It cost an arm and a leg | Costó un ojo de la cara | it kost an arm and a leg
You've hit the nail on the head | Has dado en el clavo | iuv jit de néil on de jed
Better late than never | Más vale tarde que nunca | béta léit dan néva
We're in the same boat | Estamos en el mismo barco | uír in de séim bóut
> Final de una jornada larga.
< This report is endless. | Este informe no se acaba nunca.
- Let's call it a day. I'm feeling under the weather | Dejémoslo por hoy. Estoy algo pachucho
< The real problem is the software. | El verdadero problema es el programa.
- You've hit the nail on the head. It cost an arm and a leg | Has dado en el clavo. Costó un ojo de la cara
< And nobody can use it! | ¡Y nadie sabe usarlo!
- We're in the same boat | Estamos en el mismo barco
# Hablar formal | Escribir y hablar con distancia
I would be grateful if you could reply | Le agradecería que me respondiera | ai uúd bi gréitful if iu kud riplái
I regret to inform you | Lamento comunicarle | ai rigrét tu infórm iu
With regard to your enquiry | En relación con su consulta | uíz rigárd tu ior inkuáiari
Please do not hesitate to contact us | No dude en ponerse en contacto con nosotros | plis du not jésiteit tu kóntakt as | En estilo formal no se contrae: «do not».
We apologise for any inconvenience | Disculpen las molestias | uí apólodyais for éni inkonvíniens
I look forward to hearing from you | Quedo a la espera de su respuesta | ai luk fóruard tu jíerin from iu | «To» + -ing: aquí «to» es preposición.
Yours sincerely | Atentamente | iors sinsíerli | Si empezaste con el apellido. Con «Dear Sir», «Yours faithfully».
> Dictas un correo con ayuda de una compañera.
< How shall we begin? | ¿Cómo empezamos?
- With regard to your enquiry… | En relación con su consulta…
< Good. And the bad news? | Bien. ¿Y la mala noticia?
- I regret to inform you… We apologise for any inconvenience | Lamento comunicarle… Disculpen las molestias
< And at the end? | ¿Y al final?
- I look forward to hearing from you. Yours sincerely | Quedo a la espera de su respuesta. Atentamente
# Reaccionar | Contestar como un nativo
You must be joking! | ¡Estarás de broma! | iu mast bi dyóukin | «Must» también expresa casi certeza.
No way! | ¡Anda ya! | nóu uéi
I couldn't agree more | No podría estar más de acuerdo | ai kúdent agrí mor
Tell me about it | Dímelo a mí | tel mi abáut it | No te piden que cuentes nada.
What a shame! | ¡Qué pena! | uót a shéim | «Qué» + nombre: «what a». Con adjetivo, «how».
Good for you! | ¡Me alegro por ti! | gud for iu
You've got to be kidding | Me estás tomando el pelo | iuv got tu bi kídin
> Un amigo te cuenta novedades.
< I won the lottery! | ¡Me ha tocado la lotería!
- No way! You must be joking! | ¡Anda ya! ¡Estarás de broma!
< It's true! Ten pounds! | ¡Es verdad! ¡Diez libras!
- Good for you! | ¡Me alegro por ti!
< But rent is so expensive… | Pero el alquiler está tan caro…
- Tell me about it | Dímelo a mí

== u20 | B2 | Temas de fondo
# Choque cultural | Comparar costumbres sin tópicos
It took me a while to get used to it | Tardé un tiempo en acostumbrarme | it tuk mi a uáil tu guet iúst tu it
People tend to be more reserved | La gente suele ser más reservada | pípol tend tu bi mor risérvd | «People» es plural: people are.
I was taken aback at first | Al principio me quedé descolocado | ai uós téiken abák at ferst
It's considered rude to be late | Se considera de mala educación llegar tarde | its konsíderd rud tu bi léit
We shouldn't generalise | No deberíamos generalizar | uí shúdent dyéneralais
What strikes me most is the silence | Lo que más me llama la atención es el silencio | uót stráiks mi móust is de sáilens
I feel at home in both places | Me siento en casa en los dos sitios | ai fil at jóum in bóuz pléisis
> Hablas con un periodista local.
< What surprised you about this country? | ¿Qué le sorprendió de este país?
- What strikes me most is the silence. People tend to be more reserved | Lo que más me llama la atención es el silencio. La gente suele ser más reservada
< Was it difficult for you? | ¿Le costó?
- It took me a while to get used to it, but we shouldn't generalise | Tardé un tiempo en acostumbrarme, pero no deberíamos generalizar
< And now? | ¿Y ahora?
- I feel at home in both places | Me siento en casa en los dos sitios
# Medio ambiente | Debatir sobre clima y consumo
We need to cut down on plastic | Tenemos que reducir el plástico | uí nid tu kat dáun on plástik
The sooner we act, the better | Cuanto antes actuemos, mejor | de súna uí akt de béta | «The… the…»: cuanto más, más.
Unless we change, it'll get worse | A menos que cambiemos, irá a peor | anlés uí chéinch itl guet uérs | Tras «unless», presente.
It's easier said than done | Es más fácil decirlo que hacerlo | its ísia sed dan dan
Companies should be held responsible | Las empresas deberían rendir cuentas | kámpanis shud bi jeld rispónsibol
It's a drop in the ocean | Es una gota en el océano | its a drop in di óushon
We can't afford to wait | No podemos permitirnos esperar | uí kant afórd tu uéit
> Debate sobre el clima.
< One person can't change anything. | Una sola persona no puede cambiar nada.
- It's a drop in the ocean, but we can't afford to wait | Es una gota en el océano, pero no podemos permitirnos esperar
< So what do you suggest? | ¿Y qué propones?
- We need to cut down on plastic. The sooner we act, the better | Tenemos que reducir el plástico. Cuanto antes actuemos, mejor
< And the factories? | ¿Y las fábricas?
- Companies should be held responsible | Las empresas deberían rendir cuentas
# Decisiones difíciles | Sopesar opciones y arrepentirte
I'm torn between the two | Estoy indeciso entre los dos | aim torn bituín de tu
If I'd known, I would have stayed | Si lo hubiera sabido, me habría quedado | if aid nóun ai uúd jav stéid | «If I'd known» es «if I had known».
I wish I had more time | Ojalá tuviera más tiempo | ai uísh ai jad mor táim | «Wish» + pasado: ojalá, para el presente.
I regret not going | Me arrepiento de no haber ido | ai rigrét not góuin
You can't have it both ways | No se puede tener todo | iu kant jav it bóuz uéis
Whatever you decide, I'll support you | Decidas lo que decidas, te apoyaré | uotéva iu disáid ail sapórt iu
Let me sleep on it | Déjame consultarlo con la almohada | let mi slip on it
> Te ofrecen un trabajo en otra ciudad.
< So, are you taking the job? | ¿Entonces, aceptas el trabajo?
- I'm torn between the two. I wish I had more time | Estoy indeciso entre los dos. Ojalá tuviera más tiempo
< What happened last time? | ¿Qué pasó la última vez?
- I said no, and I regret not going | Dije que no, y me arrepiento de no haber ido
< Whatever you decide, I'll support you. | Decidas lo que decidas, te apoyaré.
- Thanks. Let me sleep on it | Gracias. Déjame consultarlo con la almohada
`);

export const COURSE = weave(MAIN, VOCAB_UNITS);
export const LESSONS = lessonsOf(COURSE);
export const PHRASES = phrasesOf(LESSONS);
