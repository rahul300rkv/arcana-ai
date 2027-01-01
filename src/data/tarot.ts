import { DECK } from "@/lib/tarot/engine";
import {
  getCardAstroAttribution,
  SUIT_ELEMENT,
  SUIT_LABEL,
} from "@/lib/tarot/astro";
import type { TarotCard } from "@/lib/tarot/types";
import {
  getReversedYesNo,
  getUprightYesNo,
  getYesNoExplanation,
  type YesNo,
} from "@/lib/tarot/yesNo";
import { UNIQUE_CARD_COPY } from "./tarot-cards";
import {
  countDeepDiveWords,
  getTarotDeepDive,
  type TarotDeepDive,
} from "./tarot-deep-dives";

export type { YesNo, TarotDeepDive };

/**
 * Structured content layer for the 78 `/tarot/[slug]` pages.
 *
 * Each card draws its Rider-Waite-Smith imagery, upright/reversed nuances,
 * domain readings, timeline angles, prompts, and FAQs from unique per-card
 * editorial essays in `src/data/tarot-cards/`, combined with structured card
 * metadata from `src/data/cards/deck.json` and astronomical correspondences.
 */

export interface TarotFaq {
  question: string;
  answer: string;
}

export interface TarotPage {
  id: string;
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  keywords: string[];
  image: string;
  /** "Major Arcana" | "Minor Arcana" */
  arcanaLabel: string;
  arcana: "major" | "minor";
  suit: string | null;
  suitLabel: string;
  numberLabel: string;
  element: string;
  planet: string;
  zodiac: string;
  archetype: string;
  cardKeywords: string[];
  uprightKeywords: string[];
  reversedKeywords: string[];
  overview: string[];
  upright: string[];
  reversed: string[];
  love: string[];
  loveDetail?: { upright: string[]; reversed: string[] };
  career: string[];
  careerDetail?: { upright: string[]; reversed: string[] };
  finance: string[];
  financeDetail?: { upright: string[]; reversed: string[] };
  asFeelings?: { upright: string[]; reversed: string[] };
  asActions?: { upright: string[]; reversed: string[] };
  intuitionVsAnxiety?: string[];
  health: string[];
  spiritual: string[];
  directAnswer?: string;
  yesNo: YesNo;
  yesNoText: string;
  yesNoReversed: YesNo;
  yesNoReversedText: string;
  outcomeUpright: string;
  outcomeReversed: string;
  timeline: { label: string; text: string }[];
  advice: string[];
  journalPrompts: string[];
  meditation: string;
  affirmation: string;
  relatedSlugs: string[];
  altName?: string;
  cardOfTheDayTitle: string;
  cardOfTheDay: {
    energy: string;
    leanInto: string;
    watchOutFor: string;
  };
  faqs: TarotFaq[];
  deepDive?: TarotDeepDive;
  wordCount: number;
  readingMinutes: number;
  published: string;
  updated: string;
}

/** Original publication date for the 78-card library (immutable). */
const TAROT_PUBLISHED = "2026-07-15";
/** Last editorial review date for the tarot library (page-specific, not build time). */
const TAROT_UPDATED = "2026-12-19";

