import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chips } from '../../components/Chips';
import { HEALTH_TEXT } from '../../lib/vault';
import { House } from '../../components/House';
import { Button, Column, T, TextLink } from '../../components/ui';
import { COURSE } from '../../data/course';
import { info } from '../../data/info';
import { INTRO } from '../../data/intro';
import { EXAM_PASS } from '../../lib/exam';
import { useBrain } from '../../lib/brain';
import { LEVEL_INFO } from '../../lib/level-info';
import { LEVELS } from '../../lib/levels';
import { useProgress } from '../../lib/progress';
import { streak } from '../../lib/srs';
import { C, MAX } from '../../lib/theme';

/** El cielo avanza con el nivel: amanecer, mañana, tarde, noche y un nuevo amanecer. */
const SKIES = {
  A0: { bg: C.a0, fg: C.ink },
  A1: { bg: C.a1, fg: C.ink },
  A2: { bg: C.a2, fg: C.ink },
  B1: { bg: C.deep, fg: C.paper },
  B2: { bg: C.b2, fg: C.ink },
};

export default function Curso() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { done, days, exams, intro, level, setLevel, health } = useProgress();
  const brain = useBrain();
  const units = COURSE.filter((u) => u.level === level);
  const lessons = units.flatMap((u) => u.lessons);
  const next = lessons.find((l) => !(l.id in done));
  const count = lessons.filter((l) => l.id in done).length;
  const left = lessons.length - count;
  const run = streak(days, new Date());
  const house = Math.min((Math.min(width, MAX) - 40 - 16) / 3, 130);
  const sky = SKIES[level];
  const welcome = level === 'A0' && INTRO.some((c) => !intro.includes(c.id));
  const passed = (exams[level] ?? 0) >= EXAM_PASS;
  const after = LEVELS[LEVELS.indexOf(level) + 1];

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, backgroundColor: C.delft }}>
      {units.map((unit, u) => (
        <View key={unit.id} style={{ backgroundColor: sky.bg, paddingTop: u === 0 ? insets.top + 20 : 28 }}>
          <Column style={{ gap: 14 }}>
            {u === 0 && (
              <View style={{ gap: 14, marginBottom: 14 }}>
                <Chips stretch value={level} onChange={setLevel} options={LEVELS.map((l) => ({ value: l, label: l }))} />
                <T heading bold size={34} color={sky.fg}>{LEVEL_INFO[level].name}</T>
                <T color={sky.fg}>
                  {count} de {lessons.length} lecciones{run > 0 ? ` · ${run} ${run === 1 ? 'día seguido' : 'días seguidos'}` : ''}
                </T>
                {health !== 'bien' && <View accessibilityLiveRegion="polite" style={{ backgroundColor: C.paper, borderRadius: 18, padding: 18 }}><T>{HEALTH_TEXT[health]}</T></View>}
                {welcome && (
                  <View style={{ backgroundColor: C.paper, borderRadius: 18, padding: 18, gap: 10 }}>
                    <T heading bold size={22}>{intro.length ? 'Sigue tu primer viaje' : `¿Nunca has visto el ${info.name}?`}</T>
                    <T>{intro.length ? `Llevas ${intro.length} de ${INTRO.length} paradas.` : `Empieza aquí: ${INTRO.length} paradas cortas para perderle el miedo antes de la primera lección.`}</T>
                    <Button icon="train" label={intro.length ? 'Seguir el viaje' : 'Empezar desde cero'} onPress={() => router.push('/intro')} />
                  </View>
                )}
                {next ? (
                  <Button tone="white" icon="mic" label={`${count ? 'Seguir' : 'Empezar'}: ${next.title}`} onPress={() => router.push(`/leccion/${next.id}`)} />
                ) : !passed ? (
                  <Button tone="white" icon="school" label={`Hacer el examen de ${level}`} onPress={() => router.push(`/examen/${level}`)} />
                ) : after ? (
                  <Button tone="white" icon="arrow-forward" label={`Pasar a ${after}`} onPress={() => setLevel(after)} />
                ) : (
                  <Button tone="white" icon="refresh" label="Ir al repaso" onPress={() => router.navigate('/repaso')} />
                )}
                <Button tone="white" icon="extension-puzzle" label="Construir frases" onPress={() => router.push('/leccion/bloques')} />
                {brain && <Button tone="white" icon="chatbubbles" label="Hablar con la IA" onPress={() => router.push('/conversar')} />}
              </View>
            )}
            <T heading bold size={22} color={sky.fg}>{unit.title}</T>
            <View style={s.street}>
              {unit.lessons.map((l, i) => (
                <Pressable
                  key={l.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${l.title}. ${l.goal}. ${l.id in done ? 'Completada' : 'Pendiente'}`}
                  onPress={() => router.push(`/leccion/${l.id}`)}
                  style={({ pressed }) => [{ width: house }, pressed && { transform: [{ translateY: -4 }] }]}>
                  <House index={COURSE.indexOf(unit) * 3 + i} lit={l.id in done} width={house} />
                </Pressable>
              ))}
            </View>
          </Column>
          <View style={s.quay} />
          <View style={s.water}>
            <Column style={[s.street, { alignItems: 'flex-start' }]}>
              {unit.lessons.map((l) => (
                <T key={l.id} center medium size={house < 95 && /\S{12}/.test(l.title) ? 12 : 14} color={C.paper} style={{ width: house + 6, marginHorizontal: -3 }}>{l.title}</T>
              ))}
            </Column>
          </View>
        </View>
      ))}
      <Column style={{ paddingTop: 18 }}>
        <View style={{ backgroundColor: C.paper, borderRadius: 18, padding: 20, gap: 12 }}>
          <T heading bold size={22}>Examen de {level}</T>
          <T>
            {passed ? 'Simulacro aprobado. Puedes repetirlo cuando quieras.'
              : next ? `Para el final del nivel: ${left === 1 ? 'te falta 1 lección' : `te faltan ${left} lecciones`}. Si ya sabes ${level}, puedes hacerlo ahora.`
              : 'Has terminado las lecciones. Comprueba lo que sabes: leer, escuchar, hablar y escribir.'}
          </T>
          <Button tone={next || passed ? 'quiet' : 'main'} icon="school" label={level === 'A0' ? 'Ver el examen' : 'Simulacro y exámenes oficiales'} onPress={() => router.push(`/examen/${level}`)} />
        </View>
      </Column>
      <Column style={{ gap: 8, paddingTop: 22, paddingBottom: 28 }}>
        <T heading bold size={22} color={C.paper}>Al terminar {level} podrás</T>
        {LEVEL_INFO[level].can.map((c) => <T key={c} color={C.paper}>{c}</T>)}
        {(level === 'B1' || level === 'B2') && <T size={15} color="#D8E1F7">Esto es una base de {level}. Para el examen oficial necesitarás además leer, escribir y mucha conversación.</T>}
        <View style={{ alignItems: 'flex-start', marginLeft: -8 }}>
          {INTRO.length > 0 && !welcome && <TextLink color={C.paper} label="Repasar la introducción" onPress={() => router.push('/intro')} />}
          <TextLink color={C.paper} label="¿No sabes tu nivel? Haz la prueba" onPress={() => router.push('/nivel')} />
        </View>
      </Column>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  street: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  quay: { height: 7, backgroundColor: '#C9CEDA' },
  water: { backgroundColor: C.delft, paddingTop: 12, paddingBottom: 16 },
});
