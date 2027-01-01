import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Dialogue, Listen, Order, Recall, Repeat } from '../../components/exercises';
import { House } from '../../components/House';
import { Button, Column, IconButton, T, TextLink, useSettled } from '../../components/ui';
import { LESSONS, PHRASES } from '../../data/course';
import { FRAMES } from '../../data/frames';
import { buildDrill, buildLesson, buildReview, type Exercise } from '../../lib/exercises';
import { leave } from '../../lib/nav';
import { useProgress } from '../../lib/progress';
import { hush } from '../../lib/speech';
import { dueIds } from '../../lib/srs';
import { C } from '../../lib/theme';

export default function Leccion() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const progress = useProgress();
  const lesson = LESSONS.find((l) => l.id === id);
  const drill = id === 'bloques';

  const [exercises] = useState<Exercise[]>(() => {
    if (lesson) return buildLesson(lesson);
    if (drill) return buildDrill(FRAMES.filter((f) => f.level === progress.level));
    const due = dueIds(progress.cards, Date.now());
    return buildReview(due.flatMap((d) => PHRASES.filter((p) => p.id === d)));
  });
  const [step, setStep] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [summary, setSummary] = useState<{ score: number | null; weak: number } | null>(null);

  // Último resultado de cada ejercicio; repetir un ejercicio lo corrige.
  const results = useRef<Record<number, boolean>>({});
  const spoken = useRef(0);
  const ended = useRef(false);
  const scroll = useRef<ScrollViewInstance>(null);

  useEffect(() => () => hush(), []);

  const ex = exercises[step];

  const speaking = ex?.kind === 'repetir' || ex?.kind === 'recordar';
  const answer = (ok: boolean) => {
    results.current[step] = ok;
    if (speaking && !progress.quiet) spoken.current++;
    setAnswered(true);
  };

  const settled = useSettled(step);
  const next = () => {
    if (!settled()) return;
    hush();
    if (step + 1 < exercises.length) {
      setStep(step + 1);
      setAnswered(false);
      scroll.current?.scrollTo({ y: 0, animated: false });
      return;
    }
    // Un doble toque en «Terminar» no cuenta la lección dos veces.
    if (ended.current) return;
    ended.current = true;
    // Una frase va bien si se respondió algo sobre ella y nada falló; si no, vuelve hoy al repaso.
    const phrases: Record<string, boolean> = {};
    exercises.forEach((e, i) => {
      if (e.kind === 'dialogo') return;
      phrases[e.phrase.id] ??= exercises.some((o, j) => o.kind !== 'dialogo' && o.phrase.id === e.phrase.id && results.current[j]);
      if (results.current[i] === false) phrases[e.phrase.id] = false;
    });
    const graded = Object.values(results.current);
    const score = graded.length ? graded.filter(Boolean).length / graded.length : null;
    // Las frases por bloques se generan al momento: no entran en el repaso.
    progress.finish({ lessonId: lesson?.id, score: score ?? 0, phrases: drill ? {} : phrases, spoken: spoken.current });
    setSummary({ score, weak: Object.values(phrases).filter((ok) => !ok).length });
  };

  if (!ex) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <Column style={{ gap: 16 }}>
          <T heading bold size={28} center>No hay frases para repasar ahora</T>
          <Button label="Volver" onPress={() => leave()} />
        </Column>
      </View>
    );
  }

  if (summary) {
    const index = lesson ? LESSONS.indexOf(lesson) : 1;
    return (
      <View style={{ flex: 1, backgroundColor: C.deep, paddingTop: insets.top }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end' }}>
          <House index={index} lit width={170} />
        </View>
        <View style={{ height: 7, backgroundColor: '#C9CEDA' }} />
        <View style={{ backgroundColor: C.delft, paddingTop: 26, paddingBottom: insets.bottom + 24 }}>
          <Column style={{ gap: 14 }}>
            <T heading bold size={30} color={C.paper} center>
              {lesson ? `«${lesson.title}», completada` : drill ? 'Has construido tus propias frases' : 'Repaso terminado'}
            </T>
            <T color={C.paper} center>
              {summary.score === null ? 'Esta vez has saltado los ejercicios.' : `${Math.round(summary.score * 100)} % de aciertos.`}
              {drill ? '' : summary.weak
                ? ` ${summary.weak} ${summary.weak === 1 ? 'frase te espera' : 'frases te esperan'} en Repaso.`
                : ' Mañana las repasamos.'}
            </T>
            <Button label="Continuar" onPress={() => leave()} />
          </Column>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, paddingTop: insets.top }}>
      <Column style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, paddingLeft: 10 }}>
        <IconButton name="close" label="Salir de la lección" onPress={() => leave()} />
        <View
          accessibilityRole="progressbar"
          aria-valuemin={0} aria-valuemax={exercises.length} aria-valuenow={step}
          style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: C.mist, overflow: 'hidden' }}>
          <View style={{ height: 10, borderRadius: 5, backgroundColor: C.delft, width: `${((step + (answered ? 1 : 0)) / exercises.length) * 100}%` }} />
        </View>
        <IconButton
          name={progress.quiet ? 'volume-mute' : 'volume-high'}
          color={progress.quiet ? C.bad : C.ink}
          label={progress.quiet ? 'Modo silencio activado. Volver a hablar' : 'Modo silencio: escribir en vez de hablar'}
          onPress={() => { hush(); progress.setQuiet(!progress.quiet); }}
        />
      </Column>

      <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, paddingVertical: 16 }}>
        <Column style={{ flexGrow: 1 }}>
          {ex.kind === 'repetir' && <Repeat key={step} phrase={ex.phrase} rate={progress.rate} onResult={answer} />}
          {ex.kind === 'recordar' && <Recall key={step} phrase={ex.phrase} rate={progress.rate} onResult={answer} />}
          {ex.kind === 'escuchar' && <Listen key={step} exercise={ex} rate={progress.rate} onResult={answer} />}
          {ex.kind === 'ordenar' && <Order key={step} exercise={ex} rate={progress.rate} onResult={answer} />}
          {ex.kind === 'dialogo' && (
            <Dialogue
              key={step}
              exercise={ex}
              rate={progress.rate}
              onSpoken={() => { if (!progress.quiet) spoken.current++; }}
              onDone={() => setAnswered(true)}
              onGrow={() => scroll.current?.scrollToEnd({ animated: true })}
            />
          )}
        </Column>
      </ScrollView>

      <View style={{ borderTopWidth: 1, borderColor: C.line, paddingTop: 12, paddingBottom: insets.bottom + 12 }}>
        <Column>
          {answered ? (
            <Button label={step + 1 < exercises.length ? 'Continuar' : 'Terminar'} onPress={next} />
          ) : (
            <View style={{ minHeight: 54, justifyContent: 'center' }}>
              <TextLink label="Saltar" onPress={next} />
            </View>
          )}
        </Column>
      </View>
    </KeyboardAvoidingView>
  );
}
