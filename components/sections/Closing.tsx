import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Botanical } from "@/components/ui/Botanical";
import { Monogram } from "@/components/ui/Monogram";
import { COUPLE, EVENT } from "@/lib/constants";

export function Closing() {
  return (
    <section className="relative flex flex-col items-center gap-6 overflow-hidden px-6 pb-40 pt-28 text-center sm:pb-56 sm:pt-36 lg:pb-72">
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
      <Botanical
        name="garland-bottom"
        className="absolute bottom-0 left-1/2 h-auto w-[max(100%,560px)] max-w-[1000px] -translate-x-1/2 opacity-80"
      />
    </section>
  );
}
