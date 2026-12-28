import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildPageJsonLd } from "@/lib/content-seo";
import { t } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getAllHreflangLinks } from "@/locales";

const PAGE_TITLE = "Mulank Calculator: Free Moolank by Date of Birth | AstroFree";
const PAGE_DESC =
  "Free Mulank calculator by date of birth: reduce your birth day (1–31) to find your Mulank (Moolank / Psychic Number), ruling planet, and Bhagyank.";
const PAGE_URL = `${SITE_URL}/numerology`;

export const Route = createFileRoute("/numerology/")({
  validateSearch: (search: Record<string, unknown>) => {
    const dob =
      typeof search.dob === "string" && /^\d{4}-\d{2}-\d{2}$/.test(search.dob)
        ? search.dob
        : undefined;
    const raw = search.period;
    const asText = typeof raw === "number" ? String(raw) : raw;
    const period =
      typeof asText === "string" && /^\d{4}(-\d{2})?$/.test(asText)
        ? (raw as string | number)
        : undefined;
    return { dob, period } as { dob?: string; period?: string | number };
  },
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      {
        name: "keywords",
        content:
          "mulank calculator, mulank calculator by date of birth, moolank calculator, birth number calculator, free mulank calculator, calculate mulank online, psychic number calculator, bhagyank calculator, vedic numerology calculator",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESC },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      ...getAllHreflangLinks("/numerology", SITE_URL),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildPageJsonLd({
            path: "/numerology",
            title: PAGE_TITLE,
            description: PAGE_DESC,
            inLanguage: "en",
            homeLabel: t("nav.home", "en"),
            about: [
              "Mulank Calculator",
              "Vedic Numerology (Ank Shastra)",
              "Mulank (Birth Number)",
              "Bhagyank (Destiny Number)",
            ],
            crumbs: [{ name: "Mulank Calculator", path: "/numerology" }],
            article: {
              published: "2026-07-15",
              updated: "2026-12-18",
              section: "Numerology",
            },
            webApp: {
              name: "Mulank Calculator",
              category: "LifestyleApplication",
            },
            faqs: [
              { question: t("numHub.faq1Q", "en"), answer: t("numHub.faq1A", "en") },
              { question: t("numHub.faq2Q", "en"), answer: t("numHub.faq2A", "en") },
              { question: t("numHub.faq3Q", "en"), answer: t("numHub.faq3A", "en") },
              { question: t("numHub.faq4Q", "en"), answer: t("numHub.faq4A", "en") },
              { question: t("numHub.faq5Q", "en"), answer: t("numHub.faq5A", "en") },
              { question: t("numHub.faq6Q", "en"), answer: t("numHub.faq6A", "en") },
              { question: t("numHub.faq7Q", "en"), answer: t("numHub.faq7A", "en") },
              { question: t("numHub.faq8Q", "en"), answer: t("numHub.faq8A", "en") },
            ],
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/NumerologyIndexScreen"),
    "NumerologyIndexScreen",
  ),
});
