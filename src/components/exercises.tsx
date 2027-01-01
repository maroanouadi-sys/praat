import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Phrase } from '../data/course';
import { info } from '../data/info';
import { isOrderRight, type Exercise } from '../lib/exercises';
import { useProgress } from '../lib/progress';
import { say } from '../lib/speech';
import { C } from '../lib/theme';
import { PlayButtons, SpeakPad } from './SpeakPad';
import { Button, Read, T, TextLink } from './ui';

type Common = { rate: number; onResult: (ok: boolean) => void };
type Of<K extends Exercise['kind']> = Extract<Exercise, { kind: K }>;

/** Lo que suena solo se calla en modo silencio; lo que se pide con un botón suena siempre. */
function useAutoSay() {
  const { quiet } = useProgress();
  return (text: string, rate: number) => {
    if (!quiet) say(text, rate);
  };
}

export function Repeat({ phrase, rate, onResult }: Common & { phrase: Phrase }) {
  const { quiet } = useProgress();
  const auto = useAutoSay();
  useEffect(() => auto(phrase.nl, rate), [phrase, rate]);
  return (
    <View style={s.fill}>
      <View style={{ gap: 16 }}>
        <T color={C.soft} medium>{quiet ? 'Lee y escribe' : 'Escucha y repite'}</T>
        <View style={{ gap: 6 }}>
          <T heading bold size={34} lang="nl">{phrase.nl}</T>
          {phrase.pron ? <T size={18} color={C.delft} medium>{phrase.pron}</T> : <Read text={phrase.nl} size={18} />}
          <T size={18}>{phrase.es}</T>
        </View>
        <PlayButtons text={phrase.nl} rate={rate} />
        {phrase.tip && <View style={s.tip}><T>{phrase.tip}</T></View>}
      </View>
      <SpeakPad target={phrase.nl} onResult={onResult} />
    </View>
  );
}

export function Recall({ phrase, rate, onResult }: Common & { phrase: Phrase }) {
  const { quiet } = useProgress();
  const auto = useAutoSay();
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <View style={s.fill}>
      <View style={{ gap: 16 }}>
        <T color={C.soft} medium>{quiet ? `Escríbelo en ${info.name}` : `Dilo en ${info.name}`}</T>
        <T heading bold size={34}>{phrase.es}</T>
        {shown || done ? (
          <View style={{ gap: 12 }}>
            <T bold size={24} color={C.delft} lang="nl">{phrase.nl}</T>
            {phrase.pron ? <T color={C.soft}>{phrase.pron}</T> : <Read text={phrase.nl} size={16} />}
            <PlayButtons text={phrase.nl} rate={rate} />
          </View>
        ) : (
          <View style={{ alignItems: 'flex-start', marginLeft: -8 }}>
            <TextLink label="No me acuerdo: ver la frase" onPress={() => { setShown(true); auto(phrase.nl, rate); }} />
          </View>
        )}
      </View>
      {/* Si has mirado la frase, la dices igual, pero cuenta como «por repasar». */}
      <SpeakPad target={phrase.nl} onResult={(ok) => { setDone(true); onResult(ok && !shown); }} />
    </View>
  );
}

export function Listen({ exercise, rate, onResult }: Common & { exercise: Of<'escuchar'> }) {
  const { phrase, options } = exercise;
  const { quiet } = useProgress();
  const auto = useAutoSay();
  const [pick, setPick] = useState<string | null>(null);
  useEffect(() => auto(phrase.nl, rate), [phrase, rate]);
  return (
    <View style={{ gap: 22 }}>
      <T heading bold size={28}>{quiet ? '¿Qué significa?' : '¿Qué has oído?'}</T>
      {quiet && <T bold size={26} color={C.delft} lang="nl">{phrase.nl}</T>}
      <PlayButtons text={phrase.nl} rate={rate} />
      <View style={{ gap: 10 }}>
        {options.map((o) => {
          const right = pick !== null && o === phrase.es;
          const wrong = o === pick && !right;
          return (
            <Pressable
              key={o}
              accessibilityRole="button"
              accessibilityLabel={right ? `${o}. Correcta` : wrong ? `${o}. Incorrecta` : o}
              disabled={pick !== null}
              onPress={() => { setPick(o); onResult(o === phrase.es); }}
              style={[s.option, right && { borderColor: C.ok, backgroundColor: C.okBg }, wrong && { borderColor: C.bad, backgroundColor: C.badBg }]}>
              <T size={18} style={{ flex: 1 }}>{o}</T>
              {(right || wrong) && <Ionicons name={right ? 'checkmark-circle' : 'close-circle'} size={24} color={right ? C.ok : C.bad} />}
            </Pressable>
          );
        })}
      </View>
      {pick !== null && !quiet && <T medium size={20} color={C.delft} lang="nl">{phrase.nl}</T>}
    </View>
  );
}

