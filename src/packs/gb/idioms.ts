import { parseIdioms } from '../../data/dsl.ts';

export const IDIOMS = parseIdioms(`
A0|No problem|ningún problema|No pasa nada, de nada|Responde a unas gracias o a una disculpa.|Sorry! No problem|¡Perdona! No pasa nada
A0|Here you are|aquí estás|Aquí tienes|Al entregar algo.|Here you are, one tea|Aquí tienes, un té
A0|Of course!|de curso|¡Claro!|Para decir que sí con ganas.|Can I sit here? Of course!|¿Puedo sentarme aquí? ¡Claro!
A0|Take care!|toma cuidado|¡Cuídate!|Al despedirte.|Bye, take care!|¡Adiós, cuídate!
A0|Good luck!|buena suerte|¡Suerte!|Antes de un examen o una entrevista.|Good luck with the exam!|¡Suerte con el examen!
A0|Well done!|bien hecho|¡Muy bien, bravo!|Felicita por un logro.|You passed! Well done!|¡Has aprobado! ¡Bravo!
A0|Cheers!|vítores|¡Salud!|Al brindar. En el Reino Unido también es «gracias».|Cheers, everyone!|¡Salud a todos!
A0|Never mind|nunca importa|Da igual, déjalo|Para quitar importancia.|Never mind, it's not important|Da igual, no es importante
A1|I don't mind|no me importa|Me da igual|Ante dos opciones, con amabilidad. «I don't care» suena borde.|Tea or coffee? I don't mind|¿Té o café? Me da igual
A1|It's up to you|está arriba a ti|Tú decides|Dejas la decisión al otro.|Cinema or dinner? It's up to you|¿Cine o cena? Tú decides
A1|Get well soon!|ponte bien pronto|¡Que te mejores!|A alguien enfermo.|You have flu? Get well soon!|¿Tienes gripe? ¡Que te mejores!
A1|A piece of cake|un trozo de tarta|Pan comido|Algo muy fácil.|The exam was a piece of cake|El examen fue pan comido
A1|Hurry up!|date prisa arriba|¡Date prisa!|Con confianza.|Hurry up, we're late!|¡Date prisa, llegamos tarde!
A1|I have no idea|no tengo idea|Ni idea|Más expresivo que «I don't know».|Where's Tom? I have no idea|¿Dónde está Tom? Ni idea
A1|What a mess!|qué lío|¡Qué desastre!|De un cuarto desordenado o de una situación.|Look at this kitchen. What a mess!|Mira esta cocina. ¡Qué desastre!
A1|It's my treat|es mi invitación|Invito yo|Al pagar por los demás.|Put your money away, it's my treat|Guarda el dinero, invito yo
A1|Once in a blue moon|una vez en una luna azul|De Pascuas a Ramos|Algo que casi nunca pasa.|We go out once in a blue moon|Salimos de Pascuas a Ramos
A1|Sleep tight!|duerme apretado|¡Que descanses!|Sobre todo a niños.|Good night, sleep tight!|¡Buenas noches, que descanses!
A2|It's raining cats and dogs|llueven gatos y perros|Llueve a cántaros|Muy conocido, aunque hoy se dice más «it's pouring».|Take a coat, it's raining cats and dogs|Coge un abrigo, llueve a cántaros
A2|Break a leg!|rómpete una pierna|¡Mucha mierda!|Desea suerte antes de actuar.|You're on stage in five minutes. Break a leg!|Sales a escena en cinco minutos. ¡Mucha mierda!
A2|Better safe than sorry|mejor seguro que lamentado|Más vale prevenir que curar|Al tomar precauciones.|Lock the door. Better safe than sorry|Cierra con llave. Más vale prevenir que curar
A2|To be broke|estar roto|Estar sin blanca|Sin dinero. «Broken» es estropeado.|I can't go out, I'm broke|No puedo salir, estoy sin blanca
A2|To have a sweet tooth|tener un diente dulce|Ser goloso|A quien le encantan los dulces.|I have a sweet tooth, I love cakes|Soy goloso, me encantan las tartas
A2|To pull someone's leg|tirar de la pierna de alguien|Tomar el pelo a alguien|Una broma sin mala intención.|Relax, I'm pulling your leg|Tranquilo, te estoy tomando el pelo
A2|Long time no see!|mucho tiempo sin ver|¡Cuánto tiempo!|A alguien que no ves hace mucho.|Anna! Long time no see!|¡Anna! ¡Cuánto tiempo!
A2|Keep an eye on|mantén un ojo en|Echar un ojo a|Vigilar algo un momento.|Can you keep an eye on my bag?|¿Me echas un ojo al bolso?
A2|To be on the safe side|estar en el lado seguro|Por si acaso|Para no arriesgarse.|Take some cash, to be on the safe side|Lleva efectivo, por si acaso
A2|It rings a bell|toca una campana|Me suena|Un nombre que recuerdas a medias.|Smith? Yes, it rings a bell|¿Smith? Sí, me suena
A2|To feel blue|sentirse azul|Estar de bajón|Triste sin gran motivo.|I'm feeling blue today|Hoy estoy de bajón
A2|Practice makes perfect|la práctica hace lo perfecto|La práctica hace al maestro|Para animar a seguir.|Keep speaking, practice makes perfect|Sigue hablando, la práctica hace al maestro
B1|To let the cat out of the bag|dejar salir al gato de la bolsa|Irse de la lengua|Contar un secreto sin querer.|He let the cat out of the bag about the party|Se fue de la lengua sobre la fiesta
B1|To kill two birds with one stone|matar dos pájaros con una piedra|Matar dos pájaros de un tiro|Dos cosas a la vez.|If we go by bike, we kill two birds with one stone|Si vamos en bici, matamos dos pájaros de un tiro
B1|When pigs fly|cuando los cerdos vuelen|Cuando las ranas críen pelo|Algo que no pasará nunca.|He'll pay you back when pigs fly|Te lo devolverá cuando las ranas críen pelo
B1|To have butterflies in your stomach|tener mariposas en el estómago|Tener un nudo en el estómago|Nervios antes de algo importante, no solo por amor.|I have butterflies in my stomach before every exam|Tengo un nudo en el estómago antes de cada examen
B1|To cost a fortune|costar una fortuna|Costar un dineral|Muy caro.|The repair cost a fortune|La reparación costó un dineral
B1|To be fed up with|estar alimentado hasta arriba de|Estar harto de|Con nombre o -ing.|I'm fed up with waiting|Estoy harto de esperar
B1|To get cold feet|coger pies fríos|Echarse atrás|Perder el valor en el último momento.|He got cold feet before the wedding|Se echó atrás antes de la boda
B1|To be on the same page|estar en la misma página|Estar de acuerdo en lo básico|Muy usado en el trabajo.|Let's check we're on the same page|Comprobemos que estamos de acuerdo en lo básico
B1|To cut corners|cortar esquinas|Hacer algo a medias para ahorrar|Ahorrar tiempo o dinero a costa de la calidad.|They cut corners and the roof leaks|Lo hicieron a medias para ahorrar y el techo gotea
B1|To give someone a hand|dar a alguien una mano|Echar una mano a alguien|Ayudar.|Can you give me a hand with this box?|¿Me echas una mano con esta caja?
B1|To make a mountain out of a molehill|hacer una montaña de una topera|Hacer una montaña de un grano de arena|Exagerar un problema.|It's a scratch, don't make a mountain out of a molehill|Es un rasguño, no hagas una montaña de un grano de arena
B1|Speak of the devil|habla del diablo|Hablando del rey de Roma|Cuando aparece la persona de la que hablabas.|Speak of the devil, here's Tom!|Hablando del rey de Roma, ¡aquí está Tom!
B1|To be in hot water|estar en agua caliente|Estar en un lío|Haberse metido en problemas.|He's in hot water with his boss|Está en un lío con su jefe
B2|The ball is in your court|la pelota está en tu pista|La pelota está en tu tejado|Te toca decidir.|I've made my offer, the ball is in your court|He hecho mi oferta, la pelota está en tu tejado
B2|To beat around the bush|golpear alrededor del arbusto|Andarse por las ramas|No ir al grano.|Stop beating around the bush and tell me|Deja de andarte por las ramas y dímelo
B2|To bite the bullet|morder la bala|Hacer de tripas corazón|Aceptar algo desagradable.|I bit the bullet and called the dentist|Hice de tripas corazón y llamé al dentista
B2|To add insult to injury|añadir insulto a la herida|Para colmo|Algo que empeora lo malo.|To add insult to injury, they charged us|Para colmo, nos cobraron
B2|To burn the candle at both ends|quemar la vela por los dos extremos|No parar ni para dormir|Trabajar y salir demasiado.|You look ill, you're burning the candle at both ends|Tienes mala cara, no paras ni para dormir
B2|A blessing in disguise|una bendición disfrazada|No hay mal que por bien no venga|Algo malo que acaba siendo bueno.|Losing that job was a blessing in disguise|Perder ese trabajo... no hay mal que por bien no venga
B2|The elephant in the room|el elefante en la habitación|Lo que todos saben y nadie dice|Un problema evidente que se evita.|Money is the elephant in the room|El dinero es lo que todos saben y nadie dice
B2|To sit on the fence|sentarse en la valla|No mojarse|No tomar partido.|You can't sit on the fence for ever|No puedes pasarte la vida sin mojarte
B2|To turn a blind eye|girar un ojo ciego|Hacer la vista gorda|Con «to»: ignorar algo a propósito.|The boss turned a blind eye to it|El jefe hizo la vista gorda
B2|The last straw|la última paja|La gota que colma el vaso|Lo que agota tu paciencia.|That email was the last straw|Ese correo fue la gota que colma el vaso
B2|To take it with a pinch of salt|tomarlo con una pizca de sal|Cogerlo con pinzas|No creerse algo del todo.|Take his stories with a pinch of salt|Coge sus historias con pinzas
B2|Every cloud has a silver lining|cada nube tiene un forro de plata|Siempre hay un lado bueno|Para consolar.|You missed the train but met Lucy: every cloud has a silver lining|Perdiste el tren pero conociste a Lucy: siempre hay un lado bueno
B2|To be over the moon|estar sobre la luna|Estar en el séptimo cielo|Muy contento.|She's over the moon with the news|Está en el séptimo cielo con la noticia
`);
