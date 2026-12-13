import { BookOpen, HelpCircle, LayoutGrid, Sparkles, Wand2 } from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { LoShuCalculator } from "@/components/numerology/LoShuCalculator";
import { VedicRemedyTable } from "@/components/numerology/VedicRemedyTable";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { LOSHU_PLANES } from "@/lib/numerology/loshu";
import { SITE_URL } from "@/lib/site";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { getLoShuLocale } from "@/locales/loshu";

export const LOSHU_UPDATED = "2026-12-10";

export function LoShuCalculatorScreen() {
  const [language] = useLanguage();
  const t = useTranslate();
  const { ui, cells, planes, faqs } = getLoShuLocale(language);

  return (
    <ArticleLayout
      crumbs={[
        { label: t("numerology.navLabel"), to: "/numerology" },
        { label: ui.crumb },
      ]}
      eyebrow={ui.eyebrow}
      title={ui.title}
      intro={ui.intro}
      url={`${SITE_URL}/loshu-grid-calculator`}
      updated={LOSHU_UPDATED}
      readingMinutes={8}
      wordCount={1750}
      aside={
        <GlassCard className="grid aspect-square place-items-center p-5 text-center">
          <div className="grid grid-cols-3 gap-2 font-display text-lg text-[var(--gold)]">
            <span>4</span>
            <span>9</span>
            <span>2</span>
            <span>3</span>
            <span className="aurora-text">5</span>
            <span>7</span>
            <span>8</span>
            <span>1</span>
            <span>6</span>
          </div>
        </GlassCard>
      }
      afterHeader={
        <section
          aria-label={ui.quickBoxHeading}
          className="rounded-2xl border border-[color-mix(in_oklab,var(--gold)_40%,transparent)] bg-[color-mix(in_oklab,var(--bg-elevated,#14111d)_88%,transparent)] p-5 shadow-[0_12px_36px_-18px_rgba(212,175,55,0.3)] sm:p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
            {ui.quickBoxHeading}
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {ui.quickBullets.map((b, i) => (
              <li key={i} className="flex gap-2.5">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>
      }
    >
      <section aria-labelledby="loshu-calc-heading" className="scroll-mt-24">
        <h2 id="loshu-calc-heading" className="sr-only">
          {ui.crumb}
        </h2>
        <LoShuCalculator />
      </section>

      <ContentSection
        id="what-is-loshu"
        title={ui.secWhatIsTitle}
        icon={BookOpen}
        paragraphs={ui.secWhatIsParas}
      />

      <ContentSection id="loshu-houses" title={ui.secHouseTitle} icon={LayoutGrid}>
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
            const c = cells[num];
            return (
              <GlassCard key={num} className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                  {c.direction} · {c.element}
                </p>
                <h3 className="mt-1 font-display text-base text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.meaning}</p>
              </GlassCard>
            );
          })}
        </div>
      </ContentSection>

      <ContentSection id="loshu-planes" title={ui.secPlanesTitle} icon={Sparkles}>
        <div className="grid gap-4 sm:grid-cols-2">
          {LOSHU_PLANES.map((spec) => {
            const p = planes[spec.id];
            return (
              <GlassCard key={spec.id} className="p-5">
                <h3 className="font-display text-base text-[var(--gold)]">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </GlassCard>
            );
          })}
        </div>
      </ContentSection>

      <InArticleAd />

      <ContentSection id="loshu-remedies" title={ui.secAllRemediesTitle} icon={Wand2}>
        <VedicRemedyTable numbers={[1, 2, 3, 4, 5, 6, 7, 8, 9]} showLoShuLink={false} />
      </ContentSection>

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle}>
        <FAQAccordion items={faqs} />
      </ContentSection>

      <KeepExploring
        links={[
          {
            to: "/bhagyank-calculator",
            label: t("numHub.rel2Title"),
            blurb: t("numHub.rel2Body"),
          },
          {
            to: "/numerology/mulank",
            label: t("mulankHub.title"),
            blurb: t("numHub.rel1Body"),
          },
          {
            to: "/numerology/compatibility",
            label: t("numHub.rel4Title"),
            blurb: t("lfooter.n3"),
          },
          {
            to: "/namank-calculator",
            label: t("numHub.rel3Title"),
            blurb: t("numHub.rel3Body"),
          },
        ]}
      />

      <CTASection
        title={ui.ctaTitle}
        body={ui.ctaBody}
        ctaLabel={t("calcUi.openFreeCalc")}
        to="/numerology/compatibility"
      />
    </ArticleLayout>
  );
}
