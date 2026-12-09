import type { TarotCard } from "./types";

export const SUIT_LABEL: Record<string, string> = {
  wands: "Suit of Wands",
  cups: "Suit of Cups",
  swords: "Suit of Swords",
  pentacles: "Suit of Pentacles",
};

export const SUIT_ELEMENT: Record<string, string> = {
  wands: "Fire",
  cups: "Water",
  swords: "Air",
  pentacles: "Earth",
};

export const SUIT_SIGNS: Record<string, string[]> = {
  wands: ["Aries", "Leo", "Sagittarius"],
  cups: ["Cancer", "Scorpio", "Pisces"],
  swords: ["Gemini", "Libra", "Aquarius"],
  pentacles: ["Taurus", "Virgo", "Capricorn"],
};

/** Golden Dawn decan attributions for the pip cards 2–10. */
export const DECAN: Record<string, Record<number, [string, string]>> = {
  wands: {
    2: ["Mars", "Aries"],
    3: ["Sun", "Aries"],
    4: ["Venus", "Aries"],
    5: ["Saturn", "Leo"],
    6: ["Jupiter", "Leo"],
    7: ["Mars", "Leo"],
    8: ["Mercury", "Sagittarius"],
    9: ["Moon", "Sagittarius"],
    10: ["Saturn", "Sagittarius"],
  },
  cups: {
    2: ["Venus", "Cancer"],
    3: ["Mercury", "Cancer"],
    4: ["Moon", "Cancer"],
    5: ["Mars", "Scorpio"],
    6: ["Sun", "Scorpio"],
    7: ["Venus", "Scorpio"],
    8: ["Saturn", "Pisces"],
    9: ["Jupiter", "Pisces"],
    10: ["Mars", "Pisces"],
  },
  swords: {
    2: ["Moon", "Libra"],
    3: ["Saturn", "Libra"],
    4: ["Jupiter", "Libra"],
    5: ["Venus", "Aquarius"],
    6: ["Mercury", "Aquarius"],
    7: ["Moon", "Aquarius"],
    8: ["Jupiter", "Gemini"],
    9: ["Mars", "Gemini"],
    10: ["Sun", "Gemini"],
  },
  pentacles: {
    2: ["Jupiter", "Capricorn"],
    3: ["Mars", "Capricorn"],
    4: ["Sun", "Capricorn"],
    5: ["Mercury", "Taurus"],
    6: ["Moon", "Taurus"],
    7: ["Saturn", "Taurus"],
    8: ["Sun", "Virgo"],
    9: ["Venus", "Virgo"],
    10: ["Mercury", "Virgo"],
  },
};

export interface MajorAttribution {
  planet: string;
  zodiac: string;
  element: string;
  archetype: string;
}

export const MAJOR_ATTRIBUTION: Record<number, MajorAttribution> = {
  0: { planet: "Uranus", zodiac: "Aquarius", element: "Air", archetype: "The Innocent" },
  1: { planet: "Mercury", zodiac: "Gemini", element: "Air", archetype: "The Creator" },
  2: { planet: "Moon", zodiac: "Cancer", element: "Water", archetype: "The Oracle" },
  3: { planet: "Venus", zodiac: "Taurus", element: "Earth", archetype: "The Mother" },
  4: { planet: "Mars", zodiac: "Aries", element: "Fire", archetype: "The Ruler" },
  5: { planet: "Venus", zodiac: "Taurus", element: "Earth", archetype: "The Teacher" },
  6: { planet: "Mercury", zodiac: "Gemini", element: "Air", archetype: "The Union" },
  7: { planet: "Moon", zodiac: "Cancer", element: "Water", archetype: "The Victor" },
  8: { planet: "Sun", zodiac: "Leo", element: "Fire", archetype: "The Tamer" },
  9: { planet: "Mercury", zodiac: "Virgo", element: "Earth", archetype: "The Sage" },
  10: { planet: "Jupiter", zodiac: "Sagittarius", element: "Fire", archetype: "The Turning" },
  11: { planet: "Venus", zodiac: "Libra", element: "Air", archetype: "The Judge" },
  12: { planet: "Neptune", zodiac: "Pisces", element: "Water", archetype: "The Surrender" },
  13: { planet: "Pluto", zodiac: "Scorpio", element: "Water", archetype: "The Transformer" },
  14: { planet: "Jupiter", zodiac: "Sagittarius", element: "Fire", archetype: "The Alchemist" },
  15: { planet: "Saturn", zodiac: "Capricorn", element: "Earth", archetype: "The Shadow" },
  16: { planet: "Mars", zodiac: "Aries", element: "Fire", archetype: "The Awakening" },
  17: { planet: "Uranus", zodiac: "Aquarius", element: "Air", archetype: "The Hope" },
  18: { planet: "Neptune", zodiac: "Pisces", element: "Water", archetype: "The Dreamer" },
  19: { planet: "Sun", zodiac: "Leo", element: "Fire", archetype: "The Radiance" },
  20: { planet: "Pluto", zodiac: "Scorpio", element: "Water", archetype: "The Reckoning" },
  21: { planet: "Saturn", zodiac: "Capricorn", element: "Earth", archetype: "The Completion" },
};

export const COURT_RANK: Record<string, { label: string; index: number }> = {
  page: { label: "Page", index: 11 },
  knight: { label: "Knight", index: 12 },
  queen: { label: "Queen", index: 13 },
  king: { label: "King", index: 14 },
};

function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] ?? s[v] ?? s[0]);
}

function rankOf(card: TarotCard): string | null {
  const tail = card.id.split("-")[1];
  return tail in COURT_RANK ? tail : null;
}

export interface CardAstroAttribution {
  element: string;
  planet: string;
  zodiac: string;
  archetype: string;
  numberLabel: string;
}

export function getCardAstroAttribution(card: TarotCard): CardAstroAttribution {
  if (card.arcana === "major") {
    const m = MAJOR_ATTRIBUTION[card.number];
    return {
      element: m.element,
      planet: m.planet,
      zodiac: m.zodiac,
      archetype: m.archetype,
      numberLabel: `${card.number}: ${ordinal(card.number + 1)} card of the Major Arcana`,
    };
  }

  const suit = card.suit as string;
  const element = SUIT_ELEMENT[suit];
  const rank = rankOf(card);

  if (rank) {
    const court = COURT_RANK[rank];
    const signs = SUIT_SIGNS[suit];
    const zodiac =
      rank === "page" ? signs.join(", ") : signs[court.index - 12] ?? signs[0];
    return {
      element,
      planet: rank === "page" ? "Elemental (earth of the suit)" : "Elemental court",
      zodiac,
      archetype: court.label,
      numberLabel: `${court.label}: court card of the ${SUIT_LABEL[suit]}`,
    };
  }

  if (card.number === 1) {
    return {
      element,
      planet: "Elemental root",
      zodiac: SUIT_SIGNS[suit].join(", "),
      archetype: "The Root",
      numberLabel: `Ace: the root of ${element}`,
    };
  }

  const [planet, zodiac] = DECAN[suit][card.number];
  return {
    element,
    planet,
    zodiac,
    archetype: `The ${ordinal(card.number)} step`,
    numberLabel: `${card.number}: pip card of the ${SUIT_LABEL[suit]}`,
  };
}
