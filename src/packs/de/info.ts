import type { Info } from '../../data/types.ts';

export const info: Info = {
  app: 'Sprich', name: 'alemán', Name: 'Alemán', lang: 'de-DE', base: 'de', voice: 'voz alemana', hello: 'Wie geht’s?',
  key: 'sprich.progreso.v1', mark: 'SPRICH1:',
  hints: { verb: 'ir, gehen, ging…', word: 'manzana, Apfel…', idiom: 'gato, Katze…' },
  things: ['kosten', 'schmecken', 'gefallen', 'passieren', 'gelingen', 'klingen', 'funktionieren', 'wehtun', 'stattfinden', 'betreffen', 'enthalten', 'herausstellen', 'auswirken', 'regnen', 'schneien', 'dauern', 'fehlen', 'bellen', 'bedeuten'],
  numbers: {
    '0': 'null', '1': 'eins', '2': 'zwei', '3': 'drei', '4': 'vier', '5': 'fünf', '6': 'sechs', '7': 'sieben', '8': 'acht', '9': 'neun', '10': 'zehn', '11': 'elf', '12': 'zwölf', '20': 'zwanzig', '22': 'zweiundzwanzig', '30': 'dreißig',
    '7:30': 'halb acht', '07:30': 'halb acht', '19:30': 'halb acht', '7:00': 'sieben uhr', '8:00': 'acht uhr', '10:00': 'zehn uhr',
  },
  tidy: (t) => t.replace(/\buhr uhr\b/g, 'uhr'),
  can: {
    A0: ['Saludar, despedirte y presentarte', 'Decir números, días y tu edad', 'Hablar de tu familia, el tiempo y cómo te sientes', 'Pedir que te repitan algo'],
    A1: ['Comprar y preguntar el camino', 'Quedar con gente y decir la hora', 'Hablar de tu trabajo, tu familia y tu rutina', 'Comer fuera, alojarte y moverte en transporte'],
    A2: ['Resolver médico, papeleo y llamadas', 'Contar lo que hiciste y cómo era algo', 'Hablar de tus planes', 'Resolver averías, farmacia, banco y vecinos'],
    B1: ['Dar tu opinión y justificarla', 'Hablar de hipótesis y dar consejos', 'Buscar piso, hacer una entrevista y reclamar', 'Expresar emociones y transmitir lo que dicen otros'],
    B2: ['Debatir, conceder y rebatir con matices', 'Entender y usar doch, mal, ja o halt', 'Negociar, presentar y resolver conflictos', 'Escribir formal y hablar de temas de fondo'],
  },
  tutor: { variety: 'alemán estándar de Alemania', city: 'Berlín', a2: 'Perfekt, war, hatte', b2: 'doch, mal, ja, halt, eigentlich' },
  exam: 'Son archivos PDF para imprimir o ver en pantalla grande.',
};
