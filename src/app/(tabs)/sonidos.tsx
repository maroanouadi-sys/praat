import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlayButtons, SpeakPad } from '../../components/SpeakPad';
import { Column, T } from '../../components/ui';
import { SOUNDS } from '../../data/sounds';
import { useProgress } from '../../lib/progress';
import { say } from '../../lib/speech';
import { C } from '../../lib/theme';

export default function Sonidos() {
  const insets = useSafeAreaInsets();
  const { rate } = useProgress();
  const [soundId, setSoundId] = useState(SOUNDS[1].id);
  const [wordIndex, setWordIndex] = useState(0);
  const sound = SOUNDS.find((x) => x.id === soundId)!;
  const word = sound.words[wordIndex];

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={{ backgroundColor: '#A9DBF0', paddingTop: insets.top + 20, paddingBottom: 22 }}>
        <Column style={{ gap: 16 }}>
          <T heading bold size={34}>Los sonidos difíciles</T>
          <View style={s.grid}>
            {SOUNDS.map((x) => {
              const on = x.id === soundId;
              return (
                <Pressable
                  key={x.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${x.letters}. ${x.name}`}
                  accessibilityState={{ selected: on }}
                  onPress={() => {
                    setSoundId(x.id);
                    setWordIndex(0);
                  }}
                  style={[s.tile, on && { backgroundColor: C.delft }]}>
                  <T bold center size={x.letters.length > 7 ? 15 : 21} color={on ? C.paper : C.ink} lang="nl">{x.letters}</T>
                </Pressable>
              );
            })}
          </View>
        </Column>
      </View>

      <Column style={{ gap: 18, paddingTop: 24 }}>
        <View style={{ gap: 6 }}>
          <T heading bold size={24}>{sound.name}</T>
          <T>{sound.how}</T>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {sound.words.map((w, i) => (
            <Pressable
              key={w.nl}
              accessibilityRole="button"
              accessibilityState={{ selected: i === wordIndex }}
              onPress={() => {
                setWordIndex(i);
                say(w.nl, rate);
              }}
              style={[s.word, i === wordIndex && { borderColor: C.delft, backgroundColor: C.mist }]}>
              <T medium lang="nl">{w.nl}</T>
            </Pressable>
          ))}
        </View>
        <View style={{ alignItems: 'center', gap: 6 }}>
          <T bold size={40} lang="nl">{word.nl}</T>
          <T color={C.soft}>{word.pron} · {word.es}</T>
        </View>
        <View style={{ alignItems: 'center' }}>
          <PlayButtons text={word.nl} rate={rate} />
        </View>
        <SpeakPad key={word.nl} target={word.nl} onResult={() => {}} />
      </Column>
    </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { flexGrow: 1, flexBasis: '30%', minHeight: 56, paddingHorizontal: 6, paddingVertical: 6, borderRadius: 12, backgroundColor: C.paper, alignItems: 'center', justifyContent: 'center' },
  word: { minHeight: 46, borderRadius: 23, borderWidth: 2, borderColor: C.line, paddingHorizontal: 18, justifyContent: 'center' },
});
