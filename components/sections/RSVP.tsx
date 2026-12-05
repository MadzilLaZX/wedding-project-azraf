import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Divider } from "@/components/ui/Divider";
import { RSVPForm } from "@/components/rsvp/RSVPForm";
import { EVENT } from "@/lib/constants";

export function RSVP() {
  return (
    <section id="rsvp" className="bg-champagne px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-md">
        <RevealOnScroll className="mb-10 flex flex-col items-center gap-3 text-center">
          <p className="font-display text-2xl italic text-ink">Confirm Your Attendance</p>
          <Divider />
          <p className="max-w-xs font-body text-sm text-ink-soft">
            Kindly let us know whether you will be joining us for the reception.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <RSVPForm />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} className="mt-12 flex flex-col items-center gap-2 text-center">
          <p className="font-body text-xs uppercase tracking-[0.15em] text-ink-soft">
            Or RSVP by phone
          </p>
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
