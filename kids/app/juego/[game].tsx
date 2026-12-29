import { Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { Finish, Frame, Home } from '../../components/frame';
import { PlayGame, type Play } from '../../components/games';
import { Button } from '../../components/ui';
import { CLASSES } from '../../data/classes';
import { canSpell, freeQuiz, pick, type Game } from '../../lib/quiz';
import { useSave } from '../../lib/save';
import { played, type Save } from '../../lib/storage';

const GAMES: Game[] = ['listen', 'memory', 'hunt', 'sort', 'build', 'spell', 'quiz'];

/** Mezcla lo aprendido. Cazar y clasificar necesitan un solo tipo de palabra. */
function mix(save: Save, game: Game): Play {
  const stages = played(save);
  const { c } = pick(stages, 1)[0];
  const mine = game === 'hunt' || game === 'sort' ? stages.filter((s) => s.c === c) : stages;
  const words = mine.flatMap((s) => s.words);
  return { c, words: game === 'spell' && words.filter(canSpell).length < 3 ? stages[0].words : words, lines: stages.flatMap((s) => s.lines), quiz: freeQuiz(stages) };
}

export default function GameScreen() {
  const { game } = useLocalSearchParams<{ game: Game }>();
  if (!GAMES.includes(game)) return <Redirect href="/" />;
  return <Free game={game} />;
}

function Free({ game }: { game: Game }) {
  const { save } = useSave();
  const [play, setPlay] = useState(() => mix(save, game));
  const [round, setRound] = useState(0);
  const [errors, setErrors] = useState<number | null>(null);
  if (errors !== null) return (
    <Finish c={play.c} title={errors ? '¡Bien jugado!' : '¡Perfecto!'} body={errors ? `Has tenido ${errors} ${errors === 1 ? 'fallo' : 'fallos'}. ¿Otra partida?` : 'No has fallado ni una. ¿Otra partida?'}>
      <Button label="Otra partida" icon="refresh" onPress={() => { setPlay(mix(save, game)); setRound(round + 1); setErrors(null); }} />
      <Home />
    </Finish>
  );
  return (
    <Frame at={0} of={1} color={CLASSES[play.c].color} id={round}>
      <PlayGame game={game} play={play} onDone={setErrors} />
    </Frame>
  );
}
