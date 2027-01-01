import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Bob, Button, Column, Creature, IconButton, Pic, Stars, T, twice } from '../../components/ui';
import { CLASSES } from '../../data/classes';
import { WORLDS } from '../../data/worlds';
import type { Cls } from '../../lib/parse';
import { stageOf } from '../../lib/quiz';
import { useSave } from '../../lib/save';
import { friends, isOpen, nextStop } from '../../lib/storage';
import { C } from '../../lib/theme';

const go = (id: string) => router.push((id[1] === '!' ? `/reto/${id[0]}` : `/etapa/${id}`) as Href);

export default function Adventure() {
  const inset = useSafeAreaInsets();
  const { width, fontScale } = useWindowDimensions();
  const { save } = useSave();
  const next = nextStop(save);
  const c = (next?.[0] ?? 'n') as Cls;
  const info = CLASSES[c];
  const label = !next ? 'Repetir el primer mundo' : next[1] === '!' ? `Gran reto de ${info.hero}` : stageOf(next)!.title;
  const total = Object.values(save.stars).reduce((a, b) => a + b, 0);
  return (
    <ScrollView style={{ backgroundColor: C.night }}>
      <View style={{ backgroundColor: info.color, paddingTop: inset.top + 6, paddingBottom: 26 }}>
        <Column>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <T fixed={1.1} heading bold size={34} style={{ flex: 1 }}>Palabros</T>
            <View accessible accessibilityLabel={`Tienes ${total} estrellas`} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.night, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 }}>
              <Ionicons name="star" size={20} color={C.star} /><T bold color="#fff">{total}</T>
            </View>
            <IconButton name="settings-sharp" label="Para mayores" onPress={() => router.push('/mayores' as Href)} />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 }}>
            <Bob by={8} style={{ marginLeft: -6 }}><Creature c={c} size={width / fontScale < 360 ? 110 : 150} halo /></Bob>
            <View style={{ flex: 1, backgroundColor: C.paper, borderRadius: 18, borderBottomLeftRadius: 2, padding: 12 }}>
              <T medium size={17}>{next ? info.hello : '¡Lo has conseguido! Ya somos un equipo de nueve.'}</T>
            </View>
          </View>
          <Button label={label} icon="play" onPress={() => go(next ?? 'n1')} style={{ marginTop: 12 }} />
        </Column>
      </View>
      <Column style={{ paddingVertical: 20, gap: 10 }}>
        <T bold size={19} color="#fff">{friends(save).length} de 9 Palabros en tu equipo</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {WORLDS.map((w) => <Creature key={w.c} c={w.c} size={30} hidden={!save.stars[`${w.c}!`]} />)}
        </View>
      </Column>
      {WORLDS.map((w, n) => {
        const k = CLASSES[w.c];
        const open = isOpen(save, `${w.c}1`);
        const stops = [...w.stages.map((s) => ({ id: s.id, title: s.title, pic: s.words[0].pic })), { id: `${w.c}!`, title: 'Gran reto', pic: '🏆' }];
        return (
          <View key={w.c} style={{ backgroundColor: open ? k.color : '#3B3680', paddingVertical: 20 }}>
            <Column style={{ gap: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Creature c={w.c} size={76} hidden={!open} halo={open} />
                <View style={{ flex: 1 }}>
                  <T fixed={1.1} heading bold size={24} color={open ? C.ink : '#fff'}>{n + 1}. {k.many}</T>
                  <T medium color={open ? C.ink : '#D6D2F5'}>{k.job}. En inglés: {k.en}.</T>
                </View>
              </View>
              {open ? (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 14 }}>
                  {stops.map((s) => {
                    const ok = isOpen(save, s.id);
                    return (
                      <Pressable key={s.id} accessibilityRole="button" accessibilityLabel={ok ? s.title : `${s.title}, cerrada`} accessibilityState={{ disabled: !ok }} disabled={!ok} onPress={() => { if (!twice(s.id)) go(s.id); }}
                        style={({ pressed }) => ({ width: '33.33%', alignItems: 'center', gap: 4, paddingHorizontal: 3, opacity: pressed ? 0.7 : 1 })}>
                        <View style={{ width: 78, height: 78, borderRadius: 39, alignItems: 'center', justifyContent: 'center', backgroundColor: ok ? C.paper : 'rgba(27,27,58,0.18)', borderWidth: s.id === next ? 5 : 0, borderColor: C.night }}>
                          {ok ? <Pic pic={s.pic} size={38} /> : <Ionicons name="lock-closed" size={28} color="rgba(27,27,58,0.55)" />}
                        </View>
                        <T fixed={1.1} medium size={15} center style={{ lineHeight: 18 }}>{s.title}</T>
                        {!!save.stars[s.id] && <Stars n={save.stars[s.id]} />}
                      </Pressable>
                    );
                  })}
                </View>
              ) : <T color="#fff">Supera el reto de {CLASSES[WORLDS[n - 1].c].hero} para conocer a este Palabro.</T>}
            </Column>
          </View>
        );
      })}
    </ScrollView>
  );
}
