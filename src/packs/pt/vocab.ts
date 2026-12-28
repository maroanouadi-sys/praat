import { parseUnits } from '../../data/dsl.ts';

/** Casas de vocabulario por temas, siempre con su artículo. */
export const VOCAB_UNITS = parseUnits(`
== u21 | A0 | Comida y casa
# La fruta y la verdura | Nombrarlas y pedirlas
a maçã | la manzana | a masã | Plural: as maçãs.
a banana | el plátano | a banána | Cambia el género.
a laranja | la naranja | a larãya
a uva | la uva | a úva
o morango | la fresa | u murángu
o limão | el limón | u limãu | Plural: os limões.
o tomate | el tomate | u tumát
a batata | la patata | a batáta
a cebola | la cebolla | a sebóla
o alho | el ajo | u áyu | «lh» suena «ly».
o pepino | el pepino | u pepínu
a alface | la lechuga | a alfás
> En un puesto del mercado.
< Bom dia, o que vai ser? | Buenos días, ¿qué va a ser?
- Um quilo de maçãs, por favor | Un kilo de manzanas, por favor
< Mais alguma coisa? | ¿Algo más?
- Sim, duas cebolas | Sí, dos cebollas
# El desayuno | Hablar de lo que desayunas
o pão | el pan | u pãu | Plural: os pães.
a manteiga | la mantequilla | a mãtéiga
o queijo | el queso | u quéiyu
o ovo | el huevo | u óvu | En plural la o se abre: «óvush».
o leite | la leche | u léit | Es masculino.
o açúcar | el azúcar | u asúcar
a compota | la mermelada | a cumpóta | La «marmelada» es dulce de membrillo.
o mel | la miel | u mel | Es masculino.
o sumo | el zumo | u súmu
o chá | el té | u shá
a torrada | la tostada | a turráda
o pequeno-almoço | el desayuno | u pequénu almósu | «Pequeña comida».
> Desayunas en una cafetería.
< O que toma ao pequeno-almoço? | ¿Qué desayuna?
- Uma torrada com manteiga | Una tostada con mantequilla
< Quer chá ou sumo? | ¿Quiere té o zumo?
- Chá com leite, obrigada | Té con leche, gracias
# La casa | Nombrar las partes de la casa
a cozinha | la cocina | a cuzíña
a sala | el salón | a sála
o quarto | el dormitorio | u cuártu | También es «cuarto», de número.
a casa de banho | el cuarto de baño | a cáza de báñu
a porta | la puerta | a pórta
a janela | la ventana | a yanéla
a mesa | la mesa | a méza
a cadeira | la silla | a cadéira | No es la cadera: esa es «a anca».
a cama | la cama | a cáma
o armário | el armario | u armáriu
a chave | la llave | a sháv
o andar | el piso, la planta | u andár | Como verbo es «caminar».
> Enseñas tu casa nueva.
< Onde é a cozinha? | ¿Dónde está la cocina?
- Aqui à esquerda, ao lado da porta | Aquí a la izquierda, al lado de la puerta
< E o quarto? | ¿Y el dormitorio?
- O quarto é no andar de cima | El dormitorio está en el piso de arriba
== u22 | A1 | La compra y el barrio
# La carne y el pescado | Comprar en la carnicería y la pescadería
a carne | la carne | a cárn
o frango | el pollo | u frángu
o bife | el filete | u bif
o porco | el cerdo | u pórcu
o borrego | el cordero | u burrégu
o presunto | el jamón serrano | u prezũtu | El jamón cocido es «o fiambre».
a salsicha | la salchicha | a salsísha
o peixe | el pescado | u péish | También el pez vivo.
o bacalhau | el bacalao | u bacayáu | Dicen que hay mil recetas.
o atum | el atún | u atũ
a sardinha | la sardina | a sardíña
o camarão | la gamba | u camarãu | Plural: os camarões.
> En la carnicería.
< Diga, por favor. | Dígame, por favor.
- Meio quilo de carne picada | Medio kilo de carne picada
< De vaca ou de porco? | ¿De vaca o de cerdo?
- De vaca. E quatro salsichas | De vaca. Y cuatro salchichas
# El barrio | Describir dónde vives
a rua | la calle | a rúa
a praça | la plaza | a prása
o supermercado | el supermercado | u supermercádu
a padaria | la panadería | a padaría
a farmácia | la farmacia | a farmásia
o hospital | el hospital | u oshpitál
a paragem | la parada | a paráyẽi | Las palabras en -agem son femeninas.
a estação | la estación | a shtasãu | Plural: as estações.
a ponte | el puente | a põt | Es femenino.
a câmara municipal | el ayuntamiento | a cámara munisipál
o semáforo | el semáforo | u semáfuru
o passeio | la acera, el paseo | u paséiu
> Un turista te pregunta.
< Há uma farmácia aqui perto? | ¿Hay una farmacia por aquí?
- Sim, ao lado do supermercado | Sí, al lado del supermercado
< E onde fica a estação? | ¿Y dónde está la estación?
- Depois da ponte, junto ao semáforo | Después del puente, junto al semáforo
# La ropa | Hablar de lo que llevas puesto
as calças | el pantalón | ash cálsash | Siempre en plural.
a camisa | la camisa | a camíza
a T-shirt | la camiseta | a tíshert
a camisola | el jersey | a camizóla | No es un camisón.
o casaco | la chaqueta | u cazácu
o sobretudo | el abrigo largo | u sobretúdu
o vestido | el vestido | u veshtídu
a saia | la falda | a sáia
os sapatos | los zapatos | ush sapátush | «Os ténis» son las zapatillas.
as meias | los calcetines | ash méiash
o cachecol | la bufanda | u cashecól
o gorro | el gorro | u górru
> Hace frío y vais a salir.
< Leva um casaco! | ¡Llévate una chaqueta!
- Onde está o meu cachecol? | ¿Dónde está mi bufanda?
< Ao lado do gorro. | Al lado del gorro.
- Boa, vou calçar os sapatos | Bien, me voy a poner los zapatos
== u23 | A2 | En casa y en forma
# Cocinar | Seguir una receta
a frigideira | la sartén | a friyidéira
a panela | la olla | a panéla
a faca | el cuchillo | a fáca
o garfo | el tenedor | u gárfu
a colher | la cuchara | a cuyér
o prato | el plato | u prátu
o copo | el vaso | u cópu | El vaso no es una copa. Cuidado: «o vaso» es la maceta.
a receita | la receta | a reséita
a farinha | la harina | a faríña
o azeite | el aceite de oliva | u azéit | El de girasol es «óleo».
o sal | la sal | u sal | Es masculino.
a pimenta | la pimienta | a pimẽta
> Cocinas con un amigo.
< De que precisamos primeiro? | ¿Qué necesitamos primero?
- Da farinha e de dois ovos | La harina y dos huevos
< Ponho azeite na frigideira? | ¿Pongo aceite en la sartén?
- Sim, e depois uma pitada de sal | Sí, y después una pizca de sal
# Aparatos y limpieza | Hablar de las tareas de casa
o frigorífico | el frigorífico | u frigorífícu
o forno | el horno | u fórnu
a máquina de lavar roupa | la lavadora | a máquina de lavár rópa
a máquina de lavar loiça | el lavavajillas | a máquina de lavár lóisa
o aspirador | la aspiradora | u ashpiradór
o aquecimento | la calefacción | u aquesimẽtu
a tomada | el enchufe | a tumáda
o lixo | la basura | u líshu | No es un lujo: eso es «luxo».
o balde | el cubo | u bald
a vassoura | la escoba | a vasóra | No es una basura.
o detergente | el detergente | u deteryẽt
a nódoa | la mancha | a nódua
> Repartís las tareas.
< Quem leva o lixo? | ¿Quién saca la basura?
- Eu! E tu limpas a cozinha | ¡Yo! Y tú limpias la cocina
< Onde está o aspirador? | ¿Dónde está la aspiradora?
- Ao lado da máquina de lavar roupa | Al lado de la lavadora
# El cuerpo | Decir qué te duele
a cabeça | la cabeza | a cabésa
o olho | el ojo | u óyu | En plural la o se abre: «óyush».
o ouvido | el oído | u ouvídu
o nariz | la nariz | u narísh | Es masculino.
a boca | la boca | a bóca
o dente | el diente | u dẽt
a garganta | la garganta | a gargánta
as costas | la espalda | ash cóshtash | Siempre en plural.
o braço | el brazo | u brásu
a mão | la mano | a mãu | Plural: as mãos.
a perna | la pierna | a pérna
o pé | el pie | u pé
> En la farmacia.
< O que lhe dói? | ¿Qué le duele?
- A garganta e a cabeça | La garganta y la cabeza
< Também tem tosse? | ¿También tiene tos?
- Não, mas tenho o nariz entupido | No, pero tengo la nariz tapada
== u24 | B1 | Vivir allí
# Alquilar | Entender un contrato de alquiler
o inquilino | el inquilino | u inquilínu
o senhorio | el casero | u señuríu
a renda | el alquiler | a rẽda | También es «encaje».
as despesas | los gastos | ash deshpézash
a caução | la fianza | a causãu
o contrato | el contrato | u contrátu
o aviso prévio | el preaviso | u avízu préviu
o prazo | el plazo | u prázu
a imobiliária | la inmobiliaria | a imubiliária
a mudança | la mudanza, el cambio | a mudánsa
o vizinho | el vecino | u vizíñu
o condomínio | la comunidad de vecinos | u condumíniu
> Firmas el contrato.
< Aqui tem o contrato. | Aquí tiene el contrato.
- As despesas estão incluídas? | ¿Los gastos están incluidos?
< Estão. A caução são duas rendas. | Sí. La fianza son dos meses.
- E qual é o aviso prévio? | ¿Y cuál es el preaviso?
# El trabajo | Moverte en una empresa
a empresa | la empresa | a ẽpréza
o currículo | el currículum | u currículu
a candidatura | la solicitud de empleo | a candidatúra
o ordenado | el sueldo | u ordenádu | También «o salário».
o turno | el turno | u túrnu
as horas extraordinárias | las horas extra | ash órash shtraordinárias
as férias | las vacaciones | ash fériash | No son las ferias: esas son «feiras».
a reunião | la reunión | a riuniãu
o colega | el compañero de trabajo | u culéga | La compañera: a colega.
o imposto | el impuesto | u ĩpóshtu
a reforma | la jubilación | a refórma | Las obras de casa son «obras».
o seguro | el seguro | u segúru
> Tu primer día en la empresa.
< O seu colega chama-se Rui. | Su compañero se llama Rui.
- A que horas é a reunião? | ¿A qué hora es la reunión?
< Às nove. Já marcou as férias? | A las nueve. ¿Ya ha cogido las vacaciones?
- Ainda não. Primeiro quero ver o turno | Todavía no. Primero quiero ver el turno
# Naturaleza y tiempo | Hablar del campo y del clima
a floresta | el bosque | a floréshta
a serra | la sierra | a sérra
o lago | el lago | u lágu
o mar | el mar | u mar
o rio | el río | u ríu
a árvore | el árbol | a árvur | Es femenino.
a flor | la flor | a flor
o céu | el cielo | u séu
a nuvem | la nube | a núvẽi | Plural: as nuvens.
a chuva | la lluvia | a shúva
a neve | la nieve | a név
a trovoada | la tormenta | a truvuáda
> Planeáis una excursión.
< Vamos ao lago? | ¿Vamos al lago?
- Prefiro ir à serra | Prefiero ir a la sierra
< Dizem que vai haver trovoada. | Dicen que va a haber tormenta.
- Então vamos à floresta | Entonces vamos al bosque
== u25 | B2 | Vocabulario fino
# Dinero | Hablar de bancos e impuestos
a declaração de impostos | la declaración de la renta | a declarasãu
o rendimento | los ingresos | u rẽdimẽtu
o gasto | el gasto | u gáshtu
a dívida | la deuda | a dívida
o empréstimo | el préstamo | u ẽpréshtimu
o juro | el interés | u yúru
a transferência | la transferencia | a trãshferẽsia
a conta bancária | la cuenta bancaria | a cõta bãcária
a poupança | el ahorro | a popãsa
o orçamento | el presupuesto | u orsamẽtu
o poder de compra | el poder adquisitivo | u pudér de cõpra
a fatura | la factura | a fatúra | Te preguntarán: «com contribuinte?».
> En el banco.
< Qual é o seu rendimento? | ¿Cuáles son sus ingresos?
- O suficiente, e não tenho dívidas | Los suficientes, y no tengo deudas
< Então aprovamos o empréstimo. | Entonces aprobamos el préstamo.
- E de quanto é o juro? | ¿Y de cuánto es el interés?
# Sociedad y política | Seguir las noticias
as eleições | las elecciones | ash eleisõish
o partido | el partido | u partídu
o governo | el Gobierno | u guvérnu
a Assembleia da República | el Parlamento portugués | a asẽbléia da república
o primeiro-ministro | el primer ministro | u priméiru minístru
a lei | la ley | a léi
o cidadão | el ciudadano | u sidadãu | Plural: os cidadãos.
a sociedade | la sociedad | a susiedád
a igualdade | la igualdad | a igualdád
a medida | la medida | a medída
a greve | la huelga | a grév
o ambiente | el medio ambiente | u ãbiẽt
> Hablas de política con un colega.
< Vais votar nas eleições? | ¿Vas a votar en las elecciones?
- Claro. O ambiente é importante para mim | Claro. El medio ambiente es importante para mí
< E a nova lei? | ¿Y la nueva ley?
- A medida chega tarde | La medida llega tarde
# Carácter y matices | Describir a las personas con precisión
de confiança | fiable, de fiar | de cõfiãsa
ambicioso | ambicioso | ãbisiózu
tímido | tímido | tímidu
teimoso | terco | teimózu
generoso | generoso | yenerózu
forreta | tacaño | furréta | Informal, igual para hombre y mujer.
aberto | abierto, receptivo | abértu
atencioso | atento, considerado | atẽsiózu
convencido | creído | cõvẽsídu | Convencido y también creído.
esquisito | raro | shquizítu | Falso amigo: exquisito es «delicioso».
a qualidade | la cualidad, la calidad | a cualidád
o defeito | el defecto | u deféitu
> Habláis de una nueva compañera.
< Como é a nova colega? | ¿Cómo es la nueva compañera?
- É de confiança, mas um pouco tímida | Es de fiar, pero un poco tímida
< E o maior defeito? | ¿Y su mayor defecto?
- Às vezes é teimosa | A veces es terca
`, true);
