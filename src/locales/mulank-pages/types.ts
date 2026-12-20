import type { MulankFaq } from "@/data/mulank";

/**
 * Fully localized body content for a single `/<lang>/numerology/mulank-N` page.
 * Fields omitted only if handled by shared lookup helpers (`planet`, `element`,
 * `luckyColours`, `luckyDays`, `tarotCard`, `faqs` fallback).
 */
export interface LocalizedMulankEntry {
  archetype: string;
  hero: string;
  deity: string;
  direction: string;
  gemstone: string;
  meaning: string[];
  personality: string[];
  strengths: string[];
  weaknesses: string[];
  career: string[];
  careerPaths: string[];
  love: string[];
  health: string[];
  money: string[];
  remedies: string[];
  /** Compatibility note keyed by the partner Mulank number (1–9). */
  compatibilityNotes: Record<number, string>;
  famous: string[];
  affirmation: string;
  journalPrompts: string[];
  faqs?: MulankFaq[];
}

export type LocalizedMulankLocaleMap = Record<number, LocalizedMulankEntry>;
