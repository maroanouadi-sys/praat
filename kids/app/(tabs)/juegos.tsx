import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Column, T, twice, type IconName } from '../../components/ui';
import { CLASSES } from '../../data/classes';
import type { Cls } from '../../lib/parse';
import type { Game } from '../../lib/quiz';
import { C } from '../../lib/theme';

const GAMES: { id: Game; title: string; body: string; icon: IconName; c: Cls }[] = [
  { id: 'memory', title: 'Parejas', body: 'Une dibujo y palabra', icon: 'copy', c: 'n' },
  { id: 'hunt', title: 'Burbujas', body: 'Atrapa las de un tipo', icon: 'ellipse', c: 'i' },
  { id: 'listen', title: 'Oído fino', body: 'Escucha y toca', icon: 'ear', c: 'a' },
  { id: 'build', title: 'Bloques', body: 'Monta la frase', icon: 'cube', c: 'd' },
  { id: 'sort', title: 'Casitas', body: 'Cada palabra a su casa', icon: 'home', c: 'c' },
  { id: 'spell', title: 'Letras', body: 'Escribe la palabra', icon: 'text', c: 'r' },
];

export default function Games() {
  const inset = useSafeAreaInsets();
  const open = (id: Game) => { if (!twice(id)) router.push(`/juego/${id}` as Href); };
  return (
    <ScrollView style={{ backgroundColor: C.paper }} contentContainerStyle={{ paddingTop: inset.top + 14, paddingBottom: 24 }}>
      <Column style={{ gap: 14 }}>
        <View><T heading bold size={34}>Juegos</T><T color={C.soft}>Juega con las palabras que ya conoces.</T></View>
        <Pressable accessibilityRole="button" accessibilityLabel="Quiz sorpresa" onPress={() => open('quiz')} style={({ pressed }) => ({ backgroundColor: C.night, borderRadius: 24, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 16, opacity: pressed ? 0.8 : 1 })}>
          <Ionicons name="help-circle" size={64} color={C.star} />
          <View style={{ flex: 1 }}><T bold size={24} color="#fff">Quiz sorpresa</T><T color="#D6D2F5">Ocho preguntas de todo un poco</T></View>
        </Pressable>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {GAMES.map((g) => (
            <Pressable key={g.id} accessibilityRole="button" accessibilityLabel={g.title} onPress={() => open(g.id)}
              style={({ pressed }) => ({ width: '46%', flexGrow: 1, minHeight: 156, borderRadius: 24, padding: 16, justifyContent: 'space-between', backgroundColor: CLASSES[g.c].color, opacity: pressed ? 0.75 : 1 })}>
              <Ionicons name={g.icon} size={46} color={C.ink} />
              <View><T bold size={21}>{g.title}</T><T size={15}>{g.body}</T></View>
            </Pressable>
          ))}
        </View>
      </Column>
    </ScrollView>
  );
}
