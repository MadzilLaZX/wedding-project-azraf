import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Divider } from "@/components/ui/Divider";
import { RSVPForm } from "@/components/rsvp/RSVPForm";

export function RSVP() {
  return (
    <section id="rsvp" className="bg-champagne px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-md">
        <RevealOnScroll className="mb-10 flex flex-col items-center gap-3 text-center">
          <p className="font-display text-2xl italic text-ink">Confirm Your Attendance</p>
          <Divider />
          <p className="max-w-xs font-body text-sm text-ink-soft">
            To help us prepare for a joyful celebration, kindly confirm your attendance.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <RSVPForm />
        </RevealOnScroll>
      </div>
    </section>
  );
}
