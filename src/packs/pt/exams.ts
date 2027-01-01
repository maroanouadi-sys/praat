import { parseExams } from '../../data/dsl.ts';
import type { Exam } from '../../data/types.ts';
import type { Level } from '../../lib/levels.ts';

/** Los simulacros son propios. Los exámenes reales tienen derechos de autor: solo se enlazan. */
export const EXAMS: Exam[] = parseExams(`
== A0 | No existe un examen oficial de A0: el primero es el de A1. Este simulacro comprueba que tienes la base.
LEER Un mensaje | Olá! Chamo-me Rui. Sou de Braga e moro em Lisboa. Falo português e um pouco de espanhol. Como te chamas?
? ¿Dónde vive Rui? | En Lisboa | En Braga | En España | «Moro em Lisboa». De Braga es: «sou de Braga».
? ¿Cuánto español habla? | Un poco | Nada | Muy bien | «Um pouco» es «un poco».
? ¿Qué te pregunta? | Cómo te llamas | Dónde vives | Qué tal estás | «Como te chamas?».
LEER En la carta | Café 1 €\\nChá 2 €\\nSumo 3 €\\nPão com queijo 4 €
? ¿Qué es lo más barato? | El café | El té | El zumo | Café, un euro.
? ¿Qué lleva el pan? | Queso | Huevo | Mantequilla | «Queijo» es queso.
LEER En la puerta | Hoje é segunda-feira. Abrimos às nove. Obrigado!
? ¿Qué día es? | Lunes | Martes | Domingo | La semana se cuenta desde el «segundo» día: segunda-feira es lunes.
? ¿A qué hora abren? | A las nueve | A las siete | A las diez | «Nove» es nueve.
? ¿Qué significa «Obrigado»? | Gracias | Perdón | Obligatorio | Lo dice un hombre; una mujer, «obrigada».
OIR Boa noite! O que deseja?
? ¿Cuándo te hablan? | Por la noche | Por la mañana | A mediodía | «Boa noite» también sirve para saludar.
OIR Queria uma água e um café, por favor.
? ¿Qué pide? | Agua y café | Agua y té | Leche y café | «Uma água e um café».
OIR O meu número é três, cinco, oito.
? ¿Qué número dice? | 3 5 8 | 3 5 7 | 6 5 8 | Três, cinco, oito.
OIR A casa de banho é à esquerda.
? ¿Dónde está el baño? | A la izquierda | A la derecha | Al fondo | «Esquerda» es izquierda.
OIR Tenho vinte anos.
? ¿Cuántos años tiene? | 20 | 12 | 30 | «Vinte» es veinte.
HABLAR Como te chamas? | ¿Cómo te llamas? | Chamo-me Ana.
HABLAR De onde és? | ¿De dónde eres? | Sou de Espanha.
HABLAR Onde moras? | ¿Dónde vives? | Moro em Madrid.
HABLAR Tudo bem? | ¿Qué tal? | Tudo bem, obrigada.
HABLAR O que queres beber? | ¿Qué quieres beber? | Um chá, por favor.
ESCRIBIR Preséntate en dos frases: di tu nombre y de dónde vienes. | Nombre y procedencia. | Olá, chamo-me Ana. Sou de Espanha.
ESCRIBIR Escribe una lista de la compra con cuatro cosas. | Cuatro alimentos. | Pão, leite, maçãs e queijo.

== A1 | El examen oficial es el «ACESSO», del CAPLE (Universidad de Lisboa). Dura algo más de hora y media y evalúa leer, escribir, escuchar y hablar.
@ Exámenes del CAPLE | https://caple.letras.ulisboa.pt/exames
@ Materiales y ejemplos | https://caple.letras.ulisboa.pt/pagina/49/recursos
LEER Mensagem da Carla | Olá, Marta!\\nNo sábado faço anos. Vou dar uma festa em minha casa. Queres vir? Começa às sete e meia. Não precisas de trazer nada.\\nBeijinhos, Carla
? Porque é que a Carla dá uma festa? | Faz anos | Tem uma casa nova | Vai casar | «Fazer anos» es cumplir años.
? A que horas começa a festa? | Às 19h30 | Às 20h30 | Às 19h00 | «Sete e meia» de la tarde.
? O que deve levar a Marta? | Nada | Um bolo | Bebidas | «Não precisas de trazer nada»: no hace falta llevar nada.
LEER Aluga-se quarto | Quarto em Coimbra, 14 m², segundo andar. 280 € por mês, despesas incluídas. Não se aceitam animais. Ligar depois das 18h.
? O que é proibido no quarto? | Ter um cão | Cozinhar | Ouvir música | «Não se aceitam animais»: no se admiten mascotas.
? Quando se pode ligar? | Ao fim da tarde | De manhã | Ao meio-dia | «Depois das 18h»: a partir de las seis de la tarde.
LEER Na porta do consultório | O consultório está fechado hoje. A doutora Lopes está doente. Para marcar outra consulta, ligue 239 555 012. É urgente? Vá ao doutor Reis, Rua das Flores, 8.
? Porque está fechado o consultório? | A médica está doente | É domingo | A médica está de férias | «Está doente»: está enferma.
? Como se marca outra consulta? | Por telefone | Por carta | Na Rua das Flores | «Ligue» es «llame».
? É urgente. O que faz? | Vai à Rua das Flores | Espera até amanhã | Escreve um e-mail | Para urgencias, el doctor Reis, en Rua das Flores, 8.
OIR Atenção: o comboio para Faro não parte da linha quatro, mas sim da linha sete.
? De que linha parte o comboio? | Linha 7 | Linha 4 | Linha 6 | «Não… mas sim…»: no de la 4, sino de la 7.
OIR Siga em frente e vire na segunda rua à esquerda. O supermercado é ao lado do banco.
? Onde é o supermercado? | Ao lado do banco | Atrás do banco | Em frente da escola | «Ao lado» es «al lado».
OIR Olá, fala o Pedro. Vou chegar dez minutos mais tarde, porque o autocarro está atrasado.
? Porque é que o Pedro chega mais tarde? | O autocarro está atrasado | Está doente | Tem de trabalhar | «Atrasado» es con retraso.
OIR Hoje em promoção: dois quilos de maçãs por três euros.
? Quanto custam dois quilos de maçãs? | 3 euros | 2 euros | 6 euros | «Em promoção» es «de oferta».
OIR Trabalho à segunda, à terça e à quinta. À quarta estou de folga.
? Em que dia não trabalha? | À quarta | À terça | À quinta | «Estou de folga»: libro. Quarta es miércoles.
HABLAR Fale da sua família. | Hable de su familia. | Tenho um marido e dois filhos.
HABLAR O que come ao pequeno-almoço? | ¿Qué desayuna? | Como pão com queijo e bebo café com leite.
HABLAR Como vai para o trabalho? | ¿Cómo va al trabajo? | Vou de bicicleta.
HABLAR O que gosta de fazer ao fim de semana? | ¿Qué le gusta hacer el fin de semana? | Gosto de cozinhar e de estar com os amigos.
HABLAR Está num café. Peça alguma coisa. | Está en una cafetería. Pida algo. | Queria um café e um pastel de nata, por favor.
ESCRIBIR A Carla convidou-o para a festa. Aceite e pergunte a morada. | Acepta la invitación y pregunta la dirección. | Olá, Carla! Obrigada pelo convite. Vou, claro! Qual é a tua morada? Beijinhos, Ana
ESCRIBIR Está doente. Escreva uma mensagem curta à sua turma. | Avisa a tu clase de que estás enfermo. | Olá! Hoje estou doente e não posso ir à aula. Até segunda! Ana

== A2 | El examen oficial es el «CIPLE», del CAPLE. Es el nivel que suele pedirse para la nacionalidad portuguesa. Tiene tres partes: leer y escribir (75 minutos), escuchar (30) y hablar por parejas (unos 15).
@ Exámenes del CAPLE | https://caple.letras.ulisboa.pt/exames
@ Materiales y ejemplos | https://caple.letras.ulisboa.pt/pagina/49/recursos
LEER Aviso do condomínio | Caros vizinhos,\\nna quinta-feira, entre as 8h e as 12h, vamos reparar o aquecimento. Durante esse tempo não há água quente. Quem não estiver em casa deve deixar a chave na portaria.\\nA administração
? O que acontece na quinta-feira? | Reparam o aquecimento | Chegam novos vizinhos | Sobe a renda | «Reparar o aquecimento»: arreglar la calefacción.
? O que falta de manhã? | Água quente | Eletricidade | Internet | «Não há água quente».
? O que faz quem está a trabalhar? | Deixa a chave na portaria | Deixa a porta aberta | Marca outro dia | «Deve deixar a chave na portaria».
LEER Do blogue da Lucía | Há três anos mudei-me para Aveiro. No início foi difícil, porque não conhecia ninguém. Depois comecei a cantar num coro e foi lá que fiz os meus melhores amigos.
? Porque foi difícil no início? | Não conhecia pessoas | Não tinha trabalho | Chovia muito | «Não conhecia ninguém».
? Onde fez amigos? | Num coro | No curso de português | No trabalho | «Foi lá que fiz os meus melhores amigos».
LEER Piscina do Parque | Horário: todos os dias das 7h às 21h; ao domingo, só até às 18h. Crianças com menos de 6 anos não pagam. À segunda, a piscina grande está reservada para clubes até às 10h.
? Até que horas está aberta ao domingo? | Até às 18h | Até às 21h | Até às 10h | «Ao domingo, só até às 18h».
? Quem não paga? | Uma criança de cinco anos | Uma criança de oito anos | Os estudantes | «Menos de 6 anos».
? Quando é que a piscina grande não está livre? | Segunda de manhã | Domingo à tarde | Todas as noites | Reservada para clubes los lunes hasta las diez.
OIR Bom dia, fala do consultório Reis. A sua consulta de amanhã às nove foi cancelada. Pode vir na sexta às onze?
? O que aconteceu à consulta? | Mudou de dia | Começa mais cedo | É noutra cidade | La cancelan y proponen el viernes.
OIR No fim de semana vai estar frio, mas sem chuva. Só na segunda é que chove.
? Quando chove? | Na segunda | No sábado | No domingo | «Só na segunda»: no antes del lunes.
OIR Queríamos ir ao cinema, mas já não havia bilhetes. Então fomos jantar fora.
? O que fizeram? | Foram a um restaurante | Foram ao cinema | Ficaram em casa | «Jantar fora» es cenar fuera.
OIR Estimados clientes, a loja fecha dentro de dez minutos. Por favor, dirijam-se à caixa.
? O que devem fazer os clientes? | Pagar | Esperar | Voltar amanhã | «Dirigir-se à caixa»: ir a la caja.
OIR Dantes ia de carro. Agora vou de bicicleta, que é mais saudável.
? Porque vai de bicicleta? | É mais saudável | É mais barato | O carro avariou | «Saudável» es sano.
HABLAR O que fez no fim de semana passado? | ¿Qué hizo el fin de semana pasado? | No sábado dormi até tarde e depois fui ao cinema com uma amiga.
HABLAR Descreva a sua casa. | Describa su casa. | A minha casa tem dois quartos e uma varanda pequena. É clara e tranquila.
HABLAR Porque está a aprender português? | ¿Por qué aprende portugués? | Estou a aprender português porque quero trabalhar em Portugal.
HABLAR Convide uma amiga para jantar e combine a hora. | Invite a una amiga a cenar y quede a una hora. | Estás livre na sexta? Vamos jantar fora? Podemos encontrar-nos às oito.
HABLAR O que faz quando está doente? | ¿Qué hace cuando está enfermo? | Fico na cama, bebo chá e ligo para o trabalho.
ESCRIBIR Vai chegar atrasado a um encontro. Escreva uma mensagem: desculpe-se, diga o motivo e a nova hora. | Discúlpate, da el motivo y la nueva hora. | Olá, Tiago! Desculpa, vou chegar atrasada porque o comboio parou. Chego às oito e meia. Até já! Ana
ESCRIBIR Escreva à sua chefe: precisa da segunda-feira livre. Explique porquê e agradeça. | Pide el lunes libre, explica por qué y da las gracias. | Cara doutora Matos, preciso da segunda-feira livre porque tenho de tratar da residência. Muito obrigada pela compreensão. Com os melhores cumprimentos, Ana García

== B1 | El examen oficial es el «DEPLE», del CAPLE. Evalúa leer, escribir, escuchar y hablar, y dura unas dos horas y media.
@ Modelo: leer (PDF) | https://caple.letras.ulisboa.pt/files/exemplos/B1_DEPLE_CL_Modelo_2022.pdf
@ Modelo: soluciones (PDF) | https://caple.letras.ulisboa.pt/files/exemplos/B1_DEPLE_ChaveResposta_Modelo_Website_2022.pdf
@ Ejemplo: escuchar (PDF) | https://caple.letras.ulisboa.pt/files/exemplos/DEPLE_CO.pdf
@ Página oficial del DEPLE | https://caple.letras.ulisboa.pt/exame/3/deple
LEER Um ano sem carro | Quando o meu carro velho avariou, pensei logo em comprar outro. Depois decidi experimentar um ano sem carro. As primeiras semanas foram cansativas, porque na minha aldeia só há um autocarro por hora. Agora organizo-me melhor, poupo cerca de 200 euros por mês e leio muito mais. Só sinto falta do carro quando vou às compras.
? Porque é que o autor ficou sem carro? | O carro avariou | Era demasiado caro | Vendeu-o | «Quando o meu carro velho avariou».
? O que foi difícil no início? | Havia poucos autocarros | Os bilhetes eram caros | Tinha de acordar cedo | «Só há um autocarro por hora».
? Quando sente falta do carro? | Quando faz compras | Quando vai trabalhar | Nas férias | «Só… quando vou às compras».
LEER Regras do prédio | A partir das 22h e durante todo o domingo não se pode fazer barulho. As bicicletas não podem ficar nas escadas: devem ser guardadas na cave. Quem quiser fazer um churrasco tem de avisar primeiro os vizinhos.
? Onde se guardam as bicicletas? | Na cave | Nas escadas | À porta | «Cave» es sótano.
? O que é preciso para fazer um churrasco? | Avisar os vizinhos | Pagar uma taxa | Esperar pelo domingo | «Tem de avisar primeiro os vizinhos».
LEER Carta de uma leitora | Há quem queira que as aulas comecem mais tarde. Compreendo, porque os jovens precisam de dormir. Mesmo assim, sou contra: os pais entram cedo no trabalho e quem começa tarde fica com menos tempo para o desporto e para os amigos.
? O que pensa a autora? | É contra começar mais tarde | É a favor de começar mais tarde | Não tem opinião | «Mesmo assim, sou contra».
? Que argumento aceita? | Os jovens precisam de dormir | Há menos autocarros | Os professores estão cansados | «Compreendo, porque…».
? Que desvantagem vê? | Menos tempo livre à tarde | Piores notas | Mais trabalhos de casa | «Menos tempo para o desporto e para os amigos».
OIR Devido ao mau tempo, o concerto não será no parque, mas no pavilhão. Os bilhetes continuam válidos.
? O que muda? | O local | O dia | O preço | «Não será no parque, mas no pavilhão».
OIR Eu até gostava de ter aceitado o emprego, mas ficava demasiado longe de casa.
? O que fez esta pessoa? | Recusou o emprego | Aceitou o emprego | Despediu-se | «Gostava de ter aceitado»: le habría gustado, pero no lo hizo.
OIR Para reclamar de uma fatura, prima dois. Para novos contratos, prima um.
? A sua fatura está errada. O que prime? | Dois | Um | Três | «Reclamar de uma fatura, prima dois». «Premir» es pulsar.
OIR Dantes achava o ioga aborrecido. Desde que me doem as costas, vou duas vezes por semana.
? Porque faz ioga? | Por causa das costas | Por aborrecimento | Por causa de uma amiga | «Desde que me doem as costas».
OIR A biblioteca está fechada em agosto. Os livros podem ser devolvidos até meados de setembro.
? Até quando se podem devolver os livros? | Até meados de setembro | Até ao fim de agosto | Até ao início de agosto | «Até meados de setembro».
HABLAR Concorda que as crianças tenham telemóvel? Justifique. | ¿Está de acuerdo en que los niños tengan móvil? | Acho que só deviam ter telemóvel a partir dos doze anos, porque antes é melhor que brinquem.
HABLAR Organize com um colega uma festa de despedida. Faça duas propostas. | Organice con un colega una despedida. | Que tal sexta à noite? Podíamos cozinhar juntos e cada um trazia uma coisa.
HABLAR O que faria se tivesse um ano livre? | ¿Qué haría con un año libre? | Se tivesse um ano livre, viajava pela América do Sul e escrevia um livro.
HABLAR Conte um problema que teve e como o resolveu. | Cuente un problema y cómo lo resolvió. | O meu vizinho fazia muito barulho. Falei com ele e encontrámos uma solução.
HABLAR Quais são as vantagens e as desvantagens de viver na cidade? | Ventajas y desventajas de vivir en la ciudad. | Por um lado, há muita cultura; por outro, há barulho e as rendas são altas.
ESCRIBIR Comprou um candeeiro pela internet e chegou partido. Escreva a reclamar e diga o que pretende. | Reclama por una lámpara rota y di qué quieres. | Exmos. Senhores, o candeeiro que encomendei chegou partido. Gostaria que me devolvessem o dinheiro. Envio a fatura em anexo. Com os melhores cumprimentos, Ana García
ESCRIBIR Escreva a um amigo sobre as suas férias: como foram, do que mais gostou e proponha um encontro. | Cuenta tus vacaciones y propón veros. | Olá, João! As férias foram ótimas. Do que mais gostei foi do mar, embora a água estivesse fria. Quando tiveres tempo, encontramo-nos e mostro-te as fotografias. Um abraço, Ana

== B2 | El examen oficial es el «DIPLE», del CAPLE. Se lee durante 75 minutos y se escucha durante unos 40. Después hay que escribir y hablar unos 20 minutos.
@ Modelo: leer (PDF) | https://caple.letras.ulisboa.pt/files/exemplos/B2_DIPLE_CL_Modelo_2022.pdf
@ Modelo: soluciones (PDF) | https://caple.letras.ulisboa.pt/files/exemplos/DIPLE_Chave_Modelo_Website_2022.pdf
@ Ejemplo: escribir (PDF) | https://caple.letras.ulisboa.pt/files/exemplos/DIPLE_PIE.pdf
@ Ejemplo: escuchar (PDF) | https://caple.letras.ulisboa.pt/files/exemplos/DIPLE_CO.pdf
LEER A semana de quatro dias | Cada vez mais empresas experimentam a semana de quatro dias sem redução do salário. Os primeiros resultados indicam que a produtividade não diminui e que os trabalhadores adoecem menos. Os críticos lembram, no entanto, que participam sobretudo empresas que já estavam bem organizadas. Na saúde ou no comércio, o modelo dificilmente funcionaria sem mais pessoal.
? O que mostram os primeiros resultados? | O rendimento mantém-se | Os salários descem | Os custos disparam | «A produtividade não diminui».
? O que criticam os críticos? | A escolha das empresas | Os salários altos | A duração do projeto | Participan sobre todo empresas ya bien organizadas.
? O que se diz do setor da saúde? | Seria preciso mais pessoal | É onde funciona melhor | Ninguém o quer lá | «Dificilmente funcionaria sem mais pessoal».
LEER Opinião | Quem afirma que os jovens já não leem está a simplificar. Leem, sim, mas de outra forma: textos mais curtos, mais vezes e quase sempre no ecrã. Resta saber se, com isso, se perde a capacidade de acompanhar um raciocínio longo.
? O que pensa o autor da afirmação? | É demasiado simples | É totalmente certa | Está provada | «Está a simplificar».
? O que fica em aberto? | Se ainda conseguimos seguir textos longos | Se os jovens leem | Se os ecrãs são caros | «Resta saber se…»: está por ver.
LEER De um contrato de arrendamento | O inquilino obriga-se a comunicar de imediato qualquer dano. Caso não o faça, será responsável pelos custos daí resultantes. As pequenas reparações até 100 euros ficam a cargo do inquilino, com um limite de 300 euros por ano.
? Quando se deve comunicar um dano? | Logo que aconteça | No fim do mês | Só se for caro | «De imediato» es inmediatamente.
? O que acontece se não comunicar? | Paga os custos que surgirem | O contrato termina | O senhorio paga tudo | «Será responsável pelos custos».
? Uma reparação custa 80 euros. Quem paga? | O inquilino | O senhorio | Metade cada um | Hasta 100 euros las paga el inquilino.
OIR As negociações foram retomadas, mas não há acordo à vista.
? Qual é a situação? | Ainda não há acordo | Já chegaram a acordo | As conversas acabaram | «À vista»: no se ve cerca.
OIR Para ser sincero, esperava mais do filme, embora os atores fossem excelentes.
? O que achou do filme? | Desiludiu-o | Achou-o excelente | Achou-o longo | «Esperava mais»: le decepcionó.
OIR O ministro teria conhecimento dos problemas, mas ele próprio nega.
? O que diz o ministro? | Que não sabia | Que sabia tudo | Que se demite | «Teria» marca una información sin confirmar; «nega», él lo niega.
OIR Se tivéssemos reservado mais cedo, não estávamos agora a pagar tanto.
? O que aconteceu? | Reservaram tarde | Reservaram cedo | Não reservaram | Condición irreal: no reservaron antes.
OIR Em princípio nada tenho contra a proposta, só o calendário me parece irrealista.
? O que critica? | O calendário | Os custos | A ideia | «Só o calendário»: solamente el calendario.
HABLAR Os transportes públicos deviam ser gratuitos? Dê argumentos a favor e contra. | ¿Debería ser gratis el transporte público? | Por um lado, mais pessoas deixariam o carro em casa. Por outro, alguém tem de pagar. Sou a favor, desde que a qualidade não piore.
HABLAR Apresente brevemente um tema da sua profissão. | Presente un tema de su profesión. | Gostaria de falar do trabalho em equipa. Em primeiro lugar, refiro as vantagens; depois, dou um exemplo.
HABLAR Um colega diz: «Em casa ninguém trabalha.» Discorde com educação. | Rebata a un colega con educación. | Percebo o que dizes, mas a minha experiência é outra: em casa interrompem-me menos.
HABLAR O que devia ter feito de outra forma na escola? | ¿Qué debería haber hecho de otra forma en el colegio? | Devia ter aprendido mais línguas, porque hoje falta-me tempo.
HABLAR Como é que a inteligência artificial muda o trabalho? Refira uma oportunidade e um risco. | Una oportunidad y un riesgo de la IA. | Uma oportunidade é deixarmos de fazer tarefas repetitivas. Um risco é ninguém verificar os resultados.
ESCRIBIR Escreva num fórum: devemos comer menos carne? Dê opinião, motivos e uma alternativa. | Opina en un foro sobre comer menos carne. | Na minha opinião, devíamos comer menos carne, uma vez que a produção prejudica o ambiente. No entanto, não concordo com proibições. Seria melhor oferecer boas alternativas nas cantinas.
ESCRIBIR Escreva ao seu chefe: quer trabalhar dois dias por semana em casa. Justifique com educação. | Pide a tu jefe teletrabajar dos días. | Caro doutor Reis, gostaria de trabalhar em casa dois dias por semana, pois consigo concentrar-me melhor. Continuarei, naturalmente, a participar nas reuniões. Fico ao dispor para falarmos. Com os melhores cumprimentos, Ana García
`);

export const examOf = (level: Level): Exam => EXAMS.find((e) => e.level === level)!;
