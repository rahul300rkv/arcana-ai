import { useState } from "react";
import { useLoaderData } from "@tanstack/react-router";
import { Link } from "@/components/LocalizedLink";
import {
  BookOpen,
  Briefcase,
  Calculator,
  Compass,
  Heart,
  HelpCircle,
  Route as RouteIcon,
  Sparkles,
} from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { NamankCalculator } from "@/components/namank/NamankCalculator";
import { NamankMeaningsAccordion } from "@/components/namank/NamankMeaningsAccordion";
import { NumerologyAlphabetChart } from "@/components/numerology/NumerologyAlphabetChart";
import { InArticleAd } from "@/components/ads/InArticleAd";
import {
  NAMANK_EXAMPLES,
  NAMANK_FAQS,
  NAMANK_UPDATED,
  type NamankMeaning,
} from "@/data/namank";
import { SITE_URL } from "@/lib/site";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { getNamankLocale } from "@/locales/guides-num-i18n";
import { getNamankEditorial } from "@/locales/bhagyank-namank-i18n";

export function NamankCalculatorScreen() {
  const [language] = useLanguage();
  const t = useTranslate();
  const loc = getNamankLocale(language);
  const ed = getNamankEditorial(language);
  const data = useLoaderData({ strict: false }) as {
    calcMeanings?: Record<number, NamankMeaning>;
  };
  const [openMeaning, setOpenMeaning] = useState<string | undefined>(undefined);

  function handleViewMeaning(value: number) {
    const target = `namank-${value}`;
    setOpenMeaning(target);
    requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <ArticleLayout
      crumbs={[{ label: loc.calcCrumb }]}
      eyebrow={loc.calcEyebrow}
      title={loc.calcTitle}
      intro={loc.calcIntro}
      url={`${SITE_URL}/namank-calculator`}
      updated={NAMANK_UPDATED}
      readingMinutes={10}
      wordCount={2400}
      aside={
        <GlassCard className="grid aspect-square place-items-center p-6">
          <span className="font-display text-5xl aurora-text">1–9</span>
        </GlassCard>
      }
    >
      <section aria-labelledby="calculator-heading" className="scroll-mt-24">
        <h2 id="calculator-heading" className="sr-only">
          {loc.calcCrumb}
        </h2>
        <NamankCalculator onViewMeaning={handleViewMeaning} />
      </section>

      <ContentSection
        id="what-is-namank"
        title={loc.secWhatIs}
        icon={BookOpen}
        paragraphs={
          ed?.whatIs ?? [
            "Namank, also known as the Name Number, is a core figure in numerological tradition, calculated by adding together the Chaldean numerical values of every letter in a person's name and reducing the total to a single digit (or Master Number). Where Mulank and Bhagyank are drawn from the date of birth, Namank comes entirely from the letters of the name.",
            "In Chaldean numerology (an older system widely used in Indian numerology practice) each letter of the alphabet carries a vibration between 1 and 8. Namank is traditionally read as the energy a name projects outward: how a person is perceived, the impression their name creates, and the traits associated with the sound and structure of the name itself.",
            "It's worth being clear about what this actually is: a traditional, belief-based framework for reflection, not a scientifically validated predictor of outcomes. AstroFree presents Namank as a tool for self-exploration and conversation-starting, in the same spirit as its tarot readings.",
          ]
        }
      />

      <ContentSection
        id="how-calculated"
        title={loc.secHowCalc}
        icon={Calculator}
        paragraphs={
          ed?.howCalc ?? [
            "The method: write out the full name, look up each letter's Chaldean value, and add every value together. If the result is more than one digit, add those digits together again, and repeat, until a single digit remains. The one exception is if an intermediate sum lands on 11 or 22: tradition holds that these Master Numbers are preserved rather than reduced further. Note that in the Chaldean system, no letter is assigned the value 9: it can only appear as a reduced total.",
          ]
        }
      >
        <div className="mb-6">
          <NumerologyAlphabetChart />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {NAMANK_EXAMPLES.map((ex, idx) => (
            <GlassCard key={ex.name} className="p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {ed?.exampleLabels[idx] ?? ex.label}
              </p>
              <p className="mt-2 font-display text-sm text-foreground/90">
                {t("calcUi.nameLabel")} {ex.name}
              </p>
              <div className="mt-2 space-y-1 font-mono text-xs text-muted-foreground">
                <p>
                  {ex.digits} {ex.firstSum}
                </p>
                {ex.finalSum && <p>{ex.finalSum}</p>}
              </div>
              <p className="mt-3 font-display text-sm text-[var(--gold)]">
                {loc.hubCrumb} = {ex.result}
              </p>
            </GlassCard>
          ))}
        </div>
      </ContentSection>

      <ContentSection id="meanings" title={loc.secMeanings} icon={Sparkles}>
        <NamankMeaningsAccordion
          openValue={openMeaning}
          onOpenValueChange={setOpenMeaning}
          meaningsOverride={data?.calcMeanings}
        />
      </ContentSection>

      <InArticleAd />

      <ContentSection
        id="namank-vs-mulank-bhagyank"
        title={loc.secVs}
        icon={Compass}
        paragraphs={
          ed?.vs ?? [
            "These are the three numbers people most often mix up, and the difference comes down to what each is calculated from. Mulank (the birth, driver or psychic number) uses only the day of birth. Bhagyank (the destiny or life path number) uses the complete date of birth: day, month and year together.",
            "Namank is different in kind, not just in calculation: it is drawn entirely from the letters of the name using the Chaldean system, and has nothing to do with the date of birth at all. Because it depends on spelling, Namank can change if a name is spelled differently, shortened, or changed: something that can never happen to Mulank or Bhagyank.",
            "Most practitioners treat all three as complementary lenses rather than competing ones. Mulank is often described as how you show up day to day, Bhagyank as where your life is headed, and Namank as the impression your name itself projects. Reading them together is the traditional approach.",
          ]
        }
      >
        <Link
          to="/bhagyank-calculator"
          className="inline-flex min-h-12 items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium text-[var(--gold)] hover:border-[color-mix(in_oklab,var(--gold)_40%,transparent)]"
        >
          {loc.exploreOtherCalc}
        </Link>
      </ContentSection>

      <ContentSection
        id="namank-career"
        title={loc.secCareer}
        icon={Briefcase}
        paragraphs={
          ed?.career ?? [
            "Numerological tradition associates each Namank number with broad career tendencies: 1s toward founding and leading, 8s toward business and finance, 6s toward caregiving and service professions, and so on, as detailed number-by-number above. These associations come from centuries of numerological practice, not from labour-market data or psychometric research, and should be read as prompts for reflection rather than a career test.",
            "Used thoughtfully, a Namank reading can be a useful mirror: a way to ask whether the name you go by matches the impression you want to create, or whether a spelling change might shift how a name is perceived. It isn't a substitute for genuine career guidance, aptitude assessment, or professional counselling.",
          ]
        }
      />

      <ContentSection
        id="namank-relationships"
        title={loc.secRelationships}
        icon={Heart}
        paragraphs={
          ed?.relationships ?? [
            "In numerological tradition, comparing two people's Namank numbers is sometimes used as a lens on relationship dynamics, where two name vibrations might naturally align, and where they might create friction that takes conscious effort to navigate. A 1 and a 2, for instance, are traditionally described as a study in contrasts: independence meeting a need for partnership.",
            "These readings are best treated as general and non-deterministic. No number combination is described in serious numerological practice as guaranteeing compatibility or incompatibility: real relationships are shaped by communication, shared values, and effort far more than by any single calculation.",
          ]
        }
      />

      <ContentSection
        id="namank-name-changes"
        title={loc.secExtra}
        icon={RouteIcon}
        paragraphs={
          ed?.extra ?? [
            "Because Namank depends entirely on spelling, it's the one of the three core numbers that can be deliberately adjusted: some numerology practitioners recommend small spelling changes to a name (adding or dropping a letter) to shift the resulting Namank toward a number believed to be more favourable.",
            "The stated limitation, even within numerological tradition itself, is that a Name Number describes broad tendencies, not fixed outcomes. It doesn't account for upbringing, circumstance, personal choice, or the countless other factors that shape an actual life. Most thoughtful practitioners treat it as one lens among many, worth holding loosely rather than as a script to follow.",
          ]
        }
      />

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle}>
        <FAQAccordion items={ed?.faqs ?? NAMANK_FAQS} />
      </ContentSection>

      <KeepExploring
        links={[
          {
            to: "/bhagyank-calculator",
            label: t("numerologyLanding2.cta"),
            blurb: t("numerologyLanding.step2Body"),
          },
          {
            to: "/numerology/mulank",
            label: ed?.mulankGuideLabel ?? "Mulank (Birth Number) Guide",
            blurb: t("numerologyLanding.step1Body"),
          },
          {
            to: "/numerology",
            label: t("numerology.title"),
            blurb: t("numerology.subtitle"),
          },
          {
            to: "/guide/numerology",
            label: ed?.numGuideLabel ?? "Mulank & Numerology Guide",
            blurb: t("numerologyLanding.subtitle"),
          },
          {
            to: "/tarot",
            label: t("tarotUi.all78Cards"),
            blurb: t("tarotHub.intro"),
          },
        ]}
      />

      <CTASection
        title={loc.ctaTitle}
        body={loc.ctaBody}
        ctaLabel={t("calcUi.openFreeCalc")}
        to="/bhagyank-calculator"
      />
    </ArticleLayout>
  );
}
