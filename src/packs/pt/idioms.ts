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
`);
