import type { ComponentType } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { t } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/language";
import { buildContentJsonLd, buildContentMeta, buildPageJsonLd } from "@/lib/content-seo";
import { SITE_URL } from "@/lib/site";
import { getAllHreflangLinks, getLocaleByPrefix, localizePath } from "@/locales";
import type { LocaleCode } from "@/locales/types";
import {
  BREADCRUMB_LABELS,
  getLocalizedCardSeo,
  getLocalizedComboSeo,
  getLocalizedNumerologySeo,
  getLocalizedStaticSeo,
} from "@/locales/pages-seo";
import {
  getLocalizedArcana,
  getLocalizedCardName,
  getLocalizedCardNameBySlug,
  getLocalizedElement,
  getLocalizedPlanet,
  getLocalizedSuit,
} from "@/locales/card-terms";
import {
  getLocalizedCompatHubContent,
  getLocalizedMulankBhagyankPair,
} from "@/locales/mulank-pairs-i18n";
import { buildMulankPairExtras, countMulankPairWords } from "@/locales/mulank-pair-extras-i18n";
import {
  getLocalizedBhagyankHubFaqs,
  getLocalizedMulankFaqs,
  getLocalizedNamankHubFaqs,
  getLocalizedNumerologyFaqs,
  getLocalizedTarotCardFaqs,
  getLocalizedTarotComboFaqs,
  getLocalizedYesNoFaqs,
} from "@/locales/faqs-i18n";
import { ensureLocalizedQuickDeck } from "@/locales/tarot-quick";
import {
  countLocalizedTarotWords,
  ensureLocalizedTarotCards,
  getLocalizedTarotCopy,
} from "@/locales/tarot-cards";
import { countLocalizedMulankWords, loadLocalizedMulankMap } from "@/locales/mulank-pages";
import { buildMergedMulankFaqs, estimateMulankReferenceWordBonus } from "@/data/mulank-reference";
import type { SpreadId } from "@/lib/tarot/types";

const VALID_SPREADS = new Set<string>([
  "single",
  "three-card",
  "love",
  "career",
  "money",
  "decision",
  "celtic-cross",
  "year-ahead",
]);

const WEB_APP_STATIC_SUBS = new Set<string>([
  "bhagyank-calculator",
  "namank-calculator",
  "loshu-grid-calculator",
  "yes-no-tarot",
  "tarot/yes-no",
  "career-tarot-reading",
  "tarot/career",
  "tarot/one-card",
  "tarot/three-card",
  "tarot/love",
  "tarot/celtic-cross",
  "tarot/combinations",
  "numerology/compatibility",
  "reading/question",
]);

const NOINDEX_SUBS = new Set<string>([
  "dashboard",
  "journal",
  "profile",
  "settings",
  "reading/question",
  "reading/shuffle",
  "reading/reveal",
  "reading/result",
]);

const ALIAS_CANONICAL_MAP: Record<string, string> = {
  "tarot/yes-no": "yes-no-tarot",
  "tarot/career": "career-tarot-reading",
  "guide/major-arcana-meanings": "major-arcana-tarot-cards-meanings",
  "guide/reversed-tarot-cards": "what-do-reversed-tarot-cards-mean",
};

const STATIC_SCREEN_SEO: Record<
  string,
  { title: string; description: string; keywords: string[]; section?: string }
