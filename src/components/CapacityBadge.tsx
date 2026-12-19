// Dolu veya az yer kalan etkinlikler için durum rozeti.
import type { CapacityState } from "@/lib/capacity";

const LABELS: Record<CapacityState, string | null> = {
  full: "Dolu",
  low: "Az yer kaldı",
  open: null,
};

export function CapacityBadge({ state }: { state: CapacityState }) {
  const label = LABELS[state];
  if (!label) return null;
  return <span className={`badge badge-${state}`}>{label}</span>;
}
