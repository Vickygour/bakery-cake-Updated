"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { Quantity } from "@/components/product/Quantity";
import { DELIVERY, MAX_PER_LINE } from "@/lib/config";
import { money } from "@/lib/format";
import { detail, useCart, type DetailedLine } from "@/store/cart";
import { useLoyalty } from "@/store/loyalty";

export function useCartDetail() {
  const lines = useCart((s) => s.lines);
  const { tier } = useLoyalty();
  const base = detail(lines);
  // Gold members get free delivery on every order.
  return tier.freeDelivery ? { ...base, delivery: 0, total: base.subtotal, freeAlways: true } : { ...base, freeAlways: false };
}

export function CartLines({ items }: { items: DetailedLine[] }) {
  const { setQuantity, remove } = useCart.getState();
  return (
    <ul className="space-y-3">
      <AnimatePresence initial={false}>
        {items.map((l) => {
          const others = items.filter((o) => o.slug === l.slug && o.key !== l.key).reduce((s, o) => s + o.quantity, 0);
          return (
            <motion.li key={l.key} layout exit={{ opacity: 0, x: 60 }} data-testid="cart-line" className="flex gap-3 rounded-3xl bg-milk p-3 shadow-soft">
              <Link href={`/product/${l.slug}`} className="relative size-24 shrink-0 rounded-2xl" style={{ background: l.product.tint }}>
                <Image src={l.product.image} alt={l.product.name} fill sizes="96px" className="object-contain" />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-1">
                  <div>
                    <Link href={`/product/${l.slug}`} className="font-display text-lg leading-tight">{l.product.name}</Link>
                    <p className="text-xs text-mocha">{l.variant.label} · {money(l.variant.price)} each</p>
                    {l.note && <p className="mt-0.5 break-words text-xs text-berry">{l.note}</p>}
                  </div>
                  <button type="button" onClick={() => remove(l.key)} aria-label={`Remove ${l.product.name}`} className="grid size-11 shrink-0 place-items-center rounded-full text-mocha hover:bg-blush hover:text-berry"><Trash2 className="size-4" aria-hidden /></button>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <Quantity value={l.quantity} label={l.product.name} max={Math.min(MAX_PER_LINE, l.product.stock - others)} onChange={(n) => setQuantity(l.key, n)} />
                  <p className="font-extrabold">{money(l.total)}</p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}

export function Totals({ subtotal, delivery, total, savings, extras = [], freeAlways }: { subtotal: number; delivery: number; total: number; savings: number; extras?: { label: string; amount: number }[]; freeAlways?: boolean }) {
  const gap = DELIVERY.freeAbove - subtotal;
  return (
    <div>
      <div className="rounded-2xl bg-butter/50 p-3 text-sm font-semibold">
        {freeAlways ? "Gold perk: free delivery on every order" : gap > 0 ? `Add ${money(gap)} more for free delivery` : "You've unlocked free delivery"}
        {!freeAlways && <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-milk"><div className="h-full rounded-full bg-berry transition-all duration-500" style={{ width: `${Math.min(100, (subtotal / DELIVERY.freeAbove) * 100)}%` }} /></div>}
      </div>
      <dl className="mt-4 space-y-1.5 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Delivery</dt><dd>{delivery ? money(delivery) : "Free"}</dd></div>
        {extras.map((x) => <div key={x.label} className="flex justify-between"><dt>{x.label}</dt><dd>{x.amount < 0 ? "−" : "+"}{money(Math.abs(x.amount))}</dd></div>)}
        {savings > 0 && <div className="flex justify-between text-emerald-800"><dt>You save</dt><dd>{money(savings)}</dd></div>}
        <div className="flex justify-between border-t border-cocoa/10 pt-2 text-lg font-extrabold"><dt>Total</dt><dd data-testid="total">{money(total)}</dd></div>
      </dl>
    </div>
  );
}
