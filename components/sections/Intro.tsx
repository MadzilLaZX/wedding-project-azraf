import { StaggerText } from "@/components/motion/StaggerText";
import { Divider } from "@/components/ui/Divider";

export function Intro() {
  return (
    <section className="mx-auto flex max-w-md flex-col items-center gap-6 px-6 py-24 text-center sm:py-32">
      <Divider />
      <StaggerText
        as="p"
        text="Two families, joined by a promise made quietly and kept forever — we invite you to witness the beginning."
        className="font-display text-2xl italic leading-snug text-ink text-balance sm:text-3xl"
      />
    </section>
  );
}
