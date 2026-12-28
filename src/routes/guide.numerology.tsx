import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { buildPageJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";
import { GUIDE_NUMEROLOGY_FAQS } from "@/data/guide-numerology-faqs";

const PAGE_TITLE = "How to Calculate Mulank, Personal Year & Month | AstroFree";
const PAGE_DESC =
  "Step-by-step Vedic numerology guide: learn what Mulank is, how to calculate it from your birth day, digit reduction rules, and Personal Year/Month formulas.";
const PAGE_URL = `${SITE_URL}/guide/numerology`;

export const Route = createFileRoute("/guide/numerology")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      {
        name: "keywords",
        content:
          "how to calculate mulank, what is mulank, digit reduction numerology, personal year number calculation, personal month number calculation, mulank vs bhagyank, mulank numerology guide",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESC },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      ...getAllHreflangLinks("/guide/numerology", SITE_URL),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildPageJsonLd({
            path: "/guide/numerology",
            title: PAGE_TITLE,
            description: PAGE_DESC,
            inLanguage: "en",
            homeLabel: "Home",
            about: [
              "Mulank",
              "Digit Reduction",
              "Personal Year Number",
              "Personal Month Number",
              "Vedic Numerology",
            ],
            crumbs: [
              {
                name: "Guides",
                path: "/guide",
              },
              {
                name: "Mulank Numerology Guide",
                path: "/guide/numerology",
              },
            ],
            faqs: GUIDE_NUMEROLOGY_FAQS,
            article: {
              published: "2026-08-07",
              updated: "2026-11-16",
              section: "Numerology",
            },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/guides/GuideNumerologyScreen"),
    "GuideNumerologyScreen",
  ),
});
