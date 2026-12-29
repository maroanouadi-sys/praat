import { Redirect } from 'expo-router';

/** Una dirección que no existe lleva al inicio, no a la pantalla técnica de Expo. */
export default function NotFound() {
  return <Redirect href="/" />;
}
