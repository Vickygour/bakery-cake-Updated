import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Quote } from "lucide-react";
import { LOYALTY, MIDNIGHT_FEE } from "@/lib/config";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bestsellers, byCategory, getProduct } from "@/data/products";
import { sampleReviews } from "@/data/reviews";
import { discount, money } from "@/lib/format";
import { AddButton } from "./AddButton";
import { Parallax } from "./Parallax";
import { Rail } from "./Rail";

export function Ribbon() {
  const words = ["Baked to order", "Eggless options", "Free delivery over ₹999", "Order on WhatsApp", "Earn Utsav Points", "Party combos"];
  return (
    <div className="overflow-hidden bg-cocoa py-4 text-cream" aria-label={words.join(", ")}>
      <div className="marquee flex w-max" aria-hidden>
        {[0, 1].map((n) => <div key={n} className="flex">{[...words, ...words].map((w, i) => <span key={i} className="flex items-center gap-8 pr-8 font-display text-xl italic">{w}<span className="text-butter">✦</span></span>)}</div>)}
      </div>
    </div>
  );
}

export function Bestsellers() {
  const list = bestsellers.filter((p) => p.category === "cakes" || p.category === "pastries");
  const star = list[0]!;
  const v = star.variants[0];
  return (
    <section id="bestsellers" data-mascot="bestsellers" className="shell py-20">
      <SectionHeading eyebrow="Bestsellers" title="Cakes & pastries people come back for" href="/shop?category=cakes" linkLabel="All cakes" />
      <Reveal>
        <div data-point className="mb-6 grid items-center overflow-hidden rounded-[2.5rem] bg-blush md:grid-cols-2">
          <div className="p-7 sm:p-12">
            <p className="eyebrow">This season&apos;s star · {discount(v.price, v.mrp)}% off</p>
            <h3 className="mt-3 text-4xl leading-none sm:text-6xl">{star.name}</h3>
            <p className="mt-4 max-w-md text-mocha">{star.description}</p>
            <p className="mt-5 text-3xl font-extrabold">{money(v.price)} <s className="text-base font-normal text-mocha">{money(v.mrp)}</s> <span className="text-sm font-normal text-mocha">/ {v.label}</span></p>
            <div className="mt-6 flex flex-wrap gap-3"><AddButton slug={star.slug} /><Link href={`/product/${star.slug}`} className="btn-ghost">See details</Link></div>
          </div>
          <Parallax amount={50}><Image src={star.image} alt={star.name} width={640} height={640} sizes="(max-width:768px) 100vw, 600px" className="mx-auto h-auto w-full max-w-xl" /></Parallax>
        </div>
      </Reveal>
      <ProductGrid products={list.slice(1, 5)} />
    </section>
  );
}

export function Essentials() {
  return (
    <section id="essentials" data-mascot="essentials" className="bg-mint py-20">
      <div className="shell">
        <SectionHeading eyebrow="Birthday essentials" title="Candles, crowns & pointy hats" text="The small things everyone remembers five minutes before the cake cutting." href="/shop?category=essentials" />
        <Rail label="Birthday essentials" products={byCategory("essentials")} />
      </div>
    </section>
  );
}

export function Chocolates() {
  return (
    <section id="chocolates" data-mascot="chocolates" className="relative overflow-hidden bg-ganache py-24 text-cream">
      <div aria-hidden className="absolute -right-40 -top-40 size-[36rem] rounded-full bg-berry/30 blur-3xl" />
      <div className="shell relative">
        <SectionHeading light eyebrow="Chocolates, toffees & candies" title="The candy table, sorted" text="Truffles for the grown-ups, lollipops for everyone pretending not to be one." href="/shop?category=chocolates" />
        <Rail label="Chocolates and candies" products={byCategory("chocolates")} />
      </div>
    </section>
  );
}

