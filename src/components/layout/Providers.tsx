"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useLoyaltyStore } from "@/store/loyalty";
import { useBirthdays, useGift } from "@/store/birthdays";

gsap.registerPlugin(ScrollTrigger);

export function Providers({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const locked = useUI((s) => s.cartOpen || s.searchOpen || s.menuOpen);

  useEffect(() => {
    void Promise.all([useCart.persist.rehydrate(), useWishlist.persist.rehydrate(), useLoyaltyStore.persist.rehydrate(), useBirthdays.persist.rehydrate(), useGift.persist.rehydrate()]).then(() => useUI.getState().setHydrated());
    const sync = (e: StorageEvent) => {
      if (e.key === "meetha-cart") void useCart.persist.rehydrate();
      if (e.key === "meetha-wishlist") void useWishlist.persist.rehydrate();
      if (e.key === "meetha-loyalty") void useLoyaltyStore.persist.rehydrate();
      if (e.key === "meetha-birthdays") void useBirthdays.persist.rehydrate();
      if (e.key === "meetha-gift") void useGift.persist.rehydrate();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ lerp: 0.11, anchors: { offset: -80 } });
    lenis.current = instance;
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); instance.destroy(); lenis.current = null; };
  }, []);

  useEffect(() => { useUI.getState().close(); lenis.current?.resize(); }, [pathname]);

  useEffect(() => {
    if (!locked) return;
    lenis.current?.stop();
    document.body.style.overflow = "hidden";
    return () => { lenis.current?.start(); document.body.style.overflow = ""; };
  }, [locked]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
