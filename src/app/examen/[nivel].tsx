import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Linking, Pressable, ScrollView, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { info } from '../../data/info';
import { OpenAnswer } from '../../components/OpenAnswer';
import { PlayButtons } from '../../components/SpeakPad';
import { Button, Column, IconButton, T, TextLink, useSettled } from '../../components/ui';
import { examOf } from '../../data/exams';
import { EXAM_PASS, PARTS, buildExam, gradeExam, type ExamItem } from '../../lib/exam';
import { LEVELS } from '../../lib/levels';
import { leave } from '../../lib/nav';
import { useProgress } from '../../lib/progress';
import { hush } from '../../lib/speech';
import { C } from '../../lib/theme';

export default function Examen() {
  const insets = useSafeAreaInsets();
  const { nivel } = useLocalSearchParams<{ nivel: string }>();
  const { rate, quiet, exams, finishExam } = useProgress();
  const level = LEVELS.find((l) => l === nivel) ?? 'A0';
  const exam = examOf(level);
  const [items, setItems] = useState<ExamItem[] | null>(null);
  const [points, setPoints] = useState<number[]>([]);
  const [picks, setPicks] = useState<(string | null)[]>([]);
  const [readIt, setReadIt] = useState(false);
  const [failed, setFailed] = useState('');
  const scroll = useRef<ScrollViewInstance>(null);
  const step = points.length;
  useEffect(() => () => hush(), []);
  useEffect(() => scroll.current?.scrollTo({ y: 0, animated: false }), [step, items]);

  const start = () => { setItems(buildExam(exam)); setPoints([]); setPicks([]); setReadIt(false); };
  const settled = useSettled(items ? step : 'inicio');
  const next = (p: number, pick: string | null = null) => {
    if (!settled()) return;
    hush();
    const all = [...points, p];
    setPoints(all);
    setPicks([...picks, pick]);
    setReadIt(false);
    if (items && all.length === items.length) finishExam(level, gradeExam(items, all).weakest);
  };
  const open = (url: string) => Linking.openURL(url).catch(() => setFailed(url));

  const official = exam.official.length > 0 && (
    <View style={{ gap: 12 }}>
      <T heading bold size={22}>Exámenes oficiales</T>
      <T>Se abren en el navegador, en la web del organismo que los hace.{info.exam ? ` ${info.exam}` : level === 'A2' ? ' En el móvil, ponlo en horizontal.' : ' Funcionan bien solo en un ordenador.'}</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {exam.official.map((x) => (
          <Pressable key={x.url} accessibilityRole="link" onPress={() => open(x.url)}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 46, maxWidth: '100%', borderRadius: 12, borderWidth: 2, borderColor: C.line, paddingHorizontal: 14, paddingVertical: 8 }}>
            <T medium style={{ flexShrink: 1 }}>{x.label}</T>
            <Ionicons name="open-outline" size={18} color={C.delft} />
          </Pressable>
        ))}
      </View>
      {!!failed && <T color={C.bad}>No he podido abrir el navegador. La dirección es: {failed}</T>}
    </View>
  );

  if (!items) {
    const best = exams[level];
    return (
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        <View style={{ backgroundColor: C.head, paddingTop: insets.top + 8, paddingBottom: 26 }}>
          <Column style={{ gap: 14 }}>
            <View style={{ marginLeft: -10 }}><IconButton name="close" label="Salir" onPress={() => leave()} /></View>
            <T heading bold size={34}>Examen de {level}</T>
            <T>Simulacro de {info.app}: 20 preguntas en cuatro partes. Apruebas con un {EXAM_PASS * 100} % en cada una.</T>
            {best !== undefined && <T medium>{best >= EXAM_PASS ? 'Ya lo has aprobado.' : 'Aún no lo has aprobado.'} Tu parte más floja: {Math.round(best * 100)} %.</T>}
            <Button tone="white" icon="school" label={best === undefined ? 'Empezar el simulacro' : 'Repetir el simulacro'} onPress={start} />
          </Column>
        </View>
        <Column style={{ gap: 28, paddingTop: 24 }}>
          <View style={{ gap: 8 }}>
            <T heading bold size={22}>Cómo se corrige</T>
            <T>Leer y escuchar se corrigen solos, y ves los fallos al final. En hablar y escribir te puntúas tú, comparando con un ejemplo.</T>
            <T>{exam.about}</T>
          </View>
          {official}
        </Column>
      </ScrollView>
    );
  }

  if (step === items.length) {
    const { parts, weakest } = gradeExam(items, points);
    const ok = weakest >= EXAM_PASS;
    const after = LEVELS[LEVELS.indexOf(level) + 1];
    const wrong = items.flatMap((x, i) => ('q' in x && !points[i] ? [{ x, pick: picks[i] }] : []));
    return (
      <ScrollView ref={scroll} contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        <View style={{ backgroundColor: ok ? '#BFE8CF' : '#FFC4CF', paddingTop: insets.top + 28, paddingBottom: 26 }}>
          <Column style={{ gap: 14 }}>
            <T heading bold size={34}>{ok ? `¡Aprobado! ${level} superado` : 'Todavía no, pero ya sabes qué repasar'}</T>
            {parts.map((p) => (
              <View key={p.id} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <T medium size={18}>{p.title}</T>
                <T medium size={18} color={p.score >= EXAM_PASS ? '#0B5A3A' : '#9A1F18'}>{Math.round(p.score * 100)} % · {p.score >= EXAM_PASS ? 'bien' : 'a repasar'}</T>
              </View>
            ))}
            <Button tone="white" label={ok && after ? 'Volver al curso' : 'Volver'} onPress={() => leave()} />
            <TextLink color={C.ink} label="Repetir el simulacro" onPress={start} />
          </Column>
        </View>
        <Column style={{ gap: 28, paddingTop: 24 }}>
          {wrong.length > 0 && (
            <View style={{ gap: 18 }}>
              <T heading bold size={22}>Tus fallos</T>
              {wrong.map(({ x, pick }, i) => (
                <View key={i} style={{ gap: 4, borderBottomWidth: 1, borderColor: C.line, paddingBottom: 16 }}>
                  {x.part === 'escuchar' && <T size={15} color={C.soft} lang="nl">{x.text}</T>}
                  <T bold>{x.q.ask}</T>
                  <T color={C.bad}>Tu respuesta: {pick}</T>
                  <T medium color={C.ok}>Correcta: {x.q.options[0]}</T>
                  <T>{x.q.why}</T>
                </View>
              ))}
            </View>
          )}
          <T color={C.soft}>Es una orientación: solo el examen oficial certifica tu nivel.</T>
          {official}
        </Column>
      </ScrollView>
    );
  }

  const item = items[step];
  const part = items.filter((x) => x.part === item.part);
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, paddingTop: insets.top }}>
      <Column style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, paddingLeft: 10 }}>
        <IconButton name="close" label="Salir del examen" onPress={() => leave()} />
        <View accessibilityRole="progressbar" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={step} style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: C.mist, overflow: 'hidden' }}>
          <View style={{ height: 10, backgroundColor: C.delft, width: `${(step / items.length) * 100}%` }} />
        </View>
      </Column>
      <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingVertical: 14, paddingBottom: insets.bottom + 28 }}>
        <Column style={{ gap: 18 }}>
          <T medium color={C.soft}>{PARTS.find((p) => p.id === item.part)!.title} · {part.indexOf(item) + 1} de {part.length}</T>
          {'q' in item ? (
            <>
              {item.part === 'leer' && (
                <View style={{ backgroundColor: '#FFF4DC', borderRadius: 14, padding: 18, gap: 8 }}>
                  <T bold size={18} lang="nl">{item.title}</T>
                  <T size={17} lang="nl">{item.text}</T>
                </View>
              )}
              {item.part === 'escuchar' && (
                <View style={{ gap: 6 }}>
                  <PlayButtons text={item.text} rate={rate} />
                  {readIt ? <T size={17} lang="nl">{item.text}</T>
                    : <View style={{ alignItems: 'flex-start', marginLeft: -8 }}><TextLink label={quiet ? 'No puedo escuchar: leer el texto' : 'No puedo escuchar: leerlo'} onPress={() => setReadIt(true)} /></View>}
                </View>
              )}
              <T heading bold size={22}>{item.q.ask}</T>
              <View style={{ gap: 10 }}>
                {item.options.map((x) => (
                  <Pressable key={x} accessibilityRole="button" onPress={() => next(x === item.q.options[0] ? 1 : 0, x)}
                    style={({ pressed }) => [{ minHeight: 58, justifyContent: 'center', borderRadius: 14, borderWidth: 2, borderColor: C.line, paddingHorizontal: 18, paddingVertical: 12 }, pressed && { backgroundColor: C.mist }]}>
                    <T size={18}>{x}</T>
                  </Pressable>
                ))}
              </View>
            </>
          ) : (
            <OpenAnswer key={step} open={item.open} spoken={item.part === 'hablar'} rate={rate} onMark={(p) => next(p)} />
          )}
        </Column>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
