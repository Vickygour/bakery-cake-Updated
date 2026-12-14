"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

let navigated = false;

/** Fades between routes. Skipped on first load so server-rendered content paints immediately. Opacity only, so fixed children stay fixed. */
export default function Template({ children }: { children: ReactNode }) {
  const animate = navigated;
  if (typeof window !== "undefined") navigated = true;
  return <motion.div initial={animate ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>{children}</motion.div>;
}
