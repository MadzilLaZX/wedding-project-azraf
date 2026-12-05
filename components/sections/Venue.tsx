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

        {/* RSVP numbers, placed after the venue as on the printed card */}
        <RevealOnScroll delay={0.1} className="mt-10 flex flex-col items-center gap-2">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft">RSVP</p>
          <ul className="flex flex-col items-center gap-1 font-display text-lg text-ink">
            {EVENT.rsvpContacts.map((c) =>
              c.verified ? (
                <li key={c.display}>
                  <a
                    href={`tel:+${c.international}`}
                    className="underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
                  >
                    {c.display}
                  </a>
                </li>
              ) : (
                // Shown exactly as printed; not linked until the number is confirmed.
                <li key={c.display}>{c.display}</li>
              )
            )}
          </ul>
        </RevealOnScroll>
      </div>
    </section>
  );
}