> = {
  privacy: {
    title: "Privacy Policy | AstroFree",
    description:
      "How AstroFree collects, uses, and protects your data, including our use of cookies and advertising.",
    keywords: ["astrofree privacy policy", "tarot app data privacy", "local storage tarot journal"],
    section: "Legal",
  },
  terms: {
    title: "Terms of Use | AstroFree",
    description:
      "Terms governing the use of AstroFree's tarot readings, numerology calculators, and interpretive guides.",
    keywords: ["astrofree terms of service", "tarot reading terms of use"],
    section: "Legal",
  },
  disclaimer: {
    title: "Disclaimer | AstroFree",
    description:
      "AstroFree offers reflective tarot and Vedic numerology readings for self-discovery, not professional medical, legal, or financial advice.",
    keywords: ["astrofree disclaimer", "tarot reading reflective guidance disclaimer"],
    section: "Legal",
  },
  "editorial-policy": {
    title: "Editorial Policy & Interpretive Methodology | AstroFree",
    description:
      "How AstroFree researches, writes, and maintains 78 tarot card meanings, spreads, and Vedic numerology (Ank Shastra) guides.",
    keywords: ["astrofree editorial policy", "tarot research methodology", "ank shastra sources"],
    section: "Editorial",
  },
  "cookie-policy": {
    title: "Cookie Policy | AstroFree",
    description:
      "Details about browser storage, cookies, and ad preferences used on AstroFree.",
    keywords: ["astrofree cookie policy", "tarot app browser storage"],
    section: "Legal",
  },
  contact: {
    title: "Contact AstroFree",
    description:
      "Get in touch with the AstroFree team for feedback, partnerships, corrections, or privacy inquiries.",
    keywords: ["contact astrofree", "astrofree support"],
  },
  dashboard: {
    title: "Dashboard | AstroFree",
    description: "Your personal AstroFree tarot reading dashboard, daily card, and reading streaks.",
    keywords: ["astrofree dashboard", "daily tarot card draw"],
  },
  journal: {
    title: "Tarot Journal | AstroFree",
    description: "Review your saved tarot readings and personal card reflections in one private journal.",
    keywords: ["tarot journal", "saved tarot readings"],
  },
  profile: {
    title: "Profile | AstroFree",
    description: "Manage your AstroFree profile and reading history.",
    keywords: ["astrofree profile"],
  },
  settings: {
    title: "Settings | AstroFree",
    description: "Customize your language, notifications, and privacy preferences on AstroFree.",
    keywords: ["astrofree settings", "tarot language selector"],
  },
  "bhagyank-calculator": {
    title: "Bhagyank Calculator: Destiny Number & Life Path | AstroFree",
    description:
      "Calculate your Bhagyank (Destiny Number) from your full date of birth and discover your ruling planet, strengths, and career path.",
    keywords: ["bhagyank calculator", "destiny number calculator", "life path number vedic", "ank shastra"],
    section: "Numerology",
  },
  "namank-calculator": {
    title: "Free Namank Calculator: Name Number by DOB | AstroFree",
    description:
      "Free Namank calculator: see how to calculate Namank step-by-step using the Chaldean alphabet chart (A–Z) and check Name × Date of Birth harmony.",
    keywords: [
      "namank calculator",
      "how to calculate namank",
      "chaldean name numerology calculator",
      "name number calculator by date of birth",
      "name number compatibility",
    ],
    section: "Numerology",
  },
  "loshu-grid-calculator": {
    title: "Free Lo Shu Grid Calculator by Date of Birth (Kua & Raj Yoga) | AstroFree",
    description:
      "Free Lo Shu Grid calculator by date of birth: generate your 3x3 chart (4-9-2 / 3-5-7 / 8-1-6), Mulank, Bhagyank, Kua number, Golden & Silver Raj Yoga & Vedic remedies.",
    keywords: ["lo shu grid calculator", "kua number calculator", "golden raj yoga 456", "lo shu remedies"],
    section: "Numerology",
  },
  "yes-no-tarot": {
    title: "Yes or No Tarot Reading — Instant Free Answer | AstroFree",
    description:
      "Get a free tarot yes or no reading: pull an instant card or 3-card spread for Yes, No, or Maybe answers with astrology insight—no signup.",
    keywords: [
      "tarot yes or no",
      "tarot card reading yes or no",
      "tarot card yes or no",
      "tarot yes no",
      "tarot reading yes or no",
      "free yes or no tarot reading online",
      "astrology yes or no",
    ],
    section: "Tarot Spreads",
  },
  "tarot/yes-no": {
    title: "Yes or No Tarot Reading — Instant Free Answer | AstroFree",
    description:
      "Get a free tarot yes or no reading: pull an instant card or 3-card spread for Yes, No, or Maybe answers with astrology insight—no signup.",
    keywords: [
      "tarot yes or no",
      "tarot card reading yes or no",
      "tarot card yes or no",
      "tarot yes no",
      "tarot reading yes or no",
      "free yes or no tarot reading online",
      "astrology yes or no",
    ],
    section: "Tarot Spreads",
  },
  "career-tarot-reading": {
    title: "Free Career Tarot Reading & Work Guidance | AstroFree",
    description:
      "Draw a 3-card Career Tarot spread for guidance on job changes, promotions, finances, and vocational purpose.",
    keywords: ["career tarot reading", "job tarot spread", "free career tarot"],
    section: "Tarot Spreads",
  },
  "tarot/career": {
    title: "Free Career Tarot Reading & Work Guidance | AstroFree",
    description:
      "Draw a 3-card Career Tarot spread for guidance on job changes, promotions, finances, and vocational purpose.",
    keywords: ["career tarot reading", "job tarot spread", "free career tarot"],
    section: "Tarot Spreads",
  },
  "major-arcana-tarot-cards-meanings": {
    title: "All 22 Major Arcana Tarot Cards Meanings (0–21) | AstroFree",
    description:
      "Complete guide to all 22 Major Arcana tarot cards from The Fool (0) to The World (21), including upright, reversed, love & Yes/No meanings.",
    keywords: ["22 major arcana cards", "tarot cards major arcana", "major arcana tarot cards meanings", "fools journey tarot"],
    section: "Tarot Guides",
  },
  "guide/major-arcana-meanings": {
    title: "All 22 Major Arcana Tarot Cards Meanings (0–21) | AstroFree",
    description:
      "Complete guide to all 22 Major Arcana tarot cards from The Fool (0) to The World (21), including upright, reversed, love & Yes/No meanings.",
    keywords: ["22 major arcana cards", "tarot cards major arcana", "major arcana tarot cards meanings", "fools journey tarot"],
    section: "Tarot Guides",
  },
  "what-do-reversed-tarot-cards-mean": {
    title: "What Do Reversed Tarot Cards Mean? Complete Guide | AstroFree",
    description:
      "Learn how to interpret reversed tarot cards clearly across love, career, and yes/no readings without fear.",
    keywords: ["reversed tarot cards meaning", "upside down tarot card meanings", "how to read reversals"],
    section: "Tarot Guides",
  },
  "guide/reversed-tarot-cards": {
    title: "What Do Reversed Tarot Cards Mean? Complete Guide | AstroFree",
    description:
      "Learn how to interpret reversed tarot cards clearly across love, career, and yes/no readings without fear.",
    keywords: ["reversed tarot cards meaning", "upside down tarot card meanings", "how to read reversals"],
    section: "Tarot Guides",
  },
  "tarot/one-card": {
    title: "Free One Card Tarot Reading (1-Card Daily Pull) | AstroFree",
    description:
      "Draw a free 1 card tarot reading (one-card daily pull) for focused, AI-guided clarity, daily check-ins, yes/no guidance, or reflection.",
    keywords: ["one card tarot reading", "1 card tarot", "1 card tarot reading", "single card tarot pull", "card of the day reading"],
    section: "Tarot Spreads",
  },
  "tarot/three-card": {
    title: "Free 3 Card Tarot Reading: Past, Present, Future | AstroFree",
    description:
      "Free 3 card tarot reading online: draw Past, Present & Future or Situation, Challenge & Advice cards for instant clarity and love or career guidance.",
    keywords: ["free 3 card tarot reading", "three card tarot reading", "past present future tarot spread", "situation challenge advice tarot", "3 card tarot"],
    section: "Tarot Spreads",
  },
  "tarot/love": {
    title: "Free Love & Relationship Tarot Reading Online | AstroFree",
    description:
      "Free tarot for love and relationships: draw 4 cards for mutual feelings, future of your relationship & emotional clarity—100% free, no signup.",
    keywords: [
      "tarot for love and relationships",
      "future of relationship tarot spread free",
      "free love tarot reading",
      "free relationship tarot",
      "love tarot reading",
    ],
    section: "Tarot Spreads",
  },
  "tarot/celtic-cross": {
    title: "Free Celtic Cross Tarot Reading (10-Card) | AstroFree",
    description:
      "Get a free, instant 10-card Celtic Cross tarot reading online. Draw your cards now for deep AI-guided insights into love, career, and your future path.",
    keywords: ["celtic cross tarot reading", "10 card tarot spread", "free celtic cross reading"],
    section: "Tarot Spreads",
  },
  "tarot/combinations": {
    title: "Tarot Card Combinations Meanings Library | AstroFree",
    description:
      "Explore powerful 2-card tarot combinations and interactive card pairing synthesis for love, career, and decisions.",
    keywords: ["tarot card combinations", "tarot pair meanings", "two card tarot synthesis"],
    section: "Tarot",
  },
  "numerology/compatibility": {
    title: "Best Mulank & Bhagyank Combinations (81 Pairs) | AstroFree",
    description:
      "Explore the best Mulank and Bhagyank combinations (1×3, 1×9, 3×6, 5×6, 4×5, 2×7) plus an interactive compatibility matrix for all 81 Vedic pairs.",
    keywords: [
      "best mulank and bhagyank combination",
      "mulank bhagyank compatibility",
      "81 numerology combinations",
      "vedic compatibility chart",
    ],
    section: "Numerology",
  },
  "numerology/bhagyank": {
    title: "Bhagyank (Destiny Number) Guide 1–9 | AstroFree",
    description:
      "Complete Vedic numerology guide to Bhagyank numbers 1 through 9, calculation formula, and life path meanings.",
    keywords: ["bhagyank guide", "destiny number 1 to 9 meanings", "vedic bhagyank"],
    section: "Numerology",
  },
  "numerology/namank": {
    title: "Namank (Name Number) Guide & Chaldean Chart | AstroFree",
    description:
      "Learn how Namank works in Chaldean and Vedic numerology, letter values, and name-number harmony.",
    keywords: ["namank guide", "chaldean alphabet numerology chart", "name number meaning"],
    section: "Numerology",
  },
  "reading/question": {
    title: "Ask Your Question | Free Tarot Reading | AstroFree",
    description: "Set your intention and choose a spread for your free AI-guided tarot reading.",
    keywords: ["ask tarot question", "ai tarot reading"],
  },
  "reading/shuffle": {
    title: "Shuffle & Draw Cards | AstroFree",
    description: "Shuffle the 78-card deck and draw your cards intuitively.",
    keywords: ["shuffle tarot cards", "draw tarot cards"],
  },
  "reading/reveal": {
    title: "Reveal Your Tarot Cards | AstroFree",
    description: "Flip your drawn tarot cards and uncover upright or reversed insights.",
    keywords: ["reveal tarot cards"],
  },
  "reading/result": {
    title: "Your Tarot Reading Interpretation | AstroFree",
    description: "Read your full AI-guided tarot reading synthesis and save it to your journal.",
    keywords: ["tarot reading interpretation"],
  },
  "guide/celtic-cross-guide": {
    title: "Celtic Cross Tarot Spread Guide (All 10 Positions) | AstroFree",
    description:
      "Step-by-step guide to reading every position in the classic 10-card Celtic Cross tarot spread.",
    keywords: ["celtic cross guide", "10 card tarot positions", "how to read celtic cross"],
    section: "Tarot Guides",
  },
  "guide/mulank-vs-bhagyank": {
    title: "What Is Mulank & Bhagyank? How to Calculate | AstroFree",
    description:
      "What is Mulank and Bhagyank? Learn how to calculate both numbers from your birth date with a free calculator, formulas, examples & 1–9 Navagraha traits.",
    keywords: [
      "what is mulank and bhagyank",
      "how to calculate bhagyank and mulank",
      "how to calculate mulank and bhagyank",
      "what is bhagyank and mulank",
      "mulank or bhagyank kya hota hai",
    ],
    section: "Numerology Guides",
  },
  "guide/numerology": {
    title: "Vedic Numerology (Ank Shastra) Complete Guide | AstroFree",
    description:
      "Learn Mulank, Bhagyank, Namank, Personal Year cycles, and how Vedic numbers map to tarot archetypes.",
    keywords: ["vedic numerology guide", "ank shastra complete guide", "mulank bhagyank namank"],
    section: "Numerology Guides",
  },
  "guide/tarot-card-meanings": {
    title: "Tarot Card Meanings Quick Reference Guide | AstroFree",
    description:
      "Fast reference guide to all 78 Major and Minor Arcana tarot cards, upright and reversed.",
    keywords: ["tarot card meanings cheat sheet", "78 tarot cards quick reference"],
    section: "Tarot Guides",
  },
  "guide/tarot-for-beginners": {
    title: "Tarot for Beginners: How to Read Tarot Cards | AstroFree",
    description:
      "A clear, practical beginner's guide to tarot structure, suits, reversals, and reading for yourself.",
    keywords: ["tarot for beginners", "how to read tarot cards", "beginner tarot guide"],
    section: "Tarot Guides",
  },
  "guide/tarot-spreads": {
    title: "Best Tarot Spreads & Layouts Guide | AstroFree",
    description:
      "Compare 1-card, 3-card, love, career, and 10-card Celtic Cross tarot spreads and when to use each.",
    keywords: ["best tarot spreads", "tarot card layouts guide", "how to choose a tarot spread"],
    section: "Tarot Guides",
  },
};

