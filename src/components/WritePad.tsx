import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { info } from '../data/info';
import { ALMOST, PASS, score, type Score } from '../lib/score';
import { C, F } from '../lib/theme';
import { Button, T, TextLink } from './ui';

/** Alternativa al micrófono: se escribe la frase y se corrige palabra por palabra. */
export function WritePad({ target, onResult, onSpeak }: { target: string; onResult: (ok: boolean) => void; onSpeak?: () => void }) {
  const [text, setText] = useState('');
  const [result, setResult] = useState<Score | null>(null);
  const [focused, setFocused] = useState(false);

  const check = () => {
    if (!text.trim()) return;
    const r = score(target, [text]);
    setResult(r);
    onResult(r.value >= PASS);
  };

  const value = result?.value ?? 0;
  const verdict = !result ? null
    : value === 1 ? { text: '¡Perfecto!', fg: C.ok, bg: C.okBg }
    : value >= PASS ? { text: 'Bien. Mira lo que está marcado.', fg: C.ok, bg: C.okBg }
    : value >= ALMOST ? { text: 'Casi. Corrige lo que está marcado.', fg: C.almost, bg: C.almostBg }
    : { text: 'No es esa frase. Se escribe así:', fg: C.bad, bg: C.badBg };

  return (
    <View style={{ gap: 12, width: '100%' }}>
      <TextInput
        value={text}
        onChangeText={(t) => { setText(t); setResult(null); }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onSubmitEditing={check}
        submitBehavior="submit"
        returnKeyType="done"
        placeholder={info.latin ? 'Con letras rusas o latinas' : `Escríbelo en ${info.name}`}
        placeholderTextColor={C.soft}
        accessibilityLabel={`Escríbelo en ${info.name}`}
        autoCorrect={false}
        autoCapitalize="none"
        spellCheck={false}
        maxLength={200}
        style={{ minHeight: 56, borderWidth: 2, borderColor: result ? verdict!.fg : focused ? C.delft : C.line, borderRadius: 14, paddingHorizontal: 16, fontFamily: F.body, fontSize: 18, color: C.ink, outlineWidth: 0, outlineStyle: 'solid' }}
      />
      {!result && <Button tone="quiet" label="Comprobar" onPress={check} disabled={!text.trim()} />}
      {verdict && result && (
        <View accessibilityLiveRegion="polite" style={{ borderRadius: 14, padding: 16, gap: 8, backgroundColor: verdict.bg }}>
          <T medium color={verdict.fg}>{verdict.text}</T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
            {result.words.map((w, i) => (
              <T key={i} medium size={18} lang="nl"
                color={w.state === 'bien' ? C.ok : w.state === 'casi' ? C.almost : C.bad}
                style={w.state !== 'bien' && { textDecorationLine: 'underline' }}>
                {w.word}
              </T>
            ))}
          </View>
        </View>
      )}
      {onSpeak && (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="mic" size={18} color={C.soft} />
          <TextLink label="Prefiero hablar" onPress={onSpeak} />
        </View>
      )}
    </View>
  );
}
