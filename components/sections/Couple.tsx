import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { PlaceholderPanel } from "@/components/ui/PlaceholderPanel";
import { Monogram } from "@/components/ui/Monogram";
import { COUPLE } from "@/lib/constants";

export function Couple() {
  return (
    <section className="bg-champagne px-6 py-24 sm:py-32">
      <div className="mx-auto flex max-w-md flex-col items-center gap-10 text-center">
        <RevealOnScroll className="aspect-[4/5] w-full max-w-[280px] overflow-hidden">
          <PlaceholderPanel tone="beige" alt="Meraj & Raisa" className="h-full w-full" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <Monogram size={48} className="mx-auto" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.2} className="flex flex-col gap-1">
          <p className="font-display text-2xl text-ink sm:text-3xl">{COUPLE.groom.full}</p>
          <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft">&amp;</p>
          <p className="font-display text-2xl text-ink sm:text-3xl">{COUPLE.bride.full}</p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
