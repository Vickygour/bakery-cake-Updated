"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Cake, Check, MessageCircle, ShoppingBag } from "lucide-react";
import { FLAVOURS, MESSAGE_LIMIT } from "@/data/custom-cake";
import { DELIVERY, MAX_PER_LINE, SITE } from "@/lib/config";
import { cx, discount, money } from "@/lib/format";
import type { Product } from "@/lib/types";
import { whatsappUrl } from "@/lib/whatsapp";
import { earnedFor } from "@/lib/loyalty";
import { useCart } from "@/store/cart";
import { useLoyalty } from "@/store/loyalty";
import { useUI } from "@/store/ui";
import { addToCart } from "./ProductCard";
import { Quantity } from "./Quantity";
import { StockBadge } from "./StockBadge";
import { WishlistButton } from "./WishlistButton";

export function ProductDetail({ product }: { product: Product }) {
  const [variantId, setVariant] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");
  const router = useRouter();
  const { tier } = useLoyalty();
  const ready = useUI((s) => s.hydrated);
  const inCart = useCart((s) => s.lines.filter((l) => l.slug === product.slug).reduce((n, l) => n + l.quantity, 0));
  const v = product.variants.find((x) => x.id === variantId) ?? product.variants[0];
  const off = discount(v.price, v.mrp);
  const left = Math.max(0, Math.min(MAX_PER_LINE, product.stock - inCart));
  const quantity = Math.min(qty, Math.max(1, left));
  const isCake = product.category === "cakes";
  const note = isCake && message.trim() ? `Message: “${message.trim()}”` : undefined;
  const flavour = FLAVOURS.find((f) => f.slug === product.slug);

  const rx = useSpring(useMotionValue(0)), ry = useSpring(useMotionValue(0));
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="[perspective:1100px] lg:sticky lg:top-28 lg:self-start">
        <motion.div onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0); }} style={{ rotateX: rx, rotateY: ry, background: `radial-gradient(circle at 50% 30%, #fff, ${product.tint} 75%)` }} className="relative aspect-square overflow-hidden rounded-[2.5rem] shadow-lift">
          <Image src={product.image} alt={product.name} fill priority sizes="(max-width:1024px) 100vw, 620px" className={cx("object-contain p-2", product.stock === 0 && "opacity-55 grayscale")} />
        </motion.div>
      </div>
      <div>
        <div className="flex items-center gap-3"><StockBadge stock={product.stock} />{product.eggless && <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold">Eggless</span>}</div>
        <h1 className="title mt-3">{product.name}</h1>
        <p className="mt-3 font-display text-xl italic text-berry">{product.tagline}</p>
        <p className="mt-4 max-w-xl text-mocha">{product.description}</p>
        <p className="mt-6 flex flex-wrap items-baseline gap-3"><span className="text-4xl font-extrabold" data-testid="price">{money(v.price)}</span>{off > 0 && <><s className="text-mocha">{money(v.mrp)}</s><span className="rounded-full bg-butter px-3 py-1 text-xs font-bold">{off}% off</span></>}</p>

        {product.stock > 0 && ready && <p className="mt-2 text-sm font-semibold text-berry" data-testid="points-hint">Earn about {earnedFor(v.price * quantity, tier)} Utsav Points with this</p>}

        {product.variants.length > 1 && (
          <fieldset className="mt-6"><legend className="mb-2 text-sm font-bold">Size</legend>
            <div className="flex flex-wrap gap-2">{product.variants.map((x) => <button key={x.id} type="button" className="chip" aria-pressed={x.id === v.id} onClick={() => setVariant(x.id)}>{x.label}</button>)}</div>
          </fieldset>
        )}
        {isCake && (
          <label className="mt-5 block max-w-md text-sm font-bold">Message on the cake <span className="font-normal text-mocha">(optional)</span>
            <input className="field font-normal" value={message} maxLength={MESSAGE_LIMIT} onChange={(e) => setMessage(e.target.value)} placeholder="Happy Birthday Anaya" />
          </label>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Quantity value={quantity} onChange={setQty} max={Math.max(1, left)} label={product.name} />
          <button type="button" className="btn-primary flex-1 sm:flex-none" disabled={!ready || left === 0} onClick={() => { if (addToCart(product, v.id, quantity, note)) setQty(1); }}>
            <ShoppingBag className="size-4" aria-hidden />{product.stock === 0 ? "Sold out" : left === 0 ? "All available units in cart" : `Add · ${money(v.price * quantity)}`}
          </button>
          <WishlistButton slug={product.slug} name={product.name} />
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          {left > 0 && <button type="button" className="btn-ghost" disabled={!ready} onClick={() => { addToCart(product, v.id, quantity, note); router.push("/checkout"); }}>Buy now</button>}
          <a className="btn-ghost" target="_blank" rel="noopener noreferrer" href={whatsappUrl(`Hi ${SITE.name}! ${product.stock === 0 ? "When will this be back" : "I have a question about"}: ${product.name} (${v.label})`)}>
            <MessageCircle className="size-4" aria-hidden />{product.stock === 0 ? "Ask about restock" : "Ask on WhatsApp"}
          </a>
          {flavour && <Link className="btn-ghost" href={`/custom-cake?flavour=${flavour.id}`}><Cake className="size-4" aria-hidden />Customise in 3D</Link>}
        </div>

        {product.includes && <Block title="What's inside" items={product.includes} />}
        <Block title="Good to know" items={[...product.details, ...(product.leadDays ? ["Needs one day's notice"] : []), `Free delivery on orders over ${money(DELIVERY.freeAbove)}`]} />
      </div>
    </div>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-8 rounded-3xl bg-milk p-6 shadow-soft">
      <h2 className="text-2xl">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm">{items.map((x) => <li key={x} className="flex gap-2"><Check className="size-4 shrink-0 text-berry" aria-hidden />{x}</li>)}</ul>
    </div>
  );
}
