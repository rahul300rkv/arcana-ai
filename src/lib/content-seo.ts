import { SITE_URL, SITE_NAME } from "@/lib/site";
import { PRIMARY_SOURCE_URLS } from "@/data/sources";

const LOCALE_PREFIX_SET = new Set([
  "hi",
  "hinglish",
  "bn",
  "te",
  "mr",
  "ta",
  "gu",
  "kn",
  "ml",
  "pa",
  "or",
  "as",
]);

function resolveHomeUrl(path: string, homePath?: string): string {
  if (homePath) {
    return homePath === "/" ? SITE_URL : `${SITE_URL}${homePath.startsWith("/") ? homePath : `/${homePath}`}`;
  }
  const seg = path.split("/")[1];
  return seg && LOCALE_PREFIX_SET.has(seg) ? `${SITE_URL}/${seg}` : SITE_URL;
}

interface JsonLdArgs {
  path: string;
  title: string;
  description: string;
  image?: string;
  published?: string;
  updated: string;
  inLanguage?: string;
  homeLabel?: string;
  homePath?: string;
  section?: string;
  keywords?: string[];
  about?: string[];
  crumbs: { name: string; path: string }[];
  faqs: { question: string; answer: string }[];
  webApp?: { name: string; category?: string };
  wordCount?: number;
  isAccessibleForFree?: boolean;
  imageCaption?: string;
  representativeOfPage?: boolean;
}

function buildAboutNodes(about?: string[], section?: string) {
  const terms = about && about.length > 0 ? about : section ? [section] : [];
  return terms.slice(0, 8).map((term) => ({
    "@type": "Thing",
    name: term,
  }));
}

