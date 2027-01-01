import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { buildContentMeta, buildPageJsonLd } from "@/lib/content-seo";
import { PERSONAL_YEAR_FAQS, PERSONAL_YEAR_UPDATED } from "@/data/personal-year";

const PATH = "/personal-year-calculator";
const META_TITLE = "Personal Year Calculator: 2027 & 9-Year Cycle";
const DESCRIPTION =
  "Free Personal Year calculator by date of birth: see your 2027 number, step-by-step formula, 12 Personal Months, 9-year cycle, and meanings 1–9.";

export const Route = createFileRoute("/personal-year-calculator")({
  head: () => ({
    meta: buildContentMeta({
      path: PATH,
      title: META_TITLE,
      description: DESCRIPTION,
      keywords: [
        "personal year calculator",
        "personal year number calculator",
        "2027 personal year calculator",
        "personal month calculator",
        "9 year numerology cycle",
        "how to calculate personal year",
        "universal year 2027",
        "free numerology calculator",
      ],
    }),
    links: [{ rel: "canonical", href: `https://astrofree.vercel.app${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildPageJsonLd({
            path: PATH,
            title: META_TITLE,
            description: DESCRIPTION,
            crumbs: [{ name: "Personal Year Calculator", path: PATH }],
            faqs: PERSONAL_YEAR_FAQS,
            article: {
              updated: PERSONAL_YEAR_UPDATED,
              section: "Numerology",
            },
            webApp: { name: "Personal Year Number Calculator" },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/PersonalYearCalculatorScreen"),
    "PersonalYearCalculatorScreen",
  ),
});
