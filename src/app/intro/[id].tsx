import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Column, IconButton, T, useSettled } from '../../components/ui';
import { info } from '../../data/info';
import { INTRO } from '../../data/intro';
import type { IntroStep } from '../../data/types';
import { shuffle } from '../../lib/exercises';
import { leave } from '../../lib/nav';
import { useProgress } from '../../lib/progress';
import { hush, say } from '../../lib/speech';
import { C } from '../../lib/theme';

export default function Parada() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const at = INTRO.findIndex((c) => c.id === id);
  // La clave reinicia los pasos al pasar a la parada siguiente.
  return at < 0 ? <Redirect href="/intro" /> : <Chapter key={id} at={at} />;
}

function Chapter({ at }: { at: number }) {
  const insets = useSafeAreaInsets();
  const { finishIntro } = useProgress();
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const chapter = INTRO[at];
  const now = chapter.steps[step];
  const after = INTRO[at + 1];
  const last = step === chapter.steps.length - 1;
  useEffect(() => () => hush(), []);
  const settled = useSettled(step);

  const go = () => {
    if (!settled()) return;
    hush();
    if (!last) {
      setStep(step + 1);
      setReady(false);
      return;
    }
    finishIntro(chapter.id);
    if (after) router.replace(`/intro/${after.id}`);
    else leave('/intro');
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.paper, paddingTop: insets.top + 8, paddingBottom: insets.bottom + 12 }}>
      <Column style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12 }}>
        <IconButton name="close" label="Volver a las paradas" onPress={() => leave('/intro')} />
        <View accessibilityRole="progressbar" accessibilityLabel={`Paso ${step + 1} de ${chapter.steps.length}`} style={{ flex: 1, flexDirection: 'row', gap: 4 }}>
          {chapter.steps.map((_, i) => <View key={i} style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: i <= step ? C.delft : C.line }} />)}
        </View>
      </Column>
      <ScrollView key={step} contentContainerStyle={{ flexGrow: 1, paddingVertical: 20 }}>
        <Column style={{ gap: 16 }}>
          <T size={15} medium color={C.soft}>Parada {at + 1}: {chapter.title}</T>
          {now.kind === 'card' ? <Card key={step} step={now} /> : <Ask key={step} step={now} onDone={() => setReady(true)} />}
        </Column>
      </ScrollView>
      <Column>
        <Button disabled={now.kind === 'quiz' && !ready} label={!last ? 'Seguir' : after ? `Siguiente parada: ${after.title}` : 'Terminar el viaje'} onPress={go} />
      </Column>
    </View>
  );
}

type CardStep = Extract<IntroStep, { kind: 'card' }>;
type QuizStep = Extract<IntroStep, { kind: 'quiz' }>;

const isLetter = (s: string) => s.length <= 2;

function Card({ step }: { step: CardStep }) {
  const { rate } = useProgress();
  const [seen, setSeen] = useState<number[]>([]);
  const letters = step.items.length > 0 && step.items.every((i) => isLetter(i.nl));
  return (
    <View style={{ gap: 16 }}>
      <T heading bold size={30}>{step.title}</T>
      <T size={18}>{step.text}</T>
      {letters ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {step.items.map((i) => (
            <View key={i.nl} accessible accessibilityLabel={`${i.nl}: suena ${i.es}`} style={{ flexGrow: 1, flexBasis: '28%', minHeight: 116, borderRadius: 18, padding: 10, backgroundColor: C.a1, alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <T bold size={44} lang="nl">{i.nl}</T>
              <T center size={15}>{i.es}</T>
            </View>
          ))}
        </View>
      ) : (
        <View style={{ gap: 10 }}>
          {step.items.map((i, n) => {
            const open = seen.includes(n);
            return (
              <Pressable key={i.nl} accessibilityRole="button" accessibilityLabel={open ? `${i.nl}: ${i.es}` : `Escuchar y descubrir: ${i.nl}`}
                onPress={() => { say(i.nl, rate); if (!open) setSeen([...seen, n]); }}
                style={({ pressed }) => [{ minHeight: 76, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: open ? C.head : C.mist }, pressed && { opacity: 0.75 }]}>
                <Ionicons name="volume-high" size={24} color={C.delft} />
                <View style={{ flex: 1 }}>
                  <T bold size={24} lang="nl">{i.nl}</T>
                  {open
                    ? <T>{!isLetter(i.nl) && info.read ? <T medium color={C.delft}>{info.read(i.nl)}  </T> : null}{i.es}</T>
                    : <T size={15} color={C.soft}>Toca para descubrirla</T>}
                </View>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

function Ask({ step, onDone }: { step: QuizStep; onDone: () => void }) {
  const { rate, quiet } = useProgress();
  const options = useMemo(() => shuffle(step.options, Math.random), [step]);
  const [tried, setTried] = useState<string[]>([]);
  const right = step.options[0];
  const solved = tried.includes(right);
  const pick = (o: string) => {
    if (solved || tried.includes(o)) return;
    setTried([...tried, o]);
    if (o !== right) return;
    if (step.say && !quiet) say(step.say, rate);
    onDone();
  };
  return (
    <View style={{ gap: 14 }}>
      <T heading bold size={28}>{step.ask}</T>
      {step.ask.startsWith('Escucha') && !!step.say && <Button tone="quiet" icon="volume-high" label="Escuchar" onPress={() => say(step.say!, rate)} />}
      {options.map((o) => {
        const on = tried.includes(o);
        const good = on && o === right;
        return (
          <Pressable key={o} accessibilityRole="button" accessibilityLabel={on ? `${o}: ${good ? 'correcto' : 'no es'}` : o} accessibilityState={{ disabled: solved || on }} onPress={() => pick(o)}
            style={{ minHeight: 64, borderRadius: 16, paddingHorizontal: 18, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: good ? C.okBg : on ? C.badBg : C.mist }}>
            <T medium size={20} style={{ flex: 1 }} color={good ? C.ok : on ? C.bad : C.ink}>{o}</T>
            {on && <Ionicons name={good ? 'checkmark-circle' : 'close-circle'} size={24} color={good ? C.ok : C.bad} />}
          </Pressable>
        );
      })}
      <View accessibilityLiveRegion="polite">
        {solved ? <T size={18}>{step.why}</T> : tried.length ? <T size={18}>Casi. Prueba otra: aquí no se pierde nada.</T> : null}
      </View>
    </View>
  );
}
