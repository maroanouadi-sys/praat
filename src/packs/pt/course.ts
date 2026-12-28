import { lessonsOf, parseUnits, phrasesOf, weave } from '../../data/dsl.ts';
import { VOCAB_UNITS } from './vocab.ts';

export type { DialogueLine, Lesson, Phrase, Unit } from '../../data/lesson.ts';

const MAIN = parseUnits(`
== u1 | A0 | Primeras palabras
# Saludar | Saludar, despedirte y dar las gracias
Olá! | ¡Hola! | olá | Vale a cualquier hora.
Bom dia | Buenos días | bõ día | Siempre en singular. La m final no se pronuncia: la vocal sale por la nariz.
Boa tarde | Buenas tardes | bóa tard | La e final casi desaparece en Portugal.
Boa noite | Buenas noches | bóa nóit | Sirve para saludar y para irse a dormir.
Obrigada | Gracias, si eres mujer | obrigáda | Concuerda con quien habla: un hombre dice «obrigado».
De nada | De nada | de náda | También se oye «não tem de quê».
Até logo | Hasta luego | até lógu | La o final suena como una u.
> Te cruzas con tu vecina por la mañana.
< Bom dia! | ¡Buenos días!
- Bom dia! | ¡Buenos días!
< Olhe, um pastel de nata para si. | Mire, un pastel de nata para usted.
- Obrigada! | ¡Gracias!
< De nada. Até logo! | De nada. ¡Hasta luego!
- Até logo! | ¡Hasta luego!
# Presentarte | Decir quién eres y de dónde vienes
Chamo-me Ana | Me llamo Ana | shámume ána | La «ch» suena «sh». El pronombre va detrás del verbo.
Como te chamas? | ¿Cómo te llamas? | cómu te shámash | La s final suena como «sh» suave.
Sou de Espanha | Soy de España | sou de shpáña | «nh» es nuestra ñ.
De onde és? | ¿De dónde eres? | de ónde ésh | A un desconocido: «De onde é?».
Moro em Lisboa | Vivo en Lisboa | móru ẽi lishbóa | «Morar» es vivir en un sitio.
Falo um pouco de português | Hablo un poco de portugués | fálu ũ pócu de purtuguésh | Las vocales sin acento se cierran mucho.
Muito prazer | Encantado, encantada | mũitu prazér | «Muito» suena nasal: «muinto».
> Conoces a alguien en una fiesta.
< Olá! Como te chamas? | ¡Hola! ¿Cómo te llamas?
- Chamo-me Ana | Me llamo Ana
< Muito prazer. De onde és? | Encantado. ¿De dónde eres?
- Sou de Espanha | Soy de España
< Falas português? | ¿Hablas portugués?
- Falo um pouco de português | Hablo un poco de portugués
# Hacerte entender | Seguir en portugués aunque te pierdas
Tudo bem? | ¿Qué tal? | túdu bẽi | Se responde igual: «Tudo bem».
Estou bem, obrigado | Estoy bien, gracias | shtou bẽi obrigádu | Al hablar, «estou» se queda en «tou».
Não percebo | No entiendo | nãu persébu | En Portugal, «perceber» es entender.
Pode repetir, por favor? | ¿Puede repetir, por favor? | pód repetír pur favór | De tú: «Podes repetir?».
Mais devagar, por favor | Más despacio, por favor | máish devagár | «Mais» es más; «mas», pero.
Como se diz isto em português? | ¿Cómo se dice esto en portugués? | cómu se dish íshtu | «Isto» es esto, en general.
Podemos falar português? | ¿Podemos hablar portugués? | pudémush falár | Úsala cuando te contesten en español.
> Un compañero te habla demasiado rápido.
< Olá! Tudo bem? | ¡Hola! ¿Qué tal?
- Estou bem, obrigado | Estoy bien, gracias
< Vens almoçar connosco à cantina? | ¿Vienes a comer con nosotros al comedor?
- Não percebo | No entiendo
< Almoçar! Vens connosco? | ¡Comer! ¿Vienes con nosotros?
- Mais devagar, por favor | Más despacio, por favor
== u2 | A0 | Sobrevivir el primer día
# Números y edad | Contar y decir tu edad
um, dois, três | uno, dos, tres | ũ, dóish, trésh | En femenino: uma, duas.
quatro, cinco, seis | cuatro, cinco, seis | cuátru, sĩcu, séish | «in» es una i nasal.
sete, oito, nove, dez | siete, ocho, nueve, diez | set, óitu, nóv, désh | Nove es nueve; novo, nuevo.
Tenho trinta anos | Tengo treinta años | táñu trĩta ánush | Igual que en español.
Quantos anos tens? | ¿Cuántos años tienes? | cuántush ánush tẽish | A un desconocido: «Quantos anos tem?».
O meu número é … | Mi número es … | u méu númeru é | Con «meu» se pone artículo: «el mi número».
> Te apuntas a un curso.
< Como se chama? | ¿Cómo se llama usted?
- Chamo-me Ana | Me llamo Ana
< E quantos anos tem? | ¿Y cuántos años tiene?
- Tenho trinta anos | Tengo treinta años
# En el café | Pedir y pagar
Queria um café | Quería un café | quería ũ café | Te traerán un expreso. En Lisboa, «uma bica».
Uma água sem gás, por favor | Un agua sin gas, por favor | úma água sẽi gásh | Te preguntarán «fresca ou natural?».
Com leite, sem açúcar | Con leche, sin azúcar | cõ léit, sẽi asúcar | Café con leche en vaso: «um galão».
Quanto custa? | ¿Cuánto cuesta? | cuántu cúshta | También «Quanto é?».
A conta, por favor | La cuenta, por favor | a cónta pur favór | El pan y las aceitunas de la mesa se pagan aparte.
É para levar | Es para llevar | é para levár | Si lo tomas allí: «É para comer aqui».
> El camarero se acerca a tu mesa.
< Boa tarde! O que deseja? | ¡Buenas tardes! ¿Qué desea?
- Queria um café | Quería un café
< Com leite? | ¿Con leche?
- Com leite, sem açúcar | Con leche, sin azúcar
< Mais alguma coisa? | ¿Algo más?
- A conta, por favor | La cuenta, por favor
# Pedir ayuda | Encontrar lo básico
Desculpe! | ¡Perdone! | deshcúlp | De tú: «Desculpa».
Onde fica a casa de banho? | ¿Dónde está el baño? | ónde fíca a cáza de báñu | «Ficar» sitúa edificios y lugares.
Preciso de ajuda | Necesito ayuda | presízu de ajúda | «Precisar» lleva siempre «de».
Fala espanhol? | ¿Habla español? | fála shpañól | «Usted» suele omitirse.
Não sei | No lo sé | nãu séi | Sin «lo».
Hoje é segunda-feira | Hoy es lunes | óyi é segúnda féira | De lunes a viernes se cuentan: segunda, terça, quarta…
> Estás perdido en una estación.
- Desculpe! | ¡Perdone!
< Sim, diga. | Sí, dígame.
- Onde fica a casa de banho? | ¿Dónde está el baño?
< Ali ao fundo, à esquerda. | Allí al fondo, a la izquierda.
- Muito obrigado | Muchas gracias
== u3 | A1 | En la calle
# De compras | Comprar ropa y comida
Estou à procura de um casaco | Estoy buscando una chaqueta | shtou à procúra | «Casaco» no es una casa grande: es una chaqueta.
Tem o tamanho M? | ¿Tiene la talla M? | tẽi u tamáñu em | «Tamanho» es talla y tamaño.
Posso experimentar? | ¿Puedo probármelo? | pósu shperimentár | El probador: «o provador».
É muito caro | Es muy caro | é mũitu cáru | Barato se dice igual.
Fico com este | Me quedo con este | fícu cõ ésht | «Ficar com»: quedarse algo.
Posso pagar com cartão? | ¿Puedo pagar con tarjeta? | pósu pagár cõ cartãu | «-ão» es una «a» nasal que se cierra en «u».
> En una tienda de ropa.
< Posso ajudar? | ¿Puedo ayudarle?
- Estou à procura de um casaco | Estoy buscando una chaqueta
< Este é novo. Custa noventa euros. | Este es nuevo. Cuesta noventa euros.
- É muito caro | Es muy caro
< E este, por quarenta? | ¿Y este, por cuarenta?
- Fico com este | Me quedo con este
# Moverse | Preguntar el camino y coger el tren
Como vou para a estação? | ¿Cómo voy a la estación? | cómu vou para a shtasãu | «Para» si vas a quedarte o como destino final; «a», ida y vuelta.
Siga sempre em frente | Siga todo recto | síga sẽpre ẽi frẽt | Izquierda: esquerda. Derecha: direita.
Fica longe daqui? | ¿Está lejos de aquí? | fíca lõye dakí | Cerca: «perto».
Um bilhete para o Porto, por favor | Un billete a Oporto, por favor | ũ biyéte para u pórtu | «lh» suena como nuestra ll. Oporto lleva artículo.
A que horas parte o próximo comboio? | ¿A qué hora sale el próximo tren? | a que óras part u prósimu combóiu | «Comboio» es tren.
O comboio está atrasado | El tren lleva retraso | u combóiu shtá atrazádu | «Atrasado» se dice de trenes y personas.
> En la taquilla.
- Um bilhete para o Porto, por favor | Un billete a Oporto, por favor
< Só ida ou ida e volta? | ¿Solo ida o ida y vuelta?
- Só ida. A que horas parte o próximo comboio? | Solo ida. ¿A qué hora sale el próximo tren?
< Às sete e meia, na linha três. | A las siete y media, en la vía tres.
- Muito obrigado | Muchas gracias
# Quedar | Proponer un plan y una hora
Estás livre hoje à noite? | ¿Estás libre esta noche? | shtásh lívr óyi à nóit | «Hoje à noite»: hoy por la noche.
Vamos ao cinema? | ¿Vamos al cine? | vámush áu sinéma | «Ao» es a + o.
A que horas? | ¿A qué hora? | a que órash | En plural.
Às sete e meia | A las siete y media | àsh set i méia | «À» con acento grave es a + a.
Amanhã não posso, desculpa | Mañana no puedo, perdona | amañã nãu pósu | La «ã» sale por la nariz.
Combinado! | ¡Hecho! ¡Quedamos así! | combinádu | «Combinar» es quedar con alguien.
> Un amigo te llama.
< Estás livre hoje à noite? | ¿Estás libre esta noche?
- Estou! Vamos ao cinema? | ¡Sí! ¿Vamos al cine?
< Boa ideia! A que horas? | ¡Buena idea! ¿A qué hora?
- Às sete e meia | A las siete y media
< Encontramo-nos à porta. | Nos vemos en la puerta.
- Combinado! | ¡Hecho!
== u4 | A1 | La vida diaria
# Tu trabajo | Decir a qué te dedicas
O que fazes na vida? | ¿A qué te dedicas? | u que fázesh na vída | Informal. Formal: «Qual é a sua profissão?».
Sou cozinheiro | Soy cocinero | sou cuziñéiru | Sin artículo, como en español.
Começo a trabalhar às oito | Empiezo a trabajar a las ocho | cumésu a trabayár àsh óitu | La ç suena como una s.
Trabalho de segunda a sexta | Trabajo de lunes a viernes | trabáyu de segúnda a séshta | Se quita «feira» al hablar.
Ao fim de semana estou de folga | El fin de semana libro | áu fĩ de semána shtou de fólga | «Folga» es el día libre.
Gosto do meu trabalho | Me gusta mi trabajo | góshtu du méu trabáyu | «Gostar de»: el sujeto eres tú.
> Charlas con otro invitado en una cena.
< O que fazes na vida? | ¿A qué te dedicas?
- Sou cozinheiro | Soy cocinero
< Também trabalhas ao fim de semana? | ¿También trabajas el fin de semana?
- Não, ao fim de semana estou de folga | No, el fin de semana libro
< E gostas? | ¿Y te gusta?
- Gosto do meu trabalho | Me gusta mi trabajo
# Familia y gustos | Hablar de los tuyos y de lo que te gusta
Tenho dois irmãos | Tengo dos hermanos | táñu dóish irmãush | Hermano: irmão. Hermana: irmã.
És casado? | ¿Estás casado? | ésh cazádu | El estado civil va con «ser».
Gosto de cozinhar | Me gusta cocinar | góshtu de cuziñár | «Gostar» no pierde nunca el «de».
Não gosto de peixe | No me gusta el pescado | nãu góshtu de péish | La x suena aquí «sh».
Prefiro massa | Prefiero la pasta | prefíru mása | «Massa» es pasta. «Pasta» es una carpeta.
O que fazes nos tempos livres? | ¿Qué haces en tu tiempo libre? | u que fázesh nush tẽpush lívresh | En plural.
> Conoces mejor a una compañera.
< O que fazes nos tempos livres? | ¿Qué haces en tu tiempo libre?
- Gosto de cozinhar | Me gusta cocinar
< Que bom! Fazes peixe? | ¡Qué bien! ¿Haces pescado?
- Não gosto de peixe. Prefiro massa | No me gusta el pescado. Prefiero la pasta
< Tens irmãos? | ¿Tienes hermanos?
- Tenho dois irmãos | Tengo dos hermanos
# Un día normal | Contar tu rutina
Levanto-me às sete | Me levanto a las siete | levántume àsh set | Pronombre detrás y con guion.
Depois tomo duche | Después me ducho | depóish tómu dúsh | «Tomar duche» es ducharse.
Vou de bicicleta para o trabalho | Voy en bici al trabajo | vou de bisicléta | Medio de transporte con «de».
Ao meio-dia almoço no escritório | A mediodía como en la oficina | áu méiu día almósu | «Almoçar» es comer a mediodía; «jantar», cenar.
À noite vejo televisão | Por la noche veo la televisión | à nóit véyu televizãu | Sin artículo.
Deito-me cedo | Me acuesto temprano | déitume sédu | «Deitar-se» es acostarse; «echarse».
> Una amiga te pregunta por tu día.
< A que horas te levantas? | ¿A qué hora te levantas?
- Levanto-me às sete | Me levanto a las siete
< E como vais para o trabalho? | ¿Y cómo vas al trabajo?
- Vou de bicicleta para o trabalho | Voy en bici al trabajo
< O que fazes à noite? | ¿Qué haces por la noche?
- À noite vejo televisão | Por la noche veo la televisión
== u5 | A2 | Resolver cosas
# En el médico | Explicar qué te pasa
Tenho uma consulta às dez | Tengo cita a las diez | táñu úma consúlta àsh désh | Cita médica: consulta. En una oficina: marcação.
Doem-me as costas | Me duele la espalda | dóẽime ash cóshtash | «As costas», siempre en plural, así que el verbo también.
Estou com febre desde ontem | Tengo fiebre desde ayer | shtou cõ fébr désde õtẽi | «Estar com» para fiebre, hambre, sueño o frío.
Sou alérgico a frutos secos | Soy alérgico a los frutos secos | sou alérgicu | Igual que en español.
Quantas vezes por dia tomo isto? | ¿Cuántas veces al día tomo esto? | cuántash vézesh pur día | «Vez» es vez; el plural, «vezes».
Preciso de uma baixa médica | Necesito una baja médica | presízu de úma báisha | «Estar de baixa»: estar de baja.
> En la consulta.
< Então, de que se queixa? | A ver, ¿qué le pasa?
- Doem-me as costas | Me duele la espalda
< Desde quando? | ¿Desde cuándo?
- Desde ontem. E estou com febre | Desde ayer. Y tengo fiebre
< Tome estes comprimidos. | Tome estas pastillas.
- Quantas vezes por dia? | ¿Cuántas veces al día?
# Papeleo | Manejarte en una oficina
Queria tratar da residência | Quería tramitar la residencia | quería tratár da rezidénsia | «Tratar de»: ocuparse de una gestión.
De que documentos preciso? | ¿Qué documentos necesito? | de que ducumẽtush presízu | El «de» se va al principio.
Já preenchi o formulário | Ya he rellenado el formulario | yá prẽshí u formuláriu | El pasado simple vale por «he rellenado».
Onde é que assino? | ¿Dónde firmo? | ónde é que asínu | «É que» se cuela en casi todas las preguntas.
Quanto tempo demora? | ¿Cuánto tarda? | cuántu tẽpu demóra | «Demorar» es tardar.
Pode explicar-me isto? | ¿Puede explicarme esto? | pód shplicárme íshtu | Con infinitivo, detrás y con guion.
> En la oficina de atención al ciudadano.
< Bom dia, em que posso ajudar? | Buenos días, ¿en qué puedo ayudarle?
- Queria tratar da residência | Quería tramitar la residencia
< Trouxe o formulário? | ¿Ha traído el formulario?
- Sim, já preenchi o formulário | Sí, ya he rellenado el formulario
< Então só falta a assinatura. | Entonces solo falta la firma.
- Onde é que assino? | ¿Dónde firmo?
# Por teléfono | Llamar y dejar un recado
Estou? | ¿Diga? | shtou | Así se contesta al teléfono en Portugal.
Fala a Ana García | Soy Ana García | fála a ána garsía | Los nombres propios llevan artículo.
Posso falar com a senhora Matos? | ¿Puedo hablar con la señora Matos? | pósu falár cõ a señóra | A menudo también «dona» + nombre.
De momento não está | En este momento no está | de mumẽtu nãu shtá | «De momento», ahora mismo.
Quer deixar recado? | ¿Quiere dejar un recado? | quér deishár recádu | Aceptas con «Quero, sim».
Volto a ligar mais tarde | Vuelvo a llamar más tarde | vóltu a ligár máish tard | «Ligar» es llamar, no ligar.
> Llamas a una empresa.
< Estou? Empresa Matos, bom dia. | ¿Diga? Empresa Matos, buenos días.
- Bom dia, fala a Ana García | Buenos días, soy Ana García
< Em que posso ajudar? | ¿En qué puedo ayudarle?
- Posso falar com a senhora Matos? | ¿Puedo hablar con la señora Matos?
< De momento não está. | En este momento no está.
- Volto a ligar mais tarde | Vuelvo a llamar más tarde
== u6 | A2 | Contar tu vida
# Qué hiciste | Hablar del pasado
O que fizeste no fim de semana? | ¿Qué hiciste el fin de semana? | u que fizésht | Un solo pasado para «hiciste» y «has hecho».
Fui a Braga | Fui a Braga | fúi a brága | «Fui» es de ir y de ser, como en español.
Dormi muito | Dormí mucho | durmí mũitu | Ante verbo, «muito» es mucho; ante adjetivo, muy.
Visitámos uns amigos | Visitamos a unos amigos | vizitámush ũsh amígush | No hay «a» delante de personas.
Choveu o tempo todo | Llovió todo el tiempo | shuvéu u tẽpu tódu | «Todo» puede ir detrás.
Mesmo assim, foi giro | Aun así, estuvo bien | méshmu así fói yíru | «Giro» es bonito, divertido o guapo.
> Lunes en la oficina.
< O que fizeste no fim de semana? | ¿Qué hiciste el fin de semana?
- Fui a Braga | Fui a Braga
< E como esteve o tempo? | ¿Y qué tiempo hizo?
- Choveu o tempo todo | Llovió todo el tiempo
< Oh, que pena! | ¡Vaya, qué pena!
- Mesmo assim, foi giro | Aun así, estuvo bien
# Antes y ahora | Comparar épocas
Antes morava em Sevilha | Antes vivía en Sevilla | ántesh muráva ẽi sevíya | El imperfecto funciona como el español.
Não tinha tempo para o desporto | No tenía tiempo para el deporte | nãu tíña tẽpu | «Tinha» es tenía y también había: tinha comido.
Quando era pequeno, tínhamos um cão | Cuando era pequeño, teníamos un perro | cuándu éra pequénu | «Cão», cães en plural.
Moro cá há dois anos | Vivo aquí desde hace dos años | móru cá á dóish ánush | «Há» + tiempo: hace o desde hace. «Cá» es aquí, donde estamos.
Lisboa é maior do que Sevilha | Lisboa es más grande que Sevilla | lishbóa é maiór du que | Más grande: maior. Mejor: melhor. «Do que» compara.
A comida não é tão boa como em casa | La comida no es tan buena como en casa | a cumída nãu é tãu bóa | Tan… como: tão… como.
> Alguien se interesa por tu historia.
< Há quanto tempo moras cá? | ¿Cuánto llevas aquí?
- Moro cá há dois anos | Vivo aquí desde hace dos años
< E antes, onde moravas? | ¿Y antes, dónde vivías?
- Antes morava em Sevilha | Antes vivía en Sevilla
< Tens saudades de alguma coisa? | ¿Echas algo de menos?
- Da comida! Não é tão boa como em casa | ¡La comida! No es tan buena como en casa
# Planes | Hablar del futuro
Para o ano vou fazer um exame | El año que viene voy a hacer un examen | para u ánu vou fazér | «Ir» + infinitivo, sin «a».
Estou a pensar mudar de casa | Estoy pensando en mudarme | shtou a pẽsár mudár de cáza | «Estar a» + infinitivo es nuestro gerundio.
Quero falar melhor português | Quiero hablar mejor portugués | quéru falár meyór | «Melhor» suena «melyór».
Se calhar vou a casa no verão | A lo mejor voy a casa en verano | se cayár vou a cáza | «Se calhar»: a lo mejor. Muy portugués.
Eu ajudo-te | Yo te ayudo | éu ayúdute | Para ofrecerte, basta el presente.
Oxalá corra bem | Ojalá salga bien | oshalá córra bẽi | «Correr bem»: salir bien.
> Habláis de los próximos meses.
< Quais são os teus planos? | ¿Cuáles son tus planes?
- Estou a pensar mudar de casa | Estoy pensando en mudarme
< Isso dá muito trabalho! | ¡Eso da mucho trabajo!
- Oxalá corra bem | Ojalá salga bien
< Eu ajudo-te, tenho um carro grande. | Yo te ayudo, tengo un coche grande.
- Boa! Se calhar ligo-te | ¡Genial! A lo mejor te llamo
== u7 | B1 | Con criterio
# Dar tu opinión | Opinar y justificar
Acho que é uma boa ideia | Creo que es una buena idea | áshu que é úma bóa idéia | «Achar» es opinar. Indicativo en afirmativa.
Não acho que seja justo | No creo que sea justo | nãu áshu que séya yúshtu | En negativa, conjuntivo, como en español.
Na minha opinião, isso está errado | En mi opinión, eso está mal | na míña opiniãu | «Isso» es eso.
Nisso não concordo contigo | En eso no estoy de acuerdo contigo | nísu nãu concórdu contígu | «Nisso» es em + isso.
Tens razão, mas é caro | Tienes razón, pero es caro | tẽish razãu mash é cáru | «Mas» es siempre «pero».
Depende | Depende | depẽde | Salva cualquier debate.
> Debate sobre los coches en el centro.
< Devíamos proibir os carros no centro. | Deberíamos prohibir los coches en el centro.
- Acho que é uma boa ideia | Creo que es una buena idea
< E as lojas? | ¿Y las tiendas?
- Depende | Depende
< De quê? | ¿De qué?
- Dos autocarros. Na minha opinião, são muito lentos | De los autobuses. En mi opinión, son muy lentos
# Consejos e hipótesis | Aconsejar y hablar de lo que harías
No teu lugar, eu esperava | Yo en tu lugar esperaría | nu téu lugár éu shperáva | Al hablar, el imperfecto sustituye al condicional.
Devias falar com ele | Deberías hablar con él | devíash falár cõ el | «Devias» para aconsejar.
Se tivesse tempo, viajava | Si tuviera tiempo, viajaría | se tivés tẽpu, viayáva | Imperfecto de conjuntivo + imperfecto.
Preferia ter ficado em casa | Habría preferido quedarme en casa | prefería ter ficádu | «Ter» + participio es haber hecho.
Que tal um passeio? | ¿Qué tal un paseo? | que tal ũ paséiu | Propone sin presionar.
Vale a pena | Vale la pena | vál a péna | Igual que en español.
> Un amigo duda si cambiar de trabajo.
< Achas que me devo despedir? | ¿Crees que debo dejar el trabajo?
- No teu lugar, eu esperava | Yo en tu lugar esperaría
< O meu chefe nunca me ouve. | Mi jefe nunca me escucha.
- Devias falar com ele | Deberías hablar con él
< E se não resultar? | ¿Y si no funciona?
- Então procurava outra coisa | Entonces buscaría otra cosa
# Reclamar | Quejarte con educación
Queria fazer uma reclamação | Quería poner una reclamación | quería fazér úma reclamasãu | Puedes pedir el «livro de reclamações».
O aparelho deixou de funcionar | El aparato ha dejado de funcionar | u aparéyu deishóu | «Deixar de» es dejar de.
Queria que me devolvessem o dinheiro | Quería que me devolvieran el dinero | quería que me devolvésẽi u diñéiru | Tras «que», el pronombre va delante.
Não pode ser! | ¡No puede ser! | nãu pód ser | Protesta universal.
Ainda tenho o recibo | Todavía tengo el recibo | aínda táñu u resíbu | «Ainda» es todavía; «já não», ya no.
Não estou de acordo | No estoy de acuerdo | nãu shtou de acórdu | Firme y educado.
> En la tienda, con una cafetera rota.
< Bom dia, o que se passa? | Buenos días, ¿qué pasa?
- O aparelho deixou de funcionar | El aparato ha dejado de funcionar
< Só o podemos reparar. | Solo podemos repararlo.
- Não estou de acordo | No estoy de acuerdo
< Tem o recibo? | ¿Tiene el recibo?
- Tenho. Queria que me devolvessem o dinheiro | Sí. Quería que me devolvieran el dinero
== u8 | B1 | Echar raíces
# Buscar piso | Visitar una vivienda y preguntar
Estou interessado no apartamento | Estoy interesado en el piso | shtou interesádu nu apartamẽtu | «No» es em + o.
Quanto é a renda? | ¿Cuánto es el alquiler? | cuántu é a rẽda | «Renda» es el alquiler. Alquilar es «arrendar».
Aceitam animais? | ¿Admiten mascotas? | aséitãu animáish | También se dice «animais de estimação».
A partir de quando está livre? | ¿A partir de cuándo está libre? | a partír de cuándu | Igual que en español.
As despesas estão incluídas? | ¿Los gastos están incluidos? | ash deshpézash shtãu incluídash | «Despesa» es un gasto.
Quantos meses de caução pedem? | ¿Cuántos meses de fianza piden? | cuántush mézesh de causãu | «Caução» es fianza.
> Visitas un piso con la propietaria.
< Então, gosta? | ¿Qué, le gusta?
- Gosto. Estou interessado no apartamento | Sí. Estoy interesado en el piso
< Que bom. Tem perguntas? | Qué bien. ¿Tiene preguntas?
- Quanto é a renda? | ¿Cuánto es el alquiler?
< 800 euros. | 800 euros.
- E as despesas estão incluídas? | ¿Y los gastos están incluidos?
# La entrevista | Hablar de tu experiencia
Trabalhei cinco anos num lar de idosos | Trabajé cinco años en una residencia de mayores | trabayéi sĩcu ánush | «Num» es em + um.
Tenho trabalhado como tradutora | Últimamente he trabajado de traductora | táñu trabayádu | «Tenho» + participio: algo repetido hasta hoy.
O meu ponto forte é a paciência | Mi punto fuerte es la paciencia | u méu põtu fórt | Punto débil: ponto fraco.
Aprendo depressa e gosto de trabalhar em equipa | Aprendo rápido y me gusta trabajar en equipo | aprẽdu deprésa | «Equipa», en femenino.
Embora tenha pouca experiência, estou motivado | Aunque tengo poca experiencia, estoy motivado | embóra táña póca | «Embora» exige siempre conjuntivo.
Quando poderia começar? | ¿Cuándo podría empezar? | cuándu pudería cumesár | Condicional de cortesía.
> En una entrevista de trabajo.
< Fale-me um pouco de si. | Hábleme un poco de usted.
- Trabalhei cinco anos num lar de idosos | Trabajé cinco años en una residencia de mayores
< Qual é o seu ponto forte? | ¿Cuál es su punto fuerte?
- O meu ponto forte é a paciência | Mi punto fuerte es la paciencia
< Muito bem. Tem perguntas? | Muy bien. ¿Tiene preguntas?
- Quando poderia começar? | ¿Cuándo podría empezar?
# Con los vecinos | Resolver problemas de convivencia
Podia baixar a música, por favor? | ¿Podría bajar la música, por favor? | pudía baishár a múzica | «Podia» suaviza la petición.
Não consigo dormir com este barulho | No puedo dormir con este ruido | nãu consígu durmír | «Conseguir» es poder, ser capaz.
Peço desculpa, não sabia | Pido perdón, no lo sabía | pésu deshcúlpa | Más formal que «desculpe».
Não foi por mal | Fue sin mala intención | nãu fói pur mal | Para quitar hierro.
Quando houver festa, avise-me | Cuando haya fiesta, avíseme | cuándu ouvér féshta | «Houver» es futuro de conjuntivo: obligatorio aquí.
De certeza que encontramos uma solução | Seguro que encontramos una solución | de sertéza | «De certeza»: seguro.
> Bajas a hablar con el vecino de abajo.
< Sim, diga? | ¿Sí, dígame?
- Podia baixar a música, por favor? | ¿Podría bajar la música, por favor?
< Ah! Está muito alta? | ¡Ah! ¿Está muy alta?
- Não consigo dormir com este barulho | No puedo dormir con este ruido
< Peço desculpa. | Le pido perdón.
- Não faz mal. Quando houver festa, avise-me | No pasa nada. Cuando haya fiesta, avíseme
== u9 | B2 | Argumentar y matizar
# Debatir | Conceder, rebatir y concluir
Percebo o que dizes, mas vejo a questão de outra forma | Entiendo lo que dices, pero yo lo veo de otra manera | persébu u que dízesh | Concede antes de rebatir.
Pode ser, mas não me convence | Puede ser, pero no me convence | pód ser mash nãu me convẽse | Con «não», el pronombre va delante.
Convém não esquecer as consequências | Conviene no olvidar las consecuencias | convẽi nãu shquesér | Impersonal y elegante.
Quanto mais esperarmos, mais caro fica | Cuanto más esperemos, más caro sale | cuántu máish shperármush | Futuro de conjuntivo tras «quanto mais».
Isso não invalida o facto de termos de agir | Eso no quita que tengamos que actuar | ísu nãu inválida u fáctu | «De termos»: infinitivo con persona.
De um modo geral, estou de acordo | En líneas generales, estoy de acuerdo | de ũ módu yerál | Cierra sin discutir.
> Un debate sobre el teletrabajo.
< Em casa ninguém trabalha a sério. | En casa nadie trabaja en serio.
- Percebo o que dizes, mas vejo a questão de outra forma | Entiendo lo que dices, pero yo lo veo de otra manera
< Então? | ¿Y eso?
- Convém não esquecer o tempo dos transportes | Conviene no olvidar el tiempo de los transportes
< E o contacto com a equipa? | ¿Y el contacto con el equipo?
- Nisso, de um modo geral, estou de acordo | En eso, en líneas generales, estoy de acuerdo
# Sonar natural | Las palabritas pois, lá, então, é que
Pois é! | ¡Eso es! ¡Pues sí! | póish é | «Pois» da la razón. Se usa sin parar.
Anda lá, vem connosco! | ¡Venga, vente con nosotros! | ánda lá vẽi connóscu | «Lá» anima o insiste.
Então, como é que é? | ¿Qué, cómo va eso? | entãu cómu é que é | Saludo entre amigos.
Sei lá! | ¡Yo qué sé! | séi lá | Aquí «lá» lo niega todo.
Ele é que sabe | Él sabrá | el é que sábe | «É que» señala a la persona.
Vens, não vens? | Vienes, ¿no? | vẽish nãu vẽish | Se repite el verbo en lugar de decir «¿no?».
> Una amiga te convence para salir.
< Vamos à praia. Anda lá, vem connosco! | Vamos a la playa. ¡Venga, vente con nosotros!
- Que bom! E quando é que vão? | ¡Qué bien! ¿Y cuándo vais?
< Agora mesmo. | Ahora mismo.
- Tenho de trabalhar. É a vida! | Tengo que trabajar. ¡Es lo que hay!
< Pois é… Mas amanhã vens, não vens? | Pues sí… Pero mañana vienes, ¿no?
- Claro, liga-me! | ¡Claro, llámame!
# Actualidad | Comentar noticias y causas
Segundo o relatório, os preços subiram | Según el informe, los precios han subido | segúndu u relatóriu | «Relatório» es informe, no relato.
O ministro terá apresentado a demissão | Al parecer, el ministro ha dimitido | u minístru terá aprezẽtádu | Futuro compuesto: información sin confirmar.
Isso deve-se sobretudo à inflação | Se debe sobre todo a la inflación | ísu dévese sobretúdu | «Dever-se a»: deberse a.
O governo tem sido muito criticado | Están criticando mucho al Gobierno | u guvérnu tẽi sídu | Insistente y reciente: «tem sido».
Em comparação com o ano passado, melhorou | En comparación con el año pasado, ha mejorado | ẽi cõparasãu cõ u ánu pasádu | Pasado simple también aquí.
Resta saber se isso chega | Está por ver si eso basta | réshta sabér | «Chegar» es llegar y también bastar.
> Comentáis las noticias en el desayuno.
< Ouviste as notícias sobre o ministro? | ¿Has oído las noticias sobre el ministro?
- Terá apresentado a demissão | Al parecer, ha dimitido
< E porque é que está tudo tão caro? | ¿Y por qué está todo tan caro?
- Isso deve-se sobretudo à inflação | Se debe sobre todo a la inflación
< Há novas medidas. | Hay medidas nuevas.
- Resta saber se isso chega | Está por ver si eso basta
== u10 | B2 | Vida profesional
# Negociar | Pedir condiciones y llegar a un acuerdo
Estava a contar com um pouco mais | Contaba con un poco más | shtáva a cõtár | Elegante para decir que es poco.
Isso é negociável | Eso es negociable | ísu é negosiável | Plural: negociáveis.
Aceito, desde que tenha horário flexível | Acepto, siempre que tenga horario flexible | aséitu désde que táña | «Desde que» + conjuntivo es una condición.
Seria possível chegarmos a um meio-termo? | ¿Sería posible llegar a un término medio? | sería posível shegármush | «Chegarmos»: nosotros, con infinitivo.
Gostava de pensar no assunto até amanhã | Me gustaría pensarlo hasta mañana | goshtáva de pẽsár | «Assunto» es asunto o tema.
Então ficamos assim | Entonces quedamos así | entãu ficámush así | Cierra el trato.
> Hablas de tu sueldo.
< Podemos oferecer-lhe 1.500 euros. | Podemos ofrecerle 1.500 euros.
- Estava a contar com um pouco mais | Contaba con un poco más
< De momento é difícil. | De momento es difícil.
- Aceito, desde que tenha horário flexível | Acepto, siempre que tenga horario flexible
< Isso é negociável. | Eso es negociable.
- Ótimo. Então ficamos assim | Estupendo. Entonces quedamos así
# Presentar | Exponer un tema con orden
Gostaria de apresentar o nosso projeto | Me gustaría presentar nuestro proyecto | goshtaría de aprezẽtár u nósu pruyétu | «Gostaria» es más formal que «gostava».
Em primeiro lugar, vou falar dos números | En primer lugar, hablaré de las cifras | ẽi priméiru lugár | Después: «em segundo lugar», «por fim».
Como podem ver, as vendas aumentaram | Como pueden ver, las ventas han aumentado | cómu pódẽi ver | «Vocês» o «os senhores», según el público.
Daí surge uma questão importante | De ahí surge una cuestión importante | daí súrye úma queshtãu | «Questão» es cuestión o pregunta.
Indo direto ao assunto | Yendo al grano | ĩdu dirétu áu asũtu | Gerundio: aquí sí se usa.
Se tiverem dúvidas, estejam à vontade | Si tienen dudas, adelante | se tivérẽi dúvidash | Con «se» hacia el futuro: «tiverem».
> Presentas resultados a la dirección.
- Gostaria de apresentar o nosso projeto | Me gustaría presentar nuestro proyecto
< Faça favor, temos dez minutos. | Adelante, tenemos diez minutos.
- Como podem ver, as vendas aumentaram | Como pueden ver, las ventas han aumentado
< E os custos? | ¿Y los costes?
- Baixaram. Indo direto ao assunto, vale a pena | Han bajado. Yendo al grano, vale la pena
< Convincente! | ¡Convincente!
# Resolver conflictos | Aclarar malentendidos
Acho que houve um mal-entendido | Creo que ha habido un malentendido | áshu que ouv ũ mal ẽtẽdídu | Sin culpar a nadie.
Não era isso que eu queria dizer | No era eso lo que quería decir | nãu éra ísu que éu quería dizér | Aclara sin discutir.
Devia ter falado contigo mais cedo | Debería haber hablado contigo antes | devía ter faládu contígu | «Mais cedo»: antes, más pronto.
Compreendo que estejas chateado | Entiendo que estés molesto | cõpriẽdu que shtéyash shateádu | «Chatear» es fastidiar. Informal.
Vamos por partes | Vayamos por partes | vámush pur pártesh | Igual que en español.
Águas passadas! | ¡Agua pasada! | águash pasádash | En plural.
> Un compañero está molesto contigo.
< Criticaste-me à frente de todos. | Me criticaste delante de todos.
- Não era isso que eu queria dizer | No era eso lo que quería decir
< Mas magoou-me. | Pero me dolió.
- Compreendo que estejas chateado | Entiendo que estés molesto
< Da próxima vez, diz-me diretamente. | La próxima vez dímelo directamente.
- Combinado. Águas passadas? | Hecho. ¿Agua pasada?
`);

export const COURSE = weave(MAIN, VOCAB_UNITS);
export const LESSONS = lessonsOf(COURSE);
export const PHRASES = phrasesOf(LESSONS);
