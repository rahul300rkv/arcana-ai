import { Link } from "@/components/LocalizedLink";
import { cn } from "@/lib/utils";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { getBcp47 } from "@/lib/language";
import { localizePath } from "@/locales";
import { getSourcesForDomain, getSourcesUi } from "@/data/sources";

interface AuthorCardProps {
  published?: string;
  lastUpdated: string;
  category: string;
  readingTime: string;
  sourceDomain?: "tarot" | "numerology" | "all";
  className?: string;
}

const formatDate = (value: string, locale: string) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/** Compact editorial colophon bar preserving full E-E-A-T dates, category, and citations. */
export function AuthorCard({
  published,
  lastUpdated,
  category,
  readingTime,
  sourceDomain,
  className,
}: AuthorCardProps) {
  const t = useTranslate();
  const [language] = useLanguage();
  const locale = getBcp47(language);
  const sources = getSourcesForDomain(sourceDomain ?? "all").slice(0, sourceDomain ? 3 : 4);

  return (
    <footer
      className={cn(
        "rounded-2xl liquid-chrome-card overflow-hidden",
        className,
      )}
    >
      <div className="px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-sm font-semibold text-[#faf2e4] leading-snug break-words">
            {t("author.team")} · {category}
          </span>
          <span className="text-xs text-[#d6bfa3] tabular-nums">
            {published && published !== lastUpdated && (
              <>
                {t("common.published")}{" "}
                <time dateTime={published}>{formatDate(published, locale)}</time>
                {" · "}
              </>
            )}
            {t("common.lastUpdated")}{" "}
            <time dateTime={lastUpdated}>{formatDate(lastUpdated, locale)}</time>
            {" · "}
            {readingTime}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold shrink-0">
          <Link
            to={localizePath("/editorial-policy", language) as any}
            className="text-[#faf2e4] hover:underline underline-offset-4 whitespace-nowrap"
          >
            {t("author.editorialPolicy")}
          </Link>
          <Link
            to={localizePath("/about", language) as any}
            className="text-[#ead9c3] hover:text-[#faf2e4] hover:underline underline-offset-4 whitespace-nowrap"
          >
            {t("author.methodology")}
          </Link>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-[#f5e7d0]/15 bg-[#120307]/55 flex flex-col gap-1.5 text-xs text-[#d6bfa3]/90">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#ead9c3]">
            {getSourcesUi(language).compactLabel}
          </span>
          {sources.map((src) => (
            <a
              key={src.id}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#faf2e4] transition-colors"
            >
              {src.citation}
            </a>
          ))}
        </div>
        <p className="text-[11px] leading-relaxed text-[#d6bfa3]/80">
          {getSourcesUi(language).epistemicNote}
        </p>
      </div>
    </footer>
  );
}
