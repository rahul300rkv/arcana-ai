import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildPageJsonLd } from "@/lib/content-seo";
import { SITE_URL } from "@/lib/site";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/bhagyank-calculator";
const META_TITLE = "Bhagyank Calculator by Date of Birth (Destiny Number)";
const DESCRIPTION =
  "Free Bhagyank calculator by date of birth: find your Destiny Number, ruling planet, personality traits, career path, lucky numbers & remedies instantly.";

export const Route = createFileRoute("/bhagyank-calculator")({
  loader: async () => {
    const { BHAGYANK_FAQS, BHAGYANK_UPDATED } = await import("@/data/bhagyank");
    return { faqs: BHAGYANK_FAQS, updated: BHAGYANK_UPDATED };
  },
  head: ({ loaderData }) => ({
    meta: buildContentMeta({
      path: PATH,
      title: META_TITLE,
      description: DESCRIPTION,
      keywords: [
        "bhagyank calculator",
        "destiny number calculator",
        "life path number",
        "bhagyank number",
        "bhagyank vs mulank",
        "numerology destiny number",
        "master numbers 11 22 33",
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
            crumbs: [{ name: "Bhagyank Calculator", path: PATH }],
            faqs: loaderData?.faqs ?? [],
            article: {
              updated: loaderData?.updated ?? "2026-08-04",
              section: "Numerology",
            },
            webApp: { name: "Bhagyank (Destiny Number) Calculator" },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/BhagyankCalculatorScreen"),
    "BhagyankCalculatorScreen",
  ),
});
