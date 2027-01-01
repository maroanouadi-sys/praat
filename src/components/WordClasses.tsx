import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { CLASS_INFO, type Word, type WordClass } from '../data/classes';
import { say } from '../lib/speech';
import { C } from '../lib/theme';
import { Button, Read, T } from './ui';

const PAGE = 40;

/** Una clase de palabras: qué es, en qué se diferencia del español y su lista. */
export function WordClasses({ kind, words, rate }: { kind: WordClass; words: (Word & { verbId?: string })[]; rate: number }) {
  const [limit, setLimit] = useState(PAGE);
  const info = CLASS_INFO[kind];
  return (
    <View style={{ gap: 14 }}>
      <View style={{ backgroundColor: C.mist, borderRadius: 14, padding: 18, gap: 10 }}>
        <View>
          <T heading bold size={22}>{info.title}</T>
          <T size={15} color={C.soft} lang="nl">{info.nl}</T>
        </View>
        <T>{info.what}</T>
        {info.compare.map((x) => <T key={x}>{x}</T>)}
        {info.mistake && (
          <View>
            <T size={15} color={C.soft}>«{info.mistake.es}»</T>
            <T color={C.bad} style={{ textDecorationLine: 'line-through' }} lang="nl">{info.mistake.wrong}</T>
            <T medium color={C.ok} lang="nl">{info.mistake.right}</T>
          </View>
        )}
      </View>
      <T color={C.soft}>{words.length} {words.length === 1 ? 'palabra' : 'palabras'}</T>
      <View>
        {words.slice(0, limit).map((w) => (
          <View key={`${w.nl}${w.es}`} style={{ borderBottomWidth: 1, borderColor: C.line }}>
          <Pressable accessibilityRole="button"
            accessibilityLabel={w.verbId ? `Ver el verbo ${w.nl}, ${w.es}` : `Escuchar: ${w.nl}, ${w.es}`}
            onPress={() => (w.verbId ? router.push(`/verbo/${w.verbId}`) : say(w.nl.replace(' … ', ', '), rate))}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, paddingTop: 10, paddingBottom: w.example ? 0 : 10 }}>
            <Ionicons name={w.verbId ? 'chevron-forward' : 'volume-high'} size={20} color={C.delft} />
            <View style={{ flex: 1 }}>
              <T><T bold size={18} color={C.delft} lang="nl">{w.nl}</T>  {w.es}</T>
              <Read text={w.nl} />
            </View>
            <T medium size={14} color={C.soft}>{w.level}</T>
          </Pressable>
          {w.example && (
            // El ejemplo se escucha aparte, tocándolo.
            <Pressable accessibilityRole="button" accessibilityLabel={`Escuchar el ejemplo: ${w.example.nl}. ${w.example.es}`} onPress={() => say(w.example!.nl, rate)}
              style={{ minHeight: 44, justifyContent: 'center', paddingLeft: 32, paddingBottom: 6 }}>
              <T size={15}><T size={15} medium lang="nl">{w.example.nl}</T>: {w.example.es}</T>
            </Pressable>
          )}
          </View>
        ))}
        {!words.length && <T style={{ paddingVertical: 20 }}>No he encontrado nada. Prueba con otra palabra o con otro nivel.</T>}
      </View>
      {words.length > limit && <Button tone="quiet" label={`Ver ${Math.min(PAGE, words.length - limit)} más`} onPress={() => setLimit(limit + PAGE)} />}
    </View>
  );
}
