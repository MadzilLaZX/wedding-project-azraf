import { Monogram } from "./Monogram";

/**
 * Stand-in for real photography. Deliberately abstract (soft gradient wash, not
 * a fake stock photo) so it reads as intentional placeholder rather than a
 * broken image — swap for real photos via the `src` prop once available.
 */
export function PlaceholderPanel({
  src,
  alt,
  className,
  tone = "blue",
}: {
  src?: string;
  alt?: string;
  className?: string;
  tone?: "blue" | "beige";
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt ?? ""} className={`h-full w-full object-cover ${className ?? ""}`} />;
  }

  const gradient =
    tone === "blue"
      ? "linear-gradient(145deg, #dce8f0 0%, #b9d3e4 45%, #eadfc9 100%)"
      : "linear-gradient(145deg, #f1e6d2 0%, #e4d6be 55%, #cfe0eb 100%)";

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className ?? ""}`}
      style={{ background: gradient }}
      role="img"
      aria-label={alt ?? "Photograph placeholder"}
    >
      <Monogram size={56} className="opacity-40" />
    </div>
  );
}
