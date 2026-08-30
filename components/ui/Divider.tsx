export function Divider({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className ?? ""}`} aria-hidden>
      <span className="h-px w-10 bg-gold/50" />
      <span className="h-1 w-1 rotate-45 bg-gold" />
      <span className="h-px w-10 bg-gold/50" />
    </div>
  );
}
