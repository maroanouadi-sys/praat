import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { CLASSES } from '../data/classes';
import { chunks, text, type Cls, type Pair, type Stage, type Word } from '../lib/parse';
import { canSpell, others, ownWords, pick, shuffle, stageQuiz, strangers, type Game, type Question } from '../lib/quiz';
import { useSave } from '../lib/save';
import { say } from '../lib/speech';
import { C } from '../lib/theme';
import { Bob, Button, buzz, Colored, Creature, Pic, Shake, T, twice } from './ui';

type Done = (errors: number) => void;
export type Play = { words: Word[]; lines: Pair[]; c: Cls; quiz: Question[] };
export const playOf = (s: Stage): Play => ({ words: s.words, lines: s.lines, c: s.c, quiz: stageQuiz(s) });

const useSay = () => {
  const { save } = useSave();
  return (t: string) => say(t, save.slow);
};

function Task({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <View style={{ gap: 16 }}>
      <View style={{ gap: 2 }}>
        <T heading bold size={25}>{title}</T>
        {sub && <T color={C.soft}>{sub}</T>}
      </View>
      {children}
    </View>
  );
}

/** «congratulations» no cabe en una carta ni en una burbuja de un móvil pequeño. */
const fits = (w: Word) => w.en.length < 13;

const box = { borderRadius: 18, borderWidth: 3, borderColor: C.line, backgroundColor: C.paper, alignItems: 'center', justifyContent: 'center' } as const;

