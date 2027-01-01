/**
 * Caja fuerte del progreso. Guarda dos copias con una huella y, al abrir, usa la que esté sana y arregla la otra.
 * La huella detecta daños, no engaños: quien pueda escribir en el móvil también puede recalcularla.
 */
export type Store = { getItem: (key: string) => Promise<string | null>; setItem: (key: string, text: string) => Promise<unknown> };
export type Health = 'bien' | 'reparado' | 'parcial' | 'perdido' | 'ilegible' | 'sin-guardar';

export const HEALTH_TEXT: Record<Health, string> = {
  bien: 'Tu progreso está bien guardado, con una segunda copia en este dispositivo.',
  reparado: 'Tu progreso estaba dañado y se ha recuperado solo con la segunda copia.',
  parcial: 'Parte de tu progreso estaba dañada. Se ha conservado todo lo que se podía leer.',
  perdido: 'Tu progreso estaba dañado y no se ha podido leer.',
  ilegible: 'Ahora mismo no se puede leer ni guardar tu progreso. Cierra la app y vuelve a abrirla.',
  'sin-guardar': 'No se ha podido guardar tu progreso. Comprueba que queda espacio libre en el dispositivo.',
};

/** FNV-1a de 32 bits. */
function hash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, '0');
}

/** Añade la huella dentro del propio objeto: una versión anterior de la app lo sigue entendiendo. */
export const seal = (data: object) => {
  const json = JSON.stringify(data);
  return `${json.slice(0, -1)},"suma":"${hash(json)}"}`;
};

/** sano: la huella coincide. antiguo: se entiende, pero es anterior a las huellas. */
export function inspect(raw: string | null): 'vacio' | 'sano' | 'antiguo' | 'alterado' | 'roto' {
  if (raw === null) return 'vacio';
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return 'roto';
    if (!('suma' in data)) return 'antiguo';
  } catch {
    return 'roto';
  }
  const mark = raw.match(/,"suma":"([0-9a-f]{8})"}$/);
  return mark && hash(`${raw.slice(0, mark.index)}}`) === mark[1] ? 'sano' : 'alterado';
}

const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** Un fallo pasajero del almacenamiento no debe costar nada: se intenta tres veces. */
async function insist<R>(job: () => Promise<R>, ms: number): Promise<R> {
  for (let n = 1; ; n++) {
    try {
      return await job();
    } catch (e) {
      if (n === 3) throw e;
      await pause(ms * n);
    }
  }
}

export function openVault<T extends object>(store: Store, key: string, restore: (raw: string | null) => T, ms = 150) {
  const spare = `${key}.copia`;
  let locked = false;
  let waiting: string | null = null;
  let writing = false;
  let tell: (h: Health) => void = () => {};
  let failing = false;

  /** Las escrituras van en fila y nunca a la vez: si se cortan a medias, la otra copia queda entera. */
  async function write() {
    writing = true;
    while (waiting !== null) {
      const text = waiting;
      waiting = null;
      try {
        await insist(() => store.setItem(key, text), ms);
        await insist(() => store.setItem(spare, text), ms);
        if (failing) tell('bien');
        failing = false;
      } catch {
        failing = true;
        tell('sin-guardar');
      }
    }
    writing = false;
  }

  const save = (data: T) => {
    // Sin haber podido leer lo que había, escribir encima lo borraría.
    if (locked) return;
    waiting = seal(data);
    if (!writing) void write();
  };

  const load = async (): Promise<{ data: T; health: Health }> => {
    const [main, copy] = await Promise.all([key, spare].map((k) => insist(() => store.getItem(k), ms).then((raw) => ({ raw, state: inspect(raw) }), () => null)));
    const use = (x: typeof main, health: Health) => {
      const data = restore(x!.raw);
      if (health !== 'bien' || main?.state !== 'sano' || main.raw !== copy?.raw) save(data);
      return { data, health };
    };
    if (main?.state === 'sano') return use(main, 'bien');
    // Un original sin huella solo es normal si tampoco hay copia; si la hay y está sana, es que se ha dañado.
    if (copy?.state === 'sano') return use(copy, 'reparado');
    if (main?.state === 'antiguo') return use(main, 'bien');
    if (copy?.state === 'antiguo') return use(copy, 'reparado');
    if (!main || !copy) {
      locked = true;
      return { data: restore(null), health: 'ilegible' };
    }
    if (main.state === 'alterado') return use(main, 'parcial');
    if (copy.state === 'alterado') return use(copy, 'parcial');
    return { data: restore(null), health: main.state === 'roto' || copy.state === 'roto' ? 'perdido' : 'bien' };
  };

  /** En la web puede haber dos pestañas abiertas: lo que guarda la otra se recoge aquí, o el próximo guardado lo borraría. */
  const onOther = (f: (data: T) => void) => {
    const hear = (e: { key: string | null; newValue: string | null }) => {
      if (e.key === key && inspect(e.newValue) === 'sano') f(restore(e.newValue));
    };
    globalThis.addEventListener?.('storage', hear);
    return () => globalThis.removeEventListener?.('storage', hear);
  };

  return { load, save, onOther, onHealth: (f: (h: Health) => void) => { tell = f; } };
}
