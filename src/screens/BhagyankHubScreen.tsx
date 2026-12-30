import { Link } from "@/components/LocalizedLink";
import { BookOpen, Calculator, Compass, HelpCircle, Sparkles } from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { BHAGYANK_MEANINGS, BHAGYANK_HUB_FAQS, BHAGYANK_UPDATED } from "@/data/bhagyank";
import { SITE_URL } from "@/lib/site";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import { getBhagyankLocale } from "@/locales/guides-num-i18n";
import { getBhagyankHubBody } from "@/locales/bhagyank-namank-hub-i18n";
import { getLocalizedBhagyankHubFaqs } from "@/locales/faqs-i18n";

export function BhagyankHubScreen() {
  const [language] = useLanguage();
  const t = useTranslate();
  const loc = getBhagyankLocale(language);
  const body = getBhagyankHubBody(language);

  return (
    <ArticleLayout
      crumbs={[{ label: BREADCRUMB_LABELS.numerology[language], to: "/numerology" }, { label: loc.hubCrumb }]}
      eyebrow={loc.hubEyebrow}
      title={loc.hubTitle}
      intro={loc.hubIntro}
      url={`${SITE_URL}/numerology/bhagyank`}
      updated={BHAGYANK_UPDATED}
      readingMinutes={12}
      wordCount={1800}
      aside={
        <GlassCard className="grid aspect-square place-items-center p-6">
          <span className="font-display text-4xl aurora-text">1–33</span>
        </GlassCard>
      }
    >
      <ContentSection
        id="what-is-bhagyank"
        title={loc.secWhatIs}
        icon={BookOpen}
        paragraphs={
          body
            ? [...body.whatIsParagraphs]
            : [
                "Bhagyank is the single digit, or Master Number, you get by adding every digit of your complete date of birth together, repeatedly reducing until one digit remains, unless the intermediate sum is 11, 22, or 33, which numerological tradition preserves unreduced.",
                "Where Mulank (your birth number, derived only from the day) describes your instinctive, everyday personality, Bhagyank describes your broader life path: the longer arc of your development and the kinds of challenges and gifts you're likely to meet along the way. Most practitioners read the two together: Mulank is how you naturally act; Bhagyank is what life is asking of you.",
                "Each Bhagyank carries both gifts and shadow sides. A Bhagyank 1 person is naturally inclined toward leadership and independence, but must learn not to steamroll others. A Bhagyank 2 has natural empathy and diplomacy, but can struggle to speak their own needs. The work lies in developing the gifts while managing the shadows, and that's a lifelong process, not a fixed identity.",
              ]
        }
      />

      <ContentSection
        id="how-to-calculate"
        title={loc.secHowCalc}
        icon={Calculator}
        paragraphs={
          body
            ? [...body.howCalcParagraphs]
            : [
                "Write your date of birth as day, month, and full four-digit year. Add every single digit together. If the total is more than one digit, add those digits together, and keep going until you reach a single digit: unless you land on 11, 22, or 33, in which case tradition says you stop there, as these are treated as Master Numbers with their own separate meanings.",
                "The process is the same whether you were born in 1975 or 2005. A person born 23 August 1995 would calculate: 2+3+0+8+1+9+9+5 = 37, then 3+7 = 10, then 1+0 = 1. That person's Bhagyank is 1.",
              ]
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <GlassCard className="p-6">
            <p className="text-xs font-display uppercase tracking-[0.2em] text-[var(--gold)]">
              {body ? body.example1Label : "Example 1"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{body ? body.example1Date : "15 August 1995"}</p>
            <p className="mt-3 font-display text-lg aurora-text">1+5+0+8+1+9+9+5 = 38</p>
            <p className="mt-2 text-sm text-muted-foreground">3 + 8 = 11 ({t("calcUi.masterNumber")})</p>
          </GlassCard>

          <GlassCard className="p-6">
            <p className="text-xs font-display uppercase tracking-[0.2em] text-[var(--gold)]">
              {body ? body.example2Label : "Example 2"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{body ? body.example2Date : "1 January 2000"}</p>
            <p className="mt-3 font-display text-lg aurora-text">0+1+0+1+2+0+0+0 = 4</p>
            <p className="mt-2 text-sm text-muted-foreground">{body ? body.noFurtherReduction : "No further reduction"}</p>
          </GlassCard>

          <GlassCard className="p-6">
            <p className="text-xs font-display uppercase tracking-[0.2em] text-[var(--gold)]">
              {body ? body.example3Label : "Example 3"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{body ? body.example3Date : "31 December 1999"}</p>
            <p className="mt-3 font-display text-lg aurora-text">3+1+1+2+1+9+9+9 = 35</p>
            <p className="mt-2 text-sm text-muted-foreground">3 + 5 = 8</p>
          </GlassCard>
        </div>
        <Link
          to="/bhagyank-calculator"
          className="mt-6 inline-flex min-h-12 items-center text-sm text-[var(--gold)] hover:underline"
        >
          {t("calcUi.openFreeCalc")} →
        </Link>
      </ContentSection>

      <ContentSection
        id="all-numbers"
        title={loc.secAllNumbers}
        icon={Compass}
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33] as const).map((num) => {
            const meaning = BHAGYANK_MEANINGS[num];
            if (!meaning) return null;
            const locItem = body?.meanings[num];
            return (
              <li key={num}>
                <GlassCard className="flex h-full flex-col gap-3 p-5">
                  <span className="font-display text-3xl aurora-text">{num}</span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-display text-base">
                      {locItem ? locItem.title : meaning.title}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {locItem ? locItem.archetype : meaning.archetype}
                    </span>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      {locItem ? locItem.summary : `${meaning.meaning.substring(0, 140)}...`}
                    </p>
                  </div>
                </GlassCard>
              </li>
            );
          })}
        </ul>
      </ContentSection>

      <InArticleAd />

      <ContentSection
        id="how-to-use"
        title={loc.secHowToUse}
        icon={Sparkles}
        paragraphs={
          body
            ? [...body.howToUseParagraphs]
            : [
                "Your Bhagyank is not a prediction of your future: it is a map of your natural tendencies and likely growth edges. The number describes both gifts and challenges. A Bhagyank 8 person naturally understands power and money, but needs to guard against losing themselves in ambition. A Bhagyank 7 naturally seeks depth and truth, but can isolate themselves through over-analysis.",
                "The practical use is recognising these patterns in yourself: if you know you're a Bhagyank 4, you can leverage your natural discipline and consistency, while deliberately building in flexibility. If you're a Bhagyank 5, you can plan for your restlessness rather than being blindsided by it repeatedly.",
                "Pair your Bhagyank with your Mulank (birth number) to see the fuller picture: Mulank is your everyday instinct; Bhagyank is your life's longer direction. You might have Mulank 1 drive with Bhagyank 2 empathy, which creates an interesting internal dynamic: you want to lead, but you naturally read people's feelings. Understanding both helps you use these gifts consciously rather than letting them conflict.",
              ]
        }
      />

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle}>
        <FAQAccordion items={getLocalizedBhagyankHubFaqs(language, BHAGYANK_HUB_FAQS)} />
      </ContentSection>

      <KeepExploring
        links={[
          {
            to: "/bhagyank-calculator",
            label: loc.calcCrumb,
            blurb: loc.calcIntro,
          },
          {
            to: "/numerology/mulank",
            label: `${BREADCRUMB_LABELS.mulank[language]} (1–9)`,
            blurb: t("numerologyLanding.step1Body"),
          },
          {
            to: "/namank-calculator",
            label: t("numerologyLanding3.cta"),
            blurb: t("numerologyLanding.step2Body"),
          },
          {
            to: "/guide/numerology",
            label: `${BREADCRUMB_LABELS.guides[language]} · ${BREADCRUMB_LABELS.numerology[language]}`,
            blurb: t("numerology.subtitle"),
          },
          {
            to: "/tarot",
            label: t("tarotUi.all78Cards"),
            blurb: t("tarotHub.intro"),
          },
        ]}
      />

      <CTASection
        title={loc.hubCtaTitle}
        body={loc.hubCtaBody}
        ctaLabel={t("calcUi.openFreeCalc")}
        to="/bhagyank-calculator"
      />
    </ArticleLayout>
  );
}
