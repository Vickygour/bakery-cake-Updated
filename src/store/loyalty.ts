import { useMemo } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { balanceOf, lifetimeOf, nextTierOf, tierOf, type LoyaltyEntry } from "@/lib/loyalty";

interface LoyaltyState {
  entries: LoyaltyEntry[];
  /** Adds the lines once per order. Returns false if that order was already recorded. */
  record: (orderId: string, parts: { label: string; points: number }[]) => boolean;
}

export const useLoyaltyStore = create<LoyaltyState>()(
  persist(
    (set, get) => ({
      entries: [],
      record: (orderId, parts) => {
        if (get().entries.some((e) => e.orderId === orderId)) return false;
        const at = Date.now();
        const added = parts.filter((p) => p.points !== 0).map((p, i) => ({ id: `${orderId}-${i}`, orderId, at, label: p.label, points: p.points }));
        if (added.length) set(({ entries }) => ({ entries: [...entries, ...added] }));
        return true;
      },
    }),
    { name: "meetha-loyalty", version: 1, skipHydration: true },
  ),
);

export function useLoyalty() {
  const entries = useLoyaltyStore((s) => s.entries);
  return useMemo(() => {
    const lifetime = lifetimeOf(entries);
    return { entries, balance: balanceOf(entries), lifetime, tier: tierOf(lifetime), next: nextTierOf(lifetime) };
  }, [entries]);
}
