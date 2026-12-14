"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useUI } from "@/store/ui";

export function Toast() {
  const toast = useUI((s) => s.toast);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => useUI.getState().dismiss(), 2600);
    return () => clearTimeout(t);
  }, [toast]);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[80] flex justify-center px-4">
      <AnimatePresence>
        {toast && <motion.p key={toast.id} initial={{ opacity: 0, y: -16, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} className="rounded-full bg-cocoa px-5 py-3 text-sm font-bold text-cream shadow-lift">{toast.text}</motion.p>}
      </AnimatePresence>
    </div>
  );
}
