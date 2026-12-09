import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site";
import { buildPageJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About AstroFree — Free AI Tarot & Vedic Numerology Platform" },
      {
        name: "description",
        content:
          "Learn how AstroFree creates free AI-guided tarot readings and Vedic Ank Shastra numerology calculators with strict privacy, editorial review & no signup.",
      },
      {
        property: "og:title",
        content: "About AstroFree — Free AI Tarot & Vedic Numerology Platform",
      },
      {
        property: "og:description",
        content:
          "Learn how AstroFree creates free AI-guided tarot readings and Vedic Ank Shastra numerology calculators with strict privacy, editorial review & no signup.",
      },
      { property: "og:url", content: `${SITE_URL}/about` },
      {
        name: "twitter:title",
        content: "About AstroFree — Free AI Tarot & Vedic Numerology Platform",
      },
      {
        name: "twitter:description",
        content:
          "Learn how AstroFree creates free AI-guided tarot readings and Vedic Ank Shastra numerology calculators with strict privacy, editorial review & no signup.",
      },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/about` },
      ...getAllHreflangLinks("/about", SITE_URL),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildPageJsonLd({
            path: "/about",
            title: "About AstroFree — Free AI Tarot & Vedic Numerology Platform",
            description:
              "Learn how AstroFree creates free AI-guided tarot readings and Vedic Ank Shastra numerology calculators with strict privacy, editorial review & no signup.",
            crumbs: [
              {
                name: "About",
                path: "/about",
              },
            ],
            article: {
              published: "2026-08-07",
              updated: "2026-11-16",
              section: "Company",
            },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(() => import("@/screens/AboutScreen"), "AboutScreen"),
});
