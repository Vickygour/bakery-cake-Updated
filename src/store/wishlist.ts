import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState { slugs: string[]; toggle: (slug: string) => void }

export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      slugs: [],
      toggle: (slug) => set(({ slugs }) => ({ slugs: slugs.includes(slug) ? slugs.filter((s) => s !== slug) : [...slugs, slug] })),
    }),
    { name: "meetha-wishlist", version: 1, skipHydration: true },
  ),
);
