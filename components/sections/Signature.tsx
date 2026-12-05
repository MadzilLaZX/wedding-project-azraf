"use client";

import { motion } from "framer-motion";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

/** Velor's studio contact. Deliberately separate from the wedding's RSVP numbers. */
const VELOR_PHONE = { display: "+880 17 1516 0317", tel: "+8801715160317" };

/** Velor wordmark: thin, widely tracked capitals with the signature three-bar E. */
function VelorWordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 196 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
      className={className}
      role="img"
      aria-label="Velor"
    >
      <path d="M1 2 L9.5 22 L18 2" strokeLinejoin="miter" />
      <path d="M44 2 H60 M44 12 H60 M44 22 H60" />
      <path d="M89 2 V22 H103" />
      <circle cx="139" cy="12" r="10" />
      <path d="M177 22 V2 H186 A5.5 5.5 0 0 1 186 13 H177 M185 13 L194 22" strokeLinejoin="miter" />
    </svg>
  );
}

/** Fine rule that fades to nothing at its outer end and draws outward from the wordmark. */
function Rule({ side }: { side: "left" | "right" }) {
  const reduceMotion = useReducedMotionSafe();
  return (
    <motion.span
      aria-hidden
      className={`h-px flex-1 ${
        side === "left"
          ? "bg-gradient-to-r from-transparent to-taupe/70"
          : "bg-gradient-to-l from-transparent to-taupe/70"
      }`}
      style={{ transformOrigin: side === "left" ? "right" : "left" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: reduceMotion ? 0 : 1.1, delay: reduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

/**
 * The designer's signature: discovered at the very end, after the closing.
 * Quiet by design: no banner, no floating contact, nothing that competes with the wedding.
 */
export function Signature() {
  return (
    <footer className="flex flex-col items-center gap-5 px-6 pb-28 pt-16 text-center sm:pb-32">
      <RevealOnScroll>
        <p className="font-display text-sm italic text-ink-soft">Crafted with love by</p>
      </RevealOnScroll>

      <div className="flex w-full max-w-sm items-center gap-5 sm:max-w-md">
        <Rule side="left" />
        <RevealOnScroll delay={0.1}>
          <VelorWordmark className="h-[11px] w-auto text-taupe" />
        </RevealOnScroll>
        <Rule side="right" />
      </div>

      <RevealOnScroll delay={0.2} className="flex flex-col items-center gap-2">
        <p className="font-body text-[11px] tracking-[0.12em] text-ink-soft">
          Digital experiences, beautifully crafted.
        </p>
        <a
          href={`tel:${VELOR_PHONE.tel}`}
          className="font-body text-[11px] tracking-[0.12em] text-ink-soft underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          {VELOR_PHONE.display}
        </a>
      </RevealOnScroll>
    </footer>
  );
}
