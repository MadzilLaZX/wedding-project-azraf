"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useState } from "react";
import { Botanical } from "@/components/ui/Botanical";
import { Monogram } from "@/components/ui/Monogram";
import { EVENT } from "@/lib/constants";

export function Envelope({
  onOpen,
  onGesture,
}: {
  onOpen: () => void;
  /** Called synchronously inside the tap handler, before any delay — the one
   * moment with a real user gesture browsers will honor for audio autoplay. */
  onGesture?: () => void;
}) {
  const reduceMotion = useReducedMotionSafe();
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onGesture?.();
    setTimeout(onOpen, reduceMotion ? 0 : 750);
  };

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 paper overflow-hidden bg-champagne px-6 text-center"
    >
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="relative z-10 font-display text-2xl italic text-ink"
      >
        {EVENT.opening}
      </motion.p>

      <motion.button
        type="button"
        onClick={handleOpen}
        aria-label="Open the invitation"
        className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-gold/60 bg-ivory"
        animate={opening ? { scale: 0.85, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0.15 : 0.6, ease: [0.65, 0, 0.35, 1] }}
        whileTap={{ scale: 0.96 }}
      >
        <Monogram size={64} />
      </motion.button>

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 font-body text-xs uppercase tracking-[0.2em] text-ink-soft"
      >
        Tap to open
      </motion.span>

      {/* envelope flap + botanical corners, faded away together as it opens */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        animate={opening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute left-0 top-0 h-1/2 w-full origin-top border-b border-gold/20 bg-gradient-to-b from-ivory/40 to-transparent" />
        <Botanical name="corner-left" priority className="absolute left-0 top-0 h-auto w-[58vw] max-w-[440px] opacity-90" />
        <Botanical name="corner-right" priority className="absolute right-0 top-0 h-auto w-[58vw] max-w-[440px] opacity-90" />
        <Botanical name="garland-bottom" priority className="absolute bottom-0 left-1/2 h-auto w-[max(100%,560px)] max-w-[900px] -translate-x-1/2 opacity-80" />
      </motion.div>
    </motion.div>
  );
}
