import type { ComponentType } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { t } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/language";
import { buildContentJsonLd, buildContentMeta, buildPageJsonLd } from "@/lib/content-seo";
import { SITE_URL } from "@/lib/site";
import { getAllHreflangLinks } from "@/locales";
import { BREADCRUMB_LABELS, getLocalizedNumerologySeo, getLocalizedStaticSeo } from "@/locales/pages-seo";
import { getLocalizedCompatHubContent, getLocalizedMulankBhagyankPair } from "@/locales/mulank-pairs-i18n";
import { buildMulankPairExtras, countMulankPairWords } from "@/locales/mulank-pair-extras-i18n";
import {
  getLocalizedBhagyankHubFaqs,
  getLocalizedNamankHubFaqs,
  getLocalizedNumerologyFaqs,
} from "@/locales/faqs-i18n";
import { buildMergedMulankFaqs, estimateMulankReferenceWordBonus } from "@/data/mulank-reference";

let cachedHindiMulankScreen: ComponentType | null = null;
let cachedNumerologyNumberScreen: ComponentType | null = null;
const cachedHubScreens = new Map<string, ComponentType>();

export const Route = createFileRoute("/hi/numerology/$slug")({
  loader: async ({ params }) => {
    if (params.slug === "compatibility") {
      const [{ PAIRS_UPDATED }, mod] = await Promise.all([
        import("@/data/mulank-bhagyank-pairs"),
        import("@/screens/MulankCompatibilityHubScreen"),
      ]);
      cachedHubScreens.set("compatibility", mod.MulankCompatibilityHubScreen);
      const lseo = getLocalizedStaticSeo("numerology/compatibility", "hi");
      const faqs = getLocalizedCompatHubContent("hi")?.faqs ?? mod.COMPATIBILITY_HUB_FAQS;
      return {
        hubKey: "compatibility" as const,
        title: lseo?.title ?? "मूलांक और भाग्यांक संगति तालिका (81 जोड़ियां) | AstroFree",
        description:
          lseo?.description ??
          "वैदिक अंक ज्योतिष की सभी 81 जोड़ियों में अपने मूलांक और भाग्यांक के ग्रह संबंध और स्कोर की जांच करें।",
        section: lseo?.section ?? BREADCRUMB_LABELS.numerology.hi,
        crumbTitle: lseo?.crumbTitle ?? "मूलांक-भाग्यांक संगति",
        updated: PAIRS_UPDATED,
        faqs,
        keywords: [
          "मूलांक भाग्यांक संगति",
          "मूलांक और भाग्यांक मिलान",
          "mulank bhagyank compatibility in hindi",
          "81 numerology combinations",
        ],
        page: undefined,
        pair: undefined,
        numPage: undefined,
      };
    }

    if (params.slug === "bhagyank") {
      const [{ BHAGYANK_HUB_FAQS, BHAGYANK_UPDATED }, mod] = await Promise.all([
        import("@/data/bhagyank"),
        import("@/screens/BhagyankHubScreen"),
      ]);
      cachedHubScreens.set("bhagyank", mod.BhagyankHubScreen);
      const lseo = getLocalizedStaticSeo("numerology/bhagyank", "hi");
      return {
        hubKey: "bhagyank" as const,
        title: lseo?.title ?? "भाग्यांक (Destiny Number) संपूर्ण गाइड 1 से 9 | AstroFree",
        description:
          lseo?.description ??
          "भाग्यांक 1 से 9 और मास्टर नंबर 11, 22, 33 की गणना विधि और जीवन पथ अर्थ।",
        section: lseo?.section ?? BREADCRUMB_LABELS.numerology.hi,
        crumbTitle: lseo?.crumbTitle ?? BREADCRUMB_LABELS.bhagyank.hi,
        updated: BHAGYANK_UPDATED,
        faqs: getLocalizedBhagyankHubFaqs("hi", BHAGYANK_HUB_FAQS),
        keywords: ["भाग्यांक गाइड", "भाग्यांक 1 से 9", "bhagyank in hindi", "अंक ज्योतिष भाग्यांक"],
        page: undefined,
        pair: undefined,
        numPage: undefined,
      };
    }

    if (params.slug === "namank") {
      const [{ NAMANK_HUB_FAQS, NAMANK_UPDATED }, mod] = await Promise.all([
        import("@/data/namank"),
        import("@/screens/NamankHubScreen"),
      ]);
      cachedHubScreens.set("namank", mod.NamankHubScreen);
      const lseo = getLocalizedStaticSeo("numerology/namank", "hi");
      return {
        hubKey: "namank" as const,
        title: lseo?.title ?? "नामांक (Name Number) गाइड और कैल्डियन चार्ट | AstroFree",
        description:
          lseo?.description ??
          "वैदिक और कैल्डियन अंक शास्त्र में नामांक कैसे काम करता है, अक्षरों के मान और नाम संख्या का प्रभाव जानें।",
        section: lseo?.section ?? BREADCRUMB_LABELS.numerology.hi,
        crumbTitle: lseo?.crumbTitle ?? "नामांक",
        updated: NAMANK_UPDATED,
        faqs: getLocalizedNamankHubFaqs("hi", NAMANK_HUB_FAQS),
        keywords: ["नामांक गाइड", "नाम का अंक", "namank in hindi", "कैल्डियन अंक ज्योतिष"],
        page: undefined,
        pair: undefined,
        numPage: undefined,
      };
    }

    const { getHindiMulankPage } = await import("@/data/hi-mulank");
    const hiPage = getHindiMulankPage(params.slug);
    if (hiPage) {
      if (!cachedHindiMulankScreen) {
        const mod = await import("@/screens/hi/HindiMulankNumberScreen");
        cachedHindiMulankScreen = mod.HindiMulankNumberScreen;
      }
      return { hubKey: undefined, page: hiPage, pair: undefined, numPage: undefined };
    }

    const [{ getMulankBhagyankPair }, { getNumerologyPage }] = await Promise.all([
      import("@/data/mulank-bhagyank-pairs"),
      import("@/data/numerology"),
    ]);
    const pair = getMulankBhagyankPair(params.slug);
    if (pair) {
      if (!cachedNumerologyNumberScreen) {
        const mod = await import("@/screens/NumerologyNumberScreen");
        cachedNumerologyNumberScreen = mod.NumerologyNumberScreen;
      }
      return { hubKey: undefined, page: undefined, pair, numPage: undefined };
    }

    const numPage = getNumerologyPage(params.slug);
    if (numPage) {
      const [{ buildLocalizedNumerologyContent }] = await Promise.all([
        import("@/locales/life-path-i18n"),
        cachedNumerologyNumberScreen
          ? Promise.resolve()
          : import("@/screens/NumerologyNumberScreen").then((mod) => {
              cachedNumerologyNumberScreen = mod.NumerologyNumberScreen;
            }),
      ]);
      const localizedNum = await buildLocalizedNumerologyContent(numPage, "hi");
      return { hubKey: undefined, page: undefined, pair: undefined, numPage, localizedNum };
    }

    throw notFound();
  },
  head: ({ params, loaderData }) => {
    if (loaderData?.hubKey) {
      const path = `/hi/numerology/${params.slug}`;
      const enPath = `/numerology/${params.slug}`;
      return {
        meta: buildContentMeta({
          path,
          title: loaderData.title,
          description: loaderData.description,
          keywords: loaderData.keywords,
          exactTitle: true,
          locale: "hi_IN",
        }),
        links: [
          { rel: "canonical", href: `${SITE_URL}${path}` },
          ...getAllHreflangLinks(enPath, SITE_URL),
        ],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify(
              buildPageJsonLd({
                path,
                title: loaderData.title,
                description: loaderData.description,
                inLanguage: "hi",
                homeLabel: t("nav.home", "hi"),
                keywords: loaderData.keywords,
                about: [loaderData.section, "AstroFree"],
                crumbs: [
                  { name: t("numerology.navLabel", "hi"), path: "/hi/numerology" },
                  { name: loaderData.crumbTitle, path },
                ],
                faqs: loaderData.faqs,
                article: { updated: loaderData.updated, section: loaderData.section },
                webApp:
                  loaderData.hubKey === "compatibility"
                    ? { name: loaderData.title.replace(/\s*\|.*$/, "") }
                    : undefined,
              }),
            ),
          },
        ],
      };
    }

    const page = loaderData?.page;
    const pair = loaderData?.pair;
    const numPage = loaderData?.numPage;
    if (page) {
      const path = `/hi/numerology/${params.slug}`;
      const enPath = `/numerology/${page.enSlug}`;
      return {
        meta: buildContentMeta({
          path,
          title: page.title,
          description: page.description,
          keywords: page.keywords,
          locale: "hi_IN",
        }),
        links: [
          { rel: "canonical", href: `${SITE_URL}${path}` },
          ...getAllHreflangLinks(enPath, SITE_URL),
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
                inLanguage: "hi",
                homeLabel: "मुख्य पृष्ठ",
                section: "वैदिक अंक शास्त्र (मूलांक)",
                keywords: page.keywords,
                about: [page.label, "मूलांक", "अंक शास्त्र", "Vedic Numerology"],
                crumbs: [
                  { name: "हिंदी केंद्र", path: "/hi" },
                  { name: "मूलांक", path: "/hi/numerology/mulank" },
                  { name: page.label, path },
                ],
                faqs: buildMergedMulankFaqs(page.number, page.faqs, "hi"),
                wordCount: page.wordCount + estimateMulankReferenceWordBonus(page.number, "hi"),
                isAccessibleForFree: true,
              }),
            ),
          },
        ],
      };
    }

    const fallback = pair ?? numPage;
    if (!fallback) {
      return { meta: [{ title: "पृष्ठ उपलब्ध नहीं" }, { name: "robots", content: "noindex" }] };
    }
    const path = `/hi/numerology/${params.slug}`;
    const enPath = `/numerology/${params.slug}`;
    const nseo = pair
      ? getLocalizedNumerologySeo("pair", pair, "hi")
      : getLocalizedNumerologySeo("numerology", numPage!, "hi");
    const localPair = pair ? getLocalizedMulankBhagyankPair(pair.mulank, pair.bhagyank, "hi") : undefined;
    const pairFaqs = localPair?.faqs;
    const effectiveKeywords = localPair ? localPair.keywords : [...fallback.keywords, "Hindi"];
    return {
      meta: buildContentMeta({
        path,
        title: nseo.title,
        description: nseo.description,
        keywords: effectiveKeywords,
        exactTitle: true,
        locale: "hi_IN",
      }),
      links: [
        { rel: "canonical", href: `${SITE_URL}${path}` },
        ...getAllHreflangLinks(enPath, SITE_URL),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildContentJsonLd({
              path,
              title: nseo.title,
              description: nseo.description,
              updated: fallback.updated,
              inLanguage: "hi",
              homeLabel: t("nav.home", "hi"),
              section: nseo.section,
              keywords: effectiveKeywords,
              about: [
                nseo.crumbName,
                nseo.section ?? BREADCRUMB_LABELS.numerology.hi,
                BREADCRUMB_LABELS.mulank.hi,
                BREADCRUMB_LABELS.bhagyank.hi,
              ],
              crumbs: [
                { name: t("numerology.navLabel", "hi"), path: "/hi/numerology" },
                { name: nseo.crumbName, path },
              ],
              faqs: pairFaqs ?? (numPage ? getLocalizedNumerologyFaqs(numPage, "hi") : fallback.faqs),
              ...(localPair
                ? {
                    wordCount: countMulankPairWords(
                      localPair,
                      buildMulankPairExtras(localPair.mulank, localPair.bhagyank, "hi"),
                    ),
                    isAccessibleForFree: true,
                  }
                : {}),
            }),
          ),
        },
      ],
    };
  },
  component: HindiNumerologySlugComponent,
});

function HindiNumerologySlugComponent() {
  const data = Route.useLoaderData();
  if (data.hubKey) {
    const Screen = cachedHubScreens.get(data.hubKey);
    if (!Screen) return null;
    return (
      <LocaleProvider lang="hi">
        <Screen />
      </LocaleProvider>
    );
  }
  if (data.page) {
    const Screen = cachedHindiMulankScreen;
    if (!Screen) return null;
    return (
      <LocaleProvider lang="hi">
        <Screen />
      </LocaleProvider>
    );
  }
  const Screen = cachedNumerologyNumberScreen;
  if (!Screen) return null;
  return (
    <LocaleProvider lang="hi">
      <Screen />
    </LocaleProvider>
  );
}