const STATIC_SCREEN_LOADERS: Record<string, () => Promise<ComponentType<any>>> = {
  privacy: () => import("@/screens/PrivacyScreen").then((m) => m.PrivacyScreen),
  terms: () => import("@/screens/TermsScreen").then((m) => m.TermsScreen),
  disclaimer: () => import("@/screens/DisclaimerScreen").then((m) => m.DisclaimerScreen),
  "editorial-policy": () =>
    import("@/screens/EditorialPolicyScreen").then((m) => m.EditorialPolicyScreen),
  "cookie-policy": () =>
    import("@/screens/CookiePolicyScreen").then((m) => m.CookiePolicyScreen),
  contact: () => import("@/screens/ContactScreen").then((m) => m.ContactScreen),
  dashboard: () => import("@/screens/DashboardScreen").then((m) => m.DashboardScreen),
  journal: () => import("@/screens/JournalScreen").then((m) => m.JournalScreen),
  profile: () => import("@/screens/ProfileScreen").then((m) => m.ProfileScreen),
  settings: () => import("@/screens/SettingsScreen").then((m) => m.SettingsScreen),
  "bhagyank-calculator": () =>
    import("@/screens/BhagyankCalculatorScreen").then((m) => m.BhagyankCalculatorScreen),
  "namank-calculator": () =>
    import("@/screens/NamankCalculatorScreen").then((m) => m.NamankCalculatorScreen),
  "loshu-grid-calculator": () =>
    import("@/screens/LoShuCalculatorScreen").then((m) => m.LoShuCalculatorScreen),
  "yes-no-tarot": () =>
    import("@/screens/TarotLandingScreens").then((m) => m.YesNoReadingScreen),
  "tarot/yes-no": () =>
    import("@/screens/TarotLandingScreens").then((m) => m.YesNoReadingScreen),
  "career-tarot-reading": () =>
    import("@/screens/TarotLandingScreens").then((m) => m.CareerReadingScreen),
  "tarot/career": () =>
    import("@/screens/TarotLandingScreens").then((m) => m.CareerReadingScreen),
  "major-arcana-tarot-cards-meanings": () =>
    import("@/screens/guides/GuideMajorArcanaMeaningsScreen").then(
      (m) => m.GuideMajorArcanaMeaningsScreen,
    ),
  "guide/major-arcana-meanings": () =>
    import("@/screens/guides/GuideMajorArcanaMeaningsScreen").then(
      (m) => m.GuideMajorArcanaMeaningsScreen,
    ),
  "what-do-reversed-tarot-cards-mean": () =>
    import("@/screens/guides/GuideReversedTarotCardsScreen").then(
      (m) => m.GuideReversedTarotCardsScreen,
    ),
  "guide/reversed-tarot-cards": () =>
    import("@/screens/guides/GuideReversedTarotCardsScreen").then(
      (m) => m.GuideReversedTarotCardsScreen,
    ),
  "tarot/one-card": () =>
    import("@/screens/TarotLandingScreens").then((m) => m.OneCardReadingScreen),
  "tarot/three-card": () =>
    import("@/screens/TarotLandingScreens").then((m) => m.ThreeCardReadingScreen),
  "tarot/love": () =>
    import("@/screens/TarotLandingScreens").then((m) => m.LoveReadingScreen),
  "tarot/celtic-cross": () =>
    import("@/screens/TarotLandingScreens").then((m) => m.CelticCrossReadingScreen),
  "tarot/combinations": () =>
    import("@/screens/TarotCombinationsHubScreen").then((m) => m.TarotCombinationsHubScreen),
  "numerology/compatibility": () =>
    import("@/screens/MulankCompatibilityHubScreen").then(
      (m) => m.MulankCompatibilityHubScreen,
    ),
  "numerology/bhagyank": () =>
    import("@/screens/BhagyankHubScreen").then((m) => m.BhagyankHubScreen),
  "numerology/namank": () =>
    import("@/screens/NamankHubScreen").then((m) => m.NamankHubScreen),
  "reading/question": () =>
    import("@/screens/ReadingQuestionScreen").then((m) => m.ReadingQuestionScreen),
  "reading/shuffle": () =>
    import("@/screens/ReadingShuffleScreen").then((m) => m.ReadingShuffleScreen),
  "reading/reveal": () =>
    import("@/screens/ReadingRevealScreen").then((m) => m.ReadingRevealScreen),
  "reading/result": () =>
    import("@/screens/ReadingResultScreen").then((m) => m.ReadingResultScreen),
  "guide/celtic-cross-guide": () =>
    import("@/screens/guides/GuideCelticCrossScreen").then((m) => m.GuideCelticCrossScreen),
  "guide/mulank-vs-bhagyank": () =>
    import("@/screens/guides/GuideMulankVsBhagyankScreen").then(
      (m) => m.GuideMulankVsBhagyankScreen,
    ),
  "guide/numerology": () =>
    import("@/screens/guides/GuideNumerologyScreen").then((m) => m.GuideNumerologyScreen),
  "guide/tarot-card-meanings": () =>
    import("@/screens/guides/GuideTarotCardMeaningsScreen").then(
      (m) => m.GuideTarotCardMeaningsScreen,
    ),
  "guide/tarot-for-beginners": () =>
    import("@/screens/guides/GuideTarotForBeginnersScreen").then(
      (m) => m.GuideTarotForBeginnersScreen,
    ),
  "guide/tarot-spreads": () =>
    import("@/screens/guides/GuideTarotSpreadsScreen").then((m) => m.GuideTarotSpreadsScreen),
};

