import type { Metadata } from "next";
import Link from "next/link";
import { DELIVERY, LOYALTY, MAX_SCHEDULE_DAYS, MIDNIGHT_FEE, SITE, SLOT_LIST, TIERS } from "@/lib/config";
import { money } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Help: delivery, ordering and care", alternates: { canonical: "/help" } };

const TOPICS = [
  { id: "ordering", title: "How to order", body: ["Add items to your cart and fill in the checkout form.", "WhatsApp opens with your order written out. Press send.", "We reply to confirm availability, delivery time and payment. Your order is final only after that."] },
  { id: "delivery", title: "Delivery", body: [`Delivery costs ${money(DELIVERY.fee)}, and is free on orders of ${money(DELIVERY.freeAbove)} or more.`, `Daytime slots: ${SLOT_LIST.filter((s) => !s.midnight).map((s) => s.label).join(", ")}.`, "Custom cakes, tiered cakes and the Grand Utsav Combo need a day's notice."] },
  { id: "scheduled", title: "Scheduled birthday delivery", body: [`Pick any date up to ${MAX_SCHEDULE_DAYS} days ahead. Same-day slots need two hours' notice.`, `Midnight surprise (12 am – 12:30 am) costs ${money(MIDNIGHT_FEE)} extra and must be booked at least 2 days ahead.`, "Tick “This is a gift” to add the recipient, a card message and a no-calls surprise note.", "Save birthdays on the Birthdays page to get calendar reminders and a gift bonus.", "Your slot is confirmed only when we reply on WhatsApp."] },
  { id: "points", title: "Utsav Points", body: [`Earn 1 point for every ${money(LOYALTY.stepRupees)} you spend (after any points you redeem). Silver earns ${TIERS[1]!.multiplier}×, Gold ${TIERS[2]!.multiplier}× plus free delivery.`, `Redeem from ${LOYALTY.minRedeem} points. 1 point = ₹1, up to ${LOYALTY.maxShare * 100}% of the cart value.`, `Welcome bonus ${LOYALTY.welcome} points on your first order, and ${LOYALTY.giftBonus} bonus points for a gift ordered for a saved birthday.`, "Points are added when you confirm you've sent the order. They are stored in this browser only, and we double-check them when we confirm your order."] },
  { id: "care", title: "Cake care & allergens", body: ["Keep cakes refrigerated and bring them out 20 minutes before cutting.", "Our products may contain dairy, wheat, nuts or traces of them. Tell us about allergies before you order.", "Eggless items are labelled. Ask us if you need certainty about shared equipment."] },
  { id: "privacy", title: "Privacy", body: ["Your cart, wishlist, saved birthdays and points are stored only in this browser.", "Checkout details are not saved by this website. They go into the WhatsApp message you choose to send."] },
];

export default function Page() {
  return (
    <div className="shell max-w-3xl pb-16 pt-32">
      <h1 className="title">How can we help?</h1>
      <div className="mt-10 space-y-5">
        {TOPICS.map((t) => (
          <section key={t.id} id={t.id} className="scroll-mt-28 rounded-[2rem] bg-milk p-7 shadow-soft">
            <h2 className="text-3xl">{t.title}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-mocha">{t.body.map((b) => <li key={b}>{b}</li>)}</ul>
          </section>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className="btn-primary" href={whatsappUrl(`Hi ${SITE.name}! I need some help.`)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
        <Link href="/shop" className="btn-ghost">Back to the shop</Link>
      </div>
    </div>
  );
}
