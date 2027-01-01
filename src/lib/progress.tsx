import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import { info } from '../data/info';
import type { Level } from './levels';
import { setLocalOnly } from './speech';
import { dayKey, nextCard } from './srs';
import { EMPTY, restore, type Progress } from './storage';
import { openVault, type Health } from './vault';

const vault = openVault(AsyncStorage, info.key, restore);

type Ctx = Progress & {
  /** Cómo está lo guardado: sano, recuperado o con problemas. */
  health: Health;
  finish: (r: { lessonId?: string; score: number; phrases: Record<string, boolean>; spoken: number }) => void;
  /** Guarda un simulacro; se queda la mejor nota. */
  finishExam: (level: Level, weakest: number) => void;
  finishIntro: (id: string) => void;
  setRate: (rate: number) => void;
  setLevel: (level: Level) => void;
  setPrivate: (localOnly: boolean) => void;
  setQuiet: (quiet: boolean) => void;
  /** Sustituye el progreso por el de una copia, sin tocar los ajustes del móvil. */
  load: (copy: Progress) => void;
  reset: () => void;
};

const Context = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Progress | null>(null);
  const [health, setHealth] = useState<Health>('bien');
  const current = useRef<Progress>(EMPTY);

  useEffect(() => {
    vault.onHealth(setHealth);
    void vault.load().then(({ data, health: found }) => {
      current.current = data;
      setLocalOnly(data.localOnly);
      setHealth(found);
      setState(data);
    });
    return vault.onOther((data) => {
      current.current = data;
      setLocalOnly(data.localOnly);
      setState(data);
    });
  }, []);

  if (!state) return null;

  /** Lo que cambia siempre que se practica: hoy cuenta para la racha. */
  const practised = (p: Progress) => {
    const today = dayKey(new Date());
    return { ...p, days: p.days.includes(today) ? p.days : [...p.days, today] };
  };

  const save = (next: Progress) => {
    current.current = next;
    setState(next);
    vault.save(next);
  };

  const value: Ctx = {
    ...state,
    health,
    finish: ({ lessonId, score, phrases, spoken }) => {
      const p = current.current;
      const cards = { ...p.cards };
      for (const [id, ok] of Object.entries(phrases)) cards[id] = nextCard(cards[id], ok, Date.now());
      save({
        ...practised(p),
        cards,
        spoken: p.spoken + spoken,
        done: lessonId ? { ...p.done, [lessonId]: Math.max(p.done[lessonId] ?? 0, score) } : p.done,
      });
    },
    finishExam: (level, weakest) => {
      const p = current.current;
      save({
        ...practised(p),
        exams: { ...p.exams, [level]: Math.max(p.exams[level] ?? 0, weakest) },
      });
    },
    finishIntro: (id) => {
      const p = current.current;
      save({ ...practised(p), intro: p.intro.includes(id) ? p.intro : [...p.intro, id] });
    },
    setRate: (rate) => save({ ...current.current, rate }),
    setLevel: (level) => save({ ...current.current, level }),
    setPrivate: (localOnly) => {
      setLocalOnly(localOnly);
      save({ ...current.current, localOnly });
    },
    setQuiet: (quiet) => save({ ...current.current, quiet }),
    load: ({ done, cards, exams, days, intro, spoken, level }) => save({ ...current.current, done, cards, exams, days, intro, spoken, level }),
    reset: () => {
      const { rate, localOnly, quiet } = current.current;
      save({ ...EMPTY, rate, localOnly, quiet });
    },
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(Context);
  if (!ctx) throw new Error('useProgress necesita ProgressProvider');
  return ctx;
}
