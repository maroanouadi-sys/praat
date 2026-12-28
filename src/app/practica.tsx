import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Quiz } from '../components/Quiz';
import { Button, Column, T } from '../components/ui';
import { CLASSES } from '../data/classes';
import { LEVELS, type Level } from '../lib/levels';
import { useProgress } from '../lib/progress';
import { buildClasses, buildIdioms, buildPractice } from '../lib/quiz';
import { C } from '../lib/theme';

export default function Practica() {
  const progress = useProgress();
  const { rate, finish } = progress;
  const { nivel, tipo, clase } = useLocalSearchParams<{ nivel?: string; tipo?: string; clase?: string }>();
  const idioms = tipo === 'modismos';
  const classes = tipo === 'clases';
  const build = (l: Level) => (idioms ? buildIdioms(l) : classes ? buildClasses(l, CLASSES.find((c) => c === clase)) : buildPractice(l));
  const level = LEVELS.find((l) => l === nivel) ?? progress.level;
  const [round, setRound] = useState(() => ({ n: 0, questions: build(level) }));
  const [right, setRight] = useState<number | null>(null);
  const leave = () => (router.canGoBack() ? router.back() : router.replace('/verbos'));

  if (right === null) {
    return (
      <Quiz key={round.n} questions={round.questions} rate={rate} onLeave={leave}
        onEnd={(r) => {
          finish({ score: 0, phrases: {}, spoken: 0 });
          setRight(r.filter(Boolean).length);
        }} />
    );
  }
  return (
    <View style={{ flex: 1, justifyContent: 'center', backgroundColor: '#FFD88A' }}>
      <Column style={{ gap: 16 }}>
        <T heading bold size={44} center>{right} de {round.questions.length}</T>
        <T center>{right / round.questions.length >= 0.8 ? 'Muy bien. Prueba con el siguiente nivel cuando quieras.' : idioms ? 'Repasa las fichas de modismos y vuelve a intentarlo.' : classes ? 'Repasa la lista y vuelve a intentarlo.' : 'Repasa las fichas de tiempos y vuelve a intentarlo.'}</T>
        <Button tone="white" label="Otra ronda" icon="refresh" onPress={() => { setRight(null); setRound({ n: round.n + 1, questions: build(level) }); }} />
        <Button label="Volver" onPress={leave} style={{ backgroundColor: C.orange }} />
      </Column>
    </View>
  );
}
