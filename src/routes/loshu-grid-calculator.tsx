import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildPageJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";
import { LOSHU_FAQS, LOSHU_UI } from "@/locales/loshu";

const PATH = "/loshu-grid-calculator";
const META_TITLE = "Free Lo Shu Grid Calculator by Date of Birth (Kua & Raj Yoga) | AstroFree";
const DESCRIPTION =
  "Free Lo Shu Grid calculator by date of birth: generate your 3x3 chart (4-9-2 / 3-5-7 / 8-1-6), Mulank, Bhagyank, Kua number, Golden & Silver Raj Yoga & Vedic remedies.";

export const Route = createFileRoute("/loshu-grid-calculator")({
  loader: async () => {
    return { faqs: LOSHU_FAQS.en, updated: "2026-12-10" };
  },
  head: ({ loaderData }) => ({
    meta: buildContentMeta({
      path: PATH,
      title: META_TITLE,
      description: DESCRIPTION,
      exactTitle: true,
      keywords: [
        "lo shu grid calculator",
        "free lo shu grid calculator",
        "lo shu grid by date of birth",
        "lo shu grid remedies",
        "kua number calculator",
        "golden raj yoga 456",
        "silver raj yoga 258",
        "vedic numerology grid",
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
            crumbs: [{ name: LOSHU_UI.en.crumb, path: PATH }],
            faqs: loaderData?.faqs ?? LOSHU_FAQS.en,
            article: {
              updated: loaderData?.updated ?? "2026-12-10",
              section: "Numerology",
            },
            webApp: { name: "Lo Shu Grid Calculator by Date of Birth" },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/LoShuCalculatorScreen"),
    "LoShuCalculatorScreen",
  ),
});
