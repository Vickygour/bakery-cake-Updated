"use client";
import { ShoppingBag } from "lucide-react";
import { addToCart } from "@/components/product/ProductCard";
import { getProduct } from "@/data/products";
import { useUI } from "@/store/ui";

export function AddButton({ slug }: { slug: string }) {
  const ready = useUI((s) => s.hydrated);
  const product = getProduct(slug)!;
  return <button type="button" className="btn-primary" disabled={!ready || product.stock === 0} onClick={() => addToCart(product, product.variants[0].id)}><ShoppingBag className="size-4" aria-hidden />{product.stock ? "Add to cart" : "Sold out"}</button>;
}
