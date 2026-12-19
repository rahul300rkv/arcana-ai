import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentJsonLd, buildContentMeta } from "@/lib/content-seo";
import { SITE_URL } from "@/lib/site";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/numerology/mulank";
const TITLE = "Mulank Numbers 1–9: Meaning, Formula & Birth Chart";
const DESCRIPTION =
  "Find your Mulank (Birth/Psychic Number 1–9) from your date of birth. Compare ruling planets, personality, career, compatibility & remedies.";

export const Route = createFileRoute("/numerology/mulank")({
  loader: async () => {
    const { MULANK_HUB_FAQS, MULANK_UPDATED } = await import("@/data/mulank");
    return { faqs: MULANK_HUB_FAQS, updated: MULANK_UPDATED };
  },
  head: ({ loaderData }) => ({
    meta: buildContentMeta({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      keywords: [
        "mulank",
        "birth number numerology",
        "mulank 1 to 9 meaning",
        "radical number",
        "psychic number",
        "mulank 1 to 9",
        "driver number",
      ],
    }),
    links: [
      { rel: "canonical", href: `${SITE_URL}${PATH}` },
      ...getAllHreflangLinks(PATH, SITE_URL),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildContentJsonLd({
            path: PATH,
            title: TITLE,
            description: DESCRIPTION,
            updated: loaderData?.updated ?? "2026-08-04",
            crumbs: [
              { name: "Numerology", path: "/numerology" },
              { name: "Mulank", path: PATH },
            ],
            faqs: loaderData?.faqs ?? [],
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(() => import("@/screens/MulankHubScreen"), "MulankHubScreen"),
});
