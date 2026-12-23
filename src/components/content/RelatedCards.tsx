import { Link } from "@/components/LocalizedLink";
import { ArrowRight } from "@/components/icons";
import { FleuronKicker } from "@/components/almanac/FolioShell";

export interface RelatedItem {
  slug: string;
  name: string;
  subtitle: string;
  image?: string;
  /** Route pattern this item belongs to. */
  base: "/tarot/$slug" | "/numerology/$slug";
}

export function RelatedCards({ title, items }: { title: string; items: RelatedItem[] }) {
  if (items.length === 0) return null;
  const total = items.length;
  const smLastRowStart = total - ((total % 2) || 2);

  return (
    <section
      aria-labelledby="related-heading"
      className="scroll-mt-24 border-t border-[#f5e7d0]/15 pt-10"
    >
      <FleuronKicker label="Related Reference" align="left" />
      <h2
        id="related-heading"
        className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#faf2e4]"
      >
        {title}
      </h2>
      <ul className="mt-5 rounded-3xl liquid-chrome-card overflow-hidden grid sm:grid-cols-2">
        {items.map((item, idx) => (
          <li
            key={item.slug}
            className={`border-[#f5e7d0]/15 ${
              idx < total - 1 ? "border-b" : ""
            } ${idx < smLastRowStart ? "sm:border-b" : "sm:border-b-0"} ${
              idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0"
            }`}
          >
            <Link
              to={item.base}
              params={{ slug: item.slug }}
              className="flex h-full min-h-14 items-center gap-4 p-4 sm:p-5 hover:bg-white/[0.04] transition-colors"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.subtitle ? `${item.name} — ${item.subtitle}` : item.name}
                  loading="lazy"
                  decoding="async"
                  width={64}
                  height={96}
                  className="h-20 w-14 shrink-0 rounded-lg border border-[#f5e7d0]/15 object-cover"
                />
              )}
              <span className="min-w-0 flex-1">
                <span className="block font-display text-base font-bold text-[#faf2e4] leading-snug break-words">
                  {item.name}
                </span>
                <span className="mt-1 block text-xs leading-snug text-[#d6bfa3] line-clamp-2 break-words">
                  {item.subtitle}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#ead9c3]" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
