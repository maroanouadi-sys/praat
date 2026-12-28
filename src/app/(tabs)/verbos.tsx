import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { memo, useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chips } from '../../components/Chips';
import { IdiomCard } from '../../components/IdiomCard';
import { ThemeWords } from '../../components/ThemeWords';
import { TopicCard } from '../../components/TopicCard';
import { WordClasses } from '../../components/WordClasses';
import { Button, Column, T } from '../../components/ui';
import { CLASSES, CLASS_INFO, WORDS_BY_CLASS, type WordClass } from '../../data/classes';
import { COURSE } from '../../data/course';
import { STRUCTURES, TENSES, WORDS } from '../../data/grammar';
import { IDIOMS } from '../../data/idioms';
import { VERBS } from '../../data/verbs';
import { nameOf, type Verb } from '../../lib/conjugate';
import { LEVELS, type Level } from '../../lib/levels';
import { useProgress } from '../../lib/progress';
import { findVerbs, plain, type Filter } from '../../lib/search';
import { C, F } from '../../lib/theme';

type Tab = 'tiempos' | 'verbos' | 'frases' | 'palabras' | 'vocabulario' | 'modismos' | 'clases';
const TABS: { value: Tab; label: string }[] = [
  { value: 'tiempos', label: 'Tiempos' }, { value: 'verbos', label: 'Verbos' }, { value: 'frases', label: 'Frases' },
  { value: 'clases', label: 'Tipos de palabras' }, { value: 'vocabulario', label: 'Vocabulario' }, { value: 'modismos', label: 'Modismos' }, { value: 'palabras', label: 'Comparar palabras' },
];
const THEMES = COURSE.flatMap((u) => u.lessons.filter((l) => l.words).map((l) => ({ ...l, level: u.level })));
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
  const [shown, setShown] = useState<Level | 'todos'>('todos');
  const [filter, setFilter] = useState<Filter>('todos');
  const [kind, setKind] = useState<WordClass>('sustantivo');
  const [text, setText] = useState('');
  const inLevel = <X extends { level: Level }>(list: X[]) => (shown === 'todos' ? list : list.filter((x) => x.level === shown));
  const verbs = inLevel(findVerbs(VERBS, text, filter));
  const found = plain(text);
  const has = (...fields: string[]) => !found || fields.some((f) => plain(f).includes(found));
  const themes = inLevel(THEMES).map((l) => ({ ...l, phrases: l.phrases.filter((w) => has(w.nl, w.es)) })).filter((l) => l.phrases.length);
  const idioms = inLevel(IDIOMS).filter((x) => has(x.nl, x.es, x.literal));
  const byClass = inLevel(kind === 'verbo' ? VERBS.map((v) => ({ nl: nameOf(v), es: v.es, level: v.level, verbId: v.id })) : WORDS_BY_CLASS[kind])
    .filter((w) => has(w.nl, w.es)).sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level));
  const practice = tab === 'modismos' ? { label: 'modismos', query: '&tipo=modismos' }
    : tab === 'clases' && kind !== 'verbo' ? { label: CLASS_INFO[kind].title.toLowerCase(), query: `&tipo=clases&clase=${encodeURIComponent(kind)}` }
    : { label: 'verbos', query: '' };
  const target = shown === 'todos' ? level : shown;

  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={{ backgroundColor: '#FFD88A', paddingTop: insets.top + 20, paddingBottom: 22 }}>
        <Column style={{ gap: 14 }}>
          <T heading bold size={34}>Español y neerlandés</T>
          <Button tone="white" icon="barbell" label={`Practicar ${practice.label} hasta ${target}`}
            onPress={() => router.push(`/practica?nivel=${target}${practice.query}`)} />
          {tab === 'clases' && <Button tone="white" icon="shuffle" label="¿Qué tipo de palabra es?" onPress={() => router.push(`/practica?nivel=${target}&tipo=clases`)} />}
          <Chips value={tab} onChange={(t) => { setTab(t); setText(''); }} options={TABS} />
        </Column>
      </View>
      <Column style={{ paddingTop: 18, gap: 14 }}>
        <Chips stretch value={shown} onChange={setShown} options={[{ value: 'todos', label: 'Todo' }, ...LEVELS.map((l) => ({ value: l, label: l }))]} />
        {tab === 'clases' && (
          <>
            <Chips value={kind} onChange={(k) => { setKind(k); setText(''); }} options={CLASSES.map((k) => ({ value: k, label: CLASS_INFO[k].title }))} />
            <Search value={text} onChange={setText} label="Buscar una palabra" hint="en español o neerlandés" />
            <WordClasses key={`${kind}${shown}`} kind={kind} words={byClass} rate={rate} />
          </>
        )}
        {(tab === 'vocabulario' || tab === 'modismos') && (
          <>
            <Search value={text} onChange={setText} label={tab === 'modismos' ? 'Buscar un modismo' : 'Buscar una palabra'} hint={tab === 'modismos' ? 'gato, kat…' : 'manzana, appel…'} />
            <View>
              {tab === 'vocabulario'
                ? themes.map((l) => <ThemeWords key={l.id} lesson={l} level={l.level} rate={rate} forceOpen={!!found} />)
                : idioms.map((x) => <IdiomCard key={x.id} idiom={x} rate={rate} />)}
              {!(tab === 'vocabulario' ? themes : idioms).length && <T style={{ paddingVertical: 20 }}>No he encontrado nada. Prueba con otra palabra o con otro nivel.</T>}
            </View>
          </>
        )}
        {(tab === 'tiempos' || tab === 'frases' || tab === 'palabras') && (
          <View>
            {inLevel(tab === 'tiempos' ? TENSES : tab === 'frases' ? STRUCTURES : WORDS).map((t) => <TopicCard key={t.id} topic={t} rate={rate} />)}
          </View>
        )}
        {tab === 'verbos' && (
          <>
            <Search value={text} onChange={setText} label="Buscar un verbo" hint="ir, gaan, ging…" />
            <Chips value={filter} onChange={setFilter} options={FILTERS} />
            <T color={C.soft} size={15}>{ABOUT[filter]}</T>
            <View>
              {LEVELS.map((l) => {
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

function Search({ value, onChange, label, hint }: { value: string; onChange: (t: string) => void; label: string; hint: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 2, borderColor: C.line, borderRadius: 14, paddingHorizontal: 14 }}>
      <Ionicons name="search" size={20} color={C.soft} />
      <TextInput value={value} onChangeText={onChange} placeholder={hint} placeholderTextColor={C.soft} accessibilityLabel={label}
        autoCapitalize="none" autoCorrect={false} maxLength={40} style={{ flex: 1, minHeight: 50, fontFamily: F.body, fontSize: 17, color: C.ink, outlineWidth: 0 }} />
    </View>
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
