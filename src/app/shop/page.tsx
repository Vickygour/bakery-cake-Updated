import type { Metadata } from "next";
import { ShopView } from "@/components/shop/ShopView";
import { getCategory } from "@/data/products";

type Props = { searchParams: Promise<{ category?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { category } = await searchParams;
  const c = typeof category === "string" ? getCategory(category) : undefined;
  return { title: c?.name ?? "Shop", description: c?.blurb ?? "Browse cakes, pastries, chocolates, namkeen, décor and birthday combos.", alternates: { canonical: c ? `/shop?category=${c.id}` : "/shop" } };
}

export default async function ShopPage({ searchParams }: Props) {
  await searchParams;
  return <ShopView />;
}
