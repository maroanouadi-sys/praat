import { useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Column, Creature, Pic, T } from '../../components/ui';
import { CLASSES, ORDER } from '../../data/classes';
import { STAGES } from '../../lib/quiz';
import { useSave } from '../../lib/save';
import { say } from '../../lib/speech';
import { C } from '../../lib/theme';

const ALL = STAGES.flatMap((s) => s.words.map((w) => ({ ...w, stage: s.id })));

/** Letra más pequeña para las palabras largas, que no se pueden partir. */
const fit = (s: string) => { const n = Math.max(...s.split(' ').map((x) => x.length)); return n > 12 ? 11.5 : n > 10 ? 14 : n > 9 ? 16 : 17; };

export default function Words() {
  const inset = useSafeAreaInsets();
  const { width, fontScale } = useWindowDimensions();
  // En pantallas estrechas o con la letra grande, dos por fila: «strawberry» no cabe en tres.
  const card = width / Math.min(fontScale, 1.3) < 350 ? '47%' : '31%';
  const { save } = useSave();
  const [open, setOpen] = useState<string[]>([]);
  const mine = ALL.filter((w) => save.stars[w.stage]);
  return (
    <ScrollView style={{ backgroundColor: C.paper }} contentContainerStyle={{ paddingTop: inset.top + 14, paddingBottom: 24 }}>
      <Column style={{ gap: 18 }}>
        <View><T heading bold size={34}>Mis palabras</T><T color={C.soft}>{mine.length} de {ALL.length}. Toca una carta para oírla y darle la vuelta.</T></View>
        {!mine.length && (
          <View style={{ alignItems: 'center', gap: 10, paddingTop: 24 }}>
            <Creature c="n" size={150} />
            <T medium size={18} center>Termina tu primera etapa y aquí aparecerán tus cartas.</T>
          </View>
        )}
        {ORDER.map((c) => {
          const words = mine.filter((w) => w.c === c);
          return !!words.length && (
            <View key={c} style={{ gap: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Creature c={c} size={48} /><T heading bold size={21} style={{ flex: 1 }}>{CLASSES[c].many}: {words.length}</T>
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
                {words.map((w) => {
                  const id = w.stage + w.en;
                  const up = open.includes(id);
                  return (
                    <Pressable key={id} accessibilityRole="button" accessibilityLabel={up ? `${w.en}: ${w.es}` : w.en}
                      onPress={() => { say(w.en, save.slow); setOpen(up ? open.filter((x) => x !== id) : [...open, id]); }}
                      style={{ width: card, minHeight: 100, borderRadius: 16, backgroundColor: up ? C.mist : CLASSES[c].color, alignItems: 'center', justifyContent: 'center', paddingVertical: 6, paddingHorizontal: 3, gap: 2 }}>
                      {!up && <Pic pic={w.pic} size={34} />}
                      <T fixed bold size={fit(up ? w.es : w.en)} center en={!up} style={{ lineHeight: 20 }}>{up ? w.es : w.en}</T>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          );
        })}
      </Column>
    </ScrollView>
  );
}
