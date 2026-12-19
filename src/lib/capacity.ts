// Kontenjan doluluğunu ve ekranda gösterilecek durumu hesaplar.

export type CapacityState = "full" | "low" | "open";

export interface CapacityStatus {
  percent: number; // 0–100 arası, çubuk genişliği için
  remaining: number;
  state: CapacityState;
}

// Doluluk bu orana ulaşınca "Az yer kaldı" gösterilir.
export const LOW_CAPACITY_RATIO = 0.8;

export function getCapacityStatus(
  registered: number,
  capacity: number,
): CapacityStatus {
  const remaining = Math.max(capacity - registered, 0);
  const ratio = capacity > 0 ? Math.min(registered / capacity, 1) : 1;
  const state =
    remaining === 0 ? "full" : ratio >= LOW_CAPACITY_RATIO ? "low" : "open";
  return { percent: Math.round(ratio * 100), remaining, state };
}
