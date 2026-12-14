import { getCategory, products } from "@/data/products";

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Every typed word must appear somewhere in the product's name, tagline, category or description. */
export function searchProducts(query: string, list = products) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return list.filter((p) => {
    const hay = plain([p.name, p.tagline, p.description, getCategory(p.category)?.name, ...(p.includes ?? [])].join(" "));
    return words.every((w) => hay.includes(w));
  });
}
