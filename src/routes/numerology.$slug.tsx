import { createFileRoute, lazyRouteComponent, notFound } from "@tanstack/react-router";
import { buildContentJsonLd, buildContentMeta } from "@/lib/content-seo";
import { SITE_URL } from "@/lib/site";
import { getAllHreflangLinks } from "@/locales";
import { buildMulankPairExtras, countMulankPairWords } from "@/locales/mulank-pair-extras-i18n";
import { buildMergedMulankFaqs, estimateMulankReferenceWordBonus } from "@/data/mulank-reference";

export const Route = createFileRoute("/numerology/$slug")({
  loader: async ({ params }) => {
    const [{ getMulankBhagyankPair }, { getMulankPage }, { getNumerologyPage }] = await Promise.all([
      import("@/data/mulank-bhagyank-pairs"),
      import("@/data/mulank"),
      import("@/data/numerology"),
    ]);
    const pair = getMulankBhagyankPair(params.slug);
    if (pair) return { page: undefined, mulank: undefined, pair };
    const mulank = getMulankPage(params.slug);
    if (mulank) return { page: undefined, mulank, pair: undefined };
    const page = getNumerologyPage(params.slug);
    if (!page) throw notFound();
    return { page, mulank: undefined, pair: undefined };
  },
  head: ({ params, loaderData }) => {
    const page = loaderData?.page;
    const mulank = loaderData?.mulank;
    const pair = loaderData?.pair;
    if (pair) {
      const pPath = `/numerology/${params.slug}`;
      return {
        meta: buildContentMeta({
          path: pPath,
          title: pair.title,
          description: pair.description,
          keywords: pair.keywords,
        }),
        links: [
      { rel: "canonical", href: `https://astrofree.vercel.app${pPath}` },
      ...getAllHreflangLinks(pPath, "https://astrofree.vercel.app"),
    ],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify(
              buildContentJsonLd({
                path: pPath,
                title: pair.title,
                description: pair.description,
                updated: pair.updated,
                section: "Vedic Numerology Compatibility",
                keywords: pair.keywords,
                about: [
                  `Mulank ${pair.mulank}`,
                  `Bhagyank ${pair.bhagyank}`,
                  pair.mulankPlanet,
                  pair.bhagyankPlanet,
                  "Vedic Numerology (Ank Shastra)",
                ],
                crumbs: [
                  { name: "Numerology", path: "/numerology" },
                  { name: "Compatibility Matrix", path: "/numerology/compatibility" },
                  { name: `Mulank ${pair.mulank} × Bhagyank ${pair.bhagyank}`, path: pPath },
                ],
                faqs: pair.faqs,
                wordCount: countMulankPairWords(pair, buildMulankPairExtras(pair.mulank, pair.bhagyank, "en")),
                isAccessibleForFree: true,
              }),
            ),
          },
        ],
      };
    }
    if (mulank) {
      const mPath = `/numerology/${params.slug}`;
      return {
        meta: buildContentMeta({
          path: mPath,
          title: mulank.title,
          description: mulank.description,
          keywords: mulank.keywords,
        }),
        links: [
          { rel: "canonical", href: `${SITE_URL}${mPath}` },
          ...getAllHreflangLinks(mPath, SITE_URL),
        ],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify(
              buildContentJsonLd({
                path: mPath,
                title: mulank.title,
                description: mulank.description,
                updated: mulank.updated,
                section: "Vedic Numerology (Mulank)",
                keywords: mulank.keywords,
                about: [
                  mulank.label,
                  mulank.planet,
                  mulank.tarotCard,
                  "Mulank (Birth Number)",
                  "Vedic Numerology (Ank Shastra)",
                ],
                crumbs: [
                  { name: "Numerology", path: "/numerology" },
                  { name: "Mulank", path: "/numerology/mulank" },
                  { name: mulank.label, path: mPath },
                ],
                faqs: buildMergedMulankFaqs(mulank.number, mulank.faqs, "en"),
                wordCount: mulank.wordCount + estimateMulankReferenceWordBonus(mulank.number, "en"),
                isAccessibleForFree: true,
              }),
            ),
          },
        ],
      };
    }
    if (!page) {
      return { meta: [{ title: "Number not found" }, { name: "robots", content: "noindex" }] };
    }
    const path = `/numerology/${params.slug}`;
    return {
      meta: buildContentMeta({
        path,
        title: page.title,
        description: page.description,
        keywords: page.keywords,
      }),
      links: [
      { rel: "canonical", href: `https://astrofree.vercel.app${path}` },
      ...getAllHreflangLinks(path, "https://astrofree.vercel.app"),
    ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildContentJsonLd({
              path,
              title: page.title,
              description: page.description,
              updated: page.updated,
              section: page.isMaster ? "Master Numbers" : "Life Path & Bhagyank Numerology",
              keywords: page.keywords,
              about: [
                page.label,
                page.planet,
                page.tarotCard,
                "Numerology",
                "Life Path Number",
              ],
              crumbs: [
                { name: "Numerology", path: "/numerology" },
                { name: page.label, path },
              ],
              faqs: page.faqs,
            }),
          ),
        },
      ],
    };
  },
  component: lazyRouteComponent(
    () => import("@/screens/NumerologyNumberScreen"),
    "NumerologyNumberScreen",
  ),
});
