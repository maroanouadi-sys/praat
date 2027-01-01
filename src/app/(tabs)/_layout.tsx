import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router/js-tabs';
import type { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Oops } from '../../components/Oops';
import type { IconName } from '../../components/ui';
import { Guard } from '../../lib/guard';
import { useProgress } from '../../lib/progress';
import { dueIds } from '../../lib/srs';
import { C, F } from '../../lib/theme';

const icon = (name: IconName) =>
  function TabIcon({ color }: { color: ColorValue }) {
    return <Ionicons name={name} color={color as string} size={22} />;
  };

export default function TabsLayout() {
  const { cards } = useProgress();
  const { bottom } = useSafeAreaInsets();
  const due = dueIds(cards, Date.now()).length;
  return (
    <Tabs
      screenLayout={({ children }) => <Guard fallback={(retry) => <Oops retry={retry} />}>{children}</Guard>}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: C.delft,
        tabBarInactiveTintColor: C.soft,
        tabBarLabelStyle: { fontFamily: F.medium, fontSize: 12, lineHeight: 17 },
        // La barra tiene altura fija: con letra grande, los nombres se cortarían.
        tabBarAllowFontScaling: false,
        tabBarStyle: { backgroundColor: C.paper, borderTopColor: C.line, height: 72 + bottom, paddingTop: 6, paddingBottom: bottom + 6 },
        sceneStyle: { backgroundColor: C.paper },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Curso', tabBarIcon: icon('home') }} />
      <Tabs.Screen name="verbos" options={{ title: 'Consulta', tabBarIcon: icon('book') }} />
      <Tabs.Screen name="sonidos" options={{ title: 'Sonidos', tabBarIcon: icon('mic') }} />
      <Tabs.Screen name="repaso" options={{ title: 'Repaso', tabBarIcon: icon('refresh'), tabBarBadge: due || undefined, tabBarBadgeStyle: { backgroundColor: C.orange, color: C.ink } }} />
      <Tabs.Screen name="ajustes" options={{ title: 'Ajustes', tabBarIcon: icon('settings') }} />
    </Tabs>
  );
}
