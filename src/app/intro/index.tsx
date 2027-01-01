import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Column, IconButton, T } from '../../components/ui';
import { info } from '../../data/info';
import { INTRO } from '../../data/intro';
import { useProgress } from '../../lib/progress';
import { C } from '../../lib/theme';

/** La introducción es una línea de metro: cada parada es un capítulo corto. */
export default function Intro() {
  const insets = useSafeAreaInsets();
  const { intro } = useProgress();
  if (!INTRO.length) return <Redirect href="/" />;
  const next = INTRO.find((c) => !intro.includes(c.id));
  const leave = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <ScrollView style={{ backgroundColor: C.a0 }} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 32 }}>
      <Column style={{ gap: 14 }}>
        <View style={{ marginLeft: -10 }}><IconButton name="arrow-back" label="Volver" onPress={leave} /></View>
        <T heading bold size={36}>Tu primer viaje al {info.name}</T>
        <T size={18}>{INTRO.length} paradas cortas para empezar desde cero. No hace falta saber nada, ni memorizar. Puedes bajarte cuando quieras.</T>
        <View style={{ backgroundColor: C.paper, borderRadius: 22, paddingVertical: 10, paddingHorizontal: 18 }}>
          {INTRO.map((c, i) => {
            const done = intro.includes(c.id);
            const here = c === next;
            return (
              <Pressable key={c.id} accessibilityRole="button" accessibilityLabel={`Parada ${i + 1}: ${c.title}. ${done ? 'Visitada' : 'Pendiente'}`} onPress={() => router.push(`/intro/${c.id}`)}
                style={({ pressed }) => [{ flexDirection: 'row', alignItems: 'center', gap: 16, minHeight: 72 }, pressed && { opacity: 0.7 }]}>
                <View style={{ width: 34, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' }}>
                  <View style={{ position: 'absolute', width: 8, top: i ? 0 : '50%', bottom: i < INTRO.length - 1 ? 0 : '50%', backgroundColor: C.delft }} />
                  <View style={{ width: 34, height: 34, borderRadius: 17, borderWidth: 5, borderColor: C.delft, backgroundColor: done ? C.lamp : here ? C.orange : C.paper, alignItems: 'center', justifyContent: 'center' }}>
                    {done && <Ionicons name="checkmark" size={18} color={C.ink} />}
                  </View>
                </View>
                <View style={{ flex: 1 }}>
                  <T bold={here} medium size={19}>{c.title}</T>
                  <T size={15} color={C.soft}>{here ? `Estás aquí · ${c.time}` : c.time}</T>
                </View>
                <Ionicons name="chevron-forward" size={20} color={C.soft} />
              </Pressable>
            );
          })}
        </View>
        <T size={15}>Si no oyes nada o suena a español, descarga la {info.voice} en los ajustes de texto a voz de tu móvil.{info.latin ? ' No necesitas teclado ruso: puedes escribir con letras latinas.' : ''}</T>
        {next
          ? <Button icon="train" label={intro.length ? 'Seguir el viaje' : 'Subir al metro'} onPress={() => router.push(`/intro/${next.id}`)} />
          : <Button icon="home" label="Ir a la primera lección" onPress={() => router.replace('/')} />}
      </Column>
    </ScrollView>
  );
}
