import { MaskReveal } from "@/components/motion/MaskReveal";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { LinkButton } from "@/components/ui/Button";
import { googleCalendarUrl } from "@/lib/calendar";
import { EVENT } from "@/lib/constants";

export function EventDetails() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto flex max-w-md flex-col items-center gap-8">
        <MaskReveal className="w-full">
          <div className="flex flex-col items-center gap-4 border border-gold/40 px-8 py-12 text-center">
            <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft">
              {EVENT.occasion}
            </p>
            <p className="font-display text-3xl text-ink sm:text-4xl">{EVENT.day}</p>
            <p className="font-display text-xl italic text-ink">{EVENT.date}</p>
            <span className="h-px w-10 bg-gold/50" aria-hidden />
            <p className="font-body text-sm uppercase tracking-[0.2em] text-ink">{EVENT.time}</p>
          </div>
        </MaskReveal>

        <RevealOnScroll delay={0.1} className="flex w-full flex-col items-center gap-3">
          <p className="font-body text-xs uppercase tracking-[0.15em] text-ink-soft">
            Save the date
          </p>
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            <LinkButton
              variant="secondary"
              href={googleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Calendar
            </LinkButton>
            <LinkButton variant="secondary" href="/reception.ics" download>
              Apple / Outlook
            </LinkButton>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
