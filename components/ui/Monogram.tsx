export function Monogram({ size = 72, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      role="img"
      aria-label="M & M monogram"
    >
      <circle
        cx="48"
        cy="48"
        r="44"
        stroke="var(--color-gold)"
        strokeWidth="1"
        opacity="0.55"
      />
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="var(--font-display)"
        fontStyle="italic"
        fontSize="30"
        fill="var(--color-ink)"
      >
        M
        <tspan dx="2" fontSize="21" fill="var(--color-gold)">
          &amp;
        </tspan>
        <tspan dx="2">M</tspan>
      </text>
    </svg>
  );
}
