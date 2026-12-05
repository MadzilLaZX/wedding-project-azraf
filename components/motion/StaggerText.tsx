"use client";

import { motion, type Variants } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

/** Reveals text word-by-word on scroll — used for short, emotionally-weighted copy. */
export function StaggerText({
  text,
  className,
  as: Tag = "p",
}: {
  text: string;
  className?: string;
  as?: "p" | "h1" | "h2" | "h3";
}) {
  const reduceMotion = useReducedMotionSafe();
  const words = text.split(" ");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.055 },
    },
  };

  const word: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.15 : 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={container}
      className={className}
    >
      <Tag className="inline">
        {words.map((w, i) => (
          <motion.span key={i} variants={word} className="inline-block">
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </Tag>
    </motion.div>
  );
}
