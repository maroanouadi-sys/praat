import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Column, T, TextLink } from '../../components/ui';
import { useProgress } from '../../lib/progress';
import { canListen, loadVoice, say } from '../../lib/speech';
import { C } from '../../lib/theme';

const RATES = [
  { label: 'Tranquila', value: 0.7 },
  { label: 'Normal', value: 0.9 },
  { label: 'Nativa', value: 1.05 },
];

export default function Ajustes() {
  const insets = useSafeAreaInsets();
  const { rate, setRate, reset, spoken, localOnly, setPrivate } = useProgress();
  const [asking, setAsking] = useState(false);
  const [voice, setVoice] = useState<boolean | null>(null);

  useEffect(() => {
    loadVoice().then(setVoice);
  }, []);

  return (
    <ScrollView contentContainerStyle={{ paddingTop: insets.top + 20, paddingBottom: 32 }}>
      <Column style={{ gap: 28 }}>
        <View style={{ gap: 6 }}>
          <T heading bold size={34}>Ajustes</T>
          <T color={C.soft}>Has dicho {spoken} {spoken === 1 ? 'frase' : 'frases'} en neerlandés.</T>
        </View>

        <View style={{ gap: 12 }}>
          <T heading bold size={20}>Velocidad de la voz</T>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {RATES.map((r) => {
              const on = r.value === rate;
              return (
                <Pressable
                  key={r.label}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  onPress={() => {
                    setRate(r.value);
                    say('Hoe gaat het?', r.value);
                  }}
                  style={{ flex: 1, minHeight: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.delft : C.mist }}>
                  <T medium size={15} color={on ? C.paper : C.ink}>{r.label}</T>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <T heading bold size={20}>Tu dispositivo</T>
          <T>
            {voice === null ? 'Buscando una voz neerlandesa…'
              : voice ? 'Voz neerlandesa: instalada.'
              : 'No encuentro una voz neerlandesa. Instálala en los ajustes del móvil, en «Texto a voz» (Android) o «Contenido leído» (iPhone).'}
          </T>
          <T>
            {canListen()
              ? 'Reconocimiento de voz: disponible.'
              : 'Reconocimiento de voz: no disponible aquí. La app te pedirá que te puntúes tú.'}
          </T>
        </View>

        <View style={{ gap: 8 }}>
          <T heading bold size={20}>Privacidad</T>
          <T>
            Praat es gratis y libre: sin anuncios, sin cuentas, sin rastreo y con el código abierto. Tu progreso se guarda
            solo en este dispositivo y tus grabaciones no se guardan en ningún sitio.
          </T>
          <T>
            Para entender lo que dices, usa el reconocimiento de voz de tu sistema, que puede enviar el audio a Google o
            Apple. Con el modo privado, el audio no sale del móvil.
          </T>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 50 }}>
            <View style={{ flex: 1 }}>
              <T medium>Modo privado</T>
              <T size={15} color={C.soft}>Necesita el neerlandés descargado en el móvil.</T>
            </View>
            <Switch accessibilityLabel="Modo privado" value={localOnly} onValueChange={setPrivate} trackColor={{ true: C.delft, false: C.line }} thumbColor={C.paper} />
          </View>
        </View>

        {asking ? (
          <View style={{ gap: 12, padding: 16, borderRadius: 14, backgroundColor: C.badBg }}>
            <T medium>¿Borrar lecciones, racha y repasos? No se puede deshacer.</T>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Button tone="white" label="Cancelar" onPress={() => setAsking(false)} style={{ flex: 1 }} />
              <Button tone="white" label="Borrar" onPress={() => { reset(); setAsking(false); }} style={{ flex: 1 }} />
            </View>
          </View>
        ) : (
          <View style={{ alignItems: 'flex-start' }}>
            <TextLink label="Borrar mi progreso" color={C.bad} onPress={() => setAsking(true)} />
          </View>
        )}
      </Column>
    </ScrollView>
  );
}
