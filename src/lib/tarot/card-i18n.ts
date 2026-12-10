import { useEffect, useSyncExternalStore } from "react";
import type { Language } from "@/lib/i18n";
import { cardMeaningTranslations } from "@/data/cards/deck-i18n";
import {
  ensureLocalizedQuickDeck,
  getLocalizedQuickCard,
  subscribeQuickDeck,
} from "@/locales/tarot-quick";
import type { TarotCard } from "./types";

export type CardMeaningTopic =
  | "upright"
  | "reversed"
  | "love"
  | "career"
  | "finance"
  | "spirituality";

export function useQuickDeck(lang: Language): boolean {
  const ready = useSyncExternalStore(
    subscribeQuickDeck,
    () => lang === "en" || getLocalizedQuickCard("major-00", lang) !== undefined,
    () => lang === "en" || getLocalizedQuickCard("major-00", lang) !== undefined,
  );

  useEffect(() => {
    if (lang !== "en" && !ready) {
      void ensureLocalizedQuickDeck(lang);
    }
  }, [lang, ready]);

  return ready;
}

export function getCardTopicMeaning(
  card: TarotCard,
  topic: CardMeaningTopic,
  lang: Language,
): string {
  if (lang !== "en") {
    const quick = getLocalizedQuickCard(card.id, lang);
    if (quick) {
      const value = quick[topic];
      if (value) return value;
    }
    if ((lang === "hi" || lang === "hinglish") && (topic === "upright" || topic === "reversed")) {
      const translation = cardMeaningTranslations[card.id]?.[lang];
      if (translation) return translation[topic];
    }
  }

  switch (topic) {
    case "upright":
      return card.uprightMeaning;
    case "reversed":
      return card.reversedMeaning;
    case "love":
      return card.loveMeaning;
    case "career":
      return card.careerMeaning;
    case "finance":
      return card.financeMeaning;
    case "spirituality":
      return card.spiritualityMeaning;
  }
}

export function getCardMeaning(card: TarotCard, reversed: boolean, lang: Language): string {
  return getCardTopicMeaning(card, reversed ? "reversed" : "upright", lang);
}

export function getCardKeywords(card: TarotCard, lang: Language): string[] {
  if (lang !== "en") {
    const quick = getLocalizedQuickCard(card.id, lang);
    if (quick?.keywords?.length) return quick.keywords;
  }
  return card.keywords;
}

