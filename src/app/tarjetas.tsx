import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { info } from '../data/info';
import { Chips } from '../components/Chips';
import { Button, Column, IconButton, T, TextLink } from '../components/ui';
import { COURSE, type Phrase } from '../data/course';
import { LEVELS, type Level } from '../lib/levels';
import { leave, toStart } from '../lib/nav';
import { useProgress } from '../lib/progress';
import { hush, say } from '../lib/speech';
import { isLearned } from '../lib/srs';
import { C, MAX } from '../lib/theme';

const ALL = COURSE.flatMap((u) => u.lessons.flatMap((l) => l.phrases.map((phrase) => ({ phrase, level: u.level, word: !!l.words }))));
const TINT: Record<Level, string> = { A0: '#FFE0C7', A1: '#D5EEF8', A2: '#FFDDE3', B1: '#D6DFF7', B2: '#E9DFF8' };
type Kind = 'todo' | 'palabras' | 'frases';

/** Colección de lo aprendido. Cada tarjeta se gira al tocarla. */
export default function Tarjetas() {
  const insets = useSafeAreaInsets();
  const { cards, rate, quiet } = useProgress();
  const [level, setLevel] = useState<Level | 'todo'>('todo');
  const [kind, setKind] = useState<Kind>('todo');
  const [spanishFirst, setSpanishFirst] = useState(false);
  useEffect(() => () => hush(), []);
  const learned = useMemo(() => ALL.filter((x) => isLearned(cards[x.phrase.id])), [cards]);
  const list = learned.filter((x) => (level === 'todo' || x.level === level) && (kind === 'todo' || x.word === (kind === 'palabras')));

  return (
    <FlatList
      data={list}
      numColumns={2}
      keyExtractor={(x) => x.phrase.id}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
      columnWrapperStyle={{ gap: 12, paddingHorizontal: 20, marginBottom: 12, width: '100%', maxWidth: MAX, alignSelf: 'center' }}
      ListHeaderComponent={
        <View style={{ marginBottom: 18 }}>
          <View style={{ backgroundColor: '#FFC4CF', paddingTop: insets.top + 8, paddingBottom: 22 }}>
            <Column style={{ gap: 12 }}>
              <View style={{ marginLeft: -10 }}><IconButton name="close" label="Salir" onPress={() => leave('/repaso')} /></View>
              <T heading bold size={34}>Mis tarjetas</T>
              <T>{learned.length} de {ALL.length} aprendidas. Toca una para girarla. Si fallas una en el repaso, sale de aquí hasta que la recuperes.</T>
            </Column>
          </View>
          <Column style={{ gap: 12, paddingTop: 16 }}>
            <Chips stretch value={level} onChange={setLevel} options={[{ value: 'todo', label: 'Todo' }, ...LEVELS.map((l) => ({ value: l, label: l }))]} />
            <Chips value={kind} onChange={setKind} options={[{ value: 'todo', label: 'Todas' }, { value: 'palabras', label: 'Palabras' }, { value: 'frases', label: 'Frases' }]} />
            <View style={{ alignItems: 'flex-start', marginLeft: -8 }}>
              <TextLink label={spanishFirst ? `Ver primero el ${info.name}` : 'Ver primero el español'} onPress={() => setSpanishFirst(!spanishFirst)} />
            </View>
          </Column>
        </View>
      }
      ListEmptyComponent={
        <Column style={{ gap: 16 }}>
          <T>{learned.length ? 'Aquí no hay tarjetas todavía. Prueba con otro nivel.' : 'Haz una lección: lo que aciertes aparecerá aquí.'}</T>
          {!learned.length && <Button label="Ir al curso" onPress={toStart} />}
        </Column>
      }
      renderItem={({ item }) => <Card key={`${item.phrase.id}${spanishFirst}`} phrase={item.phrase} level={item.level} spanishFirst={spanishFirst} onSay={() => say(item.phrase.nl, rate)} auto={!quiet} />}
    />
  );
}

function Card({ phrase, level, spanishFirst, onSay, auto }: { phrase: Phrase; level: Level; spanishFirst: boolean; onSay: () => void; auto: boolean }) {
  const [turned, setTurned] = useState(false);
  const front = turned === spanishFirst;
  const text = front ? phrase.nl : phrase.es;
  const { width } = useWindowDimensions();
  // Una palabra larga se encoge hasta caber en la tarjeta: si no, se partiría en dos líneas.
  const longest = Math.max(...text.split(/[\s-]/).map((w) => w.length));
  const room = (Math.min(width, MAX) - 52) / 2 - 28;
  const size = Math.min(text.length > 28 ? 15 : 18, Math.max(13, Math.floor(room / (longest * 0.66))));
  const turn = () => {
    setTurned(!turned);
    if (!front && auto) onSay();
  };
  return (
    <View style={{ flex: 1, maxWidth: '50%', minHeight: 140, borderRadius: 18, backgroundColor: front ? C.delft : TINT[level] }}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${text}. Girar tarjeta`} onPress={turn} style={{ flex: 1, padding: 14, paddingBottom: 48, justifyContent: 'center' }}>
        <T medium center size={size} color={front ? C.paper : C.ink} lang={front ? 'nl' : undefined}>{text}</T>
      </Pressable>
      <View pointerEvents="box-none" style={{ position: 'absolute', left: 14, right: 4, bottom: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <T size={14} medium color={front ? '#D8E1F7' : C.soft}>{level}</T>
        <Pressable accessibilityRole="button" accessibilityLabel={`Escuchar ${phrase.nl}`} onPress={onSay} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="volume-high" size={20} color={front ? C.paper : C.delft} />
        </Pressable>
      </View>
    </View>
  );
}
