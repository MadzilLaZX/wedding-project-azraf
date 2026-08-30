import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Divider } from "@/components/ui/Divider";
import { COUPLE, EVENT } from "@/lib/constants";

function ParentBlock({ title, father, mother }: { title: string; father: string; mother: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="font-body text-xs uppercase tracking-[0.15em] text-ink-soft">{title}</p>
      <p className="font-display text-lg text-ink">{father}</p>
      <p className="font-display text-lg text-ink">{mother}</p>
    </div>
  );
}

export function Family() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto flex max-w-md flex-col items-center gap-12 text-center">
        <RevealOnScroll className="flex flex-col items-center gap-3">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft">
            {EVENT.hostedBy}
          </p>
          <Divider />
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-16">
          <RevealOnScroll delay={0.1}>
            <ParentBlock
              title="Parents of the Groom"
              father={COUPLE.groom.parents.father}
              mother={COUPLE.groom.parents.mother}
            />
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <ParentBlock
              title="Parents of the Bride"
              father={COUPLE.bride.parents.father}
              mother={COUPLE.bride.parents.mother}
            />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
