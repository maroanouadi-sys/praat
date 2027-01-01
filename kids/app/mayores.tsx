import { useState } from 'react';
import { Pressable, ScrollView, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { goHome } from '../components/frame';
import { Button, Column, IconButton, T } from '../components/ui';
import { shuffle } from '../lib/quiz';
import { HEALTH_TEXT } from '../../src/lib/vault';
import { useSave } from '../lib/save';
import { say } from '../lib/speech';
import { EMPTY } from '../lib/storage';
import { C } from '../lib/theme';

function Row({ label, body, on, set }: { label: string; body: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, borderBottomWidth: 1, borderColor: C.line }}>
      <View style={{ flex: 1 }}><T medium size={18}>{label}</T><T size={15} color={C.soft}>{body}</T></View>
      <Switch accessibilityLabel={label} value={on} onValueChange={set} trackColor={{ true: C.night, false: C.line }} />
    </View>
  );
}

export default function Adults() {
  const inset = useSafeAreaInsets();
  const { save, health, update } = useSave();
  const [[a, b, options]] = useState(() => {
    const x = 6 + Math.floor(Math.random() * 4), y = 12 + Math.floor(Math.random() * 7);
    return [x, y, shuffle([x * y, x * y + 10, x * y - 10, x * y + x, x * y - x, x * y + 1])] as [number, number, number[]];
  });
  const [inside, setInside] = useState(false);
  const [sure, setSure] = useState(false);
  return (
    <ScrollView style={{ backgroundColor: C.paper }} contentContainerStyle={{ paddingTop: inset.top + 6, paddingBottom: inset.bottom + 24 }}>
      <Column style={{ gap: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: -10 }}><IconButton name="arrow-back" label="Volver" onPress={goHome} /><T heading bold size={27}>Para mayores</T></View>
        {!inside ? (
          <>
            <T size={18}>Esta parte es para una persona adulta. ¿Cuánto es {a} × {b}?</T>
            {options.map((o) => (
              <Pressable key={o} accessibilityRole="button" accessibilityLabel={String(o)} onPress={() => (o === a * b ? setInside(true) : goHome())} style={{ minHeight: 58, borderRadius: 16, backgroundColor: C.mist, alignItems: 'center', justifyContent: 'center' }}><T bold size={22}>{o}</T></Pressable>
            ))}
          </>
        ) : (
          <>
            <View>
              <Row label="Voz lenta" body="El inglés suena más despacio." on={save.slow} set={(slow) => update((s) => ({ ...s, slow }))} />
              <Row label="Abrir todas las etapas" body="Útil si ya sabe algo de inglés." on={save.all} set={(all) => update((s) => ({ ...s, all }))} />
            </View>
            <Button label="Probar la voz" icon="volume-high" color={C.mist} onPress={() => say('Hello! The dog is big.', save.slow)} />
            <T>Si no suena o suena raro, instala la voz «Inglés (Reino Unido)» en los ajustes de texto a voz del móvil.</T>
            <T heading bold size={21}>Cómo usarla</T>
            <T>Una o dos etapas al día bastan: cada una dura unos minutos. Repetir otro día una etapa ya hecha ayuda a recordarla. Pídele que diga las palabras en voz alta.</T>
            <T heading bold size={21}>Privacidad</T>
            <T>Sin anuncios, compras, cuentas, chat ni enlaces. No pide el nombre ni usa el micrófono. Solo guarda las estrellas y estos ajustes, dentro del dispositivo.</T>
            <T heading bold size={21}>Revisión automática</T>
            <T>{HEALTH_TEXT[health]}</T>
            <T heading bold size={21}>Empezar de cero</T>
            {!sure ? <Button label="Borrar las estrellas" color={C.mist} onPress={() => setSure(true)} /> : (
              <>
                <T>Se borrarán todas las estrellas y palabras. No se puede deshacer.</T>
                <Button label="Sí, borrar" color="#FF8A7E" onPress={() => { update((s) => ({ ...EMPTY, slow: s.slow })); setSure(false); }} />
                <Button label="No, dejarlo como está" color={C.mist} onPress={() => setSure(false)} />
              </>
            )}
          </>
        )}
      </Column>
    </ScrollView>
  );
}
