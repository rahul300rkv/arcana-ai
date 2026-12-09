import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildContentJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";

const CANONICAL_PATH = "/yes-no-tarot";
const TITLE = "Free Yes or No Tarot Reading Online — Instant Oracle";
const DESCRIPTION =
  "Free online yes or no tarot reading: ask a question and pull an instant card for accurate Yes, No, or Maybe predictions & astrology oracle insights—no signup.";

export const Route = createFileRoute("/tarot/yes-no")({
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
      path: CANONICAL_PATH,
      title: TITLE,
      description: DESCRIPTION,
      exactTitle: true,
      keywords: [
        "free yes or no tarot reading online",
        "yes or no tarot accurate free",
        "instant tarot yes no",
        "yes no oracle",
        "astrology yes or no",
      ],
    }),
    links: [
      { rel: "canonical", href: `https://astrofree.vercel.app${CANONICAL_PATH}` },
      ...getAllHreflangLinks(CANONICAL_PATH, "https://astrofree.vercel.app"),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildContentJsonLd({
            path: CANONICAL_PATH,
            title: TITLE,
            description: DESCRIPTION,
            published: loaderData?.published ?? "2026-08-16",
            updated: loaderData?.updated ?? "2026-12-07",
            section: "Tarot Spreads",
            crumbs: [
              { name: "Tarot", path: "/tarot" },
              { name: "Free Yes or No Tarot Reading", path: CANONICAL_PATH },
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
