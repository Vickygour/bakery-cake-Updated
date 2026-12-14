"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { cx } from "@/lib/format";
import { useUI } from "@/store/ui";
import { useWishlist } from "@/store/wishlist";

export function WishlistButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const saved = useWishlist((s) => s.slugs.includes(slug));
  const ready = useUI((s) => s.hydrated);
  return (
    <motion.button type="button" whileTap={{ scale: 0.75 }} disabled={!ready} aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={() => { useWishlist.getState().toggle(slug); useUI.getState().notify(saved ? "Removed from wishlist" : "Saved to wishlist"); }}
      className={cx("grid size-11 place-items-center rounded-full bg-milk/90 shadow-soft backdrop-blur", className)}>
      <Heart className={cx("size-5 transition", saved && "fill-berry text-berry")} aria-hidden />
    </motion.button>
  );
}
