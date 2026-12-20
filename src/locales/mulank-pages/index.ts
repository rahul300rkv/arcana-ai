import type { MulankFaq } from "@/data/mulank";
import type { LocaleCode } from "../types";
import type { LocalizedMulankEntry, LocalizedMulankLocaleMap } from "./types";

export type { LocalizedMulankEntry, LocalizedMulankLocaleMap };

const LOADERS: Partial<Record<LocaleCode, () => Promise<LocalizedMulankLocaleMap>>> = {
  hinglish: () => import("./hinglish").then((m) => m.HINGLISH_MULANK_PAGES),
  bn: () => import("./bn").then((m) => m.BN_MULANK_PAGES),
  te: () => import("./te").then((m) => m.TE_MULANK_PAGES),
  mr: () => import("./mr").then((m) => m.MR_MULANK_PAGES),
  ta: () => import("./ta").then((m) => m.TA_MULANK_PAGES),
  gu: () => import("./gu").then((m) => m.GU_MULANK_PAGES),
  kn: () => import("./kn").then((m) => m.KN_MULANK_PAGES),
  ml: () => import("./ml").then((m) => m.ML_MULANK_PAGES),
  pa: () => import("./pa").then((m) => m.PA_MULANK_PAGES),
  or: () => import("./or").then((m) => m.OR_MULANK_PAGES),
  as: () => import("./as").then((m) => m.AS_MULANK_PAGES),
};

const cache = new Map<LocaleCode, LocalizedMulankLocaleMap>();

/**
 * Lazily loads the localized Mulank 1–9 body content map for a locale.
 * Returns `null` for English, Hindi (dedicated route), or locales queued in later batches.
 */
export async function loadLocalizedMulankMap(
  lang: LocaleCode,
): Promise<LocalizedMulankLocaleMap | null> {
  if (lang === "en" || lang === "hi") return null;
  const hit = cache.get(lang);
  if (hit) return hit;
  const loader = LOADERS[lang];
  if (!loader) return null;
  const map = await loader();
  cache.set(lang, map);
  return map;
}

export function countLocalizedMulankWords(
  entry: LocalizedMulankEntry,
  faqs: MulankFaq[],
): number {
  return [
    entry.hero,
    ...entry.meaning,
    ...entry.personality,
    ...entry.strengths,
    ...entry.weaknesses,
    ...entry.career,
    ...entry.careerPaths,
    ...entry.love,
    ...entry.health,
    ...entry.money,
    ...entry.remedies,
    ...Object.values(entry.compatibilityNotes),
    ...entry.journalPrompts,
    entry.affirmation,
    ...faqs.flatMap((f) => [f.question, f.answer]),
  ]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}
