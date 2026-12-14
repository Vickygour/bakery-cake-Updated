"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, Cake } from "lucide-react";

const PROPS = [
  { src: "balloon-bouquet", cls: "right-[-4%] top-[12%] hidden w-28 sm:block sm:w-40 lg:w-48", depth: 220 },
  { src: "truffle-gift-box", cls: "left-[43%] bottom-[9%] hidden w-36 lg:block", depth: 130 },
  { src: "swirl-lollipops", cls: "left-[46%] top-[13%] hidden w-28 lg:block", depth: 300 },
  { src: "rose-vanilla-cupcakes", cls: "right-[2%] bottom-[7%] hidden w-44 md:block", depth: 90 },
];
const rise = { hidden: { opacity: 0, y: 40 }, show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } }) };

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((el) => gsap.to(el, { y: -Number(el.dataset.depth), ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } }));
    }, ref);
    const move = (e: PointerEvent) => {
      ref.current?.style.setProperty("--px", String(e.clientX / window.innerWidth - 0.5));
      ref.current?.style.setProperty("--py", String(e.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener("pointermove", move);
    return () => { ctx.revert(); window.removeEventListener("pointermove", move); };
  }, []);

  return (
    <section ref={ref} data-mascot="hero" className="relative overflow-hidden bg-[radial-gradient(90%_70%_at_75%_40%,#fff3c9_0%,#fbdde4_45%,#fff8ee_100%)]">
      <div aria-hidden className="grain absolute inset-0 [mask-image:linear-gradient(black,transparent)]" />
      {PROPS.map((p, i) => (
        <div key={p.src} data-depth={p.depth} className={`pointer-events-none absolute ${p.cls}`} aria-hidden>
          <div style={{ transform: `translate(calc(var(--px, 0) * ${-(i + 1) * 14}px), calc(var(--py, 0) * ${-(i + 1) * 10}px))` }}>
            <Image src={`/products/${p.src}.webp`} alt="" width={240} height={240} className="bob h-auto w-full opacity-90" style={{ animationDelay: `${-i * 1.4}s` }} />
          </div>
        </div>
      ))}
      <div className="shell relative grid min-h-dvh items-center gap-2 pb-6 pt-24 lg:pb-12 lg:pt-28 lg:grid-cols-[1.05fr_1fr]">
        <motion.div initial="hidden" animate="show" className="relative z-10">
          <motion.p custom={0} variants={rise} className="eyebrow">Celebration bakery · Baked to order</motion.p>
          <motion.h1 custom={1} variants={rise} className="mt-4 text-[clamp(3rem,8.4vw,7.2rem)] font-medium leading-[0.92]">
            Make every <em className="font-normal text-berry">birthday</em> taste like a festival.
          </motion.h1>
          <motion.p custom={2} variants={rise} className="mt-6 max-w-md text-base text-mocha sm:text-lg">Cakes, chocolates, namkeen, candles and balloons in one cart, ordered in a single WhatsApp message.</motion.p>
          <motion.div custom={3} variants={rise} className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary !min-h-14 sm:!px-8">Shop the celebration <ArrowRight className="size-4" aria-hidden /></Link>
            <Link href="/custom-cake" className="btn-ghost !min-h-14"><Cake className="size-4" aria-hidden /> Design a cake</Link>
          </motion.div>
        </motion.div>
        <div data-mascot-slot className="relative h-[min(80vw,18rem)] sm:h-[26rem] w-full lg:h-[min(46vw,40rem,82dvh)]">
          <span aria-hidden className="absolute inset-[12%] rounded-full bg-milk/50 blur-2xl" />
        </div>
      </div>
    </section>
  );
}
