"use client";

import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import Image from "next/image";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import candlelitTable from "@/assets/photos/candlelit-table.jpg";
import { useCountdown } from "@/hooks/useCountdown";
import { EVENT } from "@/lib/constants";

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="font-display text-3xl text-sage-deep sm:text-4xl tabular-nums">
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
  const reduceMotion = useReducedMotionSafe();

  return (
    <section className="bg-sage/30 px-6 py-24 sm:py-32">
      <div className="mx-auto flex max-w-md flex-col items-center gap-8 text-center">
        {/* Candlelight sets the evening; the wipe panel matches this section's sage wash. */}
        <MaskReveal className="w-full max-w-[360px]" panelClassName="bg-[#eaebdf]">
          <div className="overflow-hidden border border-gold/30 p-1.5">
            <Image
              src={candlelitTable}
              alt="Candlelit table with white florals and greenery, ivory arches softly lit behind"
              placeholder="blur"
              quality={90}
              sizes="(min-width: 640px) 360px, 342px"
              className="h-auto w-full"
            />
          </div>
        </MaskReveal>

        <RevealOnScroll>
          <p className="font-display text-xl italic text-ink">
            {reached ? "And so, a beautiful new chapter begins." : "Counting down to the reception"}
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
