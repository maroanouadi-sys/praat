import { Pressable, View } from 'react-native';

import { C } from '../lib/theme';
import { T } from './ui';

export function Chips<V extends string>({ options, value, onChange, stretch }: {
  options: { value: V; label: string }[]; value: V; onChange: (v: V) => void; stretch?: boolean;
}) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: stretch ? 'nowrap' : 'wrap', gap: stretch && options.length > 5 ? 4 : 8 }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable key={o.value} accessibilityRole="button" accessibilityLabel={o.label} accessibilityState={{ selected: on }} onPress={() => onChange(o.value)}
            style={{ flex: stretch ? 1 : undefined, minHeight: 44, borderRadius: 12, paddingHorizontal: stretch ? 2 : 14, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.delft : C.paper, borderWidth: 2, borderColor: on ? C.paper : C.line }}>
            <T medium size={stretch ? 14 : 15} color={on ? C.paper : C.ink}>{o.label}</T>
          </Pressable>
        );
      })}
    </View>
  );
}
