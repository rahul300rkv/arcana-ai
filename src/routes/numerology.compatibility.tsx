import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentJsonLd, buildContentMeta } from "@/lib/content-seo";
import { SITE_URL } from "@/lib/site";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/numerology/compatibility";
const TITLE = "Best Mulank & Bhagyank Combinations (81 Pairs)";
const DESCRIPTION =
  "Explore the best Mulank and Bhagyank combinations (1×3, 1×9, 3×6, 5×6, 4×5, 2×7) plus an interactive compatibility matrix for all 81 Vedic pairs.";

export const Route = createFileRoute("/numerology/compatibility")({
  loader: async () => {
    const [{ PAIRS_UPDATED }, { COMPATIBILITY_HUB_FAQS }] = await Promise.all([
      import("@/data/mulank-bhagyank-pairs"),
      import("@/screens/MulankCompatibilityHubScreen"),
    ]);
    return { updated: PAIRS_UPDATED, faqs: COMPATIBILITY_HUB_FAQS };
  },
  head: ({ loaderData }) => ({
    meta: buildContentMeta({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      keywords: [
        "best mulank and bhagyank combination",
        "best mulank bhagyank combination",
        "mulank bhagyank compatibility",
        "mulank and bhagyank combination chart",
        "81 numerology combinations",
        "driver conductor number compatibility",
        "vedic numerology marriage compatibility",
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
            updated: loaderData?.updated ?? "2026-12-27",
            section: "Vedic Numerology Compatibility",
            keywords: [
              "best mulank and bhagyank combination",
              "mulank bhagyank compatibility",
              "81 numerology combinations",
              "vedic compatibility chart",
            ],
            about: [
              "Mulank (Birth Number)",
              "Bhagyank (Destiny Number)",
              "Navagraha Planetary Friendship",
              "Vedic Numerology (Ank Shastra)",
            ],
            crumbs: [
              { name: "Numerology", path: "/numerology" },
              { name: "Compatibility Matrix", path: PATH },
            ],
            faqs: loaderData?.faqs ?? [],
            webApp: {
              name: "AstroFree Mulank & Bhagyank Compatibility Matrix",
            },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/MulankCompatibilityHubScreen"),
    "MulankCompatibilityHubScreen",
  ),
});
