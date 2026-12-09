import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildContentJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/yes-no-tarot";
const TITLE = "Free Yes or No Tarot Reading Online — Instant Oracle";
const DESCRIPTION =
  "Free online yes or no tarot reading: ask a question and pull an instant card for accurate Yes, No, or Maybe predictions & astrology oracle insights—no signup.";

const KEYWORDS = [
  "free yes or no tarot reading online",
  "yes or no tarot accurate free",
  "free tarot reading yes no",
  "instant tarot yes no",
  "yes no oracle",
  "yes no predictions free",
  "astrology yes or no",
  "tarot yes or no free online",
];

export const Route = createFileRoute("/yes-no-tarot")({
  loader: async () => {
    const { YES_NO_CONFIG } = await import("@/data/tarot-landings");
    return {
      published: YES_NO_CONFIG.published,
      updated: YES_NO_CONFIG.updated,
      faqs: YES_NO_CONFIG.faqs,
    };
  },
  head: ({ loaderData }) => ({
    meta: buildContentMeta({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      exactTitle: true,
      keywords: KEYWORDS,
    }),
    links: [
      { rel: "canonical", href: `https://astrofree.vercel.app${PATH}` },
      ...getAllHreflangLinks(PATH, "https://astrofree.vercel.app"),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildContentJsonLd({
            path: PATH,
            title: TITLE,
            description: DESCRIPTION,
            published: loaderData?.published ?? "2026-08-16",
            updated: loaderData?.updated ?? "2026-12-07",
            section: "Tarot Spreads",
            keywords: KEYWORDS,
            about: [
              "Free Yes or No Tarot Reading",
              "Instant Tarot Yes No Oracle",
              "Yes No Predictions",
              "Astrology Yes or No Correspondence",
              "Rider-Waite-Smith Tarot",
            ],
            crumbs: [
              { name: "Tarot", path: "/tarot" },
              { name: "Free Yes or No Tarot Reading", path: PATH },
            ],
            faqs: loaderData?.faqs ?? [],
            webApp: { name: "Free Online Yes or No Tarot Oracle" },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(() => import("@/screens/TarotLandingScreens"), "YesNoReadingScreen"),
});
