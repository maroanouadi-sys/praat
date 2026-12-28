import { parseTopics } from '../../data/dsl.ts';
import type { Topic } from '../../data/topic.ts';
import { WORDS } from './words.ts';

export type { Topic } from '../../data/topic.ts';
export { WORDS };

export const TENSES: Topic[] = parseTopics(`
t-pres|A0|Presente|hablo, como, parto|falo, como, parto|Tres grupos, como en español. No hay diptongos: puedo es posso; quiero, quero; duermo, durmo.|quiero café = quero café ; ¿puedes? = podes?|Eu puedo => Eu posso => Yo puedo
t-pgerundio|A1|Estar a + infinitivo|estoy comiendo|estou a comer|En Portugal no se usa el gerundio aquí. En Brasil, sí: estou comendo.|¿qué haces? = o que estás a fazer? ; está lloviendo = está a chover|Estou comendo => Estou a comer => Estoy comiendo
t-imper|A1|Imperativo|¡habla!, ¡no hables!|fala!, não fales!|Con «tu», la forma de «ele». En negativo y con usted, conjuntivo.|¡espera! = espera! ; ¡venga usted! = venha! ; ¡no digas nada! = não digas nada!
t-pret|A2|Un solo pasado: pretérito perfeito|comí, he comido|comi|No hay que elegir entre «comí» y «he comido»: siempre el simple.|hoy he trabajado = hoje trabalhei ; ¿has visto a Ana? = viste a Ana?|Hoje tenho comido => Hoje comi => Hoy he comido
t-impf|A2|Imperfecto|vivía, era, tenía|morava, era, tinha|Mismo uso que en español. Además, sirve de condicional al hablar y para pedir: queria.|cuando era niño = quando era criança ; me gustaría ir = gostava de ir
t-fut|A2|Futuro: ir + infinitivo|voy a viajar|vou viajar|Sin «a». El futuro simple (viajarei) suena formal o expresa duda.|vamos a ver = vamos ver ; ¿qué hora será? = que horas serão?|Vou a viajar => Vou viajar => Voy a viajar
t-ter|B1|Tenho feito: no es «he hecho»|últimamente trabajo mucho|tenho trabalhado muito|«Ter» + participio en presente indica algo repetido o que dura hasta hoy. Para un hecho único, el simple.|estos días ha llovido mucho = tem chovido muito|Tenho chegado agora => Cheguei agora => Acabo de llegar
t-plus|B1|Había hecho|ya había salido|já tinha saído|Siempre con «tinha». En libros verás una forma simple: saíra.|nunca lo había visto = nunca o tinha visto|Havia saído ontem => Tinha saído ontem => Había salido ayer
t-conj|B1|Conjuntivo presente|quiero que vengas|quero que venhas|Casi los mismos usos que el subjuntivo. Se forma desde «eu»: tenho → tenha, faço → faça.|es posible que llueva = é possível que chova ; tal vez venga = talvez venha
t-conjfut|B1|Conjuntivo futuro|cuando llegues, si puedes|quando chegares, se puderes|Existe solo en portugués. Obligatorio tras quando, se, enquanto o quem si miras al futuro. Sale de «eles fizeram» → fizer.|si quieres, vamos = se quiseres, vamos ; cuando sea mayor = quando for grande|Quando chegues => Quando chegares => Cuando llegues
t-si|B1|Si tuviera, haría|si tuviera dinero, viajaría|se tivesse dinheiro, viajava|Conjuntivo imperfeito + imperfecto al hablar, o condicional si es formal: viajaria.|si fuera rico, no trabajaría = se fosse rico, não trabalhava|Se teria dinheiro => Se tivesse dinheiro => Si tuviera dinero
t-infpes|B2|Infinitivo pessoal|para que entendamos, antes de que salgáis|para percebermos, antes de saírem|El infinitivo se conjuga: -es, -mos, -em. Evita el conjuntivo y es muy frecuente.|es mejor que esperemos = é melhor esperarmos ; al llegar ellos = ao chegarem|É melhor nós esperar => É melhor esperarmos => Es mejor que esperemos
t-condcomp|B2|Habría hecho|si lo hubiera sabido, habría venido|se tivesse sabido, tinha vindo|Se + tivesse + participio; en la otra parte, tinha (al hablar) o teria (formal).|habría sido mejor = teria sido melhor|Se houvesse sabido => Se tivesse sabido => Si lo hubiera sabido
t-meso|B2|El pronombre dentro del verbo|se lo diré, me daría|dir-lho-ei, dar-me-ia|En futuro y condicional formales el pronombre se mete en medio. Al hablar se evita: vou dizer-lho.|se hará mañana = far-se-á amanhã ; le escribiré = escrever-lhe-ei|Farei-o amanhã => Fá-lo-ei amanhã => Lo haré mañana
`);

