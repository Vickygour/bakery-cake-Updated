import type { Product } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {products.map((p, i) => <li key={p.slug}><Reveal delay={(i % 4) * 0.07} className="h-full"><ProductCard product={p} priority={i < 2} /></Reveal></li>)}
    </ul>
  );
}
