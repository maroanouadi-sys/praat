import type { LevelQuestion } from '../../data/types.ts';
import { placement as q } from '../../data/topic.ts';

export const PLACEMENT: LevelQuestion[] = [
  q('A0', '¿Qué significa «Até logo»?', 'Hasta luego', ['Gracias', 'Buenos días'], 'Es una despedida habitual.'),
  q('A0', '«Me llamo Ana»', 'Chamo-me Ana', ['Me chamo Ana', 'Chama-me Ana'], 'En Portugal, el pronombre va detrás.'),
  q('A0', '«No entiendo»', 'Não percebo', ['Não aprendo', 'No entendo'], 'Perceber es entender.'),
  q('A0', '«En la calle»', 'na rua', ['em a rua', 'no rua'], 'Em + a = na.'),
  q('A1', '«Me gusta el café»', 'Gosto de café', ['Me gosta o café', 'Gosto café'], 'El sujeto eres tú y lleva «de».'),
  q('A1', '«Estoy comiendo»', 'Estou a comer', ['Estou a comendo', 'Sou a comer'], 'Estar a + infinitivo.'),
  q('A1', '«El lunes»', 'na segunda-feira', ['na primeira-feira', 'na lua-feira'], 'La semana se cuenta desde el segundo día.'),
  q('A1', '«Necesito ayuda»', 'Preciso de ajuda', ['Preciso ajuda', 'Preciso a ajuda'], 'Precisar lleva «de».'),
  q('A2', '«Hoy he trabajado mucho»', 'Hoje trabalhei muito', ['Hoje tenho trabalhado muito', 'Hoje hei trabalhado muito'], 'Un solo pasado para «trabajé» y «he trabajado».'),
  q('A2', '«No me acuerdo»', 'Não me lembro', ['Não lembro-me', 'Não lembro a mim'], 'Con «não», el pronombre pasa delante.'),
  q('A2', '«Llevo dos años aquí»', 'Estou aqui há dois anos', ['Levo dois anos aqui', 'Estou aqui faz dois anos atrás'], '«Há» + tiempo.'),
  q('A2', '«Lisboa es más grande»', 'Lisboa é maior', ['Lisboa é mais grande', 'Lisboa é mais maior'], 'El comparativo de grande es maior.'),
  q('B1', '«Cuando llegues, llámame»', 'Quando chegares, liga-me', ['Quando chegues, liga-me', 'Quando chegas, liga-me'], 'Futuro de conjuntivo.'),
  q('B1', '«Si tuviera dinero…»', 'Se tivesse dinheiro…', ['Se teria dinheiro…', 'Se tinha dinheiro…'], 'Conjuntivo imperfeito.'),
  q('B1', '«Quiero verla»', 'Quero vê-la', ['Quero ver-la', 'Quero a ver'], 'La -r cae y el pronombre se vuelve «la».'),
  q('B1', '«Todo está bien»', 'Está tudo bem', ['Está todo bem', 'Todo é bem'], '«Tudo» es «todas las cosas».'),
  q('B2', '«Es mejor que esperemos»', 'É melhor esperarmos', ['É melhor esperemos', 'É melhor nós esperar'], 'Infinitivo pessoal.'),
  q('B2', '«Aunque es caro…»', 'Embora seja caro…', ['Embora é caro…', 'Embora será caro…'], 'Embora pide conjuntivo.'),
  q('B2', '«Lo haré» (formal)', 'Fá-lo-ei', ['Farei-o', 'O farei'], 'El pronombre va dentro del futuro.'),
  q('B2', '«Todavía no ha llegado»', 'Ainda não chegou', ['Todavia não chegou', 'Já não chegou'], '«Todavia» significa «sin embargo».'),
];
