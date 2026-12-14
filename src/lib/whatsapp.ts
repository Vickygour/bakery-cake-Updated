import type { DetailedLine } from "@/store/cart";
import { SITE } from "./config";
import { money } from "./format";

export interface Customer {
  name: string; phone: string; address: string; pincode: string; date: string; slot: string; payment: string; notes: string;
  /** "yes" when the order is a gift for someone else. */
  gift: string; recipient: string; recipientPhone: string; card: string; surprise: string;
}
export interface OrderMeta { orderId: string; subtotal: number; delivery: number; total: number; extras: { label: string; amount: number }[]; whenLabel: string }

export const whatsappUrl = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export function orderMessage(c: Customer, items: DetailedLine[], m: OrderMeta) {
  const gift = c.gift === "yes";
  const lines: Array<string | null> = [
    `*New order — ${SITE.name}*`, `Order ID: ${m.orderId}`, "",
    ...items.map((l, i) => `${i + 1}. ${l.product.name} (${l.variant.label}) × ${l.quantity} — ${money(l.total)}${l.note ? `\n    ${l.note}` : ""}`),
    "",
    `Subtotal: ${money(m.subtotal)}`,
    `Delivery: ${m.delivery ? money(m.delivery) : "Free"}`,
    ...m.extras.map((x) => `${x.label}: ${x.amount < 0 ? "−" : ""}${money(Math.abs(x.amount))}`),
    `*Total: ${money(m.total)}*`, "",
    `Name: ${c.name}`, `Phone: ${c.phone}`,
    gift ? `*Gift for:* ${c.recipient}${c.recipientPhone ? ` (${c.recipientPhone})` : ""}` : null,
    `Address: ${c.address} – ${c.pincode}`,
    `*Scheduled for:* ${m.whenLabel}`,
    gift && c.card ? `Card message: “${c.card}”` : null,
    gift && c.surprise === "yes" ? "Surprise: please do not contact the recipient. Call me for any query." : null,
    `Payment: ${c.payment}`,
    c.notes ? `Notes: ${c.notes}` : null,
  ];
  return lines.filter((x): x is string => x !== null).join("\n");
}
