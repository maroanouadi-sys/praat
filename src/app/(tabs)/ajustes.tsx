import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Share, Switch, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { info } from '../../data/info';
import { Button, Column, T, TextLink } from '../../components/ui';
import { useProgress } from '../../lib/progress';
import { canListen, loadVoice, say } from '../../lib/speech';
import { exportCopy, importCopy } from '../../lib/storage';
import { HEALTH_TEXT } from '../../lib/vault';
import { C, F } from '../../lib/theme';

const RATES = [
  { label: 'Tranquila', value: 0.7 },
  { label: 'Normal', value: 0.9 },
  { label: 'Nativa', value: 1.05 },
];

/** En la web, el círculo del interruptor activado tiene su propio ajuste; sin él sale verde. */
const WEB_THUMB = Platform.OS === 'web' ? { activeThumbColor: C.paper } : {};
const COPY_NOTE = 'Copia todo este texto y guárdalo en un sitio seguro.';

export default function Ajustes() {
  const insets = useSafeAreaInsets();
  const progress = useProgress();
  const { rate, setRate, reset, spoken, localOnly, setPrivate, quiet, setQuiet } = progress;
  const [copy, setCopy] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [asking, setAsking] = useState(false);
  const [voice, setVoice] = useState<boolean | null>(null);

  useEffect(() => {
    loadVoice().then(setVoice);
  }, []);

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: insets.top + 20, paddingBottom: 32 }}>
      <Column style={{ gap: 28 }}>
        <View style={{ gap: 6 }}>
          <T heading bold size={34}>Ajustes</T>
          <T color={C.soft}>Has dicho {spoken} {spoken === 1 ? 'frase' : 'frases'} en {info.name}.</T>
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
                    say(info.hello, r.value);
                  }}
                  style={{ flex: 1, minHeight: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.delft : C.mist }}>
                  <T medium size={15} color={on ? C.paper : C.ink}>{r.label}</T>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1, gap: 2 }}>
            <T heading bold size={20}>Modo silencio</T>
            <T size={15} color={C.soft}>Para el metro o la biblioteca: escribes en vez de hablar y nada suena solo.</T>
          </View>
          <Switch accessibilityLabel="Modo silencio" value={quiet} onValueChange={setQuiet} trackColor={{ true: C.delft, false: C.line }} thumbColor={C.paper} {...WEB_THUMB} />
        </View>

        <View style={{ gap: 8 }}>
          <T heading bold size={20}>Tu dispositivo</T>
          <T>
            {voice === null ? `Buscando una ${info.voice}…`
              : voice ? `V${info.voice.slice(1)}: instalada.`
              : `No encuentro una ${info.voice}. Instálala en los ajustes del móvil, en «Texto a voz» (Android) o «Contenido leído» (iPhone).`}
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
            {info.app} es gratis y libre: sin anuncios, sin cuentas, sin rastreo y con el código abierto. Tu progreso se guarda
            solo en este dispositivo y tus grabaciones no se guardan en ningún sitio.
          </T>
          <T>
            Para entender lo que dices, usa el reconocimiento de voz de tu sistema, que puede enviar el audio a Google o
            Apple. Con el modo privado, el audio no sale del móvil.
          </T>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 50 }}>
            <View style={{ flex: 1 }}>
              <T medium>Modo privado</T>
              <T size={15} color={C.soft}>Necesita el {info.name} descargado en el móvil.</T>
            </View>
            <Switch accessibilityLabel="Modo privado" value={localOnly} onValueChange={setPrivate} trackColor={{ true: C.delft, false: C.line }} thumbColor={C.paper} {...WEB_THUMB} />
          </View>
        </View>

        <View style={{ gap: 12 }}>
          <T heading bold size={20}>Copia de tu progreso</T>
          <T color={progress.health === 'bien' ? C.ok : C.bad}>{HEALTH_TEXT[progress.health]}</T>
          <T>Guárdala antes de cambiar de móvil o de reinstalar la app. No contiene datos personales.</T>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Button tone="quiet" label="Guardar copia" style={{ flex: 1 }} onPress={() => {
              setNote('');
              const show = () => { setCopy(exportCopy(progress)); setNote(COPY_NOTE); };
              // En la web no siempre se puede compartir: se enseña el texto para copiarlo.
              if (Platform.OS === 'web') show();
              else Share.share({ message: exportCopy(progress) }).catch(show);
            }} />
            <Button tone="quiet" label="Recuperar" style={{ flex: 1 }} onPress={() => { setNote(''); setCopy(''); }} />
          </View>
          {copy !== null && (
            <>
              <TextInput value={copy} onChangeText={setCopy} multiline placeholder="Pega aquí tu copia" placeholderTextColor={C.soft} accessibilityLabel="Copia de tu progreso"
                autoCorrect={false} autoCapitalize="none"
                style={{ height: 110, borderWidth: 2, borderColor: C.line, borderRadius: 14, padding: 14, fontFamily: F.body, fontSize: 15, color: C.ink, textAlignVertical: 'top' }} />
              <Button label="Sustituir mi progreso por esta copia" disabled={!copy.trim()} onPress={() => {
                const p = importCopy(copy);
                if (!p) return setNote(`Esa copia no es válida. Pega el texto completo, desde «${info.mark}» hasta el final.`);
                progress.load(p);
                setCopy(null);
                setNote('Progreso recuperado.');
              }} />
              <View style={{ alignItems: 'flex-start', marginLeft: -8 }}><TextLink label="Cerrar" onPress={() => { setCopy(null); setNote(''); }} /></View>
            </>
          )}
          {!!note && <T medium>{note}</T>}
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
    </KeyboardAvoidingView>
  );
}
