import * as Speech from 'expo-speech';

type Tts = { speak: (text: string, o: { language: string; rate: number }) => Promise<void>; stop: () => void };
/** Solo existe en la vista previa de Claude: su voz, si el navegador no tiene una inglesa. */
const cloud = () => ((globalThis as { claude?: { use: (n: string) => Promise<unknown> } }).claude?.use('tts') ?? Promise.resolve(null)).catch(() => null) as Promise<Tts | null>;

let voice: string | undefined;
let turn = 0;
let stopCloud: (() => void) | undefined;

/** Busca una voz inglesa, mejor británica. Devuelve false si el móvil no tiene ninguna. */
export async function loadVoice(): Promise<boolean> {
  for (let n = 0; n < 4; n++) {
    const all = await Speech.getAvailableVoicesAsync().catch(() => []);
    const lang = (v: Speech.Voice) => v.language.replace('_', '-');
    const rank = (v: Speech.Voice) => (lang(v) === 'en-GB' ? 2 : 0) + (v.quality === Speech.VoiceQuality.Enhanced ? 1 : 0);
    const mine = all.filter((v) => /^en\b/i.test(lang(v))).sort((a, b) => rank(b) - rank(a));
    if (mine.length) {
      voice = mine[0].identifier;
      return true;
    }
    if (all.length) return false;
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

export function hush() {
  turn++;
  stopCloud?.();
  stopCloud = undefined;
  Speech.stop();
}

export function say(text: string, slow = true) {
  hush();
  const mine = turn;
  const rate = slow ? 0.75 : 0.95;
  const local = () => mine === turn && Speech.speak(text, { language: 'en-GB', voice, rate });
  if (voice) return void local();
  cloud().then((c) => {
    if (mine !== turn) return;
    if (!c) return void local();
    stopCloud = c.stop;
    c.speak(text, { language: 'en', rate }).catch(local);
  });
}
