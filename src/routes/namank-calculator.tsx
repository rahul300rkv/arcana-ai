import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildPageJsonLd } from "@/lib/content-seo";
import { SITE_URL } from "@/lib/site";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/namank-calculator";
const META_TITLE = "Free Namank Calculator: Name Number by DOB";
const DESCRIPTION =
  "Free Namank calculator: see how to calculate Namank step-by-step using the Chaldean alphabet chart (A–Z) and check Name × Date of Birth harmony.";

export const Route = createFileRoute("/namank-calculator")({
  loader: async () => {
    const { NAMANK_FAQS, NAMANK_UPDATED } = await import("@/data/namank");
    return { faqs: NAMANK_FAQS, updated: NAMANK_UPDATED };
  },
  head: ({ loaderData }) => ({
    meta: buildContentMeta({
      path: PATH,
      title: META_TITLE,
      description: DESCRIPTION,
      keywords: [
        "namank calculator",
        "how to calculate namank",
        "name number calculator",
        "chaldean numerology",
        "namank number",
        "namank vs mulank",
        "name numerology",
        "master numbers 11 22",
        "free numerology calculator",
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
          buildPageJsonLd({
            path: PATH,
            title: META_TITLE,
            description: DESCRIPTION,
            crumbs: [{ name: "Namank Calculator", path: PATH }],
            faqs: loaderData?.faqs ?? [],
            article: {
              updated: loaderData?.updated ?? "2026-08-04",
              section: "Numerology",
            },
            webApp: { name: "Namank (Chaldean Name Number) Calculator" },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/NamankCalculatorScreen"),
    "NamankCalculatorScreen",
  ),
});
