import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef, useState } from 'react';
import { TextInput, View } from 'react-native';

import type { Open } from '../data/exams';
import { info } from '../data/info';
import { useProgress } from '../lib/progress';
import { canListen, hush, listen } from '../lib/speech';
import { C, F } from '../lib/theme';
import { PlayButtons } from './SpeakPad';
import { Button, T, TextLink } from './ui';

const MARKS = [{ label: 'Sí', points: 1 }, { label: 'A medias', points: 0.5 }, { label: 'No', points: 0 }];

/** Pregunta abierta del examen: respondes, comparas con un ejemplo y te puntúas. */
export function OpenAnswer({ open, spoken, rate, onMark }: { open: Open; spoken: boolean; rate: number; onMark: (points: number) => void }) {
  const { quiet } = useProgress();
  const [text, setText] = useState('');
  const [listening, setListening] = useState(false);
  const [note, setNote] = useState('');
  const [shown, setShown] = useState(false);
  const [typing, setTyping] = useState(!spoken || quiet);
  const ear = useRef<ReturnType<typeof listen> | null>(null);
  useEffect(() => () => ear.current?.cancel(), []);

  const speak = () => {
    hush();
    setNote('');
    setText('');
    setListening(true);
    ear.current = listen('', {
      onPartial: setText,
      onDone: ([best]) => { setListening(false); setText(best ?? ''); },
      onProblem: (p) => {
        setListening(false);
        setNote(p === 'sin-voz' ? 'No te he oído. Prueba otra vez.' : 'No puedo usar el micrófono ahora. Responde en alto y compara, o escribe.');
      },
    }, 60_000);
  };
  const reveal = () => {
    ear.current?.cancel();
    setListening(false);
    hush();
    setShown(true);
  };

  return (
    <View style={{ gap: 18 }}>
      {/* En A0 las tareas de escribir se dan en español. */}
      <T heading bold size={24}>{open.ask}</T>
      {spoken && <PlayButtons text={open.ask} rate={rate} />}
      {typing ? (
        <TextInput value={text} onChangeText={setText} editable={!shown} multiline placeholder={`Escribe tu respuesta en ${info.name}`} placeholderTextColor={C.soft}
          accessibilityLabel="Tu respuesta" autoCorrect={false} spellCheck={false} maxLength={2000}
          style={{ minHeight: spoken ? 90 : 160, borderWidth: 2, borderColor: C.line, borderRadius: 14, padding: 14, fontFamily: F.body, fontSize: 17, color: C.ink, textAlignVertical: 'top' }} />
      ) : (
        <View style={{ gap: 10 }}>
          {canListen() && !shown && (
            <Button tone="quiet" icon={listening ? 'stop' : 'mic'} label={listening ? 'He terminado' : text ? 'Responder otra vez' : 'Responder'} onPress={() => (listening ? ear.current?.stop() : speak())} />
          )}
          {!canListen() && !shown && <T>Responde en alto. Después compara con el ejemplo.</T>}
          {!!text && <T size={18} lang="nl">{text}</T>}
          {!!note && <T color={C.soft}>{note}</T>}
          {!shown && !listening && <TextLink label="Prefiero escribir" onPress={() => setTyping(true)} />}
        </View>
      )}
      {!shown ? (
        <Button label="Comparar con un ejemplo" onPress={reveal} disabled={listening || (typing && !text.trim())} />
      ) : (
        <>
          <View style={{ backgroundColor: C.mist, borderRadius: 14, padding: 16, gap: 8 }}>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
              <Ionicons name="bulb" size={18} color={C.delft} />
              <T medium color={C.soft}>Una respuesta posible</T>
            </View>
            <T medium size={17} lang="nl">{open.model}</T>
            <T size={15} color={C.soft}>Te pedían: {open.es}</T>
          </View>
          <T medium>¿Tu respuesta hace lo que te pedían y se entiende? No tiene que ser igual ni perfecta.</T>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {MARKS.map((m) => <Button key={m.label} tone="quiet" label={m.label} onPress={() => onMark(m.points)} style={{ flex: 1, paddingHorizontal: 8 }} />)}
          </View>
        </>
      )}
    </View>
  );
}
