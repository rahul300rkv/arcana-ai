import { useState, type ReactNode } from "react";
import { Link } from "@/components/LocalizedLink";
import { CalendarClock, Clock, Layers, Sparkles } from "@/components/icons";
import { FleuronKicker, FolioPlateHeader, FolioShell } from "@/components/almanac/FolioShell";
import { Breadcrumb } from "@/components/content/Breadcrumb";
import { ContentSection } from "@/components/content/ContentSection";
import { FAQAccordion, type FaqItem } from "@/components/content/FAQAccordion";
import { RelatedCards, type RelatedItem } from "@/components/content/RelatedCards";
import { KeepExploring, type HubLink } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { AuthorCard } from "@/components/AuthorCard";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { DisplayAd } from "@/components/ads/DisplayAd";
import type { TarotLandingKey } from "@/data/tarot-landings";
import type { SpreadId } from "@/lib/tarot/types";
import { getLocalizedSpread, getSpread } from "@/lib/tarot/spreads";
import { getBcp47, useLanguage, useTranslate } from "@/lib/i18n";
import { getLocalizedReadingLanding } from "@/locales/spreads-i18n";

export interface ReadingSamplePosition {
  position: string;
  card: string;
  reading: string;
}

export interface ReadingSamplePull {
  question: string;
  positions: ReadingSamplePosition[];
  synthesis: string;
}

export type ReadingLandingFaq = FaqItem;
export type SamplePullExample = ReadingSamplePull;

export interface SpreadPositionBreakdownItem {
  number: number;
  label: string;
  focus: string;
  description: string;
}

export interface ReadingLandingEnhancedLayout {
  jumpItems?: { href: string; label: string }[];
  collapsiblePositions?: boolean;
  readMoreLabel?: string;
  positionsNote?: string;
  samplePullFirst?: boolean;
  bottomCtaBody?: string;
  stickyMobileCtaLabel?: string;
  stickyMobileCtaHref?: string;
}

export interface ReadingLandingConfig {
  /** URL path, e.g. "/tarot/one-card". */
  path: string;
  /** The engine spread this page starts a reading with. */
  spreadId: SpreadId;
  eyebrow: string;
  h1: string;
  intro: string;
  published?: string;
  updated: string;
  readingTime?: string;
  /** Optional clean position-by-position breakdown displayed directly below the spread area. */
  positionsBreakdownEyebrow?: string;
  positionsBreakdownHeading?: string;
  positionsBreakdown?: SpreadPositionBreakdownItem[];
  /** Rich sections explaining mechanics, nuances, and practical framing. */
  sections: { id: string; title: string; paragraphs: string[] }[];
  /** Worked example walkthrough tailored specifically to this spread. */
  samplePull?: ReadingSamplePull;
  faqs: FaqItem[];
  relatedCards: RelatedItem[];
  relatedLinks: HubLink[];
  ctaLabel: string;
}

