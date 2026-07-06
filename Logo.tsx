import { Link } from "@tanstack/react-router";
import { brand } from "@/lib/site-data";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3 group" aria-label={brand.name}>
      <span
        aria-hidden
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/60 bg-gradient-to-br from-cream to-secondary text-cocoa shadow-[inset_0_0_0_1px_rgba(255,255,255,.6)] transition-transform group-hover:rotate-6"
      >
        <span className="font-display text-xl italic leading-none">S</span>
      </span>
      {!compact && (
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="font-display text-xl tracking-tight text-foreground">{brand.name}</span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            {brand.tagline}
          </span>
        </span>
      )}
    </Link>
  );
}