export function Namkeen() {
  return (
    <section id="namkeen" data-mascot="namkeen" className="bg-[linear-gradient(180deg,#ffedb4,#fff8ee)] py-24">
      <div className="shell">
        <SectionHeading eyebrow="Namkeen & biscuits" title="Chai-time crunch for the guests" href="/shop?category=namkeen" />
        <div data-point><ProductGrid products={byCategory("namkeen")} /></div>
      </div>
    </section>
  );
}

export function Decor() {
  return (
    <section id="decor" data-mascot="decor" className="relative overflow-hidden bg-[#eee6fc] py-24">
      <Parallax amount={160} className="pointer-events-none absolute -left-10 top-6 w-40 opacity-70 sm:w-56"><Image src="/products/balloon-bouquet.webp" alt="" width={300} height={300} /></Parallax>
      <Parallax amount={90} className="pointer-events-none absolute -right-8 bottom-10 w-36 opacity-60 sm:w-52"><Image src="/products/confetti-poppers.webp" alt="" width={300} height={300} /></Parallax>
      <div className="shell relative">
        <SectionHeading eyebrow="Decorations & party supplies" title="Turn the living room into the venue" href="/shop?category=decor" />
        <div data-point><ProductGrid products={byCategory("decor")} /></div>
      </div>
    </section>
  );
}

