import type { LevelQuestion } from '../../data/types.ts';
import { placement as q } from '../../data/topic.ts';

export const PLACEMENT: LevelQuestion[] = [
  q('A0', '¿Qué significa «See you later»?', 'Hasta luego', ['De nada', 'Mira esto'], 'Es una despedida habitual.'),
  q('A0', '«Tengo treinta años»', "I'm thirty", ['I have thirty years', 'I have thirty'], 'La edad se dice con «be».'),
  q('A0', '«No entiendo»', "I don't understand", ['I not understand', 'No understand'], 'Para negar hace falta «don’t».'),
  q('A0', '«Un coche rojo»', 'a red car', ['a car red', 'a reds car'], 'El adjetivo va delante y no cambia.'),
  q('A1', '«Ella trabaja en Londres»', 'She works in London', ['She work in London', 'She is work in London'], 'Con she, el verbo lleva -s.'),
  q('A1', '«Soy profesor»', "I'm a teacher", ["I'm teacher", 'I am the teacher'], 'Las profesiones llevan «a».'),
  q('A1', '«¿Hablas inglés?»', 'Do you speak English?', ['Speak you English?', 'Are you speak English?'], 'Las preguntas en presente llevan «do».'),
  q('A1', '«Me gusta el café»', 'I like coffee', ['Me like the coffee', 'It likes me coffee'], 'El sujeto eres tú, y en general no hay artículo.'),
  q('A2', '«¿Fuiste a la fiesta?»', 'Did you go to the party?', ['Did you went to the party?', 'Went you to the party?'], '«Did» ya marca el pasado.'),
  q('A2', '«Llevo dos años aquí»', "I've been here for two years", ["I'm here since two years", 'I am here for two years ago'], 'Present perfect con «for» y la duración.'),
  q('A2', '«Es más barato»', "It's cheaper", ["It's more cheap", "It's more cheaper"], 'Los adjetivos cortos hacen el comparativo en -er.'),
  q('A2', '«Hay mucha gente»', 'There are a lot of people', ['There is a lot of people', 'Have a lot of people'], '«People» es plural.'),
  q('B1', '«Si tuviera tiempo, iría»', "If I had time, I'd go", ["If I would have time, I'd go", "If I have time, I'd go"], 'Tras «if», pasado simple; «would» va en la otra parte.'),
  q('B1', '«Quiero que vengas»', 'I want you to come', ['I want that you come', 'I want you come'], 'Want + persona + to.'),
  q('B1', '«Me preguntó dónde vivía»', 'She asked me where I lived', ['She asked me where did I live', 'She asked to me where I lived'], 'En las preguntas indirectas no hay inversión.'),
  q('B1', '«Estoy acostumbrado a madrugar»', "I'm used to getting up early", ['I used to get up early', "I'm used to get up early"], 'Be used to + -ing.'),
  q('B2', '«Ojalá lo hubiera sabido»', 'I wish I had known', ['I wish I knew', 'I wish I would know'], 'Wish + past perfect, para el pasado.'),
  q('B2', '«Me cortaron el pelo ayer»', 'I had my hair cut yesterday', ['I cut my hair yesterday', 'I had cut my hair yesterday'], 'Have + cosa + participio: te lo hace otra persona.'),
  q('B2', '«Debería habértelo dicho»', 'I should have told you', ['I should told you', 'I must have told you'], 'Should have + participio.'),
  q('B2', '«Nunca había visto algo así» (énfasis)', 'Never had I seen such a thing', ['Never I had seen such a thing', 'Never I saw such a thing'], 'Con «never» delante, se invierte el orden.'),
];
