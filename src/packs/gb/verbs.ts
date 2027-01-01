import { parseVerb, type Verb } from './engine.ts';

/** nivel | infinitivo | español | marcas i s m | nota | formas en español */
export const VERBS: Verb[] = `
A0|be|ser|s|Es «ser» y también «estar»: I'm happy, estoy contento. Y la edad: I'm thirty.
A0|have|tener|s|Con comidas y ducha es una acción: have breakfast, desayunar.
A0|do|hacer||También ayuda a preguntar y negar: Do you…? I don't…
A0|go|ir||Con «to», menos «go home».
A0|can|poder|m|También es saber hacer algo: I can swim, sé nadar.
A0|live|vivir
A0|speak|hablar||Con idiomas. «Speak to» someone, hablar con alguien.
A0|understand|entender|s
A0|work|trabajar||También «funcionar»: it doesn't work.
A0|like|gustar|s|El sujeto eres tú: I like coffee.
A0|want|querer|s|Una cosa o hacer algo: I want to go. A una persona se la quiere con «love».
A0|need|necesitar|s
A0|know|saber|s|También conocer. Saber hacer algo es «can».
A0|eat|comer
A0|drink|beber
A0|sleep|dormir
A0|come|venir
A0|see|ver|s
A0|look|mirar||Con «at»: look at me.
A0|listen|escuchar||Con «to»: listen to music.
A0|read|leer||El pasado se escribe igual, pero suena «red».
A0|write|escribir||La w no suena.
A0|buy|comprar
A0|pay|pagar||Pagar algo: pay for the coffee.
A0|help|ayudar
A0|learn|aprender||También verás «learnt».
A0|ask|preguntar||También pedir: ask for the bill.
A0|say|decir||Sin persona: say hello. Con persona, «tell».
A0|open|abrir
A0|close|cerrar
A1|get up|levantarse
A1|wake up|despertarse
A1|wash|lavar
A1|get dressed|vestirse
A1|sit down|sentarse
A1|stand up|ponerse de pie
A1|start|empezar
A1|finish|terminar
A1|stop|parar||«Stop smoking» es dejar de fumar.
A1|make|hacer||Fabricar o crear: make a cake. Para tareas, «do».
A1|cook|cocinar
A1|clean|limpiar
A1|take|tomar||También coger y llevar: take a taxi, take an umbrella.
A1|bring|traer
A1|give|dar
A1|send|enviar
A1|put|poner
A1|find|encontrar
A1|look for|buscar
A1|try|intentar||Try on es probarse ropa.
A1|wear|llevar puesto||Ropa, gafas o perfume.
A1|cost|costar|s
A1|sell|vender
A1|play|jugar||Juegos, deportes e instrumentos.
A1|watch|ver||Lo que se mueve: watch TV, watch a match.
A1|dance|bailar
A1|sing|cantar
A1|swim|nadar
A1|run|correr
A1|walk|caminar||Con un objeto, pasear: walk the dog.
A1|drive|conducir
A1|ride|montar||Con «a»: ride a bike, ride a horse.
A1|fly|volar
A1|travel|viajar
A1|arrive|llegar||«Arrive at» un edificio, «arrive in» una ciudad.
A1|leave|irse||También dejar: leave a message.
A1|wait|esperar||Con «for»: wait for me.
A1|stay|quedarse
A1|visit|visitar
A1|meet|conocer||Por primera vez. También quedar con alguien.
A1|call|llamar
A1|talk|hablar||Charlar: talk about the weather.
A1|tell|contar||Con persona: tell me.
A1|answer|responder||Sin «to»: answer the question.
A1|think|pensar||Opinar: I think so, creo que sí.
A1|love|amar|s|Con cosas, encantar: I love it.
A1|hate|odiar|s
A1|must|deber|m|«Mustn't» es «no debes»; «no hace falta» es «don't have to».
A1|have to|tener que|s|Se niega con «don't have to»: no hace falta.
A1|study|estudiar
A1|teach|enseñar
A1|show|mostrar
A1|use|usar
A1|turn on|encender||Luz y aparatos. Fuego, «light».
A1|turn off|apagar
A1|rain|llover|i||llueve,llovió,llovía,llovido,lloverá
A1|snow|nevar|i||nieva,nevó,nevaba,nevado,nevará
A1|happen|ocurrir|||ocurre,ocurrió,ocurría,ocurrido,ocurrirá
A1|smile|sonreír
A1|cry|llorar
A1|laugh|reírse||La gh suena f.
A1|smoke|fumar
A1|park|aparcar
A1|book|reservar
A1|order|pedir||En un bar o por internet.
A1|try on|probarse
A1|hear|oír|s
A1|change|cambiar
A1|carry|llevar||En las manos o en brazos.
A1|wash up|fregar||Los platos.|friego,fregué
A1|go out|salir
A1|come back|volver
A1|sign|firmar||La g no suena.
A2|should|deber|m|Para consejos: you should rest, deberías descansar.|debería,debería,debería,debido,debería
A2|may|poder|m|Permiso formal o posibilidad: it may rain.
A2|might|poder|m|Posibilidad más remota: I might go, quizá vaya.|podría,podría,podría,podido,podría
A2|remember|recordar|s|Acordarse de algo. Recordárselo a otro es «remind».
A2|remind|recordar||A otra persona: remind me to call.
A2|forget|olvidar
A2|lose|perder||Un objeto o un partido. Un autobús, «miss».
A2|miss|perder||Un tren o una clase. También echar de menos.
A2|win|ganar||Un partido o un premio. Dinero trabajando, «earn».
A2|earn|ganar||Dinero con el trabajo.
A2|spend|gastar||Dinero; con tiempo, pasar: spend a week.
A2|save|ahorrar||También salvar y guardar un archivo.
A2|borrow|pedir prestado
A2|lend|prestar
A2|return|devolver||También volver.
A2|break|romper
A2|fix|arreglar
A2|repair|reparar
A2|clean up|limpiar
A2|throw away|tirar||A la basura.
A2|throw|lanzar
A2|catch|atrapar||También coger el tren o un resfriado.
A2|fall|caer
A2|fall asleep|dormirse
A2|hurt|doler||My leg hurts, me duele la pierna. También hacer daño.
A2|cut|cortar
A2|feel|sentirse||Sin reflexivo: I feel tired.
A2|seem|parecer|s
A2|become|convertirse
A2|grow|crecer||Con plantas, cultivar.
A2|grow up|criarse
A2|be born|nacer|s|Siempre en pasado: I was born in 1990.
A2|die|morir
A2|get married|casarse
A2|move|mudarse||También mover.
A2|rent|alquilar
A2|build|construir
A2|choose|elegir
A2|decide|decidir
A2|plan|planear
A2|hope|esperar||Tener esperanza. Aguardar es «wait».
A2|believe|creer|s
A2|agree|estar de acuerdo|s|Sin «be»: I agree, nunca «I am agree».
A2|invite|invitar||A una fiesta. Pagar tú es «it's on me».
A2|join|unirse
A2|enjoy|disfrutar||Sin «of», y con -ing: I enjoy reading.
A2|prefer|preferir|s
A2|describe|describir
A2|explain|explicar||Nunca «explain me»: explain it to me.
A2|spell|deletrear
A2|pronounce|pronunciar
A2|translate|traducir
A2|repeat|repetir
A2|practise|practicar||El verbo, con s; el nombre, «practice».
A2|check|comprobar
A2|fill in|rellenar||Un formulario.
A2|post|echar al correo
A2|receive|recibir
A2|get|conseguir||Vale para casi todo: recibir, llegar, volverse.
A2|get on|subirse||Autobús, tren o avión. En un coche, «get in».
A2|get off|bajarse
A2|turn up|subir||El volumen. También aparecer.
A2|turn down|bajar||El volumen. También rechazar una oferta.
A2|pick up|recoger
A2|take off|quitarse||Ropa. Un avión, despegar.
A2|put on|ponerse||Ropa.
A2|look after|cuidar
A2|give up|rendirse||Give up smoking, dejar de fumar.
A2|run out of|quedarse sin
A2|hold|sujetar
A2|push|empujar||En las puertas: «push», empuje.
A2|pull|tirar||En las puertas: «pull», tire. ¡No es pulsar!
A2|shut|cerrar
A2|lie|mentir|r|«Lie, lied». Tumbarse es «lie, lay, lain».
A2|bake|hornear
A2|boil|hervir|||hierve,hirvió,hervía,hervido,hervirá
A2|fry|freír
A2|mix|mezclar
A2|draw|dibujar
A2|paint|pintar
A2|climb|escalar||La b no suena.
A2|jump|saltar
A2|ski|esquiar||«Go skiing»: ir a esquiar.
A2|train|entrenar
A2|rest|descansar
A2|relax|relajarse
A2|dream|soñar||Con «about»: dream about you.
A2|kiss|besar
A2|hug|abrazar
A2|thank|agradecer||Con «for»: thank you for coming.
A2|apologise|disculparse
A2|complain|quejarse
A2|argue|discutir||Pelearse hablando. Falso amigo: «discuss» es hablar de algo.
A2|discuss|hablar de||Sin «about»: discuss the plan.
A2|worry|preocuparse
A2|belong|pertenecer|s
A2|own|poseer|s
A2|cross|cruzar
A2|follow|seguir
A2|guess|adivinar
A2|download|descargar
A2|charge|cargar||Un móvil. También cobrar.
A2|print|imprimir
B1|achieve|lograr
B1|accept|aceptar
B1|admit|admitir
B1|advise|aconsejar||El nombre es «advice», sin plural.
B1|afford|permitirse||Casi siempre con can: I can't afford it.
B1|allow|permitir||Allow someone to do something.
B1|apply|solicitar||Con «for»: apply for a job.
B1|appear|aparecer
B1|avoid|evitar||Con -ing: avoid driving at night.
B1|attend|asistir||Falso amigo: atender es «serve» o «pay attention».
B1|assist|ayudar||Formal. Falso amigo: asistir a algo es «attend».
B1|bother|molestar||Nunca «molest», que es abusar.
B1|break down|dejar de funcionar|||deja,dejó,dejaba,dejado,dejará
B1|break up|romper||Una pareja: they broke up.
B1|breathe|respirar||El nombre es «breath», con e breve.
B1|bring up|criar||También sacar un tema.
B1|burn|quemar
B1|call back|devolver la llamada
B1|call off|cancelar
B1|cancel|cancelar
B1|care|preocuparse|s|I don't care, me da igual.
B1|carry on|continuar
B1|celebrate|celebrar
B1|cheat|hacer trampa
B1|check in|registrarse
B1|check out|dejar el hotel
B1|come across|encontrarse con
B1|compare|comparar
B1|consider|considerar||Con -ing: consider moving.
B1|convince|convencer
B1|count|contar||Números. Una historia, «tell».
B1|cover|cubrir
B1|deal with|ocuparse de
B1|defend|defender
B1|delay|retrasar
B1|deliver|entregar
B1|depend|depender||Con «on»: it depends on you.
B1|deserve|merecer|s
B1|develop|desarrollar
B1|disagree|discrepar
B1|disappear|desaparecer
B1|discover|descubrir
B1|divide|dividir
B1|doubt|dudar||La b no suena.
B1|drop|dejar caer
B1|encourage|animar
B1|escape|escapar
B1|expect|esperar||Contar con que pase. Expect a baby, esperar un hijo.
B1|fail|suspender||Un examen. También fracasar.
B1|fight|luchar
B1|find out|averiguar
B1|fire|despedir
B1|fit|quedar bien|s|De talla. De estilo, «suit».|queda,quedó,quedaba,quedado,quedará
B1|forgive|perdonar
B1|get along|llevarse bien
B1|get over|superar
B1|get rid of|deshacerse de
B1|get used to|acostumbrarse a||Con -ing: get used to driving on the left.
B1|give back|devolver
B1|go on|seguir||What's going on?, ¿qué pasa?
B1|hang up|colgar
B1|hide|esconder
B1|hire|contratar
B1|hit|golpear
B1|hurry|darse prisa||«Hurry up!», ¡date prisa!
B1|imagine|imaginar
B1|improve|mejorar
B1|include|incluir
B1|increase|aumentar
B1|inform|informar
B1|introduce|presentar||A una persona. Meter algo es «insert».
B1|judge|juzgar
B1|keep|guardar||Con -ing, seguir: keep talking.
B1|knock|llamar a la puerta||La k no suena.
B1|last|durar|||dura,duró,duraba,durado,durará
B1|lead|dirigir||Con «to», provocar.
B1|let|dejar||Sin «to»: let me go.
B1|lift|levantar
B1|lock|cerrar con llave
B1|look forward to|tener ganas de||Con -ing: I look forward to seeing you.
B1|look up|consultar||En un diccionario o en internet.
B1|make up|inventar||Una excusa. También maquillarse y reconciliarse.
B1|manage|conseguir||Con «to»: manage to do it. También dirigir.
B1|matter|importar|s|It doesn't matter, no importa.|importa,importó,importaba,importado,importará
B1|measure|medir
B1|mention|mencionar
B1|notice|notar||Falso amigo: noticia es «news».
B1|offer|ofrecer
B1|organise|organizar
B1|owe|deber|s|Dinero: I owe you ten pounds.
B1|pass|aprobar||Un examen. «Make an exam» no existe: «take».
B1|point out|señalar
B1|pour|verter||También llover a cántaros.|vierto
B1|prepare|preparar
B1|prevent|impedir||Prevent someone from doing something.
B1|pretend|fingir||Falso amigo: pretender es «intend».
B1|produce|producir
B1|promise|prometer
B1|protect|proteger
B1|provide|proporcionar
B1|put off|aplazar
B1|put up with|soportar
B1|quit|dejar||El trabajo o un vicio.
B1|reach|alcanzar
B1|realise|darse cuenta de|s|Falso amigo: realizar es «carry out».
B1|recognise|reconocer|s
B1|recommend|recomendar
B1|recycle|reciclar
B1|reduce|reducir
B1|refuse|negarse||Con «to»: he refused to pay.
B1|regret|arrepentirse de||Con -ing: I regret saying it.
B1|relate|relacionar
B1|replace|sustituir
B1|rob|atracar||A una persona o un banco. Un objeto, «steal».|~,atraqué
B1|set up|montar||Un negocio o un aparato.
B1|share|compartir
B1|shout|gritar||Shout at someone, gritarle a alguien.
B1|slow down|ir más despacio
B1|smell|oler|||huelo
B1|solve|resolver
B1|sort out|solucionar
B1|steal|robar||Un objeto. A una persona, «rob».
B1|suffer|sufrir||Con «from»: suffer from headaches.
B1|suggest|sugerir||Con -ing: I suggest going by train.
B1|suit|sentar bien|s|Ropa o colores.|sienta,sentó,sentaba,sentado,sentará
B1|support|apoyar||Falso amigo: soportar es «put up with» o «stand».
B1|suppose|suponer|s
B1|surprise|sorprender
B1|survive|sobrevivir
B1|take care of|cuidar de
B1|take part in|participar en
B1|take up|empezar a practicar
B1|touch|tocar
B1|trust|confiar en|s|Sin preposición: I trust you.
B1|warn|advertir
B1|waste|malgastar
B1|weigh|pesar|s|La gh no suena.
B1|whisper|susurrar
B1|wish|desear|s|I wish I were…, ojalá fuera…
B1|wonder|preguntarse||I wonder if…, me pregunto si…
B1|work out|hacer ejercicio||También resolver y salir bien.
B1|behave|comportarse
B1|belong to|ser de|s||es,fue,era,sido,será
B1|blow|soplar
B1|attack|atacar|||~,ataqué
B1|bite|morder
B1|feed|alimentar
B1|hang|colgar
B1|lay|colocar||Lay the table, poner la mesa.
B1|ring|sonar||El teléfono o el timbre.|suena,sonó,sonaba,sonado,sonará
B1|shake|agitar||Shake hands, darse la mano.
B1|shine|brillar|||brilla,brilló,brillaba,brillado,brillará
B1|shoot|disparar
B1|spread|extender
B1|stick|pegar||Con pegamento.|~,pegué
B1|tear|rasgar||Suena «ter». «Tear», lágrima, suena «tíer».|~,rasgué
B1|beat|vencer||Beat someone, ganar a alguien.|~venzo
B1|bet|apostar
B1|wrap|envolver||La w no suena.
B2|abandon|abandonar
B2|account for|explicar||También representar: it accounts for half.|explica,explicó,explicaba,explicado,explicará
B2|acknowledge|reconocer||Admitir algo.
B2|acquire|adquirir
B2|address|abordar||Un tema o problema.
B2|adjust|ajustar
B2|adopt|adoptar
B2|aim|aspirar||Con «to»: we aim to help.
B2|analyse|analizar
B2|anticipate|prever|||preveo,,preveía,previsto
B2|appeal|atraer||Con «to». También apelar.
B2|appoint|nombrar
B2|appreciate|valorar|s|I'd appreciate it, te lo agradecería.
B2|approach|acercarse||Sin «to»: approach the house.
B2|approve|aprobar||Con «of», dar el visto bueno.
B2|arise|surgir|||surge,surgió,surgía,surgido,surgirá
B2|assess|evaluar
B2|assume|dar por hecho||Falso amigo: asumir es «accept» o «take on».
B2|assure|asegurar
B2|attempt|intentar
B2|ban|prohibir
B2|bear|soportar||I can't bear it, no lo soporto.
B2|benefit|beneficiarse||Con «from».
B2|blame|culpar||Blame someone for something.
B2|boast|presumir
B2|boost|impulsar
B2|bring about|provocar
B2|burst|estallar||Burst into tears, echarse a llorar.|estalla,estalló,estallaba,estallado,estallará
B2|carry out|llevar a cabo
B2|cause|causar
B2|challenge|desafiar|||~desafío
B2|claim|afirmar||Sin pruebas. También reclamar.
B2|come up with|idear
B2|commit|cometer||Un delito. «Commit to», comprometerse.
B2|compete|competir
B2|conclude|concluir
B2|confess|confesar|||confieso
B2|confirm|confirmar
B2|confuse|confundir
B2|consist of|constar de|s||consta,constó,constaba,constado,constará
B2|contribute|contribuir||Con «to».
B2|cope with|sobrellevar
B2|criticise|criticar
B2|cut down on|reducir||Cut down on sugar, tomar menos azúcar.
B2|deceive|engañar||Falso amigo: decepcionar es «disappoint».
B2|decline|rechazar||Con educación. También disminuir.
B2|decrease|disminuir
B2|demand|exigir||Falso amigo: demandar es «sue».
B2|deny|negar
B2|deprive|privar||Con «of».
B2|determine|determinar
B2|dig|cavar
B2|disappoint|decepcionar
B2|dismiss|descartar||También despedir del trabajo.
B2|display|exhibir
B2|distinguish|distinguir
B2|do without|prescindir de
B2|drop out|abandonar los estudios
B2|emphasise|recalcar
B2|enable|posibilitar
B2|end up|acabar||Con -ing: we ended up walking.
B2|engage|involucrarse||Con «in».
B2|enhance|realzar|||~,realcé
B2|ensure|garantizar
B2|establish|establecer
B2|estimate|calcular||A ojo. Con exactitud, «calculate».
B2|evolve|evolucionar
B2|exaggerate|exagerar
B2|exceed|superar
B2|expand|ampliar
B2|experience|experimentar
B2|exploit|explotar||Aprovecharse. Una bomba, «explode».
B2|expose|exponer
B2|face|afrontar
B2|fade|perder color|||pierde,perdió,perdía,perdido,perderá
B2|fall out|pelearse||Dejar de hablarse. También caerse el pelo.
B2|figure out|entender||Tras darle vueltas.
B2|flee|huir
B2|focus|centrarse||Con «on».
B2|foresee|prever|||preveo,,preveía,previsto
B2|freeze|congelar
B2|fulfil|cumplir||Un sueño o un requisito.
B2|gather|reunir
B2|get away with|librarse
B2|get by|apañarse
B2|give in|ceder
B2|go through|pasar por||Go through a hard time.
B2|grant|conceder
B2|handle|manejar
B2|hesitate|dudar||Antes de actuar.
B2|highlight|destacar
B2|hold back|contenerse
B2|ignore|ignorar||No hacer caso. No saber algo es «not know».
B2|imply|insinuar|||~insinúo
B2|impose|imponer
B2|insist|insistir||Con «on» e -ing: he insisted on paying.
B2|intend|pretender||Con «to»: I intend to finish.
B2|interrupt|interrumpir
B2|invest|invertir
B2|involve|implicar|s||implica,implicó,implicaba,implicado,implicará
B2|justify|justificar
B2|keep up with|seguir el ritmo de
B2|lack|carecer de|s|Sin preposición: I lack time.|carezco
B2|launch|lanzar||Un producto o un cohete.
B2|let down|fallar||A alguien: you let me down.
B2|limit|limitar
B2|live up to|cumplir con||Expectativas o fama.
B2|look down on|menospreciar
B2|look into|investigar
B2|maintain|mantener
B2|make up for|compensar
B2|mislead|engañar||Dar una idea falsa.
B2|negotiate|negociar
B2|object|oponerse||Con «to» e -ing.
B2|obtain|obtener
B2|overcome|superar
B2|overlook|pasar por alto
B2|perform|actuar||En un escenario. También rendir.
B2|persuade|persuadir
B2|postpone|posponer
B2|predict|predecir|||predigo,predije,predecía,predicho,predeciré
B2|proceed|proceder
B2|promote|promover||También ascender en el trabajo.|promuevo
B2|propose|proponer||También pedir matrimonio.
B2|prove|demostrar||Falso amigo: probar es «try» o «taste».
B2|pursue|perseguir
B2|put forward|plantear
B2|question|cuestionar
B2|raise|subir||Algo: raise prices. También criar y recaudar.
B2|react|reaccionar
B2|rebuild|reconstruir|||reconstruyo
B2|reject|rechazar
B2|rely on|contar con||Fiarse de alguien.
B2|remain|permanecer|s
B2|remove|quitar
B2|represent|representar
B2|require|requerir|s||requiere,requirió,requería,requerido,requerirá
B2|resemble|parecerse a|s|Sin «to»: she resembles her mother.
B2|resign|dimitir
B2|resist|resistir
B2|restrict|restringir
B2|reveal|revelar
B2|rise|subir||Sin objeto: prices rise. Con objeto, «raise».
B2|rule out|descartar
B2|seek|buscar||Formal: seek advice.
B2|settle down|sentar la cabeza
B2|shrink|encoger|||~encojo
B2|sink|hundirse
B2|split|dividir||Split the bill, pagar a medias.
B2|stand for|significar|s|Unas siglas.|significa,significó,significaba,significado,significará
B2|stand out|sobresalir|||sobresalgo,,,,sobresaldré
B2|strengthen|reforzar
B2|strike|golpear||También hacer huelga: be on strike.
B2|struggle|tener dificultades||Con «to».
B2|sue|demandar
B2|summarise|resumir
B2|swear|jurar||También decir palabrotas.
B2|take advantage of|aprovechar||Con personas, aprovecharse de.
B2|take for granted|dar por sentado
B2|take on|asumir||Una responsabilidad.
B2|take over|asumir el control
B2|tend|tender||Con «to»: people tend to…, la gente suele…
B2|threaten|amenazar
B2|turn out|resultar||It turned out to be true.|resulta,resultó,resultaba,resultado,resultará
B2|undergo|someterse a||Un cambio o una operación.
B2|undertake|emprender
B2|urge|instar
B2|weaken|debilitar
B2|wear out|desgastarse||También agotar: I'm worn out.
B2|withdraw|retirar||Dinero o una oferta.
B2|withstand|resistir
`.trim().split('\n').map(parseVerb);
