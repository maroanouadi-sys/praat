import { useEffect, useState } from 'react';

import type { Message } from './tutor';

/**
 * Conexión con la IA. Hoy solo existe en la vista previa de Claude, que usa la cuenta de quien la abre.
 * Para la app instalable hará falta un servidor propio: la clave nunca puede ir dentro de la app.
 */
type Options = { signal: AbortSignal; cache: false; modelTier: 'default'; effort: 'low' };
type Sample = { json: (input: string | Message[], options: Options) => Promise<unknown> };
type Tts = { speak: (text: string, o: { language: string; rate: number }) => Promise<void>; stop: () => void };
type Host = { use: (name: string) => Promise<unknown> };

const host = () => (globalThis as { claude?: Host }).claude;
export const cloudVoice = () => (host()?.use('tts') ?? Promise.resolve(null)).catch(() => null) as Promise<Tts | null>;

export type Brain = (input: string | Message[], signal: AbortSignal) => Promise<unknown>;

/** null mientras no haya IA disponible: entonces la función no se enseña. */
export function useBrain(): Brain | null {
  const [brain, setBrain] = useState<Brain | null>(null);
  useEffect(() => {
    let on = true;
    host()?.use('sample').then((s) => {
      if (!on || !s) return;
      const sample = s as Sample;
      setBrain(() => (input: string | Message[], signal: AbortSignal) =>
        sample.json(input, { signal, cache: false, modelTier: 'default', effort: 'low' }));
    }).catch(() => {});
    return () => { on = false; };
  }, []);
  return brain;
}

export function problemText(e: unknown): string {
  const code = (e as { code?: string } | null)?.code;
  switch (code) {
    case 'not_granted': return 'No has dado permiso para usar la IA. Vuelve a abrir la página si cambias de idea.';
    case 'sampling_disabled': case 'not_declared': case 'capability_disabled': return 'La IA no está disponible en tu cuenta.';
    case 'rate_limited': return 'Has llegado al límite de uso por ahora. Espera un poco y prueba otra vez.';
    case 'session_expired': return 'Tu sesión ha caducado. Vuelve a entrar en Claude.';
    case 'refused': return 'La IA no ha querido responder a eso. Prueba a decir otra cosa.';
    default: return 'La IA no ha respondido bien. Prueba otra vez.';
  }
}