/** Curated 4–6 keyword overrides ensuring clear Upright & Reversed tags for priority and Major Arcana cards. */
const KEYWORD_OVERRIDES: Record<string, { upright: string[]; reversed: string[] }> = {
  "major-00": {
    upright: ["New beginnings", "Leap of faith", "Innocence", "Spontaneity", "Open potential"],
    reversed: ["Recklessness", "Naivety", "Fear of risk", "Hesitation", "Poor judgment"],
  },
  "major-01": {
    upright: ["Manifestation", "Resourcefulness", "Personal power", "Inspired action", "Skill"],
    reversed: ["Manipulation", "Untapped talent", "Scattered focus", "Trickery", "Self-doubt"],
  },
  "major-02": {
    upright: ["Intuition", "Inner knowing", "Mystery", "Stillness", "Subconscious insight"],
    reversed: ["Hidden secrets", "Ignored intuition", "Emotional withdrawal", "Surface noise", "Silence"],
  },
  "major-06": {
    upright: ["Mutual attraction", "Aligned values", "Choice", "Partnership", "Heartfelt union"],
    reversed: ["Disharmony", "Misaligned values", "Indecision", "Cold feet", "Imbalance"],
  },
  "major-08": {
    upright: ["Courage", "Inner strength", "Compassion", "Patience", "Quiet confidence", "Self-control"],
    reversed: ["Self-doubt", "Inner weakness", "Insecurity", "Low energy", "Raw emotion", "Impatience"],
  },
  "major-11": {
    upright: ["Fairness", "Truth", "Cause and effect", "Accountability", "Objective balance"],
    reversed: ["Unfairness", "Bias", "Dodging accountability", "Dishonesty", "Legal delay"],
  },
  "major-13": {
    upright: ["Transformation", "Clean ending", "Renewal", "Letting go", "Rebirth"],
    reversed: ["Resistance to change", "Stagnation", "Clinging to the past", "Fear of transition", "Delayed closure"],
  },
  "major-15": {
    upright: ["Attachment", "Temptation", "Shadow self", "Control", "Materialism"],
    reversed: ["Breaking free", "Reclaiming power", "Awakening", "Detachment", "Honest release"],
  },
  "major-17": {
    upright: ["Hope", "Renewal", "Quiet faith", "Inspiration", "Serenity"],
    reversed: ["Self-doubt", "Discouragement", "Creative fatigue", "Blocked optimism", "Disconnection"],
  },
  "major-18": {
    upright: ["Illusion", "Intuition", "Uncertainty", "Confusion", "Fear", "Subconscious"],
    reversed: ["Release of fear", "Clarity returning", "Secrets revealed", "Repressed emotion", "Understanding"],
  },
  "swords-nine": {
    upright: ["Overthinking", "Nighttime worry", "Anxiety", "Guilt", "Mental strain"],
    reversed: ["Easing dread", "Seeking support", "Morning clarity", "Hidden guilt", "Recovery"],
  },
  "swords-ten": {
    upright: ["Painful ending", "Rock bottom", "Exhaustion", "Finality", "Clear slate"],
    reversed: ["Surviving the worst", "Slow recovery", "Resisting closure", "Relief", "Dawn breaking"],
  },
};

const SUIT_UPRIGHT_EXTRAS: Record<string, string[]> = {
  wands: ["initiative", "creative drive", "momentum", "courage"],
  cups: ["emotional flow", "empathy", "connection", "intuition"],
  swords: ["mental clarity", "discernment", "truth", "decisiveness"],
  pentacles: ["grounded effort", "practical value", "steadiness", "craft"],
};

const SUIT_REVERSED_EXTRAS: Record<string, string[]> = {
  wands: ["scattered energy", "creative block", "impatience", "burnout risk"],
  cups: ["emotional blockage", "guarded heart", "moodiness", "inward processing"],
  swords: ["mental fog", "overanalysis", "miscommunication", "self-doubt"],
  pentacles: ["financial caution", "stalled progress", "overwork", "missed grounding"],
};

function capFirst(text: string): string {
  const clean = text.trim();
  if (!clean) return clean;
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function buildKeywordList(raw: string[], extras: string[], min = 4, max = 6): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of [...raw, ...extras]) {
    const clean = capFirst(item.replace(/[.]+$/, ""));
    const key = clean.toLowerCase();
    if (!clean || seen.has(key)) continue;
    seen.add(key);
    out.push(clean);
    if (out.length >= max) break;
  }
  return out.slice(0, Math.max(min, out.length));
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const attributionFor = getCardAstroAttribution;

