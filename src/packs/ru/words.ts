import { parseTopics } from '../../data/dsl.ts';

export const WORDS = parseTopics(`
w-know | A1 | Saber y conocer | sé la respuesta, conozco a Ana, sé nadar | знаю, знаю, умею | «Знать» vale para saber y conocer; «уметь», para saber hacer. | sé dónde vive = я знаю, где он живёт ; sé nadar = я умею плавать | Я знаю плавать => Я умею плавать => Sé nadar
w-false | A1 | Falsos amigos | tienda, apellido, silla | магазин, фамилия, стул | «Магазин» es tienda, no magacín. «Фамилия» es apellido, no familia. «Стул» es silla. | ¿dónde está la tienda? = где магазин? ; ¿cuál es su apellido? = как ваша фамилия?
w-please | A1 | La palabra comodín | por favor, de nada, tome, diga | пожалуйста | «Пожалуйста» sirve para pedir, para dar algo y para responder a gracias. | de nada = пожалуйста ; aquí tiene = вот, пожалуйста
w-time | A2 | Hace, desde, dentro de | hace una hora, desde ayer, dentro de una hora | час назад, со вчерашнего дня, через час | «Назад» va detrás; «через», delante. | hace dos días = два дня назад ; vuelvo en cinco minutos = я вернусь через пять минут | Назад два дня => Два дня назад => Hace dos días
w-svoj | B1 | Su, suyo propio | Ana quiere a su madre | Анна любит свою маму | «Свой» es del propio sujeto. Con «её» sería la madre de otra. | cogió su abrigo (el propio) = он взял своё пальто ; cogió su abrigo (el de otro) = он взял его пальто | Иван любит его жену => Иван любит свою жену => Iván quiere a su mujer
w-some | B1 | Algo, alguien, cualquiera | alguien, algo, cualquiera | кто-то, что-нибудь, кто угодно | -то es alguien concreto; -нибудь, alguien, el que sea. | alguien ha llamado = кто-то звонил ; ¿quieres algo? = ты хочешь что-нибудь?
`);
