import { Link } from "@/components/LocalizedLink";
import { Hash, Calculator, Scale, Compass, Sparkles, HelpCircle, BookOpen } from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { MulankBhagyankInsights } from "@/components/content/MulankBhagyankInsights";
import { MulankBhagyankTarotBridge } from "@/components/numerology/MulankBhagyankTarotBridge";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { SITE_URL } from "@/lib/site";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import { getGuideVsLocale } from "@/locales/guides-num-i18n";
import { getGuideVsProse } from "@/locales/guides-extra-num-i18n";
import { getTarotBridgeUi } from "@/locales/mulank-bhagyank-tarot-i18n";

const PATH = "/guide/mulank-vs-bhagyank";
const UPDATED = "2026-12-17";

export function GuideMulankVsBhagyankScreen() {
  const [language] = useLanguage();
  const t = useTranslate();
  const loc = getGuideVsLocale(language);
  const prose = getGuideVsProse(language);
  const tarotUi = getTarotBridgeUi(language);

  return (
    <ArticleLayout
      crumbs={[{ label: BREADCRUMB_LABELS.guides[language], to: "/guide" }, { label: loc.crumb }]}
      eyebrow={loc.eyebrow}
      title={loc.title}
      intro={loc.intro}
      url={`${SITE_URL}${PATH}`}
      updated={UPDATED}
      readingMinutes={15}
      wordCount={3400}
      aside={
        <GlassCard className="grid aspect-square place-items-center p-6">
          <Hash className="h-16 w-16 text-[var(--gold)]" strokeWidth={1.2} />
        </GlassCard>
      }
    >
      <ContentSection id="tradition" title={loc.secTradition} icon={BookOpen}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {prose.traditionP1}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {prose.traditionP2}
        </p>
      </ContentSection>

      <ContentSection id="mulank" title={loc.secMulank} icon={Calculator}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {prose.mulankIntro}
        </p>
        <GlassCard className="mt-4 p-5">
          <h3 className="font-display text-base">{loc.workedExample}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            28 → 2 + 8 = 10 → 1 + 0 = 1 · {BREADCRUMB_LABELS.mulank[language]} ={" "}
            <strong className="text-foreground/90">1</strong>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            6 → {BREADCRUMB_LABELS.mulank[language]} ={" "}
            <strong className="text-foreground/90">6</strong>
          </p>
        </GlassCard>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <Link to="/numerology/mulank" className="text-[var(--gold)] hover:underline">
            {BREADCRUMB_LABELS.mulank[language]} (1–9) →
          </Link>
        </p>
      </ContentSection>

      <ContentSection id="bhagyank" title={loc.secBhagyank} icon={Compass}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {prose.bhagyankIntro}
        </p>
        <GlassCard className="mt-4 p-5">
          <h3 className="font-display text-base">{loc.workedExample}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            28 / 11 / 1994 → 2+8+1+1+1+9+9+4 = 35 → 3+5 = 8 · {BREADCRUMB_LABELS.bhagyank[language]} ={" "}
            <strong className="text-foreground/90">8</strong>
          </p>
        </GlassCard>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <Link to="/bhagyank-calculator" className="text-[var(--gold)] hover:underline">
            {t("numerologyLanding2.cta")} →
          </Link>
        </p>
      </ContentSection>

      <ContentSection id="comparison" title={loc.secCompare} icon={Scale}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-[0.15em] text-muted-foreground">
                <th className="py-2 pr-4">{loc.colAspect}</th>
                <th className="py-2 pr-4 text-[var(--gold)]">{loc.colMulank}</th>
                <th className="py-2">{loc.colBhagyank}</th>
              </tr>
            </thead>
            <tbody>
              {loc.rows.map((row) => (
                <tr key={row.label} className="border-b border-white/5">
                  <td className="py-3 pr-4 text-foreground/90">{row.label}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{row.mulank}</td>
                  <td className="py-3 text-muted-foreground">{row.bhagyank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      <InArticleAd />

      <ContentSection id="reading-together" title={loc.secTogether} icon={Sparkles}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {prose.togetherIntro}
        </p>
        <ul className="mt-4 space-y-3">
          {prose.togetherBullets.map((p) => (
            <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <span
                aria-hidden
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]"
              />
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <Link to="/namank-calculator" className="text-[var(--gold)] hover:underline">
            {t("numerologyLanding3.cta")} →
          </Link>
        </p>
      </ContentSection>

      <ContentSection id="mulank-bhagyank-tarot-guide" title={tarotUi.title} icon={Sparkles}>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {tarotUi.intro}
        </p>
        <MulankBhagyankTarotBridge mode="guide" />
      </ContentSection>

      <MulankBhagyankInsights showMatrixLink showNamankBridge />

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle}>
        <FAQAccordion items={prose.faqs} />
      </ContentSection>

      <KeepExploring
        links={[
          {
            to: "/numerology/mulank",
            label: `${BREADCRUMB_LABELS.mulank[language]} (1–9)`,
            blurb: t("numerologyLanding.step1Body"),
          },
          {
            to: "/bhagyank-calculator",
            label: t("numerologyLanding2.cta"),
            blurb: t("numerologyLanding.step2Body"),
          },
          {
            to: "/guide/numerology",
            label: `${BREADCRUMB_LABELS.guides[language]} · ${BREADCRUMB_LABELS.numerology[language]}`,
            blurb: t("numerologyLanding.subtitle"),
          },
          {
            to: "/numerology",
            label: t("numerology.title"),
            blurb: t("numerology.subtitle"),
          },
        ]}
      />

      <CTASection
        title={loc.ctaTitle}
        body={loc.ctaBody}
        ctaLabel={loc.ctaLabel}
        to="/numerology"
      />
    </ArticleLayout>
  );
}
