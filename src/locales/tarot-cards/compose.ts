import type { LocaleCode } from "../types";
import type { TarotPage } from "@/data/tarot";
import type { TarotCard } from "@/lib/tarot/types";
import type { QuickCardTranslation } from "../tarot-quick";
import {
  getLocalizedCardNameBySlug,
  getLocalizedElement,
  getLocalizedPlanet,
  getLocalizedSuit,
  getLocalizedZodiac,
  MINOR_RANKS,
} from "../card-terms";
import type { CardDeepSeed, LocalizedTarotCopy } from "./types";
import { TAROT_CARD_LOCALE_META } from "./meta-i18n";
import { getCardSymbols } from "@/data/tarot-symbols";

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
  const revKwShort = reversedKeywords.slice(0, 2).join(", ");
  const firstAdvice = deep.advice[0];
  const symbols = getCardSymbols(card.id, lang);
  const symbolOverview =
    symbols.length > 0
      ? symbols.map((s) => `${s.name}: ${s.meaning}`).join(" ")
      : "";

  const intro = `${locName} (${kwLine}) — ${deep.essence} (${locElement} · ${locPlanet}, ${locZodiac})`;

  return {
    intro,
    numberLabel,
    archetype: deep.arch,
    uprightKeywords,
    reversedKeywords,
    cardOfTheDay: {
      energy: deep.essence,
      leanInto: firstAdvice,
      watchOutFor: revKwShort ? `${revKwShort} — ${quick.reversed}` : quick.reversed,
    },
    overview: symbolOverview ? [deep.scene, symbolOverview] : [deep.scene],
    upright: [quick.upright, firstAdvice],
    reversed: [quick.reversed],
    outcomeUpright: `${locName}: ${kwLine} — ${quick.upright}`,
    outcomeReversed: `${locName}: ${reversedKeywords.slice(0, 3).join(", ")} — ${quick.reversed}`,
    timeline: [
      { label: "Past", text: deep.scene },
      { label: "Present", text: quick.upright },
      { label: "Future", text: deep.advice[1] },
    ],
    love: [quick.love],
    career: [quick.career],
    finance: [quick.finance],
    health: [deep.health],
    spiritual: [quick.spirituality],
    yesNoText: meta.yesNoUpFmt(locName, page.yesNo, quick.upright),
    yesNoReversedText: meta.yesNoRevFmt(locName, page.yesNoReversed, quick.reversed),
    advice: [deep.advice[0], deep.advice[1]],
    journalPrompts: [deep.prompts[0], deep.prompts[1]],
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

