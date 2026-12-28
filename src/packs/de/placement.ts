import type { LevelQuestion } from '../../data/types.ts';
import { placement as q } from '../../data/topic.ts';

export const PLACEMENT: LevelQuestion[] = [
  q('A0', '¿Qué significa «Tschüss»?', 'Adiós', ['Gracias', 'Buenos días'], 'Es la despedida habitual.'),
  q('A0', '«Me llamo Ana»', 'Ich heiße Ana', ['Ich habe Ana', 'Mich heißt Ana'], 'Heißen no es reflexivo.'),
  q('A0', '«¿Dónde vives?»', 'Wo wohnst du?', ['Wo du wohnst?', 'Wie wohnst du?'], 'En las preguntas el verbo va antes del sujeto.'),
  q('A0', '«Tengo treinta años»', 'Ich bin dreißig Jahre alt', ['Ich habe dreißig Jahre', 'Ich bin drei Jahre alt'], 'La edad va con sein.'),
  q('A1', '«Mañana trabajo»', 'Morgen arbeite ich', ['Morgen ich arbeite', 'Morgen arbeiten ich'], 'El verbo ocupa el segundo lugar.'),
  q('A1', '«No tengo tiempo»', 'Ich habe keine Zeit', ['Ich habe nicht Zeit', 'Ich nicht habe Zeit'], 'Kein niega nombres sin artículo.'),
  q('A1', '«Es ist halb acht». ¿Qué hora es?', '7:30', ['8:30', '8:00'], 'Media hora antes de las ocho.'),
  q('A1', '«Tengo un perro»', 'Ich habe einen Hund', ['Ich habe ein Hund', 'Ich habe einem Hund'], 'El masculino cambia en acusativo: ein → einen.'),
  q('A2', '«Fui a Berlín»', 'Ich bin nach Berlin gefahren', ['Ich habe nach Berlin gefahren', 'Ich bin gefahren nach Berlin'], 'Movimiento con sein, y el participio al final.'),
  q('A2', '«Llevo dos años viviendo aquí»', 'Ich wohne seit zwei Jahren hier', ['Ich habe seit zwei Jahren hier gewohnt', 'Ich wohne für zwei Jahre hier'], 'Lo que sigue pasando va en presente con seit.'),
  q('A2', '«…porque estoy enfermo»', '…weil ich krank bin', ['…weil ich bin krank', '…weil bin ich krank'], 'Weil manda el verbo al final.'),
  q('A2', '«Voy al cine»', 'Ich gehe ins Kino', ['Ich gehe im Kino', 'Ich gehe nach Kino'], 'Con dirección, in lleva acusativo: ins.'),
  q('B1', '«Si tuviera tiempo, viajaría»', 'Wenn ich Zeit hätte, würde ich reisen', ['Wenn ich Zeit habe, werde ich reisen', 'Wenn ich hätte Zeit, ich würde reisen'], 'Konjunktiv II en las dos partes.'),
  q('B1', '«Te espero»', 'Ich warte auf dich', ['Ich warte dich', 'Ich warte für dich'], 'Warten lleva auf.'),
  q('B1', '«Cuando era pequeño…»', 'Als ich klein war …', ['Wenn ich klein war …', 'Wann ich klein war …'], 'Als se usa para una época pasada.'),
  q('B1', '«El hombre que vive aquí»', 'Der Mann, der hier wohnt', ['Der Mann, dass hier wohnt', 'Der Mann, der wohnt hier'], 'Relativo der y verbo al final.'),
  q('B2', '«Aquí se habla alemán»', 'Hier wird Deutsch gesprochen', ['Hier spricht sich Deutsch', 'Hier ist Deutsch sprechen'], 'El «se» impersonal suele ser una pasiva con werden.'),
  q('B2', '«Debería haberte llamado»', 'Ich hätte dich anrufen sollen', ['Ich hätte dich angerufen gesollt', 'Ich würde dich anrufen sollen'], 'Hätte + dos infinitivos al final.'),
  q('B2', '—Kommst du nicht? —«Sí, voy»', 'Doch, ich komme', ['Ja, ich komme nicht', 'Schon, ich komme nicht'], 'Doch contradice una negación.'),
  q('B2', '«Cuanto antes, mejor»', 'Je früher, desto besser', ['Mehr früh, mehr besser', 'Als früher, dann besser'], 'La pareja es je… desto…'),
];
