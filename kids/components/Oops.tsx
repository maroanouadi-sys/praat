import { View } from 'react-native';

import { toStart } from '../../src/lib/nav';
import { C } from '../lib/theme';
import { Button, Column, Creature, T } from './ui';

/** Lo que se ve cuando una pantalla falla dos veces seguidas. */
export function Oops({ retry, home = true }: { retry: () => void; home?: boolean }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', backgroundColor: C.paper }}>
      <Column style={{ gap: 16 }}>
        <View style={{ alignSelf: 'center' }}><Creature c="i" size={130} /></View>
        <T heading bold size={28} center>¡Uy! Esto se ha atascado</T>
        <T center size={18}>Tus estrellas siguen guardadas.</T>
        <Button label="Probar otra vez" icon="refresh" onPress={retry} />
        {home && <Button label="Volver al mapa" color={C.mist} onPress={toStart} />}
      </Column>
    </View>
  );
}
