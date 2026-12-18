import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildContentJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/tarot/one-card";
const TITLE = "Free One Card Tarot Reading (1-Card Daily Pull)";
const DESCRIPTION =
  "Draw a free 1 card tarot reading (one-card daily pull) for focused clarity. Instant AI-guided interpretation for daily check-ins, yes/no questions & reflection.";

export const Route = createFileRoute("/tarot/one-card")({
  loader: async () => {
    const { ONE_CARD_CONFIG } = await import("@/data/tarot-landings");
    return {
      published: ONE_CARD_CONFIG.published,
      updated: ONE_CARD_CONFIG.updated,
      faqs: ONE_CARD_CONFIG.faqs,
    };
  },
  head: ({ loaderData }) => ({
    meta: buildContentMeta({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      keywords: [
        "1 card tarot",
        "1 card tarot reading",
        "one card tarot reading",
        "single card tarot reading",
        "one card tarot",
        "daily tarot card",
        "free tarot reading",
      ],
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
            updated: loaderData?.updated ?? "2026-11-16",
            crumbs: [
              { name: "Tarot", path: "/tarot" },
              { name: "One Card Reading", path: PATH },
            ],
            faqs: loaderData?.faqs ?? [],
            webApp: { name: "One Card Tarot Reading" },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/TarotLandingScreens"),
    "OneCardReadingScreen",
  ),
});
