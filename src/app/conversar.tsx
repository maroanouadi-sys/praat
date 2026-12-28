import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, TextInput, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { info } from '../data/info';
import { Button, Column, IconButton, T, TextLink } from '../components/ui';
import { problemText, useBrain } from '../lib/brain';
import { useProgress } from '../lib/progress';
import { canListen, hush, listen, say } from '../lib/speech';
import { C, F } from '../lib/theme';
import { chatMessages, MAX_MS, MAX_TEXT, MAX_TURNS, readReply, readReport, reportPrompt, SCENES, type Report, type Scene, type Turn } from '../lib/tutor';

export default function Conversar() {
  const insets = useSafeAreaInsets();
  const { level, rate, finish } = useProgress();
  const brain = useBrain();
  const [scene, setScene] = useState<Scene | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState<'responde' | 'resume' | null>(null);
  const [problem, setProblem] = useState('');
  const [report, setReport] = useState<Report | null>(null);
  const [text, setText] = useState('');
  const [listening, setListening] = useState(false);
  const [mic, setMic] = useState(canListen);
  const [hint, setHint] = useState(false);
  const [shown, setShown] = useState<number[]>([]);

  const request = useRef<AbortController | null>(null);
  const ear = useRef<ReturnType<typeof listen> | null>(null);
  const started = useRef(0);
  const scroll = useRef<ScrollViewInstance>(null);

  useEffect(() => () => { request.current?.abort(); ear.current?.cancel(); hush(); }, []);

  const leave = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const spoken = turns.filter((t) => t.who === 'tu').length;
  const last = turns[turns.length - 1];
  const reply = last?.who === 'ia' ? last.reply : null;

  /** Pide la siguiente intervención a partir de `list`, que siempre acaba en el alumno (o está vacía). */
  const answer = async (s: Scene, list: Turn[]) => {
    if (!brain) return;
    const ctl = (request.current = new AbortController());
    setBusy('responde');
    setProblem('');
    setHint(false);
    try {
      const r = readReply(await brain(chatMessages(s, level, list), ctl.signal));
      if (ctl.signal.aborted) return;
      if (!r) throw null;
      setTurns([...list, { who: 'ia', reply: r }]);
      say(r.nl, rate);
    } catch (e) {
      if (!ctl.signal.aborted) setProblem(problemText(e));
    }
    if (!ctl.signal.aborted) setBusy(null);
  };

  const begin = (s: Scene) => {
    started.current = Date.now();
    setScene(s);
    setTurns([]);
    setShown([]);
    setReport(null);
    answer(s, []);
  };

  const send = (said: string) => {
    const clean = said.trim().slice(0, MAX_TEXT);
    if (!clean || !scene || busy) return;
    const list: Turn[] = [...turns, { who: 'tu', text: clean }];
    setText('');
    setTurns(list);
    answer(scene, list);
  };

  const talk = () => {
    if (listening) return ear.current?.stop();
    hush();
    setProblem('');
    setListening(true);
    ear.current = listen('', {
      onPartial: setText,
      onDone: ([best]) => { setListening(false); setText(''); send(best ?? ''); },
      onProblem: (p) => {
        setListening(false);
        setText('');
        if (p === 'sin-voz') return setProblem('No te he oído. Prueba otra vez.');
        if (p === 'red' || p === 'otro') return setProblem('El micrófono ha fallado. Prueba otra vez o escribe.');
        setMic(false);
        setProblem(`Aquí no puedo usar el micrófono. Escribe, o usa el dictado de tu teclado en ${info.name}.`);
      },
    }, 30_000);
  };

  const close = async () => {
    if (!brain || !scene) return;
    ear.current?.cancel();
    setListening(false);
    hush();
    const ctl = (request.current = new AbortController());
    setBusy('resume');
    setProblem('');
    try {
      const r = readReport(await brain(reportPrompt(scene, level, turns), ctl.signal));
      if (ctl.signal.aborted) return;
      if (!r) throw null;
      setReport(r);
      finish({ score: 0, phrases: {}, spoken });
    } catch (e) {
      if (!ctl.signal.aborted) setProblem(problemText(e));
    }
    if (!ctl.signal.aborted) setBusy(null);
  };

  const header = (
    <Column style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6, paddingLeft: 10 }}>
      <IconButton name="close" label="Salir de la conversación" onPress={leave} />
      <T medium style={{ flex: 1 }}>{scene ? scene.title : 'Conversar'} · {level}</T>
      {scene && !report && spoken > 0 && <TextLink label="Terminar" onPress={busy ? () => {} : close} />}
    </Column>
  );

  if (!scene) {
    return (
      <View style={{ flex: 1, paddingTop: insets.top }}>
        {header}
        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}>
          <Column style={{ gap: 16 }}>
            <T heading bold size={34}>Habla con la IA</T>
            <T>Conversa en {info.name} en una situación real. Al terminar verás tus errores más útiles, explicados en español.</T>
            {!brain && <T color={C.bad}>La IA no está disponible aquí. Abre la vista previa de {info.app} con tu cuenta de Claude.</T>}
            {SCENES.map((s) => (
              <Pressable key={s.id} accessibilityRole="button" accessibilityLabel={`${s.title}. ${s.goal}`} disabled={!brain} onPress={() => begin(s)}
                style={({ pressed }) => [css.scene, !brain && { opacity: 0.4 }, pressed && { opacity: 0.75 }]}>
                <View style={{ flex: 1, gap: 2 }}>
                  <T bold size={20}>{s.title}</T>
                  <T>{s.goal}</T>
                </View>
                <Ionicons name="chevron-forward" size={22} color={C.ink} />
              </Pressable>
            ))}
            <T size={15} color={C.soft}>
              Lo que dices se convierte en texto y se envía a Claude para responderte. No des datos personales. La IA puede
              equivocarse y no oye tu acento. {info.app} no guarda la conversación.
            </T>
          </Column>
        </ScrollView>
      </View>
    );
  }

  if (report) {
    return (
      <View style={{ flex: 1, paddingTop: insets.top }}>
        {header}
        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}>
          <Column style={{ gap: 18 }}>
            <T heading bold size={30}>Has hablado {spoken} {spoken === 1 ? 'vez' : 'veces'}</T>
            <View style={{ backgroundColor: C.okBg, borderRadius: 14, padding: 16 }}><T>{report.good}</T></View>
            {report.errors.length > 0 ? <T heading bold size={22}>Para la próxima</T> : <T>No he visto errores importantes. Prueba con un nivel más.</T>}
            {report.errors.map((e, i) => (
              <View key={i} style={{ gap: 6, borderBottomWidth: 1, borderColor: C.line, paddingBottom: 16 }}>
                <T color={C.bad} lang="nl" style={{ textDecorationLine: 'line-through' }}>{e.said}</T>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <T bold size={19} color={C.ok} lang="nl" style={{ flex: 1 }}>{e.better}</T>
                  <IconButton name="volume-high" label={`Escuchar ${e.better}`} color={C.delft} onPress={() => say(e.better, rate)} />
                </View>
                <T>{e.why}</T>
              </View>
            ))}
            <Button label="Otra conversación" icon="chatbubbles" onPress={() => setScene(null)} />
            <Button tone="quiet" label="Volver al curso" onPress={leave} />
          </Column>
        </ScrollView>
      </View>
    );
  }

  const over = spoken >= MAX_TURNS || (started.current > 0 && spoken > 0 && Date.now() - started.current > MAX_MS);
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, paddingTop: insets.top }}>
      {header}
      <ScrollView ref={scroll} onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })} contentContainerStyle={{ paddingVertical: 12 }}>
        <Column style={{ gap: 12 }}>
          <T size={15} color={C.soft}>{scene.goal}</T>
          {turns.map((t, i) => t.who === 'tu' ? (
            <View key={i} style={[css.bubble, css.mine]}><T medium size={18} color={C.paper} lang="nl">{t.text}</T></View>
          ) : (
            <View key={i} style={[css.bubble, css.theirs]}>
              <T medium size={18} lang="nl">{t.reply.nl}</T>
              {shown.includes(i) && <T size={15} color={C.soft}>{t.reply.es}</T>}
              <View style={{ flexDirection: 'row', gap: 4, marginLeft: -8 }}>
                <TextLink label="Escuchar" color={C.delft} onPress={() => say(t.reply.nl, rate)} />
                {!!t.reply.es && !shown.includes(i) && <TextLink label="Traducir" color={C.delft} onPress={() => setShown([...shown, i])} />}
              </View>
            </View>
          ))}
          {busy && <T color={C.soft}>{busy === 'resume' ? 'Preparando tu resumen…' : 'Pensando…'}</T>}
          {!!problem && <T color={C.bad}>{problem}</T>}
          {!!problem && !busy && !reply && <Button tone="quiet" icon="refresh" label="Reintentar" onPress={() => answer(scene, turns)} />}
          {hint && reply && (
            <Pressable accessibilityRole="button" accessibilityLabel={`Escuchar la pista: ${reply.hintNl}`} onPress={() => say(reply.hintNl, 0.7)} style={css.hint}>
              <T medium lang="nl">{reply.hintNl}</T>
              <T size={15} color={C.soft}>{reply.hintEs}</T>
            </Pressable>
          )}
        </Column>
      </ScrollView>
      <View style={{ borderTopWidth: 1, borderColor: C.line, paddingTop: 12, paddingBottom: insets.bottom + 12 }}>
        <Column style={{ gap: 8 }}>
          {over ? (
            <Button label="Terminar y ver mi resumen" onPress={close} disabled={!!busy} />
          ) : (
            <>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <TextInput value={text} onChangeText={setText} editable={!listening} maxLength={MAX_TEXT} onSubmitEditing={() => send(text)} submitBehavior="submit"
                  placeholder={listening ? 'Te escucho…' : mic ? 'Habla o escribe' : `Escribe en ${info.name}`} placeholderTextColor={C.soft} accessibilityLabel={`Tu respuesta en ${info.name}`}
                  autoCorrect={false} style={css.input} />
                {text && !listening ? (
                  <Round icon="send" label="Enviar" onPress={() => send(text)} disabled={!!busy || !reply} />
                ) : mic ? (
                  <Round icon={listening ? 'stop' : 'mic'} label={listening ? 'Parar de escuchar' : 'Hablar'} on={listening} onPress={talk} disabled={!!busy || !reply} />
                ) : null}
              </View>
              {!!reply?.hintNl && !hint && !busy && <TextLink label="No sé qué decir" onPress={() => setHint(true)} />}
            </>
          )}
        </Column>
      </View>
    </KeyboardAvoidingView>
  );
}