export function Combos() {
  return (
    <section id="combos" data-mascot="combos" className="shell py-24">
      <SectionHeading eyebrow="Special birthday combos" title="The whole party, one tap" text="Bundled for less than buying each piece separately." href="/shop?category=combos" />
      <div className="space-y-6">
        {byCategory("combos").map((p, i) => {
          const v = p.variants[0];
          return (
            <Reveal key={p.slug}>
              <article data-point={i === 0 ? "" : undefined} className="grid overflow-hidden rounded-[2.5rem] shadow-soft md:grid-cols-2" style={{ background: ["#f9cfd0", "#ffe7a8", "#d9f1ea"][i % 3] }}>
                <Link href={`/product/${p.slug}`} aria-label={`View ${p.name}`} className={`relative min-h-72 ${i % 2 ? "md:order-2" : ""}`}><Image src={p.image} alt={p.name} fill sizes="(max-width:768px) 100vw, 600px" className="object-contain p-2 transition duration-700 hover:scale-105" /></Link>
                <div className="self-center p-7 sm:p-12">
                  <p className="inline-block rounded-full bg-cocoa px-3 py-1 text-xs font-bold text-cream">Save {money(v.mrp - v.price)}</p>
                  <h3 className="mt-4 text-4xl sm:text-5xl">{p.name}</h3>
                  <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">{p.includes?.map((x) => <li key={x} className="flex gap-2"><Check className="size-4 shrink-0 text-berry" aria-hidden />{x}</li>)}</ul>
                  <p className="mt-6 text-3xl font-extrabold">{money(v.price)} <s className="text-base font-normal text-mocha">{money(v.mrp)}</s></p>
                  <div className="mt-5 flex flex-wrap gap-3"><AddButton slug={p.slug} /><Link href={`/product/${p.slug}`} className="btn-ghost">Details <ArrowRight className="size-4" aria-hidden /></Link></div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" data-mascot="reviews" className="shell py-20">
      <SectionHeading eyebrow="Customer reviews" title="Notes from the party table" text="Sample reviews shown to preview the layout. Real customer words will replace them." />
      <ul className="grid gap-5 md:grid-cols-3">
        {sampleReviews.map((r, i) => {
          const p = getProduct(r.slug)!;
          return (
            <li key={r.who} className={i === 1 ? "md:translate-y-8" : ""}>
              <Reveal delay={i * 0.1} className="h-full">
                <figure className="flex h-full flex-col rounded-[2rem] bg-milk p-7 shadow-soft">
                  <div className="flex items-center justify-between"><Quote className="size-8 text-rose" aria-hidden /><span className="rounded-full bg-butter px-3 py-1 text-[11px] font-bold uppercase tracking-wider">Sample</span></div>
                  <blockquote className="mt-4 font-display text-2xl leading-snug">{r.quote}</blockquote>
                  <figcaption className="mt-auto pt-6">
                    <span className="block text-sm font-bold">{r.who}</span><span className="text-xs text-mocha">{r.occasion}</span>
                    <Link href={`/product/${p.slug}`} className="mt-4 flex items-center gap-3 rounded-2xl bg-cream p-2 text-sm font-semibold hover:bg-blush"><Image src={p.image} alt="" width={56} height={56} />{p.name}</Link>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Showcase() {
  return (
    <section id="custom" data-mascot="custom" className="shell py-20">
      <div className="grid items-center gap-6 overflow-hidden rounded-[2.5rem] bg-[radial-gradient(circle_at_70%_30%,#ffe9ef,#f6b3c5)] p-6 sm:p-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow !text-cocoa">Personalised cakes</p>
          <h2 className="title mt-3">Their name, their flavour, in 3D</h2>
          <p className="mt-4 max-w-md">Pick a sponge and frosting, write the message and spin the cake around before you order it.</p>
          <ol className="mt-6 space-y-2 font-semibold">{["Choose flavour and size", "Colour the frosting", "Write your message"].map((s, i) => <li key={s} className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-milk font-display">{i + 1}</span>{s}</li>)}</ol>
          <Link href="/custom-cake" data-point className="btn-primary mt-8">Open the cake studio <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {["confetti-tier-cake", "red-velvet-rose-cake", "mango-malai-cake", "belgian-truffle-cake"].map((s, i) => {
            const p = getProduct(s)!;
            return <Reveal key={s} delay={i * 0.08} className={i % 2 ? "translate-y-5" : ""}><Link href={`/custom-cake?flavour=${["strawberry", "redvelvet", "mango", "chocolate"][i]}`} aria-label={`Customise a cake like ${p.name}`} className="block rounded-[2rem] bg-milk/70 p-2 transition hover:-rotate-2 hover:bg-milk"><Image src={p.image} alt="" width={360} height={360} className="h-auto w-full" /></Link></Reveal>;
          })}
        </div>
      </div>
    </section>
  );
}


export function Perks() {
  const cards = [
    { href: "/birthdays", eyebrow: "Scheduled delivery", title: "Book the birthday weeks ahead", text: `Save birthdays, get calendar reminders and schedule a morning or midnight surprise (${money(MIDNIGHT_FEE)} extra) up to 90 days in advance.`, cta: "Plan birthdays", image: "/products/number-candles.webp", bg: "bg-mint" },
    { href: "/rewards", eyebrow: "Utsav Points", title: "Every order earns a little extra", text: `Earn a point for every ${money(LOYALTY.stepRupees)}, start with ${LOYALTY.welcome} bonus points, and unlock Silver and Gold perks including free delivery.`, cta: "See rewards", image: "/products/golden-birthday-crown.webp", bg: "bg-butter" },
  ];
  return (
    <section id="perks" data-mascot="perks" className="shell py-20">
      <SectionHeading eyebrow="Perks" title="Plan ahead, get rewarded" />
      <ul className="grid gap-5 md:grid-cols-2">
        {cards.map((c, i) => (
          <li key={c.href}>
            <Reveal delay={i * 0.1} className="h-full">
              <Link href={c.href} data-point={i === 0 ? "" : undefined} className={`group relative flex h-full flex-col overflow-hidden rounded-[2.5rem] ${c.bg} p-8 transition hover:shadow-lift sm:p-10`}>
                <p className="eyebrow">{c.eyebrow}</p>
                <h3 className="mt-3 max-w-xs text-4xl leading-none">{c.title}</h3>
                <p className="mt-4 max-w-sm text-sm">{c.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold">{c.cta}<ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></span>
                <Image src={c.image} alt="" width={220} height={220} className="pointer-events-none absolute -bottom-4 -right-4 w-36 transition duration-700 group-hover:scale-110 group-hover:-rotate-6 sm:w-48" />
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
