import * as Speech from 'expo-speech';
import { AppState } from 'react-native';

import { cloudVoice } from './brain';
import { info } from '../data/info';
import { recognizer } from './recognizer';

const LANG = info.lang;
/** Algunos sistemas no avisan nunca si el reconocedor se cuelga. */
const MAX_LISTEN_MS = 12_000;
let voice: string | undefined;
let localOnly = false;
export const setLocalOnly = (on: boolean) => {
  localOnly = on;
};

/** Busca una voz del idioma. Devuelve false si el dispositivo no tiene ninguna. */
export async function loadVoice(): Promise<boolean> {
  // En web y en algunos Android la lista llega vacía la primera vez.
  for (let attempt = 0; attempt < 4; attempt++) {
    const voices = await Speech.getAvailableVoicesAsync().catch(() => []);
    const mine = voices.filter((v) => v.language.replace('_', '-').toLowerCase().startsWith(info.base));
    if (mine.length) {
      const rank = (v: Speech.Voice) =>
        (v.language.replace('_', '-') === LANG ? 2 : 0) + (v.quality === Speech.VoiceQuality.Enhanced ? 1 : 0);
      voice = mine.sort((a, b) => rank(b) - rank(a))[0].identifier;
      return true;
    }
    if (voices.length) return false;
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

export function say(text: string, rate = 0.9) {
  // Con el micrófono abierto se oiría a sí misma y daría la frase por buena.
  closeMic?.();
  hush();
  const mine = ++turn;
  if (voice) return Speech.speak(text, { language: LANG, voice, rate });
  // Sin voz del idioma en el dispositivo, la vista previa puede usar la de Claude.
  cloudVoice().then((cloud) => {
    if (mine !== turn) return;
    const local = () => mine === turn && Speech.speak(text, { language: LANG, rate });
    if (!cloud) return void local();
    stopCloud = cloud.stop;
    cloud.speak(text, { language: ['pt', 'en'].includes(info.base) ? LANG : info.base, rate: Math.max(0.7, rate) }).catch((e: { code?: string }) => {
      if (['not_granted', 'unsupported', 'rate_limited', 'busy'].includes(e?.code ?? '')) local();
    });
  });
}

/** Cada frase nueva o silencio invalida la anterior, aunque aún no haya empezado a sonar. */
let turn = 0;
let stopCloud: (() => void) | undefined;
/** Cierra la escucha en curso, si la hay. */
let closeMic: (() => void) | undefined;

export function hush() {
  turn++;
  stopCloud?.();
  stopCloud = undefined;
  Speech.stop();
}

export type ListenProblem = 'sin-permiso' | 'no-disponible' | 'sin-local' | 'sin-voz' | 'red' | 'otro';

export function canListen(): boolean {
  try {
    return !!recognizer?.isRecognitionAvailable();
  } catch {
    return false;
  }
}

type Handlers = {
  onPartial: (text: string) => void;
  onDone: (hypotheses: string[]) => void;
  onProblem: (problem: ListenProblem) => void;
};

/** Al cortar una escucha, su aviso de fin llega un poco tarde: no debe cerrar la siguiente. */
const ECHO_MS = 1_000;
let echoUntil = 0;
function abort() {
  echoUntil = Date.now() + ECHO_MS;
  recognizer?.abort();
}

/** Escucha una frase. Llama exactamente una vez a onDone o a onProblem, salvo si se cancela. */
export function listen(h: Handlers, maxMs = MAX_LISTEN_MS): { stop: () => void; cancel: () => void } {
  const mod = recognizer;
  let settled = false;
  let started = false;
  let stopped = false;
  let latest: string[] = [];
  let subs: { remove: () => void }[] = [];
  let timer: ReturnType<typeof setTimeout> | undefined;
  const close = () => {
    if (settled) return;
    settle(() => h.onProblem('sin-voz'));
    abort();
  };

  const settle = (fn?: () => void) => {
    if (settled) return;
    settled = true;
    if (closeMic === close) closeMic = undefined;
    clearTimeout(timer);
    subs.forEach((s) => s.remove());
    subs = [];
    fn?.();
  };

  const begin = async () => {
    if (!mod || !canListen()) return settle(() => h.onProblem('no-disponible'));
    const permission = await mod.requestPermissionsAsync();
    if (settled) return;
    if (!permission.granted) return settle(() => h.onProblem('sin-permiso'));
    // Mientras se preguntaba por el permiso se ha podido parar o salir de la app: entonces no se abre.
    if (stopped || AppState.currentState === 'background') return settle(() => h.onProblem('sin-voz'));
    if (localOnly && !mod.supportsOnDeviceRecognition()) return settle(() => h.onProblem('sin-local'));
    hush();

    closeMic = close;
    const echo = () => !started && Date.now() < echoUntil;
    subs = [
      mod.addListener('start', () => { started = true; }),
      mod.addListener('result', (e) => {
        const heard = e.results.map((r) => r.transcript).filter(Boolean);
        if (heard.length) latest = heard;
        if (e.isFinal) settle(() => (latest.length ? h.onDone(latest) : h.onProblem('sin-voz')));
        else if (heard[0]) h.onPartial(heard[0]);
      }),
      mod.addListener('error', (e) => {
        if (e.error === 'aborted' && echo()) return;
        const problem: ListenProblem =
          // Con el permiso ya dado, «not-allowed» en modo privado significa que falta el idioma en el móvil.
          localOnly && ['not-allowed', 'language-not-supported', 'service-not-allowed'].includes(e.error) ? 'sin-local'
          : e.error === 'not-allowed' ? 'sin-permiso'
          : e.error === 'no-speech' || e.error === 'speech-timeout' ? 'sin-voz'
          : e.error === 'network' ? 'red'
          : e.error === 'language-not-supported' || e.error === 'service-not-allowed' ? 'no-disponible'
          : 'otro';
        settle(() => h.onProblem(problem));
      }),
      mod.addListener('end', () => {
        if (!echo()) settle(() => (latest.length ? h.onDone(latest) : h.onProblem('sin-voz')));
      }),
    ];
    // El micrófono nunca sigue abierto si sales de la app.
    subs.push(AppState.addEventListener('change', (state) => {
      if (state !== 'background') return;
      settle(() => h.onProblem('sin-voz'));
      abort();
    }));
    // Sin contextualStrings a propósito: sesgarían al reconocedor hacia la respuesta correcta.
    mod.start({ lang: LANG, interimResults: true, maxAlternatives: 3, continuous: false, requiresOnDeviceRecognition: localOnly });
    timer = setTimeout(() => {
      settle(() => (latest.length ? h.onDone(latest) : h.onProblem('sin-voz')));
      abort();
    }, maxMs);
  };

  begin().catch(() => settle(() => h.onProblem('otro')));

  return {
    stop: () => {
      stopped = true;
      if (!settled) mod?.stop();
    },
    cancel: () => {
      if (settled) return;
      settle();
      abort();
    },
  };
}
