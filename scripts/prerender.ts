import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { getLocaleFromPath } from "../src/locales/index";

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, "dist");
const SSR_DIR = path.join(ROOT_DIR, ".ssr-dist");
const SITEMAP_PATH = path.join(ROOT_DIR, "public", "sitemap.xml");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");

const HEAD_META_RE = /<!--HEAD_META_START-->[\s\S]*?<!--HEAD_META_END-->/;
const ROOT_PLACEHOLDER = '<div id="root"><!--APP_HTML--></div>';

function extractRoutesFromSitemap(xml: string): string[] {
  const routes: string[] = [];
  const locRe = /<loc>(.*?)<\/loc>/g;
  let match: RegExpExecArray | null;
  while ((match = locRe.exec(xml)) !== null) {
    const raw = match[1].trim();
    const pathname = new URL(raw).pathname || "/";
    const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    routes.push(normalized);
  }
  return Array.from(new Set(routes));
}

async function loadSsrModule() {
  const candidates = [
    path.join(SSR_DIR, "entry-server.js"),
    path.join(SSR_DIR, "entry-server.mjs"),
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) {
    throw new Error(`SSR bundle not found in ${SSR_DIR}. Expected entry-server.js or .mjs.`);
  }
  return (await import(pathToFileURL(found).href)) as {
    renderRoute: (urlPath: string) => Promise<{
      appHtml: string;
      headHtml: string;
      statusCode: number;
    }>;
  };
}

async function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Client build template missing at ${TEMPLATE_PATH}`);
  }
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error(`Sitemap missing at ${SITEMAP_PATH}`);
  }

  const templateHtml = fs.readFileSync(TEMPLATE_PATH, "utf8");
  if (!HEAD_META_RE.test(templateHtml)) {
    throw new Error("Template dist/index.html is missing <!--HEAD_META_START-->...<!--HEAD_META_END--> markers.");
  }
  if (!templateHtml.includes(ROOT_PLACEHOLDER)) {
    throw new Error(`Template dist/index.html is missing placeholder: ${ROOT_PLACEHOLDER}`);
  }

  const sitemapXml = fs.readFileSync(SITEMAP_PATH, "utf8");
  const routes = extractRoutesFromSitemap(sitemapXml);
  if (routes.length === 0) {
    throw new Error("No routes extracted from public/sitemap.xml");
  }

  const { renderRoute } = await loadSsrModule();
  const failures: string[] = [];

  for (const routePath of routes) {
    const { appHtml, headHtml, statusCode } = await renderRoute(routePath);
    if (statusCode !== 200 || !appHtml.trim()) {
      failures.push(`${routePath} (status=${statusCode}, len=${appHtml.length})`);
      continue;
    }

    const bcp47 = getLocaleFromPath(routePath).meta.bcp47;
    const withLang =
      bcp47 !== "en"
        ? templateHtml.replace('<html lang="en">', `<html lang="${bcp47}">`)
        : templateHtml;
    const withHead = withLang.replace(
      HEAD_META_RE,
      `<!--HEAD_META_START-->\n    ${headHtml}\n    <!--HEAD_META_END-->`,
    );
    const finalHtml = withHead.replace(
      ROOT_PLACEHOLDER,
      `<div id="root" data-prerendered-path="${routePath}">${appHtml}</div>`,
    );

    const outFile =
      routePath === "/"
        ? path.join(DIST_DIR, "index.html")
        : path.join(DIST_DIR, routePath.slice(1), "index.html");

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, finalHtml, "utf8");
  }

  // Real 404 page: Vercel serves dist/404.html with HTTP 404 for any path that
  // has no file and no matching rewrite. noindex, no canonical, no homepage content.
  const notFoundHead =
    "<!--HEAD_META_START-->\n    <title>Page not found | AstroFree</title>\n" +
    '    <meta name="robots" content="noindex, nofollow" />\n    <!--HEAD_META_END-->';
  const notFoundHtml = templateHtml
    .replace(HEAD_META_RE, notFoundHead)
    .replace(ROOT_PLACEHOLDER, '<div id="root"></div>');
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), notFoundHtml, "utf8");

  // Neutral SPA shell for valid client-rendered routes that are not prerendered
  // (private pages, synthesized tarot combinations). dist/index.html is the homepage,
  // so reusing it would give those URLs the homepage title and canonical.
  const shellHead =
    "<!--HEAD_META_START-->\n    <title>AstroFree</title>\n    <!--HEAD_META_END-->";
  const shellHtml = templateHtml
    .replace(HEAD_META_RE, shellHead)
    .replace(ROOT_PLACEHOLDER, '<div id="root"></div>');
  fs.writeFileSync(path.join(DIST_DIR, "app-shell.html"), shellHtml, "utf8");

  if (failures.length > 0) {
    throw new Error(`Prerender failed for ${failures.length} route(s): ${failures.join(", ")}`);
  }

  // Regression guard: no non-English life-path / master-number page may render the English body.
  // Translated body text reaches these pages through two paths (the page-specific overlay in
  // numerology-pages-i18n.ts, or the template-based `localizedNum` content). If an outdated copy of
  // NumerologyNumberScreen.tsx drops both, every language silently falls back to English with no build error.
  {
    const { NUMEROLOGY_PAGES } = await import("../src/data/numerology");
    const codes = ["hi", "mr", "bn", "te", "gu", "ta", "kn", "ml", "pa", "or", "as"];
    const norm = (t: string) =>
      t
        .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<head>[\s\S]*?<\/head>|<[^>]+>/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&#x27;|&#39;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, " ");
    const leaked: string[] = [];
    for (const page of NUMEROLOGY_PAGES) {
      const probe = norm(page.meaning[0] ?? page.quickAnswer).slice(0, 60);
      for (const code of codes) {
        const file = path.join(DIST_DIR, code, "numerology", page.slug, "index.html");
        if (!fs.existsSync(file)) continue;
        if (norm(fs.readFileSync(file, "utf8")).includes(probe)) leaked.push(`/${code}/numerology/${page.slug}`);
      }
    }
    if (leaked.length > 0) {
      throw new Error(
        `Non-English life-path pages are rendering English body text (${leaked.length} pages, e.g. ${leaked
          .slice(0, 3)
          .join(", ")}). Check src/screens/NumerologyNumberScreen.tsx still applies ` +
          `localizeNumerologyPage() and/or the localizedNum (loc) content.`,
      );
    }
  }

  console.log(`Successfully prerendered ${routes.length} routes into dist/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
