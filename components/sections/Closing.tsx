import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Monogram } from "@/components/ui/Monogram";
import { COUPLE, EVENT } from "@/lib/constants";

export function Closing() {
  return (
    <section className="flex flex-col items-center gap-6 px-6 py-28 text-center sm:py-36">
      <RevealOnScroll>
        <Monogram size={48} />
      </RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <p className="font-display text-xl italic text-ink text-balance sm:text-2xl">
          {EVENT.closing}
        </p>
      </RevealOnScroll>
      <RevealOnScroll delay={0.2}>
        <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft">
          {COUPLE.monogram}
        </p>
      </RevealOnScroll>
    </section>
  );
}