function relatedFor(card: TarotCard, all: TarotCard[]): string[] {
  const related: TarotCard[] = [];
  const push = (c?: TarotCard) => {
    if (c && c.id !== card.id && !related.some((r) => r.id === c.id)) related.push(c);
  };

  if (card.arcana === "major") {
    push(all.find((c) => c.arcana === "major" && c.number === card.number - 1));
    push(all.find((c) => c.arcana === "major" && c.number === card.number + 1));
    push(all.find((c) => c.arcana === "major" && c.number === (card.number + 11) % 22));
  } else {
    const suit = card.suit as string;
    push(all.find((c) => c.suit === suit && c.number === card.number - 1));
    push(all.find((c) => c.suit === suit && c.number === card.number + 1));
    for (const other of Object.keys(SUIT_ELEMENT)) {
      if (other !== suit) push(all.find((c) => c.suit === other && c.number === card.number));
    }
  }
  for (const c of all) {
    if (related.length >= 4) break;
    push(c);
  }
  return related.slice(0, 4).map((c) => slugify(c.name));
}

function countWords(page: Omit<TarotPage, "wordCount" | "readingMinutes">): number {
  const chunks: string[] = [
    page.intro,
    ...page.overview,
    ...page.upright,
    ...page.reversed,
    ...page.love,
    ...page.career,
    ...page.finance,
    ...page.health,
    ...page.spiritual,
    page.yesNoText,
    page.yesNoReversedText,
    page.outcomeUpright,
    page.outcomeReversed,
    ...page.timeline.map((t) => t.text),
    ...page.advice,
    ...page.journalPrompts,
    page.meditation,
    page.affirmation,
    ...page.faqs.flatMap((f) => [f.question, f.answer]),
  ];
  return chunks.join(" ").split(/\s+/).filter(Boolean).length;
}

const SUIT_TITLE: Record<string, string> = {
  wands: "Wands",
  cups: "Cups",
  swords: "Swords",
  pentacles: "Pentacles",
};

function getNumericAltName(card: TarotCard): string | undefined {
  if (card.arcana === "minor" && card.suit && card.number >= 2 && card.number <= 10) {
    return `${card.number} of ${SUIT_TITLE[card.suit] ?? card.suit}`;
  }
  return undefined;
}

function hashCardId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}

function buildOutcomeUpright(card: TarotCard, futureLine: string, uprightKeywords: string[]): string {
  const kw = uprightKeywords.slice(0, 2).join(" and ").toLowerCase();
  const suitKey = card.suit ?? "major";
  const tails: Record<string, string> = {
    wands: `Expect decisive action around ${kw} to shape what follows next.`,
    cups: `Emotional honesty around ${kw} guides how this chapter unfolds.`,
    swords: `Clear thinking and direct choices tied to ${kw} set the next turn.`,
    pentacles: `Steady effort anchored in ${kw} compounds into tangible results.`,
    major: `This turning point centers on ${kw}, reshaping the broader arc ahead.`,
  };
  return `${futureLine} ${tails[suitKey] ?? tails.major}`;
}

function buildOutcomeReversed(card: TarotCard, reversedKeywords: string[]): string {
  const kw = reversedKeywords.slice(0, 2).join(" and ").toLowerCase();
  const v = hashCardId(card.id) % 3;
  const templates = [
    `Reversed in an outcome position, ${card.name} asks you to slow down and handle ${kw} before expecting concrete movement.`,
    `If ${card.name} lands reversed ahead, progress stalls around ${kw}; address that snag directly to reopen the path.`,
    `As a reversed future card, ${card.name} signals a detour shaped by ${kw} rather than an easy straight-line result.`,
  ];
  return templates[v];
}

