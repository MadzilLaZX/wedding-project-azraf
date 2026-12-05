import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Botanical } from "@/components/ui/Botanical";
import { Monogram } from "@/components/ui/Monogram";
import { COUPLE, EVENT } from "@/lib/constants";

function Person({ name, lineage }: { name: string; lineage: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="font-display text-3xl italic text-ink sm:text-4xl">{name}</p>
      <p className="max-w-xs font-body text-sm text-ink-soft text-balance">{lineage}</p>
    </div>
  );
}

export function Couple() {
  return (
    <section className="bg-champagne px-6 py-24 sm:py-32">
      <div className="mx-auto flex max-w-md flex-col items-center gap-10 text-center">
        {/* Botanical arch in place of a portrait: the client asked for no couple photograph. */}
        <RevealOnScroll className="w-full max-w-[280px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full border border-gold/30 bg-gradient-to-b from-ivory to-beige">
            <Botanical name="bouquet" className="absolute inset-x-0 bottom-0 h-auto w-full" />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} className="flex flex-col items-center gap-2">
          <Monogram size={48} className="mx-auto" />
          <p className="mt-2 font-body text-xs uppercase tracking-[0.25em] text-sage-deep">
            {EVENT.occasion}
          </p>
          <p className="font-display text-base italic text-ink-soft">of</p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.2} className="flex flex-col items-center gap-5">
          <Person name={COUPLE.groom.full} lineage={COUPLE.groom.lineage} />
          <p className="font-display text-2xl text-gold">&amp;</p>
          <Person name={COUPLE.bride.full} lineage={COUPLE.bride.lineage} />
        </RevealOnScroll>
      </div>
    </section>
  );
}
