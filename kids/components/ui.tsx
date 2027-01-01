import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { memo, useEffect, useRef, type ComponentProps, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Platform, Pressable, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { ART } from '../data/art';
import { CLASSES } from '../data/classes';
import { chunks, type Cls, type Tok } from '../lib/parse';
import { C, F, MAX } from '../lib/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export const native = Platform.OS !== 'web';
export const buzz = (good: boolean) => {
  if (native) Haptics.notificationAsync(good ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning).catch(() => {});
};

let last = { key: '', at: 0 };
/** true si es el segundo golpe de un doble toque en el mismo sitio: no debe contar dos veces. */
export const twice = (key: string) => {
  const at = Date.now();
  if (key === last.key && at - last.at < 350) return true;
  last = { key, at };
  return false;
};

/** «fixed»: texto dentro de una ficha pequeña. Con la letra del móvil muy grande crece, pero con un tope para no salirse. */
export function T({ children, size = 17, bold, medium, color = C.ink, center, style, heading, en, fixed }: {
  children: ReactNode; size?: number; bold?: boolean; medium?: boolean; color?: string; center?: boolean; style?: StyleProp<TextStyle>; heading?: boolean; en?: boolean; fixed?: boolean | number;
}) {
  return (
    <Text accessibilityRole={heading ? 'header' : undefined} accessibilityLanguage={en ? 'en' : undefined} maxFontSizeMultiplier={fixed === true ? 1.3 : fixed || undefined}
      style={[{ fontFamily: bold ? F.bold : medium ? F.medium : F.body, fontSize: size, lineHeight: Math.round(size * (size > 22 ? 1.2 : 1.4)), color, textAlign: center ? 'center' : undefined }, style]}>
      {children}
    </Text>
  );
}

/** Botón gordo con borde inferior, como una tecla. */
export function Button({ label, onPress, icon, color = C.star, disabled, style }: { label: string; onPress: () => void; icon?: IconName; color?: string; disabled?: boolean; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} accessibilityState={{ disabled: !!disabled }} onPress={() => { if (!twice(label)) onPress(); }}
      style={({ pressed }) => [{
        minHeight: 58, borderRadius: 18, paddingHorizontal: 20, paddingVertical: 12, flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center',
        backgroundColor: color, borderBottomWidth: pressed ? 0 : 5, marginTop: pressed ? 5 : 0, borderColor: 'rgba(27,27,58,0.25)', opacity: disabled ? 0.4 : 1,
      }, style]}>
      {icon && <Ionicons name={icon} size={24} color={C.ink} />}
      <T bold size={19} center style={{ flexShrink: 1 }}>{label}</T>
    </Pressable>
  );
}

/** Dibujo de una palabra. Si lleva dos emojis, se encogen para que quepan. */
export function Pic({ pic, size }: { pic: string; size: number }) {
  const n = [...pic.replace(/\u200d./gu, '')].filter((x) => !/[\ufe0f\u20e3]|[\u{1F3FB}-\u{1F3FF}]/u.test(x)).length;
  const digits = /^\d+$/.test(pic);
  return <T fixed bold={/^\d/.test(pic)} size={digits ? (n > 2 ? size * 0.8 : size) : n > 2 ? size * 0.42 : n > 1 ? size * 0.6 : size}>{pic}</T>;
}

export function IconButton({ name, label, onPress, color = C.ink, size = 28 }: { name: IconName; label: string; onPress: () => void; color?: string; size?: number }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => { if (!twice(label)) onPress(); }} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={name} size={size} color={color} />
    </Pressable>
  );
}

export function Column({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ width: '100%', maxWidth: MAX, alignSelf: 'center', paddingHorizontal: 18 }, style]}>{children}</View>;
}

/** Un Palabro. Los que aún no conoces salen en silueta. */
export const Creature = memo(function Creature({ c, size, hidden, halo }: { c: Cls; size: number; hidden?: boolean; halo?: boolean }) {
  const body = hidden ? ART[c].replace(/(fill|stroke)="#[0-9A-Fa-f]+"/g, '$1="#7A76A8"') : ART[c];
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={hidden ? 'Un Palabro misterioso' : CLASSES[c].hero}
      style={halo && { backgroundColor: 'rgba(255,255,255,0.55)', borderRadius: size, padding: size * 0.1 }}>
      <SvgXml xml={`<svg viewBox="0 0 120 120">${body}</svg>`} width={size} height={size} />
    </View>
  );
});

/** Frase con cada palabra del color de su tipo. */
export function Colored({ line, size = 20, en }: { line: Tok[]; size?: number; en?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, rowGap: 6 }}>
      {chunks(line).map(({ k, i, before, after }) => (
        <View key={i} style={{ flexDirection: 'row', gap: 4, maxWidth: '100%' }}>
          {!!before && <T bold size={size} style={{ paddingVertical: 3 }}>{before}</T>}
          <View style={{ backgroundColor: CLASSES[k.c!].color, borderRadius: 9, paddingHorizontal: 9, paddingVertical: 3, flexShrink: 1 }}>
            <T medium size={size} en={en}>{k.t}</T>
          </View>
          {!!after && <T bold size={size} style={{ paddingVertical: 3 }}>{after}</T>}
        </View>
      ))}
    </View>
  );
}

export function Stars({ n, size = 16 }: { n: number; size?: number }) {
  return (
    <View accessible accessibilityLabel={`${n} de 3 estrellas`} style={{ flexDirection: 'row', backgroundColor: C.night, borderRadius: size, paddingHorizontal: size * 0.4, paddingVertical: size * 0.15 }}>
      {[1, 2, 3].map((i) => <Ionicons key={i} name="star" size={size} color={i <= n ? C.star : '#6A64A8'} />)}
    </View>
  );
}

let still = !native && typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
AccessibilityInfo.isReduceMotionEnabled().then((v) => { still = v; }).catch(() => {});

/** Balanceo suave, para burbujas y personajes. */
export function Bob({ children, delay = 0, by = 7, style }: { children: ReactNode; delay?: number; by?: number; style?: StyleProp<ViewStyle> }) {
  const y = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (still) return;
    const go = (toValue: number) => Animated.timing(y, { toValue, duration: 1300, delay: 0, useNativeDriver: native });
    const loop = Animated.loop(Animated.sequence([go(-by), go(0)]));
    const t = setTimeout(() => loop.start(), delay);
    return () => { clearTimeout(t); loop.stop(); };
  }, [y, by, delay]);
  return <Animated.View style={[style, { transform: [{ translateY: y }] }]}>{children}</Animated.View>;
}

/** Tiembla cada vez que cambia «on» (un fallo). Con las animaciones reducidas, se apaga un momento sin moverse. */
export function Shake({ children, on, style }: { children: ReactNode; on: number; style?: StyleProp<ViewStyle> }) {
  const x = useRef(new Animated.Value(0)).current;
  const light = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!on) return;
    if (still) return Animated.sequence([0.3, 1].map((toValue) => Animated.timing(light, { toValue, duration: 220, useNativeDriver: native }))).start();
    Animated.sequence([9, -9, 6, -6, 0].map((toValue) => Animated.timing(x, { toValue, duration: 55, useNativeDriver: native }))).start();
  }, [on, x, light]);
  return <Animated.View style={[style, { opacity: light, transform: [{ translateX: x }] }]}>{children}</Animated.View>;
}
