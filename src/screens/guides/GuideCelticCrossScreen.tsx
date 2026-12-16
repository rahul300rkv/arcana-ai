import { useMemo } from "react";
import { Link } from "@/components/LocalizedLink";
import { Cross, ListChecks, Compass, ShieldQuestion, HelpCircle, BookOpen } from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { CelticCrossDiagram } from "@/components/tarot/CelticCrossDiagram";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { SITE_URL } from "@/lib/site";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import { CELTIC_GUIDE_I18N, getCelticGuideFaqs } from "@/locales/guides-tarot-i18n";
import type { TranslationKey } from "@/locales";

const PATH = "/guide/celtic-cross-guide";
const UPDATED = "2026-11-18";

export function GuideCelticCrossScreen() {
  const [language] = useLanguage();
  const t = useTranslate();
  const loc = CELTIC_GUIDE_I18N[language];

  const positions = useMemo(
    () =>
      Array.from({ length: 10 }, (_, idx) => ({
        n: idx + 1,
        name: t(`spread.celtic.p${idx}Name` as TranslationKey),
        meaning: t(`spread.celtic.p${idx}Meaning` as TranslationKey),
        detail: loc.positionDetails[idx] ?? "",
      })),
    [t, loc.positionDetails],
  );

  const faqs = useMemo(() => getCelticGuideFaqs(language), [language]);

  return (
    <ArticleLayout
      crumbs={[{ label: BREADCRUMB_LABELS.guides[language], to: "/guide" }, { label: loc.crumb }]}
      eyebrow={loc.eyebrow}
      title={loc.title}
      intro={loc.intro}
      url={`${SITE_URL}${PATH}`}
      updated={UPDATED}
      readingMinutes={11}
      wordCount={2580}
      aside={
        <GlassCard className="grid aspect-square place-items-center p-6">
          <Cross className="h-16 w-16 text-[var(--gold)]" strokeWidth={1.2} />
        </GlassCard>
      }
      afterHeader={
        <section
          aria-labelledby="celtic-summary-heading"
          className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-7"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
            {loc.summaryKicker}
          </p>
          <h2 id="celtic-summary-heading" className="mt-1 font-display text-xl text-foreground sm:text-2xl">
            {loc.summaryTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {loc.summaryBody}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-sm">
            <Link
              to="/tarot/celtic-cross"
              className="font-semibold text-[var(--gold)] underline underline-offset-4 hover:opacity-85"
            >
              {loc.tryOnline}
            </Link>
            <Link
              to="/tarot/three-card"
              className="text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              {loc.tryThreeCard}
            </Link>
          </div>
        </section>
      }
    >
      <ContentSection id="what-is-it" title={loc.secWhatIsIt} icon={BookOpen}>
        {loc.whatIsItParas.map((para, i) => (
          <p
            key={para}
            className={`${i > 0 ? "mt-4 " : ""}text-sm leading-relaxed text-muted-foreground sm:text-base`}
          >
            {para}
          </p>
        ))}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <Link to="/guide/tarot-for-beginners" className="text-[var(--gold)] hover:underline">
            {t("guideHub.g4Title")} →
          </Link>
        </p>
      </ContentSection>

      <ContentSection id="layout" title={loc.secLayout} icon={ListChecks}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {loc.layoutIntro}
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <GlassCard className="p-5">
            <h3 className="font-display text-base text-[var(--gold)]">{loc.crossTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {loc.crossDesc}
            </p>
          </GlassCard>
          <GlassCard className="p-5">
            <h3 className="font-display text-base text-[var(--gold)]">{loc.staffTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {loc.staffDesc}
            </p>
          </GlassCard>
        </div>
        <div className="mt-6">
          <CelticCrossDiagram />
        </div>
      </ContentSection>

      <ContentSection id="positions" title={loc.secPositions} icon={Compass}>
        <div className="space-y-4">
          {positions.map((p) => (
            <GlassCard key={p.n} className="p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg">
                  {p.n}. {p.name}
                </h3>
                <span className="text-xs uppercase tracking-[0.15em] text-[var(--gold)]">
                  {p.meaning}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.detail}</p>
            </GlassCard>
          ))}
        </div>
      </ContentSection>

      <InArticleAd />

      <ContentSection id="how-to-read" title={loc.secHowToRead} icon={ListChecks}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {loc.howToReadIntro}
        </p>
        <ol className="mt-4 space-y-3">
          {loc.howToReadSteps.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <span className="font-display text-base text-[var(--gold)]">{i + 1}.</span>
              {step}
            </li>
          ))}
        </ol>
      </ContentSection>

      <ContentSection id="mistakes" title={loc.secMistakes} icon={ShieldQuestion}>
        <ul className="mt-2 space-y-3">
          {loc.mistakesList.map((m) => (
            <li key={m} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <span
                aria-hidden
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]"
              />
              {m}
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle}>
        <FAQAccordion items={faqs} />
      </ContentSection>

      <KeepExploring
        links={[
          {
            to: "/guide/tarot-spreads",
            label: t("guideHub.g2Title"),
            blurb: t("guideHub.g2Body"),
          },
          {
            to: "/guide/tarot-for-beginners",
            label: t("guideHub.g4Title"),
            blurb: t("guideHub.g4Body"),
          },
          {
            to: "/what-do-reversed-tarot-cards-mean",
            label: t("guideHub.g5Title"),
            blurb: t("guideHub.g5Body"),
          },
          {
            to: "/tarot/celtic-cross",
            label: t("tarotHub.rt6Title"),
            blurb: t("tarotHub.rt6Body"),
          },
        ]}
      />

      <CTASection
        title={loc.ctaTitle}
        body={loc.ctaBody}
        ctaLabel={loc.ctaLabel}
        to="/tarot/celtic-cross"
      />
    </ArticleLayout>
  );
}