function buildCardOfTheDay(
  card: TarotCard,
  unique: (typeof UNIQUE_CARD_COPY)[string],
  reversedKeywords: string[],
): { energy: string; leanInto: string; watchOutFor: string } {
  if (unique.cardOfTheDay) return unique.cardOfTheDay;
  const primary = reversedKeywords[0]?.toLowerCase() ?? card.reversedMeaning.toLowerCase();
  const secondary = reversedKeywords[1]?.toLowerCase();
  const watchPhrase = secondary ? `${primary} or ${secondary}` : primary;
  const v = hashCardId(card.id) % 3;
  const watchOptions = [
    `Notice if stress nudges you toward ${watchPhrase} before you react.`,
    `Pause before pushing ahead if signs of ${watchPhrase} creep into your day.`,
    `Watch for quiet drift into ${watchPhrase}, especially during tense conversations.`,
  ];
  return {
    energy: unique.timeline[1],
    leanInto: unique.advice[0],
    watchOutFor: watchOptions[v],
  };
}

function buildPage(card: TarotCard, all: TarotCard[]): TarotPage {
  const unique = UNIQUE_CARD_COPY[card.id];
  if (!unique) {
    throw new Error(`Missing unique copy entry for tarot card id: ${card.id}`);
  }

  const a = attributionFor(card);
  const yesNoValue: YesNo = getUprightYesNo(card.id);
  const yesNoRevValue: YesNo = getReversedYesNo(card.id);
  const slug = slugify(card.name);
  const suitLabel = card.suit ? SUIT_LABEL[card.suit] : "Major Arcana";
  const altName = getNumericAltName(card);

  const override = KEYWORD_OVERRIDES[card.id];
  const suitUpExtras = card.suit ? SUIT_UPRIGHT_EXTRAS[card.suit] : ["archetypal turning point", "life lesson", "conscious shift"];
  const suitRevExtras = card.suit ? SUIT_REVERSED_EXTRAS[card.suit] : ["blocked energy", "inward lesson", "delayed momentum", "shadow work"];

  const uprightKeywords = override
    ? override.upright
    : buildKeywordList(
        card.keywords,
        [...card.uprightMeaning.split(","), ...suitUpExtras],
        4,
        5,
      );
  const reversedKeywords = override
    ? override.reversed
    : buildKeywordList(
        card.reversedMeaning.split(","),
        suitRevExtras,
        4,
        5,
      );

  const cardOfTheDay = buildCardOfTheDay(card, unique, reversedKeywords);
  const cardOfTheDayTitle = altName
    ? `${altName} (${card.name}) as Card of the Day`
    : `${card.name} as Card of the Day`;

  const outcomeUpright = buildOutcomeUpright(card, unique.timeline[2], uprightKeywords);
  const outcomeReversed = buildOutcomeReversed(card, reversedKeywords);

  const yesNoReversedText =
    unique.yesNoReversedText ?? getYesNoExplanation(card, true, yesNoRevValue);
  const displayPair = altName ? `${card.name} (${altName})` : card.name;
  const pickCardTitle = (candidates: string[]) =>
    candidates.find((c) => c.length <= 52) ?? candidates[candidates.length - 1];
  const title =
    unique.seoTitle ??
    (slug === "wheel-of-fortune"
      ? "Wheel of Fortune: Meaning, Card of the Day & Yes/No"
      : slug === "strength"
        ? "Strength (8) Reversed Keywords, Meaning & Yes/No"
        : altName
          ? pickCardTitle([
              `${card.name} (${altName}): Meaning & Yes/No`,
              `${card.name} (${altName}) Meaning & Yes/No`,
              `${card.name} (${altName}) Meaning`,
            ])
          : pickCardTitle([
              `${card.name}: Meaning, Card of the Day & Yes/No`,
              `${card.name} Tarot: Upright, Reversed Keywords & Yes/No`,
              `${card.name}: Reversed Keywords, Meaning & Yes/No`,
              `${card.name}: Reversed Keywords & Yes/No`,
              `${card.name} Meaning: Keywords & Yes/No`,
              `${card.name} Meaning: Reversed & Yes/No`,
            ]));
  const candidate1 = `${displayPair} tarot meaning & Card of the Day: upright (${card.uprightMeaning.toLowerCase()}) & reversed (${card.reversedMeaning.toLowerCase()}), love & Yes/No.`;
  const candidate2 = `${displayPair} tarot meaning, Card of the Day, upright & reversed keywords (${card.reversedMeaning.toLowerCase()}), love & Yes/No.`;
  const candidate3 = `${displayPair} tarot meaning, Card of the Day, love, career, upright & reversed keywords & Yes/No.`;
  let description =
    unique.seoDescription ??
    (slug === "strength"
      ? "Strength (8) tarot card meaning & reversed keywords: self-doubt, inner weakness, insecurity, low energy, raw emotion, impatience. Love, career & Yes/No."
      : candidate1.length <= 158
        ? candidate1
        : candidate2.length <= 158
          ? candidate2
          : candidate3);
  if (!unique.seoDescription) {
    if (description.length > 158) {
      const cut = description.slice(0, 157);
      const sp = cut.lastIndexOf(" ");
      description = `${(sp > 110 ? cut.slice(0, sp) : cut).replace(/[,;:\-—\s]+$/, "")}.`;
    } else if (description.length < 115) {
      description = `${description} Free Rider–Waite–Smith guide.`;
    }
  }
  const intro = altName
    ? `${altName} (also known as ${card.name}) brings themes of ${card.keywords.join(", ").toLowerCase()} through Rider–Waite–Smith symbolism, ${a.element} energy, and ${a.planet} in ${a.zodiac}.`
    : `${card.name} (${card.keywords.join(", ").toLowerCase()}) explored through Rider–Waite–Smith symbolism, ${a.element} dynamics, and ${a.planet} in ${a.zodiac}.`;

  const faqs = [...unique.faqs];
  if (!faqs.some((f) => /card of the day/i.test(f.question))) {
    faqs.push({
      question: `What does ${card.name} mean as Card of the Day?`,
      answer: `${cardOfTheDay.energy} Focus on this today: ${cardOfTheDay.leanInto}`,
    });
  }
  if (!faqs.some((f) => /keywords/i.test(f.question))) {
    faqs.push({
      question: `What are ${card.name}'s upright and reversed card keywords?`,
      answer: `Upright card keywords for ${card.name} include ${uprightKeywords.join(", ").toLowerCase()}. Reversed card keywords include ${reversedKeywords.join(", ").toLowerCase()}.`,
    });
  }
  if (!faqs.some((f) => /as a person|reversed.*yes or no/i.test(f.question))) {
    faqs.push({
      question: `What does ${card.name} reversed mean for Yes or No and as a person?`,
      answer: `${yesNoReversedText} As a person or in how someone sees you, reversed ${card.name} highlights ${reversedKeywords.slice(0, 3).join(", ").toLowerCase()}.`,
    });
  }

  const deepDive = getTarotDeepDive(slug);

  const base: Omit<TarotPage, "wordCount" | "readingMinutes"> = {
    id: card.id,
    slug,
    name: card.name,
    altName,
    cardOfTheDayTitle,
    cardOfTheDay,
    title,
    description,
    intro,
    keywords: [
      `${card.name.toLowerCase()} tarot card`,
      `${card.name.toLowerCase()} card of the day`,
      ...(altName
        ? [
            `${altName.toLowerCase()} tarot`,
            `${altName.toLowerCase()} card of the day`,
            `${altName.toLowerCase()} meaning`,
            `${altName.toLowerCase()} yes or no`,
          ]
        : []),
      `${card.name.toLowerCase()} meaning`,
      `${card.name.toLowerCase()} upright card keywords`,
      `${card.name.toLowerCase()} reversed card keywords`,
      `${card.name.toLowerCase()} reversed yes or no`,
      `${card.name.toLowerCase()} reversed as a person`,
      `${card.name.toLowerCase()} love meaning`,
      `${card.name.toLowerCase()} yes or no`,
      ...card.keywords.map((k) => k.toLowerCase()),
    ],
    image: card.image,
    arcana: card.arcana,
    arcanaLabel: card.arcana === "major" ? "Major Arcana" : "Minor Arcana",
    suit: card.suit,
    suitLabel,
    numberLabel: a.numberLabel,
    element: a.element,
    planet: a.planet,
    zodiac: a.zodiac,
    archetype: a.archetype,
    cardKeywords: card.keywords,
    uprightKeywords,
    reversedKeywords,
    overview: [...unique.overview],
    upright: [...unique.upright],
    reversed: [...unique.reversed],
    love: [...unique.love],
    ...(unique.loveDetail ? { loveDetail: unique.loveDetail } : {}),
    career: [...unique.career],
    ...(unique.careerDetail ? { careerDetail: unique.careerDetail } : {}),
    finance: [...unique.finance],
    ...(unique.financeDetail ? { financeDetail: unique.financeDetail } : {}),
    ...(unique.asFeelings ? { asFeelings: unique.asFeelings } : {}),
    ...(unique.asActions ? { asActions: unique.asActions } : {}),
    ...(unique.intuitionVsAnxiety ? { intuitionVsAnxiety: unique.intuitionVsAnxiety } : {}),
    health: [...unique.health],
    spiritual: [...unique.spiritual],
    ...(unique.directAnswer ? { directAnswer: unique.directAnswer } : {}),
    yesNo: yesNoValue,
    yesNoText: unique.yesNoText,
    yesNoReversed: yesNoRevValue,
    yesNoReversedText,
    outcomeUpright,
    outcomeReversed,
    timeline: [
      { label: "Past", text: unique.timeline[0] },
      { label: "Present", text: unique.timeline[1] },
      { label: "Future", text: unique.timeline[2] },
    ],
    advice: [...unique.advice],
    journalPrompts: [...unique.journalPrompts],
    meditation: unique.meditation,
    affirmation: unique.affirmation,
    relatedSlugs: relatedFor(card, all),
    faqs,
    deepDive,
    published: TAROT_PUBLISHED,
    updated: TAROT_UPDATED,
  };

  const extraText = [
    cardOfTheDay.energy,
    cardOfTheDay.leanInto,
    cardOfTheDay.watchOutFor,
    unique.directAnswer ?? "",
    ...(unique.loveDetail ? [...unique.loveDetail.upright, ...unique.loveDetail.reversed] : []),
    ...(unique.careerDetail ? [...unique.careerDetail.upright, ...unique.careerDetail.reversed] : []),
    ...(unique.financeDetail ? [...unique.financeDetail.upright, ...unique.financeDetail.reversed] : []),
    ...(unique.asFeelings ? [...unique.asFeelings.upright, ...unique.asFeelings.reversed] : []),
    ...(unique.asActions ? [...unique.asActions.upright, ...unique.asActions.reversed] : []),
    ...(unique.intuitionVsAnxiety ?? []),
  ].join(" ");
  const wordCount =
    countWords(base) +
    countDeepDiveWords(deepDive) +
    extraText.split(/\s+/).filter(Boolean).length;
  return { ...base, wordCount, readingMinutes: Math.max(4, Math.round(wordCount / 200)) };
}

export const TAROT_PAGES: TarotPage[] = DECK.map((card) => buildPage(card, DECK));

const bySlug = new Map(TAROT_PAGES.map((p) => [p.slug, p]));
export const getTarotPage = (slug: string): TarotPage | undefined => bySlug.get(slug);
export const TAROT_SLUGS = TAROT_PAGES.map((p) => p.slug);

export const TAROT_ELEMENTS = ["Fire", "Water", "Air", "Earth"] as const;
export const TAROT_SUITS = ["wands", "cups", "swords", "pentacles"] as const;
export const TAROT_PLANETS = Array.from(
  new Set(TAROT_PAGES.map((p) => p.planet).filter((p) => !p.startsWith("Element"))),
).sort();
export const TAROT_ZODIAC = Array.from(
  new Set(TAROT_PAGES.flatMap((p) => p.zodiac.split(", "))),
).sort();
export { SUIT_LABEL };
