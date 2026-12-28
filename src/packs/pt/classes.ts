import { mergeWords, parseWords, themed } from '../../data/dsl.ts';
import type { ClassInfo, Word, WordClass } from '../../data/types.ts';
import { VOCAB_UNITS } from './vocab.ts';

export const CLASS_INFO: Record<WordClass, ClassInfo> = {
  sustantivo: {
    title: 'Sustantivos', nl: 'o substantivo', what: 'Nombran personas, cosas, lugares o ideas: «casa», «amigo», «tiempo».',
    compare: ['Casi siempre tienen el mismo género que en español. Excepciones frecuentes: o leite, a árvore, a ponte, a viagem.', 'Los acabados en -ão hacen el plural en -ões, -ães o -ãos: estações, pães, mãos.', 'Los acabados en -l lo cambian por -is: hotel, hotéis.'],
    mistake: { wrong: 'o árvore', right: 'a árvore', es: 'el árbol' },
  },
  adjetivo: {
    title: 'Adjetivos', nl: 'o adjetivo', what: 'Dicen cómo es algo: «grande», «rojo», «cansado».',
    compare: ['Van detrás y concuerdan, como en español: uma casa pequena.', '«Más grande» es maior; «mejor», melhor; «peor», pior. «Más pequeño» suele decirse mais pequeno.', 'El superlativo se hace en -íssimo: caríssimo.'],
    mistake: { wrong: 'mais bom', right: 'melhor', es: 'mejor' },
  },
  determinante: {
    title: 'Determinantes', nl: 'o determinante', what: 'Van delante del sustantivo y lo concretan: «el», «una», «este», «mi», «muchos».',
    compare: ['Se pegan a las preposiciones: em + este es neste; de + um, dum o de um.', 'El posesivo lleva artículo: o meu carro, a minha mãe.', 'Meu y minha concuerdan con lo poseído: «mi casa» es a minha casa.'],
    mistake: { wrong: 'meu casa', right: 'a minha casa', es: 'mi casa' },
  },
  pronombre: {
    title: 'Pronombres', nl: 'o pronome', what: 'Sustituyen a un sustantivo: «yo», «lo», «alguien», «quién».',
    compare: ['El sujeto se puede omitir, como en español.', 'Me, te, se y nos van detrás con guion: vejo-te. Con «não» o «que», delante.', 'Vosotros es vocês, con el verbo en tercera persona: vocês falam.'],
    mistake: { wrong: 'Te amo', right: 'Amo-te', es: 'Te quiero' },
  },
  verbo: {
    title: 'Verbos', nl: 'o verbo', what: 'Expresan acciones o estados: «ir», «comer», «ser».',
    compare: ['Tres grupos, como en español: -ar, -er, -ir.', 'El auxiliar es «ter», no «haver»: tinha comido.', 'Hay dos formas que no existen en español: quando chegares y para comermos.'],
    mistake: { wrong: 'Hei comido', right: 'Comi', es: 'He comido' },
  },
  adverbio: {
    title: 'Adverbios', nl: 'o advérbio', what: 'Dicen cuándo, dónde, cómo o cuánto: «hoy», «aquí», «bien», «muy».',
    compare: ['Se forman con -mente, pero sin tilde: rapidamente.', 'Muito sirve para «muy» y para «mucho».', '«Ya no» es já não; «todavía», ainda.'],
    mistake: { wrong: 'todavia não', right: 'ainda não', es: 'todavía no' },
  },
  'preposición': {
    title: 'Preposiciones', nl: 'a preposição', what: 'Unen palabras e indican lugar, tiempo o relación: «en», «con», «para».',
    compare: ['Em, de, a y por se funden con el artículo: no, da, ao, pela.', 'No hay «a» delante de personas: vejo o Pedro.', '«Conmigo, contigo, con nosotros»: comigo, contigo, connosco.'],
    mistake: { wrong: 'em o carro', right: 'no carro', es: 'en el coche' },
  },
  'conjunción': {
    title: 'Conjunciones', nl: 'a conjunção', what: 'Unen frases: «y», «pero», «porque», «aunque».',
    compare: ['«Y» es e y «o» es ou; no cambian ante vocal.', '«Pero» es mas; no lo confundas con mais (más).', 'Quando y se piden conjuntivo futuro si miran hacia delante.'],
    mistake: { wrong: 'mais é caro', right: 'mas é caro', es: 'pero es caro' },
  },
  'interjección': {
    title: 'Interjecciones', nl: 'a interjeição', what: 'Expresan una reacción: «¡ay!», «¡vaya!», «¡venga!».',
    compare: ['«Pá» y «epá» son las muletillas de Portugal, como nuestro «tío».', '«Pois» da la razón y mantiene la charla.', '«Fixe!» es «¡guay!» y no se oye en Brasil.'],
  },
};

