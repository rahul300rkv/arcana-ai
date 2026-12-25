import type { NumerologyPage } from "@/data/numerology";
import { HI_NUMEROLOGY_PAGES, type NumerologyPageText } from "./numerology-pages-hi";
import { MR_NUMEROLOGY_PAGES } from "./numerology-pages-mr";
import { BN_NUMEROLOGY_PAGES } from "./numerology-pages-bn";
import { TE_NUMEROLOGY_PAGES } from "./numerology-pages-te";
import { GU_NUMEROLOGY_PAGES } from "./numerology-pages-gu";
import { TA_NUMEROLOGY_PAGES } from "./numerology-pages-ta";

const TEXT_BY_LANGUAGE: Record<string, Record<string, NumerologyPageText> | undefined> = {
  hi: HI_NUMEROLOGY_PAGES,
  mr: MR_NUMEROLOGY_PAGES,
  bn: BN_NUMEROLOGY_PAGES,
  te: TE_NUMEROLOGY_PAGES,
  gu: GU_NUMEROLOGY_PAGES,
  ta: TA_NUMEROLOGY_PAGES,
};

/** True when translated body copy exists for this page and language. */
export function hasLocalizedNumerologyPage(slug: string, language: string): boolean {
  return Boolean(TEXT_BY_LANGUAGE[language]?.[slug]);
}

/**
 * Overlays translated body copy on the English page. Languages without translations
 * (or pages that lack one) fall back to the English page unchanged.
 */
export function localizeNumerologyPage(page: NumerologyPage, language: string): NumerologyPage {
  const text = TEXT_BY_LANGUAGE[language]?.[page.slug];
  if (!text) return page;
  const words = [
    text.hero,
    ...text.meaning,
    ...text.personality,
    ...text.strengths,
    ...text.weaknesses,
    ...text.career,
    ...text.careerPaths,
    ...text.relationships,
    ...text.marriage,
    ...text.money,
    ...text.health,
    ...text.spiritual,
    ...text.lifeLessons,
    ...text.journalPrompts,
    ...text.compatibilityNotes,
    text.affirmation,
  ]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return {
    ...page,
    wordCount: words,
    readingMinutes: Math.max(4, Math.round(words / 180)),
    quickAnswer: text.quickAnswer,
    calculationNote: text.calculationNote,
    hero: text.hero,
    meaning: text.meaning,
    personality: text.personality,
    strengths: text.strengths,
    weaknesses: text.weaknesses,
    career: text.career,
    careerPaths: text.careerPaths,
    relationships: text.relationships,
    marriage: text.marriage,
    money: text.money,
    health: text.health,
    spiritual: text.spiritual,
    lifeLessons: text.lifeLessons,
    affirmation: text.affirmation,
    journalPrompts: text.journalPrompts,
    famous: text.famous,
    compatibility: page.compatibility.map((c, i) => ({
      ...c,
      note: text.compatibilityNotes[i] ?? c.note,
    })),
  };
}
