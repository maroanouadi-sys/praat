import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import { info } from '../data/info';
import type { Level } from './levels';
import { setLocalOnly } from './speech';
import { dayKey, nextCard } from './srs';
import { EMPTY, restore, type Progress } from './storage';

const KEY = info.key;

type Ctx = Progress & {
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
  const current = useRef<Progress>(EMPTY);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then(restore)
      .catch(() => EMPTY)
      .then((p) => {
        current.current = p;
        setLocalOnly(p.localOnly);
        setState(p);
      });
  }, []);

  if (!state) return null;

  const save = (next: Progress) => {
    current.current = next;
    setState(next);
    AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
  };

  const value: Ctx = {
    ...state,
    finish: ({ lessonId, score, phrases, spoken }) => {
      const p = current.current;
      const now = new Date();
      const today = dayKey(now);
      const cards = { ...p.cards };
      for (const [id, ok] of Object.entries(phrases)) cards[id] = nextCard(cards[id], ok, now.getTime());
      save({
        ...p,
        cards,
        spoken: p.spoken + spoken,
        days: p.days.includes(today) ? p.days : [...p.days, today],
        done: lessonId ? { ...p.done, [lessonId]: Math.max(p.done[lessonId] ?? 0, score) } : p.done,
      });
    },
    finishExam: (level, weakest) => {
      const p = current.current;
      const today = dayKey(new Date());
      save({
        ...p,
        days: p.days.includes(today) ? p.days : [...p.days, today],
        exams: { ...p.exams, [level]: Math.max(p.exams[level] ?? 0, weakest) },
      });
    },
    finishIntro: (id) => {
      const p = current.current;
      const today = dayKey(new Date());
      save({ ...p, days: p.days.includes(today) ? p.days : [...p.days, today], intro: p.intro.includes(id) ? p.intro : [...p.intro, id] });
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
