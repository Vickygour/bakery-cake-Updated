import Link from "next/link";
import { categories } from "@/data/products";
import { SITE } from "@/lib/config";
import { Logo } from "./Logo";

export function Footer() {
  const cols = [
    { title: "Shop", links: categories.map((c) => ({ href: `/shop?category=${c.id}`, label: c.name })) },
    { title: "Your order", links: [{ href: "/cart", label: "Cart" }, { href: "/checkout", label: "Checkout" }, { href: "/wishlist", label: "Wishlist" }, { href: "/custom-cake", label: "Design a cake" }, { href: "/birthdays", label: "Birthday reminders" }, { href: "/rewards", label: "Utsav Points" }] },
    { title: "Help", links: [{ href: "/help#delivery", label: "Delivery" }, { href: "/help#ordering", label: "How to order" }, { href: "/help#care", label: "Cake care & allergens" }, { href: "/help#privacy", label: "Privacy" }] },
  ];
  return (
    <footer data-mascot="footer" className="overflow-hidden rounded-t-[2.5rem] bg-ganache text-cream">
      <div className="shell grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div><Logo light /><p className="mt-4 max-w-xs text-sm text-cream/70">{SITE.tagline}. Baked to order and confirmed personally on WhatsApp.</p></div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-butter">{c.title}</p>
            <ul className="mt-3">{c.links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1.5 text-sm text-cream/80 transition hover:translate-x-1 hover:text-cream">{l.label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <p aria-hidden className="select-none whitespace-nowrap text-center font-display text-[13.5vw] italic leading-[0.95] text-cream/[0.07]">Jindel Bakers</p>
      {/* Extra bottom room keeps the mascot clear of the copyright line. */}
      <p className="shell border-t border-cream/10 pb-28 pt-5 text-xs text-cream/60 sm:pb-8">© {new Date().getFullYear()} {SITE.name}. Product images are 3D illustrations.</p>
    </footer>
  );
}
