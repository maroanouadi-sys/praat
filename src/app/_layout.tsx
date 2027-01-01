// Importación por peso: la raíz del paquete metería las 14 variantes en la app.
import { Rubik_400Regular } from '@expo-google-fonts/rubik/400Regular';
import { Rubik_500Medium } from '@expo-google-fonts/rubik/500Medium';
import { Rubik_700Bold } from '@expo-google-fonts/rubik/700Bold';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack, type ErrorBoundaryProps } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { Oops } from '../components/Oops';
import { Guard } from '../lib/guard';
import { ProgressProvider } from '../lib/progress';
import { hush, loadVoice } from '../lib/speech';
import { C } from '../lib/theme';

SplashScreen.preventAutoHideAsync();

const SCREENS = ['leccion/[id]', 'verbo/[id]', 'examen/[nivel]', 'intro/index', 'intro/[id]', 'practica', 'nivel', 'tarjetas', 'conversar'];

/** Último recurso: si falla lo que envuelve a todas las pantallas. */
export const ErrorBoundary = ({ retry }: ErrorBoundaryProps) => <Oops retry={retry} home={false} />;

export default function RootLayout() {
  const [loaded, error] = useFonts({ Rubik_400Regular, Rubik_500Medium, Rubik_700Bold });
  const ready = loaded || !!error;

  useEffect(() => {
    loadVoice();
    const sub = AppState.addEventListener('change', (s) => { if (s === 'background') hush(); });
    return () => sub.remove();
  }, []);
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;
  return (
    <ProgressProvider>
      <StatusBar style="dark" />
      <Stack screenLayout={({ children }) => <Guard fallback={(retry) => <Oops retry={retry} />}>{children}</Guard>} screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.paper } }}>
        {/* Un doble toque en un botón no abre la misma pantalla dos veces. */}
        {SCREENS.map((name) => <Stack.Screen key={name} name={name} dangerouslySingular />)}
      </Stack>
    </ProgressProvider>
  );
}
