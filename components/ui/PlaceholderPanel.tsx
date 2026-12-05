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
  tone = "sage",
}: {
  src?: string;
  alt?: string;
  className?: string;
  tone?: "sage" | "beige";
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt ?? ""} className={`h-full w-full object-cover ${className ?? ""}`} />;
  }

  const gradient =
    tone === "sage"
      ? "linear-gradient(145deg, #e4e9da 0%, #c3cdb2 45%, #ece1cc 100%)"
      : "linear-gradient(145deg, #f3eadb 0%, #e8dcc6 55%, #d7dfca 100%)";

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
