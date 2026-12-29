import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Cls } from '../lib/parse';
import { CLASSES } from '../data/classes';
import { hush } from '../lib/speech';
import { C } from '../lib/theme';
import { Bob, Button, Column, Creature, IconButton, Stars, T } from './ui';

export const goHome = () => { hush(); if (router.canGoBack()) router.back(); else router.replace('/'); };

/** Pantalla de juego: salir, barra de progreso y contenido. */
export function Frame({ at, of, color, children, id }: { at: number; of: number; color: string; children: ReactNode; id: string | number }) {
  const inset = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: C.paper, paddingTop: inset.top }}>
      <Column style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6, paddingLeft: 8 }}>
        <IconButton name="close" label="Salir" onPress={goHome} />
        <View accessible accessibilityLabel={`Paso ${at + 1} de ${of}`} style={{ flex: 1, height: 18, borderRadius: 9, backgroundColor: C.mist, overflow: 'hidden' }}>
          <View style={{ width: `${Math.round((100 * (at + 0.4)) / of)}%`, height: 18, borderRadius: 9, backgroundColor: color }} />
        </View>
      </Column>
      <ScrollView key={id} contentContainerStyle={{ paddingBottom: inset.bottom + 32, paddingTop: 10 }}>
        <Column>{children}</Column>
      </ScrollView>
    </View>
  );
}

/** Final de una etapa, un reto o un juego. */
export function Finish({ c, title, body, stars, children }: { c: Cls; title: string; body: string; stars?: number; children: ReactNode }) {
  const inset = useSafeAreaInsets();
  return (
    <ScrollView style={{ backgroundColor: CLASSES[c].color }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingTop: inset.top + 24, paddingBottom: inset.bottom + 24 }}>
      <Column style={{ gap: 16 }}>
        <View style={{ alignSelf: 'center', backgroundColor: 'rgba(255,255,255,0.5)', borderRadius: 130, padding: 24 }}><Bob by={12}><Creature c={c} size={180} /></Bob></View>
        <T heading bold size={34} center>{title}</T>
        {stars !== undefined && <View style={{ alignSelf: 'center' }}><Stars n={stars} size={44} /></View>}
        <T center size={18}>{body}</T>
        {children}
      </Column>
    </ScrollView>
  );
}
export const Home = () => <Button label="Volver al mapa" color={C.paper} onPress={() => router.dismissTo('/')} />;