const screenCache = new Map<string, ComponentType<any>>();

async function loadScreen(key: string, loaderFn: () => Promise<ComponentType<any>>) {
  if (!screenCache.has(key)) {
    const Comp = await loaderFn();
    screenCache.set(key, Comp);
  }
}

function normalizeSplat(raw: string | undefined): string {
  return (raw ?? "").replace(/^\/+|\/+$/g, "");
}

function clampMetaDesc(raw: string, max = 158): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sub = clean.slice(0, max);
  const lastPeriod = Math.max(sub.lastIndexOf(". "), sub.lastIndexOf("। "));
  if (lastPeriod >= 105) {
    return sub.slice(0, lastPeriod + 1).trim();
  }
  const lastSpace = sub.lastIndexOf(" ");
  const cut = (lastSpace >= 95 ? sub.slice(0, lastSpace) : sub.slice(0, max - 1)).replace(/[,;:\-—\s]+$/, "");
  return `${cut}…`;
}

function getAppOrLegalSeo(sub: string, lang: LocaleCode) {
  const tag = lang === "hinglish" ? " (Hinglish)" : "";
  switch (sub) {
    case "privacy":
      return {
        title: `${t("lfooter.w6", lang)}${tag} | AstroFree`,
        description: clampMetaDesc(t("privacy.infoBody", lang)),
        section: t("lfooter.w6", lang),
        crumbTitle: t("lfooter.w6", lang),
      };
    case "terms":
      return {
        title: `${t("lfooter.w7", lang)}${tag} | AstroFree`,
        description: clampMetaDesc(t("terms.entertainmentBody", lang)),
        section: t("lfooter.w7", lang),
        crumbTitle: t("lfooter.w7", lang),
      };
    case "disclaimer":
      return {
        title: `${lang === "mr" ? "अस्वीकरण व मर्यादा" : t("disclaimer.title", lang)}${tag} | AstroFree`,
        description: clampMetaDesc(t("disclaimer.s1Body", lang)),
        section: t("disclaimer.title", lang),
        crumbTitle: t("disclaimer.title", lang),
      };
    case "editorial-policy":
      return {
        title: `${t("editorial.title", lang)}${tag} | AstroFree`,
        description: clampMetaDesc(t("editorial.s1Body", lang)),
        section: t("editorial.title", lang),
        crumbTitle: t("editorial.title", lang),
      };
    case "cookie-policy":
      return {
        title: `${lang === "as" ? "কুকি নীতি ও তথ্য" : t("cookies.title", lang)}${tag} | AstroFree`,
        description: clampMetaDesc(t("cookies.s1Body", lang)),
        section: t("cookies.title", lang),
        crumbTitle: t("cookies.title", lang),
      };
    case "contact": {
      const label = `${t("contact.title1", lang)} ${t("contact.title2", lang)}`.trim();
      const fullTitle = `${label} | AstroFree`;
      return {
        title: fullTitle.length < 25 ? `${t("contact.crumb", lang)} — ${label} | AstroFree` : fullTitle,
        description: clampMetaDesc(t("contact.sub", lang)),
        crumbTitle: t("contact.crumb", lang),
      };
    }
    case "dashboard":
      return {
        title: `${t("nav.dashboard", lang)} | AstroFree`,
        description: t("dashboard.subtitle", lang),
        crumbTitle: t("nav.dashboard", lang),
      };
    case "journal":
      return {
        title: `${t("nav.journal", lang)} | AstroFree`,
        description: t("journal.sub", lang),
        crumbTitle: t("nav.journal", lang),
      };
    case "profile":
      return {
        title: `${t("nav.profile", lang)} | AstroFree`,
        description: t("profile.localNote", lang),
        crumbTitle: t("nav.profile", lang),
      };
    case "settings":
      return {
        title: `${t("settings.title", lang)} | AstroFree`,
        description: t("settings.subtitle", lang),
        crumbTitle: t("settings.title", lang),
      };
    case "reading/question":
    case "reading/shuffle":
    case "reading/reveal":
    case "reading/result":
      return {
        title: t("seo.reading.title", lang),
        description: t("seo.reading.desc", lang),
        crumbTitle: t("nav.readings", lang),
      };
    default:
      return null;
  }
}

