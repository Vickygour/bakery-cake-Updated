import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Birthday { id: string; name: string; relation: string; month: number; day: number; note: string }
interface State { list: Birthday[]; add: (b: Omit<Birthday, "id">) => string; remove: (id: string) => void }

export const useBirthdays = create<State>()(
  persist(
    (set) => ({
      list: [],
      add: (b) => {
        const id = `b${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
        set(({ list }) => ({ list: [...list, { ...b, id }] }));
        return id;
      },
      remove: (id) => set(({ list }) => ({ list: list.filter((b) => b.id !== id) })),
    }),
    { name: "meetha-birthdays", version: 1, skipHydration: true },
  ),
);

/** The saved birthday the shopper is currently buying a gift for. */
interface GiftState { birthdayId: string | null; set: (id: string | null) => void }
export const useGift = create<GiftState>()(persist((set) => ({ birthdayId: null, set: (birthdayId) => set({ birthdayId }) }), { name: "meetha-gift", version: 1, skipHydration: true }));
