import type { Info } from '../../data/types.ts';

export const info: Info = {
  app: 'Fala', name: 'portugués', Name: 'Portugués', lang: 'pt-PT', base: 'pt', voice: 'voz portuguesa', hello: 'Tudo bem?',
  key: 'fala.progreso.v1', mark: 'FALA1:',
  hints: { verb: 'ir, foi, vou…', word: 'manzana, maçã…', idiom: 'gato, bacalhau…' },
  things: ['custar', 'doer', 'acontecer', 'funcionar', 'realizar', 'conter', 'soar', 'chover', 'haver', 'convir', 'nevar', 'durar', 'faltar', 'ladrar', 'significar'],
  numbers: {
    '0': 'zero', '1': 'um', '2': 'dois', '3': 'três', '4': 'quatro', '5': 'cinco', '6': 'seis', '7': 'sete', '8': 'oito', '9': 'nove', '10': 'dez', '11': 'onze', '12': 'doze', '20': 'vinte', '30': 'trinta', '90': 'noventa',
    '7:30': 'sete e meia', '07:30': 'sete e meia', '7h30': 'sete e meia', '19:30': 'sete e meia', '8h': 'oito', '7h': 'sete', '10h': 'dez', '8:00': 'oito', '7:00': 'sete', '10:00': 'dez',
  },
  tidy: (t) => t,
  can: {
    A0: ['Saludar, despedirte y presentarte', 'Decir números, días y tu edad', 'Hablar de tu familia, el tiempo y cómo te sientes', 'Pedir que te repitan algo'],
    A1: ['Comprar y preguntar el camino', 'Quedar con gente y decir la hora', 'Hablar de tu trabajo, tu familia y tu rutina', 'Comer fuera, alojarte y moverte en transporte'],
    A2: ['Resolver médico, papeleo y llamadas', 'Contar lo que hiciste y cómo era algo', 'Hablar de tus planes', 'Resolver averías, farmacia, banco y vecinos'],
    B1: ['Dar tu opinión y justificarla', 'Hablar de hipótesis y dar consejos', 'Buscar piso, hacer una entrevista y reclamar', 'Expresar emociones y transmitir lo que dicen otros'],
    B2: ['Debatir, conceder y rebatir con matices', 'Entender y usar pois, lá, então o é que', 'Negociar, presentar y resolver conflictos', 'Escribir formal y hablar de temas de fondo'],
  },
  tutor: { variety: 'portugués europeo, de Portugal (nunca de Brasil)', city: 'Lisboa', a2: 'pretérito perfeito, imperfeito', b2: 'pois, lá, então, é que, se calhar' },
  exam: 'Son archivos PDF y audios: se ven mejor en pantalla grande.',
};
