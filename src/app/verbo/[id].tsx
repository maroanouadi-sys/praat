import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlayButtons } from '../../components/SpeakPad';
import { Button, Column, IconButton, T } from '../../components/ui';
import { VERBS } from '../../data/verbs';
import { imperative, isKofschip, nameOf, tenses } from '../../lib/conjugate';
import { useProgress } from '../../lib/progress';
import { say } from '../../lib/speech';
import { C } from '../../lib/theme';

const WHO: Record<string, string> = { ik: 'yo', jij: 'tú', 'hij / zij': 'él / ella', wij: 'nosotros', jullie: 'vosotros', zij: 'ellos', het: 'impersonal' };
const AUX = { hebben: 'hebben', zijn: 'zijn', beide: 'hebben o zijn' };

export default function Verbo() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { rate } = useProgress();
  const v = VERBS.find((x) => x.id === id);
  const leave = () => (router.canGoBack() ? router.back() : router.replace('/verbos'));

  if (!v) {
    return (
      <Column style={{ flex: 1, justifyContent: 'center', gap: 16 }}>
        <T heading bold size={26} center>Ese verbo no está en la lista</T>
        <Button label="Volver" onPress={leave} />
      </Column>
    );
  }

  const regular = v.kind === 'regular';
  const base = v.inf.slice(v.prefix.length);
  const root = base.replace(/en$/, '');
  const order = imperative(v);
  const same = v.pattern && !['único', 'modal', 'mixto'].includes(v.pattern) ? VERBS.filter((x) => x.pattern === v.pattern && x.id !== v.id) : [];

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
      <View style={{ backgroundColor: '#FFD88A', paddingTop: insets.top + 8, paddingBottom: 22 }}>
        <Column style={{ gap: 12 }}>
          <View style={{ marginLeft: -10 }}><IconButton name="arrow-back" label="Volver" onPress={leave} /></View>
          <T heading bold size={40} lang="nl">{nameOf(v)}</T>
          <T size={19}>{v.es} · {v.level}</T>
          <PlayButtons light text={`${nameOf(v)}. ${v.pastSg}. ${v.part}`} rate={rate} />
        </Column>
      </View>
      <Column style={{ paddingTop: 20, gap: 20 }}>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Fact label="En neerlandés" value={regular ? 'Regular' : v.kind === 'modal' ? 'Modal, irregular' : 'Irregular'} good={regular} />
          <Fact label="En español" value={v.spanish.irregular ? 'Irregular' : 'Regular'} good={!v.spanish.irregular} />
        </View>
        <T>
          {regular
            ? `Raíz «${root}-»: ${isKofschip(base) ? 'acaba en consonante de ’t kofschip, así que lleva t.' : 'no acaba en consonante de ’t kofschip, así que lleva d.'}`
            : v.kind === 'mixto' ? 'Mezcla formas regulares e irregulares.'
            : v.kind === 'modal' ? 'Se usa con otro infinitivo al final de la frase.'
            : v.pattern === 'único' ? 'No sigue un patrón: apréndelo de memoria.'
            : `Patrón: ${v.pattern}.`}
          {` Auxiliar: ${AUX[v.aux]}.`}{v.impersonal ? ' Solo se usa en tercera persona.' : ''}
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
                <Pressable key={i} accessibilityRole="button" accessibilityLabel={`Escuchar: ${r.who} ${r.form}`} onPress={() => say(`${r.who.split(' /')[0]} ${r.form}`, rate)}
                  style={{ width: '50%', paddingHorizontal: 14, paddingVertical: 7 }}>
                  <T size={14} color={C.soft} lang="nl">{r.who} · {WHO[r.who]}</T>
                  <T medium size={17} lang="nl">{r.form}</T>
                </Pressable>
              ))}
            </View>
          </View>
        ))}
        {v.kind === 'modal' && <T color={C.soft}>Con otro verbo, el perfectum usa dos infinitivos: «ik heb {v.inf} werken».</T>}
        {order && <T>Imperativo: <T bold lang="nl">{order}!</T></T>}
        {same.length > 0 && (
          <View style={{ gap: 8 }}>
            <T heading bold size={20}>Siguen el mismo patrón</T>
            {same.map((x) => (
              <Pressable key={x.id} accessibilityRole="button" onPress={() => router.push(`/verbo/${x.id}`)} style={{ minHeight: 44, justifyContent: 'center' }}>
                <T lang="nl"><T medium color={C.delft}>{nameOf(x)}</T>, {x.pastSg}, {x.part} · {x.es}</T>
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
