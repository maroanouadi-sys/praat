import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import { EMPTY, restore, type Save } from './storage';

const KEY = 'palabros';
const Ctx = createContext<{ save: Save; update: (f: (s: Save) => Save) => void }>({ save: EMPTY, update: () => {} });
export const useSave = () => useContext(Ctx);

export function SaveProvider({ children }: { children: ReactNode }) {
  const [save, setSave] = useState<Save | null>(null);
  const now = useRef<Save>(EMPTY);
  useEffect(() => {
    AsyncStorage.getItem(KEY).catch(() => null).then((raw) => setSave((now.current = restore(raw))));
  }, []);
  const update = (f: (s: Save) => Save) => {
    now.current = f(now.current);
    setSave(now.current);
    AsyncStorage.setItem(KEY, JSON.stringify(now.current)).catch(() => {});
  };
  return save && <Ctx.Provider value={{ save, update }}>{children}</Ctx.Provider>;
}
