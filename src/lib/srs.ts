/** Repaso espaciado (cajas de Leitner) y racha de días. Funciones puras. */
export type Card = { box: number; due: number };

const GAPS = [0, 1, 3, 7, 14, 30];

export function nextCard(card: Card | undefined, ok: boolean, now: number): Card {
  // Acertar antes de que toque (repetir la lección el mismo día) no demuestra que se recuerde: se queda igual.
  if (ok && card && card.box > 0 && card.due > now) return card;
  const box = ok ? Math.min((card?.box ?? 0) + 1, GAPS.length - 1) : 0;
  if (!box) return { box, due: now };
  // Toca a las cuatro de la madrugada de ese día, no a la hora exacta: mañana vale a cualquier hora.
  const day = new Date(now);
  return { box, due: new Date(day.getFullYear(), day.getMonth(), day.getDate() + GAPS[box], 4).getTime() };
}

/** Aprendida: la última vez salió bien. Si la fallas, vuelve a la primera caja y deja de contar. */
export const isLearned = (card: Card | undefined): boolean => (card?.box ?? 0) >= 1;

export function dueIds(cards: Record<string, Card>, now: number): string[] {
  return Object.keys(cards)
    .filter((id) => cards[id].due <= now)
    .sort((a, b) => cards[a].due - cards[b].due);
}

/** Fecha local, no UTC: practicar a las 23:30 cuenta para hoy. */
export function dayKey(date: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/** Días seguidos hasta hoy; si hoy aún no has practicado, la racha de ayer sigue viva. */
export function streak(days: string[], today: Date): number {
  const set = new Set(days);
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
