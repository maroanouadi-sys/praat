import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef, type ComponentProps, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';

import { info } from '../data/info';
import { C, F, MAX } from '../lib/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export function T({
  children, size = 16, bold, medium, color = C.ink, center, style, heading, lang, onPress,
}: {
  children: ReactNode; size?: number; bold?: boolean; medium?: boolean; color?: string;
  center?: boolean; style?: StyleProp<TextStyle>; heading?: boolean; lang?: 'nl' /* texto en el idioma que se aprende */; onPress?: () => void;
}) {
  return (
    <Text
      onPress={onPress}
      accessibilityRole={heading ? 'header' : undefined}
      accessibilityLanguage={lang && info.base}
      style={[
        {
          fontFamily: bold ? F.bold : medium ? F.medium : F.body,
          fontSize: size,
          lineHeight: Math.round(size * (size > 22 ? 1.18 : 1.42)),
          color,
          textAlign: center ? 'center' : undefined,
        },
        style,
      ]}>
      {children}
    </Text>
  );
}

/**
 * Un doble toque no debe contestar ni saltar lo que acaba de aparecer en el mismo sitio.
 * Devuelve una función que dice si `step` lleva ya en pantalla el tiempo de un doble toque.
 */
export function useSettled(step: unknown) {
  const since = useRef(0);
  useEffect(() => { since.current = performance.now(); }, [step]);
  return () => performance.now() - since.current > 350;
}

/** Pronunciación aproximada, en los idiomas cuya ortografía lo necesita. */
export function Read({ text, size = 15 }: { text: string; size?: number }) {
  return info.read ? <T size={size} color={C.soft}>{info.read(text)}</T> : null;
}

export function Button({
  label, onPress, icon, tone = 'main', disabled, style,
}: {
  label: string; onPress: () => void; icon?: IconName; tone?: 'main' | 'quiet' | 'white';
  disabled?: boolean; style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.button,
        { backgroundColor: tone === 'main' ? C.orange : tone === 'white' ? C.paper : C.mist },
        pressed && { opacity: 0.75 },
        disabled && { opacity: 0.4 },
        style,
      ]}>
      {icon && <Ionicons name={icon} size={20} color={C.ink} />}
      <T medium size={17} center style={{ flexShrink: 1 }}>{label}</T>
    </Pressable>
  );
}

export function TextLink({ label, onPress, color = C.soft }: { label: string; onPress: () => void; color?: string }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={6} style={s.link}>
      <T size={15} medium color={color} center style={{ textDecorationLine: 'underline' }}>{label}</T>
    </Pressable>
  );
}

export function IconButton({ name, label, onPress, color = C.ink }: { name: IconName; label: string; onPress: () => void; color?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={s.icon}>
      <Ionicons name={name} size={26} color={color} />
    </Pressable>
  );
}

/** Centra el contenido en pantallas anchas. */
export function Column({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ width: '100%', maxWidth: MAX, alignSelf: 'center', paddingHorizontal: 20 }, style]}>{children}</View>;
}

const s = StyleSheet.create({
  button: {
    minHeight: 54, borderRadius: 14, paddingHorizontal: 20, paddingVertical: 12,
    flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center',
  },
  link: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
