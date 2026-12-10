import type { TarotLandingKey } from "@/data/tarot-landings";
import {
  LOVE_SECTIONS,
  ONE_CARD_SECTIONS,
  THREE_CARD_SECTIONS,
  type NonEnLocale,
  type SpreadParagraphMap,
} from "./spreads-content/sections-1";
import { CAREER_SECTIONS, YES_NO_SECTIONS } from "./spreads-content/sections-2";

export { LANDING_FAQS_BY_KEY } from "./spreads-content/faqs";
export {
  LIFE_PATH_CAREERS_BY_LANG,
  RELATED_CARD_SUBTITLES,
  RELATED_LINK_BLURBS,
  type LifePathCareerRow,
} from "./spreads-content/links-and-careers";
export { SAMPLE_PULL_BY_KEY } from "./spreads-content/sample-pulls";

export const LANDING_SECTIONS_BY_KEY: Partial<
  Record<Exclude<TarotLandingKey, "celtic-cross">, SpreadParagraphMap>
> = {
  "one-card": ONE_CARD_SECTIONS,
  "three-card": THREE_CARD_SECTIONS,
  love: LOVE_SECTIONS,
  "yes-no": YES_NO_SECTIONS,
  career: CAREER_SECTIONS,
};

export type { NonEnLocale };