export const STRUCTURES: Topic[] = parseTopics(`
s-artigo|A0|Artículos: o, a, os, as|el libro, la casa|o livro, a casa|Mucho más cortos. «Un, una» son um, uma.|los niños = as crianças ; una mesa = uma mesa
s-nomes|A0|El artículo con nombres y «mi»|Ana, mi casa|a Ana, a minha casa|Al hablar, los nombres de persona llevan artículo, y el posesivo también.|Pedro no está = o Pedro não está ; mi hermano = o meu irmão|Minha casa é grande => A minha casa é grande => Mi casa es grande
s-contr|A0|Preposición y artículo se pegan|en el, de la, al, por la|no, da, ao, pela|em + o = no; de + a = da; a + o = ao; a + a = à; por + a = pela.|en la calle = na rua ; del vecino = do vizinho|em a rua => na rua => en la calle
s-ha|A0|Hay|hay un problema|há um problema|«Há» no cambia en plural. También «tem», pero solo en Brasil.|no hay leche = não há leite ; hay dos bares = há dois bares|Hai um problema => Há um problema => Hay un problema
s-gostar|A1|Me gusta: el sujeto eres tú|me gusta el café, nos gusta bailar|gosto de café, gostamos de dançar|«Gostar de» funciona como «disfrutar de».|¿te gusta? = gostas? ; le gustan los perros = ele gosta de cães|Me gosta o café => Gosto de café => Me gusta el café
s-precisar|A1|Necesitar de|necesito ayuda|preciso de ajuda|Otros con «de»: gostar, precisar, lembrar-se, esquecer-se.|necesitamos tiempo = precisamos de tempo|Preciso ajuda => Preciso de ajuda => Necesito ayuda
s-pron|A1|El pronombre, detrás|me llamo, te quiero|chamo-me, amo-te|En frase afirmativa va detrás y con guion. Es la mayor diferencia con el español y con Brasil.|me levanto = levanto-me ; dame = dá-me|Me chamo Ana => Chamo-me Ana => Me llamo Ana
s-pron2|A2|Cuándo va delante|no me llamo, ¿cómo te llamas?|não me chamo, como te chamas?|Con não, que, quando, já, também, ainda, nunca y los interrogativos, va delante, como en español.|ya me voy = já me vou ; sé que te llamas Ana = sei que te chamas Ana|Não chamo-me => Não me chamo => No me llamo
s-aperson|A2|Sin «a» delante de personas|veo a Ana, busco a Pedro|vejo a Ana, procuro o Pedro|Ojo: en «vejo a Ana», la «a» es el artículo.|conozco a tu madre = conheço a tua mãe|Conheço a o Pedro => Conheço o Pedro => Conozco a Pedro
s-sim|A2|Responder con el verbo|¿Quieres? —Sí.|Queres? — Quero.|En lugar de «sim» se repite el verbo.|¿tienes tiempo? —sí = tens tempo? —tenho ; ¿está Ana? —sí = a Ana está? —está
s-ha-tempo|A2|Hace y llevo|hace dos años, llevo dos años aquí|há dois anos, estou aqui há dois anos|«Há» + tiempo sirve para las dos. El verbo dice cuál es: pasado o presente.|llegué hace una hora = cheguei há uma hora|Faz dois anos que cheguei => Cheguei há dois anos => Llegué hace dos años
s-comp|A2|Comparar|más alto que, mejor, tan bueno como|mais alto do que, melhor, tão bom como|Maior, menor, melhor y pior son obligatorios: «mais grande» suena mal en Portugal.|es más grande = é maior ; tan rápido como tú = tão rápido como tu|mais grande => maior => más grande
s-eque|B1|É que|¿dónde vives?, fue Ana quien llamó|onde é que moras?, a Ana é que ligou|Se añade a las preguntas sin cambiar el sentido, y destaca a quien hace algo.|¿cuándo vienes? = quando é que vens?
s-lo|B1|O, a que se vuelven lo, la, no, na|comerlo, lo hacen|comê-lo, fazem-no|Tras -r, -s, -z cae la letra y se añade l-; tras sonido nasal, n-.|quiero verla = quero vê-la ; lo compran = compram-no|Quero ver-la => Quero vê-la => Quiero verla
s-oque|B1|Lo que y el que|lo que dices, el que viene|o que dizes, quem vem|«Lo» no existe: se usa «o». «Lo bueno» es «o bom».|lo importante es hablar = o importante é falar ; no sé lo que quiero = não sei o que quero|Lo bom é isso => O bom é isso => Lo bueno es eso
s-ser-estar|B1|Ser y estar: diferencias|está en Lisboa, está casado|é em Lisboa, é casado|Los lugares fijos y el estado civil van con «ser» o «ficar».|¿dónde está el banco? = onde é o banco?|O banco está na praça => O banco é na praça => El banco está en la plaza
s-ainda-que|B2|Aunque: embora, mesmo que|aunque llueve, aunque llueva|embora chova, mesmo que chova|«Embora», para hechos reales, también con conjuntivo. «Mesmo que», para hipótesis. «Apesar de» + infinitivo.|aunque es caro, lo compro = embora seja caro, compro|Embora é caro => Embora seja caro => Aunque es caro
s-pasiva|B2|Se y la pasiva|se habla español, fue construido|fala-se espanhol, foi construído|«Se» va detrás salvo si algo lo atrae. La pasiva con «ser» es más frecuente que en español.|se vende casa = vende-se casa ; aquí no se fuma = aqui não se fuma
s-quantomais|B2|Cuanto más, mejor|cuanto más practiques, mejor|quanto mais praticares, melhor|Con el futuro de conjuntivo.|cuanto antes, mejor = quanto mais cedo, melhor
s-mlho|B2|Se lo, me lo|me lo da, se lo digo|dá-mo, digo-lho|me + o = mo; te + o = to; lhe + o = lho. Al hablar suele omitirse el «lo».|te lo doy = dou-to|Se o digo => Digo-lho => Se lo digo
`);

export const TOPICS = [...TENSES, ...STRUCTURES, ...WORDS];
