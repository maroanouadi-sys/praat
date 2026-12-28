import type { Info } from '../../data/types.ts';

export const info: Info = {
  app: 'Praat', name: 'neerlandés', Name: 'Neerlandés', lang: 'nl-NL', base: 'nl', voice: 'voz neerlandesa', hello: 'Hoe gaat het?',
  key: 'praat.progreso.v1', mark: 'PRAAT1:',
  hints: { verb: 'ir, gaan, ging…', word: 'manzana, appel…', idiom: 'gato, kat…' },
  things: ['kosten', 'smaken'],
  numbers: {
  '1': 'een', '2': 'twee', '3': 'drie', '4': 'vier', '5': 'vijf', '6': 'zes', '7': 'zeven',
  '8': 'acht', '9': 'negen', '10': 'tien', '11': 'elf', '12': 'twaalf', '30': 'dertig', '0': 'nul', '06': 'nul zes', '€5': 'vijf euro',
  '7:30': 'half acht', '07:30': 'half acht', '9:00': 'negen uur', '09:00': 'negen uur', '10:00': 'tien uur',
},
  // «negen uur uur»: la hora en cifras ya incluye «uur».
  tidy: (t) => t.replace(/\buur uur\b/g, 'uur'),
  can: {
    A0: ['Saludar, despedirte y presentarte', 'Decir números, días y tu edad', 'Nombrar frutas, verduras y las cosas de casa', 'Pedir que te repitan algo'],
    A1: ['Pedir, comprar y preguntar el camino', 'Quedar con gente y decir la hora', 'Hablar en presente de trabajo y casa', 'Hacer la compra y describir tu barrio'],
    A2: ['Resolver gestiones, médico y llamadas', 'Contar lo que hiciste y cómo era algo', 'Hablar de tus planes', 'Cocinar, limpiar y decir qué te duele'],
    B1: ['Dar tu opinión y justificarla', 'Hablar de hipótesis y dar consejos', 'Defenderte en el trabajo y reclamar', 'Alquilar un piso y arreglar cosas en casa'],
    B2: ['Debatir, conceder y rebatir con matices', 'Entender y usar toch, wel, hoor o eigenlijk', 'Negociar, presentar y resolver conflictos', 'Hablar de impuestos, política y matices de sabor'],
  },
  tutor: { variety: 'neerlandés estándar de Países Bajos', city: 'Utrecht', a2: 'perfectum, imperfectum', b2: 'toch, wel, hoor, eigenlijk' },
  exam: 'En el móvil, ponlo en horizontal.',
};
