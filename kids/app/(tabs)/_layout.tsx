import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Guard } from '../../../src/lib/guard';
import { Oops } from '../../components/Oops';
import { C, F } from '../../lib/theme';

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs screenLayout={({ children }) => <Guard fallback={(retry) => <Oops retry={retry} />}>{children}</Guard>} screenOptions={{ headerShown: false, tabBarAllowFontScaling: false, tabBarActiveTintColor: C.night, tabBarInactiveTintColor: C.soft, tabBarLabelPosition: 'below-icon', tabBarLabelStyle: { fontFamily: F.medium, fontSize: 13, lineHeight: 18 }, tabBarStyle: { borderTopColor: C.line, height: 66 + bottom, paddingTop: 4 } }}>
      <Tabs.Screen name="index" options={{ title: 'Aventura', tabBarIcon: ({ color }) => <Ionicons name="map" size={25} color={color as string} /> }} />
      <Tabs.Screen name="juegos" options={{ title: 'Juegos', tabBarIcon: ({ color }) => <Ionicons name="game-controller" size={25} color={color as string} /> }} />
      <Tabs.Screen name="palabras" options={{ title: 'Mis palabras', tabBarIcon: ({ color }) => <Ionicons name="albums" size={25} color={color as string} /> }} />
    </Tabs>
  );
}