function Speaker({ onPress }: { onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Escuchar" onPress={onPress}
      style={({ pressed }) => ({ width: 104, height: 104, borderRadius: 52, backgroundColor: C.night, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', opacity: pressed ? 0.7 : 1 })}>
      <Ionicons name="volume-high" size={52} color="#fff" />
    </Pressable>
  );
}

/** Escucha la palabra y toca su dibujo. */
function Listen({ words, onDone }: Play & { onDone: Done }) {
  const speak = useSay();
  const [rounds] = useState(() => pick(words, 5).map((w) => ({ w, options: shuffle([w, ...others(w, words, 3)]) })));
  const [at, setAt] = useState(0);
  const [bad, setBad] = useState<string[]>([]);
  const [errors, setErrors] = useState(0);
  const [won, setWon] = useState(false);
  const [show, setShow] = useState(false);
  const { w, options } = rounds[at];
  useEffect(() => { speak(w.en); }, [w]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => {
    if (at + 1 === rounds.length) return onDone(errors);
    setAt(at + 1); setBad([]); setWon(false); setShow(false);
  };
  const tap = (o: Word) => {
    if (won || bad.includes(o.en)) return;
    if (o === w) { buzz(true); setWon(true); speak(w.en); } else { buzz(false); setErrors(errors + 1); setBad([...bad, o.en]); }
  };
  return (
    <Task title="¿Qué has oído?" sub={`Toca el dibujo. ${at + 1} de ${rounds.length}`}>
      <Speaker onPress={() => speak(w.en)} />
      <View style={{ minHeight: 48, justifyContent: 'center' }}>
        {won || show ? <T bold size={26} center en>{w.en}{won ? ` = ${w.es}` : ''}</T> : (
          <Pressable accessibilityRole="button" onPress={() => setShow(true)} style={{ minHeight: 48, justifyContent: 'center' }}>
            <T medium center color={C.soft} style={{ textDecorationLine: 'underline' }}>No lo oigo</T>
          </Pressable>
        )}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {options.map((o) => (
          <Shake key={o.en} on={bad.includes(o.en) ? 1 : 0} style={{ width: '47%', flexGrow: 1 }}>
            <Pressable accessibilityRole="button" accessibilityLabel={o.es} onPress={() => tap(o)}
              style={[box, { height: 104 }, won && o === w && { borderColor: C.ok, backgroundColor: C.okBg }, bad.includes(o.en) && { opacity: 0.35 }]}>
              <Pic pic={o.pic} size={46} />
            </Pressable>
          </Shake>
        ))}
      </View>
      {won && <Button label="Siguiente" onPress={next} />}
    </Task>
  );
}

/** Parejas de dibujo y palabra inglesa. Aquí no se cuentan fallos: es cuestión de memoria. */
function Memory({ words, onDone }: Play & { onDone: Done }) {
  const speak = useSay();
  const [cards] = useState(() => {
    const short = words.filter(fits);
    const [first] = pick(short, 1);
    return shuffle([first, ...others(first, short, 5)].flatMap((w) => [{ w, side: 'pic' }, { w, side: 'en' }]));
  });
  const [up, setUp] = useState<number[]>([]);
  const [won, setWon] = useState<string[]>([]);
  useEffect(() => {
    if (up.length < 2) return;
    const match = cards[up[0]].w === cards[up[1]].w;
    const t = setTimeout(() => {
      if (match) { setWon((x) => [...x, cards[up[0]].w.en]); }
      setUp([]);
    }, match ? 450 : 1000);
    return () => clearTimeout(t);
  }, [up, cards]);
  const flip = (i: number) => {
    if (up.length > 1 || up.includes(i) || won.includes(cards[i].w.en)) return;
    if (cards[i].side === 'en' || up.length) speak(cards[i].w.en);
    if (up.length && cards[up[0]].w === cards[i].w) buzz(true);
    setUp([...up, i]);
  };
  return (
    <Task title="Encuentra las parejas" sub="Une cada dibujo con su palabra en inglés.">
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {cards.map((k, i) => {
          const done = won.includes(k.w.en);
          const open = done || up.includes(i);
          return (
            <Pressable key={i} accessibilityRole="button" accessibilityLabel={open ? (k.side === 'en' ? k.w.en : k.w.es) : `Carta ${i + 1}`} onPress={() => flip(i)}
              style={[box, { width: '30%', flexGrow: 1, minHeight: 88, padding: 4 }, !open && { backgroundColor: C.night, borderColor: C.night }, done && { borderColor: C.ok, backgroundColor: C.okBg }]}>
              {!open ? <Ionicons name="help" size={34} color="#8F88D6" />
                : k.side === 'en' ? <T fixed={1.1} bold size={k.w.en.length > 9 ? 13 : 17} center en>{k.w.en}</T>
                : <><Pic pic={k.w.pic} size={30} /><T fixed size={13} center style={{ lineHeight: 15 }}>{k.w.es.split(',')[0]}</T></>}
            </Pressable>
          );
        })}
      </View>
      {won.length * 2 === cards.length && <Button label="Siguiente" onPress={() => onDone(0)} />}
    </Task>
  );
}

/** Explota solo las burbujas de un tipo de palabra. */
function Hunt({ words, c, onDone }: Play & { onDone: Done }) {
  const info = CLASSES[c];
  const speak = useSay();
  const [items] = useState(() => {
    const good = pick(ownWords(words.filter(fits), c), 6);
    return shuffle([...good, ...strangers(c, 12 - good.length)]);
  });
  const goal = items.filter((w) => w.c === c).length;
  const [popped, setPopped] = useState<string[]>([]);
  const [bad, setBad] = useState<Record<string, number>>({});
  const [last, setLast] = useState<Word | null>(null);
  const errors = Object.values(bad).reduce((a, b) => a + b, 0);
  const tap = (w: Word) => {
    if (twice(w.en)) return;
    speak(w.en);
    setLast(w);
    if (w.c === c) { buzz(true); setPopped([...popped, w.en]); } else { buzz(false); setBad({ ...bad, [w.en]: (bad[w.en] ?? 0) + 1 }); }
  };
  return (
    <Task title={`¡Atrapa los ${goal} ${info.many.toLowerCase()}!`.replace(/los (\d) (interjecciones|conjunciones|preposiciones)/, 'las $1 $2')} sub={`${info.job}. En inglés: ${info.en}.`}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 76 }} accessibilityLiveRegion="polite">
        <Creature c={c} size={72} />
        <T medium style={{ flex: 1 }} color={last && last.c !== c ? C.bad : C.ink}>
          {!last ? 'Toca las burbujas que son como yo.' : last.c === c ? `¡Sí! ${last.en}: ${last.es}.` : `Uy, «${last.en}» es ${CLASSES[last.c].name}: ${CLASSES[last.c].job.toLowerCase()}.`}
        </T>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {items.map((w, i) => popped.includes(w.en) ? (
          <View key={w.en} style={{ width: '30%', flexGrow: 1, height: 86, alignItems: 'center', justifyContent: 'center' }}><Ionicons name="star" size={36} color={C.star} /></View>
        ) : (
          <Bob key={w.en} delay={(i * 170) % 900} by={5} style={{ width: '30%', flexGrow: 1 }}>
            <Shake on={bad[w.en] ?? 0}>
              <Pressable accessibilityRole="button" accessibilityLabel={w.en} onPress={() => tap(w)}
                style={{ minHeight: 86, borderRadius: 43, backgroundColor: '#DDF1FF', borderWidth: 3, borderColor: '#A9D8FA', alignItems: 'center', justifyContent: 'center', padding: 4 }}>
                <T fixed={1.1} bold size={w.en.length > 9 ? 13 : 17} center en style={{ lineHeight: 20 }}>{w.en}</T>
                <T fixed size={13} center color={C.soft} style={{ lineHeight: 15 }}>{w.es.split(',')[0]}</T>
              </Pressable>
            </Shake>
          </Bob>
        ))}
      </View>
      {popped.length === goal && <Button label="Siguiente" onPress={() => onDone(errors)} />}
    </Task>
  );
}

/** Dos casas: cada palabra va con su Palabro. */
function Sort({ words, c, onDone }: Play & { onDone: Done }) {
  const speak = useSay();
  const [{ rival, items }] = useState(() => {
    const rival: Cls = c === 'n' ? 'v' : pick((['n', 'v', 'a'] as Cls[]).filter((k) => k !== c), 1)[0];
    return { rival, items: shuffle([...pick(ownWords(words, c, rival), 5), ...strangers(c, 4, Math.random, rival)]) };
  });
  const [at, setAt] = useState(0);
  const [errors, setErrors] = useState(0);
  const [won, setWon] = useState(false);
  const w = items[at];
  const tap = (k: Cls) => {
    if (won) return;
    if (k !== w.c) { if (!twice(`${at}${k}`)) { buzz(false); setErrors(errors + 1); } return; }
    buzz(true); speak(w.en); setWon(true);
  };
  const next = useRef(() => {});
  useEffect(() => {
    next.current = () => {
      if (at + 1 === items.length) return onDone(errors);
      setAt(at + 1); setWon(false);
    };
  });
  // Si se sale de la pantalla antes, no debe seguir jugando solo.
  useEffect(() => {
    if (!won) return;
    const t = setTimeout(() => next.current(), 900);
    return () => clearTimeout(t);
  }, [won]);
  return (
    <Task title="¿A qué casa va?" sub={`Lleva cada palabra con su amigo. ${at + 1} de ${items.length}`}>
      <Shake on={errors}>
        <View style={[box, { paddingVertical: 18, gap: 4 }, won && { borderColor: C.ok, backgroundColor: C.okBg }]}>
          <Pic pic={w.pic} size={54} />
          <T bold size={28} en>{w.en}</T>
          <T color={C.soft}>{w.es}</T>
        </View>
      </Shake>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {[c, rival].map((k) => (
          <Pressable key={k} accessibilityRole="button" accessibilityLabel={`Casa: ${CLASSES[k].name}`} onPress={() => tap(k)}
            style={({ pressed }) => ({ flex: 1, borderRadius: 20, backgroundColor: CLASSES[k].color, alignItems: 'center', paddingVertical: 16, paddingHorizontal: 6, opacity: pressed ? 0.75 : 1 })}>
            <View style={{ backgroundColor: 'rgba(255,255,255,0.55)', borderRadius: 60, padding: 8 }}><Creature c={k} size={82} /></View>
            <T bold size={17} center style={{ marginTop: 8 }}>{CLASSES[k].name}</T>
            <T size={14} center en>{CLASSES[k].en}</T>
          </Pressable>
        ))}
      </View>
    </Task>
  );
}

/** Ordena los bloques de colores para montar la frase. */
function Build({ lines, onDone }: Play & { onDone: Done }) {
  const speak = useSay();
  const [rounds] = useState(() => pick(lines, 2).map((l) => ({ l, tiles: shuffle(l.en.filter((k) => k.c)) })));
  const [at, setAt] = useState(0);
  const [used, setUsed] = useState<number[]>([]);
  const [errors, setErrors] = useState(0);
  const [miss, setMiss] = useState<Record<number, number>>({});
  const { l, tiles } = rounds[at];
  const goal = l.en.filter((k) => k.c);
  const won = used.length === goal.length;
  const capitals = goal.filter((k) => /^[A-Z]/.test(k.t)).length;
  let count = 0;
  const shown = l.en.filter((k) => (k.c ? count++ < used.length : count > 0 && count <= used.length));
  const tap = (i: number) => {
    if (tiles[i].t !== goal[used.length].t) { if (twice(`${at}-${i}`)) return; buzz(false); setErrors(errors + 1); return setMiss({ ...miss, [i]: (miss[i] ?? 0) + 1 }); }
    const all = used.length + 1 === goal.length;
    speak(all ? text(l.en) : tiles[i].t);
    if (all) buzz(true);
    setUsed([...used, i]);
  };
  const next = () => {
    if (at + 1 === rounds.length) return onDone(errors);
    setAt(at + 1); setUsed([]); setMiss({});
  };
  return (
    <Task title="Monta la frase en inglés" sub={`Cada color es un tipo de palabra. ${capitals === 1 ? 'Empieza por la que lleva mayúscula.' : 'Fíjate en la frase en español.'}`}>
      <Colored line={l.es} size={18} />
      <View style={[box, { minHeight: 96, padding: 12, alignItems: 'flex-start' }, won && { borderColor: C.ok, backgroundColor: C.okBg }]}>
        {used.length ? <Colored line={shown} size={20} en /> : <T color={C.soft}>Toca los bloques en orden.</T>}
      </View>
      {won ? (
        <>
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            <Ionicons name="megaphone" size={26} color={C.ok} /><T medium style={{ flex: 1 }}>¡Eso es! Ahora repítela en voz alta.</T>
          </View>
          <Button label="Escuchar otra vez" icon="volume-high" color={C.mist} onPress={() => speak(text(l.en))} />
          <Button label="Siguiente" onPress={next} />
        </>
      ) : (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {tiles.map((k, i) => (
            <Shake key={i} on={miss[i] ?? 0}>
              <Pressable accessibilityRole="button" accessibilityLabel={k.t} disabled={used.includes(i)} onPress={() => tap(i)}
                style={{ minHeight: 52, minWidth: 52, paddingHorizontal: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: CLASSES[k.c!].color, borderBottomWidth: 4, borderColor: 'rgba(27,27,58,0.25)', opacity: used.includes(i) ? 0.15 : 1 }}>
                <T bold size={19} en>{k.t}</T>
              </Pressable>
            </Shake>
          ))}
        </View>
      )}
    </Task>
  );
}

/** Escribe la palabra tocando sus letras. */
function Spell({ words, onDone }: Play & { onDone: Done }) {
  const speak = useSay();
  const [rounds] = useState(() => pick(words.filter(canSpell), 3).map((w) => ({ w, letters: shuffle([...w.en]) })));
  const [at, setAt] = useState(0);
  const [used, setUsed] = useState<number[]>([]);
  const [errors, setErrors] = useState(0);
  const [miss, setMiss] = useState<Record<number, number>>({});
  const { w, letters } = rounds[at];
  const won = used.length === w.en.length;
  useEffect(() => { speak(w.en); }, [w]); // eslint-disable-line react-hooks/exhaustive-deps
  const tap = (i: number) => {
    if (letters[i] !== w.en[used.length]) { if (twice(`${at}-${i}`)) return; buzz(false); setErrors(errors + 1); return setMiss({ ...miss, [i]: (miss[i] ?? 0) + 1 }); }
    if (used.length + 1 === w.en.length) { buzz(true); speak(w.en); }
    setUsed([...used, i]);
  };
  const next = () => {
    if (at + 1 === rounds.length) return onDone(errors);
    setAt(at + 1); setUsed([]); setMiss({});
  };
  return (
    <Task title="Escríbela con letras" sub={`Escucha y toca las letras. ${at + 1} de ${rounds.length}`}>
      <Pressable accessibilityRole="button" accessibilityLabel="Escuchar" onPress={() => speak(w.en)} style={[box, { paddingVertical: 14 }]}>
        <Pic pic={w.pic} size={56} />
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}><Ionicons name="volume-high" size={22} color={C.soft} /><T color={C.soft}>{w.es}</T></View>
      </Pressable>
      <View accessible accessibilityLabel={`Llevas ${used.length} de ${w.en.length} letras`} style={{ flexDirection: 'row', justifyContent: 'center', gap: 5 }}>
        {[...w.en].map((l, i) => (
          <View key={i} style={{ flex: 1, maxWidth: 44, height: 50, borderBottomWidth: 5, borderColor: i < used.length ? C.ok : C.line, alignItems: 'center', justifyContent: 'center' }}>
            <T fixed bold size={27} color={won ? C.ok : C.ink}>{i < used.length ? l : ' '}</T>
          </View>
        ))}
      </View>
      {won ? <Button label="Siguiente" onPress={next} /> : (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
          {letters.map((l, i) => (
            <Shake key={i} on={miss[i] ?? 0}>
              <Pressable accessibilityRole="button" accessibilityLabel={`Letra ${l}`} disabled={used.includes(i)} onPress={() => tap(i)}
                style={{ width: 56, height: 56, borderRadius: 14, backgroundColor: C.star, borderBottomWidth: 4, borderColor: 'rgba(27,27,58,0.25)', alignItems: 'center', justifyContent: 'center', opacity: used.includes(i) ? 0.15 : 1 }}>
                <T fixed bold size={26}>{l}</T>
              </Pressable>
            </Shake>
          ))}
        </View>
      )}
    </Task>
  );
}

/** Preguntas de una en una. Si fallas, ves la buena y sigues. */
export function Quiz({ quiz, onDone, onStep, title = 'Quiz' }: { quiz: Question[]; onDone: Done; onStep?: (at: number) => void; title?: string }) {
  const speak = useSay();
  const [at, setAt] = useState(0);
  const [errors, setErrors] = useState(0);
  const [chosen, setChosen] = useState<string | number | null>(null);
  const q = quiz[at];
  const right = chosen === null ? null : q.kind === 'tap' ? q.line[chosen as number].c === q.c : chosen === q.answer;
  useEffect(() => { if (q.kind === 'choice' && q.say) speak(q.say); }, [q]); // eslint-disable-line react-hooks/exhaustive-deps
  const choose = (x: string | number, ok: boolean) => {
    if (chosen !== null) return;
    setChosen(x); buzz(ok);
    if (!ok) setErrors(errors + 1);
    if (q.kind === 'tap') speak(text(q.line));
    else if (q.pic) speak(q.answer);
  };
  const next = () => {
    if (at + 1 === quiz.length) return onDone(errors);
    setAt(at + 1); setChosen(null); onStep?.(at + 1);
  };
  const name = q.kind === 'tap' ? CLASSES[q.c].name : '';
  return (
    <Task title={q.kind === 'tap' ? `Toca ${/ón$/.test(name) ? 'la' : 'el'} ${name}` : q.ask} sub={`${title}: pregunta ${at + 1} de ${quiz.length}`}>
      {q.kind === 'tap' ? (
        <>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            {chunks(q.line).map(({ k, i, after }) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <Pressable accessibilityRole="button" accessibilityLabel={k.t} onPress={() => choose(i, k.c === q.c)}
                style={{ minHeight: 54, minWidth: 48, alignItems: 'center', paddingHorizontal: 14, borderRadius: 14, justifyContent: 'center', borderWidth: 3, borderColor: chosen === i ? (right ? C.ok : C.bad) : C.line, backgroundColor: chosen !== null ? CLASSES[k.c!].color : C.paper }}>
                <T bold size={21} en>{k.t}</T>
              </Pressable>
              {!!after && <T bold size={24}>{after}</T>}
              </View>
            ))}
          </View>
          <T color={C.soft}>{text(q.es)}</T>
        </>
      ) : (
        <>
          {q.pic && <View style={{ alignItems: 'center' }}><Pic pic={q.pic} size={64} /></View>}
          {q.options.map((o) => {
            const good = chosen !== null && o === q.answer;
            const wrong = chosen === o && !right;
            return (
              <Pressable key={o} accessibilityRole="button" accessibilityLabel={o} onPress={() => choose(o, o === q.answer)}
                style={[box, { minHeight: 62, padding: 12, flexDirection: 'row', gap: 10 }, good && { borderColor: C.ok, backgroundColor: C.okBg }, wrong && { borderColor: C.bad, backgroundColor: C.badBg }]}>
                <T medium size={19} center style={{ flexShrink: 1 }}>{o}</T>
                {(good || wrong) && <Ionicons name={good ? 'checkmark-circle' : 'close-circle'} size={24} color={good ? C.ok : C.bad} />}
              </Pressable>
            );
          })}
        </>
      )}
      {right !== null && (
        <>
          <View accessibilityLiveRegion="polite"><T bold color={right ? C.ok : C.bad}>
            {right ? '¡Muy bien!' : q.kind === 'tap' ? `Casi. Era «${q.line.filter((k) => k.c === q.c).map((k) => k.t).join('» o «')}».` : `Casi. Es «${q.answer}».`}
          </T></View>
          <Button label="Siguiente" onPress={next} />
        </>
      )}
    </Task>
  );
}

export function PlayGame({ game, play, onDone }: { game: Game; play: Play; onDone: Done }) {
  const P = { listen: Listen, memory: Memory, hunt: Hunt, sort: Sort, build: Build, spell: Spell, quiz: Quiz }[game];
  return <P {...play} onDone={onDone} />;
}
