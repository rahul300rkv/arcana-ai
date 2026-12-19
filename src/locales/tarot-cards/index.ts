import { useEffect, useSyncExternalStore } from "react";
import type { LocaleCode } from "../types";
import type { TarotPage } from "@/data/tarot";
import { getCardById } from "@/lib/tarot/engine";
import { ensureLocalizedQuickDeck, getLocalizedQuickCard } from "../tarot-quick";
import type { CardDeepMap, LocalizedTarotCopy } from "./types";
import { composeLocalizedTarotCopy, countLocalizedTarotWords } from "./compose";

export { countLocalizedTarotWords };

const DEEP_CACHE = new Map<LocaleCode, CardDeepMap>();
const DEEP_INFLIGHT = new Map<LocaleCode, Promise<CardDeepMap | null>>();
const deepListeners = new Set<() => void>();

function notifyDeepListeners() {
  deepListeners.forEach((cb) => cb());
}

export function subscribeTarotCards(cb: () => void): () => void {
  deepListeners.add(cb);
  return () => deepListeners.delete(cb);
}

async function importTarotCardsLocale(lang: LocaleCode): Promise<CardDeepMap | null> {
  switch (lang) {
    case "hi":
      return (await import("./hi")).CARD_DEEP;
    case "hinglish":
      return (await import("./hinglish")).CARD_DEEP;
    case "bn":
      return (await import("./bn")).CARD_DEEP;
    case "te":
      return (await import("./te")).CARD_DEEP;
    case "mr":
      return (await import("./mr")).CARD_DEEP;
    case "ta":
      return (await import("./ta")).CARD_DEEP;
    case "gu":
      return (await import("./gu")).CARD_DEEP;
    case "kn":
      return (await import("./kn")).CARD_DEEP;
    case "ml":
      return (await import("./ml")).CARD_DEEP;
    case "pa":
      return (await import("./pa")).CARD_DEEP;
    case "or":
      return (await import("./or")).CARD_DEEP;
    case "as":
      return (await import("./as")).CARD_DEEP;
    default:
      return null;
  }
}

export async function ensureLocalizedTarotCards(lang: LocaleCode): Promise<CardDeepMap | null> {
  if (lang === "en") return null;
  const cached = DEEP_CACHE.get(lang);
  if (cached) return cached;
  let pending = DEEP_INFLIGHT.get(lang);
  if (!pending) {
    pending = Promise.all([ensureLocalizedQuickDeck(lang), importTarotCardsLocale(lang)])
      .then(([, mod]) => {
        if (mod) {
          DEEP_CACHE.set(lang, mod);
          notifyDeepListeners();
        }
        return mod;
      })
      .finally(() => {
        DEEP_INFLIGHT.delete(lang);
      });
    DEEP_INFLIGHT.set(lang, pending);
  }
  return pending;
}

export function useLocalizedTarotCards(lang: LocaleCode): boolean {
  const ready = useSyncExternalStore(
    subscribeTarotCards,
    () => lang === "en" || DEEP_CACHE.has(lang),
    () => lang === "en" || DEEP_CACHE.has(lang),
  );

  useEffect(() => {
    if (lang !== "en" && !ready) {
      void ensureLocalizedTarotCards(lang);
    }
  }, [lang, ready]);

  return ready;
}

export function getLocalizedTarotCopy(
  page: TarotPage,
  lang: LocaleCode,
): LocalizedTarotCopy | undefined {
  if (lang === "en") return undefined;
  const card = getCardById(page.id);
  if (!card) return undefined;
  const deep = DEEP_CACHE.get(lang)?.[page.id];
  const quick = getLocalizedQuickCard(page.id, lang);
  return composeLocalizedTarotCopy(page, card, lang, quick, deep);
}
