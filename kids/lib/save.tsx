import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import { openVault, type Health } from '../../src/lib/vault';
import { EMPTY, restore, type Save } from './storage';

const vault = openVault(AsyncStorage, 'palabros', restore);
const Ctx = createContext<{ save: Save; health: Health; update: (f: (s: Save) => Save) => void }>({ save: EMPTY, health: 'bien', update: () => {} });
export const useSave = () => useContext(Ctx);

export function SaveProvider({ children }: { children: ReactNode }) {
  const [save, setSave] = useState<Save | null>(null);
  const [health, setHealth] = useState<Health>('bien');
  const now = useRef<Save>(EMPTY);
  useEffect(() => {
    vault.onHealth(setHealth);
    void vault.load().then(({ data, health: found }) => {
      now.current = data;
      setHealth(found);
      setSave(data);
    });
    return vault.onOther((data) => {
      now.current = data;
      setSave(data);
    });
  }, []);
  const update = (f: (s: Save) => Save) => {
    now.current = f(now.current);
    setSave(now.current);
    vault.save(now.current);
  };
  return save && <Ctx.Provider value={{ save, health, update }}>{children}</Ctx.Provider>;
}
