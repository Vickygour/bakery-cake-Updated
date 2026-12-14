"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cx, discount, money } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { StockBadge } from "./StockBadge";
import { WishlistButton } from "./WishlistButton";

export function addToCart(product: Product, variantId: string, quantity = 1, note?: string) {
  const added = useCart.getState().add(product.slug, variantId, quantity, note);
  useUI.getState().notify(added === 0 ? `No more ${product.name} available` : added < quantity ? `Only ${added} more could be added` : `${product.name} added to cart`);
  return added;
}

export function ProductCard({ product, priority, className }: { product: Product; priority?: boolean; className?: string }) {
  const v = product.variants[0];
  const off = discount(v.price, v.mrp);
  const ready = useUI((s) => s.hydrated);
  const soldOut = product.stock === 0;
  return (
    <motion.article whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 260, damping: 20 }} data-testid="product-card"
      className={cx("group relative flex h-full flex-col rounded-[2rem] bg-milk p-2.5 text-cocoa shadow-soft", className)}>
      <div className="relative aspect-square overflow-hidden rounded-[1.6rem]" style={{ background: `radial-gradient(circle at 50% 30%, #fff 0%, ${product.tint} 78%)` }}>
        <Image src={product.image} alt={product.name} fill priority={priority} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
          className={cx("object-contain transition duration-700 group-hover:scale-110 group-hover:-rotate-2", soldOut && "opacity-55 grayscale")} />
        {(off > 0 || soldOut) && <span className="absolute left-2.5 top-2.5 rounded-full bg-cocoa px-2.5 py-1 text-[11px] font-bold text-cream">{soldOut ? "Sold out" : `${off}% off`}</span>}
      </div>
      <WishlistButton slug={product.slug} name={product.name} className="absolute right-4 top-4 z-10" />
      <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
        <h3 className="text-lg leading-tight sm:text-xl">
          <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0 after:rounded-[2rem]">{product.name}</Link>
        </h3>
        <p className="mt-1 line-clamp-1 text-sm text-mocha">{product.tagline}</p>
        <div className="mt-2"><StockBadge stock={product.stock} /></div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <p className="leading-tight">
            <span className="block text-[11px] text-mocha">{v.label}</span>
            <span className="text-lg font-extrabold">{money(v.price)}</span>{" "}
            {off > 0 && <s className="text-xs text-mocha">{money(v.mrp)}</s>}
          </p>
          <button type="button" disabled={soldOut || !ready} onClick={() => addToCart(product, v.id)} aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name}, ${v.label}, to cart`}
            className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-cocoa text-cream transition hover:rotate-90 hover:bg-berry disabled:opacity-35">
            <Plus className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
