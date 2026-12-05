import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { LinkButton } from "@/components/ui/Button";
import { EVENT } from "@/lib/constants";

export function Venue() {
  return (
    <section className="bg-champagne">
      <ParallaxImage src="/art/garden-arches.svg" alt="" className="h-64 w-full sm:h-80" />
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-16 text-center sm:py-20">
        <RevealOnScroll className="flex flex-col items-center gap-2">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft">Venue</p>
          <p className="font-display text-2xl text-ink sm:text-3xl">{EVENT.venue.name}</p>
          <address className="font-body text-sm not-italic text-ink-soft">
            {EVENT.venue.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </RevealOnScroll>
        <RevealOnScroll delay={0.15} className="mt-4">
          <LinkButton
            variant="secondary"
            href={EVENT.venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions
          </LinkButton>
        </RevealOnScroll>
      </div>
    </section>
  );
}
