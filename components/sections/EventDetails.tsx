import { MaskReveal } from "@/components/motion/MaskReveal";
import { EVENT } from "@/lib/constants";

export function EventDetails() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-md">
        <MaskReveal>
          <div className="flex flex-col items-center gap-4 border border-gold/40 px-8 py-12 text-center">
            <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft">
              {EVENT.occasion}
            </p>
            <p className="font-display text-3xl text-ink sm:text-4xl">{EVENT.day}</p>
            <p className="font-display text-xl italic text-ink">{EVENT.date}</p>
          </div>
        </MaskReveal>
      </div>
    </section>
  );
}
