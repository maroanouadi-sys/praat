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
B1|merken|memorizar||d|Sin «sich» es darse cuenta.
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
`.trim().split('\n').map(parseVerb);
