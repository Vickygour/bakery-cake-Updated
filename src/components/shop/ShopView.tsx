"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { GiftBanner } from "@/components/birthdays/GiftBanner";
import { ProductGrid } from "@/components/product/ProductGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { categories, getCategory, products } from "@/data/products";
import { searchProducts } from "@/lib/search";

const SORTS = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  discount: "Biggest discount",
} as const;
type Sort = keyof typeof SORTS;

/** Filters live in the URL, so every view can be shared and survives back/forward. */
export function ShopView() {
  const params = useSearchParams();
  const category = getCategory(params.get("category") ?? "");
  const q = params.get("q") ?? "";
  const sort = (Object.keys(SORTS).includes(params.get("sort") ?? "") ? params.get("sort") : "featured") as Sort;
  const eggless = params.get("eggless") === "1";
  const available = params.get("stock") === "1";
  const [text, setText] = useState(q);
  useEffect(() => { setText((t) => (t.trim() === q ? t : q)); }, [q]);

  const set = (changes: Record<string, string>) => {
    const next = new URLSearchParams(window.location.search);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    window.history.replaceState(null, "", next.size ? `/shop?${next}` : "/shop");
  };

  let list = searchProducts(q, products).filter((p) => (!category || p.category === category.id) && (!eggless || p.eggless) && (!available || p.stock > 0));
  const price = (p: (typeof list)[number]) => p.variants[0].price;
  const off = (p: (typeof list)[number]) => 1 - p.variants[0].price / p.variants[0].mrp;
  if (sort === "price-asc") list = [...list].sort((a, b) => price(a) - price(b));
  if (sort === "price-desc") list = [...list].sort((a, b) => price(b) - price(a));
  if (sort === "discount") list = [...list].sort((a, b) => off(b) - off(a));

  return (
    <div className="shell pb-10 pt-32">
      <GiftBanner />
      <p className="eyebrow">The shop</p>
      <h1 className="title mt-3">{category?.name ?? "Everything for the party"}</h1>
      <p className="mt-3 text-mocha">{category?.blurb ?? "Cakes to confetti, all in one cart."}</p>

      <div className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 py-1" role="group" aria-label="Filter by category">
        <button type="button" className="chip" aria-pressed={!category} onClick={() => set({ category: "" })}>All</button>
        {categories.map((c) => <button key={c.id} type="button" className="chip" aria-pressed={category?.id === c.id} onClick={() => set({ category: c.id })}>{c.name}</button>)}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-56 flex-1">
          <label htmlFor="shop-search" className="sr-only">Search the shop</label>
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mocha" aria-hidden />
          <input id="shop-search" type="search" value={text} placeholder="Search the shop" className="field !mt-0 !rounded-full !py-2.5 !pl-11" onChange={(e) => { setText(e.target.value); set({ q: e.target.value.trim() }); }} />
        </div>
        <button type="button" className="chip" aria-pressed={eggless} onClick={() => set({ eggless: eggless ? "" : "1" })}>Eggless</button>
        <button type="button" className="chip" aria-pressed={available} onClick={() => set({ stock: available ? "" : "1" })}>In stock only</button>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <span className="sr-only sm:not-sr-only">Sort</span>
          <select value={sort} onChange={(e) => set({ sort: e.target.value === "featured" ? "" : e.target.value })} className="min-h-11 rounded-full border border-cocoa/15 bg-milk px-4">
            {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
      </div>

      <div className="my-6 flex items-center justify-between text-sm text-mocha">
        <p role="status" data-testid="result-count">{list.length} {list.length === 1 ? "product" : "products"}</p>
        {(category || q || eggless || available) && <button type="button" onClick={() => { setText(""); set({ category: "", q: "", eggless: "", stock: "" }); }} className="flex min-h-11 items-center gap-1 font-bold text-berry"><X className="size-4" aria-hidden /> Clear filters</button>}
      </div>

      {list.length ? <ProductGrid key={category?.id ?? "all"} products={list} /> : (
        <EmptyState title="No treats match" text="Try removing a filter or searching for something else.">
          <button type="button" className="btn-primary" onClick={() => { setText(""); set({ category: "", q: "", eggless: "", stock: "" }); }}>Show everything</button>
        </EmptyState>
      )}
    </div>
  );
}
