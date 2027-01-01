import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import type { Lesson } from '../data/course';
import type { Level } from '../lib/levels';
import { say } from '../lib/speech';
import { C } from '../lib/theme';
import { Read, T } from './ui';

/** Un tema de vocabulario: se despliega y cada palabra se puede escuchar. */
export function ThemeWords({ lesson, level, rate, forceOpen }: { lesson: Lesson; level: Level; rate: number; forceOpen: boolean }) {
  const [toggled, setOpen] = useState(false);
  const open = toggled || forceOpen;
  return (
    <View style={{ borderBottomWidth: 1, borderColor: C.line }}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${lesson.title}, nivel ${level}`} accessibilityState={{ expanded: open }} onPress={() => setOpen(!toggled)}
        style={{ paddingVertical: 14, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <T bold size={19} style={{ flex: 1 }}>{lesson.title}</T>
        <T medium size={14} color={C.soft}>{level}</T>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={C.soft} />
      </Pressable>
      {open && (
        <View style={{ paddingBottom: 14 }}>
          {lesson.phrases.map((w) => (
            <Pressable key={w.id} accessibilityRole="button" accessibilityLabel={`Escuchar: ${w.nl}, ${w.es}`} onPress={() => say(w.nl, rate)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, paddingVertical: 6 }}>
              <Ionicons name="volume-high" size={20} color={C.delft} />
              <View style={{ flex: 1 }}>
                <T><T medium color={C.delft} lang="nl">{w.nl}</T>  {w.es}</T>
                <Read text={w.nl} />
                {!!w.tip && <T size={14} color={C.soft}>{w.tip}</T>}
              </View>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}
