import { parseIdioms } from '../../data/dsl.ts';

export const IDIOMS = parseIdioms(`
A0|Bom proveito!|buen provecho|¡Que aproveche!|Antes de empezar a comer. Más formal: «Bom apetite».|Aqui tem a sopa. Bom proveito!|Aquí tiene la sopa. ¡Que aproveche!
A0|Não faz mal|no hace mal|No pasa nada|Responde a una disculpa.|Não faz mal, eu ajudo|No pasa nada, yo te ayudo
A0|Está bem|está bien|Vale, de acuerdo|Al hablar se queda en «tá bem».|Está bem, até amanhã!|¡Vale, hasta mañana!
A0|Com licença|con licencia|Con permiso|Para pasar, entrar o levantarte de la mesa.|Com licença, queria passar|Con permiso, quería pasar
A1|Tanto faz|tanto hace|Me da igual|Ante dos opciones.|Chá ou café? Tanto faz|¿Té o café? Me da igual
A1|Que giro!|¡qué giro!|¡Qué chulo!|De cosas, planes y personas. Muy de Portugal.|Que giro! Onde compraste?|¡Qué chulo! ¿Dónde lo compraste?
A1|Ter saudades|tener saudades|Echar de menos|De personas, lugares o épocas. Con «de».|Tenho saudades da minha mãe|Echo de menos a mi madre
A1|As melhoras!|las mejoras|¡Que te mejores!|A alguien enfermo.|Estás com febre? As melhoras!|¿Tienes fiebre? ¡Que te mejores!
A1|Boa sorte!|buena suerte|¡Buena suerte!|Antes de un examen o entrevista.|É hoje o exame? Boa sorte!|¿Es hoy el examen? ¡Buena suerte!
A1|É canja!|es caldo de gallina|¡Está chupado!|Algo muy fácil.|O exercício é canja!|¡El ejercicio está chupado!
A2|Estar-se nas tintas|estar en las tintas|Importarle a uno un pimiento|Informal. Con «para».|Ele está-se nas tintas para isso|A él eso le importa un pimiento
A2|Não perceber patavina|no entender ni patavina|No entender ni jota|Muy útil en tus primeros meses.|Falam depressa e não percebo patavina|Hablan rápido y no entiendo ni jota
A2|Matar dois coelhos de uma cajadada só|matar dos conejos de un solo garrotazo|Matar dos pájaros de un tiro|Cambian los animales.|Vou a pé e faço desporto: mato dois coelhos de uma cajadada só|Voy a pie y hago deporte: mato dos pájaros de un tiro
A2|Estar com os copos|estar con los vasos|Estar borracho|Coloquial.|Depois da festa estava com os copos|Después de la fiesta estaba borracho
A2|Chover a cântaros|llover a cántaros|Llover a cántaros|Idéntico al español.|Leva o guarda-chuva, chove a cântaros|Llévate el paraguas, llueve a cántaros
A2|Ficar em águas de bacalhau|quedarse en aguas de bacalao|Quedarse en agua de borrajas|Un plan que no sale adelante.|O projeto ficou em águas de bacalhau|El proyecto se quedó en agua de borrajas
A2|Fazer uma vaquinha|hacer una vaquita|Poner dinero entre todos|Para un regalo o una cena.|Vamos fazer uma vaquinha para a prenda|Vamos a poner dinero entre todos para el regalo
B1|Comprar gato por lebre|comprar gato por liebre|Que te den gato por liebre|Casi igual que en español.|Vê bem o carro, não compres gato por lebre|Mira bien el coche, que no te den gato por liebre
B1|Meter a pata na poça|meter la pata en el charco|Meter la pata|Decir o hacer algo inoportuno.|Meti a pata na poça com aquela pergunta|Metí la pata con aquella pregunta
B1|Dar uma mãozinha|dar una manita|Echar una mano|Para pedir ayuda sin formalidad.|Dás-me uma mãozinha com as malas?|¿Me echas una mano con las maletas?
B1|Estar farto|estar harto|Estar harto|Con «de». Muy común.|Estou farto de esperar|Estoy harto de esperar
B1|Ir com calma|ir con calma|Tomárselo con calma|Para tranquilizar.|Vai com calma, há tempo|Tómatelo con calma, hay tiempo
B1|Pôr a mão na massa|poner la mano en la masa|Ponerse manos a la obra|Empezar a hacer algo.|Chega de conversa, vamos pôr a mão na massa|Basta de charla, manos a la obra
B1|Devagar se vai ao longe|despacio se va lejos|Poco a poco se llega lejos|Refrán para animar.|Estuda um pouco todos os dias: devagar se vai ao longe|Estudia un poco cada día: poco a poco se llega lejos
B1|Quem não arrisca não petisca|quien no arriesga no picotea|Quien no arriesga no gana|Para animar a intentarlo.|Fala com ela! Quem não arrisca não petisca|¡Habla con ella! Quien no arriesga no gana
B2|Fazer tempestade num copo de água|hacer una tempestad en un vaso de agua|Ahogarse en un vaso de agua|Exagerar un problema pequeño.|Calma, estás a fazer tempestade num copo de água|Calma, te estás ahogando en un vaso de agua
B2|Engolir sapos|tragar sapos|Tragar con todo, morderse la lengua|Aguantar sin protestar.|No trabalho às vezes temos de engolir sapos|En el trabajo a veces hay que tragar
B2|Pôr os pontos nos is|poner los puntos en las íes|Poner los puntos sobre las íes|Aclarar algo con firmeza.|É altura de pôr os pontos nos is|Es hora de poner los puntos sobre las íes
B2|Ter lata|tener lata|Tener cara, tener morro|Coloquial.|É preciso ter lata para pedir isso|Hay que tener morro para pedir eso
B2|Andar com a cabeça na lua|andar con la cabeza en la luna|Estar en las nubes|Una persona despistada.|Desculpa, ando com a cabeça na lua|Perdona, estoy en las nubes
B2|Ficar a ver navios|quedarse viendo barcos|Quedarse con las ganas, a dos velas|No conseguir lo que esperabas.|Os bilhetes esgotaram e ficámos a ver navios|Se agotaron las entradas y nos quedamos con las ganas
B2|Dar o braço a torcer|dar el brazo a torcer|Dar el brazo a torcer|Casi siempre en negativo.|Ela nunca dá o braço a torcer|Ella nunca da el brazo a torcer
A0|Até já!|hasta ya|¡Hasta ahora!|Cuando os veis en un rato.|Vou ao café. Até já!|Voy al café. ¡Hasta ahora!
A0|Diverte-te!|diviértete|¡Que te diviertas!|Antes de una fiesta o un viaje.|Vais à praia? Diverte-te!|¿Vas a la playa? ¡Que te diviertas!
A0|Santinho!|santito|¡Jesús!|Cuando alguien estornuda.|Santinho! Estás doente?|¡Jesús! ¿Estás enfermo?
A0|Força!|fuerza|¡Ánimo! ¡Adelante!|Para animar o dar permiso.|Posso entrar? Força!|¿Puedo entrar? ¡Adelante!
A1|Dá-me jeito|me da maña|Me viene bien|Con horas y planes.|Às três dá-me jeito|A las tres me viene bien
A1|Vale a pena|vale la pena|Vale la pena|Al recomendar algo.|Vai ao museu, vale a pena|Ve al museo, vale la pena
A1|Estar cheio de fome|estar lleno de hambre|Tener un hambre canina|Mucha hambre.|Estou cheio de fome, vamos jantar?|Tengo un hambre canina, ¿vamos a cenar?
A1|Já chega!|ya llega|¡Ya basta!|De enfado o al servir comida.|Já chega! Vou para casa|¡Ya basta! Me voy a casa
A1|É já ali|es ya allí|Está a un paso|Ojo: a veces no está tan cerca.|A estação? É já ali|¿La estación? Está a un paso
A2|Dormir como uma pedra|dormir como una piedra|Dormir como un tronco|Dormir mucho y bien.|Esta noite dormi como uma pedra|Esta noche he dormido como un tronco
A2|Estar de ressaca|estar de resaca|Tener resaca|Después de una fiesta.|Hoje não bebo, estou de ressaca|Hoy no bebo, tengo resaca
A2|Tudo está bem quando acaba bem|todo está bien cuando acaba bien|Bien está lo que bien acaba|Final feliz tras un susto.|A mala apareceu. Tudo está bem quando acaba bem|La maleta ha aparecido. Bien está lo que bien acaba
A2|Estar feito ao bife|estar hecho al filete|Estar apañado, tener un problema|Cuando algo se complica.|Se perder o comboio, estou feito ao bife|Si pierdo el tren, estoy apañado
A2|Ficar de boca aberta|quedarse con la boca abierta|Quedarse boquiabierto|Mucha sorpresa.|Fiquei de boca aberta com a notícia|Me quedé boquiabierto con la noticia
A2|Custar os olhos da cara|costar los ojos de la cara|Costar un ojo de la cara|Muy caro. En portugués, los dos ojos.|A casa custou os olhos da cara|La casa costó un ojo de la cara
B1|Dar com a língua nos dentes|dar con la lengua en los dientes|Irse de la lengua|Contar un secreto.|Ele deu com a língua nos dentes|Se fue de la lengua
B1|Ser como o cão e o gato|ser como el perro y el gato|Llevarse como el perro y el gato|Discutir siempre.|Os irmãos são como o cão e o gato|Los hermanos se llevan como el perro y el gato
B1|Estar nas suas sete quintas|estar en sus siete fincas|Estar en su salsa|Muy a gusto con lo que haces.|Na cozinha, ela está nas suas sete quintas|En la cocina está en su salsa
B1|A mentira tem perna curta|la mentira tiene pierna corta|Se pilla antes a un mentiroso que a un cojo|Refrán.|Diz a verdade, a mentira tem perna curta|Di la verdad: se pilla antes a un mentiroso que a un cojo
B1|Fazer das tripas coração|hacer de las tripas corazón|Hacer de tripas corazón|Aguantar con valor.|Fiz das tripas coração e falei com ele|Hice de tripas corazón y hablé con él
B2|Deitar achas para a fogueira|echar astillas a la hoguera|Echar leña al fuego|Empeorar un conflicto.|Esse e-mail só deita achas para a fogueira|Ese correo solo echa leña al fuego
B2|Fazer de vela|hacer de vela|Hacer de sujetavelas|Sobrar en una pareja.|Com eles os dois, estou só a fazer de vela|Con ellos dos, solo hago de sujetavelas
B2|Meter o Rossio na Betesga|meter la plaza del Rossio en la calle Betesga|Querer meter lo que no cabe|Dos lugares de Lisboa: una plaza enorme y una calle diminuta.|Tantos móveis nesta sala é meter o Rossio na Betesga|Tantos muebles en este salón: ahí no cabe todo eso
B2|Águas passadas não movem moinhos|aguas pasadas no mueven molinos|Agua pasada no mueve molino|Para dejar atrás un tema.|Esquece a discussão, águas passadas não movem moinhos|Olvida la discusión, agua pasada no mueve molino
`);
