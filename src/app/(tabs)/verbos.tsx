import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { memo, useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chips } from '../../components/Chips';
import { TopicCard } from '../../components/TopicCard';
import { Button, Column, T } from '../../components/ui';
import { STRUCTURES, TENSES } from '../../data/grammar';
import { VERBS } from '../../data/verbs';
import { nameOf, type Verb } from '../../lib/conjugate';
import { LEVELS, VERB_LEVELS, type VerbLevel } from '../../lib/levels';
import { useProgress } from '../../lib/progress';
import { findVerbs, type Filter } from '../../lib/search';
import { C, F } from '../../lib/theme';

type Tab = 'tiempos' | 'verbos' | 'estructuras';
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'todos', label: 'Todos' }, { value: 'regular', label: 'Regulares' }, { value: 'irregular', label: 'Irregulares' },
  { value: 'modal', label: 'Modales' }, { value: 'separable', label: 'Separables' }, { value: 'reflexivo', label: 'Reflexivos' }, { value: 'zijn', label: 'Con zijn' },
];
const ABOUT: Record<Filter, string> = {
  todos: 'Busca en español o en neerlandés, también por una forma conjugada: «ging», «gegeten».',
  regular: 'Raíz + te o de, y ge- + raíz + t o d. Llevan t si el infinitivo sin -en acaba en una consonante de ’t kofschip (t, k, f, s, ch, p). Si no, d.',
  irregular: 'Cambian la vocal, y el participio suele acabar en -en. Muchos siguen un patrón: schrijven, schreef, geschreven.',
  modal: 'Llevan otro verbo en infinitivo al final, sin «te». Ik y hij tienen la misma forma.',
  separable: 'El prefijo se va al final: opbellen, ik bel je op. En el participio, «ge» queda en medio.',
  reflexivo: 'Llevan me, je, zich, ons, je, zich: ik vergis me. No siempre coinciden con los reflexivos del español.',
  zijn: 'Forman el perfectum con zijn, siempre o cuando hay destino o cambio de estado.',
};
const KIND = { regular: 'regular', irregular: 'irregular', mixto: 'irregular mixto', modal: 'modal' };

export default function Verbos() {
  const insets = useSafeAreaInsets();
  const { rate, level } = useProgress();
  const [tab, setTab] = useState<Tab>('tiempos');
  const [shown, setShown] = useState<VerbLevel | 'todos'>('todos');
  const [filter, setFilter] = useState<Filter>('todos');
  const [text, setText] = useState('');
  const inLevel = <X extends { level: VerbLevel }>(list: X[]) => (shown === 'todos' ? list : list.filter((x) => x.level === shown));
  const verbs = inLevel(findVerbs(VERBS, text, filter));
  const target = shown === 'todos' ? level : shown;
  const levels = tab === 'verbos' ? VERB_LEVELS : LEVELS;
  const openTab = (next: Tab) => {
    setTab(next);
    // Las fichas de gramática llegan hasta B1.
    if (next !== 'verbos' && shown === 'B2') setShown('todos');
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={{ backgroundColor: '#FFD88A', paddingTop: insets.top + 20, paddingBottom: 22 }}>
        <Column style={{ gap: 14 }}>
          <T heading bold size={34}>Verbos comparados</T>
          <Button tone="white" icon="barbell" label={`Practicar hasta ${target}`} onPress={() => router.push(`/practica?nivel=${target}`)} />
          <Chips stretch value={tab} onChange={openTab} options={[{ value: 'tiempos', label: 'Tiempos' }, { value: 'verbos', label: 'Verbos' }, { value: 'estructuras', label: 'Estructuras' }]} />
        </Column>
      </View>
      <Column style={{ paddingTop: 18, gap: 14 }}>
        <Chips stretch value={shown} onChange={setShown} options={[{ value: 'todos', label: 'Todo' }, ...levels.map((l) => ({ value: l, label: l }))]} />
        {tab !== 'verbos' && (
          <View>
            {inLevel(tab === 'tiempos' ? TENSES : STRUCTURES).map((t) => <TopicCard key={t.id} topic={t} rate={rate} />)}
          </View>
        )}
        {tab === 'verbos' && (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 2, borderColor: C.line, borderRadius: 14, paddingHorizontal: 14 }}>
              <Ionicons name="search" size={20} color={C.soft} />
              <TextInput value={text} onChangeText={setText} placeholder="ir, gaan, ging…" placeholderTextColor={C.soft} accessibilityLabel="Buscar un verbo"
                autoCapitalize="none" autoCorrect={false} maxLength={40} style={{ flex: 1, minHeight: 50, fontFamily: F.body, fontSize: 17, color: C.ink, outlineWidth: 0 }} />
            </View>
            <Chips value={filter} onChange={setFilter} options={FILTERS} />
            <T color={C.soft} size={15}>{ABOUT[filter]}</T>
            <View>
              {VERB_LEVELS.map((l) => {
                const group = verbs.filter((v) => v.level === l);
                if (!group.length) return null;
                return (
                  <View key={l} style={{ marginBottom: 18 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 10, paddingTop: 6 }}>
                      <T heading bold size={26}>{l}</T>
                      <T color={C.soft}>{group.length} {group.length === 1 ? 'verbo' : 'verbos'}</T>
                    </View>
                    {group.map((v) => <VerbRow key={v.id} v={v} />)}
                  </View>
                );
              })}
              {!verbs.length && <T style={{ paddingVertical: 20 }}>No hay ningún verbo así. Prueba con otro nivel o quita el filtro.</T>}
            </View>
          </>
        )}
      </Column>
    </ScrollView>
  );
}

const VerbRow = memo(function VerbRow({ v }: { v: Verb }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${nameOf(v)}, ${v.es}, ${KIND[v.kind]}`} onPress={() => router.push(`/verbo/${v.id}`)}
          style={{ paddingVertical: 12, borderBottomWidth: 1, borderColor: C.line, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ flex: 1 }}>
        <T><T bold size={18} lang="nl">{nameOf(v)}</T>  {v.es}</T>
        <T size={15} color={C.soft} lang="nl">{v.pastSg}{v.prefix ? ` ${v.prefix}` : ''} · {v.part}</T>
          </View>
          <View style={{ borderRadius: 8, paddingHorizontal: 9, paddingVertical: 4, backgroundColor: v.kind === 'regular' ? C.okBg : C.almostBg }}>
        <T medium size={13} color={v.kind === 'regular' ? C.ok : C.almost}>{KIND[v.kind]}</T>
          </View>
          <Ionicons name="chevron-forward" size={18} color={C.soft} />
        </Pressable>
  );
});
