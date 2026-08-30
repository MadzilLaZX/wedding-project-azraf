"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { COUPLE, EVENT } from "@/lib/constants";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden">
      <ParallaxImage tone="blue" alt="" className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />

      <div className="relative flex h-full flex-col items-center justify-end gap-3 px-6 pb-20 text-center text-ivory">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-xs uppercase tracking-[0.25em]"
        >
          {EVENT.occasion}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl leading-tight text-balance sm:text-5xl"
        >
          {COUPLE.groom.full.split(" ")[0]} &amp; {COUPLE.bride.full.split(" ")[0]}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-sm tracking-[0.1em]"
        >
          {EVENT.day}, {EVENT.date}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ivory/80"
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
