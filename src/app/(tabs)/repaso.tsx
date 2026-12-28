import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Column, IconButton, T } from '../../components/ui';
import { PHRASES } from '../../data/course';
import { useProgress } from '../../lib/progress';
import { say } from '../../lib/speech';
import { dueIds, isLearned } from '../../lib/srs';
import { C } from '../../lib/theme';

export default function Repaso() {
  const insets = useSafeAreaInsets();
  const { cards, rate } = useProgress();
  const due = dueIds(cards, Date.now()).length;
  const known = PHRASES.filter((p) => cards[p.id]);
  const learned = known.filter((p) => isLearned(cards[p.id]));
  const hard = known.filter((p) => !isLearned(cards[p.id]));

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={{ backgroundColor: '#FFC4CF', paddingTop: insets.top + 20, paddingBottom: 24 }}>
        <Column style={{ gap: 14 }}>
          <T heading bold size={34}>
            {due ? `${due} ${due === 1 ? 'frase' : 'frases'} para hoy` : known.length ? 'Hoy estás al día' : 'Aún no hay nada que repasar'}
          </T>
          <T>
            {due
              ? 'Las que más te cuestan vuelven antes; las que ya dominas, cada vez más tarde.'
              : known.length
                ? 'Las frases volverán a aparecer justo antes de que se te olviden.'
                : 'Haz tu primera lección y sus frases aparecerán aquí.'}
          </T>
          {due > 0 ? (
            <Button tone="white" icon="mic" label="Repasar ahora" onPress={() => router.push('/leccion/repaso')} />
          ) : (
            !known.length && <Button tone="white" label="Ir al curso" onPress={() => router.navigate('/')} />
          )}
          {learned.length > 0 && <Button tone="white" icon="albums" label={`Mis tarjetas: ${learned.length} ${learned.length === 1 ? 'aprendida' : 'aprendidas'}`} onPress={() => router.push('/tarjetas')} />}
        </Column>
      </View>
      {hard.length > 0 && (
        <Column style={{ paddingTop: 22 }}>
          <T heading bold size={22}>Las que aún te cuestan</T>
          {hard.map((p) => (
            <View key={p.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, borderBottomWidth: 1, borderColor: C.line }}>
              <View style={{ flex: 1 }}>
                <T medium lang="nl">{p.nl}</T>
                <T size={15} color={C.soft}>{p.es}</T>
              </View>
              <IconButton name="volume-high" label={`Escuchar ${p.nl}`} color={C.delft} onPress={() => say(p.nl, rate)} />
            </View>
          ))}
        </Column>
      )}
    </ScrollView>
  );
}