/** WebPage + Article + BreadcrumbList + optional FAQPage / WebApplication graph for a content page. */
export function buildContentJsonLd({
  path,
  title,
  description,
  image,
  published,
  updated,
  inLanguage = "en",
  homeLabel = "Home",
  homePath,
  section,
  keywords,
  about,
  crumbs,
  faqs,
  webApp,
  wordCount,
  isAccessibleForFree,
  imageCaption,
  representativeOfPage = true,
}: JsonLdArgs) {
  const url = `${SITE_URL}${path}`;
  const homeUrl = resolveHomeUrl(path, homePath);
  const publishedDate = published ?? updated;
  const aboutNodes = buildAboutNodes(about, section);
  const imageId = image ? `${url}#primaryimage` : undefined;
  const imageUrl = image ? `${SITE_URL}${image}` : undefined;

  const graph: Record<string, unknown>[] = [
    ...(imageId && imageUrl
      ? [
          {
            "@type": "ImageObject",
            "@id": imageId,
            url: imageUrl,
            contentUrl: imageUrl,
            caption: imageCaption ?? title,
            inLanguage,
            representativeOfPage,
          },
        ]
      : []),
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: title,
      description,
      datePublished: publishedDate,
      dateModified: updated,
      inLanguage,
      publishingPrinciples: `${SITE_URL}/editorial-policy`,
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
      ...(imageId ? { primaryImageOfPage: { "@id": imageId } } : {}),
      ...(aboutNodes.length > 0 ? { about: aboutNodes } : {}),
    },
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: title,
      description,
      inLanguage,
      ...(imageId ? { image: { "@id": imageId } } : {}),
      dateModified: updated,
      datePublished: publishedDate,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publishingPrinciples: `${SITE_URL}/editorial-policy`,
      ...(section ? { articleSection: section } : {}),
      ...(keywords && keywords.length > 0 ? { keywords: keywords.slice(0, 12).join(", ") } : {}),
      ...(aboutNodes.length > 0 ? { about: aboutNodes } : {}),
      ...(typeof wordCount === "number" && wordCount > 0 ? { wordCount } : {}),
      ...(typeof isAccessibleForFree === "boolean" ? { isAccessibleForFree } : {}),
      genre: "Reference",
      educationalUse: "Cultural study and personal reflection",
      citation: PRIMARY_SOURCE_URLS,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: homeLabel, item: homeUrl },
        ...crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: c.name,
          item: `${SITE_URL}${c.path}`,
        })),
      ],
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      inLanguage,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  if (webApp) {
    graph.push({
      "@type": "WebApplication",
      name: webApp.name,
      url,
      inLanguage,
      datePublished: publishedDate,
      dateModified: updated,
      applicationCategory: webApp.category ?? "LifestyleApplication",
      operatingSystem: "Any",
      description,
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** Standard title/description/OG/Twitter/canonical meta for a content page. */
export function buildContentMeta({
  path,
  title,
  description,
  keywords,
  image,
  exactTitle = false,
  locale,
  noindex = false,
}: {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  image?: string;
  exactTitle?: boolean;
  locale?: string;
  noindex?: boolean;
}) {
  const url = `${SITE_URL}${path}`;
  const absoluteImage = image ? `${SITE_URL}${image}` : undefined;
  return [
    { title: exactTitle ? title : `${title} | ${SITE_NAME}` },
    { name: "description", content: description },
    { name: "keywords", content: keywords.join(", ") },
    {
      name: "robots",
      content: noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "article" },
    { property: "og:url", content: url },
    { property: "og:site_name", content: SITE_NAME },
    ...(locale ? [{ property: "og:locale", content: locale }] : []),
    ...(absoluteImage ? [{ property: "og:image", content: absoluteImage }] : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(absoluteImage ? [{ name: "twitter:image", content: absoluteImage }] : []),
  ];
}

interface PageJsonLdArgs {
  path: string;
  title: string;
  description: string;
  inLanguage?: string;
  homeLabel?: string;
  homePath?: string;
  keywords?: string[];
  about?: string[];
  /** Breadcrumb trail after Home. */
  crumbs: { name: string; path: string }[];
  faqs?: { question: string; answer: string }[];
  /** Adds an Article node for editorial pages (guides, policies). */
  article?: { published?: string; updated: string; section?: string };
  webApp?: { name: string; category?: string };
}

/** WebPage (+ Breadcrumb, optional FAQPage / Article / WebApplication) graph for a static page. */
export function buildPageJsonLd({
  path,
  title,
  description,
  inLanguage = "en",
  homeLabel = "Home",
  homePath,
  keywords,
  about,
  crumbs,
  faqs,
  article,
  webApp,
}: PageJsonLdArgs) {
  const url = `${SITE_URL}${path}`;
  const homeUrl = resolveHomeUrl(path, homePath);
  const publishedDate = article?.published ?? article?.updated;
  const aboutNodes = buildAboutNodes(about, article?.section);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: title,
      description,
      ...(article ? { datePublished: publishedDate, dateModified: article.updated } : {}),
      inLanguage,
      publishingPrinciples: `${SITE_URL}/editorial-policy`,
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
      ...(aboutNodes.length > 0 ? { about: aboutNodes } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: homeLabel, item: homeUrl },
        ...crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: c.name,
          item: `${SITE_URL}${c.path}`,
        })),
      ],
    },
  ];

  if (article) {
    graph.push({
      "@type": "Article",
      "@id": `${url}#article`,
      headline: title,
      description,
      inLanguage,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publishingPrinciples: `${SITE_URL}/editorial-policy`,
      datePublished: publishedDate,
      dateModified: article.updated,
      ...(article.section ? { articleSection: article.section } : {}),
      ...(keywords && keywords.length > 0 ? { keywords: keywords.slice(0, 12).join(", ") } : {}),
      ...(aboutNodes.length > 0 ? { about: aboutNodes } : {}),
      genre: "Reference",
      educationalUse: "Cultural study and personal reflection",
      citation: PRIMARY_SOURCE_URLS,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      inLanguage,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  if (webApp) {
    graph.push({
      "@type": "WebApplication",
      name: webApp.name,
      url,
      inLanguage,
      ...(article ? { datePublished: publishedDate, dateModified: article.updated } : {}),
      applicationCategory: webApp.category ?? "LifestyleApplication",
      operatingSystem: "Any",
      description,
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
