import { createFileRoute } from "@tanstack/react-router";
import { t } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/language";
import { buildContentMeta, buildPageJsonLd } from "@/lib/content-seo";
import { SITE_URL } from "@/lib/site";
import { getAllHreflangLinks } from "@/locales";
import { HomeScreen } from "./index";

const PATH = "/hi";

export const Route = createFileRoute("/hi/")({
  head: () => {
    const title = t("seo.home.title", "hi");
    const description = t("seo.home.desc", "hi");
    return {
      meta: buildContentMeta({
        path: PATH,
        title,
        description,
        exactTitle: true,
        locale: "hi_IN",
        keywords: [
          "फ्री टैरो कार्ड रीडिंग",
          "मूलांक अंक ज्योतिष हिंदी",
          "वैदिक अंक शास्त्र",
          "मूलांक 1 से 9",
          "टैरो कार्ड हिंदी में",
        ],
      }),
      links: [
        { rel: "canonical", href: `${SITE_URL}${PATH}` },
        ...getAllHreflangLinks("/", SITE_URL),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildPageJsonLd({
              path: PATH,
              title,
              description,
              inLanguage: "hi",
              homeLabel: t("nav.home", "hi"),
              crumbs: [{ name: "हिन्दी", path: PATH }],
              faqs: [
                { question: t("faq.q1", "hi"), answer: t("faq.a1", "hi") },
                { question: t("faq.q6", "hi"), answer: t("faq.a6", "hi") },
                { question: t("faq.q7", "hi"), answer: t("faq.a7", "hi") },
                { question: t("faq.q2", "hi"), answer: t("faq.a2", "hi") },
                { question: t("faq.q3", "hi"), answer: t("faq.a3", "hi") },
                { question: t("faq.q4", "hi"), answer: t("faq.a4", "hi") },
                { question: t("faq.q5", "hi"), answer: t("faq.a5", "hi") },
              ],
              article: {
                published: "2026-11-19",
                updated: "2026-11-19",
                section: "Hindi Tarot & Vedic Numerology",
              },
            }),
          ),
        },
      ],
    };
  },
  component: HindiHomeComponent,
});

function HindiHomeComponent() {
  return (
    <LocaleProvider lang="hi">
      <HomeScreen />
    </LocaleProvider>
  );
}
