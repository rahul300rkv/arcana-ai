import type { TarotCard } from "./types";

export type YesNo = "yes" | "no" | "maybe";

export const YES_NO_LABEL: Record<YesNo, "Yes" | "No" | "Maybe"> = {
  yes: "Yes",
  no: "No",
  maybe: "Maybe",
};

/** Upright "Yes" cards in classical Yes/No tarot pulls. */
export const YES_IDS = new Set([
  "major-00",
  "major-01",
  "major-03",
  "major-04",
  "major-05",
  "major-06",
  "major-07",
  "major-08",
  "major-10",
  "major-14",
  "major-17",
  "major-19",
  "major-20",
  "major-21",
  "wands-ace",
  "wands-three",
  "wands-four",
  "wands-six",
  "wands-seven",
  "wands-eight",
  "wands-nine",
  "wands-knight",
  "cups-ace",
  "cups-two",
  "cups-three",
  "cups-six",
  "cups-nine",
  "cups-ten",
  "cups-page",
  "cups-knight",
  "cups-queen",
  "swords-ace",
  "swords-six",
  "pentacles-ace",
  "pentacles-three",
  "pentacles-six",
  "pentacles-eight",
  "pentacles-nine",
  "pentacles-ten",
]);

/** Upright "No" cards in classical Yes/No tarot pulls. */
export const NO_IDS = new Set([
  "major-12",
  "major-13",
  "major-15",
  "major-16",
  "major-18",
  "wands-five",
  "wands-ten",
  "cups-four",
  "cups-five",
  "cups-eight",
  "swords-three",
  "swords-five",
  "swords-seven",
  "swords-eight",
  "swords-nine",
  "swords-ten",
  "pentacles-five",
]);

/**
 * Reversed verdicts differ from naive upright inversion:
 * - Several "Yes" Major/Court/Ace cards turn "Maybe" (delayed or conditional) when reversed,
 *   while action/risk cards like The Fool, The Magician, or The Lovers reversed lean "No".
 * - Several oppressive "No" cards (The Devil, 8/9/10 of Swords, 5 of Pentacles) soften to "Maybe"
 *   when reversed because the restriction or peak crisis is lifting.
 */
const REVERSED_YES_OVERRIDES = new Set<string>([]);

const REVERSED_NO_OVERRIDES = new Set<string>([
  "major-00",
  "major-01",
  "major-02",
  "major-04",
  "major-05",
  "major-06",
  "major-07",
  "major-09",
  "major-10",
  "major-11",
  "major-12",
  "major-13",
  "major-16",
  "major-18",
  "wands-five",
  "wands-seven",
  "wands-nine",
  "wands-ten",
  "cups-five",
  "cups-seven",
  "cups-eight",
  "swords-two",
  "swords-three",
  "swords-five",
  "swords-seven",
  "pentacles-two",
  "pentacles-four",
]);

const REVERSED_MAYBE_OVERRIDES = new Set<string>([
  "major-03",
  "major-08",
  "major-14",
  "major-15",
  "major-17",
  "major-19",
  "major-20",
  "major-21",
  "swords-eight",
  "swords-nine",
  "swords-ten",
  "pentacles-five",
]);

export function getUprightYesNo(cardId: string): YesNo {
  if (YES_IDS.has(cardId)) return "yes";
  if (NO_IDS.has(cardId)) return "no";
  return "maybe";
}

export function getReversedYesNo(cardId: string): YesNo {
  if (REVERSED_YES_OVERRIDES.has(cardId)) return "yes";
  if (REVERSED_MAYBE_OVERRIDES.has(cardId)) return "maybe";
  if (REVERSED_NO_OVERRIDES.has(cardId)) return "no";
  const upright = getUprightYesNo(cardId);
  if (upright === "yes") return "maybe";
  return "no";
}

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getYesNoExplanation(card: TarotCard, reversed: boolean, verdict: YesNo): string {
  const focus = reversed ? card.reversedMeaning.toLowerCase() : card.uprightMeaning.toLowerCase();
  const variant = hashId(card.id) % 4;

  if (!reversed) {
    if (verdict === "yes") {
      const lines = [
        `${card.name} upright answers Yes, backed by ${focus}. Take decisive action while conditions remain aligned.`,
        `${card.name} upright points to Yes as ${focus} works in your favor. Keep your next step clear and proportionate.`,
        `${card.name} upright gives a solid Yes—themes of ${focus} support moving ahead rather than waiting on the sidelines.`,
        `${card.name} upright favors Yes, grounded in ${focus}. Follow through with honest intent to hold the gain.`,
      ];
      return lines[variant];
    }
    if (verdict === "no") {
      const lines = [
        `${card.name} upright answers No for now because ${focus} creates real resistance. Pause and resolve the friction before committing.`,
        `${card.name} upright leans No: ${focus} suggests pushing harder will backfire. Protect your energy until circumstances shift.`,
        `${card.name} upright points to No while ${focus} dominates the situation. Reassess your options before locking in a choice.`,
        `${card.name} upright signals No—${focus} warns against forcing an outcome that is not yet workable.`,
      ];
      return lines[variant];
    }
    const maybeLines = [
      `${card.name} upright is Maybe: ${focus} puts the result on timing and how you respond next.`,
      `${card.name} upright answers Maybe because ${focus} can tip either way depending on practical follow-through.`,
      `${card.name} upright points to Maybe—gather sharper facts around ${focus} before making a final call.`,
      `${card.name} upright leans Maybe: the themes of ${focus} ask for patience and one more check before deciding.`,
    ];
    return maybeLines[variant];
  }

  if (verdict === "yes") {
    const revYes = [
      `${card.name} reversed still leans Yes, though progress arrives quietly once ${focus} settles.`,
      `${card.name} reversed keeps the door open to Yes after a slower start tied to ${focus}.`,
      `${card.name} reversed favors Yes with patience—give ${focus} room to clear before expecting visible results.`,
      `${card.name} reversed answers a soft Yes; steady pacing handles the delays around ${focus}.`,
    ];
    return revYes[variant];
  }
  if (verdict === "no") {
    const revNo = [
      `${card.name} reversed answers No for now because ${focus} undermines your footing. Hold back until the situation stabilizes.`,
      `${card.name} reversed leans No—${focus} drains momentum and makes timing unreliable. Step back and reset your plan first.`,
      `${card.name} reversed points to No while ${focus} clouds judgment. Wait for firmer ground before re-asking or committing.`,
      `${card.name} reversed signals No right now: ${focus} tells you to conserve effort rather than forcing a yes.`,
    ];
    return revNo[variant];
  }
  const revMaybe = [
    `${card.name} reversed answers Maybe: pressure is shifting, yet ${focus} still needs attention before you move.`,
    `${card.name} reversed lands on Maybe—neither an open green light nor a closed door while ${focus} plays out.`,
    `${card.name} reversed signals Maybe because ${focus} slows clarity. Address the snag directly, then decide.`,
    `${card.name} reversed points to Maybe; wait until ${focus} stops distorting the picture before taking an irreversible step.`,
  ];
  return revMaybe[variant];
}
