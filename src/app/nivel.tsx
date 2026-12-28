import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Quiz } from '../components/Quiz';
import { Button, Column, T } from '../components/ui';
import { LEVEL_INFO } from '../lib/level-info';
import { C } from '../lib/theme';
import type { Level } from '../lib/levels';
import { useProgress } from '../lib/progress';
import { buildPlacement, placementLevel } from '../lib/quiz';

export default function Nivel() {
  const { rate, setLevel } = useProgress();
  const [questions] = useState(() => buildPlacement());
  const [result, setResult] = useState<Level | null>(null);
  const leave = () => (router.canGoBack() ? router.back() : router.replace('/'));

  if (!result) {
    return (
      <Quiz questions={questions} rate={rate} onLeave={leave}
        onEnd={(r) => {
          const level = placementLevel(questions.map((q, i) => ({ level: q.level, ok: r[i] })));
          setLevel(level);
          setResult(level);
        }} />
    );
  }
  return (
    <View style={{ flex: 1, justifyContent: 'center', backgroundColor: C.a0 }}>
      <Column style={{ gap: 16 }}>
        <T center medium>Te recomiendo empezar en</T>
        <T heading bold size={64} center>{result}</T>
        <T center size={20}>{LEVEL_INFO[result].name}</T>
        <T center>Es una orientación rápida, no un examen oficial. Puedes cambiar de nivel cuando quieras.</T>
        <Button tone="white" label={`Ver lecciones de ${result}`} onPress={leave} />
      </Column>
    </View>
  );
}
