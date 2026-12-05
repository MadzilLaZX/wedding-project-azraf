"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useRef } from "react";
import { PlaceholderPanel } from "@/components/ui/PlaceholderPanel";

export function ParallaxImage({
  src,
  alt,
  tone,
  className,
}: {
  src?: string;
  alt?: string;
  tone?: "sage" | "beige";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y }} className="absolute inset-[-8%]">
        <PlaceholderPanel src={src} alt={alt} tone={tone} className="h-full w-full" />
      </motion.div>
    </div>
  );
}
