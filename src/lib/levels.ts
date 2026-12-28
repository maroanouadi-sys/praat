export const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2'] as const;
export type Level = (typeof LEVELS)[number];

export const LEVEL_INFO: Record<Level, { name: string; can: string[] }> = {
  A0: { name: 'Desde cero', can: ['Saludar, despedirte y presentarte', 'Decir números, días y tu edad', 'Nombrar frutas, verduras y las cosas de casa', 'Pedir que te repitan algo'] },
  A1: { name: 'Lo básico', can: ['Pedir, comprar y preguntar el camino', 'Quedar con gente y decir la hora', 'Hablar en presente de trabajo y casa', 'Hacer la compra y describir tu barrio'] },
  A2: { name: 'El día a día', can: ['Resolver gestiones, médico y llamadas', 'Contar lo que hiciste y cómo era algo', 'Hablar de tus planes', 'Cocinar, limpiar y decir qué te duele'] },
  B1: { name: 'Con autonomía', can: ['Dar tu opinión y justificarla', 'Hablar de hipótesis y dar consejos', 'Defenderte en el trabajo y reclamar', 'Alquilar un piso y arreglar cosas en casa'] },
  B2: { name: 'Con soltura', can: ['Debatir, conceder y rebatir con matices', 'Entender y usar toch, wel, hoor o eigenlijk', 'Negociar, presentar y resolver conflictos', 'Hablar de impuestos, política y matices de sabor'] },
};

export const upTo = (level: Level): Level[] => LEVELS.slice(0, LEVELS.indexOf(level) + 1);
