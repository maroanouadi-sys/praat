import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, router, useLocalSearchParams, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Finish, Frame, Home } from '../../components/frame';
import { PlayGame, playOf } from '../../components/games';
import { Button, Colored, Creature, Pic, T } from '../../components/ui';
import { CLASSES } from '../../data/classes';
import { text, type Stage } from '../../lib/parse';
import { planOf, stageOf, starsFor } from '../../lib/quiz';
import { useSave } from '../../lib/save';
import { say } from '../../lib/speech';
import { finish, isOpen, nextStop } from '../../lib/storage';
import { C } from '../../lib/theme';

export default function StageScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { save } = useSave();
  const stage = stageOf(id);
  if (!stage || !isOpen(save, id)) return <Redirect href="/" />;
  return <Run key={id} s={stage} />;
}

function Run({ s }: { s: Stage }) {
  const { save, update } = useSave();
  const [play] = useState(() => playOf(s));
  const [fresh] = useState(!save.stars[s.id]);
  const plan = planOf(s);
  const [at, setAt] = useState(0);
  const [errors, setErrors] = useState(0);
  const [heard, setHeard] = useState<string[]>([]);
  const k = CLASSES[s.c];
  const steps = s.tips.length + 1 + plan.length;
  const speak = (t: string) => say(t, save.slow);

  if (at === steps) {
    const next = nextStop(save);
    return (
      <Finish c={s.c} title="¡Etapa superada!" stars={starsFor(errors)}
        body={!fresh ? `Has repasado ${s.words.length} palabras. ¡Así se te quedan para siempre!` : save.today >= 3 ? `Tienes ${s.words.length} palabras nuevas. Hoy ya has aprendido un montón: descansa o juega un rato, y mañana más.` : `Tienes ${s.words.length} palabras nuevas en tu colección.`}>
        {next && save.today < 3 && <Button label={next[1] === '!' ? 'Ir al gran reto' : 'Siguiente etapa'} icon="play" onPress={() => router.replace((next[1] === '!' ? `/reto/${next[0]}` : `/etapa/${next}`) as Href)} />}
        <Home />
      </Finish>
    );
  }
  const game = plan[at - s.tips.length - 1];
  const tip = s.tips[at];
  return (
    <Frame at={at} of={steps} color={k.color} id={at}>
      {tip ? (
        <View style={{ gap: 18 }}>
          <T heading bold size={27}>{at === 0 ? s.topic : '¡Un truco más!'}</T>
          <View style={{ backgroundColor: k.color, borderRadius: 24, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Creature c={s.c} size={84} halo />
            <T medium size={18} style={{ flex: 1 }}>{tip.text}</T>
          </View>
          <View style={{ gap: 6 }}><T bold color={C.soft}>En español</T><Colored line={tip.es} /></View>
          <View style={{ gap: 6 }}><T bold color={C.soft}>En inglés</T><Colored line={tip.en} en /></View>
          <Button label="Escuchar en inglés" icon="volume-high" color={C.mist} onPress={() => speak(text(tip.en))} />
          <Button label="¡Entendido!" onPress={() => setAt(at + 1)} />
        </View>
      ) : !game ? (
        <View style={{ gap: 16 }}>
          <View><T heading bold size={27}>{s.title}</T><T color={C.soft}>{heard.length < s.words.length ? 'Toca cada carta, escucha y repite en voz alta.' : '¡Las has oído todas! ¿Jugamos?'}</T></View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {s.words.map((w) => (
              <Pressable key={w.en} accessibilityRole="button" accessibilityLabel={`${w.en}: ${w.es}`} onPress={() => { speak(w.en); if (!heard.includes(w.en)) setHeard([...heard, w.en]); }}
                style={({ pressed }) => ({ width: '46%', flexGrow: 1, minHeight: 118, borderRadius: 18, backgroundColor: heard.includes(w.en) ? CLASSES[w.c].color : C.mist, alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 4, opacity: pressed ? 0.7 : 1 })}>
                <Pic pic={w.pic} size={40} />
                <T fixed bold size={w.en.length > 12 ? 14 : w.en.length > 9 ? 16 : 19} center en>{w.en}</T>
                <T size={15} center>{w.es}</T>
                {!heard.includes(w.en) && <Ionicons name="volume-high" size={18} color={C.soft} style={{ position: 'absolute', top: 8, right: 10 }} />}
              </Pressable>
            ))}
          </View>
          <Button label="¡A jugar!" icon="game-controller" disabled={heard.length < s.words.length} onPress={() => setAt(at + 1)} />
        </View>
      ) : (
        <PlayGame game={game} play={play} onDone={(e) => {
          const sum = errors + e;
          setErrors(sum);
          setAt(at + 1);
          if (at + 1 === steps) update((x) => finish(x, s.id, starsFor(sum)));
        }} />
      )}
    </Frame>
  );
}
