"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useRef } from "react";
import { Botanical } from "@/components/ui/Botanical";
import { COUPLE, EVENT } from "@/lib/constants";

export function Hero() {
  const reduceMotion = useReducedMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Gentle depth: foliage drifts slower than the page as it scrolls away.
  const topY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "-18%"]);
  const bottomY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["0%", "14%"]);

  return (
    <section
      ref={ref}
      className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-gradient-to-b from-ivory via-ivory to-champagne"
    >
      <motion.div style={{ y: topY }} className="absolute inset-x-0 top-0" aria-hidden>
        <Botanical
          name="corner-left"
          priority
          className="absolute left-0 top-0 h-auto w-[68vw] max-w-[520px]"
        />
        <Botanical
          name="corner-right"
          priority
          className="absolute right-0 top-0 h-auto w-[68vw] max-w-[520px]"
        />
      </motion.div>

      <motion.div style={{ y: bottomY }} className="absolute inset-x-0 bottom-0" aria-hidden>
        <Botanical
          name="garland-bottom"
          className="absolute bottom-0 left-1/2 h-auto w-[max(100%,640px)] max-w-[1100px] -translate-x-1/2 opacity-90"
        />
      </motion.div>

      {/* arch frame: quiet architecture around the names */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(62dvh,520px)] w-[min(76vw,380px)] -translate-x-1/2 -translate-y-1/2 rounded-t-full border border-b-0 border-gold/35 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
      />

      <div className="relative flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-ink">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-xs uppercase tracking-[0.25em] text-sage-deep"
        >
          {EVENT.occasion}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl italic leading-tight text-balance sm:text-5xl"
        >
          {COUPLE.groom.full.split(" ")[0]}{" "}
          <span className="not-italic text-gold">&amp;</span>{" "}
          {COUPLE.bride.full.split(" ")[0]}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-sm tracking-[0.1em] text-ink-soft"
        >
          {EVENT.day}, {EVENT.date}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ink-soft/80"
        aria-hidden
      >
        <motion.svg
          width="16"
          height="24"
          viewBox="0 0 16 24"
          animate={reduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        >
          <path d="M8 0v22M1 15l7 7 7-7" stroke="currentColor" strokeWidth="1.2" fill="none" />
        </motion.svg>
      </motion.div>
    </section>
  );
}
