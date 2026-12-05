"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import type { ReactNode } from "react";

/** Wipes a solid panel away to reveal its contents — used for cards/section headers. */
export function MaskReveal({
  children,
  className,
  panelClassName = "bg-champagne",
}: {
  children: ReactNode;
  className?: string;
  panelClassName?: string;
}) {
  const reduceMotion = useReducedMotionSafe();

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: reduceMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className={`pointer-events-none absolute inset-0 ${panelClassName}`}
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          style={{ transformOrigin: "right" }}
        />
      )}
    </div>
  );
}
