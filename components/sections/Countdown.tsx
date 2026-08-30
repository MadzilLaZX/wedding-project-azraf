"use client";

import { useReducedMotion } from "framer-motion";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { useCountdown } from "@/hooks/useCountdown";
import { EVENT } from "@/lib/constants";

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="font-display text-3xl text-baby-blue-deep sm:text-4xl tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="font-body text-[10px] uppercase tracking-[0.15em] text-ink-soft">
        {label}
      </span>
    </div>
  );
}

export function Countdown() {
  const { days, hours, minutes, seconds, reached } = useCountdown(EVENT.isoDateTime);
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-baby-blue/25 px-6 py-24 sm:py-32">
      <div className="mx-auto flex max-w-md flex-col items-center gap-8 text-center">
        <RevealOnScroll>
          <p className="font-display text-xl italic text-ink">
            {reached ? "The celebration has begun" : "Counting down to the ceremony"}
          </p>
        </RevealOnScroll>

        {!reached && (
          <RevealOnScroll delay={0.1}>
            <div
              className="grid grid-cols-4 gap-4 sm:gap-8"
              aria-live={reduceMotion ? "off" : "polite"}
            >
              <Unit value={days} label="Days" />
              <Unit value={hours} label="Hours" />
              <Unit value={minutes} label="Minutes" />
              <Unit value={seconds} label="Seconds" />
            </div>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}
