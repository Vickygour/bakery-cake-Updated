"use client";
import { ProductGrid } from "@/components/product/ProductGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageLoader } from "@/components/ui/PageLoader";
import { getProduct } from "@/data/products";
import { useUI } from "@/store/ui";
import { useWishlist } from "@/store/wishlist";

export function WishlistView() {
  const ready = useUI((s) => s.hydrated);
  const slugs = useWishlist((s) => s.slugs);
  const items = slugs.flatMap((s) => getProduct(s) ?? []);
  return (
    <div className="shell pb-16 pt-32">
      <h1 className="title mb-8">Your wishlist</h1>
      {!ready ? <PageLoader label="Loading your wishlist" /> : items.length ? <ProductGrid products={items} /> : <EmptyState title="Nothing saved yet" text="Tap the heart on anything you want to come back to." image="/products/golden-birthday-crown.webp" />}
    </div>
  );
}
