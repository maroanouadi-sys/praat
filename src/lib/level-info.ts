import { info } from '../data/info.ts';
import type { Level } from './levels.ts';

const NAMES: Record<Level, string> = { A0: 'Desde cero', A1: 'Lo básico', A2: 'El día a día', B1: 'Con autonomía', B2: 'Con soltura' };
export const LEVEL_INFO = Object.fromEntries(Object.entries(NAMES).map(([l, name]) => [l, { name, can: info.can[l as Level] }])) as Record<Level, { name: string; can: string[] }>;
