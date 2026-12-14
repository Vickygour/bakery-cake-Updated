import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct } from "@/data/products";
import { DELIVERY, MAX_PER_LINE } from "@/lib/config";
import type { CartLine, Product, Variant } from "@/lib/types";

export interface DetailedLine extends CartLine { product: Product; variant: Variant; total: number }

const lineKey = (slug: string, variantId: string, note?: string) => [slug, variantId, note ?? ""].join("|");
/** Stock is shared by every variant and personalisation of a product. */
const room = (lines: CartLine[], slug: string, exceptKey: string) => {
  const stock = getProduct(slug)?.stock ?? 0;
  const used = lines.filter((l) => l.slug === slug && l.key !== exceptKey).reduce((s, l) => s + l.quantity, 0);
  return Math.max(0, Math.min(MAX_PER_LINE, stock - used));
};

interface CartState {
  lines: CartLine[];
  /** Returns how many units were actually added. */
  add: (slug: string, variantId: string, quantity?: number, note?: string) => number;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (slug, variantId, quantity = 1, note) => {
        const lines = get().lines;
        const key = lineKey(slug, variantId, note);
        const current = lines.find((l) => l.key === key)?.quantity ?? 0;
        const next = Math.min(current + quantity, room(lines, slug, key));
        if (next <= current) return 0;
        set({
          lines: current
            ? lines.map((l) => (l.key === key ? { ...l, quantity: next } : l))
            : [...lines, { key, slug, variantId, quantity: next, note }],
        });
        return next - current;
      },
      setQuantity: (key, quantity) =>
        set(({ lines }) => ({
          lines: lines
            .map((l) => (l.key === key ? { ...l, quantity: Math.min(quantity, room(lines, l.slug, key)) } : l))
            .filter((l) => l.quantity > 0),
        })),
      remove: (key) => set(({ lines }) => ({ lines: lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "meetha-cart", version: 1, skipHydration: true },
  ),
);

/** Joins stored lines to the live catalogue, dropping anything that no longer exists or is sold out. */
export function detail(lines: CartLine[]) {
  const items: DetailedLine[] = lines.flatMap((l) => {
    const product = getProduct(l.slug);
    const variant = product?.variants.find((v) => v.id === l.variantId);
    if (!product || !variant || product.stock === 0) return [];
    return [{ ...l, product, variant, total: variant.price * l.quantity }];
  });
  const subtotal = items.reduce((s, l) => s + l.total, 0);
  const savings = items.reduce((s, l) => s + (l.variant.mrp - l.variant.price) * l.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= DELIVERY.freeAbove ? 0 : DELIVERY.fee;
  const count = items.reduce((s, l) => s + l.quantity, 0);
  return { items, subtotal, savings, delivery, total: subtotal + delivery, count };
}
