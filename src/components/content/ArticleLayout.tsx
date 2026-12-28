import type { ReactNode } from "react";
import { CalendarClock, Clock, UserRound } from "@/components/icons";
import { FolioPlateHeader, FolioShell, FleuronKicker } from "@/components/almanac/FolioShell";
import { AuthorCard } from "@/components/AuthorCard";
import { Breadcrumb, type Crumb } from "./Breadcrumb";
import { ShareButtons } from "./ShareButtons";
import { DisplayAd } from "@/components/ads/DisplayAd";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { getBcp47 } from "@/lib/language";
import { localizePath, stripLocalePrefix } from "@/locales";

interface Props {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro: string;
  url: string;
  published?: string;
  updated: string;
  readingMinutes: number;
  wordCount: number;
  /** Optional visual shown beside the title (card art, sigil, etc.). */
  aside?: ReactNode;
  /** Optional high-contrast reference block placed directly below the H1 and aside image. */
  afterHeader?: ReactNode;
  /** Optional reference domain to filter colophon citations. */
  sourceDomain?: "tarot" | "numerology" | "all";
  children: ReactNode;
}

const AUTHOR = {
  name: "The AstroFree Editorial Desk",
  bio: "Written and reviewed by the AstroFree editorial team, practising tarot readers and numerologists who maintain our 78-card and core-number reference library. Our interpretations follow the Rider-Waite-Smith tradition alongside Indian Navagraha and classical Pythagorean numerology conventions. Readings are for reflection and education, and are not a substitute for medical, legal, or financial advice.",
};

function formatDate(iso: string, locale: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Shared folio shell for every tarot, combination, and numerology content page. */
export function ArticleLayout({
  crumbs,
  eyebrow,
  title,
  intro,
  url,
  published,
  updated,
  readingMinutes,
  wordCount,
  aside,
  afterHeader,
  sourceDomain,
  children,
}: Props) {
  const t = useTranslate();
  const [language] = useLanguage();
  const locale = getBcp47(language);
  let localizedShareUrl = url;
  try {
    const parsed = new URL(url);
    const localizedPathname = localizePath(stripLocalePrefix(parsed.pathname), language);
    localizedShareUrl = `${parsed.origin}${localizedPathname === "/" ? "" : localizedPathname}`;
  } catch {
    localizedShareUrl = url;
  }

  return (
    <FolioShell
      folioLabel={eyebrow}
      rightTag={`${readingMinutes}m · ${wordCount.toLocaleString(locale)}w`}
      mainClassName="max-w-4xl"
      afterMain={<DisplayAd />}
    >
      <Breadcrumb items={crumbs} />

      <header className="border-b border-[#f5e7d0]/15 pb-8 sm:pb-10 min-w-0">
        <div className="mb-5">
          <FleuronKicker label={eyebrow} align="left" />
        </div>
        <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-5xl font-extrabold leading-[1.15] pb-0.5 chrome-text [text-wrap:balance] break-words">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#e3cfb6]/90 max-w-prose break-words">
              {intro}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#d6bfa3]">
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="h-3.5 w-3.5 text-[#ead9c3]" aria-hidden />
                {t("author.desk")}
              </span>
              {published && published !== updated && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarClock className="h-3.5 w-3.5 text-[#ead9c3]" aria-hidden />
                  {t("common.published")}{" "}
                  <time dateTime={published}>{formatDate(published, locale)}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="h-3.5 w-3.5 text-[#ead9c3]" aria-hidden />
                {t("common.updated")}{" "}
                <time dateTime={updated}>{formatDate(updated, locale)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[#ead9c3]" aria-hidden />
                {readingMinutes} {t("common.minRead")} · {wordCount.toLocaleString(locale)}{" "}
                {t("common.words")}
              </span>
            </div>
            <div className="mt-5">
              <ShareButtons title={title} url={localizedShareUrl} />
            </div>
          </div>

          {aside && (
            <div className="mx-auto w-full max-w-[232px] sm:mx-0 rounded-2xl liquid-chrome-card overflow-hidden">
              {language === "en" && (
                <FolioPlateHeader left="Plate" right="Reference" className="px-3.5 py-2" />
              )}
              <div className="p-3">{aside}</div>
            </div>
          )}
        </div>
      </header>

      {afterHeader && <div className="mt-8">{afterHeader}</div>}

      <article className="mt-12 space-y-12">{children}</article>

      <div className="mt-14">
        <AuthorCard
          published={published}
          lastUpdated={updated}
          category={eyebrow}
          readingTime={`${readingMinutes} ${t("common.minRead")}`}
          sourceDomain={sourceDomain}
        />
      </div>
    </FolioShell>
  );
}

export { AUTHOR };
