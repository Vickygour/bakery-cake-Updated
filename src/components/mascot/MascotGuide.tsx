"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { EyeOff, Sparkles } from "lucide-react";
import { WebGLGate } from "@/components/ui/WebGLGate";
import { cx } from "@/lib/format";
import { POSES, type Pose, type Rig } from "./types";

const MascotScene = dynamic(() => import("./MascotScene"), { ssr: false });
const HERO = POSES.hero!;

/** The cupcake host. It starts in the hero slot, then follows the scroll as a corner guide. */
export function MascotGuide() {
  const [hidden, setHidden] = useState(false);
  if (hidden) {
    return <button type="button" onClick={() => setHidden(false)} className="fixed bottom-4 right-4 z-40 flex min-h-11 items-center gap-2 rounded-full bg-cocoa px-4 text-sm font-bold text-cream shadow-lift"><Sparkles className="size-4" aria-hidden /> Bring Mithu back</button>;
  }
  return <Guide onHide={() => setHidden(true)} />;
}

function Guide({ onHide }: { onHide: () => void }) {
  const hop = useRef<HTMLDivElement>(null), mover = useRef<HTMLDivElement>(null);
  const rig = useRef<Rig>({ gesture: "wave", mood: "happy", target: null, hop: 0 });
  const [pose, setPose] = useState<Pose>(HERO);
  const [docked, setDocked] = useState(false);
  const [bubble, setBubble] = useState(true);
  const [still, setStill] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [pokes, setPokes] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);
    gsap.registerPlugin(ScrollTrigger);
    const slot = document.querySelector<HTMLElement>("[data-mascot-slot]");
    const el = mover.current, outer = hop.current;
    if (!slot || !el || !outer) return;

    const metrics = () => {
      const r = slot.getBoundingClientRect();
      const base = Math.min(r.width, r.height);
      const small = window.innerWidth < 768;
      const size = small ? 108 : 176;
      // The canvas has padding around the character, so it may hang slightly off-screen.
      return {
        base, size, scale: size / base,
        heroX: r.left + (r.width - base) / 2, heroY: r.top + window.scrollY + (r.height - base) / 2,
        dockX: window.innerWidth - size + (small ? 14 : 8) - 4, dockY: window.innerHeight - size + (small ? 6 : 4),
        leftShift: -(window.innerWidth - size - (small ? 4 : 8)),
      };
    };
    let m = metrics();
    let side: Pose["side"] = "right";
    const measure = () => { m = metrics(); gsap.set(el, { width: m.base, height: m.base }); };
    const placeSide = (animate: boolean) => gsap.to(outer, { x: side === "left" ? m.leftShift : 0, duration: animate && !reduce ? 0.9 : 0, ease: "back.inOut(1.2)", overwrite: true });
    measure();

    const ctx = gsap.context(() => {
      gsap.fromTo(el,
        { x: () => m.heroX, y: () => m.heroY, scale: 1 },
        { x: () => m.dockX, y: () => m.dockY, scale: () => m.scale, ease: "power1.inOut", immediateRender: true,
          scrollTrigger: { start: 0, end: () => Math.max(300, window.innerHeight * 0.65), scrub: reduce ? true : 0.5, invalidateOnRefresh: true,
            onUpdate: (s) => setDocked(s.progress > 0.9) } });

      const enter = (section: HTMLElement) => {
        const next = POSES[section.dataset.mascot ?? ""] ?? HERO;
        side = next.side;
        placeSide(true);
        Object.assign(rig.current, { gesture: next.gesture, mood: next.mood, target: section.querySelector<HTMLElement>("[data-point]"), hop: next === HERO ? 0 : 1 });
        setPose(next);
        setBubble(true);
        setHeld(false);
      };
      document.querySelectorAll<HTMLElement>("[data-mascot]").forEach((section) => {
        ScrollTrigger.create({ trigger: section, start: "top 55%", end: "bottom 55%", onToggle: (s) => { if (s.isActive) enter(section); } });
      });
      // The footer may be too short to cross the middle of tall screens.
      const footer = document.querySelector<HTMLElement>('[data-mascot="footer"]');
      if (footer) ScrollTrigger.create({ start: () => ScrollTrigger.maxScroll(window) - 40, end: "max", onEnter: () => enter(footer) });
    });

    const onRefreshInit = () => measure();
    const onRefresh = () => placeSide(false);
    ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
    ScrollTrigger.addEventListener("refresh", onRefresh);
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(slot);
    setPlaced(true);
    return () => {
      observer.disconnect();
      ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!bubble || !docked || held) return;
    const t = setTimeout(() => setBubble(false), 4200);
    return () => clearTimeout(t);
  }, [bubble, pose, docked, held, pokes]);

  const poke = () => { rig.current.hop = 1; setBubble(true); setPokes((n) => n + 1); };
  const poster = <Image src="/mascot.webp" alt="" fill priority sizes="(max-width: 768px) 90vw, 560px" className={cx("object-contain", !still && "bob")} />;

  return (
    <>
    <div ref={hop} className="pointer-events-none fixed left-0 top-0 z-40" data-testid="mascot" data-pose={pose.gesture} data-docked={docked}>
      <div ref={mover} className="absolute left-0 top-0 origin-top-left will-change-transform" style={{ visibility: placed ? "visible" : "hidden" }}>
        <WebGLGate fallback={poster}>{(events) => <MascotScene rig={rig} still={still} {...events} />}</WebGLGate>
        <button type="button" onClick={poke} aria-label="Say hello to Mithu the cupcake" className="pointer-events-auto absolute inset-[22%] rounded-full" />
      </div>
    </div>
      <AnimatePresence>
        {bubble && docked && (
          <motion.div key={pose.message} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)} initial={{ opacity: 0, scale: 0.7, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.85 }}
            className={cx("pointer-events-auto fixed bottom-[108px] z-40 flex w-[min(15rem,70vw)] items-start gap-1 rounded-3xl bg-milk p-2 pl-4 text-sm font-semibold shadow-lift md:bottom-[168px]",
              pose.side === "right" ? "rounded-br-md" : "rounded-bl-md")}
            style={{ left: pose.side === "right" ? "calc(100vw - min(15rem, 70vw) - 20px)" : 20 }}>
            <p className="py-2" role="status">{pose.message}</p>
            <button type="button" onClick={onHide} aria-label="Hide the guide" className="grid size-9 shrink-0 place-items-center rounded-full text-mocha hover:bg-blush"><EyeOff className="size-4" aria-hidden /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
