import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildContentJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/tarot/love";
const TITLE = "Free Love & Relationship Tarot Reading Online";
const DESCRIPTION =
  "Free tarot for love and relationships: draw 4 cards for mutual feelings, future of your relationship & emotional clarity—100% free, no signup.";

export const Route = createFileRoute("/tarot/love")({
  loader: async () => {
    const { LOVE_CONFIG } = await import("@/data/tarot-landings");
    return {
      published: LOVE_CONFIG.published,
      updated: LOVE_CONFIG.updated,
      faqs: LOVE_CONFIG.faqs,
    };
  },
  head: ({ loaderData }) => ({
    meta: buildContentMeta({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      keywords: [
        "tarot for love and relationships",
        "future of relationship tarot spread free",
        "free love tarot reading",
        "free relationship tarot",
        "free relationship tarot reading",
        "love tarot reading",
        "relationship tarot reading",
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
              { name: "Love Reading", path: PATH },
            ],
            faqs: loaderData?.faqs ?? [],
            webApp: { name: "Free Love Tarot Reading" },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(() => import("@/screens/TarotLandingScreens"), "LoveReadingScreen"),
});