export const Route = createFileRoute("/$lang/$" as any)({
  validateSearch: (s: Record<string, unknown>) => ({
    spread:
      typeof s.spread === "string" && VALID_SPREADS.has(s.spread)
        ? (s.spread as SpreadId)
        : undefined,
    q: typeof s.q === "string" ? s.q.slice(0, 300) : undefined,
    id: typeof s.id === "string" ? s.id : undefined,
    dob:
      typeof s.dob === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.dob) ? s.dob : undefined,
    period:
      typeof s.period === "string" || typeof s.period === "number" ? s.period : undefined,
  }),
  loader: async ({ params }: { params: { lang: string; _splat?: string } }) => {
    const locale = getLocaleByPrefix(params.lang);
    if (!locale) throw notFound();

    const sub = normalizeSplat(params._splat);
    if (!sub) throw notFound();

    const code = locale.meta.code;
    await ensureLocalizedQuickDeck(code);
    const staticLoader = STATIC_SCREEN_LOADERS[sub];
    if (staticLoader) {
      await loadScreen(sub, staticLoader);
      const seo = STATIC_SCREEN_SEO[sub];
      const lseo = getLocalizedStaticSeo(sub, code) ?? getAppOrLegalSeo(sub, code);
      const resolvedTitle = lseo?.title ?? (seo ? seo.title : t("seo.home.title", code));
      let staticFaqs: { question: string; answer: string }[] | undefined;
      let calcMeanings: Record<number, any> | undefined;
      if (sub === "yes-no-tarot" || sub === "tarot/yes-no") {
        const { YES_NO_CONFIG } = await import("@/data/tarot-landings");
        staticFaqs = getLocalizedYesNoFaqs(code, YES_NO_CONFIG.faqs);
      } else if (sub === "tarot/one-card") {
        const [{ TAROT_LANDINGS }, { getLocalizedLandingFaqs }] = await Promise.all([
          import("@/data/tarot-landings"),
          import("@/locales/spreads-i18n"),
        ]);
        staticFaqs = getLocalizedLandingFaqs("one-card", code, TAROT_LANDINGS["one-card"].faqs);
      } else if (sub === "tarot/three-card") {
        const [{ TAROT_LANDINGS }, { getLocalizedLandingFaqs }] = await Promise.all([
          import("@/data/tarot-landings"),
          import("@/locales/spreads-i18n"),
        ]);
        staticFaqs = getLocalizedLandingFaqs("three-card", code, TAROT_LANDINGS["three-card"].faqs);
      } else if (sub === "tarot/love") {
        const [{ TAROT_LANDINGS }, { getLocalizedLandingFaqs }] = await Promise.all([
          import("@/data/tarot-landings"),
          import("@/locales/spreads-i18n"),
        ]);
        staticFaqs = getLocalizedLandingFaqs("love", code, TAROT_LANDINGS["love"].faqs);
      } else if (sub === "career-tarot-reading" || sub === "tarot/career") {
        const [{ TAROT_LANDINGS }, { getLocalizedLandingFaqs }] = await Promise.all([
          import("@/data/tarot-landings"),
          import("@/locales/spreads-i18n"),
        ]);
        staticFaqs = getLocalizedLandingFaqs("career", code, TAROT_LANDINGS["career"].faqs);
      } else if (sub === "tarot/celtic-cross") {
        const [{ TAROT_LANDINGS }, { getLocalizedLandingFaqs }] = await Promise.all([
          import("@/data/tarot-landings"),
          import("@/locales/spreads-i18n"),
        ]);
        staticFaqs = getLocalizedLandingFaqs(
          "celtic-cross",
          code,
          TAROT_LANDINGS["celtic-cross"].faqs,
        );
      } else if (sub === "tarot/combinations") {
        const { getLocalizedComboHubFaqs } = await import("@/locales/tarot-combos-i18n");
        staticFaqs = getLocalizedComboHubFaqs(code);
      } else if (sub === "bhagyank-calculator") {
        const { loadLocalizedBhagyankData } = await import("@/locales/bhagyank-namank-i18n");
        const bhData = await loadLocalizedBhagyankData(code);
        staticFaqs = bhData.faqs;
        calcMeanings = bhData.meanings;
      } else if (sub === "numerology/bhagyank") {
        const { BHAGYANK_HUB_FAQS } = await import("@/data/bhagyank");
        staticFaqs = getLocalizedBhagyankHubFaqs(code, BHAGYANK_HUB_FAQS);
      } else if (sub === "namank-calculator") {
        const { loadLocalizedNamankData } = await import("@/locales/bhagyank-namank-i18n");
        const nmData = await loadLocalizedNamankData(code);
        staticFaqs = nmData.faqs;
        calcMeanings = nmData.meanings;
      } else if (sub === "numerology/namank") {
        const { NAMANK_HUB_FAQS } = await import("@/data/namank");
        staticFaqs = getLocalizedNamankHubFaqs(code, NAMANK_HUB_FAQS);
      } else if (sub === "guide/celtic-cross-guide") {
        const { getCelticGuideFaqs } = await import("@/locales/guides-tarot-i18n");
        staticFaqs = getCelticGuideFaqs(code);
      } else if (
        sub === "major-arcana-tarot-cards-meanings" ||
        sub === "guide/major-arcana-meanings"
      ) {
        const { getMajorArcanaGuideFaqs } = await import("@/locales/guides-tarot-i18n");
        staticFaqs = getMajorArcanaGuideFaqs(code);
      } else if (
        sub === "what-do-reversed-tarot-cards-mean" ||
        sub === "guide/reversed-tarot-cards"
      ) {
        const { getReversedGuideFaqs } = await import("@/locales/guides-tarot-i18n");
        staticFaqs = getReversedGuideFaqs(code);
      } else if (sub === "guide/tarot-for-beginners") {
        const { getBeginnersProse } = await import("@/locales/guides-extra-tarot-i18n");
        staticFaqs = getBeginnersProse(code).faqs;
      } else if (sub === "guide/tarot-spreads") {
        const { getSpreadsProse } = await import("@/locales/guides-extra-tarot-i18n");
        staticFaqs = getSpreadsProse(code).faqs;
      } else if (sub === "guide/tarot-card-meanings") {
        const { getMeaningsProse } = await import("@/locales/guides-extra-tarot-i18n");
        staticFaqs = getMeaningsProse(code).faqs;
      } else if (sub === "guide/mulank-vs-bhagyank") {
        const { getGuideVsFaqs } = await import("@/locales/guides-extra-num-i18n");
        staticFaqs = getGuideVsFaqs(code);
      } else if (sub === "loshu-grid-calculator") {
        const { getLoShuLocale } = await import("@/locales/loshu");
        staticFaqs = getLoShuLocale(code).faqs;
      }
      return {
        locale,
        kind: "static" as const,
        sub,
        screenKey: sub,
        title: resolvedTitle,
        description: lseo?.description ?? (seo ? seo.description : t("seo.home.desc", code)),
        keywords: seo?.keywords ?? ["astrofree", locale.meta.englishName, sub],
        section: lseo?.section ?? seo?.section,
        crumbTitle: lseo?.crumbTitle ?? resolvedTitle.replace(/\s*\|.*$/, ""),
        staticFaqs,
        calcMeanings,
      };
    }

    if (sub.startsWith("tarot/combinations/")) {
      const slug = sub.slice("tarot/combinations/".length);
      if (slug && !slug.includes("/")) {
        const [{ getTarotCombination }] = await Promise.all([
          import("@/data/tarot-combinations"),
          loadScreen("__tarot_combo__", () =>
            import("@/screens/TarotCombinationScreen").then((m) => m.TarotCombinationScreen),
          ),
        ]);
        const combo = getTarotCombination(slug);
        if (combo) {
          const cseo = getLocalizedComboSeo(combo, code);
          return {
            locale,
            kind: "tarot-combo" as const,
            sub,
            screenKey: "__tarot_combo__",
            combo,
            title: cseo.title,
            description: cseo.description,
            section: cseo.section,
            pairTitle: cseo.pairTitle,
            keywords: [...combo.keywords, locale.meta.englishName],
          };
        }
      }
    }

    if (sub.startsWith("tarot/")) {
      const slug = sub.slice("tarot/".length);
      if (slug && !slug.includes("/")) {
        const [{ getTarotPage }] = await Promise.all([
          import("@/data/tarot"),
          ensureLocalizedTarotCards(code),
          loadScreen("__tarot_card__", () =>
            import("@/screens/TarotCardScreen").then((m) => m.TarotCardScreen),
          ),
        ]);
        const page = getTarotPage(slug);
        if (page) {
          const tseo = getLocalizedCardSeo(page, code);
          const locCopy = getLocalizedTarotCopy(page, code);
          const localizedFaqs = getLocalizedTarotCardFaqs(page, code, locCopy);
          const localizedWordCount = locCopy
            ? countLocalizedTarotWords(locCopy, localizedFaqs)
            : undefined;
          return {
            locale,
            kind: "tarot-card" as const,
            sub,
            screenKey: "__tarot_card__",
            page,
            title: tseo.title,
            description: tseo.description,
            section: tseo.section,
            cardName: tseo.cardName,
            arcanaLabel: tseo.arcanaLabel,
            localizedFaqs,
            wordCount: localizedWordCount,
            keywords: [...page.keywords, locale.meta.englishName],
          };
        }
      }
    }

    if (sub.startsWith("numerology/")) {
      const slug = sub.slice("numerology/".length);
      if (slug && !slug.includes("/")) {
        const [{ getMulankBhagyankPair }, { getMulankPage }, { getNumerologyPage }] =
          await Promise.all([
            import("@/data/mulank-bhagyank-pairs"),
            import("@/data/mulank"),
            import("@/data/numerology"),
            loadScreen("__numerology_num__", () =>
              import("@/screens/NumerologyNumberScreen").then((m) => m.NumerologyNumberScreen),
            ),
          ]);
        const pair = getMulankBhagyankPair(slug);
        if (pair) {
          const nseo = getLocalizedNumerologySeo("pair", pair, code);
          const localPair = getLocalizedMulankBhagyankPair(pair.mulank, pair.bhagyank, code);
          return {
            locale,
            kind: "numerology" as const,
            sub,
            screenKey: "__numerology_num__",
            pair,
            mulank: undefined,
            page: undefined,
            title: nseo.title,
            description: nseo.description,
            section: nseo.section,
            crumbName: nseo.crumbName,
            keywords: localPair.keywords,
          };
        }
        const mulank = getMulankPage(slug);
        if (mulank) {
          const [nseo, localMap] = await Promise.all([
            Promise.resolve(getLocalizedNumerologySeo("mulank", mulank, code)),
            loadLocalizedMulankMap(code),
          ]);
          const localizedMulank = localMap?.[mulank.number];
          const relatedMulankArchetypes = localMap
            ? Object.fromEntries(
                Object.entries(localMap).map(([num, entry]) => [Number(num), entry.archetype]),
              )
            : undefined;
          const baseFaqs = localizedMulank?.faqs ?? getLocalizedMulankFaqs(mulank, code);
          const localizedFaqs = buildMergedMulankFaqs(mulank.number, baseFaqs, code);
          const wordCount =
            (localizedMulank
              ? countLocalizedMulankWords(localizedMulank, baseFaqs)
              : mulank.wordCount) + estimateMulankReferenceWordBonus(mulank.number, code);
          return {
            locale,
            kind: "numerology" as const,
            sub,
            screenKey: "__numerology_num__",
            pair: undefined,
            mulank,
            localizedMulank,
            relatedMulankArchetypes,
            localizedFaqs,
            wordCount,
            page: undefined,
            title: nseo.title,
            description: nseo.description,
            section: nseo.section,
            crumbName: nseo.crumbName,
            keywords: [...mulank.keywords, locale.meta.englishName],
          };
        }
        const page = getNumerologyPage(slug);
        if (page) {
          const { buildLocalizedNumerologyContent } = await import("@/locales/life-path-i18n");
          const [nseo, localizedNum] = await Promise.all([
            Promise.resolve(getLocalizedNumerologySeo("numerology", page, code)),
            buildLocalizedNumerologyContent(page, code),
          ]);
          return {
            locale,
            kind: "numerology" as const,
            sub,
            screenKey: "__numerology_num__",
            pair: undefined,
            mulank: undefined,
            page,
            localizedNum,
            wordCount: localizedNum?.wordCount,
            title: nseo.title,
            description: nseo.description,
            section: nseo.section,
            crumbName: nseo.crumbName,
            keywords: [...page.keywords, locale.meta.englishName],
          };
        }
      }
    }

    throw notFound();
  },
  head: ({
    loaderData,
    params,
  }: {
    loaderData?: any;
    params: { lang: string; _splat?: string };
  }) => {
    const locale = loaderData?.locale ?? getLocaleByPrefix(params.lang);
    const sub = loaderData?.sub ?? normalizeSplat(params._splat);
    if (!locale || !sub) {
      return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    }
    const code = locale.meta.code as LocaleCode;
    const canonicalSub = ALIAS_CANONICAL_MAP[sub] ?? sub;
    const basePath = `/${canonicalSub}`;
    const path = localizePath(basePath, code);
    const isNoindex = NOINDEX_SUBS.has(sub);
    const title = loaderData?.title ?? "AstroFree";
    const description = loaderData?.description ?? t("seo.home.desc", code);
    const homeLabel = t("nav.home", code);

    let jsonLd: Record<string, unknown>;
    let image: string | undefined;

    if (loaderData?.kind === "tarot-card" && loaderData.page) {
      const p = loaderData.page;
      image = p.image;
      const cardName = loaderData.cardName ?? getLocalizedCardNameBySlug(p.slug, p.name, code);
      const arcanaLabel = loaderData.arcanaLabel ?? getLocalizedArcana(p.arcana, code);
      const suitLabel = p.suit ? getLocalizedSuit(p.suit, code) : "";
      const elLabel = getLocalizedElement(p.element, code);
      const plLabel = getLocalizedPlanet(p.planet, code);
      jsonLd = buildContentJsonLd({
        path,
        title,
        description,
        image: p.image,
        published: p.published,
        updated: p.updated,
        inLanguage: locale.meta.bcp47,
        homeLabel,
        section: arcanaLabel,
        keywords: p.keywords,
        about: [
          cardName,
          arcanaLabel,
          ...(suitLabel ? [suitLabel] : []),
          elLabel,
          plLabel,
          t("nav.tarot", code),
        ],
        crumbs: [
          { name: t("nav.tarot", code), path: localizePath("/tarot", code) },
          { name: cardName, path },
        ],
        faqs: loaderData.localizedFaqs ?? getLocalizedTarotCardFaqs(p, code),
        wordCount: loaderData.wordCount,
        isAccessibleForFree: true,
        imageCaption: `${cardName} — ${t("nav.tarot", code)}`,
      });
    } else if (loaderData?.kind === "tarot-combo" && loaderData.combo) {
      const c = loaderData.combo;
      image = "/logo.webp";
      const nameA = getLocalizedCardNameBySlug(c.cardASlug, c.cardA.name, code);
      const nameB = getLocalizedCardNameBySlug(c.cardBSlug, c.cardB.name, code);
      const section = loaderData.section ?? BREADCRUMB_LABELS.combinations[code];
      const pairTitle = loaderData.pairTitle ?? `${nameA} + ${nameB}`;
      jsonLd = buildContentJsonLd({
        path,
        title,
        description,
        updated: c.updated,
        inLanguage: locale.meta.bcp47,
        homeLabel,
        section,
        keywords: c.keywords,
        about: [nameA, nameB, section],
        crumbs: [
          { name: t("nav.tarot", code), path: localizePath("/tarot", code) },
          { name: BREADCRUMB_LABELS.combinations[code], path: localizePath("/tarot/combinations", code) },
          { name: pairTitle, path },
        ],
        faqs: getLocalizedTarotComboFaqs(c, code),
      });
    } else if (loaderData?.kind === "numerology") {
      const item = loaderData.pair ?? loaderData.mulank ?? loaderData.page;
      const localPair = loaderData.pair
        ? getLocalizedMulankBhagyankPair(loaderData.pair.mulank, loaderData.pair.bhagyank, code)
        : undefined;
      const localizedNumFaqs = loaderData.pair
        ? localPair?.faqs ?? []
        : loaderData.mulank
          ? loaderData.localizedFaqs ?? getLocalizedMulankFaqs(loaderData.mulank, code)
          : loaderData.page
            ? getLocalizedNumerologyFaqs(loaderData.page, code)
            : [];
      const itemName =
        loaderData.crumbName ??
        (loaderData.pair
          ? `${BREADCRUMB_LABELS.mulank[code]} ${loaderData.pair.mulank} × ${BREADCRUMB_LABELS.bhagyank[code]} ${loaderData.pair.bhagyank}`
          : (item?.label ?? sub));
      const section = loaderData.section ?? BREADCRUMB_LABELS.numerology[code];
      jsonLd = buildContentJsonLd({
        path,
        title,
        description,
        updated: item?.updated ?? "2026-11-19",
        inLanguage: locale.meta.bcp47,
        homeLabel,
        section,
        keywords: localPair?.keywords ?? item?.keywords,
        about: [itemName, section, BREADCRUMB_LABELS.mulank[code], BREADCRUMB_LABELS.bhagyank[code]],
        crumbs: [
          { name: t("numerology.navLabel", code), path: localizePath("/numerology", code) },
          { name: itemName, path },
        ],
        faqs: localizedNumFaqs,
        ...(localPair
          ? {
              wordCount: countMulankPairWords(
                localPair,
                buildMulankPairExtras(localPair.mulank, localPair.bhagyank, code),
              ),
              isAccessibleForFree: true,
            }
          : loaderData.mulank && loaderData.wordCount
            ? { wordCount: loaderData.wordCount, isAccessibleForFree: true }
            : {}),
      });
    } else {
      const compatFaqs =
        sub === "numerology/compatibility"
          ? getLocalizedCompatHubContent(code)?.faqs
          : loaderData?.staticFaqs;
      jsonLd = buildPageJsonLd({
        path,
        title,
        description,
        inLanguage: locale.meta.bcp47,
        homeLabel,
        keywords: loaderData?.keywords,
        about: loaderData?.section ? [loaderData.section, "AstroFree"] : undefined,
        crumbs: [{ name: loaderData?.crumbTitle ?? title.replace(/\s*\|.*$/, ""), path }],
        faqs: compatFaqs,
        article: loaderData?.section
          ? { updated: "2026-12-07", section: loaderData.section }
          : undefined,
        webApp: WEB_APP_STATIC_SUBS.has(sub)
          ? { name: title.replace(/\s*\|.*$/, "") }
          : undefined,
      });
    }

    return {
      meta: buildContentMeta({
        path,
        title,
        description,
        image,
        exactTitle: true,
        locale: locale.meta.ogLocale,
        noindex: isNoindex,
        keywords: loaderData?.keywords ?? ["astrofree", locale.meta.englishName, sub],
      }),
      links: [
        { rel: "canonical", href: `${SITE_URL}${path}` },
        ...(isNoindex ? [] : getAllHreflangLinks(basePath, SITE_URL)),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(jsonLd),
        },
      ],
    };
  },
  component: LangSplatComponent,
});

function LangSplatComponent() {
  const data = Route.useLoaderData();
  const Screen = screenCache.get(data.screenKey);
  if (!Screen) return null;

  return (
    <LocaleProvider lang={data.locale.meta.code}>
      <Screen />
    </LocaleProvider>
  );
}
