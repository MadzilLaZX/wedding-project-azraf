"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import archedStage from "@/assets/photos/arched-stage.jpg";

/**
 * A breath between the formal wording and the countdown: one photograph framed
 * in the site's arch, opening as it scrolls into view. The source is only
 * 585px wide, so the frame stays narrow to keep it crisp.
 */
export function Interlude() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 0.45], reduceMotion ? [1, 1] : [1.12, 1]);

  return (
    <section className="flex flex-col items-center gap-10 px-6 py-24 text-center sm:py-32">
      <RevealOnScroll className="w-full max-w-[320px] sm:max-w-[360px]">
        <div
          ref={ref}
          className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full border border-gold/30 bg-beige"
        >
          <motion.div style={{ y, scale }} className="absolute inset-[-7%]">
            <Image
              src={archedStage}
              alt="An ivory stage framed by three arches and garlands of white roses and greenery"
              placeholder="blur"
              quality={90}
              sizes="(min-width: 640px) 390px, 345px"
              className="h-full w-full object-cover object-[50%_45%]"
            />
          </motion.div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.15}>
        <p className="font-display text-2xl italic text-ink text-balance sm:text-3xl">
          Two hearts. One beautiful forever.
        </p>
      </RevealOnScroll>
    </section>
  );
}
