import { parseVerb, type Verb } from './engine.ts';

/** nivel | infinitivo (auf·stehen) | español | «er pasado participio» si es irregular | marcas s b r d i | nota */
export const VERBS: Verb[] = `
A0|sein|ser|ist war gewesen|s|También es «estar».
A0|haben|tener|hat hatte gehabt||También es el auxiliar «haber».
A0|werden|convertirse|wird wurde geworden|s|Es además el auxiliar del futuro y de la pasiva.
A0|heißen|llamarse|heißt hieß geheißen||No es reflexivo: ich heiße Ana.
A0|kommen|venir|= kam gekommen|s
A0|gehen|ir|= ging gegangen|s|A pie. En vehículo es «fahren».
A0|wohnen|vivir|||En un lugar. «Leben» es estar vivo.
A0|machen|hacer
A0|sprechen|hablar|spricht sprach gesprochen
A0|verstehen|entender|= verstand verstanden
A0|wissen|saber|weiß wusste gewusst||Datos. Conocer a alguien es «kennen».
A0|essen|comer|isst aß gegessen
A0|trinken|beber|= trank getrunken
A0|schlafen|dormir|schläft schlief geschlafen
A0|arbeiten|trabajar
A0|lernen|aprender|||También es «estudiar» para un examen.
A0|kaufen|comprar
A0|brauchen|necesitar
A0|suchen|buscar
A0|sagen|decir
A0|fragen|preguntar|||Pedir algo es «um etwas bitten».
A0|hören|oír
A0|sehen|ver|sieht sah gesehen
A0|lesen|leer|liest las gelesen
A0|schreiben|escribir|= schrieb geschrieben
A0|kosten|costar
A0|können|poder|kann konnte gekonnt||También es «saber hacer»: ich kann schwimmen.
A0|wollen|querer|will wollte gewollt||Suena directo. Para pedir, «ich möchte».
A1|müssen|deber|muss musste gemusst||«Nicht müssen» es no tener que, no «no deber».
A1|dürfen|poder|darf durfte gedurft||Tener permiso. «Nicht dürfen» es estar prohibido.
A1|sollen|deber|soll sollte gesollt||Alguien te lo ha pedido o recomendado.
A1|mögen|gustar|mag mochte gemocht||La persona es el sujeto: ich mag Kaffee.
A1|fahren|ir|fährt fuhr gefahren|s|En vehículo. También es «conducir», entonces con haben.
A1|auf·stehen|levantarse|= stand gestanden|s
A1|an·rufen|llamar|= rief gerufen||Por teléfono y con acusativo: ich rufe dich an.
A1|an·fangen|empezar|fängt fing gefangen
A1|auf·hören|parar|||Con «mit»: hör mit dem Lärm auf!
A1|ein·kaufen|comprar|||Hacer la compra.
A1|fern·sehen|ver la tele|sieht sah gesehen
A1|auf·machen|abrir
A1|zu·machen|cerrar
A1|an·ziehen|vestirse|= zog gezogen|r
A1|aus·ziehen|desnudarse|= zog gezogen|r|Sin «sich» es mudarse, con sein.
A1|mit·kommen|acompañar|= kam gekommen|s|Literalmente, «venir con».
A1|mit·bringen|traer|= brachte gebracht
A1|ab·holen|recoger|||Ir a por alguien o algo.
A1|zahlen|pagar
A1|bezahlen|pagar|||Pagar algo concreto: die Rechnung bezahlen.
A1|bestellen|pedir
A1|nehmen|coger|nimmt nahm genommen
A1|geben|dar|gibt gab gegeben||«Es gibt» es nuestro «hay».
A1|bekommen|recibir|= bekam bekommen||Falso amigo del inglés «become».
A1|bringen|llevar|= brachte gebracht||También es «traer».
A1|kochen|cocinar
A1|backen|hornear|bäckt backte gebacken
A1|waschen|lavarse|wäscht wusch gewaschen|r
A1|duschen|ducharse
A1|putzen|limpiar
A1|öffnen|abrir
A1|schließen|cerrar|= schloss geschlossen
A1|helfen|ayudar|hilft half geholfen||Con dativo: ich helfe dir.
A1|treffen|encontrar|trifft traf getroffen||A una persona. También es «acertar».
A1|besuchen|visitar
A1|spielen|jugar|||También es «tocar» un instrumento.
A1|tanzen|bailar
A1|singen|cantar|= sang gesungen
A1|schwimmen|nadar|= schwamm geschwommen|b
A1|laufen|correr|läuft lief gelaufen|s|También es «andar».
A1|warten|esperar|||Con «auf»: ich warte auf dich.
A1|bleiben|quedarse|= blieb geblieben|s
A1|sitzen|estar sentado|= saß gesessen
A1|stehen|estar de pie|= stand gestanden
A1|liegen|estar tumbado|= lag gelegen||Las cosas en horizontal también «liegen».
A1|finden|encontrar|= fand gefunden||También da una opinión: ich finde es gut.
A1|denken|pensar|= dachte gedacht
A1|glauben|creer
A1|kennen|conocer|= kannte gekannt
A1|lieben|amar
A1|antworten|contestar
A1|erklären|explicar
A1|wiederholen|repetir
A1|zeigen|mostrar
A1|reisen|viajar||s
A1|fliegen|volar|= flog geflogen|s
A1|mieten|alquilar|||El inquilino. El casero «vermietet».
A1|leben|vivir
A1|schmecken|gustar|||Solo para comida: es schmeckt mir.
A1|gefallen|gustar|gefällt gefiel gefallen||Funciona como en español: es gefällt mir.
A1|regnen|llover||i|
A1|freuen|alegrarse||r|«Auf» algo que vendrá; «über» algo que ya es.
A2|setzen|sentarse||r
A2|legen|poner|||Tumbado: ich lege das Buch auf den Tisch.
A2|stellen|poner|||De pie: ich stelle die Flasche auf den Tisch.
A2|hängen|colgar
A2|um·ziehen|mudarse|= zog gezogen|s
A2|ein·laden|invitar|lädt lud geladen
A2|an·melden|inscribirse||r
A2|aus·füllen|rellenar
A2|unterschreiben|firmar|= unterschrieb unterschrieben
A2|vergessen|olvidar|vergisst vergaß vergessen
A2|erinnern|acordarse||r|Con «an»: ich erinnere mich an dich.
A2|verlieren|perder|= verlor verloren
A2|gewinnen|ganar|= gewann gewonnen||Dinero trabajando es «verdienen».
A2|verdienen|ganar|||Dinero. También es «merecer».
A2|sparen|ahorrar
A2|aus·geben|gastar|gibt gab gegeben
A2|leihen|prestar|= lieh geliehen||Con «sich», pedir prestado.
A2|schenken|regalar
A2|verkaufen|vender
A2|erzählen|contar|||Una historia. Números es «zählen».
A2|zählen|contar|||Números.
B1|unterhalten|conversar|unterhält unterhielt unterhalten|r
A2|treffen|reunirse|trifft traf getroffen|r|Con «mit»: ich treffe mich mit Ana.
A2|beeilen|darse prisa||r
A2|aus·ruhen|descansar||r
A2|fühlen|sentirse||r
A2|entschuldigen|disculparse||r
A2|entscheiden|decidirse|= entschied entschieden|r
A2|interessieren|interesarse||r|Con «für».
A2|kümmern|ocuparse||r|Con «um»: ich kümmere mich um dich.
A2|vor·stellen|presentarse||r|Con «mir» es imaginarse algo.
A2|vor·stellen|imaginarse||d
A2|passieren|pasar||s|Suceder.|pasa,pasó,pasaba,pasado,pasará
A2|wachsen|crecer|wächst wuchs gewachsen|s
A2|fallen|caer|fällt fiel gefallen|s
A2|sterben|morir|stirbt starb gestorben|s
A2|ein·schlafen|dormirse|schläft schlief geschlafen|s
A2|auf·wachen|despertarse||s
A2|ein·steigen|subir|= stieg gestiegen|s|A un tren, bus o coche.
A2|aus·steigen|bajar|= stieg gestiegen|s|De un tren, bus o coche.
A2|um·steigen|hacer transbordo|= stieg gestiegen|s
A2|ab·fahren|salir|fährt fuhr gefahren|s|Trenes y autobuses.
A2|an·kommen|llegar|= kam gekommen|s
A2|zurück·kommen|volver|= kam gekommen|s
A2|weg·gehen|irse|= ging gegangen|s
A2|aus·sehen|parecer|sieht sah gesehen||De aspecto: du siehst müde aus.
A2|weh·tun|doler|= tat getan
A2|tun|hacer|tut tat getan||Poco usado; casi siempre «machen».
A2|ziehen|tirar|= zog gezogen||En una puerta: «ziehen». Lo contrario, «drücken».
A2|drücken|empujar|||También es «pulsar».
A2|tragen|llevar|trägt trug getragen||Ropa o peso.
A2|benutzen|usar
A2|reparieren|reparar
A2|funktionieren|funcionar||||funciona,funcionó,funcionaba,funcionado,funcionará
A2|studieren|estudiar|||Una carrera. Para un examen, «lernen».
A2|üben|practicar
A2|versuchen|intentar
A2|hoffen|esperar|||Tener esperanza. Aguardar es «warten».
A2|wünschen|desear
A2|lachen|reír
A2|weinen|llorar
A2|vermissen|echar de menos
A2|schneiden|cortar|= schnitt geschnitten
A2|probieren|probar
A2|auf·räumen|ordenar
B1|kündigen|rescindir|||Un contrato. Dejar el trabajo también es «kündigen».
B1|bewerben|presentarse|bewirbt bewarb beworben|r|A un puesto: sich um eine Stelle bewerben.
B1|beschweren|quejarse||r|Con «über» algo y «bei» alguien.
B1|streiten|discutir|= stritt gestritten|r
B1|verlieben|enamorarse||r|Con «in»: ich habe mich in dich verliebt.
B1|gewöhnen|acostumbrarse||r|Con «an».
B1|irren|equivocarse||r
B1|verspäten|retrasarse||r
B1|leisten|permitirse||d|Un gasto: ich kann mir das nicht leisten.
B1|merken|memorizar||d|Sin «sich» es darse cuenta.|~,memoricé
B1|verändern|cambiar||r|Uno mismo o la situación.
B1|ändern|cambiar|||Un detalle: den Termin ändern.
B1|wechseln|cambiar|||Sustituir: Geld, das Thema wechseln.
B1|vergleichen|comparar|= verglich verglichen
B1|empfehlen|recomendar|empfiehlt empfahl empfohlen
B1|vor·schlagen|proponer|schlägt schlug geschlagen
B1|ab·lehnen|rechazar
B1|an·nehmen|aceptar|nimmt nahm genommen||También es «suponer».
B1|erlauben|permitir
B1|verbieten|prohibir|= verbot verboten
B1|versprechen|prometer|verspricht versprach versprochen
B1|lügen|mentir|= log gelogen
B1|bitten|pedir|= bat gebeten||Con «um»: jemanden um Hilfe bitten.
B1|bieten|ofrecer|= bot geboten
B1|beweisen|demostrar|= bewies bewiesen
B1|bemerken|notar
B1|vermeiden|evitar|= vermied vermieden
B1|verhindern|impedir
B1|lösen|resolver
B1|erreichen|alcanzar|||También localizar a alguien por teléfono.
B1|schaffen|lograr|||Ich schaffe das: puedo con ello.
B1|gelingen|salir bien|= gelang gelungen|s|El sujeto es la cosa: es gelingt mir.|sale,salió,salía,salido,saldrá
B1|entwickeln|desarrollar
B1|unterstützen|apoyar
B1|teil·nehmen|participar|nimmt nahm genommen||Con «an».
B1|statt·finden|tener lugar|= fand gefunden||Un acto o evento.|tiene,tuvo,tenía,tenido,tendrá
B1|verlassen|abandonar|verlässt verließ verlassen||Con complemento: das Haus verlassen.
B1|lassen|dejar|lässt ließ gelassen||También «hacer que otro haga»: ich lasse das Auto reparieren.
B1|halten|sostener|hält hielt gehalten||«Halten für» es tomar por; «halten von», opinar de.
B1|behalten|conservar|behält behielt behalten
B1|enthalten|contener|enthält enthielt enthalten|||contiene,contuvo,contenía,contenido,contendrá
B1|bestehen|aprobar|= bestand bestanden||Un examen. Con «aus», consistir en.
B1|durch·fallen|suspender|fällt fiel gefallen|s|Un examen.
B1|steigen|subir|= stieg gestiegen|s
B1|sinken|bajar|= sank gesunken|s
B1|zu·nehmen|aumentar|nimmt nahm genommen
B1|ab·nehmen|disminuir|nimmt nahm genommen||También es adelgazar.
B1|brechen|romper|bricht brach gebrochen
B1|werfen|lanzar|wirft warf geworfen
B1|greifen|agarrar|= griff gegriffen
B1|stören|molestar
B1|ärgern|enfadarse||r|Con «über».
B1|sorgen|preocuparse||r|Con «um».
B1|betreffen|afectar|betrifft betraf betroffen|||afecta,afectó,afectaba,afectado,afectará
B1|gehören|pertenecer|||Con dativo: das gehört mir.
B1|klingen|sonar|= klang geklungen|||suena,sonó,sonaba,sonado,sonará
B1|riechen|oler|= roch gerochen||Con «nach»: es riecht nach Kaffee.
B1|beschreiben|describir|= beschrieb beschrieben
B1|übersetzen|traducir
B2|behaupten|afirmar|||Sin pruebas: «sostiene que…».
B2|zu·geben|admitir|gibt gab gegeben
B2|bestreiten|negar|= bestritt bestritten
B2|widersprechen|contradecir|widerspricht widersprach widersprochen||Con dativo.
B2|zu·stimmen|estar de acuerdo|||Con dativo: ich stimme dir zu.
B2|überzeugen|convencer
B2|überreden|persuadir
B2|berücksichtigen|tener en cuenta
B2|voraus·setzen|presuponer
B2|beeinflussen|influir
B2|verursachen|causar
B2|verbergen|ocultar|verbirgt verbarg verborgen
B2|verhandeln|negociar
B2|vereinbaren|acordar
B2|ein·halten|cumplir|hält hielt gehalten||Un plazo o una norma.
B2|durch·setzen|imponerse||r
B2|ein·setzen|comprometerse||r|Con «für»: defender una causa.
B2|auseinander·setzen|ocuparse||r|Con «mit»: analizar un tema a fondo.
B2|beziehen|referirse|= bezog bezogen|r|Con «auf».
B2|verlassen|confiar|verlässt verließ verlassen|r|Con «auf»: ich verlasse mich auf dich.
B2|weigern|negarse||r
B2|bemühen|esforzarse||r|Con «um».
B2|heraus·stellen|resultar||r|Es stellt sich heraus, dass…: resulta que…|resulta,resultó,resultaba,resultado,resultará
B2|aus·wirken|repercutir||r|Con «auf».|repercute,repercutió,repercutía,repercutido,repercutirá
B2|verzichten|renunciar|||Con «auf».
B2|scheitern|fracasar||s
B2|verschwinden|desaparecer|= verschwand verschwunden|s
B2|entstehen|surgir|= entstand entstanden|s
B2|betonen|subrayar
B2|erwähnen|mencionar
B2|begründen|justificar
B2|beurteilen|valorar
B2|schätzen|apreciar|||También es calcular a ojo.
B2|unterscheiden|distinguir|= unterschied unterschieden
B2|übertreiben|exagerar|= übertrieb übertrieben
B2|unterbrechen|interrumpir|unterbricht unterbrach unterbrochen
B2|nach·vollziehen|comprender|= vollzog vollzogen
B2|hervor·heben|destacar|= hob gehoben
B2|fördern|fomentar
B2|gewährleisten|garantizar
B2|genießen|disfrutar|= genoss genossen
B2|leiden|sufrir|= litt gelitten||Con «unter»; de una enfermedad, «an».
A0|danken|agradecer|||Con dativo: ich danke dir.
A0|buchstabieren|deletrear|||Muy útil para decir tu apellido.
A0|rennen|correr|= rannte gerannt|s
A0|küssen|besar
A0|springen|saltar|= sprang gesprungen|s
A0|hassen|odiar
A0|grüßen|saludar
A0|rufen|llamar|= rief gerufen||A voces. Por teléfono es «anrufen».
A0|malen|pintar|||Un cuadro. Una pared se «streicht».
A1|hin·setzen|sentarse||r
A1|ein·schalten|encender|||Aparatos y luces.
A1|aus·schalten|apagar
A1|wandern|hacer senderismo||s
A1|trainieren|entrenar
A1|frühstücken|desayunar
A1|schneien|nevar||i||nieva,nevó,nevaba,nevado,nevará
A1|rauchen|fumar
A1|fotografieren|fotografiar
A1|parken|aparcar
A1|dauern|durar|||También es «tardar».|dura,duró,duraba,durado,durará
A1|zeichnen|dibujar
A1|heiraten|casarse|||Sin «sich»: ich heirate.
A1|holen|traer|||Ir a buscar algo y volver.
A1|schicken|enviar
A1|unterrichten|dar clase|||Como profesor.
A1|wiegen|pesar|= wog gewogen
A1|frieren|pasar frío|= fror gefroren
A1|braten|freír|brät briet gebraten||También es asar.
A1|schälen|pelar
A1|mischen|mezclar
A1|rühren|remover
A1|decken|poner la mesa|||Con «den Tisch».
A1|trocknen|secar
A1|bügeln|planchar
A1|fegen|barrer
A1|auf·wärmen|calentar|||Comida ya hecha.
A1|mit·nehmen|llevarse|nimmt nahm genommen
A1|zurück·geben|devolver|gibt gab gegeben
A1|vor·bereiten|preparar
A1|ab·biegen|girar|= bog gebogen|s|En una calle.
A1|überqueren|cruzar
A1|folgen|seguir||s|Con dativo: folgen Sie mir.
A1|reservieren|reservar
A1|packen|hacer la maleta
A1|plaudern|charlar
A1|telefonieren|hablar por teléfono|||Con «mit».
A2|fehlen|faltar|||«Du fehlst mir» es «te echo de menos».|falta,faltó,faltaba,faltado,faltará
A2|mit·machen|participar
A2|auf·laden|cargar|lädt lud geladen||El móvil o una tarjeta.
A2|herunter·laden|descargar|lädt lud geladen
A2|löschen|borrar|||También es apagar un fuego.
A2|speichern|guardar|||Un archivo.
A2|drucken|imprimir
A2|klicken|hacer clic
A2|installieren|instalar
A2|ab·sagen|cancelar|||Una cita o un plan.
A2|verschieben|aplazar|= verschob verschoben
A2|verlängern|alargar|||También es renovar un contrato o un libro.|~,alargué
A2|verpassen|perder|||El tren o una ocasión.
A2|ab·geben|entregar|gibt gab gegeben
A2|zurück·rufen|devolver la llamada|= rief gerufen
A2|auf·passen|tener cuidado|||«Pass auf!»: ¡cuidado!
A2|nach·denken|reflexionar|= dachte gedacht||Con «über».
A2|kennen·lernen|conocer|||Por primera vez.
A2|gratulieren|felicitar|||Con dativo.
A2|feiern|celebrar
A2|klopfen|llamar a la puerta
A2|klingeln|llamar al timbre
A2|teilen|compartir
A2|tauschen|intercambiar
A2|bauen|construir
A2|bohren|taladrar
A2|streichen|pintar|= strich gestrichen||Paredes y puertas.
A2|pflanzen|plantar
A2|gießen|regar|= goss gegossen||También es verter.
A2|füttern|dar de comer|||A un animal o un bebé.
A2|bellen|ladrar||||ladra,ladró,ladraba,ladrado,ladrará
A2|beißen|morder|= biss gebissen
A2|stechen|picar|sticht stach gestochen
A2|husten|toser
A2|niesen|estornudar
A2|atmen|respirar
A2|schwitzen|sudar
A2|bluten|sangrar
A2|stolpern|tropezar||s
A2|verschlafen|quedarse dormido|verschläft verschlief verschlafen||No oír el despertador.
A2|überraschen|sorprender
A2|umarmen|abrazar
A2|übernachten|pasar la noche
A2|auf·hängen|colgar
A2|saugen|pasar la aspiradora
A2|spülen|fregar|||Los platos.
A2|sammeln|coleccionar|||También es recoger.
A2|klettern|escalar||s
A2|reiten|montar a caballo|= ritt geritten|s
A2|zelten|acampar
A2|grillen|hacer una barbacoa
A2|kontrollieren|controlar
A2|landen|aterrizar||s
A2|verreisen|salir de viaje||s
A2|trennen|separar|||La basura se «trennt».
A2|schreien|gritar|= schrie geschrien
A2|schlagen|golpear|schlägt schlug geschlagen
B1|wählen|elegir|||También es votar y marcar un número.
B1|warnen|advertir|||Con «vor»: de un peligro.
B1|raten|aconsejar|rät riet geraten||Con dativo. También es adivinar.
B1|bedrohen|amenazar
B1|schützen|proteger
B1|retten|salvar
B1|bestrafen|castigar
B1|belohnen|recompensar
B1|verletzen|herir
B1|trösten|consolar
B1|ermutigen|animar
B1|bewundern|admirar
B1|respektieren|respetar
B1|vertrauen|confiar|||Con dativo.
B1|zweifeln|dudar|||Con «an».
B1|langweilen|aburrirse||r
B1|auf·regen|alterarse||r|Con «über».
B1|beruhigen|calmarse||r
B1|konzentrieren|concentrarse||r|Con «auf».
B1|schämen|avergonzarse||r|Con «für».
B1|benehmen|comportarse|benimmt benahm benommen|r
B1|ein·mischen|entrometerse||r|Con «in».
B1|wundern|extrañarse||r|Con «über».
B1|entspannen|relajarse||r
B1|verabschieden|despedirse||r|Con «von».
B1|erholen|recuperarse||r|Con «von».
B1|versichern|asegurar
B1|vermieten|alquilar|||El dueño. El inquilino «mietet».
B1|erziehen|educar|= erzog erzogen
B1|entlassen|despedir|entlässt entließ entlassen||De un trabajo.
B1|ein·stellen|contratar|||También es ajustar un aparato.
B1|verschwenden|malgastar
B1|erkennen|reconocer|= erkannte erkannt
B1|verwechseln|confundir
B1|entdecken|descubrir
B1|erfinden|inventar|= erfand erfunden
B1|untersuchen|examinar
B1|behandeln|tratar
B1|impfen|vacunar
B1|operieren|operar
B1|beantragen|solicitar
B1|erledigen|resolver|||Gestiones y tareas.
B1|nach·schlagen|consultar|schlägt schlug geschlagen||En un diccionario.
B1|zu·hören|escuchar|||Con dativo: hör mir zu!
B1|auf·geben|abandonar|gibt gab gegeben||También es rendirse.
B1|ab·lenken|distraer
B1|nach·geben|ceder|gibt gab gegeben
B1|demonstrieren|manifestarse
B1|stehlen|robar|stiehlt stahl gestohlen
B1|fliehen|huir|= floh geflohen|s
B1|verfolgen|perseguir
B1|treten|pisar|tritt trat getreten||También es dar una patada.
B1|kleben|pegar|||Con pegamento.|~,pegué
B1|messen|medir|misst maß gemessen
B1|erfahren|enterarse|erfährt erfuhr erfahren||Sin «sich» y con «von».
B1|verraten|revelar|verrät verriet verraten||También es traicionar.
B1|ab·hängen|depender|= hing gehangen||Con «von».
B1|bedeuten|significar||||significa,significó,significaba,significado,significará
B1|dienen|servir
B2|ab·wägen|sopesar|= wog gewogen
B2|erwägen|considerar|= erwog erwogen
B2|ein·sehen|admitir|sieht sah gesehen||Darse cuenta de que otro tenía razón.
B2|bestätigen|confirmar
B2|leugnen|negar
B2|belegen|demostrar|||Con datos.
B2|widerlegen|refutar
B2|hinterfragen|cuestionar
B2|bezweifeln|poner en duda
B2|verteidigen|defender
B2|beschuldigen|acusar
B2|verurteilen|condenar
B2|ernennen|nombrar|= ernannte ernannt||Con «zu».
B2|ersetzen|sustituir
B2|erwerben|adquirir|erwirbt erwarb erworben
B2|aus·weichen|esquivar|= wich gewichen|s|Con dativo.
B2|aus·schließen|excluir|= schloss geschlossen
B2|ein·beziehen|incluir|= bezog bezogen
B2|integrieren|integrarse||r
B2|investieren|invertir
B2|analysieren|analizar
B2|um·setzen|llevar a la práctica
B2|aus·führen|ejecutar
B2|fest·stellen|constatar
B2|bei·tragen|contribuir|trägt trug getragen||Con «zu».
B2|erfüllen|cumplir
B2|leiten|dirigir
B2|begleiten|acompañar
B2|folgern|deducir
B2|streben|aspirar|||Con «nach».
B2|kürzen|recortar
B2|vergrößern|ampliar
B2|verringern|reducir
B2|ein·schränken|limitar
B2|verbinden|unir|= verband verbunden
B2|zwingen|obligar|= zwang gezwungen
B2|vernachlässigen|descuidar
B2|vermitteln|mediar|||También es transmitir conocimientos.
B2|an·sprechen|abordar|spricht sprach gesprochen||Un tema o a una persona.
B2|zurück·führen|atribuir|||Con «auf».
B2|kritisieren|criticar
B2|entmutigen|desanimar
B2|an·schließen|sumarse|= schloss geschlossen|r|Con dativo.
B2|beheben|solucionar|= behob behoben
B2|behindern|obstaculizar
B2|an·regen|estimular
B2|zögern|vacilar
B2|schwächen|debilitar
B2|stärken|reforzar
B2|aus·nutzen|aprovechar|||También es aprovecharse de alguien.
B2|fort·setzen|continuar
B2|untergraben|socavar|untergräbt untergrub untergraben
B2|schweigen|callarse|= schwieg geschwiegen
B2|loben|elogiar
B2|spenden|donar
B2|täuschen|engañar
B2|veröffentlichen|publicar
B2|verfassen|redactar
B2|ein·leiten|iniciar
B2|ab·schaffen|suprimir
B2|bewältigen|superar
B2|verfügen|disponer|||Con «über».
`.trim().split('\n').map(parseVerb);
