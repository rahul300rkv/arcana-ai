import { CalendarClock, Sparkles, UserRound } from "@/components/icons";
import { Link } from "@/components/LocalizedLink";
import { cn } from "@/lib/utils";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { getBcp47 } from "@/lib/language";
import { localizePath } from "@/locales";
import { HISTORICAL_SOURCES, getSourcesUi } from "@/data/sources";

interface AuthorCardProps {
  published?: string;
  lastUpdated: string;
  category: string;
  readingTime: string;
  className?: string;
}

const formatDate = (value: string, locale: string) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export function AuthorCard({
  published,
  lastUpdated,
  category,
  readingTime,
  className,
}: AuthorCardProps) {
  const t = useTranslate();
  const [language] = useLanguage();
  const locale = getBcp47(language);

  return (
    <div
      className={cn(
        "rounded-2xl liquid-chrome-card p-6 shadow-2xl",
        className,
      )}
    >
      <div className="flex items-center gap-3.5">
        <div className="keep-dark grid h-12 w-12 place-items-center rounded-full border border-[#f5e7d0]/30 bg-gradient-to-br from-[#f5e7d0]/20 via-[#5a1224]/65 to-[#1c050b]/90 shadow-[inset_0_1px_1px_rgba(255,248,235,0.45)]">
          <UserRound className="h-5 w-5 text-[#faf2e4]" aria-hidden="true" />
        </div>

        <div>
          <p className="font-display text-xl font-bold text-[#faf2e4]">{t("author.team")}</p>
          <p className="text-xs uppercase tracking-[0.2em] text-[#d6bfa3] font-medium">
            {t("author.role")}
          </p>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#e3cfb6]/90">
        {t("author.shortBio")}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs uppercase tracking-[0.16em] text-[#d6bfa3] font-medium">
        {published && published !== lastUpdated && (
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-[#faf2e4]" aria-hidden="true" />
            {t("common.published")} <time dateTime={published}>{formatDate(published, locale)}</time>
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <CalendarClock className="h-3.5 w-3.5 text-[#faf2e4]" aria-hidden="true" />
          {t("common.lastUpdated")} <time dateTime={lastUpdated}>{formatDate(lastUpdated, locale)}</time>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#faf2e4]" aria-hidden="true" />
          {category}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#faf2e4] shadow-[0_0_6px_rgba(250,240,224,0.8)]" aria-hidden="true" />
          {readingTime}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-sm sm:text-xs text-[#ead9c3]">
        <Link
          to={localizePath("/editorial-policy", language) as any}
          className="inline-flex min-h-12 sm:min-h-0 items-center underline underline-offset-4 hover:text-[#fffaf0] transition-colors"
        >
          {t("author.editorialPolicy")}
        </Link>
        <Link
          to={localizePath("/about", language) as any}
          className="inline-flex min-h-12 sm:min-h-0 items-center underline underline-offset-4 hover:text-[#fffaf0] transition-colors"
        >
          {t("author.methodology")}
        </Link>
      </div>

      <div className="mt-4 border-t border-[#f5e7d0]/15 pt-3 text-xs text-[#d6bfa3]/90">
        <p className="font-semibold text-[#faf2e4]">{getSourcesUi(language).compactLabel}</p>
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5">
          {HISTORICAL_SOURCES.slice(0, 4).map((src) => (
            <a
              key={src.id}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#fffaf0] transition-colors"
            >
              {src.citation}
            </a>
          ))}
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-[#d6bfa3]/80">
          {getSourcesUi(language).epistemicNote}
        </p>
      </div>
    </div>
  );
}
