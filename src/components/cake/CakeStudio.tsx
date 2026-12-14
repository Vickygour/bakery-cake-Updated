"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, ShoppingBag } from "lucide-react";
import { addToCart } from "@/components/product/ProductCard";
import { stockLabel } from "@/components/product/StockBadge";
import { WebGLGate } from "@/components/ui/WebGLGate";
import { FLAVOURS, FROSTINGS, MESSAGE_LIMIT } from "@/data/custom-cake";
import { getProduct } from "@/data/products";
import { cx, money } from "@/lib/format";
import { useUI } from "@/store/ui";

const CakeScene = dynamic(() => import("./CakeScene"), { ssr: false });

export function CakeStudio() {
  const wanted = useSearchParams().get("flavour");
  const [flavourId, setFlavour] = useState<string>(FLAVOURS.find((f) => f.id === wanted)?.id ?? "strawberry");
  const [frostingId, setFrosting] = useState<string>("cream");
  const [size, setSize] = useState("1kg");
  const [message, setMessage] = useState("Happy Birthday");
  const [spin, setSpin] = useState(false);
  const [active, setActive] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const ready = useUI((s) => s.hydrated);

  useEffect(() => {
    setSpin(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setActive(Boolean(e?.isIntersecting)));
    if (stage.current) io.observe(stage.current);
    return () => io.disconnect();
  }, []);

  const flavour = FLAVOURS.find((f) => f.id === flavourId) ?? FLAVOURS[0];
  const frosting = FROSTINGS.find((f) => f.id === frostingId) ?? FROSTINGS[0];
  const product = getProduct(flavour.slug)!;
  const variant = product.variants.find((v) => v.id === size) ?? product.variants[0];
  const look = { sponge: flavour.sponge, drip: flavour.drip, frosting: frosting.color, message, tiers: variant.id === "2kg" ? 2 : 1, scale: variant.id === "500g" ? 0.85 : 1 };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div ref={stage} data-lenis-prevent-touch className="relative h-[min(100vw,36rem)] overflow-hidden rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_30%,#fff,#fbd5de_75%)] shadow-lift" role="img" aria-label={`Preview of a ${variant.label} ${flavour.name} cake with ${frosting.name} frosting${message ? ` saying ${message}` : ""}`}>
          <WebGLGate fallback={<Image src={product.image} alt="" fill priority sizes="(max-width:1024px) 100vw, 640px" className="object-contain p-4" />}>
            {(events) => <CakeScene look={look} spin={spin} active={active} {...events} />}
          </WebGLGate>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 text-sm text-mocha">
          <p>Drag to turn the cake. The preview is an illustration.</p>
          <button type="button" className="chip flex items-center gap-2" onClick={() => setSpin((s) => !s)}>{spin ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}{spin ? "Pause" : "Spin"}</button>
        </div>
      </div>
      <form className="space-y-6 rounded-[2rem] bg-milk p-6 shadow-soft sm:p-8" onSubmit={(e) => { e.preventDefault(); addToCart(product, variant.id, 1, `Custom: ${frosting.name} frosting${message.trim() ? `, message “${message.trim()}”` : ""}`); }}>
        <fieldset><legend className="mb-3 font-display text-2xl">Flavour</legend>
          <div className="flex flex-wrap gap-2">{FLAVOURS.map((f) => <button key={f.id} type="button" className="chip flex items-center gap-2" aria-pressed={f.id === flavour.id} onClick={() => setFlavour(f.id)}><span className="size-4 rounded-full border border-white" style={{ background: f.sponge }} aria-hidden />{f.name}</button>)}</div>
        </fieldset>
        <fieldset><legend className="mb-3 font-display text-2xl">Frosting accent</legend>
          <div className="flex flex-wrap gap-3">{FROSTINGS.map((f) => <button key={f.id} type="button" aria-label={f.name} title={f.name} aria-pressed={f.id === frosting.id} onClick={() => setFrosting(f.id)} className={cx("size-12 rounded-full border-4 shadow-soft transition hover:scale-110", f.id === frosting.id ? "border-cocoa" : "border-white")} style={{ background: f.color }} />)}</div>
        </fieldset>
        <fieldset><legend className="mb-3 font-display text-2xl">Size</legend>
          <div className="flex flex-wrap gap-2">{product.variants.map((v) => <button key={v.id} type="button" className="chip" aria-pressed={v.id === variant.id} onClick={() => setSize(v.id)}>{v.label} · {money(v.price)}</button>)}</div>
        </fieldset>
        <label className="block font-display text-2xl">Message
          <input className="field font-sans" value={message} maxLength={MESSAGE_LIMIT} onChange={(e) => setMessage(e.target.value)} />
          <span className="mt-1 block text-right font-sans text-xs text-mocha">{message.length}/{MESSAGE_LIMIT}</span>
        </label>
        <div className="flex items-end justify-between border-t border-cocoa/10 pt-4">
          <p><span className="block text-xs text-mocha">Personalisation included · {stockLabel(product.stock)}</span><span className="text-3xl font-extrabold">{money(variant.price)}</span></p>
          <p className="text-xs text-mocha">1 day&apos;s notice</p>
        </div>
        <button type="submit" className="btn-primary !min-h-14 w-full" disabled={!ready || product.stock === 0}><ShoppingBag className="size-5" aria-hidden />Add my cake to cart</button>
      </form>
    </div>
  );
}
