import { parseWorlds } from '../lib/parse.ts';

/**
 * Un mundo por cada tipo de palabra, con cinco etapas de menos a más.
 *   == clase
 *   # Título | qué se aprende
 *   ! explicación | ejemplo en español | ejemplo en inglés
 *   inglés | español | dibujo | clase, si no es la del mundo
 *   > frase en inglés | frase en español
 *   ? pregunta | correcta | falsa | falsa
 * Cada palabra de los ejemplos lleva su clase: n nombre, d determinante, a adjetivo, v verbo, p pronombre,
 * i preposición, r adverbio, c conjunción, x interjección. «_» une palabras que van juntas.
 */
export const WORLDS = parseWorlds(`
== n
# Animales | Qué es un sustantivo
! Los sustantivos ponen nombre a todo: personas, animales, cosas y lugares. | El/d perro/n come/v pan/n . | The/d dog/n eats/v bread/n .
! En inglés los sustantivos no son ni masculinos ni femeninos. ¡Uno menos que aprender! | el/d gato/n , la/d jirafa/n | the/d cat/n , the/d giraffe/n
dog | perro | 🐶
cat | gato | 🐱
bird | pájaro | 🐦
fish | pez | 🐟
horse | caballo | 🐴
rabbit | conejo | 🐰
lion | león | 🦁
elephant | elefante | 🐘
> The/d dog/n is/v big/a . | El/d perro/n es/v grande/a .
> The/d cat/n is/v black/a . | El/d gato/n es/v negro/a .
> The/d lion/n eats/v fish/n . | El/d león/n come/v pescado/n .
> The/d bird/n sings/v . | El/d pájaro/n canta/v .
? ¿Qué hace un sustantivo? | Pone nombre a las cosas | Dice una acción | Une dos frases
? ¿Cuál de estas palabras es un sustantivo? | elefante | correr | rápido
# Personas y lugares | Nombres comunes y propios
! Los nombres propios son de alguien o algo único: Lucía, Madrid. Van con mayúscula. | Ana/n vive/v en/i Madrid/n . | Ana/n lives/v in/i Madrid/n .
! ¡Ojo! En inglés también llevan mayúscula los días, los meses y los idiomas. | el/d lunes/n , el/d inglés/n | Monday/n , English/n
boy | niño | 👦
girl | niña | 👧
teacher | profe | 👩‍🏫
doctor | médico | 👨‍⚕️
friend | amigo, amiga | 👫
city | ciudad | 🏙️
school | colegio | 🏫
park | parque | 🌳
> The/d girl/n is/v my/d friend/n . | La/d niña/n es/v mi/d amiga/n .
> The/d school/n is/v big/a . | El/d colegio/n es/v grande/a .
> The/d boy/n runs/v in/i the/d park/n . | El/d niño/n corre/v en/i el/d parque/n .
> My/d teacher/n is/v from/i London/n . | Mi/d profe/n es/v de/i Londres/n .
? ¿Cuál está bien escrito en inglés? | on Monday | on monday | on MonDay
? ¿Cuál es un nombre propio? | Sevilla | ciudad | colegio
# La merienda | Uno o muchos: el plural
! Para decir que hay más de uno usamos el plural. En inglés casi siempre se añade una s. | un/d plátano/n , dos/d plátanos/n | one/d banana/n , two/d bananas/n
! Si acaba en s, x, ch o sh, se añade es. Y también en muchas que acaban en o. | un/d tomate/n , tres/d tomates/n | one/d tomato/n , three/d tomatoes/n
apple | manzana | 🍎
banana | plátano | 🍌
egg | huevo | 🥚
sandwich | bocadillo | 🥪
tomato | tomate | 🍅
cake | tarta | 🍰
strawberry | fresa | 🍓
biscuit | galleta | 🍪
> I/p have/v two/d apples/n . | Tengo/v dos/d manzanas/n .
> The/d tomatoes/n are/v red/a . | Los/d tomates/n son/v rojos/a .
> We/p eat/v three/d sandwiches/n . | Comemos/v tres/d bocadillos/n .
> The/d cake/n is/v yummy/a . | La/d tarta/n está/v riquísima/a .
? ¿Cuál es el plural de tomato? | tomatoes | tomatos | tomato
? ¿Y el plural de egg? | eggs | egges | egg
# Plurales locos | Los que no siguen la regla
! Algunos plurales ingleses no llevan s: cambian por dentro. Hay pocos y se usan mucho. | un/d pie/n , dos/d pies/n | one/d foot/n , two/d feet/n
! Y algunos ni se inmutan: son iguales en singular y en plural. | una/d oveja/n , dos/d ovejas/n | one/d sheep/n , two/d sheep/n
men | hombres | 👨👨
women | mujeres | 👩👩
children | niños | 👧👦
feet | pies | 👣
teeth | dientes | 😁
mice | ratones | 🐭🐭
sheep | oveja, ovejas | 🐑
people | gente | 👥
> The/d children/n play/v in/i the/d park/n . | Los/d niños/n juegan/v en/i el/d parque/n .
> The/d mice/n are/v small/a . | Los/d ratones/n son/v pequeños/a .
> I/p brush/v my/d teeth/n . | Me/p cepillo/v los/d dientes/n .
> Your/d feet/n are/v big/a ! | ¡ Tus/d pies/n son/v grandes/a !
? ¿Cómo se dice «dos pies»? | two feet | two foots | two feets
? ¿Cuál es el plural de child? | children | childs | childes
# Mi familia | De quién es: la s con apóstrofo
! En español decimos «el perro de Tom». En inglés, al revés: primero el dueño. | el/d perro/n de/i Tom/n | Tom's/n dog/n
! Al dueño se le pega un apóstrofo y una s: 's. | la/d bici/n de/i mi/d hermano/n | my/d brother's/n bike/n
mother | madre | 👩
father | padre | 👨
brother | hermano | 👦
sister | hermana | 👧
grandmother | abuela | 👵
grandfather | abuelo | 👴
baby | bebé | 👶
family | familia | 👨‍👩‍👧‍👦
> My/d brother/n is/v nine/d years/n old/a . | Mi/d hermano/n tiene/v nueve/d años/n .
> My/d mother's/n car/n is/v blue/a . | El/d coche/n de/i mi/d madre/n es/v azul/a .
> The/d baby/n sleeps/v . | El/d bebé/n duerme/v .
> I/p love/v my/d family/n . | Quiero/v a/i mi/d familia/n .
? ¿Cómo se dice «el gato de Ana»? | Ana's cat | cat's Ana | the cat Ana
? ¿Quién va primero en inglés? | El dueño | La cosa | Da igual
== d
# A, an, the | Los artículos
! Los determinantes van delante del sustantivo y lo presentan. Los más famosos son los artículos. | el/d coche/n , una/d naranja/n | the/d car/n , an/d orange/n
! «The» vale para el, la, los y las. «A» es un o una, y se convierte en «an» si la palabra empieza con sonido de vocal. | un/d coche/n , un/d paraguas/n | a/d car/n , an/d umbrella/n
a | un, una | 1️⃣
an | un, una (ante vocal) | ☝️
the | el, la, los, las | 👉
car | coche | 🚗 | n
umbrella | paraguas | ☂️ | n
orange | naranja | 🍊 | n
ice cream | helado | 🍦 | n
house | casa | 🏠 | n
> I/p have/v a/d car/n . | Tengo/v un/d coche/n .
> It/p is/v an/d orange/n . | Es/v una/d naranja/n .
> The/d house/n is/v white/a . | La/d casa/n es/v blanca/a .
> I/p want/v an/d ice_cream/n . | Quiero/v un/d helado/n .
? ¿Qué va delante de umbrella? | an | a | un
? ¿Cómo se dice «los perros»? | the dogs | a dogs | thes dogs
# Este y aquel | Los demostrativos
! Los demostrativos señalan. «This» es lo que tienes cerca; «that», lo que está lejos. | este/d lápiz/n , aquel/d libro/n | this/d pencil/n , that/d book/n
! Si hay más de uno, «this» se vuelve «these» y «that» se vuelve «those». | estos/d lápices/n , aquellos/d libros/n | these/d pencils/n , those/d books/n
this | este, esta | 👇
that | ese, aquel | 👆
these | estos, estas | 👇👇
those | esos, aquellos | 👆👆
pencil | lápiz | ✏️ | n
book | libro | 📖 | n
schoolbag | mochila | 🎒 | n
scissors | tijeras | ✂️ | n
> This/d pencil/n is/v yellow/a . | Este/d lápiz/n es/v amarillo/a .
> Those/d books/n are/v old/a . | Aquellos/d libros/n son/v viejos/a .
> That/d schoolbag/n is/v heavy/a . | Esa/d mochila/n pesa/v mucho/r .
> I/p like/v these/d scissors/n . | Me/p gustan/v estas/d tijeras/n .
? Tienes un libro en la mano. ¿Qué dices? | this book | that book | those book
? ¿Cuál es el plural de that? | those | thats | these
# Mío y tuyo | Los posesivos
! Los posesivos dicen de quién es algo: mi, tu, su. | mi/d casa/n , tus/d juguetes/n | my/d house/n , your/d toys/n
! «Su» se divide en inglés: his si es de él, her si es de ella, its si es de un animal o cosa y their si es de varios. | su/d bici/n | his/d bike/n , her/d bike/n
my | mi, mis | 🙋
your | tu, vuestro | 👉
his | su, de él | 👦
her | su, de ella | 👧
its | su, de un animal o cosa | 🐾
our | nuestro, nuestra | 👨‍👩‍👧‍👦
their | su, de ellos | 👥
toy | juguete | 🧸 | n
> This/p is/v my/d house/n . | Esta/p es/v mi/d casa/n .
> Her/d dog/n is/v white/a . | El/d perro/n de/i ella/p es/v blanco/a .
> Our/d school/n is/v new/a . | Nuestro/d colegio/n es/v nuevo/a .
> His/d toys/n are/v in/i the/d box/n . | Sus/d juguetes/n están/v en/i la/d caja/n .
? «La mochila de Marta» es… | her schoolbag | his schoolbag | its schoolbag
? ¿Cambia my si hay muchos? | No, siempre es my | Sí, es mys | Sí, es mies
# Números | Contar también es determinar
! Los números también son determinantes cuando dicen cuántos hay. | doce/d huevos/n | twelve/d eggs/n
! Truco: los que acaban en ‑teen son del 13 al 19 y los que acaban en ‑ty, las decenas. | trece/d , treinta/d | thirteen/d , thirty/d
eleven | once | 11
twelve | doce | 12
thirteen | trece | 13
fifteen | quince | 15
twenty | veinte | 20
thirty | treinta | 30
fifty | cincuenta | 50
a hundred | cien | 100
> There/r are/v twelve/d eggs/n . | Hay/v doce/d huevos/n .
> I/p have/v twenty/d pencils/n . | Tengo/v veinte/d lápices/n .
> We/p need/v thirty/d chairs/n . | Necesitamos/v treinta/d sillas/n .
> My/d grandmother/n is/v seventy/d years/n old/a . | Mi/d abuela/n tiene/v setenta/d años/n .
? ¿Qué número es thirteen? | 13 | 30 | 3
? ¿Cómo se dice 50? | fifty | fifteen | five
# Cuántos hay | Algunos, muchos, todos
! Si no sabes el número exacto, usa: algunos, muchos, todos, ningún. | algunos/d caramelos/n | some/d sweets/n
! «Many» es para cosas que se cuentan. «Much», para las que no: agua, tiempo, dinero. | muchas/d galletas/n , mucha/d agua/n | many/d biscuits/n , much/d water/n
some | algunos, un poco de | 🤏
any | algún, ningún | ❔
many | muchos | 🔢
much | mucho | 💧
every | cada, todos los | 🔁
all | todos | 💯
both | los dos | ✌️
sweets | caramelos | 🍬 | n
> I/p have/v some/d sweets/n . | Tengo/v algunos/d caramelos/n .
> There/r are/v many/d children/n . | Hay/v muchos/d niños/n .
> Every/d day/n I/p read/v a/d book/n . | Cada/d día/n leo/v un/d libro/n .
> All/d dogs/n have/v teeth/n . | Todos/d los/d perros/n tienen/v dientes/n .
? ¿Qué usas con water? | much | many | both
? ¿Dónde van los determinantes? | Delante del sustantivo | Detrás del sustantivo | Al final de la frase
== a
# Colores | El adjetivo va delante
! Los adjetivos dicen cómo son las cosas. En español suelen ir detrás del sustantivo; en inglés, ¡siempre delante! | un/d coche/n rojo/a | a/d red/a car/n
! Y en inglés no cambian nunca: ni masculino ni femenino, ni singular ni plural. | gatos/n negros/a | black/a cats/n
red | rojo | 🔴
blue | azul | 🔵
green | verde | 🍀
yellow | amarillo | 🌕
black | negro | ⚫
white | blanco | ⚪
pink | rosa | 🌸
brown | marrón | 🐻
> I/p have/v a/d red/a car/n . | Tengo/v un/d coche/n rojo/a .
> The/d black/a cat/n sleeps/v . | El/d gato/n negro/a duerme/v .
> I/p like/v green/a apples/n . | Me/p gustan/v las/d manzanas/n verdes/a .
> She/p has/v a/d pink/a schoolbag/n . | Ella/p tiene/v una/d mochila/n rosa/a .
? ¿Cómo se dice «una casa blanca»? | a white house | a house white | a whites house
? «Coches azules» es… | blue cars | blues cars | cars blues
# Grandes y pequeños | Describir tamaños
! Puedes usar un adjetivo detrás del verbo ser, igual que en español. | El/d elefante/n es/v grande/a . | The/d elephant/n is/v big/a .
! Si hay dos adjetivos, primero el tamaño y después el color. | un/d perro/n grande/a y/c marrón/a | a/d big/a brown/a dog/n
big | grande | 🐘
small | pequeño | 🐜
tall | alto | 🦒
long | largo | 🐍
fast | rápido | 🚀
slow | lento | 🐢
strong | fuerte | 💪
heavy | pesado | 🏋️
> The/d giraffe/n is/v tall/a . | La/d jirafa/n es/v alta/a .
> I/p have/v a/d big/a brown/a dog/n . | Tengo/v un/d perro/n grande/a y/c marrón/a .
> The/d snake/n is/v long/a . | La/d serpiente/n es/v larga/a .
> My/d father/n is/v strong/a . | Mi/d padre/n es/v fuerte/a .
? ¿Cuál está bien? | a small red ball | a red small ball | a ball small red
? ¿Qué animal es slow? | La tortuga | El guepardo | El caballo
# Cómo te sientes | Emociones
! Los adjetivos también cuentan cómo estás. | Estoy/v contento/a . | I/p am/v happy/a .
! ¡Cuidado! En español «tienes» hambre. En inglés «estás» hambriento. | Tengo/v hambre/n . | I/p am/v hungry/a .
happy | contento | 😀
sad | triste | 😢
angry | enfadado | 😠
tired | cansado | 😴
hungry | con hambre | 🍽️
thirsty | con sed | 🥤
scared | asustado | 😱
bored | aburrido | 😑
> I/p am/v hungry/a . | Tengo/v hambre/n .
> The/d baby/n is/v tired/a . | El/d bebé/n está/v cansado/a .
> Are/v you/p sad/a ? | ¿ Estás/v triste/a ?
> My/d sister/n is/v angry/a . | Mi/d hermana/n está/v enfadada/a .
? ¿Cómo se dice «tengo sed»? | I am thirsty | I have thirsty | I thirsty have
? ¿Qué palabra es un adjetivo? | happy | jump | dog
# Quién gana | Comparar
! Para comparar, al adjetivo corto se le pone ‑er. Después va «than». | más/r alto/a que/c Leo/n | taller/a than/c Leo/n
! Los rebeldes: good se convierte en better, y bad, en worse. | mejor/a , peor/a | better/a , worse/a
bigger | más grande | 🐘🐭
smaller | más pequeño | 🐭🐘
taller | más alto | 🦒🐶
faster | más rápido | 🚀🚲
older | mayor | 👴👦
younger | más joven | 👶👨
better | mejor | 👍
worse | peor | 👎
> My/d brother/n is/v taller/a than/c me/p . | Mi/d hermano/n es/v más/r alto/a que/c yo/p .
> A/d lion/n is/v faster/a than/c a/d dog/n . | Un/d león/n es/v más/r rápido/a que/c un/d perro/n .
> I/p am/v younger/a than/c you/p . | Soy/v más/r joven/a que/c tú/p .
> This/d game/n is/v better/a . | Este/d juego/n es/v mejor/a .
? ¿Cómo se dice «más rápido»? | faster | more fast | fastest
? ¿Cuál significa «mejor»? | better | gooder | worse
# El campeón | El que más de todos
! Para decir «el más…», usa the y ‑est. | el/d animal/n más/r grande/a | the/d biggest/a animal/n
! Los adjetivos largos llevan «the most». Y otros dos rebeldes: the best y the worst. | el/d mejor/a | the/d best/a
hot | caliente | 🔥
cold | frío | ❄️
new | nuevo | 🆕
old | viejo | 🏚️
clean | limpio | 🧼
dirty | sucio | 💩
easy | fácil | 😎
difficult | difícil | 🤯
> The/d water/n is/v cold/a . | El/d agua/n está/v fría/a .
> You/p are/v the/d best/a brother/n ! | ¡ Eres/v el/d mejor/a hermano/n !
> My/d shoes/n are/v dirty/a . | Mis/d zapatos/n están/v sucios/a .
> It/p is/v the/d biggest/a dog/n . | Es/v el/d perro/n más/r grande/a .
? ¿Cómo se dice «el más pequeño»? | the smallest | the smaller | the most small
? ¿Qué es lo contrario de clean? | dirty | easy | cold
== v
# Acción | Qué es un verbo
! Los verbos dicen lo que haces: correr, saltar, comer. Sin verbo no hay oración. | Yo/p corro/v . | I/p run/v .
! En español el verbo cambia mucho: corro, corres, corren. En inglés casi nada: run, run, run. | tú/p saltas/v , ellos/p saltan/v | you/p jump/v , they/p jump/v
run | correr | 🏃
jump | saltar | 🦘
swim | nadar | 🏊
eat | comer | 🍽️
drink | beber | 🥛
sleep | dormir | 🛌
read | leer | 📖
write | escribir | ✍️
> I/p run/v in/i the/d park/n . | Corro/v en/i el/d parque/n .
> Fish/n swim/v . | Los/d peces/n nadan/v .
> We/p drink/v water/n . | Bebemos/v agua/n .
> They/p read/v a/d book/n . | Ellos/p leen/v un/d libro/n .
? ¿Qué palabra es un verbo? | saltar | trampolín | altísimo
? ¿Cómo se dice «ellos nadan»? | they swim | they swimmen | they fish
# Ser, tener, poder | Los verbos más útiles
! «To be» es ser y también estar. Es el único que cambia de verdad: am, is, are. | Soy/v alto/a . Estoy/v aquí/r . | I/p am/v tall/a . I/p am/v here/r .
! «Can» es poder y también saber hacer algo. Detrás va el verbo tal cual. | Sé/v nadar/v . | I/p can/v swim/v .
am | soy, estoy | 🙋
is | es, está | 👉
are | eres, somos, son | 👥
have | tener | 🎁
can | poder, saber hacer | 💪
like | gustar | 👍
want | querer | 🤩
need | necesitar | 🆘
> I/p can/v swim/v . | Sé/v nadar/v .
> We/p are/v friends/n . | Somos/v amigos/n .
> I/p like/v pizza/n . | Me/p gusta/v la/d pizza/n .
> You/p have/v a/d new/a bike/n . | Tienes/v una/d bici/n nueva/a .
? I ___ happy. ¿Qué falta? | am | is | are
? ¿Cómo se dice «sé leer»? | I can read | I can to read | I read can
# La s traviesa | Él y ella llevan s
! Con he, she e it, el verbo se pone una s al final. ¡Es la única que se escapa! | Ella/p canta/v . | She/p sings/v .
! Para decir que no, usa «do not» y con he o she, «does not». Entonces la s salta a does. | Él/p no/r canta/v . | He/p does/v not/r sing/v .
play | jugar | 🎮
sing | cantar | 🎤
dance | bailar | 💃
cook | cocinar | 👨‍🍳
climb | trepar | 🧗
draw | dibujar | 🎨
fly | volar | 🦅
ride | montar | 🚴
> She/p plays/v football/n . | Ella/p juega/v al/i fútbol/n .
> My/d grandfather/n cooks/v pasta/n . | Mi/d abuelo/n cocina/v pasta/n .
> He/p does/v not/r dance/v . | Él/p no/r baila/v .
> Birds/n fly/v . | Los/d pájaros/n vuelan/v .
? My sister ___ a bike. ¿Qué falta? | rides | ride | riding
? ¿Cuál está bien? | He does not sing | He does not sings | He not sing
# Ahora mismo | Lo que está pasando
! Para lo que pasa ahora: am, is o are, y el verbo con ‑ing. Es nuestro ‑ando, ‑iendo. | Estoy/v leyendo/v . | I/p am/v reading/v .
! Si el verbo acaba en e muda, la pierde. Y algunos cortos doblan la última letra. | montando/v , corriendo/v | riding/v , running/v
watch | ver, mirar | 📺
listen | escuchar | 🎧
open | abrir | 📂
close | cerrar | 🚪
walk | caminar | 🚶
talk | hablar | 🗣️
wash | lavar | 🧼
brush | cepillar | 🦷
> I/p am/v watching/v TV/n . | Estoy/v viendo/v la/d tele/n .
> They/p are/v walking/v to/i school/n . | Están/v caminando/v al/i colegio/n .
> The/d dog/n is/v sleeping/v . | El/d perro/n está/v durmiendo/v .
> Open/v the/d door/n , please/x . | Abre/v la/d puerta/n , por_favor/x .
? ¿Cómo se dice «está corriendo»? | He is running | He is run | He running is
? ¿Qué nos dice ‑ing? | Que pasa ahora | Que pasó ayer | Que es de alguien
# Ayer | El pasado
! Para el pasado, muchos verbos añaden ‑ed. Y es igual para todas las personas. | Ayer/r jugué/v . | Yesterday/r I/p played/v .
! Los irregulares se inventan su pasado: go se vuelve went; eat, ate; see, saw. | Fui/v al/i parque/n . | I/p went/v to/i the/d park/n .
played | jugué, jugó | 🎮⏪
watched | vi, miré | 📺⏪
went | fui, fue | 🚶⏪
ate | comí, comió | 🍽️⏪
saw | vi, vio | 👀⏪
had | tuve, tenía | 🎁⏪
was | era, estaba | 🕰️
made | hice, hizo | 🛠️⏪
> I/p went/v to/i the/d zoo/n . | Fui/v al/i zoo/n .
> We/p saw/v a/d lion/n . | Vimos/v un/d león/n .
> She/p ate/v an/d ice_cream/n . | Ella/p se/p comió/v un/d helado/n .
> We/p played/v in/i the/d park/n . | Jugamos/v en/i el/d parque/n .
? ¿Cuál es el pasado de go? | went | goed | going
? ¿Y el pasado de play? | played | plaid | plays
== p
# Los sustitutos | Yo, tú, él
! Los pronombres sustituyen a un sustantivo para no repetirlo. | Leo/n corre/v . Él/p corre/v . | Leo/n runs/v . He/p runs/v .
! En español lo puedes quitar: «corro». En inglés, ¡nunca! Siempre hay que decir quién. | Llueve/v . | It/p rains/v .
I | yo | 🙋
you | tú, vosotros | 👉
he | él | 👦
she | ella | 👧
it | eso, un animal o cosa | 📦
we | nosotros | 👨‍👩‍👧‍👦
they | ellos, ellas | 👥
robot | robot | 🤖 | n
> He/p is/v my/d brother/n . | Él/p es/v mi/d hermano/n .
> They/p have/v a/d robot/n . | Ellos/p tienen/v un/d robot/n .
> We/p are/v a/d team/n . | Somos/v un/d equipo/n .
> It/p is/v cold/a . | Hace/v frío/n .
? ¿Por qué pronombre cambias «Marta»? | she | he | it
? «Es un robot» se dice… | It is a robot | Is a robot | He a robot
# A mí, a ti | Quién recibe
! Otros pronombres reciben la acción: me, te, lo, la, nos. | Marta/n me/p ayuda/v . | Marta/n helps/v me/p .
! En español suelen ir delante del verbo. En inglés, ¡detrás! | Lo/p veo/v . | I/p see/v him/p .
me | me, a mí | 🙋
him | lo, a él | 👦
her | la, a ella | 👧
us | nos, a nosotros | 👨‍👩‍👧‍👦
them | los, a ellos | 👥
present | regalo | 🎁 | n
ball | pelota | ⚽ | n
bike | bici | 🚲 | n
> I/p love/v her/p . | La/p quiero/v .
> My/d friend/n helps/v me/p . | Mi/d amigo/n me/p ayuda/v .
> This/d present/n is/v for/i him/p . | Este/d regalo/n es/v para/i él/p .
> The/d dog/n sees/v them/p . | El/d perro/n los/p ve/v .
? ¿Cómo se dice «ella me ve»? | She sees me | She me sees | She sees I
? ¿Quién es us? | nosotros | ellos | ella
# ¡Es mío! | Sin repetir la cosa
! Estos pronombres dicen de quién es algo sin repetir el nombre. | Es/v mi/d llave/n . Es/v mía/p . | It/p is/v my/d key/n . It/p is/v mine/p .
! Casi todos son el posesivo con una s: your se vuelve yours; her, hers. | Es/v tuyo/p . | It/p is/v yours/p .
mine | mío, mía | 🙋
yours | tuyo, tuya | 👉
hers | suyo, de ella | 👧
ours | nuestro, nuestra | 👨‍👩‍👧‍👦
theirs | suyo, de ellos | 👥
key | llave | 🔑 | n
hat | sombrero | 🎩 | n
T-shirt | camiseta | 👕 | n
> This/d hat/n is/v mine/p . | Este/d sombrero/n es/v mío/p .
> Is/v this/d key/n yours/p ? | ¿ Es/v tuya/p esta/d llave/n ?
> The/d red/a ball/n is/v hers/p . | La/d pelota/n roja/a es/v de/i ella/p .
> The/d house/n is/v ours/p . | La/d casa/n es/v nuestra/p .
? «Es mío» se dice… | It is mine | It is my | It is me
? ¿Cuál va con un sustantivo detrás? | my | mine | hers
# Preguntones | Preguntar
! Para preguntar, estas palabras van al principio. Quién, qué y cuál son pronombres. | ¿ Quién/p es/v ? | Who/p is/v it/p ?
! Dónde, cuándo, por qué y cómo son adverbios. En inglés solo hay un signo de pregunta, al final. | ¿ Dónde/r está/v ? | Where/r is/v it/p ?
who | quién | 🕵️
what | qué | ❓
which | cuál | 🤔
where | dónde | 📍 | r
when | cuándo | ⏰ | r
why | por qué | 🤷 | r
how | cómo | 🛠️ | r
question | pregunta | 🙋 | n
> Who/p is/v that/d boy/n ? | ¿ Quién/p es/v ese/d niño/n ?
> Where/r is/v my/d ball/n ? | ¿ Dónde/r está/v mi/d pelota/n ?
> What/p do/v you/p want/v ? | ¿ Qué/p quieres/v ?
> Why/r are/v you/p sad/a ? | ¿ Por_qué/r estás/v triste/a ?
? ¿Qué usas para preguntar por una persona? | who | where | when
? ¿Cómo se dice «¿dónde está?»? | Where is it? | Who is it? | When is it?
# Alguien y nadie | Personas misteriosas
! Si no sabes quién o qué es, usa: alguien, nadie, algo, nada. | Hay/v alguien/p en/i la/d puerta/n . | There/r is/v someone/p at/i the/d door/n .
! En inglés no se niega dos veces: con «nothing» el verbo va sin «not». | No/r veo/v nada/p . | I/p see/v nothing/p .
someone | alguien | 👤
no one | nadie | 🚫👤
everyone | todo el mundo | 🌍
something | algo | 📦
nothing | nada | 0️⃣
everything | todo | 💯
myself | yo mismo | 🪞
door | puerta | 🚪 | n
> Someone/p is/v at/i the/d door/n . | Hay/v alguien/p en/i la/d puerta/n .
> Everyone/p likes/v pizza/n . | A/i todo_el_mundo/p le/p gusta/v la/d pizza/n .
> I/p want/v something/p cold/a . | Quiero/v algo/p frío/a .
> There/r is/v nothing/p in/i the/d box/n . | No/r hay/v nada/p en/i la/d caja/n .
? ¿Qué significa no one? | nadie | alguien | todos
? ¿Qué hace un pronombre? | Sustituye a un sustantivo | Describe un sustantivo | Une palabras
== i
# ¿Dónde está? | Dentro, encima, debajo
! Las preposiciones colocan las cosas. Van delante de un nombre. | El/d gato/n está/v bajo/i la/d mesa/n . | The/d cat/n is/v under/i the/d table/n .
! Nuestro «en» se divide: in si está dentro, on si está encima. | en/i la/d caja/n , en/i la/d mesa/n | in/i the/d box/n , on/i the/d table/n
in | en, dentro de | 📥
on | en, encima de | 🔛
under | debajo de | ⬇️
next to | al lado de | ↔️
behind | detrás de | 🙈
in front of | delante de | 🧍
between | entre | 🥪
box | caja | 📦 | n
> The/d cat/n is/v in/i the/d box/n . | El/d gato/n está/v en/i la/d caja/n .
> The/d book/n is/v on/i the/d table/n . | El/d libro/n está/v sobre/i la/d mesa/n .
> My/d shoes/n are/v under/i the/d bed/n . | Mis/d zapatos/n están/v bajo/i la/d cama/n .
> The/d dog/n is/v behind/i the/d door/n . | El/d perro/n está/v tras/i la/d puerta/n .
? El vaso está encima de la mesa. The glass is ___ the table. | on | in | under
? ¿Qué hace una preposición? | Dice cómo se relacionan las cosas | Dice una acción | Pone nombre
# En movimiento | Arriba, abajo, a través
! Otras preposiciones cuentan por dónde te mueves. | Corro/v por/i el/d bosque/n . | I/p run/v through/i the/d forest/n .
! En inglés combinan con muchos verbos: jump over, run across, climb up. | Salto/v por_encima_de/i la/d valla/n . | I/p jump/v over/i the/d fence/n .
into | hacia dentro de | 📥
out of | fuera de | 📤
up | hacia arriba | ⬆️
down | hacia abajo | ⬇️
across | de un lado a otro de | 🚸
through | a través de | 🚇
around | alrededor de | 🔄
over | por encima de | 🌈
> The/d monkey/n climbs/v up/i the/d tree/n . | El/d mono/n sube/v al/i árbol/n .
> We/p walk/v across/i the/d street/n . | Cruzamos/v la/d calle/n .
> The/d horse/n jumps/v over/i the/d box/n . | El/d caballo/n salta/v sobre/i la/d caja/n .
> The/d mouse/n runs/v into/i the/d house/n . | El/d ratón/n entra/v en/i la/d casa/n .
? Un tren pasa por un túnel. It goes ___ the tunnel. | through | over | behind
? ¿Qué es lo contrario de up? | down | on | into
# El reloj | Cuándo pasan las cosas
! También hay preposiciones para el tiempo. La hora va con at, los días con on y los meses con in. | a/i las/d cinco/d , el/d lunes/n | at/i five/d o'clock/r , on/i Monday/n
! Before es antes de; after, después de. | antes_de/i la/d cena/n | before/i dinner/n
at | a, en | 🕔
before | antes de | ⏪
after | después de | ⏩
until | hasta | 🏁
during | durante | ⏳
morning | mañana | 🌅 | n
afternoon | tarde | 🌇 | n
night | noche | 🌙 | n
> I/p get_up/v at/i seven/d . | Me/p levanto/v a/i las/d siete/d .
> We/p play/v after/i school/n . | Jugamos/v después_del/i colegio/n .
> I/p read/v before/i bed/n . | Leo/v antes_de/i dormir/v .
> We/p swim/v on/i Monday/n . | Nadamos/v el/d lunes/n .
? See you ___ Friday! ¿Qué falta? | on | at | in
? ¿Y con la hora? ___ six o'clock | at | on | in
# Con y sin | Palabritas que unen
! Estas son pequeñas pero salen por todas partes: con, sin, para, de. | pizza/n con/i queso/n | pizza/n with/i cheese/n
! «De» se divide: from es de dónde vienes; of, de qué es algo; about, de qué trata. | Soy/v de/i España/n . | I/p am/v from/i Spain/n .
with | con | 🤝
without | sin | 🚫
for | para | 🎁
from | de, desde | 🛫
to | a, hacia | 🛬
of | de | 🧩
about | sobre, de qué trata | 💭
story | cuento | 📚 | n
> I/p am/v from/i Spain/n . | Soy/v de/i España/n .
> This/p is/v for/i you/p . | Esto/p es/v para/i ti/p .
> I/p play/v with/i my/d friends/n . | Juego/v con/i mis/d amigos/n .
> It/p is/v a/d story/n about/i a/d dragon/n . | Es/v un/d cuento/n sobre/i un/d dragón/n .
? A pizza ___ cheese. ¿«Sin queso»? | without | with | from
? ¿Cómo dices de dónde eres? | I am from Spain | I am of Spain | I am to Spain
# De viaje | Moverse por el mundo
! Para decir en qué viajas, usa by y el transporte, sin artículo. | en/i tren/n , en/i avión/n | by/i train/n , by/i plane/n
! ¿Vas a un sitio? Usa to. ¿Ya estás allí? Usa at o in. | Voy/v a/i la/d playa/n . | I/p go/v to/i the/d beach/n .
by | en (un transporte) | 🎫
bus | autobús | 🚌 | n
train | tren | 🚆 | n
plane | avión | ✈️ | n
boat | barco | ⛵ | n
street | calle | 🛣️ | n
shop | tienda | 🏪 | n
beach | playa | 🏖️ | n
> We/p go/v to/i school/n by/i bus/n . | Vamos/v al/i colegio/n en/i autobús/n .
> I/p go/v to/i the/d beach/n . | Voy/v a/i la/d playa/n .
> The/d shop/n is/v next_to/i the/d park/n . | La/d tienda/n está/v junto_al/i parque/n .
> The/d plane/n is/v over/i the/d city/n . | El/d avión/n está/v sobre/i la/d ciudad/n .
? I go ___ train. ¿Qué falta? | by | in | with
? ¿Cómo se dice «voy a la tienda»? | I go to the shop | I go the shop | I go at the shop
== r
# ¿Cómo lo haces? | Los que acaban en ‑ly
! Los adverbios acompañan al verbo y dicen cómo, cuándo o dónde pasa algo. | Camino/v lentamente/r . | I/p walk/v slowly/r .
! Nuestro ‑mente es ‑ly en inglés: slow, slowly. Y un rebelde: good se convierte en well. | Canta/v bien/r . | She/p sings/v well/r .
slowly | lentamente | 🐌
quickly | rápidamente | ⚡
quietly | en silencio | 🤫
loudly | muy alto, con ruido | 📢
happily | alegremente | 😄
carefully | con cuidado | 🥚
well | bien | 👍
badly | mal | 👎
> The/d turtle/n walks/v slowly/r . | La/d tortuga/n camina/v lentamente/r .
> She/p sings/v well/r . | Ella/p canta/v bien/r .
> We/p talk/v quietly/r . | Hablamos/v bajito/r .
> He/p opens/v the/d box/n carefully/r . | Él/p abre/v la/d caja/n con_cuidado/r .
? ¿Cómo se dice «rápidamente»? | quickly | quick | quicker
? Una tortuga camina… | slowly | quickly | loudly
# ¿Cuántas veces? | Siempre, a veces, nunca
! Algunos adverbios dicen con qué frecuencia haces algo. | Siempre/r desayuno/v . | I/p always/r have/v breakfast/n .
! En inglés van delante del verbo… pero detrás de am, is y are. | Siempre/r está/v contento/a . | He/p is/v always/r happy/a .
always | siempre | ♾️
usually | normalmente | 📆
often | a menudo | 🔁
sometimes | a veces | 🎲
never | nunca | 🚫
once | una vez | 1️⃣
twice | dos veces | 2️⃣
again | otra vez | 🔄
> I/p always/r brush/v my/d teeth/n . | Siempre/r me/p cepillo/v los/d dientes/n .
> She/p never/r eats/v fish/n . | Ella/p nunca/r come/v pescado/n .
> We/p sometimes/r play/v chess/n . | A_veces/r jugamos/v al/i ajedrez/n .
> He/p is/v often/r tired/a . | A_menudo/r está/v cansado/a .
? ¿Cuál quiere decir más veces? | always | sometimes | never
? ¿Cuál está bien? | I never run | I run never | Never I run
# ¿Cuándo? | Hoy, ayer, mañana
! Estos adverbios sitúan la acción en el tiempo. | Hoy/r nado/v . | Today/r I/p swim/v .
! Para hablar del futuro usa will con el verbo tal cual. | Mañana/r iré/v . | Tomorrow/r I/p will/v go/v .
now | ahora | ⌚
today | hoy | 📅
yesterday | ayer | ⏪
tomorrow | mañana, el día siguiente | ⏩
soon | pronto, dentro de poco | 🔜
later | más tarde | 🕗
early | temprano | 🐓
late | tarde | 🏃⏰
> I/p am/v playing/v now/r . | Estoy/v jugando/v ahora/r .
> Tomorrow/r I/p will/v play/v football/n . | Mañana/r jugaré/v al/i fútbol/n .
> Yesterday/r we/p saw/v a/d film/n . | Ayer/r vimos/v una/d peli/n .
> See/v you/p later/r ! | ¡ Hasta/i luego/r !
? ___ I will go to the zoo. ¿Qué falta? | Tomorrow | Yesterday | Last night
? ¿Qué día fue antes de hoy? | yesterday | tomorrow | soon
# ¿Dónde? | Aquí, allí, fuera
! Hay adverbios de lugar. No necesitan un nombre detrás, y por eso no son preposiciones. | El/d perro/n está/v fuera/r . | The/d dog/n is/v outside/r .
! Para decir «hay» se usa «there is» si es uno y «there are» si son varios. | Hay/v un/d gato/n . | There/r is/v a/d cat/n .
here | aquí | 📍
there | allí | 👉
upstairs | arriba, en el piso de arriba | ⬆️🏠
downstairs | abajo, en el piso de abajo | ⬇️🏠
outside | fuera | 🌳
inside | dentro | 🏠
far | lejos | 🔭
everywhere | en todas partes | 🌍
> Come/v here/r ! | ¡ Ven/v aquí/r !
> My/d bedroom/n is/v upstairs/r . | Mi/d cuarto/n está/v arriba/r .
> The/d children/n play/v outside/r . | Los/d niños/n juegan/v fuera/r .
> There/r is/v a/d dog/n inside/r . | Hay/v un/d perro/n dentro/r .
? ¿Cómo se dice «hay dos gatos»? | There are two cats | There is two cats | They have two cats
? ¿Qué es lo contrario de inside? | outside | upstairs | here
# ¿Cuánto? | Muy, demasiado, casi
! Los adverbios de cantidad suben o bajan el volumen de un adjetivo. | muy/r grande/a , demasiado/r grande/a | very/r big/a , too/r big/a
! «Also» y «too» significan también. «Too» al final es también; delante de un adjetivo es demasiado. | Yo/p también/r . | Me/p too/r .
very | muy | 🔥
too | demasiado, también | ➕
really | de verdad, muy | 🤩
almost | casi | 🤏
only | solo | ☝️
also | también | 👯
not | no | ❌
together | juntos | 🤝
> This/d box/n is/v very/r heavy/a . | Esta/d caja/n es/v muy/r pesada/a .
> The/d soup/n is/v too/r hot/a . | La/d sopa/n está/v demasiado/r caliente/a .
> I/p am/v not/r tired/a . | No/r estoy/v cansado/a .
> We/p play/v together/r . | Jugamos/v juntos/a .
? ¿Cómo se dice «demasiado pequeño»? | too small | too smaller | small too much
? ¿Dónde va not? I am ___ hungry | Detrás de am | Al principio | Delante de I
== c
# Y, o | Pegamento para palabras
! Las conjunciones son pegamento: unen palabras y frases. | pan/n y/c queso/n | bread/n and/c cheese/n
! «Or» da a elegir. Nuestra o a veces se vuelve u: siete u ocho. ¡Or no cambia nunca! | ¿ Leche/n o/c zumo/n ? | Milk/n or/c juice/n ?
and | y | ➕
or | o | ⚖️
milk | leche | 🥛 | n
juice | zumo | 🧃 | n
bread | pan | 🍞 | n
cheese | queso | 🧀 | n
rice | arroz | 🍚 | n
chicken | pollo | 🍗 | n
> I/p like/v bread/n and/c cheese/n . | Me/p gustan/v el/d pan/n y/c el/d queso/n .
> Do/v you/p want/v milk/n or/c juice/n ? | ¿ Quieres/v leche/n o/c zumo/n ?
> We/p eat/v chicken/n and/c rice/n . | Comemos/v pollo/n y/c arroz/n .
> Tom/n and/c Ana/n are/v friends/n . | Tom/n y/c Ana/n son/v amigos/n .
? ¿Qué hace una conjunción? | Une palabras o frases | Describe cosas | Dice dónde está algo
? Tea ___ coffee? Tienes que elegir uno. | or | and | but
# Pero | Dar la vuelta
! «But» es pero: une dos ideas que chocan. | Es/v pequeño/a pero/c fuerte/a . | He/p is/v small/a but/c strong/a .
! Con las conjunciones ya puedes hacer frases largas. ¡Une dos cortas! | Corro/v pero/c no/r gano/v . | I/p run/v but/c I/p do/v not/r win/v .
but | pero | ↩️
funny | gracioso | 🤡 | a
boring | aburrido (algo) | 😑 | a
kind | amable | 🤗 | a
naughty | travieso | 😈 | a
brave | valiente | 🦸 | a
clever | listo | 🤓 | a
quiet | callado | 🤐 | a
> He/p is/v small/a but/c brave/a . | Es/v pequeño/a pero/c valiente/a .
> My/d cat/n is/v naughty/a but/c funny/a . | Mi/d gato/n es/v travieso/a pero/c gracioso/a .
> I/p like/v dogs/n but/c I/p love/v cats/n . | Me/p gustan/v los/d perros/n pero/c adoro/v los/d gatos/n .
> The/d film/n is/v long/a but/c good/a . | La/d peli/n es/v larga/a pero/c buena/a .
? I like apples ___ I do not like bananas. | but | if | or
? ¿Qué palabra es una conjunción? | but | brave | behind
# Porque | Causas y consecuencias
! «Because» explica por qué. Va siempre junto, en una sola palabra. | porque/c llueve/v | because/c it/p rains/v
! «So» es la consecuencia: así que. | Llueve/v , así_que/c me/p quedo/v . | It/p rains/v , so/c I/p stay/v .
because | porque | 💡
so | así que | ➡️
sunny | soleado | ☀️ | a
rainy | lluvioso | 🌧️ | a
windy | con viento | 🌬️ | a
snowy | nevado | 🌨️ | a
cloudy | nublado | ☁️ | a
storm | tormenta | ⛈️ | n
> I/p am/v happy/a because/c it/p is/v sunny/a . | Estoy/v contento/a porque/c hace/v sol/n .
> It/p is/v rainy/a , so/c we/p play/v inside/r . | Llueve/v , así_que/c jugamos/v dentro/r .
> The/d dog/n is/v scared/a because/c there/r is/v a/d storm/n . | El/d perro/n tiene/v miedo/n porque/c hay/v tormenta/n .
> It/p is/v cloudy/a and/c windy/a . | Está/v nublado/a y/c hace/v viento/n .
? I am tired ___ I ran a lot. | because | but | or
? ¿Qué significa so entre dos frases? | así que | pero | o
# Mientras | Dos cosas a la vez
! «When» une dos momentos: cuando. | Canto/v cuando/c me/p ducho/v . | I/p sing/v when/c I/p have/v a/d shower/n .
! «While» es mientras: dos cosas al mismo tiempo. | Leo/v mientras/c comes/v . | I/p read/v while/c you/p eat/v .
when | cuando | 🕐
while | mientras | ⏳
breakfast | desayuno | 🥣 | n
lunch | comida (al mediodía) | 🍝 | n
dinner | cena | 🍲 | n
shower | ducha | 🚿 | n
homework | deberes | 📝 | n
music | música | 🎵 | n
> I/p sing/v when/c I/p am/v happy/a . | Canto/v cuando/c estoy/v contento/a .
> My/d father/n cooks/v while/c I/p read/v . | Mi/d padre/n cocina/v mientras/c yo/p leo/v .
> I/p do/v my/d homework/n after/i lunch/n . | Hago/v los/d deberes/n después_de/i comer/v .
> We/p dance/v when/c we/p hear/v music/n . | Bailamos/v cuando/c oímos/v música/n .
? She sings ___ she cooks. Hace las dos cosas a la vez. | while | but | or
? ¿Qué es breakfast? | El desayuno | La cena | La merienda
# Si… | Condiciones espaciales
! «If» es si, la palabra de las condiciones. | Si/c estudio/v , aprendo/v . | If/c I/p study/v , I/p learn/v .
! ¡No confundas «si» con «sí»! El de la tilde es yes. | Sí/r , si/c quieres/v . | Yes/r , if/c you/p want/v .
if | si | 🔀
moon | luna | 🌙 | n
star | estrella | ⭐ | n
planet | planeta | 🪐 | n
rocket | cohete | 🚀 | n
alien | extraterrestre | 👽 | n
astronaut | astronauta | 👩‍🚀 | n
sun | sol | ☀️ | n
> If/c you/p see/v an/d alien/n , run/v ! | ¡ Si/c ves/v un/d extraterrestre/n , corre/v !
> The/d astronaut/n goes/v to/i the/d moon/n . | El/d astronauta/n va/v a/i la/d luna/n .
> If/c it/p is/v sunny/a , we/p swim/v . | Si/c hace/v sol/n , nadamos/v .
> The/d rocket/n is/v fast/a and/c big/a . | El/d cohete/n es/v rápido/a y/c grande/a .
? ___ you eat, you grow. ¿Qué falta? | If | But | Or
? ¿Qué une una conjunción? | Palabras o frases | Solo números | Nada
== x
# Saludos | Hola y adiós
! Las interjecciones son palabras sueltas que saludan o expresan algo. Van entre exclamaciones o comas. | ¡ Hola/x ! | Hello/x !
! En inglés el signo de exclamación solo va al final. Y se dice please y thank you ¡muchísimo! | Agua/n , por_favor/x . | Water/n , please/x .
hello | hola | 👋
goodbye | adiós | 🚪👋
please | por favor | 🙏
thank you | gracias | 💐
sorry | perdón | 😔
hey | ¡eh!, ¡oye! | 🙌
good night | buenas noches | 🌙💤
congratulations | felicidades | 🎉
> Hello/x , I/p am/v Leo/n ! | ¡ Hola/x , soy/v Leo/n !
> Can/v I/p have/v some/d water/n , please/x ? | ¿ Me/p das/v agua/n , por_favor/x ?
> Sorry/x , I/p am/v late/a . | Perdón/x , llego/v tarde/r .
> Thank_you/x for/i the/d present/n ! | ¡ Gracias/x por/i el/d regalo/n !
? ¿Cuándo dices good night? | Al irte a dormir | Al llegar por la tarde | Al pedir algo
? Pisas a alguien sin querer. ¿Qué dices? | Sorry! | Please! | Hello!
# ¡Ay! ¡Puaj! | Exclamaciones
! Cuando te haces daño dices «¡ay!». Un inglés dice «ouch!». ¡Hasta los gritos se traducen! | ¡ Ay/x ! | Ouch/x !
! Sirven para mostrar lo que sientes sin hacer una frase. | ¡ Hala/x , un/d dragón/n ! | Wow/x , a/d dragon/n !
wow | ¡hala! | 😮
ouch | ¡ay! | 🤕
yuck | ¡puaj! | 🤢
yum | ¡ñam! | 😋
hooray | ¡hurra! | 🥳
oops | ¡uy! | 🙊
brr | ¡qué frío! | 🥶
phew | ¡uf!, ¡menos mal! | 😮‍💨
> Wow/x , your/d robot/n is/v big/a ! | ¡ Hala/x , tu/d robot/n es/v grande/a !
> Ouch/x , my/d foot/n ! | ¡ Ay/x , mi/d pie/n !
> Yuck/x , this/d milk/n is/v bad/a ! | ¡ Puaj/x , esta/d leche/n está/v mala/a !
> Hooray/x , we/p are/v the/d best/a ! | ¡ Hurra/x , somos/v los/d mejores/a !
? Se te cae el vaso. ¿Qué dices? | Oops! | Hooray! | Yum!
? Has probado algo asqueroso. | Yuck! | Yum! | Phew!
# Ruidos | Los animales hablan inglés
! Las palabras que imitan ruidos se llaman onomatopeyas. ¡Y cada idioma las oye a su manera! | ¡ Guau/x ! | Woof/x !
! Un perro inglés dice woof, un gato miaow y una vaca moo. | ¡ Miau/x ! ¡ Muu/x ! | Miaow/x ! Moo/x !
woof | ¡guau! | 🐶
miaow | ¡miau! | 🐱
moo | ¡muu! | 🐮
bang | ¡pum! | 💥
splash | ¡chof! | 💦
knock knock | ¡toc toc! | ✊🚪
tick-tock | ¡tictac! | 🕰️
ding-dong | ¡din don! | 🔔
> The/d dog/n says/v woof/x ! | ¡ El/d perro/n dice/v guau/x !
> Knock_knock/x ! Who/p is/v there/r ? | ¡ Toc_toc/x ! ¿ Quién/p es/v ?
> The/d cow/n says/v moo/x . | La/d vaca/n dice/v muu/x .
> Splash/x , I/p am/v in/i the/d water/n ! | ¡ Chof/x , estoy/v en/i el/d agua/n !
? ¿Qué dice un perro en inglés? | woof | guau | moo
? ¿Cómo se llama una palabra que imita un ruido? | Onomatopeya | Apóstrofo | Plural
# En el juego | Animar a tu equipo
! Estas expresiones se gritan jugando. Úsalas en el patio. | ¡ Venga/x ! | Come_on/x !
! Son varias palabras, pero funcionan como una sola exclamación. | ¡ Bien_hecho/x ! | Well_done/x !
come on | ¡venga! | 📣
let's go | ¡vamos! | 🏁
well done | ¡bien hecho! | 👏
hurry up | ¡date prisa! | ⏱️
watch out | ¡cuidado! | ⚠️
good luck | ¡buena suerte! | 🍀
team | equipo | 🏆 | n
game | juego, partido | 🎮 | n
> Come_on/x , run/v ! | ¡ Venga/x , corre/v !
> Well_done/x , team/n ! | ¡ Bien_hecho/x , equipo/n !
> Watch_out/x , a/d car/n ! | ¡ Cuidado/x , un/d coche/n !
> Good_luck/x in/i the/d game/n ! | ¡ Buena_suerte/x en/i el/d partido/n !
? Tu amigo mete un gol. ¿Qué gritas? | Well done! | Watch out! | Good night!
? ¿Cuándo dices watch out? | Cuando hay peligro | Al saludar | Al comer
# La gran aventura | Todos los Palabros juntos
! Ya conoces los nueve tipos de palabras. Cada palabra de una frase tiene su trabajo. | ¡ Hala/x , ellos/p encontraron/v un/d mapa/n viejo/a ! | Wow/x , they/p found/v an/d old/a map/n !
! Si no sabes qué tipo es, pregúntate: ¿qué hace en la frase? ¿Nombra, describe, une…? | El/d pirata/n corre/v rápido/r . | The/d pirate/n runs/v quickly/r .
adventure | aventura | 🧭 | n
treasure | tesoro | 💎 | n
map | mapa | 🗺️ | n
island | isla | 🏝️ | n
pirate | pirata | 🏴‍☠️ | n
ship | barco (grande) | 🚢 | n
monster | monstruo | 👾 | n
dragon | dragón | 🐉 | n
> The/d brave/a pirate/n has/v a/d map/n . | El/d pirata/n valiente/a tiene/v un/d mapa/n .
> The/d treasure/n is/v under/i the/d tree/n . | El/d tesoro/n está/v bajo/i el/d árbol/n .
> Wow/x , the/d dragon/n flies/v quickly/r ! | ¡ Hala/x , el/d dragón/n vuela/v rápido/r !
> They/p sail/v to/i the/d island/n and/c sing/v . | Navegan/v a/i la/d isla/n y/c cantan/v .
? En «the old map», ¿qué es old? | Un adjetivo | Un verbo | Un sustantivo
? En «they run», ¿qué es they? | Un pronombre | Una preposición | Una conjunción
`);
