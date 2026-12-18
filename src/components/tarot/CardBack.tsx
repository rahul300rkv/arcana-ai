import { cn } from "@/lib/utils";

export const CARD_BACK_SRC = "/cards/back.webp";

export function CardBack({
  className,
  alt = "",
}: {
  className?: string;
  /**
   * Defaults to "" (purely decorative, e.g. a generic face-down deck).
   * Pass real text when the card's identity is already known at render
   * time (e.g. a face-down card that's about to flip to reveal a specific
   * tarot card), so search engines and screen readers get meaningful
   * content instead of an empty alt on every occurrence.
   */
  alt?: string;
}) {
  return (
    <div
      className={cn(
        "keep-dark relative h-full w-full overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--gold)_35%,transparent)]",
        "bg-[linear-gradient(160deg,#3a0c18,#19050b)] shadow-glow-gold",
        className,
      )}
    >
      <img
        src={CARD_BACK_SRC}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        loading="lazy"
        decoding="async"
        width={360}
        height={540}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,color-mix(in_oklab,var(--gold)_12%,transparent),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-2 rounded-xl border border-[color-mix(in_oklab,var(--gold)_25%,transparent)]" />
    </div>
  );
}
