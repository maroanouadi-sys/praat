import { parseVerb, type Verb } from './engine.ts';

/** nivel | infinitivo | español | marcas r i | nota | formas en español */
export const VERBS: Verb[] = `
A0|ser|ser||También para edificios y estado civil: é casado.
A0|estar|estar||Al hablar pierde «es»: tou, tás, tá.
A0|ter|tener||Es además el auxiliar «haber»: tinha comido.
A0|ir|ir
A0|vir|venir
A0|fazer|hacer
A0|chamar|llamarse|r
A0|morar|vivir||En un lugar. «Viver» es más general.
A0|falar|hablar
A0|perceber|entender||Falso amigo: no es percibir.
A0|saber|saber||Conocer a alguien es «conhecer».
A0|comer|comer
A0|beber|beber
A0|dormir|dormir
A0|trabalhar|trabajar
A0|aprender|aprender
A0|comprar|comprar
A0|precisar|necesitar||Siempre con «de»: preciso de ajuda.
A0|procurar|buscar
A0|dizer|decir
A0|perguntar|preguntar
A0|ouvir|oír||También es «escuchar».
A0|ver|ver
A0|ler|leer
A0|escrever|escribir
A0|custar|costar
A0|poder|poder||Para capacidad se usa «conseguir».
A0|querer|querer||Para pedir, «queria».
A0|gostar|gustar||Con «de», y el sujeto es la persona: gosto de café.
A1|dever|deber
A1|haver|haber|i|«Há» es hay y también hace: há dois anos.|hay,hubo,había,habido,habrá
A1|ficar|quedarse||También sitúa lugares y expresa cambios: ficou triste.
A1|levantar|levantarse|r
A1|deitar|acostarse|r
A1|vestir|vestirse|r
A1|lavar|lavarse|r
A1|sentar|sentarse|r
A1|ligar|llamar||Por teléfono y con «a»: liguei ao Rui.
A1|começar|empezar||Con «a»: começo a trabalhar.
A1|acabar|terminar||«Acabar de» + infinitivo, igual que en español.
A1|parar|parar
A1|abrir|abrir
A1|fechar|cerrar
A1|trazer|traer
A1|levar|llevar||También es «tardar» en algunas frases.
A1|buscar|recoger||Casi siempre «ir buscar»: ir a por.
A1|pagar|pagar
A1|pedir|pedir
A1|pôr|poner
A1|dar|dar
A1|receber|recibir
A1|cozinhar|cocinar
A1|limpar|limpiar
A1|ajudar|ayudar
A1|encontrar|encontrar
A1|visitar|visitar
A1|jogar|jugar||A deportes y juegos. Los niños «brincam».
A1|brincar|jugar||Los niños. También es bromear; no es dar brincos.
A1|tocar|tocar||Un instrumento. Tocar algo es «mexer em».
A1|dançar|bailar
A1|cantar|cantar
A1|nadar|nadar
A1|correr|correr
A1|andar|caminar||«Andar de bicicleta» es montar en bici.
A1|esperar|esperar||Aguardar y tener esperanza.
A1|pensar|pensar||Con «em»: penso em ti.
A1|achar|creer||Opinar: acho que sim.
A1|conhecer|conocer
A1|amar|amar
A1|responder|responder
A1|explicar|explicar
A1|repetir|repetir
A1|mostrar|mostrar
A1|viajar|viajar
A1|arrendar|alquilar||Una casa. Un coche se «aluga».
A1|viver|vivir
A1|almoçar|comer||A mediodía.
A1|jantar|cenar
A1|tomar|tomar
A1|entrar|entrar
A1|sair|salir
A1|chegar|llegar||También es «bastar»: chega!
A1|partir|salir||Un tren o un viaje. Romper es también «partir».
A1|voltar|volver||«Voltar a» + infinitivo: volver a hacer.
A1|chover|llover|i
A2|esquecer|olvidarse|r|Con «de»: esqueci-me da chave.
A2|lembrar|acordarse|r|Con «de».
A2|perder|perder
A2|ganhar|ganar
A2|gastar|gastar
A2|poupar|ahorrar
A2|emprestar|prestar||Pedir prestado: «pedir emprestado».
A2|oferecer|regalar||También es ofrecer.
A2|vender|vender
A2|contar|contar||Números e historias.
A2|conversar|conversar
A2|convidar|invitar
A2|combinar|acordar||Quedar en algo: combinámos às oito.
A2|mudar|cambiar||«Mudar de casa» es mudarse.
A2|preencher|rellenar
A2|assinar|firmar||Falso amigo: no es asignar.
A2|inscrever|inscribirse|r
A2|marcar|reservar||Una cita o una mesa.
A2|sentir|sentirse|r
A2|divertir|divertirse|r
A2|casar|casarse|r|Con «com».
A2|encontrar|encontrarse|r|Con «com»: encontro-me com a Ana.
A2|preocupar|preocuparse|r
A2|despachar|darse prisa|r|Despacha-te!: ¡date prisa!
A2|descansar|descansar
A2|acordar|despertarse||Sin pronombre. Es un falso amigo muy traicionero.
A2|adormecer|dormirse||Sin pronombre.
A2|crescer|crecer
A2|cair|caerse
A2|morrer|morir
A2|nascer|nacer
A2|acontecer|pasar||Suceder. Coloquial: «passar-se».|pasa,pasó,pasaba,pasado,pasará
A2|subir|subir
A2|descer|bajar
A2|apanhar|coger||El autobús, el tren o un resfriado.
A2|parecer|parecer
A2|doer|doler
A2|puxar|tirar||En una puerta: «puxe». No es empujar.
A2|empurrar|empujar
A2|usar|usar
A2|reparar|reparar||«Reparar em» es fijarse.
A2|funcionar|funcionar|||funciona,funcionó,funcionaba,funcionado,funcionará
A2|estudar|estudiar
A2|praticar|practicar
A2|tentar|intentar||Falso amigo: casi nunca es «tentar».
A2|conseguir|conseguir||También es «ser capaz»: não consigo dormir.
A2|desejar|desear
A2|rir|reírse|r
A2|sorrir|sonreír
A2|chorar|llorar
A2|cortar|cortar
A2|experimentar|probar||Ropa, comida o algo nuevo.
A2|arrumar|ordenar||No es arruinar.
A2|tirar|sacar||Falso amigo: «tirar fotografias» es hacer fotos.
A2|deixar|dejar||«Deixar de»: dejar de.
A2|preferir|preferir
A2|passear|pasear
A2|conduzir|conducir
B1|despedir|despedirse|r|También es dejar el trabajo.
B1|queixar|quejarse|r|Con «de».
B1|discutir|discutir
B1|apaixonar|enamorarse|r|Con «por».
B1|habituar|acostumbrarse|r|Con «a».
B1|enganar|equivocarse|r|Sin «se» es engañar.
B1|atrasar|retrasarse|r
B1|arrepender|arrepentirse|r
B1|candidatar|presentarse|r|A un puesto: candidatar-se a.
B1|reclamar|reclamar
B1|comparar|comparar
B1|recomendar|recomendar
B1|sugerir|sugerir
B1|propor|proponer
B1|recusar|rechazar
B1|aceitar|aceptar
B1|permitir|permitir
B1|proibir|prohibir
B1|prometer|prometer
B1|mentir|mentir
B1|provar|demostrar||También es probar comida.
B1|notar|notar
B1|evitar|evitar
B1|impedir|impedir
B1|resolver|resolver
B1|alcançar|alcanzar
B1|manter|mantener
B1|desenvolver|desarrollar||Falso amigo: no es desenvolver.
B1|apoiar|apoyar||Lleva acento abierto: apoio, apoias.
B1|participar|participar
B1|realizar|tener lugar|r|Un acto. Sin «se» es llevar a cabo.|tiene,tuvo,tenía,tenido,tendrá
B1|abandonar|abandonar
B1|guardar|guardar
B1|conter|contener|||contiene,contuvo,contenía,contenido,contendrá
B1|passar|aprobar||«Passar no exame». También es pasar.
B1|chumbar|suspender||Coloquial. Formal: «reprovar».
B1|aumentar|aumentar
B1|diminuir|disminuir
B1|quebrar|romper||También se dice «partir».
B1|atirar|lanzar
B1|agarrar|agarrar
B1|incomodar|molestar
B1|zangar|enfadarse|r
B1|pertencer|pertenecer
B1|soar|sonar|||suena,sonó,sonaba,sonado,sonará
B1|cheirar|oler||Con «a»: cheira a café.
B1|descrever|describir
B1|traduzir|traducir
B1|investir|invertir
B1|construir|construir
B1|destruir|destruir
B1|seguir|seguir
B1|servir|servir
B1|reunir|reunirse|r
B1|cumprir|cumplir
B1|demorar|tardar
B1|odiar|odiar
B1|valer|valer
B2|afirmar|afirmar
B2|admitir|admitir
B2|negar|negar
B2|contradizer|contradecir
B2|concordar|estar de acuerdo||Con «com».
B2|convencer|convencer
B2|considerar|considerar
B2|supor|suponer
B2|influenciar|influir
B2|causar|causar
B2|esconder|esconder
B2|negociar|negociar
B2|impor|imponerse|r
B2|esforçar|esforzarse|r
B2|comprometer|comprometerse|r|Con «a».
B2|referir|referirse|r|Con «a».
B2|confiar|confiar||Con «em».
B2|recusar|negarse|r|Con «a».
B2|renunciar|renunciar
B2|fracassar|fracasar
B2|desaparecer|desaparecer
B2|surgir|surgir
B2|sublinhar|subrayar
B2|mencionar|mencionar
B2|justificar|justificar
B2|avaliar|valorar||Un trabajo o una situación.
B2|apreciar|apreciar
B2|distinguir|distinguir
B2|exagerar|exagerar
B2|interromper|interrumpir
B2|compreender|comprender
B2|destacar|destacar
B2|promover|fomentar
B2|garantir|garantizar
B2|desfrutar|disfrutar||Con «de».
B2|sofrer|sufrir
B2|satisfazer|satisfacer
B2|prever|prever
B2|obter|obtener
B2|dispor|disponer
B2|intervir|intervenir
B2|substituir|sustituir
B2|atribuir|atribuir
B2|adaptar|adaptarse|r|Con «a».
B2|convir|convenir|i|«Convém» + infinitivo: conviene.|conviene,convino,convenía,convenido,convendrá
B2|enfrentar|afrontar
B2|esclarecer|aclarar
B2|ultrapassar|superar||También es adelantar en la carretera.
`.trim().split('\n').map(parseVerb);
