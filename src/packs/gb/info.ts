import type { Info } from '../../data/types.ts';

/** Formas largas que el reconocedor devuelve aunque se diga la corta. */
const SHORT: [RegExp, string][] = [
  [/\bi am\b/g, "i'm"], [/\b(you|we|they) are\b/g, "$1're"], [/\b(he|she|it|that|there|what|where|who|name|how) is\b/g, "$1's"], [/\b(he|she|it) has (?=got|been)/g, "$1's "],
  [/\b(i|you|we|they) have\b/g, "$1've"], [/\b(i|you|he|she|it|we|they) will\b/g, "$1'll"], [/\b(i|you|he|she|we|they) would\b/g, "$1'd"], [/\blet us\b/g, "let's"],
  [/\b(do|does|did|is|are|was|were|have|has|had|would|should|could|must) not\b/g, "$1n't"], [/\b(can not|cannot)\b/g, "can't"], [/\bwill not\b/g, "won't"],
];

export const info: Info = {
  app: 'Talk', name: 'inglés', Name: 'Inglés', lang: 'en-GB', base: 'en', voice: 'voz inglesa', hello: 'How are you?',
  key: 'talk.progreso.v1', mark: 'TALK1:',
  hints: { verb: 'ir, went, bought…', word: 'manzana, apple…', idiom: 'lluvia, cake…' },
  things: ['cost', 'happen', 'matter', 'last', 'hurt', 'rain', 'snow', 'consist of', 'arise', 'fade', 'ring', 'break down', 'fit', 'suit', 'turn out', 'stand for', 'involve', 'require', 'account for', 'belong to', 'burst', 'shine', 'boil'],
  numbers: {
    '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten', '11': 'eleven', '12': 'twelve', '20': 'twenty', '30': 'thirty', '40': 'forty',
    '7:30': 'half past seven', '07:30': 'half past seven', '19:30': 'half past seven', '2nd': 'second', '1st': 'first', ok: 'okay',
  },
  tidy: (t) => t,
  alt: (t) => SHORT.reduce((s, [from, to]) => s.replace(from, to), t.toLowerCase()),
  can: {
    A0: ['Saludar, despedirte y presentarte', 'Decir números, la hora y tu edad', 'Hablar de tu familia, el tiempo y cómo te sientes', 'Pedir que te repitan algo'],
    A1: ['Comprar y preguntar el camino', 'Quedar con gente y decir la hora', 'Hablar de tu trabajo, tu familia y tu rutina', 'Comer fuera, alojarte y moverte en transporte'],
    A2: ['Resolver médico, papeleo y llamadas', 'Contar lo que hiciste y cómo era algo', 'Hablar de tus planes', 'Resolver averías, farmacia, banco y vecinos'],
    B1: ['Dar tu opinión y justificarla', 'Hablar de hipótesis y dar consejos', 'Buscar piso, hacer una entrevista y reclamar', 'Expresar emociones y transmitir lo que dicen otros'],
    B2: ['Debatir, conceder y rebatir con matices', 'Usar coletillas, énfasis y respuestas cortas', 'Negociar, presentar y resolver conflictos', 'Escribir formal y hablar de temas de fondo'],
  },
  tutor: { variety: 'inglés británico', city: 'Londres', a2: 'past simple, present perfect', b2: 'phrasal verbs, question tags, condicionales mixtos' },
  exam: 'Hay pruebas en pantalla, archivos PDF y audios: se ven mejor en pantalla grande.',
};
