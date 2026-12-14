import { LOYALTY, TIERS, type Tier } from "./config";

export interface LoyaltyEntry { id: string; orderId: string; at: number; label: string; points: number }

export const balanceOf = (e: LoyaltyEntry[]) => e.reduce((s, x) => s + x.points, 0);
/** Lifetime points only ever go up: redemptions don't lower your tier. */
export const lifetimeOf = (e: LoyaltyEntry[]) => e.reduce((s, x) => s + Math.max(0, x.points), 0);
export const tierOf = (lifetime: number): Tier => [...TIERS].reverse().find((t) => lifetime >= t.min) ?? TIERS[0]!;
export const nextTierOf = (lifetime: number) => TIERS.find((t) => t.min > lifetime);
export const earnedFor = (paid: number, tier: Tier) => Math.floor((Math.max(0, paid) / LOYALTY.stepRupees) * tier.multiplier);

/** 1 point = ₹1. Capped at a share of the subtotal, and only offered above a minimum. */
export function maxRedeemable(balance: number, subtotal: number) {
  const n = Math.min(Math.max(0, balance), Math.floor(subtotal * LOYALTY.maxShare));
  return n >= LOYALTY.minRedeem ? n : 0;
}

export function pointsForOrder(o: { orderId: string; subtotal: number; redeem: number; tier: Tier; first: boolean; giftName?: string }) {
  const parts: { label: string; points: number }[] = [];
  const base = earnedFor(o.subtotal - o.redeem, o.tier);
  if (base > 0) parts.push({ label: `Order ${o.orderId}`, points: base });
  if (o.first) parts.push({ label: "Welcome bonus", points: LOYALTY.welcome });
  if (o.giftName) parts.push({ label: `Birthday gift bonus · ${o.giftName}`, points: LOYALTY.giftBonus });
  if (o.redeem > 0) parts.push({ label: `Redeemed on ${o.orderId}`, points: -o.redeem });
  return parts;
}

export const newOrderId = () => `MU-${Date.now().toString(36).toUpperCase().slice(-6)}`;
