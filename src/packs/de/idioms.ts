import { parseIdioms } from '../../data/dsl.ts';

export const IDIOMS = parseIdioms(`
A0|Alles klar!|todo claro|¡Vale! ¡Entendido!|Para cerrar un acuerdo o preguntar si todo va bien.|Alles klar, bis morgen!|¡Vale, hasta mañana!
A0|Kein Problem|ningún problema|No pasa nada|Responde a una disculpa o a un gracias.|Kein Problem, ich helfe dir|No pasa nada, te ayudo
A0|Guten Appetit!|buen apetito|¡Que aproveche!|Se dice siempre antes de empezar a comer.|Das Essen ist da. Guten Appetit!|Ya está la comida. ¡Que aproveche!
A0|Na und?|¿pues y?|¿Y qué?|Informal: no le das importancia.|Es regnet. Na und?|Llueve. ¿Y qué?
A1|Das ist mir egal|eso me es igual|Me da igual|Neutro o cortante, según el tono.|Pizza oder Pasta? Das ist mir egal|¿Pizza o pasta? Me da igual
A1|Ich drücke dir die Daumen|te aprieto los pulgares|Cruzo los dedos por ti|Los alemanes esconden el pulgar en el puño.|Morgen ist deine Prüfung? Ich drücke dir die Daumen!|¿Mañana es tu examen? ¡Cruzo los dedos!
A1|Schönen Feierabend!|bonita tarde de fiesta|¡Que descanses!|Al salir del trabajo.|Ich gehe jetzt. Schönen Feierabend!|Ya me voy. ¡Que descanses!
A1|Das ist nicht mein Bier|eso no es mi cerveza|No es asunto mío|Informal.|Frag Tom, das ist nicht mein Bier|Pregúntale a Tom, no es asunto mío
A1|Hals- und Beinbruch!|rotura de cuello y pierna|¡Mucha suerte! ¡Mucha mierda!|Antes de un examen o una actuación.|Heute ist die Premiere? Hals- und Beinbruch!|¿Hoy es el estreno? ¡Mucha mierda!
A1|Es ist höchste Zeit|es el tiempo más alto|Ya es hora|Cuando algo urge.|Es ist höchste Zeit, wir müssen los|Ya es hora, tenemos que irnos
A2|Das ist mir Wurst|eso me es salchicha|Me importa un pimiento|Informal. Muchos dicen «Wurscht».|Was die Leute sagen, ist mir Wurst|Lo que diga la gente me importa un pimiento
A2|Ich verstehe nur Bahnhof|solo entiendo «estación»|No me entero de nada|Muy útil en tus primeros meses.|Kannst du das erklären? Ich verstehe nur Bahnhof|¿Me lo explicas? No me entero de nada
A2|zwei Fliegen mit einer Klappe schlagen|matar dos moscas con un matamoscas|matar dos pájaros de un tiro|La imagen es casi la misma.|So schlagen wir zwei Fliegen mit einer Klappe|Así matamos dos pájaros de un tiro
A2|Schwein haben|tener cerdo|tener mucha suerte|El cerdo trae buena suerte en Alemania.|Der Zug war noch da. Wir haben Schwein gehabt|El tren seguía allí. Tuvimos mucha suerte
A2|Tomaten auf den Augen haben|tener tomates en los ojos|no ver lo que tienes delante|En tono de broma.|Da ist es doch! Hast du Tomaten auf den Augen?|¡Si está ahí! ¿Estás ciego?
A2|blau sein|estar azul|estar borracho|Coloquial. No es estar triste.|Nach drei Bier war er blau|Con tres cervezas ya estaba borracho
A2|unter vier Augen|bajo cuatro ojos|a solas, en privado|También en el trabajo.|Können wir unter vier Augen sprechen?|¿Podemos hablar a solas?
B1|die Katze im Sack kaufen|comprar el gato en el saco|que te den gato por liebre|Comprar sin ver antes.|Schau dir die Wohnung an, kauf nicht die Katze im Sack|Mira el piso, que no te den gato por liebre
B1|ins Fettnäpfchen treten|pisar el cuenco de grasa|meter la pata|Decir algo inoportuno.|Mit dieser Frage bin ich ins Fettnäpfchen getreten|Con esa pregunta metí la pata
B1|jemandem auf die Nerven gehen|irle a alguien a los nervios|poner a alguien de los nervios|Común e informal.|Der Lärm geht mir auf die Nerven|El ruido me pone de los nervios
B1|Da liegt der Hund begraben|ahí está enterrado el perro|Ahí está el quid de la cuestión|Al descubrir la causa real.|Wir haben kein Geld, da liegt der Hund begraben|No tenemos dinero, ahí está el quid
B1|den Nagel auf den Kopf treffen|darle al clavo en la cabeza|dar en el clavo|Igual que en español.|Mit deiner Antwort hast du den Nagel auf den Kopf getroffen|Con tu respuesta has dado en el clavo
B1|die Nase voll haben|tener la nariz llena|estar hasta las narices|Con «von».|Ich habe die Nase voll vom Regen|Estoy hasta las narices de la lluvia
B1|Aller Anfang ist schwer|todo comienzo es difícil|Todos los comienzos son difíciles|Para animar a quien empieza.|Keine Sorge, aller Anfang ist schwer|Tranquilo, todos los comienzos son difíciles
B1|Übung macht den Meister|el ejercicio hace al maestro|La práctica hace al maestro|Refrán idéntico.|Sprich jeden Tag, Übung macht den Meister|Habla cada día, la práctica hace al maestro
B2|um den heißen Brei herumreden|hablar alrededor de la papilla caliente|andarse por las ramas|Evitar el tema.|Red nicht um den heißen Brei herum!|¡No te andes por las ramas!
B2|jemanden auf den Arm nehmen|coger a alguien en brazos|tomarle el pelo a alguien|Con cariño o con mala idea.|Nimmst du mich auf den Arm?|¿Me estás tomando el pelo?
B2|den Ball flach halten|mantener la pelota baja|no exagerar, ir con calma|Del fútbol.|Wir sollten erst einmal den Ball flach halten|De momento deberíamos ir con calma
B2|etwas auf die lange Bank schieben|empujar algo al banco largo|dejar algo para más adelante|Se refiere a aplazar lo incómodo.|Schieb das nicht auf die lange Bank|No lo dejes para más adelante
B2|Das ist Schnee von gestern|eso es nieve de ayer|Eso es agua pasada|Tema sin interés actual.|Vergiss den Streit, das ist Schnee von gestern|Olvida la discusión, es agua pasada
B2|den Kürzeren ziehen|sacar el más corto|salir perdiendo|De echarlo a suertes con palitos.|Bei der Verhandlung haben wir den Kürzeren gezogen|En la negociación salimos perdiendo
B2|Es ist noch kein Meister vom Himmel gefallen|aún no ha caído ningún maestro del cielo|Nadie nace enseñado|Consuela tras un error.|Mach weiter! Es ist noch kein Meister vom Himmel gefallen|¡Sigue! Nadie nace enseñado
`);
