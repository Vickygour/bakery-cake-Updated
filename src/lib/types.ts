export type CategoryId = "cakes" | "pastries" | "essentials" | "chocolates" | "namkeen" | "decor" | "combos";

export interface Category { id: CategoryId; name: string; blurb: string; image: string; tint: string }
export interface Variant { id: string; label: string; price: number; mrp: number }

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  tagline: string;
  description: string;
  details: string[];
  image: string;
  tint: string;
  variants: [Variant, ...Variant[]];
  /** Units available. 0 means sold out. */
  stock: number;
  bestseller?: boolean;
  eggless?: boolean;
  /** Days of notice needed. */
  leadDays?: number;
  includes?: string[];
}

export interface CartLine {
  key: string;
  slug: string;
  variantId: string;
  quantity: number;
  /** Personalisation text for cakes. */
  note?: string;
}
