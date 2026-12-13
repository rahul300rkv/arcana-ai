import { useMemo } from "react";
import { Link } from "@/components/LocalizedLink";
import {
  BookOpen,
  Sparkles,
  Layers,
  Hand,
  Compass,
  ListChecks,
  ShieldQuestion,
  HelpCircle,
} from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { SITE_URL } from "@/lib/site";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import { BEGINNERS_GUIDE_I18N } from "@/locales/guides-tarot-i18n";
import { getBeginnersProse } from "@/locales/guides-extra-tarot-i18n";

const PATH = "/guide/tarot-for-beginners";
const UPDATED = "2026-08-14";

export function GuideTarotForBeginnersScreen() {
  const [language] = useLanguage();
  const t = useTranslate();
  const loc = BEGINNERS_GUIDE_I18N[language];
  const prose = getBeginnersProse(language);

  const faqs = useMemo(() => prose.faqs, [prose]);

  return (
    <ArticleLayout
      crumbs={[{ label: BREADCRUMB_LABELS.guides[language], to: "/guide" }, { label: loc.crumb }]}
      eyebrow={loc.eyebrow}
      title={loc.title}
      intro={loc.intro}
      url={`${SITE_URL}${PATH}`}
      updated={UPDATED}
      readingMinutes={14}
      wordCount={3050}
      aside={
        <GlassCard className="grid aspect-square place-items-center p-6">
          <Sparkles className="h-16 w-16 text-[var(--gold)]" strokeWidth={1.2} />
        </GlassCard>
      }
    >
      <ContentSection id="what-is-tarot" title={loc.secWhat} icon={BookOpen}>
        {prose.whatParas.map((para, idx) => (
          <p
            key={para}
            className={`${idx > 0 ? "mt-4 " : ""}text-sm leading-relaxed text-muted-foreground sm:text-base`}
          >
            {para}
          </p>
        ))}
      </ContentSection>

      <ContentSection id="deck-structure" title={loc.secDeck} icon={Layers}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("tarotHub.t2Body")}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {loc.suits.map((s) => (
            <div key={s.name} className="rounded-lg border border-white/10 p-3 text-sm">
              <span className="font-display text-foreground">
                {s.name} <span className="text-xs text-muted-foreground">· {s.element}</span>
              </span>
              <p className="mt-1 text-xs text-muted-foreground">{s.domain}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {prose.deckCourtPara}
        </p>
      </ContentSection>

      <ContentSection id="getting-ready" title={loc.secReady} icon={Hand}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {prose.readyIntro}
        </p>
        <ul className="mt-4 space-y-3">
          {prose.readyTips.map((tip) => (
            <li key={tip} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <span
                aria-hidden
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]"
              />
              {tip}
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection id="first-spreads" title={loc.secSpreads} icon={ListChecks}>
        <div className="space-y-4">
          <GlassCard className="p-5">
            <h3 className="font-display text-lg">{loc.spreadTitles[0]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t("tarotHub.rt1Body")} {t("spread.single.desc")}
            </p>
          </GlassCard>
          <GlassCard className="p-5">
            <h3 className="font-display text-lg">{loc.spreadTitles[1]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t("tarotHub.rt2Body")} {t("spread.three.desc")}
            </p>
          </GlassCard>
          <GlassCard className="p-5">
            <h3 className="font-display text-lg">{loc.spreadTitles[2]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t("spread.career.desc")}{" "}
              <Link to="/guide/tarot-spreads" className="text-[var(--gold)] hover:underline">
                {t("guideHub.g2Title")} →
              </Link>
            </p>
          </GlassCard>
        </div>
      </ContentSection>

      <ContentSection id="interpreting" title={loc.secInterp} icon={Compass}>
        <ol className="mt-2 space-y-3">
          {loc.interpSteps.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <span className="font-display text-base text-[var(--gold)]">{i + 1}.</span>
              <span className="text-foreground/90">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <Link to="/what-do-reversed-tarot-cards-mean" className="text-[var(--gold)] hover:underline">
            {t("guideHub.g5Title")} →
          </Link>
        </p>
      </ContentSection>

      <InArticleAd />

      <ContentSection id="common-mistakes" title={loc.secMistakes} icon={ShieldQuestion}>
        <ul className="mt-2 space-y-3">
          {prose.mistakes.map((m) => (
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

      <ContentSection id="practice" title={loc.secPractice} icon={Sparkles}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {loc.ctaBody}{" "}
          <Link to="/guide/celtic-cross-guide" className="text-[var(--gold)] hover:underline">
            {t("guideHub.g7Title")}
          </Link>{" "}
          ·{" "}
          <Link to="/reading" className="text-[var(--gold)] hover:underline">
            {t("tarotUi.freeAiReading")} →
          </Link>
        </p>
      </ContentSection>

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle}>
        <FAQAccordion items={faqs} />
      </ContentSection>

      <KeepExploring
        links={[
          {
            to: "/major-arcana-tarot-cards-meanings",
            label: t("guideHub.g6Title"),
            blurb: t("guideHub.g6Body"),
          },
          {
            to: "/what-do-reversed-tarot-cards-mean",
            label: t("guideHub.g5Title"),
            blurb: t("guideHub.g5Body"),
          },
          {
            to: "/guide/tarot-spreads",
            label: t("guideHub.g2Title"),
            blurb: t("guideHub.g2Body"),
          },
          {
            to: "/guide/tarot-card-meanings",
            label: t("guideHub.g1Title"),
            blurb: t("guideHub.g1Body"),
          },
        ]}
      />

      <CTASection
        title={loc.ctaTitle}
        body={loc.ctaBody}
        ctaLabel={loc.ctaLabel}
        to="/reading"
      />
    </ArticleLayout>
  );
}
