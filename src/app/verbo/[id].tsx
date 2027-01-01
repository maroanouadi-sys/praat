import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlayButtons } from '../../components/SpeakPad';
import { Button, Column, IconButton, Read, T } from '../../components/ui';
import { VERBS } from '../../data/verbs';
import { chief, explain, extra, imperative, nameOf, spoken, tenses, WHO } from '../../data/engine';
import { info } from '../../data/info';
import { leave } from '../../lib/nav';
import { useProgress } from '../../lib/progress';
import { hush, say } from '../../lib/speech';
import { C, MAX } from '../../lib/theme';

/** Lo que se dice: sin «(m.)» ni las personas alternativas. */
const spokenRow = (r: { who: string; form: string }) => `${r.who.split(' /')[0].replace(/ ?\(.*\)/, '')} ${r.form}`.trim();

export default function Verbo() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { rate } = useProgress();
  const { width } = useWindowDimensions();
  /** Letras que caben en media columna. Una forma más larga se partiría: entonces, una por línea. */
  const fits = ((Math.min(width, MAX) - 40) / 2 - 28) / 9.6;
  const v = VERBS.find((x) => x.id === id);
  const back = () => leave('/verbos');
  useEffect(() => () => hush(), []);

  if (!v) {
    return (
      <Column style={{ flex: 1, justifyContent: 'center', gap: 16 }}>
        <T heading bold size={26} center>Ese verbo no está en la lista</T>
        <Button label="Volver" onPress={back} />
      </Column>
    );
  }

  const regular = v.kind === 'regular';
  const order = imperative(v);
  const same = v.pattern && !['único', 'modal', 'mixto'].includes(v.pattern) ? VERBS.filter((x) => x.pattern === v.pattern && x.id !== v.id).slice(0, 12) : [];

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
      <View style={{ backgroundColor: C.head, paddingTop: insets.top + 8, paddingBottom: 22 }}>
        <Column style={{ gap: 12 }}>
          <View style={{ marginLeft: -10 }}><IconButton name="arrow-back" label="Volver" onPress={back} /></View>
          <T heading bold size={40} lang="nl">{nameOf(v)}</T>
          <Read text={nameOf(v)} size={19} />
          <T size={19}>{v.es} · {v.level}</T>
          <PlayButtons light text={spoken(v)} rate={rate} />
        </Column>
      </View>
      <Column style={{ paddingTop: 20, gap: 20 }}>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Fact label={`En ${info.name}`} value={regular ? 'Regular' : v.kind === 'modal' ? 'Modal, irregular' : 'Irregular'} good={regular} />
          <Fact label="En español" value={v.spanish.irregular ? 'Irregular' : 'Regular'} good={!v.spanish.irregular} />
        </View>
        <T>
          {explain(v)}
        </T>
        {v.note && <View style={{ backgroundColor: '#FFE9D9', borderRadius: 14, padding: 16 }}><T>{v.note}</T></View>}

        {tenses(v).map((t) => (
          <View key={t.id} style={{ gap: 8 }}>
            <View>
              <T heading bold size={20}>{t.es}</T>
              <T size={15} color={C.soft}>{t.nl} · {/á( |$)/.test(v.spanish.fut) ? '' : 'yo: '}{t.spanish}</T>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', borderRadius: 14, backgroundColor: C.mist, paddingVertical: 8 }}>
              {t.rows.map((r, i) => (
                <Pressable key={i} accessibilityRole="button" accessibilityLabel={`Escuchar: ${r.who} ${r.form}`} onPress={() => say(spokenRow(r), rate)}
                  style={{ width: t.rows.some((x) => x.form.split(' ').some((w) => w.length > fits)) ? '100%' : '50%', paddingHorizontal: 14, paddingVertical: 7 }}>
                  <T size={14} color={C.soft} lang="nl">{r.who} · {WHO[r.who]}</T>
                  <T medium size={17} lang="nl">{r.form}</T>
                  <Read text={spokenRow(r)} size={14} />
                </Pressable>
              ))}
            </View>
          </View>
        ))}
        {extra(v) && <T color={C.soft}>{extra(v)}</T>}
        {order && <T>Imperativo: <T bold lang="nl">{order}!</T></T>}
        {same.length > 0 && (
          <View style={{ gap: 8 }}>
            <T heading bold size={20}>Siguen el mismo patrón</T>
            {same.map((x) => (
              <Pressable key={x.id} accessibilityRole="button" onPress={() => router.push(`/verbo/${x.id}`)} style={{ minHeight: 44, justifyContent: 'center' }}>
                <T lang="nl"><T medium color={C.delft}>{nameOf(x)}</T> · {chief(x)} · {x.es}</T>
              </Pressable>
            ))}
          </View>
        )}
      </Column>
    </ScrollView>
  );
}

function Fact({ label, value, good }: { label: string; value: string; good: boolean }) {
  return (
    <View style={{ flex: 1, borderRadius: 14, padding: 14, backgroundColor: good ? C.okBg : C.almostBg }}>
      <T size={14}>{label}</T>
      <T bold size={18} color={good ? C.ok : C.almost}>{value}</T>
    </View>
  );
}
