export const SITE = {
  name: "Jindel Bakers",
  tagline: "Cakes, treats and everything birthday",
  description: "Jindel Bakers is a celebration bakery: layer cakes, pastries, chocolates, namkeen, party décor and ready-made birthday combos, ordered over WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Digits only. Empty lets the customer choose the chat inside WhatsApp. */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
} as const;

export const DELIVERY = { fee: 60, freeAbove: 999 } as const;
export const MAX_PER_LINE = 20;

export interface Slot { label: string; start: number; end: number; midnight?: boolean }
/** Hours are 24h; 0.5 means 12:30. */
export const SLOT_LIST: readonly Slot[] = [
  { label: "10 am – 1 pm", start: 10, end: 13 },
  { label: "1 pm – 4 pm", start: 13, end: 16 },
  { label: "4 pm – 7 pm", start: 16, end: 19 },
  { label: "7 pm – 9 pm", start: 19, end: 21 },
  { label: "12 am – 12:30 am · Midnight surprise", start: 0, end: 0.5, midnight: true },
];
export const SLOTS = SLOT_LIST.map((s) => s.label);
/** Extra charge for the midnight slot, and how many days ahead it must be booked. */
export const MIDNIGHT_FEE = 150;
export const MIDNIGHT_MIN_DAYS = 2;
/** How far ahead a delivery can be scheduled. */
export const MAX_SCHEDULE_DAYS = 90;

export const LOYALTY = { stepRupees: 20, welcome: 50, giftBonus: 25, minRedeem: 50, maxShare: 0.2 } as const;
export interface Tier { id: "member" | "silver" | "gold"; name: string; min: number; multiplier: number; freeDelivery: boolean }
export const TIERS: readonly Tier[] = [
  { id: "member", name: "Member", min: 0, multiplier: 1, freeDelivery: false },
  { id: "silver", name: "Silver", min: 300, multiplier: 1.25, freeDelivery: false },
  { id: "gold", name: "Gold", min: 800, multiplier: 1.5, freeDelivery: true },
];
