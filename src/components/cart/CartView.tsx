"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GiftBanner } from "@/components/birthdays/GiftBanner";
import { ProductGrid } from "@/components/product/ProductGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageLoader } from "@/components/ui/PageLoader";
import { bestsellers } from "@/data/products";
import { useUI } from "@/store/ui";
import { useCart } from "@/store/cart";
import { CartLines, Totals, useCartDetail } from "./CartLines";

export function CartView() {
  const ready = useUI((s) => s.hydrated);
  const cart = useCartDetail();
  return (
    <div className="shell pb-16 pt-32">
      <GiftBanner />
      <h1 className="title mb-8">Your cart</h1>
      {!ready ? <PageLoader label="Loading your cart" /> : cart.items.length === 0 ? (
        <>
          <EmptyState title="Your cart is empty" text="A birthday without cake? Let's fix that." />
          <h2 className="mb-6 mt-8 text-3xl">Start with a bestseller</h2>
          <ProductGrid products={bestsellers.slice(0, 4)} />
        </>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <CartLines items={cart.items} />
            <div className="mt-4 flex flex-wrap justify-between gap-3">
              <Link href="/shop" className="btn-ghost">Continue shopping</Link>
              <button type="button" className="btn text-berry" onClick={() => { if (window.confirm("Empty your cart?")) useCart.getState().clear(); }}>Empty cart</button>
            </div>
          </div>
          <aside aria-label="Order summary" className="rounded-[2rem] bg-milk p-6 shadow-soft lg:sticky lg:top-28">
            <h2 className="mb-4 text-2xl">Order summary</h2>
            <Totals {...cart} />
            <Link href="/checkout" className="btn-primary mt-5 w-full">Checkout <ArrowRight className="size-4" aria-hidden /></Link>
          </aside>
        </div>
      )}
    </div>
  );
}