function Round({ icon, label, onPress, disabled, on }: { icon: 'send' | 'mic' | 'stop'; label: string; onPress: () => void; disabled?: boolean; on?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: !!disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [css.round, on && { backgroundColor: C.delft }, disabled && { opacity: 0.4 }, pressed && { opacity: 0.75 }]}>
      <Ionicons name={icon} size={28} color={on ? C.paper : C.ink} />
    </Pressable>
  );
}

const css = StyleSheet.create({
  scene: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#FFD88A', borderRadius: 16, padding: 18 },
  bubble: { maxWidth: '88%', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 11 },
  theirs: { alignSelf: 'flex-start', backgroundColor: C.mist, borderBottomLeftRadius: 4 },
  mine: { alignSelf: 'flex-end', backgroundColor: C.delft, borderBottomRightRadius: 4 },
  hint: { backgroundColor: '#FFE9D9', borderRadius: 14, padding: 14, gap: 2 },
  input: { flex: 1, minWidth: 0, minHeight: 54, borderWidth: 2, borderColor: C.line, borderRadius: 14, paddingHorizontal: 14, fontFamily: F.body, fontSize: 17, color: C.ink },
  round: { width: 64, height: 64, borderRadius: 32, backgroundColor: C.orange, alignItems: 'center', justifyContent: 'center' },
});
