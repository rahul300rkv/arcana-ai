import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildContentJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/tarot/one-card";
const TITLE = "Free One Card Tarot Reading – Single Card Pull | AstroFree";
const DESCRIPTION =
  "Get a free one card tarot reading online. Draw a single tarot card for guidance on one question, with an instant AI-guided upright or reversed interpretation.";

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
        "one card tarot reading",
        "free one card tarot reading",
        "one card tarot reading online",
        "single card tarot reading",
        "single card tarot",
        "one card tarot pull",
        "draw one tarot card",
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
