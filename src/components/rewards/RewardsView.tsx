"use client";
import Link from "next/link";
import { Check, Crown } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageLoader } from "@/components/ui/PageLoader";
import { LOYALTY, TIERS } from "@/lib/config";
import { cx, money } from "@/lib/format";
import { useLoyalty } from "@/store/loyalty";
import { useUI } from "@/store/ui";

const when = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

export function RewardsView() {
  const ready = useUI((s) => s.hydrated);
  const { entries, balance, lifetime, tier, next } = useLoyalty();
  const pct = next ? Math.min(100, ((lifetime - tier.min) / (next.min - tier.min)) * 100) : 100;
  return (
    <div className="shell pb-16 pt-32">
      <p className="eyebrow">Utsav Points</p>
      <h1 className="title mb-10 mt-3">Sweeter every order</h1>
      {!ready ? <PageLoader label="Loading your points" /> : (
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6">
            <section aria-label="Your balance" className="overflow-hidden rounded-[2.5rem] bg-ganache p-8 text-cream shadow-lift">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-butter"><Crown className="size-4" aria-hidden />{tier.name} tier</p>
              <p className="mt-3 font-display text-7xl leading-none" data-testid="balance">{balance}</p>
              <p className="mt-1 text-cream/70">points · worth {money(balance)}</p>
              <div className="mt-6 h-2 overflow-hidden rounded-full bg-cream/15"><div className="h-full rounded-full bg-butter transition-all duration-700" style={{ width: `${pct}%` }} /></div>
              <p className="mt-2 text-sm text-cream/80" data-testid="tier-progress">{next ? `${next.min - lifetime} more points earned to reach ${next.name}` : "You've reached the top tier"}</p>
            </section>
            <section aria-label="Points history" className="rounded-[2rem] bg-milk p-6 shadow-soft">
              <h2 className="text-2xl">History</h2>
              {entries.length === 0 ? (
                <EmptyState compact title="No points yet" text={`Your first order earns a ${LOYALTY.welcome}-point welcome bonus.`} image="/products/golden-birthday-crown.webp" />
              ) : (
                <ul className="mt-3 divide-y divide-cocoa/10" data-testid="history">
                  {[...entries].reverse().map((e) => (
                    <li key={e.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <span><span className="block font-semibold">{e.label}</span><span className="text-xs text-mocha">{when.format(e.at)}</span></span>
                      <span className={cx("font-extrabold", e.points < 0 ? "text-berry" : "text-emerald-800")}>{e.points > 0 ? "+" : "−"}{Math.abs(e.points)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
          <div className="space-y-6">
            <section className="rounded-[2rem] bg-milk p-6 shadow-soft">
              <h2 className="text-2xl">How it works</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {[`Earn 1 point for every ${money(LOYALTY.stepRupees)} you spend.`, `Redeem at checkout from ${LOYALTY.minRedeem} points. 1 point = ₹1, up to ${LOYALTY.maxShare * 100}% of your cart.`, `${LOYALTY.welcome} bonus points on your first order.`, `${LOYALTY.giftBonus} bonus points when you order a gift for a saved birthday.`, "Points are added when you confirm you've sent your order on WhatsApp."].map((t) => <li key={t} className="flex gap-2"><Check className="size-4 shrink-0 text-berry" aria-hidden />{t}</li>)}
              </ul>
            </section>
            <section aria-label="Tiers" className="rounded-[2rem] bg-milk p-6 shadow-soft">
              <h2 className="text-2xl">Tiers</h2>
              <ul className="mt-4 space-y-3">
                {TIERS.map((t) => (
                  <li key={t.id} aria-current={t.id === tier.id ? "true" : undefined} className={cx("rounded-2xl p-4", t.id === tier.id ? "bg-butter" : "bg-cream")}>
                    <p className="flex justify-between font-display text-xl">{t.name}<span className="font-sans text-xs font-bold">{t.min}+ points</span></p>
                    <p className="text-sm text-mocha">{t.multiplier}× points{t.freeDelivery ? " · free delivery on every order" : ""}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-mocha">Tiers use points you&apos;ve earned in total, so spending points never lowers your tier.</p>
            </section>
            <Link href="/shop" className="btn-primary w-full">Start earning</Link>
            <p className="text-xs text-mocha">Points are saved in this browser only. We double-check them when we confirm your order.</p>
          </div>
        </div>
      )}
    </div>
  );
}
