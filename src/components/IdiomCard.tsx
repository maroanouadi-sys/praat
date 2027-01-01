import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import type { Idiom } from '../data/idioms';
import { say } from '../lib/speech';
import { C } from '../lib/theme';
import { Read, T } from './ui';

export function IdiomCard({ idiom, rate }: { idiom: Idiom; rate: number }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ borderBottomWidth: 1, borderColor: C.line }}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${idiom.nl}. ${idiom.es}`} accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)}
        style={{ paddingVertical: 14, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <T bold size={18} color={C.delft} lang="nl">{idiom.nl}</T>
          <T>{idiom.es}</T>
        </View>
        <T medium size={14} color={C.soft}>{idiom.level}</T>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={C.soft} />
      </Pressable>
      {open && (
        <View style={{ gap: 12, paddingBottom: 18 }}>
          <T color={C.soft}>Palabra por palabra: «{idiom.literal}»</T>
          <T>{idiom.use}</T>
          {[{ nl: idiom.nl, es: idiom.es }, idiom.example].map((e) => (
            <Pressable key={e.nl} accessibilityRole="button" accessibilityLabel={`Escuchar: ${e.nl}`} onPress={() => say(e.nl, rate)} style={{ flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: 44 }}>
              <Ionicons name="volume-high" size={22} color={C.delft} />
              <View style={{ flex: 1 }}>
                <T medium size={17} lang="nl">{e.nl}</T>
                <Read text={e.nl} />
                <T size={15} color={C.soft}>{e.es}</T>
              </View>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}