const NOUNS = parseWords(`
A0|o homem|el hombre|O homem é alto|El hombre es alto
A0|a mulher|la mujer|A mulher chama-se Eva|La mujer se llama Eva
A0|a criança|el niño, la niña|A criança dorme|El niño duerme
A0|o amigo|el amigo|Ele é meu amigo|Es amigo mío
A0|o nome|el nombre|Qual é o seu nome?|¿Cuál es su nombre?
A0|o dia|el día|O dia está bonito|El día está bonito
A0|a noite|la noche|A noite está fria|La noche está fría
A0|o tempo|el tiempo|Não tenho tempo|No tengo tiempo
A0|o livro|el libro|O livro é bom|El libro es bueno
A0|o carro|el coche|O carro é novo|El coche es nuevo
A1|a família|la familia|A minha família é grande|Mi familia es grande
A1|a mãe|la madre|A minha mãe cozinha|Mi madre cocina
A1|o pai|el padre|O meu pai trabalha|Mi padre trabaja
A1|o irmão|el hermano|Tenho um irmão|Tengo un hermano
A1|a irmã|la hermana|A minha irmã vem|Viene mi hermana
A1|o trabalho|el trabajo|O trabalho começa às oito|El trabajo empieza a las ocho
A1|a escola|la escuela|A escola é aqui|La escuela está aquí
A1|o dinheiro|el dinero|Poupo dinheiro|Ahorro dinero
A1|o comboio|el tren|O comboio chegou|Ha llegado el tren
A1|o autocarro|el autobús|O autocarro está cheio|El autobús está lleno
A1|o telemóvel|el móvil|Perdi o telemóvel|He perdido el móvil
A2|a viagem|el viaje|Boa viagem!|¡Buen viaje!
A2|o exame|el examen|O exame foi difícil|El examen fue difícil
A2|o erro|el error|Foi um erro meu|Fue un error mío
A2|a língua|la lengua, el idioma|Aprendo uma língua|Aprendo un idioma
A2|a prenda|el regalo|Obrigado pela prenda|Gracias por el regalo
B1|a experiência|la experiencia|Tenho experiência|Tengo experiencia
B1|a opinião|la opinión|É a minha opinião|Es mi opinión
B1|a solução|la solución|Há uma solução|Hay una solución
B1|a saúde|la salud|A saúde é importante|La salud es importante
B1|o objetivo|el objetivo|O meu objetivo é o B1|Mi objetivo es el B1
B2|a vantagem|la ventaja|Isso tem uma vantagem|Eso tiene una ventaja
B2|a desvantagem|la desventaja|A desvantagem é o preço|La desventaja es el precio
B2|a consequência|la consecuencia|Isso tem consequências|Eso tiene consecuencias
B2|o contexto|el contexto|Depende do contexto|Depende del contexto
`);
const ADJECTIVES = parseWords(`
A0|bom|bueno|O café é bom|El café es bueno
A0|mau|malo|O tempo está mau|Hace mal tiempo
A0|grande|grande|Lisboa é grande|Lisboa es grande
A0|pequeno|pequeño|O quarto é pequeno|El dormitorio es pequeño
A0|novo|nuevo, joven|Sou novo aqui|Soy nuevo aquí
A0|velho|viejo|O carro é velho|El coche es viejo
A0|bonito|bonito|É muito bonito|Es muy bonito
A0|cansado|cansado|Estou cansado|Estoy cansado
A0|doente|enfermo|Ele está doente|Está enfermo
A0|caro|caro|É muito caro|Es muy caro
A1|barato|barato|O pão é barato|El pan es barato
A1|frio|frío|O chá está frio|El té está frío
A1|quente|caliente|A sopa está quente|La sopa está caliente
A1|rápido|rápido|O comboio é rápido|El tren es rápido
A1|lento|lento|O autocarro é lento|El autobús es lento
A1|fácil|fácil|Isto é fácil|Esto es fácil
A1|difícil|difícil|O exame é difícil|El examen es difícil
A1|saboroso|rico, sabroso|O peixe está saboroso|El pescado está rico
A1|giro|chulo, guapo|Que giro!|¡Qué chulo!
A1|vermelho|rojo|O carro é vermelho|El coche es rojo
A1|azul|azul|O céu é azul|El cielo es azul
A2|pronto|listo, preparado|Estás pronto?|¿Estás listo?
A2|avariado|averiado|O elevador está avariado|El ascensor está averiado
A2|limpo|limpio|A cozinha está limpa|La cocina está limpia
A2|sujo|sucio|Os sapatos estão sujos|Los zapatos están sucios
A2|simpático|simpático|O vizinho é simpático|El vecino es simpático
A2|saudável|sano|A fruta é saudável|La fruta es sana
A2|triste|triste|Porque estás triste?|¿Por qué estás triste?
A2|comprido|largo|O casaco é comprido|El abrigo es largo
B1|possível|posible|É possível|Es posible
B1|acolhedor|acogedor|O café é acolhedor|El café es acogedor
B1|orgulhoso|orgulloso|Estou orgulhoso de ti|Estoy orgulloso de ti
B1|útil|útil|O conselho é útil|El consejo es útil
B1|chato|pesado, aburrido|O filme é chato|La película es aburrida
B2|polémico|polémico|O tema é polémico|El tema es polémico
B2|evidente|evidente|A resposta é evidente|La respuesta es evidente
B2|sustentável|sostenible|O projeto é sustentável|El proyecto es sostenible
B2|casual|casual|Foi um encontro casual|Fue un encuentro casual
`);
const DETERMINERS = parseWords(`
A0|o|el|o café|el café
A0|a|la|a mesa|la mesa
A0|os|los|os livros|los libros
A0|as|las|as casas|las casas
A0|um|un|um pão|un pan
A0|uma|una|uma água|un agua
A0|meu|mi, con masculinos|o meu nome|mi nombre
A0|minha|mi, con femeninos|a minha casa|mi casa
A1|teu|tu, con masculinos|o teu carro|tu coche
A1|tua|tu, con femeninos|a tua mãe|tu madre
A1|seu|su, de usted|o seu passaporte|su pasaporte
A1|nosso|nuestro|o nosso filho|nuestro hijo
A1|este|este|este comboio|este tren
A1|esse|ese|esse casaco|esa chaqueta
A1|aquele|aquel|aquele prédio|aquel edificio
A1|muitos|muchos|muitos amigos|muchos amigos
A1|poucos|pocos|poucos dias|pocos días
A2|algum|algún|algum problema|algún problema
A2|nenhum|ningún|nenhum erro|ningún error
A2|cada|cada|cada dia|cada día
A2|outro|otro|outro café|otro café
A2|dele|su, de él|o carro dele|su coche, de él
A2|dela|su, de ella|o carro dela|su coche, de ella
B1|vários|varios|vários meses|varios meses
B1|ambos|ambos|ambos os irmãos|ambos hermanos
B1|qualquer|cualquier|qualquer pessoa|cualquier persona
B1|tal|tal, semejante|tal coisa|tal cosa
B2|cujo|cuyo|o homem cujo carro ardeu|el hombre cuyo coche ardió
B2|determinado|cierto, concreto|em determinado momento|en cierto momento
B2|quantos|cuantos|todos quantos vieram|todos cuantos vinieron
`);
const PRONOUNS = parseWords(`
A0|eu|yo|Eu sou a Ana|Yo soy Ana
A0|tu|tú|Tu és simpático|Eres simpático
A0|ele|él|Ele vem|Él viene
A0|ela|ella|Ela mora aqui|Ella vive aquí
A0|nós|nosotros|Nós comemos|Nosotros comemos
A0|vocês|vosotros, ustedes|Vocês vêm?|¿Venís?
A0|quem|quién|Quem é?|¿Quién es?
A0|isto|esto|O que é isto?|¿Qué es esto?
A1|eles|ellos|Eles são irmãos|Son hermanos
A1|o que|qué, lo que|O que queres?|¿Qué quieres?
A1|me|me|Ela não me vê|No me ve
A1|te|te|Amo-te|Te quiero
A1|nos|nos, a nosotros|Ela visita-nos|Nos visita
A1|algo|algo, formal|Deseja algo?|¿Desea algo?
A1|nada|nada|Não vejo nada|No veo nada
A1|tudo|todo, todas las cosas|Está tudo bem|Todo está bien
A2|lhe|le|Dou-lhe o livro|Le doy el libro
A2|alguém|alguien|Está aí alguém?|¿Hay alguien ahí?
A2|ninguém|nadie|Não está ninguém|No hay nadie
A2|comigo|conmigo|Vem comigo|Ven conmigo
A2|connosco|con nosotros|Janta connosco|Cena con nosotros
A2|qual|cuál|Qual preferes?|¿Cuál prefieres?
B1|si|usted, tras preposición|Isto é para si|Esto es para usted
B1|lhes|les|Disse-lhes tudo|Les dije todo
B1|onde|donde|a casa onde moro|la casa donde vivo
B1|a gente|nosotros, informal|A gente vai já|Nosotros vamos ya
B2|o qual|el cual|o motivo pelo qual vim|el motivo por el cual vine
B2|lho|se lo|Digo-lho amanhã|Se lo digo mañana
B2|mo|me lo|Ela deu-mo ontem|Me lo dio ayer
`);
const ADVERBS = parseWords(`
A0|hoje|hoy|Hoje é domingo|Hoy es domingo
A0|amanhã|mañana|Até amanhã!|¡Hasta mañana!
A0|aqui|aquí|Moro aqui|Vivo aquí
A0|ali|allí|O hotel é ali|El hotel está allí
A0|agora|ahora|Agora não|Ahora no
A0|muito|muy, mucho|Muito bem!|¡Muy bien!
A0|também|también|Eu também|Yo también
A0|não|no|Não quero|No quiero
A1|ontem|ayer|Ontem estive doente|Ayer estuve enfermo
A1|sempre|siempre|Ele está sempre cansado|Siempre está cansado
A1|nunca|nunca|Nunca fumo|Nunca fumo
A1|perto|cerca|Fica perto|Está cerca
A1|longe|lejos|É longe daqui|Está lejos de aquí
A1|cedo|temprano|Levanto-me cedo|Me levanto temprano
A1|tarde|tarde|Já é tarde|Ya es tarde
A1|depois|después|Depois ligo-te|Después te llamo
A1|já|ya|Já comi|Ya he comido
A1|ainda|todavía|Ainda não|Todavía no
A1|devagar|despacio|Fale devagar|Hable despacio
A2|se calhar|a lo mejor|Se calhar vou|A lo mejor voy
A2|às vezes|a veces|Às vezes cozinho|A veces cocino
A2|lá fora|ahí fuera|Está frio lá fora|Fuera hace frío
A2|quase|casi|Estou quase pronto|Estoy casi listo
A2|demais|demasiado|Falas demais|Hablas demasiado
A2|cá|acá, aquí|Vem cá|Ven aquí
A2|logo|luego|Vejo-te logo|Te veo luego
B1|na verdade|en realidad|Na verdade, não sei|En realidad, no lo sé
B1|provavelmente|probablemente|Provavelmente chove|Probablemente llueva
B1|mesmo assim|aun así|Mesmo assim, vou|Aun así, voy
B1|por isso|por eso|Por isso estou aqui|Por eso estoy aquí
B1|bastante|bastante|É bastante caro|Es bastante caro
B2|entretanto|mientras tanto|Entretanto, faço o jantar|Mientras tanto, hago la cena
B2|aliás|es más, de hecho|Aliás, já o conheço|De hecho, ya lo conozco
B2|de todo|en absoluto|Não gosto de todo|No me gusta en absoluto
B2|sobretudo|sobre todo|Gosto sobretudo do mar|Me gusta sobre todo el mar
`);
const PREPOSITIONS = parseWords(`
A0|de|de|Sou de Vigo|Soy de Vigo
A0|em|en|Moro em Faro|Vivo en Faro
A0|com|con|Chá com leite|Té con leche
A0|sem|sin|Café sem açúcar|Café sin azúcar
A0|para|para, a|É para ti|Es para ti
A1|no|en el|Estou no carro|Estoy en el coche
A1|na|en la|Estou na rua|Estoy en la calle
A1|do|del|o livro do Rui|el libro de Rui
A1|ao|al|Vou ao médico|Voy al médico
A1|por|por|por favor|por favor
A1|até|hasta|até segunda|hasta el lunes
A1|entre|entre|entre nós|entre nosotros
A1|ao lado de|al lado de|ao lado do banco|al lado del banco
A1|em frente de|enfrente de|em frente da escola|enfrente de la escuela
A2|pelo|por el|pelo parque|por el parque
A2|desde|desde|desde ontem|desde ayer
A2|sobre|sobre|sobre a mesa|sobre la mesa
A2|debaixo de|debajo de|debaixo da cama|debajo de la cama
A2|atrás de|detrás de|atrás da porta|detrás de la puerta
A2|contra|contra|contra a parede|contra la pared
A2|durante|durante|durante a semana|durante la semana
B1|por causa de|a causa de|por causa da chuva|a causa de la lluvia
B1|apesar de|a pesar de|apesar do frio|a pesar del frío
B1|em vez de|en vez de|chá em vez de café|té en vez de café
B1|exceto|excepto|todos exceto eu|todos excepto yo
B2|segundo|según|segundo a lei|según la ley
B2|devido a|debido a|devido à greve|debido a la huelga
B2|perante|ante|perante o juiz|ante el juez
B2|através de|a través de|através de uma aplicação|a través de una aplicación
`);
const CONJUNCTIONS = parseWords(`
A0|e|y|pão e queijo|pan y queso
A0|ou|o|Chá ou café?|¿Té o café?
A0|mas|pero|pequeno mas bonito|pequeño pero bonito
A1|porque|porque|Fico porque chove|Me quedo porque llueve
A1|que|que|Acho que sim|Creo que sí
A1|quando|cuando|quando chove|cuando llueve
A2|se|si|Não sei se vem|No sé si viene
A2|como|como|Como chove, fico|Como llueve, me quedo
A2|nem|ni|nem frio nem calor|ni frío ni calor
A2|enquanto|mientras|enquanto espero|mientras espero
B1|embora|aunque|embora chova|aunque llueva
B1|para que|para que|para que saibas|para que sepas
B1|antes que|antes de que|antes que chova|antes de que llueva
B1|assim que|en cuanto|Liga assim que chegares|Llama en cuanto llegues
B1|desde que|siempre que, con tal de que|desde que seja possível|siempre que sea posible
B2|mesmo que|aunque, incluso si|mesmo que chova|incluso si llueve
B2|a não ser que|a no ser que|a não ser que venhas|a no ser que vengas
B2|de modo que|de modo que|Havia barulho, de modo que saí|Había ruido, de modo que salí
B2|no entanto|sin embargo|É caro; no entanto, é bom|Es caro; sin embargo, es bueno
B2|portanto|por lo tanto|Está frio, portanto fico|Hace frío, por lo tanto me quedo
`);
const INTERJECTIONS = parseWords(`
A0|olá|hola|Olá, Eva!|¡Hola, Eva!
A0|sim|sí|Sim, quero!|¡Sí, quiero!
A0|adeus|adiós|Adeus, até amanhã|Adiós, hasta mañana
A0|desculpa|perdona|Desculpa, Rui|Perdona, Rui
A0|saúde|¡salud!, al brindar|Saúde, pela Ana!|¡Salud, por Ana!
A1|ai|¡ay!, de dolor|Ai, o meu pé!|¡Ay, mi pie!
A1|boa|¡bien!, ¡genial!|Boa, passaste!|¡Bien, has aprobado!
A1|que nojo|¡qué asco!|Que nojo, uma barata!|¡Qué asco, una cucaracha!
A1|parabéns|felicidades|Parabéns pelo trabalho!|¡Felicidades por el trabajo!
A1|força|¡ánimo!|Força, está quase!|¡Ánimo, ya casi está!
A2|fixe|¡guay!|Fixe, vamos!|¡Guay, vamos!
A2|uau|¡guau!|Uau, que vista!|¡Guau, qué vista!
A2|pois|claro, ya|Pois, tens razão|Ya, tienes razón
A2|exato|exacto|Exato, é isso|Exacto, eso es
A2|ena|¡hala!|Ena, tanta gente!|¡Hala, cuánta gente!
B1|epá|¡tío!, sorpresa o enfado|Epá, tem cuidado!|¡Tío, ten cuidado!
B1|enfim|en fin|Enfim, é a vida|En fin, así es la vida
B1|bora|¡vamos!, informal|Bora, estamos atrasados!|¡Vamos, que llegamos tarde!
B1|bolas|¡jolín!|Bolas, a minha chave!|¡Jolín, mi llave!
B2|qual quê|¡qué va!|Qual quê, é mentira!|¡Qué va, es mentira!
B2|valha-me Deus|¡madre mía!|Valha-me Deus, que caro!|¡Madre mía, qué caro!
B2|ora bem|bueno, a ver|Ora bem, vamos começar|Bueno, vamos a empezar
B2|tomara|¡ojalá!|Tomara que seja verdade!|¡Ojalá sea verdad!
`);

const all = themed(VOCAB_UNITS);
const isNoun = (w: Word) => /^(o|a|os|as) /.test(w.nl);

/** Los verbos no están aquí: tienen su propia lista con todas las formas. */
export const WORDS_BY_CLASS: Record<Exclude<WordClass, 'verbo'>, Word[]> = {
  sustantivo: mergeWords(NOUNS, all.filter(isNoun)),
  adjetivo: mergeWords(ADJECTIVES, all.filter((w) => !isNoun(w))),
  determinante: DETERMINERS,
  pronombre: PRONOUNS,
  adverbio: ADVERBS,
  'preposición': PREPOSITIONS,
  'conjunción': CONJUNCTIONS,
  'interjección': INTERJECTIONS,
};
