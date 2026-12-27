export const LEVELS = ['A0', 'A1', 'A2', 'B1'] as const;
export type Level = (typeof LEVELS)[number];
/** Los verbos llegan hasta B2; las lecciones, hasta B1. */
export const VERB_LEVELS = [...LEVELS, 'B2'] as const;
export type VerbLevel = (typeof VERB_LEVELS)[number];

export const LEVEL_INFO: Record<Level, { name: string; can: string[] }> = {
  A0: { name: 'Desde cero', can: ['Saludar, despedirte y presentarte', 'Decir números, días y tu edad', 'Pedir que te repitan algo'] },
  A1: { name: 'Lo básico', can: ['Pedir, comprar y preguntar el camino', 'Quedar con gente y decir la hora', 'Hablar en presente de trabajo y casa'] },
  A2: { name: 'El día a día', can: ['Resolver gestiones, médico y llamadas', 'Contar lo que hiciste y cómo era algo', 'Hablar de tus planes'] },
  B1: { name: 'Con autonomía', can: ['Dar tu opinión y justificarla', 'Hablar de hipótesis y dar consejos', 'Defenderte en el trabajo y reclamar'] },
};

export const upTo = (level: VerbLevel): VerbLevel[] => VERB_LEVELS.slice(0, VERB_LEVELS.indexOf(level) + 1);
