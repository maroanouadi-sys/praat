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
Sou alérgico a frutos secos | Soy alérgico a los frutos secos | sou aléryicu | Igual que en español.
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
== u11 | A0 | Cosas de cada día
# Preguntas básicas | Preguntar qué, quién, dónde y cuándo
O que é isto? | ¿Qué es esto? | u ke é íshtu | Señala y pregunta: vale para todo.
Quem é? | ¿Quién es? | kãi é | «Quem» es quién.
Onde fica a estação? | ¿Dónde está la estación? | ónd fíka a shtasãu | Para edificios y lugares fijos se usa «ficar».
Quando vens? | ¿Cuándo vienes? | kuándu váinsh
Porquê? | ¿Por qué? | purké | Solo o al final lleva acento. Delante de la frase: «porque é que…?».
Quanto custa? | ¿Cuánto cuesta? | kuántu kúshta
Qual é o teu? | ¿Cuál es el tuyo? | kuál é u téu | «Qual» es cuál.
> Un niño de la familia te enseña un dibujo.
< Olha! | ¡Mira!
- O que é isto? | ¿Qué es esto?
< É a minha casa. | Es mi casa.
- E quem é? | ¿Y quién es?
< És tu! | ¡Eres tú!
# Hambre y sed | Decir qué te apetece
Tenho fome | Tengo hambre | tãñu fóm | «Fome» es femenino: muita fome.
Tenho sede | Tengo sed | tãñu séd
Queria uma água, se faz favor | Quería un agua, por favor | kería úma ágüa se fash favór | Di «fresca» o «natural»: fría o del tiempo.
Queres comer alguma coisa? | ¿Quieres comer algo? | kérsh kumér algúma kóiza | «Alguma coisa» es algo.
Aceito, obrigado | Sí, gracias | asáitu obrigádu | «Lo acepto». Un «obrigado» solo puede sonar a no.
Não quero mais, obrigado | No quiero más, gracias | nãu kéru máish obrigádu
Está muito bom | Está muy bueno | shtá mũitu bõ
> Estás en casa de una amiga.
< Tens fome? | ¿Tienes hambre?
- Sim, tenho fome | Sí, tengo hambre
< Há pão e queijo. | Hay pan y queso.
- Está muito bom! | ¡Está muy bueno!
< Queres mais? | ¿Quieres más?
- Não quero mais, obrigado | No quiero más, gracias
# Colores y tamaños | Describir cosas sencillas
O carro é vermelho | El coche es rojo | u kárru é vermélhu | Falso amigo: «vermelho» es rojo, y «roxo» es morado.
A mala é azul | El bolso es azul | a mála é azúl | «Mala» es bolso o maleta. Mala persona es «má».
É grande demais | Es demasiado grande | é grand demáish | «Demais» va detrás.
Tem mais pequeno? | ¿Lo tiene más pequeño? | tãi máish pekénu | En Portugal se dice «mais pequeno», no «menor».
De que cor gostas? | ¿Qué color te gusta? | de ke kór góshtash | «Gostar» siempre con «de».
Preto ou branco? | ¿Negro o blanco? | prétu o bránku | Negro es «preto».
É muito giro | Es muy bonito | é mũitu yíru | «Giro» es la palabra estrella en Portugal.
> En una tienda de bolsos.
< Esta mala é nova. | Este bolso es nuevo.
- É gira, mas é grande demais | Es bonita, pero es demasiado grande
< E esta? Preta ou branca? | ¿Y esta? ¿Negra o blanca?
- Preta, se faz favor | Negra, por favor
== u12 | A0 | Tu mundo
# La familia | Presentar a los tuyos
Esta é a minha mãe | Esta es mi madre | éshta é a míña mãi | El posesivo lleva artículo: «a minha».
O meu pai chama-se Luís | Mi padre se llama Luis | u méu pái sháma-se luísh
Tenho um irmão | Tengo un hermano | tãñu um irmãu | Hermana es «irmã».
Tens filhos? | ¿Tienes hijos? | tãinsh fílhush | La lh es nuestra ll de antes: li.
A minha filha tem três anos | Mi hija tiene tres años | a míña fílha tãi trésh ánush
Somos casados | Estamos casados | sómush kazádush | Con «ser», no con «estar».
Os meus pais vivem em Espanha | Mis padres viven en España | ush méush páish vívãi ãi shpáña | «Pais» son los padres; «país» lleva acento.
> Enseñas una foto en el móvil.
< Quem é? | ¿Quién es?
- Esta é a minha mãe | Esta es mi madre
< E a menina? | ¿Y la niña?
- É a minha filha. Tem três anos | Es mi hija. Tiene tres años
< Que gira! | ¡Qué mona!
# El tiempo | Hablar del tiempo que hace
Como está o tempo? | ¿Qué tiempo hace? | kómu shtá u témpu
Está a chover | Está lloviendo | shtá a shuvér | Gerundio español = estar a + infinitivo.
Hoje está frio | Hoy hace frío | óyi shtá fríu | El tiempo va con «estar».
Está sol | Hace sol | shtá sól
Amanhã vai estar calor | Mañana va a hacer calor | amañã vái shtár kalór | «Ir» + infinitivo, sin «a».
Tenho frio | Tengo frío | tãñu fríu
Leva um casaco | Llévate una chaqueta | léva um kazáku
> Vais a salir a pasear.
< Como está o tempo? | ¿Qué tiempo hace?
- Está sol, mas está frio | Hace sol, pero hace frío
< Então leva um casaco! | ¡Entonces llévate una chaqueta!
- Sim, tenho frio | Sí, tengo frío
# Cómo te sientes | Decir cómo estás
Estou cansado | Estoy cansado | shtó kansádu | Una mujer dice «cansada».
Não me sinto bem | No me encuentro bien | nãu me síntu bãi | Con «não», el pronombre va delante.
Estou doente | Estoy enfermo | shtó duént | Vale para hombre y mujer.
Que bom! | ¡Qué bien! | ke bõ
Tens medo? | ¿Tienes miedo? | tãinsh médu
O que se passa? | ¿Qué pasa? | u ke se pása | Para interesarte por alguien.
As melhoras! | ¡Que te mejores! | ash melhórash | Se dice siempre a quien está enfermo.
> Una compañera te ve mala cara.
< O que se passa? | ¿Qué pasa?
- Não me sinto bem | No me encuentro bien
< Estás doente? | ¿Estás enfermo?
- Sim, e estou cansado | Sí, y estoy cansado
< Vai para casa. As melhoras! | Vete a casa. ¡Que te mejores!
== u13 | A1 | Mi gente y yo
# Describir personas | Decir cómo es alguien
Como é que ele é? | ¿Cómo es él? | kómu é ke el é | «É que» no significa nada: da ritmo a la pregunta.
Ela tem o cabelo comprido | Tiene el pelo largo | éla tãi u kabélu kumprídu | Falso amigo: «comprido» es largo; «largo», ancho.
Ele é alto e magro | Es alto y delgado | el é áltu i mágru
Ela usa óculos | Lleva gafas | éla úza ókulush | «Óculos» son gafas; un «copo» es un vaso.
O meu chefe é muito simpático | Mi jefe es muy simpático | u méu shéf é mũitu simpátiku
Ela é mais nova do que eu | Es más joven que yo | éla é máish nóva du ke éu | De personas: «mais novo» es más joven.
Ele ri-se muito | Se ríe mucho | el rí-se mũitu
> Buscas a un amigo en una fiesta.
< Como é que ele é? | ¿Cómo es él?
- Ele é alto e magro | Es alto y delgado
< Usa óculos? | ¿Lleva gafas?
- Sim, e ri-se muito | Sí, y se ríe mucho
< Ah, está ali! | ¡Ah, está allí!
# Tiempo libre | Hablar de aficiones
Gosto de jogar à bola | Me gusta jugar al fútbol | góshtu de yugár a bóla | «Jogar» para deportes y juegos.
Sabes nadar? | ¿Sabes nadar? | sábsh nadár
Prefiro ouvir música | Prefiero escuchar música | prefíru ouvír múzika | «Ouvir» es oír y escuchar.
Do que mais gosto é de estar na rua | Lo que más me gusta es estar en la calle | du ke máish góshtu é de shtár na rrúa
Duas vezes por semana | Dos veces por semana | dúash vézish pur semána
Tocas algum instrumento? | ¿Tocas algún instrumento? | tókash algúm instruméntu | «Tocar» solo es para la música.
Apetece-te ir ao cinema? | ¿Te apetece ir al cine? | apetés-te ir áu sinéma
> Conoces a un compañero de deporte.
< O que gostas de fazer? | ¿Qué te gusta hacer?
- Gosto de jogar à bola | Me gusta jugar al fútbol
< Quantas vezes? | ¿Con qué frecuencia?
- Duas vezes por semana | Dos veces por semana
< Vamos jogar hoje. Queres vir? | Hoy vamos a jugar. ¿Quieres venir?
- Quero! | ¡Sí, quiero!
# Invitar a casa | Recibir a alguien y ser buen invitado
Entra, fica à vontade | Pasa, como en tu casa | éntra fíka a vontád | «À vontade»: a tus anchas.
Isto é para ti | Esto es para ti | íshtu é pára ti
Senta-te aqui | Siéntate aquí | sénta-t akí
Posso ajudar? | ¿Puedo ayudar? | pósu ayudár
Estava tudo ótimo | Estaba todo buenísimo | shtáva túdu ótimu
Tenho de ir embora | Tengo que irme | tãñu de ir embóra | Obligación: ter de.
Obrigada pelo convite | Gracias por la invitación | obrigáda pélu kõvít | «Pelo» es por + o.
> Llegas a cenar a casa de unos amigos.
< Olá! Entra, fica à vontade. | ¡Hola! Pasa, como en tu casa.
- Isto é para ti | Esto es para ti
< Oh, flores! Obrigada! | ¡Oh, flores! ¡Gracias!
- Posso ajudar? | ¿Puedo ayudar?
< Não, senta-te aqui. | No, siéntate aquí.
== u14 | A1 | Fuera de casa
# En el restaurante | Reservar, pedir y pagar
Uma mesa para dois, se faz favor | Una mesa para dos, por favor | úma méza pára dóish se fash favór
Já escolheram? | ¿Ya han elegido? | yá shkulhérãu | Lo pregunta el camarero.
Vou querer a sopa | Tomaré la sopa | vó kerér a sópa | Portugal es país de sopas: caldo verde, de legumbres…
Tem algum prato sem carne? | ¿Tienen algún plato sin carne? | tãi algúm prátu sãi kárn
Isto não pedi | Esto no lo he pedido | íshtu nãu pedí | Las aceitunas y el pan de la mesa se cobran: puedes devolverlos.
A conta, por favor | La cuenta, por favor | a kónta pur favór
Pode ficar com o troco | Quédese con el cambio | pód fikár kõ u tróku | Falso amigo: «troco» es el cambio.
> Cenáis en una casa de comidas.
< Já escolheram? | ¿Ya han elegido?
- Vou querer a sopa | Tomaré la sopa
< E para beber? | ¿Y para beber?
- Uma água fresca | Un agua fría
< Mais alguma coisa? | ¿Algo más?
- Não, a conta, por favor | No, la cuenta, por favor
# En el hotel | Alojarte y resolver lo básico
Tenho uma reserva | Tengo una reserva | tãñu úma rrezérva
É para três noites | Es para tres noches | é pára trésh nóitsh
O pequeno-almoço está incluído? | ¿El desayuno está incluido? | u pekénu almósu shtá inkluídu
Qual é a palavra-passe? | ¿Cuál es la contraseña? | kuál é a palávra pás
O chuveiro não funciona | La ducha no funciona | u shuváiru nãu funsióna
Até que horas posso sair? | ¿Hasta qué hora puedo dejar la habitación? | até ke órash pósu saír
Posso deixar aqui as malas? | ¿Puedo dejar aquí las maletas? | pósu daishár akí ash málash
> Llegas a la recepción.
< Boa noite! | ¡Buenas noches!
- Boa noite. Tenho uma reserva | Buenas noches. Tengo una reserva
< Em que nome? | ¿A qué nombre?
- García, para três noites | García, para tres noches
< Quarto doze, aqui tem a chave. | Habitación doce, aquí tiene la llave.
- O pequeno-almoço está incluído? | ¿El desayuno está incluido?
# En tren y en bus | Viajar sin perderte
Este autocarro vai para o centro? | ¿Este autobús va al centro? | ésht autokárru vái pára u séntru | En Brasil es «ônibus»; en Portugal, «autocarro».
Onde tenho de mudar? | ¿Dónde tengo que hacer transbordo? | ónd tãñu de mudár
Este lugar está livre? | ¿Está libre este sitio? | ésht lugár shtá lívr
O comboio foi cancelado | El tren ha sido cancelado | u kombóiu fói kanseládu | «Comboio» es tren.
De que linha parte? | ¿De qué vía sale? | de ke líña párt
Perdi a ligação | He perdido el enlace | perdí a ligasãu
Próxima paragem: Câmara Municipal | Próxima parada: ayuntamiento | prósima paráyãi kámara munisipál
> En un andén, con anuncios por megafonía.
- Desculpe, este comboio vai para Faro? | Perdone, ¿este tren va a Faro?
< Não, esse foi cancelado. | No, ese ha sido cancelado.
- Oh não! Onde tenho de mudar? | ¡Oh, no! ¿Dónde tengo que hacer transbordo?
< No Pinhal Novo. | En Pinhal Novo.
- E de que linha parte? | ¿Y de qué vía sale?
< Da linha quatro. | De la vía cuatro.
== u15 | A2 | Vida social
# Un cumpleaños | Felicitar y charlar en una fiesta
Muitos parabéns! | ¡Muchas felicidades! | mũitush parabãish | «Parabéns» también felicita por un logro.
Quantos anos fazes? | ¿Cuántos cumples? | kuántush ánush fázish | «Fazer anos» es cumplir años.
Trouxe-te uma prenda | Te he traído un regalo | trós-t úma prénda | «Trouxe»: la x suena s.
Não era preciso! | ¡No hacía falta! | nãu éra presízu | Al recibir un regalo.
De onde se conhecem? | ¿De qué os conocéis? | de ónd se kuñésãi
Vamos fazer um brinde! | ¡Vamos a brindar! | vámush fazér um brínd
Serve-te à vontade | Sírvete lo que quieras | sérv-t a vontád
> Llegas a la fiesta de una compañera.
- Muitos parabéns! | ¡Muchas felicidades!
< Obrigada! Ainda bem que vieste. | ¡Gracias! Qué bien que hayas venido.
- Trouxe-te uma prenda | Te he traído un regalo
< Não era preciso! | ¡No hacía falta!
- Era, era! De onde se conhecem? | ¡Claro que sí! ¿De qué os conocéis?
< Da escola. Serve-te à vontade! | Del colegio. ¡Sírvete lo que quieras!
# Comparar | Decir qué es mejor, igual o peor
Lisboa é maior do que Braga | Lisboa es más grande que Braga | lishbóa é maiór du ke brága | Nunca «mais grande»: se dice «maior».
É tão caro como aqui | Es tan caro como aquí | é tãu káru kómu akí
O café era melhor | El café era mejor | u kafé éra melhór
O mais barato é o autocarro | Lo más barato es el autobús | u máish barátu é u autokárru
Bebo mais chá do que café | Bebo más té que café | bébu máish shá du ke kafé
Hoje está pior do que ontem | Hoy está peor que ayer | óyi shtá piór du ke óntãi
No verão é muito mais bonito | En verano es mucho más bonito | nu verãu é mũitu máish bunítu | «Muito» es muy y también mucho.
> Elegís dónde pasar el fin de semana.
< Vamos a Braga ou a Lisboa? | ¿Vamos a Braga o a Lisboa?
- Lisboa é maior do que Braga | Lisboa es más grande que Braga
< Mas é mais cara. | Pero es más cara.
- O mais barato é o autocarro | Lo más barato es el autobús
< Pois é. E o mais rápido? | Es verdad. ¿Y lo más rápido?
- O comboio, mas é mais caro | El tren, pero es más caro
# Los vecinos | Presentarte y pedir favores
Acabei de me mudar | Acabo de mudarme | akabái de me mudár | «Acabar de» suele ir en pasado: acabei.
Moro no terceiro andar | Vivo en el tercer piso | móru nu tersáiru andár | «Andar» es también la planta.
Pode receber uma encomenda por mim? | ¿Puede recoger un paquete por mí? | pód resebér úma enkoménda pur mĩ | «Encomenda» es un paquete.
Empresta-me um balde? | ¿Me presta un cubo? | empréshta-m um báld
Quando passa a recolha do lixo? | ¿Cuándo pasa la recogida de basura? | kuándu pása a rrekólha du líshu
Apareça quando quiser | Pásese cuando quiera | aparésa kuándu kizér | «Quiser»: futuro de subjuntivo, muy vivo en portugués.
Peço desculpa pelo barulho | Disculpe por el ruido | pésu deshkúlpa pélu barúlhu
> Te cruzas con una vecina en la escalera.
- Boa tarde, acabei de me mudar | Buenas tardes, acabo de mudarme
< Ah, bem-vindo! Em que andar? | ¡Ah, bienvenido! ¿En qué piso?
- Moro no terceiro andar | Vivo en el tercer piso
< Eu no primeiro. Apareça quando quiser! | Yo en el primero. ¡Pásese cuando quiera!
- Obrigado! Quando passa a recolha do lixo? | ¡Gracias! ¿Cuándo pasa la recogida de basura?
< À terça. | Los martes.
== u16 | A2 | Resolver problemas
# Banco y correo | Abrir una cuenta y enviar un paquete
Queria abrir uma conta | Quería abrir una cuenta | kería abrír úma kónta | Te pedirán el NIF, el número fiscal.
Onde posso levantar dinheiro? | ¿Dónde puedo sacar dinero? | ónd pósu levantár diñáiru | El cajero se llama «multibanco».
Perdi o meu cartão | He perdido mi tarjeta | perdí u méu kartãu
Pode cancelá-lo, por favor? | ¿Puede anularla, por favor? | pód kanselá-lu pur favór | El infinitivo pierde la r ante «lo».
Quero enviar uma encomenda para Espanha | Quiero enviar un paquete a España | kéru enviár úma enkoménda pára shpáña
Quanto tempo demora? | ¿Cuánto tarda? | kuántu témpu demóra
Assine aqui, se faz favor | Firme aquí, por favor | asín akí se fash favór
> En la oficina de correos.
- Quero enviar uma encomenda para Espanha | Quiero enviar un paquete a España
< Normal ou expresso? | ¿Normal o urgente?
- Normal. Quanto tempo demora? | Normal. ¿Cuánto tarda?
< Quatro ou cinco dias. | Cuatro o cinco días.
- Está bem. Posso pagar com cartão? | De acuerdo. ¿Puedo pagar con tarjeta?
# En la farmacia | Explicar síntomas y entender la dosis
Tem alguma coisa para a tosse? | ¿Tiene algo para la tos? | tãi algúma kóiza pára a tós
Estou constipado | Estoy resfriado | shtó konshtipádu | Como «constipado» en España. Estreñido es «ter prisão de ventre».
É preciso receita? | ¿Hace falta receta? | é presízu resáita
Três vezes por dia, depois de comer | Tres veces al día, después de comer | trésh vézish pur día depóish de kumér
Arde um bocadinho | Escuece un poquito | árd um bukadíñu
Sou alérgico à penicilina | Soy alérgico a la penicilina | só aléryiku a penisilína
Se não melhorar, vá ao médico | Si no mejora, vaya al médico | se nãu melhorár vá áu médiku | «Se» + futuro de subjuntivo.
> En la farmacia, con mala voz.
- Boa tarde, tem alguma coisa para a tosse? | Buenas tardes, ¿tiene algo para la tos?
< Há quanto tempo tem tosse? | ¿Cuánto tiempo lleva con tos?
- Desde segunda. Estou constipado | Desde el lunes. Estoy resfriado
< Tome este xarope três vezes por dia. | Tome este jarabe tres veces al día.
- É preciso receita? | ¿Hace falta receta?
< Não, não é preciso. | No, no hace falta.
# Averías | Avisar de que algo no va
O aquecimento está avariado | La calefacción está averiada | u akesiméntu shtá avariádu
O lava-loiça está entupido | El fregadero está atascado | u láva lóisa shtá entupídu
Estamos sem luz desde ontem | Estamos sin luz desde ayer | shtámush sãi lush désd óntãi
Pode mandar alguém? | ¿Puede mandar a alguien? | pód mandár algãi | Sin «a» ante personas: mandar alguém.
A que horas lhe dá jeito? | ¿A qué hora le viene bien? | a ke órash lhe dá yáitu | «Dar jeito» es venir bien.
Está a pingar do teto | Está goteando del techo | shtá a pingár du tétu
Quem paga o arranjo? | ¿Quién paga el arreglo? | kãi pága u arrányu
> Llamas a tu casera.
- Bom dia, o aquecimento está avariado | Buenos días, la calefacción está averiada
< Desde quando? | ¿Desde cuándo?
- Desde ontem. Pode mandar alguém? | Desde ayer. ¿Puede mandar a alguien?
< Sim, amanhã às nove. Dá-lhe jeito? | Sí, mañana a las nueve. ¿Le viene bien?
- Dá. E quem paga o arranjo? | Sí. ¿Y quién paga el arreglo?
< Eu, claro. | Yo, claro.
== u17 | B1 | Relaciones y emociones
# Emociones | Hablar de lo que sientes
Estou preocupado com o meu pai | Estoy preocupado por mi padre | shtó preokupádu kõ u méu pái | Preocupado «com».
Fiquei muito contente | Me puse muy contento | fikái mũitu kontént | Los cambios de ánimo van con «ficar».
Ele desiludiu-me | Me decepcionó | el dezeludíu-m
Ela tem orgulho em ti | Está orgullosa de ti | éla tãi orgúlhu ãi ti | «Ter orgulho em».
Este barulho irrita-me | Este ruido me pone de los nervios | ésht barúlhu irríta-m
Tenho saudades da minha família | Echo de menos a mi familia | tãñu saudádsh da míña família
Já não aguento mais | Ya no aguanto más | yá nãu agüéntu máish
> Una amiga nota que estás raro.
< Estás tão calado. O que tens? | Estás muy callado. ¿Qué te pasa?
- Estou preocupado com o meu pai | Estoy preocupado por mi padre
< Ele está doente? | ¿Está enfermo?
- Está. E tenho saudades da minha família | Sí. Y echo de menos a mi familia
< Liga-lhe hoje. | Llámalo hoy.
- Tens razão | Tienes razón
# Pedir perdón | Disculparte y arreglar las cosas
Peço imensa desculpa | Lo siento muchísimo | pésu iménsa deshkúlpa
A culpa foi minha | Fue culpa mía | a kúlpa fói míña
Não te queria magoar | No quería hacerte daño | nãu te kería maguár | «Magoar» es herir, por dentro o por fuera.
Perdoas-me? | ¿Me perdonas? | perdóash-m
O que lá vai, lá vai | Lo pasado, pasado está | u ke lá vái lá vái
Não volta a acontecer | No volverá a pasar | nãu vólta a akontesér | «Voltar a» es volver a.
Não te guardo rancor | No te guardo rencor | nãu te guárdu rrankór
> Olvidaste la cena con un amigo.
- Peço imensa desculpa | Lo siento muchísimo
< Esperei duas horas por ti. | Te esperé dos horas.
- A culpa foi minha | Fue culpa mía
< Bastava um telefonema. | Bastaba una llamada.
- Não volta a acontecer | No volverá a pasar
< Pronto, o que lá vai, lá vai. | Bueno, lo pasado, pasado está.
# Contar lo que otros dicen | Transmitir mensajes y rumores
Ele disse que vinha mais tarde | Dijo que venía más tarde | el dís ke víña máish tárd
Ela perguntou se tens tempo | Preguntó si tienes tiempo | éla perguntó se tãinsh témpu
A Eva manda-te cumprimentos | Eva te manda recuerdos | a éva mánda-t kumpriméntush | Los nombres propios llevan artículo.
Parece que se vão mudar | Parece que se van a mudar | parés ke se vãu mudár
Ele queria saber onde trabalhas | Quería saber dónde trabajas | el kería sabér ónd trabálhash
Não ouvi falar disso | No he oído hablar de eso | nãu ouví falár dísu
Diz-lhe que me ligue | Dile que me llame | dísh-lhe ke me líg | Aquí sí hay subjuntivo, como en español.
> Tu compañera vuelve de una reunión.
- O que disse o chefe? | ¿Qué ha dicho el jefe?
< Disse que vamos mudar de escritório. | Dijo que vamos a cambiar de oficina.
- Não ouvi falar disso | No he oído hablar de eso
< E perguntou se tens tempo amanhã. | Y preguntó si tienes tiempo mañana.
- Diz-lhe que me ligue | Dile que me llame
== u18 | B1 | Vivir allí de verdad
# Cartas y papeles | Entender y responder a la administración
Recebi uma carta das Finanças | He recibido una carta de Hacienda | resebí úma kárta dash finánsash | «As Finanças» es Hacienda.
O que quer dizer esta palavra? | ¿Qué quiere decir esta palabra? | u ke kér dizér éshta palávra
Até quando tenho de responder? | ¿Hasta cuándo tengo para responder? | até kuándu tãñu de reshpondér
Ainda tenho de entregar o pedido | Todavía tengo que entregar la solicitud | aínda tãñu de entregár u pedídu
Falta-me um comprovativo | Me falta un justificante | fálta-m um komprovatívu
Quero apresentar uma reclamação | Quiero presentar una reclamación | kéru aprezentár úma rreklamasãu | Todo negocio debe tener el «livro de reclamações».
Pode dar-me isso por escrito? | ¿Me lo puede dar por escrito? | pód dár-m ísu pur shkrítu
> En una oficina, con una carta en la mano.
- Recebi uma carta das Finanças | He recibido una carta de Hacienda
< Deixe ver. Tem de entregar o pedido. | A ver. Tiene que entregar la solicitud.
- Até quando? | ¿Hasta cuándo?
< Até ao fim do mês. | Hasta fin de mes.
- Pode dar-me isso por escrito? | ¿Me lo puede dar por escrito?
# Hijos y colegio | Hablar con la guardería y el colegio
Queria inscrever o meu filho | Quería matricular a mi hijo | kería inshkrevér u méu fílhu
Ainda há vagas? | ¿Quedan plazas? | aínda á vágash | «Vagas» son plazas libres.
A minha filha hoje não pode ir | Mi hija hoy no puede ir | a míña fílha óyi nãu pód ir
Como é que ele vai nas aulas? | ¿Cómo le va en las clases? | kómu é ke el vái nash áulash
Quando é a reunião de pais? | ¿Cuándo es la reunión de padres? | kuándu é a rreuniãu de páish
É a avó que a vai buscar | La recoge su abuela | é a avó ke a vái bushkár | «Avó», abuela; «avô», abuelo. «Ir buscar» es recoger.
Ele dá-se bem com os colegas | Se lleva bien con los compañeros | el dá-se bãi kõ ush kulégash | «Dar-se bem» es llevarse bien.
> Hablas con la maestra de tu hijo.
< Boa tarde, dona Ana. | Buenas tardes, doña Ana.
- Boa tarde. Como é que ele vai nas aulas? | Buenas tardes. ¿Cómo le va en las clases?
< Bem, já fala muito. | Bien, ya habla mucho.
- E com os colegas? | ¿Y con los compañeros?
< Dá-se bem com todos. | Se lleva bien con todos.
- Ainda bem. Quando é a reunião de pais? | Me alegro. ¿Cuándo es la reunión de padres?
# Que no te hablen en español | Mantener la conversación en portugués
Preferia falar português | Preferiría hablar portugués | prefería falár purtugésh | Es el imperfecto con valor de condicional: muy portugués.
Ainda estou a aprender, tenha paciência | Todavía estoy aprendiendo, tenga paciencia | aínda shtó a aprendér táña pasiénsia
Como se diz isto em português? | ¿Cómo se dice esto en portugués? | kómu se dish íshtu ãi purtugésh
Não me lembro da palavra | No me acuerdo de la palabra | nãu me lémbru da palávra
Corrija-me à vontade | Corríjame sin problema | kurríya-m a vontád
É aquela coisa para a sopa | Es esa cosa para la sopa | é akéla kóiza pára a sópa | Cuando falta una palabra, descríbela.
Percebi bem? | ¿Lo he entendido bien? | persebí bãi
> En una tienda notan tu acento y te hablan en español.
< ¿Qué desea? | ¿Qué desea?
- Preferia falar português | Preferiría hablar portugués
< Com certeza! O que procura? | ¡Por supuesto! ¿Qué busca?
- Não me lembro da palavra. É aquela coisa para a sopa | No me acuerdo de la palabra. Es esa cosa para la sopa
< Uma concha? | ¿Un cucharón?
- Isso! Uma concha | ¡Eso! Un cucharón
== u19 | B2 | Expresiones y registro
# Expresiones hechas | Usar frases hechas con naturalidad
Isto cheira-me a esturro | Esto me huele a chamusquina | íshtu sháira-m a shtúrru
Deu-me uma branca | Me he quedado en blanco | déu-m úma bránka
Agora é que me apanhaste | Ahí me has pillado | agóra é ke me apañásht
Vamos ao que interessa | Vamos a lo que importa | vámush áu ke interésa
Não tem importância nenhuma | No tiene ninguna importancia | nãu tãi importánsia neñúma
Ele não bate bem da cabeça | Le falta un tornillo | el nãu bát bãi da kabésa | «No le late bien la cabeza». Es coloquial.
Perdi o fio à meada | He perdido el hilo | perdí u fíu a meáda | «El hilo de la madeja».
> Un colega te propone un negocio extraño.
< Pagas hoje e amanhã recebes o dobro. | Pagas hoy y mañana recibes el doble.
- Isto cheira-me a esturro | Esto me huele a chamusquina
< Qual quê, é mesmo seguro! | ¡Qué va, es segurísimo!
- Vamos ao que interessa: quem está por trás? | Vamos a lo que importa: ¿quién está detrás?
< Agora é que me apanhaste. | Ahí me has pillado.
- Então não contes comigo | Entonces no cuentes conmigo
# Hablar formal | Escribir y hablar con distancia
Excelentíssimos Senhores | Estimados señores | shselentísimush señórish | Al escribir se abrevia: «Exmos. Senhores».
Venho por este meio solicitar informações | Me dirijo a ustedes para solicitar información | véñu pur ésht máiu sulisitár informasõish | La fórmula clásica para empezar.
Seria possível responder-me até sexta? | ¿Sería posible que me respondiera el viernes como muy tarde? | sería posível reshpondér-m até sáishta
Pretendo rescindir o contrato | Deseo rescindir el contrato | preténdu reshsindír u kontrátu | «Pretender» aquí es tener intención de.
Fico a aguardar a sua resposta | Quedo a la espera de su respuesta | fíku a aguardár a súa rreshpóshta
Agradeço desde já a atenção | Agradezco de antemano su atención | agradésu désd yá a atensãu
Com os melhores cumprimentos | Atentamente | kõ ush melhórish kumpriméntush | Cierra todo correo formal.
> Llamas a una empresa por un contrato.
- Bom dia, ligo por causa do meu contrato | Buenos días, llamo por mi contrato
< De que se trata, exatamente? | ¿De qué se trata exactamente?
- Pretendo rescindir o contrato | Deseo rescindir el contrato
< Tem de enviar o pedido por escrito. | Tiene que enviar la solicitud por escrito.
- Seria possível dar-me a morada? | ¿Sería posible que me diera la dirección?
< Com certeza. | Por supuesto.
# Reaccionar | Contestar como un nativo
Não pode ser! | ¡No puede ser! | nãu pód sér
Estás a ver? | ¿Lo ves? | shtásh a vér
Deixa-te de coisas! | ¡Déjate de tonterías! | dáisha-t de kóizash
Por mim, tudo bem | Por mí, vale | pur mĩ túdu bãi
Imagino! | ¡Me lo imagino! | imayínu
Não admira! | ¡No me extraña! | nãu admíra | «Admirar» aquí es extrañar.
Lá isso é verdade | Eso sí que es verdad | lá ísu é verdád | Este «lá» no es «allí»: concede la razón.
> Un amigo te cuenta su día.
< O comboio chegou com três horas de atraso. | El tren llegó con tres horas de retraso.
- Não pode ser! | ¡No puede ser!
< Agora estou de mau humor. | Ahora estoy de mal humor.
- Não admira! Vamos beber alguma coisa? | ¡No me extraña! ¿Vamos a tomar algo?
< Por mim, tudo bem. | Por mí, vale.
- Estás a ver? Já sorris | ¿Lo ves? Ya sonríes
== u20 | B2 | Temas de fondo
# Choque cultural | Comparar costumbres sin tópicos
No início, tudo me parecia estranho | Al principio todo me parecía extraño | nu inísiu túdu me paresía shtráñu
Na minha terra janta-se muito mais tarde | En mi tierra se cena mucho más tarde | na míña térra yánta-se mũitu máish tárd
Uma pessoa habitua-se a tudo | Uno se acostumbra a todo | úma pesóa abitúa-se a túdu | «Uma pessoa» es nuestro «uno».
Eu não generalizava | Yo no generalizaría | éu nãu yeneralizáva | Imperfecto en lugar de condicional.
Sinto-me em casa nos dois países | Me siento en casa en los dos países | síntu-m ãi káza nush dóish païzish
O que mais me surpreendeu foi a calma | Lo que más me sorprendió fue la calma | u ke máish me surpriendéu fói a kálma
Depende de como se diz | Depende de cómo se diga | depénd de kómu se dish
> Te preguntan por tus primeros meses.
< Como foi no início, em Portugal? | ¿Cómo fue al principio en Portugal?
- No início, tudo me parecia estranho | Al principio todo me parecía extraño
< Os portugueses são fechados? | ¿Los portugueses son cerrados?
- Eu não generalizava | Yo no generalizaría
< E a comida? | ¿Y la comida?
- A essa, uma pessoa habitua-se depressa | A esa, uno se acostumbra rápido
# Medio ambiente | Debatir sobre clima y consumo
Devíamos deitar menos coisas fora | Deberíamos tirar menos cosas | devíamush daitár ménush kóizash fóra | «Deitar fora» es tirar a la basura.
As alterações climáticas afetam-nos a todos | El cambio climático nos afecta a todos | ash alterasõish klimátikash afétãu-nush a tódush
Seria mais sensato apostar no comboio | Sería más sensato apostar por el tren | sería máish sensátu aposhtár nu kombóiu | Apostar «em».
Só isso não chega | Solo con eso no basta | só ísu nãu shéga | «Chegar» es también bastar.
Quanto menos gastarmos, melhor | Cuanto menos gastemos, mejor | kuántu ménush gashtármush melhór | «Gastarmos»: futuro de subjuntivo.
A meu ver, as proibições servem de pouco | A mi modo de ver, las prohibiciones sirven de poco | a méu vér ash pruibisõish sérvãi de póku
Cada um pode dar o seu contributo | Cada uno puede aportar lo suyo | káda um pód dár u séu kontribútu
> Discutís sobre los vuelos baratos.
< Deviam proibir os voos curtos. | Deberían prohibir los vuelos cortos.
- A meu ver, as proibições servem de pouco | A mi modo de ver, las prohibiciones sirven de poco
< Então o que propões? | ¿Entonces qué propones?
- Seria mais sensato apostar no comboio | Sería más sensato apostar por el tren
< E isso chega? | ¿Y eso basta?
- Só isso não chega | Solo con eso no basta
# Decisiones difíciles | Sopesar opciones y arrepentirte
Estou indeciso entre as duas | Estoy indeciso entre las dos | shtó indesízu éntr ash dúash
Por um lado atrai-me, por outro assusta-me | Por un lado me atrae, por otro me asusta | pur um ládu atrái-m pur ótru asúshta-m
Se tivesse sabido, tinha ficado | Si lo hubiera sabido, me habría quedado | se tivés sabídu tíña fikádu | «Tinha ficado» sustituye al condicional al hablar.
Não me arrependo de nada | No me arrepiento de nada | nãu me arrepéndu de náda
Depois de acontecer, é fácil falar | A toro pasado es fácil hablar | depóish de akontesér é fásil falár
Também não tens de decidir já | Tampoco tienes que decidirlo ya | tambãi nãu tãinsh de desidír yá | «Também não» es tampoco.
Faças o que fizeres, estou contigo | Hagas lo que hagas, estoy contigo | fásash u ke fizérsh shtó kontígu
> Te ofrecen un trabajo en otra ciudad.
< Então, aceitas o lugar? | ¿Entonces, aceptas el puesto?
- Por um lado atrai-me, por outro assusta-me | Por un lado me atrae, por otro me asusta
< Também não tens de decidir já. | Tampoco tienes que decidirlo ya.
- Pois, estou indeciso | Ya, estoy indeciso
< Faças o que fizeres, estou contigo. | Hagas lo que hagas, estoy contigo.
- Obrigado, isso ajuda-me | Gracias, eso me ayuda
`);

export const COURSE = weave(MAIN, VOCAB_UNITS);
export const LESSONS = lessonsOf(COURSE);
export const PHRASES = phrasesOf(LESSONS);
