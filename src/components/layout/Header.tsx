"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { detail, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { useWishlist } from "@/store/wishlist";
import { Logo } from "./Logo";

// Type define kiya taaki TS error na aaye
type NavItem = { href: string; label: string };

export const NAV: NavItem[] = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=cakes", label: "Cakes" },
  { href: "/shop?category=combos", label: "Combos" },
  { href: "/custom-cake", label: "Custom cake" },
  { href: "/birthdays", label: "Birthdays" },
  { href: "/rewards", label: "Rewards" },
  { href: "/help", label: "Help" },
];

const icon = "relative grid size-11 place-items-center rounded-full transition hover:bg-blush";
const Badge = ({ n }: { n: number }) => (n ? <span className="absolute right-0 top-0 grid min-w-5 place-items-center rounded-full bg-berry px-1 text-[11px] font-bold text-white">{n}</span> : null);

export function Header() {
  const pathname = usePathname();
  const { open, close, menuOpen } = useUI();
  const ready = useUI((s) => s.hydrated);
  const count = useCart((s) => detail(s.lines).count);
  const saved = useWishlist((s) => s.slugs.length);

  // Scroll detect karne ke liye state
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Jab 20px se zyada scroll ho toh true ho jaye
      setScrolled(window.scrollY > 20);
    };

    // Initial load pe check karein
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-milk/80 pl-4 pr-2 backdrop-blur-xl transition-all duration-500 ease-in-out ${scrolled ? "py-1.5 shadow-md" : "py-3 shadow-soft"
          }`}
      >
        {/* Logo Wrapper - Negative margin se logo header se bahar aayega */}
        <div
          className={`shrink-0 transition-all duration-500 ease-in-out flex items-center ${scrolled ? "my-0" : "-my-4 sm:-my-5"
            }`}
        >
          <Logo scrolled={scrolled} />
        </div>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname === n.href ? "page" : undefined}
              className="rounded-full px-4 py-2.5 text-sm font-semibold transition hover:bg-blush aria-[current=page]:bg-blush"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <button type="button" className={icon} onClick={() => open("search")} aria-label="Search products">
            <Search className="size-5" aria-hidden />
          </button>
          <Link href="/wishlist" className={`${icon} max-[359px]:hidden`} aria-label={`Wishlist, ${ready ? saved : 0} saved`}>
            <Heart className="size-5" aria-hidden />
            <Badge n={ready ? saved : 0} />
          </Link>
          <button type="button" className={icon} onClick={() => open("cart")} disabled={!ready} aria-label={`Open cart, ${ready ? count : 0} items`}>
            <ShoppingBag className="size-5" aria-hidden />
            <Badge n={ready ? count : 0} />
          </button>
          <button type="button" className={`${icon} xl:hidden`} onClick={() => open("menu")} aria-label="Open menu" aria-expanded={menuOpen}>
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <Drawer open={menuOpen} onClose={close} label="Menu">
        <nav aria-label="Mobile" className="flex flex-col p-5">
          {([{ href: "/", label: "Home" }, ...NAV, { href: "/wishlist", label: "Wishlist" }, { href: "/cart", label: "Cart" }] as NavItem[]).map((n) => (
            <Link key={n.href} href={n.href} onClick={close} className="border-b border-cocoa/10 py-3.5 font-display text-2xl">
              {n.label}
            </Link>
          ))}
        </nav>
      </Drawer>
    </header>
  );
}