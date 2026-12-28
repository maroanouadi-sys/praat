export const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2'] as const;
export type Level = (typeof LEVELS)[number];

export const upTo = (level: Level): Level[] => LEVELS.slice(0, LEVELS.indexOf(level) + 1);
