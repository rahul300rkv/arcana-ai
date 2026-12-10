import type { LocaleCode } from "../types";

export interface QuickCardTranslation {
  keywords: string[];
  upright: string;
  reversed: string;
  love: string;
  career: string;
  finance: string;
  spirituality: string;
}

export type QuickDeckMap = Record<string, QuickCardTranslation>;

const QUICK_CACHE = new Map<LocaleCode, QuickDeckMap>();
const QUICK_INFLIGHT = new Map<LocaleCode, Promise<QuickDeckMap | null>>();
const quickListeners = new Set<() => void>();

function notifyQuickListeners() {
  quickListeners.forEach((cb) => cb());
}

export function subscribeQuickDeck(cb: () => void): () => void {
  quickListeners.add(cb);
  return () => quickListeners.delete(cb);
}

async function importQuickLocale(lang: LocaleCode): Promise<QuickDeckMap | null> {
  switch (lang) {
    case "hi":
      return (await import("./hi")).QUICK_DECK;
    case "hinglish":
      return (await import("./hinglish")).QUICK_DECK;
    case "bn":
      return (await import("./bn")).QUICK_DECK;
    case "te":
      return (await import("./te")).QUICK_DECK;
    case "mr":
      return (await import("./mr")).QUICK_DECK;
    case "ta":
      return (await import("./ta")).QUICK_DECK;
    case "gu":
      return (await import("./gu")).QUICK_DECK;
    case "kn":
      return (await import("./kn")).QUICK_DECK;
    case "ml":
      return (await import("./ml")).QUICK_DECK;
    case "pa":
      return (await import("./pa")).QUICK_DECK;
    case "or":
      return (await import("./or")).QUICK_DECK;
    case "as":
      return (await import("./as")).QUICK_DECK;
    default:
      return null;
  }
}

export async function ensureLocalizedQuickDeck(lang: LocaleCode): Promise<QuickDeckMap | null> {
  if (lang === "en") return null;
  const cached = QUICK_CACHE.get(lang);
  if (cached) return cached;
  let pending = QUICK_INFLIGHT.get(lang);
  if (!pending) {
    pending = importQuickLocale(lang)
      .then((mod) => {
        if (mod) {
          QUICK_CACHE.set(lang, mod);
          notifyQuickListeners();
        }
        return mod;
      })
      .finally(() => {
        QUICK_INFLIGHT.delete(lang);
      });
    QUICK_INFLIGHT.set(lang, pending);
  }
  return pending;
}

export function getLocalizedQuickCard(
  cardId: string,
  lang: LocaleCode,
): QuickCardTranslation | undefined {
  if (lang === "en") return undefined;
  return QUICK_CACHE.get(lang)?.[cardId];
}
