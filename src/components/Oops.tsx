import { View } from 'react-native';

import { toStart } from '../lib/nav';
import { C } from '../lib/theme';
import { Button, Column, T } from './ui';

/** Lo que se ve cuando una pantalla falla dos veces seguidas. */
export function Oops({ retry, home = true }: { retry: () => void; home?: boolean }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', backgroundColor: C.paper }}>
      <Column style={{ gap: 16 }}>
        <T heading bold size={28}>Esta pantalla ha fallado</T>
        <T>Lo que ya habías guardado no se borra. Prueba otra vez{home ? ' o vuelve al inicio' : ''}.</T>
        <Button label="Probar otra vez" icon="refresh" onPress={retry} />
        {home && <Button tone="quiet" label="Volver al inicio" onPress={toStart} />}
      </Column>
    </View>
  );
}
