import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { StaggerText } from "@/components/motion/StaggerText";
import { Divider } from "@/components/ui/Divider";
import { INVITATION } from "@/lib/constants";

export function Intro() {
  return (
    <section className="mx-auto flex max-w-md flex-col items-center gap-6 px-6 py-24 text-center sm:py-32">
      <RevealOnScroll className="flex flex-col items-center gap-3">
        <p lang="ar" dir="rtl" className="font-arabic text-3xl leading-relaxed text-gold sm:text-4xl">
          {INVITATION.bismillah}
        </p>
        <p className="max-w-xs font-display text-sm italic text-ink-soft">
          &ldquo;{INVITATION.bismillahTranslation}&rdquo;
        </p>
      </RevealOnScroll>
      <Divider />
      <StaggerText
        as="p"
        text={INVITATION.request}
        className="font-display text-2xl italic leading-snug text-ink text-balance sm:text-3xl"
      />
    </section>
  );
}
