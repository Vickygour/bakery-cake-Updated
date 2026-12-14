"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search as Icon } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { bestsellers } from "@/data/products";
import { money } from "@/lib/format";
import { searchProducts } from "@/lib/search";
import { useUI } from "@/store/ui";

export function Search() {
  const open = useUI((s) => s.searchOpen);
  const close = useUI((s) => s.close);
  return <Drawer open={open} onClose={close} label="Search" side="top"><Body close={close} /></Drawer>;
}

function Body({ close }: { close: () => void }) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const results = q.trim() ? searchProducts(q) : bestsellers;
  return (
    <div className="shell flex min-h-0 flex-col py-5">
      <form role="search" onSubmit={(e) => { e.preventDefault(); close(); router.push(`/shop?q=${encodeURIComponent(q.trim())}`); }} className="relative">
        <label htmlFor="site-search" className="sr-only">Search products</label>
        <Icon className="absolute left-4 top-1/2 mt-[3px] size-5 -translate-y-1/2 text-mocha" aria-hidden />
        <input id="site-search" data-autofocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “chocolate” or “balloon”" className="field !pl-12" autoComplete="off" />
      </form>
      <p className="eyebrow mt-5" aria-live="polite">{q.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Popular right now"}</p>
      <ul className="mt-3 grid gap-2 overflow-y-auto overscroll-contain pb-2 sm:grid-cols-2 lg:grid-cols-3">
        {results.slice(0, 9).map((p) => (
          <li key={p.slug}>
            <Link href={`/product/${p.slug}`} onClick={close} className="flex items-center gap-3 rounded-2xl bg-milk p-2 transition hover:bg-blush">
              <span className="relative size-16 shrink-0 rounded-xl" style={{ background: p.tint }}><Image src={p.image} alt="" fill sizes="64px" className="object-contain" /></span>
              <span><span className="block font-display leading-tight">{p.name}</span><span className="text-sm text-mocha">{money(p.variants[0].price)}{p.stock === 0 && " · Sold out"}</span></span>
            </Link>
          </li>
        ))}
        {results.length === 0 && <li className="text-mocha">Nothing matched. Try a shorter word.</li>}
      </ul>
    </div>
  );
}
