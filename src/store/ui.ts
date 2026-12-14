import { create } from "zustand";

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  hydrated: boolean;
  toast: { id: number; text: string } | null;
  open: (panel: "cart" | "search" | "menu") => void;
  close: () => void;
  notify: (text: string) => void;
  dismiss: () => void;
  setHydrated: () => void;
}
const closed = { cartOpen: false, searchOpen: false, menuOpen: false };

export const useUI = create<UIState>((set) => ({
  ...closed,
  hydrated: false,
  toast: null,
  open: (panel) => set({ ...closed, [`${panel}Open`]: true }),
  close: () => set(closed),
  notify: (text) => set({ toast: { id: Date.now(), text } }),
  dismiss: () => set({ toast: null }),
  setHydrated: () => set({ hydrated: true }),
}));
