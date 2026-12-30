import type { LocaleCode } from "./types";
import { BHAGYANK_HUB_A } from "./bhagyank-hub-i18n-a";
import { BHAGYANK_HUB_B } from "./bhagyank-hub-i18n-b";
import { NAMANK_HUB_A } from "./namank-hub-i18n-a";
import { NAMANK_HUB_B } from "./namank-hub-i18n-b";

export interface HubNumberSummary {
  title: string;
  archetype: string;
  summary: string;
}

export interface BhagyankHubBody {
  whatIsParagraphs: [string, string, string];
  howCalcParagraphs: [string, string];
  example1Label: string;
  example1Date: string;
  example2Label: string;
  example2Date: string;
  noFurtherReduction: string;
  example3Label: string;
  example3Date: string;
  howToUseParagraphs: [string, string, string];
  meanings: Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 11 | 22 | 33, HubNumberSummary>;
}

export interface NamankHubBody {
  whatIsParagraphs: [string, string, string];
  howCalcParagraphs: [string, string];
  example1Label: string;
  example2Label: string;
  howToUseParagraphs: [string, string, string];
  meanings: Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, HubNumberSummary>;
}

const BHAGYANK_HUB_ALL: Partial<Record<LocaleCode, BhagyankHubBody>> = {
  ...BHAGYANK_HUB_A,
  ...BHAGYANK_HUB_B,
};

const NAMANK_HUB_ALL: Partial<Record<LocaleCode, NamankHubBody>> = {
  ...NAMANK_HUB_A,
  ...NAMANK_HUB_B,
};

export function getBhagyankHubBody(lang: LocaleCode): BhagyankHubBody | null {
  if (lang === "en") return null;
  return BHAGYANK_HUB_ALL[lang] ?? null;
}

export function getNamankHubBody(lang: LocaleCode): NamankHubBody | null {
  if (lang === "en") return null;
  return NAMANK_HUB_ALL[lang] ?? null;
}
