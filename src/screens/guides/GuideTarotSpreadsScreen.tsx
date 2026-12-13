import { useMemo } from "react";
import { Link } from "@/components/LocalizedLink";
import { CalendarClock, Clock, Layers } from "@/components/icons";
import { AuroraBackground } from "@/components/arcana/AuroraBackground";
import { LandingNav } from "@/components/arcana/LandingNav";
import { Footer } from "@/components/landing/Footer";
import { GlassCard } from "@/components/arcana/GlassCard";
import { SPREAD_LIST, getLocalizedSpread } from "@/lib/tarot/spreads";
import { Breadcrumb } from "@/components/content/Breadcrumb";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { AuthorCard } from "@/components/AuthorCard";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { DisplayAd } from "@/components/ads/DisplayAd";
import { getBcp47, useLanguage, useTranslate } from "@/lib/i18n";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import { GUIDE_COMMON, SPREADS_GUIDE_I18N } from "@/locales/guides-tarot-i18n";
import { getSpreadsProse } from "@/locales/guides-extra-tarot-i18n";

export function GuideTarotSpreadsScreen() {
  const [language] = useLanguage();
  const t = useTranslate();
  const ui = SPREADS_GUIDE_I18N[language];
  const prose = getSpreadsProse(language);
  const bcp47 = getBcp47(language);

  const formatUtcDate = (iso: string) =>
    new Intl.DateTimeFormat(bcp47, {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${iso}T00:00:00Z`));

  const localizedSpreads = useMemo(
    () => SPREAD_LIST.map((spread) => getLocalizedSpread(spread, t)),
    [t],
  );

  const faqs = useMemo(() => prose.faqs, [prose]);

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <AuroraBackground />
      <LandingNav />
      <main className="relative mx-auto max-w-4xl px-4 pb-24 pt-36">
        <Breadcrumb items={[{ label: BREADCRUMB_LABELS.guides[language], to: "/guide" }, { label: ui.crumb }]} />
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          {GUIDE_COMMON.freeGuide[language]}
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">
          {ui.titlePrefix} <span className="aurora-text">{ui.titleAccent}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          {ui.intro}{" "}
          <Link to="/reading" className="underline underline-offset-4 hover:text-foreground">
            {t("tarotUi.freeAiReading")} →
          </Link>
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5" aria-hidden />
            {t("common.published")} <time dateTime="2026-08-07">{formatUtcDate("2026-08-07")}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5" aria-hidden />
            {t("common.lastUpdated")} <time dateTime="2026-11-16">{formatUtcDate("2026-11-16")}</time>
          </span>
        </div>

        <div className="mt-12 space-y-8">
          {localizedSpreads.map((spread) => (
            <GlassCard key={spread.id} id={spread.id} className="scroll-mt-24">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl">{spread.name}</h2>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5" /> {spread.count} {ui.cardsUnit}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> ~{spread.minutes} {t("reading.minUnit")}
                  </span>
                </div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{spread.description}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="text-foreground/90">{ui.whenToUseLabel}</span>{" "}
                {ui.whenToUse[spread.id]}
              </p>

              {spread.count <= 10 ? (
                <ol className="mt-4 grid gap-2 sm:grid-cols-2">
                  {spread.positions.map((p) => (
                    <li key={p.index} className="rounded-lg border border-white/10 p-3 text-sm">
                      <span className="font-display text-foreground">
                        {p.index + 1}. {p.name}
                      </span>
                      <p className="mt-1 text-xs text-muted-foreground">{p.meaning}</p>
                    </li>
                  ))}
                </ol>
              ) : null}
              {spread.id === "celtic-cross" && (
                <p className="mt-4 text-sm text-muted-foreground">
                  <Link
                    to="/guide/celtic-cross-guide"
                    className="text-[var(--gold)] hover:underline"
                  >
                    {ui.celticGuideLink}
                  </Link>
                </p>
              )}
              {spread.count > 10 && (
                <p className="mt-4 text-sm text-muted-foreground">
                  {ui.yearAheadNote}
                </p>
              )}
            </GlassCard>
          ))}
        </div>

        <section className="mt-14 space-y-8">
          <GlassCard className="p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl">{ui.secContextTitle}</h2>
            {prose.contextParas.map((para) => (
              <p key={para} className="text-sm leading-relaxed text-muted-foreground">
                {para}
              </p>
            ))}
          </GlassCard>

          <GlassCard className="p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl">{ui.secSizeTitle}</h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground list-disc pl-5">
              <li>
                <strong className="text-foreground">
                  {t("spread.single.name")} (1 {t("tarotUi.cardUnit")}):
                </strong>{" "}
                {ui.whenToUse.single}
              </li>
              <li>
                <strong className="text-foreground">
                  {t("spread.three.name")} &amp; {t("spread.decision.name")} (3–5 {ui.cardsUnit}):
                </strong>{" "}
                {ui.whenToUse["three-card"]} {ui.whenToUse.decision}
              </li>
              <li>
                <strong className="text-foreground">
                  {t("spread.love.name")}, {t("spread.career.name")}, {t("spread.money.name")} (4{" "}
                  {ui.cardsUnit}):
                </strong>{" "}
                {ui.whenToUse.love} {ui.whenToUse.career}
              </li>
              <li>
                <strong className="text-foreground">
                  {t("spread.celtic.name")} &amp; {t("spread.year.name")} (10–12 {ui.cardsUnit}):
                </strong>{" "}
                {ui.whenToUse["celtic-cross"]}
              </li>
            </ul>
          </GlassCard>

          <GlassCard className="p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl">{ui.secExampleTitle}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {prose.exampleP1Pre1}
              <strong className="text-foreground">{prose.exampleCard1}</strong>
              {prose.exampleP1Mid1}
              <strong className="text-foreground">{prose.exampleCard2}</strong>
              {prose.exampleP1Mid2}
              <strong className="text-foreground">{prose.exampleCard3}</strong>
              {prose.exampleP1End}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">{prose.exampleP2}</p>
          </GlassCard>

          <InArticleAd />

          <GlassCard className="p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl">{ui.secSynthTitle}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{prose.synthPara}</p>
          </GlassCard>

          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl">{ui.faqTitle}</h2>
            <FAQAccordion items={faqs} />
          </div>
        </section>

        <div className="mt-12">
          <KeepExploring
            links={[
              {
                to: "/tarot/one-card",
                label: t("tarotHub.rt1Title"),
                blurb: t("tarotHub.rt1Body"),
              },
              {
                to: "/tarot/three-card",
                label: t("tarotHub.rt2Title"),
                blurb: t("tarotHub.rt2Body"),
              },
              {
                to: "/tarot/celtic-cross",
                label: t("tarotHub.rt6Title"),
                blurb: t("tarotHub.rt6Body"),
              },
              {
                to: "/guide/celtic-cross-guide",
                label: t("guideHub.g7Title"),
                blurb: t("guideHub.g7Body"),
              },
              {
                to: "/tarot/combinations",
                label: t("calcUi.comboCrumb"),
                blurb: t("lfeat.combos"),
              },
              {
                to: "/yes-no-tarot",
                label: t("tarotHub.rt4Title"),
                blurb: t("tarotHub.rt4Body"),
              },
            ]}
          />
        </div>

        <div className="mt-12">
          <AuthorCard
            published="2026-08-07"
            lastUpdated="2026-11-16"
            category={ui.category}
            readingTime={`10 ${t("common.minRead")}`}
          />
        </div>

        <div className="mt-10">
          <Link
            to="/"
            className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            {GUIDE_COMMON.backHome[language]}
          </Link>
        </div>
        <DisplayAd />
      </main>
      <Footer />
    </div>
  );
}