function formatDate(iso: string, locale: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function pathToLandingKey(path: string): TarotLandingKey {
  if (path === "/tarot/one-card") return "one-card";
  if (path === "/tarot/three-card") return "three-card";
  if (path === "/tarot/love") return "love";
  if (path === "/yes-no-tarot") return "yes-no";
  if (path === "/career-tarot-reading") return "career";
  return "celtic-cross";
}

/**
 * Shared folio shell for crawlable tarot reading landing pages across all locales.
 */
export function ReadingLanding({
  config,
  interactiveSlot,
  afterInteractiveSlot,
  enhancedLayout,
}: {
  config: ReadingLandingConfig;
  interactiveSlot?: ReactNode;
  afterInteractiveSlot?: ReactNode;
  enhancedLayout?: ReadingLandingEnhancedLayout;
}) {
  const [language] = useLanguage();
  const t = useTranslate();
  const bcp47 = getBcp47(language);
  const localized = getLocalizedReadingLanding(pathToLandingKey(config.path), config, language, t);
  const spread = getLocalizedSpread(getSpread(localized.spreadId), t);
  const [positionsExpanded, setPositionsExpanded] = useState(
    !enhancedLayout?.collapsiblePositions,
  );

  const breakdownTotal = localized.positionsBreakdown?.length ?? 0;
  const breakdownLastRowStart = breakdownTotal - ((breakdownTotal % 2) || 2);

  const workedExampleNode = localized.samplePull ? (
    <ContentSection id="worked-example" title={t("tarotUi.workedExample")}>
      <div className="rounded-3xl liquid-chrome-card overflow-hidden">
        <FolioPlateHeader
          left={t("tarotUi.sampleQuestion")}
          right={`${localized.samplePull.positions.length} Positions`}
        />
        <div className="p-6 border-b border-[#f5e7d0]/15">
          <p className="font-display text-lg sm:text-xl text-[#faf2e4]">
            “{localized.samplePull.question}”
          </p>
        </div>
        <div className="divide-y divide-white/10">
          {localized.samplePull.positions.map((pos) => (
            <div key={pos.position} className="p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ead9c3]">
                  {pos.position}
                </span>
                <span className="font-display text-sm font-bold text-[#faf2e4]">
                  {pos.card}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-[#e3cfb6]/90">
                {pos.reading}
              </p>
            </div>
          ))}
        </div>
        <div className="p-6 border-t border-[#f5e7d0]/15 bg-[#120307]/55">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ead9c3]">
            {t("tarotUi.synthesisTakeaway")}
          </p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#faf2e4]/95">
            {localized.samplePull.synthesis}
          </p>
        </div>
      </div>
    </ContentSection>
  ) : null;

  return (
    <FolioShell
      folioLabel={localized.eyebrow}
      rightTag={`${spread.count} ${spread.count === 1 ? "Card" : "Cards"} · ~${spread.minutes}m`}
      mainClassName="max-w-4xl"
      afterMain={<DisplayAd />}
    >
      <Breadcrumb items={[{ label: t("nav.tarot"), to: "/tarot" }, { label: localized.eyebrow }]} />

      <header className="border-b border-[#f5e7d0]/15 pb-8 min-w-0">
        <div className="mb-5">
          <FleuronKicker label={t("tarotUi.freeAiReading")} align="left" />
        </div>
        <h1 className="font-display text-2xl sm:text-5xl font-extrabold leading-[1.15] pb-0.5 chrome-text [text-wrap:balance] break-words">
          {localized.h1}
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-[17px] leading-relaxed text-[#e3cfb6]/90 break-words">
          {localized.intro}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#d6bfa3]">
          {localized.published && localized.published !== localized.updated && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="h-3.5 w-3.5 text-[#ead9c3]" aria-hidden />
              {t("common.published")}{" "}
              <time dateTime={localized.published}>{formatDate(localized.published, bcp47)}</time>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-[#ead9c3]" aria-hidden />
            {t("common.lastUpdated")}{" "}
            <time dateTime={localized.updated}>{formatDate(localized.updated, bcp47)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
            <Layers className="h-3.5 w-3.5 text-[#ead9c3]" aria-hidden />
            {spread.count}{" "}
            {spread.count === 1 ? t("tarotUi.cardUnit") : t("tarotUi.cardsUnit")} · ~{spread.minutes}{" "}
            {t("reading.minUnit")}
          </span>
        </div>
      </header>

      {enhancedLayout?.jumpItems && enhancedLayout.jumpItems.length > 0 && (
        <nav
          aria-label="Jump to section"
          className="mt-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {enhancedLayout.jumpItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap rounded-full border border-[#f5e7d0]/20 bg-[#260711]/55 px-3.5 py-1.5 text-xs font-medium text-[#ead9c3] transition hover:border-[#e6c38d]/50 hover:text-[#faf2e4] [.light_&]:border-[#4a1220]/20 [.light_&]:bg-[#4a1220]/[0.05] [.light_&]:text-[#4a1220]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {interactiveSlot ? (
        <div className="mt-8">{interactiveSlot}</div>
      ) : (
        <div className="mt-8 rounded-3xl liquid-chrome-card overflow-hidden">
          <FolioPlateHeader left={localized.eyebrow} right={`${spread.count} Cards`} />
          <div className="flex flex-wrap items-center justify-between gap-4 p-6">
            <div className="flex items-center gap-6 text-xs text-[#d6bfa3] font-mono tabular-nums">
              <span className="flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[#ead9c3]" /> {spread.count}{" "}
                {spread.count === 1 ? t("tarotUi.cardUnit") : t("tarotUi.cardsUnit")}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#ead9c3]" /> ~{spread.minutes}{" "}
                {t("reading.minUnit")}
              </span>
            </div>
            <Link
              to="/reading/question"
              search={{ spread: localized.spreadId }}
              className="liquid-chrome-btn inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
            >
              <Sparkles className="h-4 w-4" />
              <span>{localized.ctaLabel}</span>
            </Link>
          </div>
        </div>
      )}

      {localized.positionsBreakdown && localized.positionsBreakdown.length > 0 && (
        <section
          id="positions"
          aria-labelledby="positions-breakdown-heading"
          className="mt-10 rounded-3xl liquid-chrome-card overflow-hidden scroll-mt-28"
        >
          <span id="positions-breakdown" className="sr-only" aria-hidden />
          <FolioPlateHeader
            left={localized.positionsBreakdownEyebrow ?? t("tarotUi.spreadLayoutRef")}
            right={`${breakdownTotal} Positions`}
          />
          <div className="px-6 pt-6 pb-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2
                id="positions-breakdown-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#faf2e4]"
              >
                {localized.positionsBreakdownHeading ?? spread.name}
              </h2>
              {enhancedLayout?.collapsiblePositions && (
                <button
                  type="button"
                  aria-expanded={positionsExpanded}
                  onClick={() => setPositionsExpanded((v) => !v)}
                  className="text-xs font-semibold text-[#ead9c3] underline underline-offset-4 transition hover:text-[#faf2e4]"
                >
                  {positionsExpanded
                    ? "Show compact"
                    : (enhancedLayout.readMoreLabel ?? "Read more")}
                </button>
              )}
            </div>
            {enhancedLayout?.positionsNote && (
              <p className="mt-2 text-xs leading-relaxed text-[#d6bfa3]/90">
                {enhancedLayout.positionsNote}
              </p>
            )}
          </div>
          <ol className="border-t border-[#f5e7d0]/15 grid sm:grid-cols-2">
            {localized.positionsBreakdown.map((pos, idx) => (
              <li
                key={pos.number}
                className={`p-5 border-[#f5e7d0]/15 ${
                  idx < breakdownTotal - 1 ? "border-b" : ""
                } ${idx < breakdownLastRowStart ? "sm:border-b" : "sm:border-b-0"} ${
                  idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-base font-bold text-[#faf2e4] min-w-0 break-words">
                    {String(pos.number).padStart(2, "0")}. {pos.label}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ead9c3] shrink-0">
                    {pos.focus}
                  </span>
                </div>
                <p
                  className={`mt-2 text-sm leading-relaxed text-[#e3cfb6]/90 ${
                    !positionsExpanded ? "line-clamp-2 sm:line-clamp-none" : ""
                  }`}
                >
                  {pos.description}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {afterInteractiveSlot && <div className="mt-12">{afterInteractiveSlot}</div>}

      <article className={`mt-14 space-y-12 ${enhancedLayout?.stickyMobileCtaLabel ? "pb-16 lg:pb-0" : ""}`}>
        {enhancedLayout?.samplePullFirst && workedExampleNode}

        {localized.sections.map((s) => (
          <ContentSection key={s.id} id={s.id} title={s.title} paragraphs={s.paragraphs} />
        ))}

        <InArticleAd />

        {!enhancedLayout?.samplePullFirst && workedExampleNode}

        <ContentSection id="disclaimer" title={t("tarotUi.responsibleTitle")} as="h3">
          <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
            {t("tarotUi.responsibleBody")}
          </p>
        </ContentSection>

        {localized.faqs.length > 0 && (
          <ContentSection id="faq" title={t("common.faqHeading")}>
            <FAQAccordion items={localized.faqs} />
          </ContentSection>
        )}

        <AuthorCard
          published={localized.published}
          lastUpdated={localized.updated}
          category={`${t("nav.tarot")} · ${localized.eyebrow}`}
          readingTime={localized.readingTime ?? `6 ${t("common.minRead")}`}
        />

        <RelatedCards title={t("tarotUi.relatedTarotCards")} items={localized.relatedCards} />
        <CTASection
          title={localized.h1}
          body={enhancedLayout?.bottomCtaBody ?? localized.intro}
          ctaLabel={localized.ctaLabel}
          to="/reading/question"
          search={{ spread: localized.spreadId }}
        />
        <KeepExploring links={localized.relatedLinks} />
      </article>

      {enhancedLayout?.stickyMobileCtaLabel && enhancedLayout?.stickyMobileCtaHref && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#f5e7d0]/15 bg-[#1b050b]/92 px-4 py-3 backdrop-blur-md lg:hidden [.light_&]:border-[#4a1220]/15 [.light_&]:bg-[#faf3e6]/95">
          <a
            href={enhancedLayout.stickyMobileCtaHref}
            className="liquid-chrome-btn flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-bold"
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            <span>{enhancedLayout.stickyMobileCtaLabel}</span>
          </a>
        </div>
      )}
    </FolioShell>
  );
}
