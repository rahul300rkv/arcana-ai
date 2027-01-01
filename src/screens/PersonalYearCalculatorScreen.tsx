import { useState } from "react";
import { Link } from "@/components/LocalizedLink";
import {
  BookOpen,
  Calculator,
  CalendarDays,
  Compass,
  HelpCircle,
  Sparkles,
} from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { PersonalYearCalculator } from "@/components/numerology/PersonalYearCalculator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  PERSONAL_YEAR_FAQS,
  PERSONAL_YEAR_MEANINGS,
  PERSONAL_YEAR_UPDATED,
  PERSONAL_YEAR_WORKED_EXAMPLES,
} from "@/data/personal-year";
import { SITE_URL } from "@/lib/site";
import type { RootNumber } from "@/lib/numerology/types";

const CYCLE_NUMBERS: RootNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function PersonalYearCalculatorScreen() {
  const [openMeaning, setOpenMeaning] = useState<string | undefined>("py-1");

  function handleViewMeaning(value: RootNumber) {
    const key = `py-${value}`;
    setOpenMeaning(key);
    requestAnimationFrame(() => {
      document.getElementById(key)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <ArticleLayout
      crumbs={[{ label: "Personal Year Calculator" }]}
      eyebrow="Numerology · 9-Year Cycle"
      title="Personal Year Calculator"
      intro="Find your 2027 Personal Year number, see all 12 Personal Months, and map your full 9-year cycle from your date of birth—with clear step-by-step math."
      url={`${SITE_URL}/personal-year-calculator`}
      updated={PERSONAL_YEAR_UPDATED}
      readingMinutes={8}
      wordCount={1850}
      aside={
        <GlassCard className="grid aspect-square place-items-center p-6">
          <div className="text-center">
            <span className="block font-display text-5xl aurora-text">1–9</span>
            <span className="mt-2 block text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              2027 Cycle
            </span>
          </div>
        </GlassCard>
      }
    >
      <section aria-labelledby="personal-year-tool-heading" className="scroll-mt-24">
        <h2 id="personal-year-tool-heading" className="sr-only">
          Free Personal Year Number Calculator
        </h2>
        <PersonalYearCalculator onViewMeaning={handleViewMeaning} />
      </section>

      <ContentSection
        id="what-is-personal-year"
        title="What Is a Personal Year Number?"
        icon={BookOpen}
        paragraphs={[
          "In numerology, your Personal Year number (from 1 to 9) reflects the broad seasonal theme you are moving through during a given calendar year. Think of it as part of a repeating nine-year cycle: Year 1 invites fresh starts, Year 5 welcomes change, Year 8 emphasizes accountability and results, and Year 9 helps wrap things up before the cycle begins again.",
          "While core numbers like Mulank (Birth Number) and Bhagyank (Life Path Number) remain constant for life, your Personal Year changes annually as the calendar year moves forward. Like all numerology tools on AstroFree, it is meant for personal reflection, planning prompts, and entertainment—not guaranteed predictions or medical, legal, or financial advice.",
        ]}
      />

      <ContentSection
        id="how-to-calculate"
        title="How to Calculate Your Personal Year (2027 Formula)"
        icon={Calculator}
        paragraphs={[
          "Add the digits of your birth day, your birth month, and the four digits of the target calendar year, then keep adding the resulting digits together until you reach a single number from 1 to 9. Notice that your birth year is left out because this formula measures how the current year overlays onto your birthday.",
        ]}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {PERSONAL_YEAR_WORKED_EXAMPLES.map((ex) => (
            <GlassCard key={ex.dob} className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {ex.label}
              </p>
              <p className="mt-2 font-display text-sm text-foreground/90">
                Birthday: {ex.dob} · Year: {ex.targetYear}
              </p>
              <div className="mt-2 space-y-1 font-mono text-xs text-muted-foreground">
                <p>
                  {ex.formula} = {ex.rawSum}
                </p>
                {ex.reduction && <p>{ex.reduction}</p>}
              </div>
              <p className="mt-3 font-display text-sm text-[var(--gold)]">
                Personal Year = {ex.result}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{ex.note}</p>
            </GlassCard>
          ))}
        </div>
      </ContentSection>

      <ContentSection id="meanings" title="Personal Year Meanings (1–9)" icon={Sparkles}>
        <Accordion
          type="single"
          collapsible
          value={openMeaning}
          onValueChange={(v) => setOpenMeaning(v || undefined)}
          className="space-y-3"
        >
          {CYCLE_NUMBERS.map((num) => {
            const m = PERSONAL_YEAR_MEANINGS[num];
            return (
              <AccordionItem
                key={num}
                id={`py-${num}`}
                value={`py-${num}`}
                className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.02] px-5"
              >
                <AccordionTrigger className="py-4 text-left hover:no-underline">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-xl text-[var(--gold)]">
                      Personal Year {m.value}
                    </span>
                    <span className="font-display text-base text-foreground">{m.title}</span>
                    <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      · {m.pacing}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    <p className="italic text-foreground/90">{m.tagline}</p>
                    {m.overview.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}

                    <div className="grid gap-4 pt-1 sm:grid-cols-3">
                      <div>
                        <h4 className="font-display text-sm text-[var(--gold)]">Love</h4>
                        <p className="mt-1">{m.love}</p>
                      </div>
                      <div>
                        <h4 className="font-display text-sm text-foreground/90">Career</h4>
                        <p className="mt-1">{m.career}</p>
                      </div>
                      <div>
                        <h4 className="font-display text-sm text-foreground/90">Money</h4>
                        <p className="mt-1">{m.money}</p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                      <h4 className="font-display text-sm text-[color:var(--aurora-1)]">
                        Watch Out For
                      </h4>
                      <p className="mt-1">{m.watchOut}</p>
                    </div>

                    <div>
                      <h4 className="font-display text-sm text-foreground/90">
                        Practical Focus Steps
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5">
                        {m.focusSteps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Tarot reflection pair:{" "}
                      <Link
                        to="/tarot/$slug"
                        params={{ slug: m.tarotSlug }}
                        className="font-semibold text-[var(--gold)] underline underline-offset-4"
                      >
                        {m.tarotArchetype}
                      </Link>{" "}
                      · Ruling planet: {m.planet}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </ContentSection>

      <InArticleAd />

      <ContentSection
        id="january-vs-birthday"
        title="January 1 vs. Your Birthday: When Does It Change?"
        icon={CalendarDays}
        paragraphs={[
          "Most modern numerology calculators—including ours—change the Personal Year on January 1. That keeps your yearly cycle synced directly with the calendar year and the Universal Year (2027 is a Universal Year 2, from 2 + 0 + 2 + 7 = 11 → 2).",
          "Some practitioners prefer to treat your birthday as a secondary turning point, noticing the new year's energy building gradually during the autumn before January or peaking after your birthday arrives. Either way, use the shift as a helpful checkpoint to review what is finishing and what deserves your focus next.",
        ]}
      />

      <ContentSection
        id="vs-mulank-bhagyank"
        title="Personal Year vs. Mulank & Bhagyank"
        icon={Compass}
        paragraphs={[
          "Your Mulank (Birth Number) comes solely from the day of the month you were born, and your Bhagyank (Life Path / Destiny Number) reduces your full date of birth including your birth year. Both stay fixed for life and describe core habits and long-term themes.",
          "Your Personal Year adds the current calendar year instead, acting more like annual weather moving across your permanent landscape. Reading your Personal Year alongside your permanent numbers gives a much clearer picture than relying on one number alone.",
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/bhagyank-calculator"
            className="inline-flex min-h-11 items-center rounded-full glass px-5 text-sm font-medium text-[var(--gold)] hover:border-[color-mix(in_oklab,var(--gold)_40%,transparent)]"
          >
            Bhagyank Calculator →
          </Link>
          <Link
            to="/numerology/mulank"
            className="inline-flex min-h-11 items-center rounded-full glass px-5 text-sm font-medium text-foreground/90 hover:text-[var(--gold)]"
          >
            Mulank Guide (1–9) →
          </Link>
          <Link
            to="/namank-calculator"
            className="inline-flex min-h-11 items-center rounded-full glass px-5 text-sm font-medium text-foreground/90 hover:text-[var(--gold)]"
          >
            Namank Calculator →
          </Link>
        </div>
      </ContentSection>

      <ContentSection id="faq" title="Frequently Asked Questions" icon={HelpCircle}>
        <FAQAccordion items={PERSONAL_YEAR_FAQS} />
      </ContentSection>

      <KeepExploring
        links={[
          {
            to: "/bhagyank-calculator",
            label: "Bhagyank (Destiny Number) Calculator",
            blurb: "Find your permanent Life Path number from your full date of birth.",
          },
          {
            to: "/numerology/mulank",
            label: "Mulank Number Guide (1–9)",
            blurb: "Learn your core birth number, ruling planet, and traits.",
          },
          {
            to: "/loshu-grid-calculator",
            label: "Lo Shu Grid Calculator",
            blurb: "Map present and missing digits in your date of birth chart.",
          },
          {
            to: "/numerology/compatibility",
            label: "Mulank & Bhagyank Compatibility",
            blurb: "Explore all 81 combinations with a quick date-of-birth lookup.",
          },
        ]}
      />

      <CTASection
        title="Pair Your Year Number With a Tarot Pull"
        body="Use a free card spread to reflect on the priorities, habits, and questions standing out in your current Personal Year."
        ctaLabel="Draw a Free Reading"
        to="/reading"
      />
    </ArticleLayout>
  );
}
