import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Divider } from "@/components/ui/Divider";
import { EVENT } from "@/lib/constants";

export function DressCode() {
  return (
    <section className="bg-beige/40 px-6 py-24 sm:py-32">
      <div className="mx-auto flex max-w-md flex-col items-center gap-10 text-center">
        <RevealOnScroll className="flex flex-col items-center gap-3">
          <p className="font-display text-2xl italic text-ink">Dress Code</p>
          <Divider />
        </RevealOnScroll>

        <div className="grid grid-cols-2 gap-10">
          <RevealOnScroll delay={0.1} className="flex flex-col items-center gap-1">
            <p className="font-body text-xs uppercase tracking-[0.15em] text-ink-soft">
              Gentlemen
            </p>
            <p className="font-display text-lg text-ink">{EVENT.dressCode.gentlemen}</p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2} className="flex flex-col items-center gap-1">
            <p className="font-body text-xs uppercase tracking-[0.15em] text-ink-soft">Ladies</p>
            <p className="font-display text-lg text-ink">{EVENT.dressCode.ladies}</p>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={0.3} className="flex flex-col items-center gap-3">
          <p className="font-body text-xs uppercase tracking-[0.15em] text-ink-soft">
            Theme Colours
          </p>
          <div className="flex gap-3" aria-hidden>
            <span className="h-8 w-8 rounded-full border border-ink/10 bg-baby-blue" />
            <span className="h-8 w-8 rounded-full border border-ink/10 bg-beige" />
          </div>
          <p className="font-body text-xs text-ink-soft">
            {EVENT.dressCode.theme.join(" · ")}
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
