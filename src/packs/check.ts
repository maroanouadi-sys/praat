// Solo tipos: comprueba que cada paquete exporta lo mismo que el neerlandés. No se incluye en la app.
import type * as deC from './de/course.ts'; import type * as ptC from './pt/course.ts'; import type * as nlC from './nl/course.ts';
import type * as deX from './de/exams.ts'; import type * as ptX from './pt/exams.ts'; import type * as nlX from './nl/exams.ts';
import type * as deG from './de/grammar.ts'; import type * as ptG from './pt/grammar.ts'; import type * as nlG from './nl/grammar.ts';
import type * as deW from './de/classes.ts'; import type * as ptW from './pt/classes.ts'; import type * as nlW from './nl/classes.ts';
import type * as deI from './de/idioms.ts'; import type * as ptI from './pt/idioms.ts'; import type * as nlI from './nl/idioms.ts';
import type * as deE from './de/engine.ts'; import type * as ptE from './pt/engine.ts'; import type * as nlE from './nl/engine.ts';

/** Reglas que solo existen en neerlandés y que ninguna pantalla usa. */
type Shared = Omit<typeof nlE, 'weak' | 'isKofschip' | 'withT'>;
type Same<Base, Pack extends Record<keyof Base, unknown>> = Pack;
export type Checked = [
  Same<typeof nlC, typeof deC>, Same<typeof nlC, typeof ptC>, Same<typeof nlX, typeof deX>, Same<typeof nlX, typeof ptX>,
  Same<typeof nlG, typeof deG>, Same<typeof nlG, typeof ptG>, Same<typeof nlW, typeof deW>, Same<typeof nlW, typeof ptW>,
  Same<typeof nlI, typeof deI>, Same<typeof nlI, typeof ptI>,
  Same<Shared, typeof deE>, Same<Shared, typeof ptE>,
];
