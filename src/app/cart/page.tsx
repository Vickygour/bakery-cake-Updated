import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
export const metadata: Metadata = { title: "Your cart", robots: { index: false } };
export default function Page() { return <CartView />; }
