"use client";
import Link from "next/link";
import { Drawer } from "@/components/ui/Drawer";
import { EmptyState } from "@/components/ui/EmptyState";
import { useUI } from "@/store/ui";
import { CartLines, Totals, useCartDetail } from "./CartLines";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const close = useUI((s) => s.close);
  const cart = useCartDetail();
  return (
    <Drawer open={open} onClose={close} label="Your cart">
      {cart.items.length === 0 ? (
        <div className="overflow-y-auto px-5">
          <EmptyState compact title="Your cart is empty" text="A birthday without cake? Let's fix that."><Link href="/shop" onClick={close} className="btn-primary">Browse the shop</Link></EmptyState>
        </div>
      ) : (
        <>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) close(); }}><CartLines items={cart.items} /></div>
          <div className="border-t border-cocoa/10 p-4">
            <Totals {...cart} />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link href="/cart" onClick={close} className="btn-ghost">View cart</Link>
              <Link href="/checkout" onClick={close} className="btn-primary">Checkout</Link>
            </div>
          </div>
        </>
      )}
    </Drawer>
  );
}
