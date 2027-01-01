import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';

import type { Topic } from '../data/grammar';
import { info } from '../data/info';
import { say } from '../lib/speech';
import { C } from '../lib/theme';
import { Read, T } from './ui';

/** Ficha español ↔ neerlandés; se abre para ver la regla, ejemplos y el error típico. */
export function TopicCard({ topic, rate }: { topic: Topic; rate: number }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ borderBottomWidth: 1, borderColor: C.line }}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${topic.title}, nivel ${topic.level}`} accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)} style={{ paddingVertical: 16, gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <T bold size={19} style={{ flex: 1 }}>{topic.title}</T>
          <T medium size={14} color={C.soft}>{topic.level}</T>
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={C.soft} />
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Side label="Español" text={topic.es} bg="#FFE9D9" />
          <Side label={info.Name} text={topic.nl} bg={C.mist} strong />
        </View>
      </Pressable>
      {open && (
        <View style={{ gap: 14, paddingBottom: 20 }}>
          <T>{topic.how}</T>
          {topic.examples.map((e) => (
            <Pressable key={e.es + e.nl} accessibilityRole="button" accessibilityLabel={`Escuchar: ${e.nl}`} onPress={() => say(e.nl, rate)} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <Ionicons name="volume-high" size={22} color={C.delft} />
              <View style={{ flex: 1 }}>
                <T medium size={17} color={C.delft} lang="nl">{e.nl}</T>
                <Read text={e.nl} />
                <T size={15} color={C.soft}>{e.es}</T>
              </View>
            </Pressable>
          ))}
          {topic.mistake && (
            <View style={{ gap: 4, borderRadius: 14, padding: 14, backgroundColor: C.almostBg }}>
              <T medium size={15}>Error típico al pensar en español</T>
              <T color={C.bad} style={{ textDecorationLine: 'line-through' }}>{topic.mistake.wrong}</T>
              <T medium color={C.ok} lang="nl">{topic.mistake.right}</T>
              <Read text={topic.mistake.right} />
              <T size={15}>{topic.mistake.es}</T>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

function Side({ label, text, bg, strong }: { label: string; text: string; bg: string; strong?: boolean }) {
  const { width } = useWindowDimensions();
  // En pantallas estrechas, una palabra larga se partiría en dos líneas.
  const small = width < 380 && /\S{11}/.test(text);
  return (
    <View style={{ flex: 1, backgroundColor: bg, borderRadius: 12, padding: 12, gap: 2 }}>
      <T size={13} color={C.soft}>{label}</T>
      <T size={small ? 14 : 16} medium={!strong} bold={strong} color={strong ? C.delft : C.ink}>{text}</T>
    </View>
  );
}
