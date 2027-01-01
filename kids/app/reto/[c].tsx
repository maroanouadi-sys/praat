import { Redirect, router, useLocalSearchParams, type Href } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Finish, Frame, Home } from '../../components/frame';
import { Quiz } from '../../components/games';
import { Bob, Button, Creature, T } from '../../components/ui';
import { CLASSES, ORDER } from '../../data/classes';
import type { Cls } from '../../lib/parse';
import { bossQuiz, PASS } from '../../lib/quiz';
import { useSave } from '../../lib/save';
import { finish, isOpen } from '../../lib/storage';

export default function BossScreen() {
  const { c } = useLocalSearchParams<{ c: Cls }>();
  const { save } = useSave();
  if (!ORDER.includes(c) || !isOpen(save, `${c}!`)) return <Redirect href="/" />;
  return <Boss key={c} c={c} />;
}

function Boss({ c }: { c: Cls }) {
  const { update } = useSave();
  const k = CLASSES[c];
  const [quiz, setQuiz] = useState(() => bossQuiz(c));
  const [score, setScore] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [on, setOn] = useState(false);
  const next = ORDER[ORDER.indexOf(c) + 1];
  if (!on) return (
    <Frame at={0} of={10} color={k.color} id="intro">
      <View style={{ gap: 18 }}>
        <View style={{ alignSelf: 'center', backgroundColor: k.color, borderRadius: 140, padding: 26 }}><Bob by={10}><Creature c={c} size={190} /></Bob></View>
        <T heading bold size={30} center>El gran reto de {k.hero}</T>
        <T center size={18}>Diez preguntas. Acierta {PASS} y {k.hero} se une a tu equipo. Puedes intentarlo todas las veces que quieras.</T>
        <Button label="¡Acepto el reto!" icon="flash" onPress={() => setOn(true)} />
      </View>
    </Frame>
  );
  if (score !== null) {
    const ok = score >= PASS;
    return (
      <Finish c={c} title={ok ? `¡${k.hero} está en tu equipo!` : '¡Casi, casi!'} stars={ok ? (score === 10 ? 3 : score >= 9 ? 2 : 1) : undefined}
        body={ok ? `Has acertado ${score} de 10. ${next ? `Ahora puedes conocer a ${CLASSES[next].hero}.` : '¡Ya conoces todos los tipos de palabras!'}` : `Has acertado ${score} de 10 y necesitas ${PASS}. Prueba otra vez: las preguntas cambian.`}>
        {ok ? next && <Button label={`Conocer a ${CLASSES[next].hero}`} icon="play" onPress={() => router.replace(`/etapa/${next}1` as Href)} />
          : <Button label="Otra vez" icon="refresh" onPress={() => { setQuiz(bossQuiz(c)); setStep(0); setScore(null); }} />}
        <Home />
      </Finish>
    );
  }
  return (
    <Frame at={step} of={10} color={k.color} id="quiz">
      <Quiz quiz={quiz} title="Gran reto" onStep={setStep} onDone={(e) => {
        const s = quiz.length - e;
        setScore(s);
        if (s >= PASS) update((x) => finish(x, `${c}!`, s === 10 ? 3 : s >= 9 ? 2 : 1));
      }} />
    </Frame>
  );
}
