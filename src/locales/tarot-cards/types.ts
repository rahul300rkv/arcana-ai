export interface CardDeepSeed {
  arch: string;
  scene: string;
  essence: string;
  health: string;
  advice: [string, string];
  prompts: [string, string];
  meditation: string;
  affirmation: string;
}

export type CardDeepMap = Record<string, CardDeepSeed>;

export interface LocalizedTarotCopy {
  intro: string;
  numberLabel: string;
  archetype: string;
  uprightKeywords: string[];
  reversedKeywords: string[];
  cardOfTheDay: {
    energy: string;
    leanInto: string;
    watchOutFor: string;
  };
  overview: string[];
  upright: string[];
  reversed: string[];
  outcomeUpright: string;
  outcomeReversed: string;
  timeline: { label: "Past" | "Present" | "Future"; text: string }[];
  love: string[];
  career: string[];
  finance: string[];
  health: string[];
  spiritual: string[];
  yesNoText: string;
  yesNoReversedText: string;
  advice: string[];
  journalPrompts: string[];
  meditation: string;
  affirmation: string;
}
