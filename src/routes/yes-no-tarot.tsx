import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildContentJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/yes-no-tarot";
const TITLE = "Yes or No Tarot Reading — Instant Free Answer | AstroFree";
const DESCRIPTION =
  "Get a free tarot yes or no reading: pull an instant card or 3-card spread for Yes, No, or Maybe answers with astrology insight—no signup.";

const KEYWORDS = [
  "tarot yes or no",
  "tarot card reading yes or no",
  "tarot card yes or no",
  "tarot yes no",
  "tarot reading yes or no",
  "free yes or no tarot reading online",
  "yes or no tarot accurate free",
  "astrology yes or no",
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
            updated: loaderData?.updated ?? "2026-12-27",
            section: "Tarot Spreads",
            keywords: KEYWORDS,
            about: [
              "Tarot Yes or No Reading",
              "Free Yes or No Tarot Card Reading",
              "Yes No Maybe Tarot Predictions",
              "Astrology Yes or No Correspondence",
              "Rider-Waite-Smith Tarot",
            ],
            crumbs: [
              { name: "Tarot", path: "/tarot" },
              { name: "Yes or No Tarot Reading", path: PATH },
            ],
            faqs: loaderData?.faqs ?? [],
            webApp: { name: "Free Online Yes or No Tarot Reading" },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(() => import("@/screens/TarotLandingScreens"), "YesNoReadingScreen"),
});
