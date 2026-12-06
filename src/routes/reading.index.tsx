import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildPageJsonLd } from "@/lib/content-seo";
import { SITE_URL } from "@/lib/site";
import { getAllHreflangLinks } from "@/locales";

const TITLE = "Choose a Spread | AstroFree";
const DESCRIPTION =
  "Pick a tarot spread to begin your reading: from a single card to the full Celtic Cross.";

export const Route = createFileRoute("/reading/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/reading` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/reading` },
      ...getAllHreflangLinks("/reading", SITE_URL),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildPageJsonLd({
            path: "/reading",
            title: TITLE,
            description: DESCRIPTION,
            crumbs: [{ name: "Readings", path: "/reading" }],
            webApp: { name: "Free AI Tarot Reading App" },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(() => import("@/screens/ReadingIndexScreen"), "ReadingIndexScreen"),
});
