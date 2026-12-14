import type { MetadataRoute } from "next";
import { categories, products } from "@/data/products";
import { SITE } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/shop", "/custom-cake", "/help", ...categories.map((c) => `/shop?category=${c.id}`), ...products.map((p) => `/product/${p.slug}`)];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}
