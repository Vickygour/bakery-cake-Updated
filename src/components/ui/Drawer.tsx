"use client";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "@/lib/format";

/** Accessible modal panel: traps focus, closes on Escape and restores focus. */
export function Drawer({ open, onClose, label, side = "right", children }: { open: boolean; onClose: () => void; label: string; side?: "right" | "top"; children: ReactNode }) {
  return <AnimatePresence>{open && <Panel onClose={onClose} label={label} side={side}>{children}</Panel>}</AnimatePresence>;
}

function Panel({ onClose, label, side, children }: { onClose: () => void; label: string; side: "right" | "top"; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const node = ref.current;
    (node?.querySelector<HTMLElement>("[data-autofocus]") ?? node)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !node) return;
      const f = Array.from(node.querySelectorAll<HTMLElement>("a[href],button:not(:disabled),input,select,textarea"));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === node)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); previous?.focus(); };
  }, [onClose]);
  const from = side === "right" ? { x: "100%" } : { y: "-100%" };
  return (
    <div className="fixed inset-0 z-[70]">
      <motion.div className="absolute inset-0 bg-ganache/45 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} data-lenis-prevent
        initial={from} animate={{ x: 0, y: 0 }} exit={from} transition={{ type: "spring", damping: 32, stiffness: 300 }}
        className={cx("absolute flex flex-col bg-cream shadow-lift outline-none", side === "right" ? "inset-y-0 right-0 w-full max-w-md" : "inset-x-0 top-0 max-h-[90dvh] rounded-b-[2rem]")}>
        <div className="flex items-center justify-between border-b border-cocoa/10 px-5 py-3">
          <p className="font-display text-2xl">{label}</p>
          <button type="button" onClick={onClose} aria-label={`Close ${label}`} className="grid size-11 place-items-center rounded-full hover:bg-blush"><X aria-hidden /></button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}
