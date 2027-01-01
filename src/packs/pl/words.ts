import { parseTopics } from '../../data/dsl.ts';

export const WORDS = parseTopics(`
w-know | A1 | Saber y conocer | sé la respuesta, conozco a Ana, sé nadar | wiem, znam, umiem | «Wiedzieć» es saber un dato; «znać», conocer algo o a alguien; «umieć», saber hacer. | sé dónde vive = wiem, gdzie mieszka ; sé nadar = umiem pływać | Wiem pływać => Umiem pływać => Sé nadar
w-false | A1 | Falsos amigos | alfombra, pues, curva | dywan, no, zakręt | «Dywan» es alfombra, no diván. «No» significa «pues» o «sí, claro». Y «kurwa» no es una curva: es un insulto fuerte. Curva es «zakręt». | compré una alfombra = kupiłem dywan ; ¿cuál es su apellido? = jakie jest pana nazwisko?
w-please | A1 | La palabra comodín | por favor, de nada, tome, diga | proszę | «Proszę» sirve para pedir, dar, responder a gracias, dejar pasar y contestar al teléfono. | de nada = proszę ; aquí tiene = proszę bardzo
w-time | A2 | Hace, desde, dentro de | hace una hora, desde ayer, dentro de una hora | godzinę temu, od wczoraj, za godzinę | «Temu» va detrás; «za», delante. | hace dos días = dwa dni temu ; vuelvo en cinco minutos = wrócę za pięć minut | Temu dwa dni => Dwa dni temu => Hace dos días
w-svoj | B1 | Su, suyo propio | Ana quiere a su madre | Anna kocha swoją mamę | «Swój» es del propio sujeto. Con «jej» sería la madre de otra. | cogió su abrigo (el propio) = wziął swój płaszcz ; cogió su abrigo (el de otro) = wziął jego płaszcz | Marek kocha jego żonę => Marek kocha swoją żonę => Marek quiere a su mujer
w-some | B1 | Algo, alguien, cualquiera | alguien, algo, cualquiera | ktoś, coś, ktokolwiek | -ś añade «algún»; -kolwiek, «cualquier». | alguien ha llamado = ktoś dzwonił ; ¿quieres algo? = chcesz coś?
`);
