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
A1|acabar|terminar||«Acabar de» + infinitivo suele ir en pasado: acabei de chegar, acabo de llegar.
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
B2|negociar|negociar||También se oye «negoceio», «negoceias».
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
B2|prever|prever|||preveo,,preveía,previsto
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
A0|agradecer|agradecer
A0|cumprimentar|saludar
A0|soletrar|deletrear||Muy útil para decir tu apellido.
A0|beijar|besar
A0|saltar|saltar
A0|gritar|gritar
A0|pintar|pintar
A1|acender|encender||Luces y fuego.
A1|apagar|apagar||También es borrar.
A1|treinar|entrenar
A1|nevar|nevar|i||nieva,nevó,nevaba,nevado,nevará
A1|fumar|fumar
A1|fotografar|fotografiar
A1|estacionar|aparcar
A1|durar|durar|||dura,duró,duraba,durado,durará
A1|desenhar|dibujar
A1|enviar|enviar
A1|ensinar|enseñar||Dar clase. Mostrar es «mostrar».
A1|pesar|pesar
A1|fritar|freír
A1|assar|asar
A1|descascar|pelar
A1|misturar|mezclar
A1|mexer|remover||También es mover o tocar algo.
A1|secar|secar
A1|varrer|barrer
A1|aquecer|calentar
A1|devolver|devolver
A1|preparar|preparar
A1|virar|girar
A1|atravessar|cruzar
A1|reservar|reservar
A1|escolher|elegir
A1|fugir|huir
A1|colar|pegar||Con pegamento. En clase, «copiar» es también colar.|~,pegué
A1|pentear|peinarse|r
A1|calçar|calzarse|r||~,calcé
A1|mandar|mandar
A1|cuidar|cuidar||Con «de».
A1|partilhar|compartir
A1|telefonar|telefonear||Con «a».
A2|faltar|faltar|||falta,faltó,faltaba,faltado,faltará
A2|carregar|cargar||También es pulsar un botón: carregar em.
A2|descarregar|descargar
A2|gravar|grabar||También es guardar un archivo.
A2|imprimir|imprimir
A2|instalar|instalar
A2|cancelar|cancelar
A2|adiar|aplazar
A2|renovar|renovar
A2|entregar|entregar
A2|desligar|apagar||Un aparato. También es colgar el teléfono.
A2|refletir|reflexionar||Con «sobre».
A2|felicitar|felicitar
A2|festejar|celebrar
A2|bater|golpear||«Bater à porta» es llamar a la puerta.
A2|dividir|dividir
A2|trocar|cambiar||También es intercambiar.
A2|furar|perforar||«Furar um pneu» es pinchar una rueda.
A2|plantar|plantar
A2|regar|regar
A2|alimentar|alimentar
A2|ladrar|ladrar|||ladra,ladró,ladraba,ladrado,ladrará
A2|morder|morder
A2|picar|picar
A2|tossir|toser
A2|espirrar|estornudar
A2|respirar|respirar
A2|suar|sudar
A2|sangrar|sangrar
A2|tropeçar|tropezar
A2|surpreender|sorprender
A2|abraçar|abrazar
A2|pendurar|colgar
A2|aspirar|pasar la aspiradora
A2|engomar|planchar||También se dice «passar a ferro».
A2|colecionar|coleccionar
A2|escalar|escalar
A2|acampar|acampar
A2|grelhar|asar a la plancha
A2|controlar|controlar
A2|aterrar|aterrizar
A2|separar|separar
A2|engolir|tragar|||~,tragué
A2|sonhar|soñar||Con «com».
A2|costumar|acostumbrar||Con infinitivo directo: costumo ler, suelo leer.
A2|regressar|regresar
A2|alugar|alquilar||Un coche. Una casa se «arrenda».
A2|cobrir|cubrir
A2|descobrir|descubrir
A2|sacudir|sacudir
A2|consertar|arreglar
A2|arranjar|conseguir||También es arreglar: palabra comodín.
A2|magoar|hacerse daño|r
A2|molhar|mojar
A2|engordar|engordar
A2|emagrecer|adelgazar|||~,adelgacé
A2|melhorar|mejorar
A2|piorar|empeorar
B1|votar|votar
B1|avisar|avisar
B1|aconselhar|aconsejar
B1|ameaçar|amenazar
B1|proteger|proteger
B1|salvar|salvar
B1|castigar|castigar
B1|recompensar|recompensar
B1|ferir|herir
B1|consolar|consolar
B1|animar|animar
B1|admirar|admirar
B1|respeitar|respetar
B1|duvidar|dudar||Con «de».
B1|aborrecer|aburrirse|r
B1|irritar|irritarse|r
B1|acalmar|calmarse|r
B1|concentrar|concentrarse|r
B1|envergonhar|avergonzarse|r
B1|comportar|comportarse|r
B1|meter|meterse|r|«Meter-se em»: entrometerse.
B1|relaxar|relajarse
B1|recuperar|recuperarse
B1|assegurar|asegurar
B1|educar|educar
B1|despedir|despedir||De un trabajo. Decir adiós es «despedir-se».
B1|contratar|contratar
B1|desperdiçar|malgastar
B1|reconhecer|reconocer
B1|confundir|confundir
B1|inventar|inventar
B1|examinar|examinar
B1|tratar|tratar
B1|vacinar|vacunar
B1|operar|operar
B1|solicitar|solicitar
B1|consultar|consultar
B1|escutar|escuchar||Con atención; oír es «ouvir».
B1|desistir|desistir||Con «de».
B1|distrair|distraerse|r
B1|ceder|ceder
B1|manifestar|manifestarse|r
B1|roubar|robar
B1|perseguir|perseguir
B1|pisar|pisar
B1|medir|medir
B1|revelar|revelar
B1|trair|traicionar
B1|depender|depender||Con «de».
B1|significar|significar|||significa,significó,significaba,significado,significará
B1|entrevistar|entrevistar
B1|assistir|asistir||«Assistir a» es también ver un espectáculo.
B1|conviver|convivir
B1|acostumar|acostumbrarse|r
B1|sobreviver|sobrevivir
B1|divulgar|divulgar|||~,divulgué
B1|apostar|apostar||Con «em».
B1|falhar|fallar
B1|acrescentar|añadir
B1|incluir|incluir
B1|cometer|cometer
B1|ocupar|ocuparse|r|Con «de».
B1|lidar|lidiar||«Lidar com»: tratar con algo difícil.
B2|ponderar|sopesar
B2|confirmar|confirmar
B2|demonstrar|demostrar
B2|refutar|refutar
B2|questionar|cuestionar
B2|defender|defender
B2|acusar|acusar
B2|condenar|condenar
B2|nomear|nombrar
B2|adquirir|adquirir
B2|excluir|excluir
B2|integrar|integrarse|r
B2|analisar|analizar
B2|executar|ejecutar
B2|constatar|constatar
B2|contribuir|contribuir||Con «para».
B2|dirigir|dirigir
B2|acompanhar|acompañar
B2|deduzir|deducir
B2|reduzir|reducir
B2|produzir|producir
B2|ambicionar|ambicionar
B2|ampliar|ampliar
B2|limitar|limitar
B2|unir|unir
B2|obrigar|obligar
B2|negligenciar|descuidar
B2|mediar|mediar
B2|abordar|abordar
B2|criticar|criticar
B2|desencorajar|desanimar
B2|aderir|sumarse||Con «a».
B2|solucionar|solucionar
B2|dificultar|dificultar
B2|estimular|estimular
B2|hesitar|vacilar
B2|enfraquecer|debilitar
B2|reforçar|reforzar
B2|aproveitar|aprovechar
B2|prosseguir|proseguir
B2|minar|socavar
B2|calar|callarse|r
B2|elogiar|elogiar
B2|doar|donar
B2|iludir|engañar
B2|publicar|publicar
B2|redigir|redactar
B2|iniciar|iniciar
B2|revogar|derogar|||~,derogué
B2|superar|superar
B2|recorrer|recurrir||Con «a».
B2|reagir|reaccionar||Con «a».
B2|rejeitar|rechazar
B2|encarar|encarar
B2|opor|oponerse|r|Con «a».
B2|expor|exponer
B2|recear|temer
`.trim().split('\n').map(parseVerb);