export function Order({ exercise, rate, onResult }: Common & { exercise: Of<'ordenar'> }) {
  const { phrase, tiles } = exercise;
  const auto = useAutoSay();
  const [picked, setPicked] = useState<number[]>([]);
  const [right, setRight] = useState<boolean | null>(null);
  const full = picked.length === tiles.length;

  const check = () => {
    const ok = isOrderRight(phrase, picked.map((i) => tiles[i]));
    setRight(ok);
    auto(phrase.nl, rate);
    onResult(ok);
  };

  return (
    <View style={{ gap: 20 }}>
      <T color={C.soft} medium>Ordena la frase</T>
      <T heading bold size={28}>{phrase.es}</T>
      <View style={[s.answer, right !== null && { borderColor: right ? C.ok : C.bad }]}>
        {picked.map((i) => (
          <Tile key={i} word={tiles[i]} disabled={right !== null} onPress={() => setPicked(picked.filter((x) => x !== i))} filled />
        ))}
      </View>
      <View style={s.tiles}>
        {tiles.map((word, i) => !picked.includes(i) && <Tile key={i} word={word} onPress={() => setPicked([...picked, i])} />)}
      </View>
      {right === null && full && <Button tone="quiet" label="Comprobar" onPress={check} />}
      {right !== null && (
        <View accessibilityLiveRegion="polite" style={[s.tip, { backgroundColor: right ? C.okBg : C.badBg }]}>
          <T medium color={right ? C.ok : C.bad}>{right ? '¡Eso es!' : 'El orden correcto es:'}</T>
          <T medium size={19} lang="nl">{phrase.nl}</T>
        </View>
      )}
    </View>
  );
}

function Tile({ word, onPress, filled, disabled }: { word: string; onPress: () => void; filled?: boolean; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={[s.tile, filled && { backgroundColor: C.delft, borderColor: C.delft }]}>
      <T medium size={18} color={filled ? C.paper : C.ink} lang="nl">{word}</T>
    </Pressable>
  );
}

export function Dialogue({ exercise, rate, onSpoken, onDone, onGrow }: {
  exercise: Of<'dialogo'>; rate: number; onSpoken: () => void; onDone: () => void; onGrow: () => void;
}) {
  const { scene, lines } = exercise;
  const { quiet } = useProgress();
  const auto = useAutoSay();
  const [clue, setClue] = useState(false);
  // `at` es la primera línea que todavía no se ha dicho y que le toca al alumno.
  const firstTurn = (from: number) => {
    let i = from;
    while (i < lines.length && lines[i].who === 'otro') i++;
    return i;
  };
  const [at, setAt] = useState(() => firstTurn(0));
  const [said, setSaid] = useState(false);
  const over = at >= lines.length;

  useEffect(() => {
    const before = lines[at - 1];
    if (before?.who === 'otro') auto(before.nl, rate);
  }, [at, lines, rate]);

  const advance = () => {
    const nextAt = firstTurn(at + 1);
    setSaid(false);
    setClue(false);
    setAt(nextAt);
    if (nextAt >= lines.length) onDone();
  };

  return (
    <View style={{ gap: 14 }} onLayout={onGrow}>
      <T color={C.soft} medium>Ahora, en la vida real</T>
      <T heading bold size={26}>{scene}</T>
      {lines.slice(0, at).map((l, i) => (
        <Pressable
          key={i}
          accessibilityRole="button"
          accessibilityHint="Toca para escuchar"
          onPress={() => say(l.nl, rate)}
          style={[s.bubble, l.who === 'tu' ? s.mine : s.theirs]}>
          <T medium size={18} lang="nl" color={l.who === 'tu' ? C.paper : C.ink}>{l.nl}</T>
          <T size={15} color={l.who === 'tu' ? '#D8E1F7' : C.soft}>{l.es}</T>
        </Pressable>
      ))}
      {!over && (
        <View style={s.turn}>
          <T size={15} color={C.soft}>{quiet ? 'Te toca. Escribe:' : 'Te toca. Di:'}</T>
          <T bold size={21} center>{lines[at].es}</T>
          {clue && <T medium size={18} color={C.delft} center lang="nl">{lines[at].nl}</T>}
          <SpeakPad key={at} compact target={lines[at].nl} onResult={() => { setSaid(true); onSpoken(); }} />
          {said ? (
            <Button tone="quiet" label="Seguir la conversación" onPress={advance} style={{ alignSelf: 'stretch' }} />
          ) : (
            <TextLink label="Dame una pista" onPress={() => { setClue(true); auto(lines[at].nl, 0.7); }} />
          )}
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  fill: { flexGrow: 1, justifyContent: 'space-between', gap: 28 },
  tip: { backgroundColor: '#FFE9D9', borderRadius: 14, padding: 16, gap: 4 },
  option: { minHeight: 60, borderRadius: 14, borderWidth: 2, borderColor: C.line, paddingHorizontal: 18, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  answer: { minHeight: 68, borderBottomWidth: 3, borderColor: C.line, flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingBottom: 10, alignItems: 'flex-end' },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, minHeight: 56 },
  tile: { minHeight: 48, borderRadius: 12, borderWidth: 2, borderColor: C.line, backgroundColor: C.paper, paddingHorizontal: 16, justifyContent: 'center' },
  bubble: { maxWidth: '85%', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 11 },
  theirs: { alignSelf: 'flex-start', backgroundColor: C.mist, borderBottomLeftRadius: 4 },
  mine: { alignSelf: 'flex-end', backgroundColor: C.delft, borderBottomRightRadius: 4 },
  turn: { alignItems: 'center', gap: 12, borderTopWidth: 1, borderColor: C.line, paddingTop: 18 },
});
