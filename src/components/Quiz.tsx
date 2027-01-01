import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useProgress } from '../lib/progress';
import type { Question } from '../lib/quiz';
import { hush, say } from '../lib/speech';
import { C } from '../lib/theme';
import { Button, Column, IconButton, T, useSettled } from './ui';

export function Quiz({ questions, rate, onLeave, onEnd }: {
  questions: Question[]; rate: number; onLeave: () => void; onEnd: (results: boolean[]) => void;
}) {
  const { quiet } = useProgress();
  const insets = useSafeAreaInsets();
  const [results, setResults] = useState<boolean[]>([]);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const q = questions[step];
  const ok = picked === q.answer;
  const settled = useSettled(step);
  useEffect(() => () => hush(), []);

  const choose = (o: string) => {
    if (!settled()) return;
    setPicked(o);
    setResults([...results, o === q.answer]);
    if (q.say && !quiet) say(q.say, rate);
  };
  const next = () => {
    hush();
    if (step + 1 === questions.length) return onEnd(results);
    setStep(step + 1);
    setPicked(null);
  };

  return (
    <View style={{ flex: 1, paddingTop: insets.top }}>
      <Column style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, paddingLeft: 10 }}>
        <IconButton name="close" label="Salir" onPress={onLeave} />
        <View accessibilityRole="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={results.length}
          style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: C.mist, overflow: 'hidden' }}>
          <View style={{ height: 10, backgroundColor: C.delft, width: `${(results.length / questions.length) * 100}%` }} />
        </View>
      </Column>
      <ScrollView contentContainerStyle={{ paddingVertical: 16 }}>
        <Column style={{ gap: 18 }}>
          {q.hint && <T color={C.soft} medium>{q.hint}</T>}
          <View style={{ gap: 6 }}>
            <T heading bold size={28}>{q.ask}</T>
            {q.es && <T medium size={20} color={C.delft}>{q.es}</T>}
          </View>
          <View style={{ gap: 10 }}>
            {q.options.map((o) => {
              const right = picked !== null && o === q.answer;
              const wrong = picked === o && !right;
              return (
                <Pressable key={o} accessibilityRole="button" disabled={picked !== null} onPress={() => choose(o)}
                  accessibilityLabel={right ? `${o}. Correcta` : wrong ? `${o}. Incorrecta` : o}
                  style={{
                    minHeight: 60, borderRadius: 14, borderWidth: 2, paddingHorizontal: 18, paddingVertical: 12,
                    flexDirection: 'row', alignItems: 'center', gap: 10,
                    borderColor: right ? C.ok : wrong ? C.bad : C.line, backgroundColor: right ? C.okBg : wrong ? C.badBg : C.paper,
                  }}>
                  <T size={18} style={{ flex: 1 }}>{o}</T>
                  {(right || wrong) && <Ionicons name={right ? 'checkmark-circle' : 'close-circle'} size={24} color={right ? C.ok : C.bad} />}
                </Pressable>
              );
            })}
          </View>
          {picked !== null && (
            <View accessibilityLiveRegion="polite" style={{ borderRadius: 14, padding: 16, gap: 4, backgroundColor: ok ? C.okBg : C.badBg }}>
              <T medium color={ok ? C.ok : C.bad}>{ok ? '¡Eso es!' : `Es «${q.answer}»`}</T>
              <T>{q.why}</T>
            </View>
          )}
        </Column>
      </ScrollView>
      {picked !== null && (
        <View style={{ borderTopWidth: 1, borderColor: C.line, paddingTop: 12, paddingBottom: insets.bottom + 12 }}>
          <Column><Button label={step + 1 === questions.length ? 'Terminar' : 'Continuar'} onPress={next} /></Column>
        </View>
      )}
    </View>
  );
}
