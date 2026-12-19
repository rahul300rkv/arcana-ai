import type { LocaleCode } from "../types";
import type { TarotPage } from "@/data/tarot";
import type { TarotCard } from "@/lib/tarot/types";
import type { QuickCardTranslation } from "../tarot-quick";
import {
  getLocalizedArcana,
  getLocalizedCardNameBySlug,
  getLocalizedElement,
  getLocalizedPlanet,
  getLocalizedSuit,
  getLocalizedZodiac,
  MINOR_RANKS,
} from "../card-terms";
import type { CardDeepSeed, LocalizedTarotCopy } from "./types";
import { TAROT_CARD_LOCALE_META } from "./meta-i18n";

function rankKeyFromCardId(cardId: string): string | null {
  const tail = cardId.split("-")[1];
  if (tail === "page" || tail === "knight" || tail === "queen" || tail === "king") {
    return tail;
  }
  return null;
}

export function composeLocalizedTarotCopy(
  page: TarotPage,
  card: TarotCard,
  lang: LocaleCode,
  quick: QuickCardTranslation | undefined,
  deep: CardDeepSeed | undefined,
): LocalizedTarotCopy | undefined {
  if (lang === "en" || !deep || !quick) return undefined;
  const meta = TAROT_CARD_LOCALE_META[lang];
  if (!meta) return undefined;

  const locName = getLocalizedCardNameBySlug(page.slug, page.name, lang);
  const locArcana = getLocalizedArcana(page.arcana, lang);
  const locSuit = page.suit ? getLocalizedSuit(page.suit, lang) : "";
  const locElement = getLocalizedElement(page.element, lang);
  const locPlanet = getLocalizedPlanet(page.planet, lang);
  const locZodiac = getLocalizedZodiac(page.zodiac, lang);

  let numberLabel: string;
  if (card.arcana === "major") {
    numberLabel = meta.majorCardFmt(card.number);
  } else {
    const court = rankKeyFromCardId(card.id);
    if (court) {
      const rankLabel = MINOR_RANKS[court]?.[lang] ?? court;
      numberLabel = meta.courtCardFmt(rankLabel, locSuit);
    } else if (card.number === 1) {
      numberLabel = meta.aceRootFmt(locElement);
    } else {
      numberLabel = meta.pipCardFmt(card.number, locSuit);
    }
  }

  const extraKey = (card.suit ?? "major") as keyof typeof meta.reversedExtras;
  const uprightKeywords = quick.keywords.slice(0, 5);
  const reversedKeywords = [
    ...quick.reversed.split(/[,،、|]/).map((s) => s.trim()).filter(Boolean),
    ...meta.reversedExtras[extraKey],
  ].slice(0, 5);

  const kwLine = uprightKeywords.join(", ");
  const revKwLine = reversedKeywords.slice(0, 3).join(", ");
  const firstAdvice = deep.advice[0];

  const intro = meta.introFmt(locName, kwLine, locElement, locPlanet, locZodiac);

  return {
    intro,
    numberLabel,
    archetype: deep.arch,
    uprightKeywords,
    reversedKeywords,
    cardOfTheDay: {
      energy: deep.essence,
      leanInto: firstAdvice,
      watchOutFor: meta.watchOutFmt(reversedKeywords.slice(0, 2).join(", "), quick.reversed),
    },
    overview: [
      deep.scene,
      meta.overviewSecondFmt(locName, locArcana, locSuit, locElement, locPlanet, locZodiac, deep.essence),
    ],
    upright: [
      meta.uprightMainFmt(locName, quick.upright, deep.essence),
      meta.uprightSecondFmt(locName, firstAdvice),
    ],
    reversed: [
      meta.reversedMainFmt(locName, quick.reversed),
      meta.reversedSecondFmt(locName, deep.essence),
    ],
    outcomeUpright: meta.outcomeUpFmt(locName, kwLine, deep.essence),
    outcomeReversed: meta.outcomeRevFmt(locName, revKwLine),
    timeline: [
      { label: "Past", text: meta.pastFmt(locName, deep.essence) },
      { label: "Present", text: meta.presentFmt(locName, quick.upright) },
      { label: "Future", text: meta.futureFmt(locName, kwLine, firstAdvice) },
    ],
    love: [quick.love, meta.loveSecondFmt(locName, quick.reversed, locElement)],
    career: [quick.career, meta.careerSecondFmt(locName, quick.reversed)],
    finance: [quick.finance, meta.financeSecondFmt(locName, quick.reversed)],
    health: [deep.health, meta.healthSecondFmt(locName, locElement, quick.reversed)],
    spiritual: [quick.spirituality, meta.spiritualSecondFmt(locName, locPlanet, deep.essence)],
    yesNoText: meta.yesNoUpFmt(locName, page.yesNo, quick.upright),
    yesNoReversedText: meta.yesNoRevFmt(locName, page.yesNoReversed, quick.reversed),
    advice: [
      deep.advice[0],
      deep.advice[1],
      meta.adviceThirdFmt(locName, locElement, locPlanet),
    ],
    journalPrompts: [
      deep.prompts[0],
      deep.prompts[1],
      meta.promptThirdFmt(locName, deep.essence),
    ],
    meditation: deep.meditation,
    affirmation: deep.affirmation,
  };
}

export function countLocalizedTarotWords(
  copy: LocalizedTarotCopy | undefined,
  faqs: { question: string; answer: string }[],
): number {
  const chunks: string[] = [];
  if (copy) {
    chunks.push(
      copy.intro,
      copy.cardOfTheDay.energy,
      copy.cardOfTheDay.leanInto,
      copy.cardOfTheDay.watchOutFor,
      ...copy.overview,
      ...copy.upright,
      ...copy.reversed,
      copy.outcomeUpright,
      copy.outcomeReversed,
      ...copy.timeline.map((t) => t.text),
      ...copy.love,
      ...copy.career,
      ...copy.finance,
      ...copy.health,
      ...copy.spiritual,
      copy.yesNoText,
      copy.yesNoReversedText,
      ...copy.advice,
      ...copy.journalPrompts,
      copy.meditation,
      copy.affirmation,
    );
  }
  for (const f of faqs) {
    chunks.push(f.question, f.answer);
  }
  return chunks.join(" ").split(/\s+/).filter(Boolean).length;
}

