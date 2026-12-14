"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/types";

export function Rail({ products, label }: { products: Product[]; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  const b = "grid size-12 place-items-center rounded-full border border-current/25 transition hover:bg-milk hover:text-cocoa";
  return (
    <div>
      <ul ref={ref} aria-label={label} data-lenis-prevent-horizontal className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-8 pt-3 sm:-mx-8 sm:scroll-px-8 sm:px-8">
        {products.map((p, i) => <li key={p.slug} data-point={i === 0 ? "" : undefined} className="w-[72vw] max-w-72 shrink-0 snap-start sm:w-72"><ProductCard product={p} /></li>)}
      </ul>
      <div className="flex justify-end gap-2">
        <button type="button" className={b} onClick={() => go(-1)} aria-label={`Scroll ${label} back`}><ChevronLeft aria-hidden /></button>
        <button type="button" className={b} onClick={() => go(1)} aria-label={`Scroll ${label} forward`}><ChevronRight aria-hidden /></button>
      </div>
    </div>
  );
}
