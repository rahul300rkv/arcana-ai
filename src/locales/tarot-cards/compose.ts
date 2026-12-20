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

  if (lang === "ta") {
    const isElementalPlanet = page.planet.startsWith("Elemental");
    const taZodiac = locZodiac.replace(/\s*\([^)]*\)/g, "").trim();
    const taPlanet = locPlanet.replace(/\s*\([^)]*\)/g, "").trim();
    const taIntro = isElementalPlanet
      ? `${locName} (${kwLine}) அட்டை ரைடர்–வெயிட்–ஸ்மித் சின்னங்கள், ${locElement} இயக்கம் மற்றும் ${taZodiac} ராசிகளின் அடிப்படையில் விளக்கப்படுகிறது.`
      : meta.introFmt(locName, kwLine, locElement, taPlanet, taZodiac);
    const revKwThree = reversedKeywords.slice(0, 3).join(", ");
    const taSpiritBase = isElementalPlanet ? locElement : `${taPlanet} கிரக`;
    return {
      intro: taIntro,
      numberLabel,
      archetype: deep.arch,
      uprightKeywords,
      reversedKeywords,
      cardOfTheDay: {
        energy: deep.essence,
        leanInto: firstAdvice,
        watchOutFor: meta.watchOutFmt(revKwShort || quick.reversed, quick.reversed),
      },
      overview: [deep.scene],
      upright: [
        meta.uprightMainFmt(locName, quick.upright, deep.essence),
        meta.uprightSecondFmt(locName, deep.advice[1]),
      ],
      reversed: [
        meta.reversedMainFmt(locName, quick.reversed),
        meta.reversedSecondFmt(locName, deep.essence),
      ],
      outcomeUpright: meta.outcomeUpFmt(locName, kwLine, deep.essence),
      outcomeReversed: meta.outcomeRevFmt(locName, revKwThree || quick.reversed),
      timeline: [
        { label: "Past", text: meta.pastFmt(locName, kwLine) },
        { label: "Present", text: meta.presentFmt(locName, quick.upright) },
        { label: "Future", text: meta.futureFmt(locName, kwLine, deep.advice[1]) },
      ],
      love: [`${quick.love}. ${meta.loveSecondFmt(locName, quick.reversed, locElement)}`],
      career: [`${quick.career}. ${meta.careerSecondFmt(locName, quick.reversed)}`],
      finance: [`${quick.finance}. ${meta.financeSecondFmt(locName, quick.reversed)}`],
      health: [deep.health],
      spiritual: [`${quick.spirituality}. ${meta.spiritualSecondFmt(locName, taSpiritBase, deep.essence)}`],
      yesNoText: meta.yesNoUpFmt(locName, page.yesNo, quick.upright),
      yesNoReversedText: meta.yesNoRevFmt(locName, page.yesNoReversed, quick.reversed),
      advice: [deep.advice[0], deep.advice[1]],
      journalPrompts: [deep.prompts[0], deep.prompts[1]],
      meditation: deep.meditation,
      affirmation: deep.affirmation,
    };
  }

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

