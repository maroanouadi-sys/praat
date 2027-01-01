import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, View } from 'react-native';

import { info } from '../data/info';
import { useProgress } from '../lib/progress';
import { ALMOST, PASS, score, type Score } from '../lib/score';
import { canListen, hush, listen, say, type ListenProblem } from '../lib/speech';
import { C } from '../lib/theme';
import { Button, T, TextLink } from './ui';
import { WritePad } from './WritePad';

const PROBLEMS: Record<ListenProblem, string> = {
  'sin-permiso': 'No tengo permiso para usar el micrófono. Puedes puntuarte tú.',
  'no-disponible': `Aquí no hay reconocimiento de voz en ${info.name}. Dilo en alto y puntúate tú.`,
  'sin-local': `Tu móvil no reconoce ${info.name} sin conexión. Desactiva el modo privado en Ajustes o puntúate tú.`,
  'sin-voz': 'No te he oído. Acércate un poco y prueba otra vez.',
  red: 'El reconocimiento de voz necesita conexión. Prueba otra vez o puntúate tú.',
  otro: 'El micrófono ha fallado. Prueba otra vez o puntúate tú.',
};

// Si el micrófono no va, no volvemos a preguntarlo en cada tarjeta de la sesión.
let selfMode = false;

/** Botón de micrófono con corrección por palabras. Monta uno nuevo (key) por frase. */
export function SpeakPad({ target, onResult, compact }: {
  target: string; onResult: (ok: boolean) => void; compact?: boolean;
}) {
  const { quiet, setQuiet } = useProgress();
  const [phase, setPhase] = useState<'listo' | 'oyendo' | 'nota'>('listo');
  const [partial, setPartial] = useState('');
  const [result, setResult] = useState<Score | null>(null);
  const [problem, setProblem] = useState<ListenProblem | null>(null);
  const [self, setSelf] = useState(() => selfMode || !canListen());
  const [selfDone, setSelfDone] = useState(false);
  const session = useRef<ReturnType<typeof listen> | null>(null);

  // Al salir de la pantalla o cambiar de pestaña, el micrófono se cierra.
  useFocusEffect(useCallback(() => () => {
    session.current?.cancel();
    setPhase((p) => (p === 'oyendo' ? 'listo' : p));
  }, []));
  useEffect(() => () => session.current?.cancel(), []);

  // En silencio, el micrófono se cierra aunque estuviera escuchando.
  useEffect(() => {
    if (!quiet) return;
    session.current?.cancel();
    setPhase('listo');
  }, [quiet]);

  const start = () => {
    hush();
    setPartial('');
    setResult(null);
    setProblem(null);
    setPhase('oyendo');
    session.current = listen({
      onPartial: setPartial,
      onDone: (heard) => {
        const r = score(target, heard);
        const ok = r.value >= PASS;
        setPartial(heard[0] ?? '');
        setResult(r);
        setPhase('nota');
        if (Platform.OS !== 'web') {
          Haptics.notificationAsync(
            ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning,
          ).catch(() => {});
        }
        onResult(ok);
      },
      onProblem: (p) => {
        setPhase('listo');
        setProblem(p);
        if (p === 'sin-permiso' || p === 'no-disponible') {
          selfMode = true;
          setSelf(true);
        }
      },
    });
  };

  const grade = (ok: boolean) => {
    setSelfDone(true);
    onResult(ok);
  };

  if (quiet) return <WritePad target={target} onResult={onResult} onSpeak={() => setQuiet(false)} />;

  if (self) {
    return (
      <View style={{ gap: 10, width: '100%' }}>
        <T center size={15} color={C.soft}>
          {problem ? PROBLEMS[problem] : 'Dilo en alto, escucha el original y compara.'}
        </T>
        {problem === 'sin-permiso' && Platform.OS !== 'web' && (
          <TextLink label="Abrir ajustes del móvil" onPress={() => Linking.openSettings()} />
        )}
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Button tone="quiet" label="Me cuesta" onPress={() => grade(false)} disabled={selfDone} style={{ flex: 1 }} />
          <Button tone="quiet" icon="checkmark" label="Me ha salido" onPress={() => grade(true)} disabled={selfDone} style={{ flex: 1 }} />
        </View>
        <TextLink label="Prefiero escribirlo" onPress={() => setQuiet(true)} />
      </View>
    );
  }

  const value = result?.value ?? 0;
  const verdict = !result ? null
    : value >= PASS ? { text: '¡Se te entiende!', fg: C.ok, bg: C.okBg }
    : value >= ALMOST ? { text: 'Casi. Repite lo que está marcado.', fg: C.almost, bg: C.almostBg }
    : { text: 'He entendido otra cosa. Escúchala y repite.', fg: C.bad, bg: C.badBg };
  const listening = phase === 'oyendo';

  return (
    <View style={{ alignItems: 'center', gap: 12, width: '100%' }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={listening ? 'Parar de escuchar' : 'Hablar'}
        onPress={listening ? () => session.current?.stop() : start}
        style={({ pressed }) => [s.mic, compact && s.small, listening && { backgroundColor: C.delft }, pressed && { opacity: 0.8 }]}>
        <Ionicons name={listening ? 'stop' : 'mic'} size={compact ? 30 : 42} color={listening ? C.paper : C.ink} />
      </Pressable>
      <View accessibilityLiveRegion="polite" style={{ width: '100%', gap: 8 }}>
        {!verdict && (
          <T center size={15} color={problem ? C.bad : C.soft}>
            {problem ? PROBLEMS[problem] : listening ? partial || 'Te escucho…' : 'Toca y habla'}
          </T>
        )}
        {verdict && result && (
          <View style={[s.verdict, { backgroundColor: verdict.bg }]}>
            <T medium color={verdict.fg}>{verdict.text}</T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
              {result.words.map((w, i) => (
                <T key={i} medium size={18} lang="nl"
                  color={w.state === 'bien' ? C.ok : w.state === 'casi' ? C.almost : C.bad}
                  style={w.state !== 'bien' && { textDecorationLine: 'underline' }}>
                  {w.word}
                </T>
              ))}
            </View>
            {value < 1 && !!partial && <T size={14} color={C.ink}>He oído: «{partial}»</T>}
          </View>
        )}
        {problem && problem !== 'sin-permiso' && (
          <TextLink label="Puntuarme yo" onPress={() => setSelf(true)} />
        )}
        {!listening && <TextLink label="No puedo hablar: escribir" onPress={() => { hush(); setQuiet(true); }} />}
      </View>
    </View>
  );
}

export function PlayButtons({ text, rate, light }: { text: string; rate: number; light?: boolean }) {
  const bg = light ? C.paper : C.mist;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Escuchar" onPress={() => say(text, rate)} style={[s.play, { backgroundColor: bg }]}>
        <Ionicons name="volume-high" size={22} color={C.delft} />
        <T medium size={15}>Escuchar</T>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Escuchar despacio" onPress={() => say(text, 0.55)} style={[s.play, { backgroundColor: bg }]}>
        <T medium size={15}>Despacio</T>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  mic: { width: 96, height: 96, borderRadius: 48, backgroundColor: C.orange, alignItems: 'center', justifyContent: 'center' },
  small: { width: 68, height: 68, borderRadius: 34 },
  verdict: { borderRadius: 14, padding: 16, gap: 8 },
  play: { minHeight: 46, borderRadius: 23, paddingHorizontal: 18, flexDirection: 'row', gap: 8, alignItems: 'center' },
});
