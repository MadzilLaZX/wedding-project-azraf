"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useEffect, useState } from "react";
import { Monogram } from "@/components/ui/Monogram";

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const reduceMotion = useReducedMotionSafe();
  const [progress, setProgress] = useState(0);
  const [skippable, setSkippable] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      onDone();
      return;
    }

    const start = Date.now();
    const duration = 1200;
    const id = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(id);
        onDone();
      }
    }, 40);

    const skipTimer = setTimeout(() => setSkippable(true), 600);

    return () => {
      clearInterval(id);
      clearTimeout(skipTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-ivory"
      role="status"
      aria-live="polite"
      onClick={() => skippable && onDone()}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Monogram size={64} />
      </motion.div>
      <div className="flex w-40 flex-col items-center gap-2">
        <div className="h-px w-full bg-beige">
          <div
            className="h-px bg-gold transition-[width] duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-body text-xs tracking-[0.15em] text-ink-soft">{progress}%</span>
      </div>
      {skippable && (
        <span className="absolute bottom-10 font-body text-[11px] uppercase tracking-[0.15em] text-ink-soft/70">
          Tap to continue
        </span>
      )}
    </motion.div>
  );
}
