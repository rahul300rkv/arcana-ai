import { useLoaderData } from "@tanstack/react-router";
import { Link } from "@/components/LocalizedLink";
import {
  BookOpen,
  Briefcase,
  Compass,
  Eye,
  HeartHandshake,
  HelpCircle,
  HeartPulse,
  Lightbulb,
  MoonStar,
  NotebookPen,
  RefreshCw,
  Sparkles,
  Timer,
} from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { InfoGrid } from "@/components/content/InfoGrid";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { RelatedCards } from "@/components/content/RelatedCards";
import { PrevNextNav } from "@/components/content/PrevNextNav";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { CardFront } from "@/components/tarot/CardFront";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { getCardById } from "@/lib/tarot/engine";
import { getCardKeywords, useQuickDeck } from "@/lib/tarot/card-i18n";
import { getTarotPage, TAROT_PAGES, type TarotPage, type YesNo } from "@/data/tarot";
import { getCombinationsForCard } from "@/data/tarot-combinations";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/language";
import { SITE_URL } from "@/lib/site";
import { getLocalizedTarotCardFaqs } from "@/locales/faqs-i18n";
import {
  countLocalizedTarotWords,
  getLocalizedTarotCopy,
  useLocalizedTarotCards,
} from "@/locales/tarot-cards";
import { getLocalizedCombo } from "@/locales/tarot-combos-i18n";
import { getCardSymbols, getSymbolsUi } from "@/data/tarot-symbols";
import {
  CARD_SCREEN_EXTRA,
  getLocalizedArcana,
  getLocalizedCardH1,
  getLocalizedCardNameBySlug,
  getLocalizedCardSummaryLead,
  getLocalizedElement,
  getLocalizedPlanet,
  getLocalizedSuit,
  getLocalizedTimeline,
  getLocalizedZodiac,
} from "@/locales/card-terms";

function firstSentence(text: string): string {
  const clean = text.trim();
  if (!clean) return "";
  const match = clean.match(/^.+?[।.!?](?=\s|$)/u);
  if (match && match[0].length >= 24) return match[0];
  return clean.length > 220 ? `${clean.slice(0, 217).trimEnd()}…` : clean;
}

const VERDICT_BADGE: Record<YesNo, string> = {
  yes: "border-emerald-400/50 bg-emerald-500/15 text-emerald-200",
  no: "border-rose-400/50 bg-rose-500/15 text-rose-200",
  maybe: "border-[color-mix(in_oklab,var(--gold)_55%,transparent)] bg-[color-mix(in_oklab,var(--gold)_15%,transparent)] text-[color:var(--gold)]",
};

export function TarotCardScreen() {
  const { page } = useLoaderData({ strict: false }) as { page: TarotPage };
  const [language] = useLanguage();
  const t = useTranslate();
  useQuickDeck(language);
  useLocalizedTarotCards(language);
  const locCopy = getLocalizedTarotCopy(page, language);
  const extra = CARD_SCREEN_EXTRA[language];
  const card = getCardById(page.id);
  const path = `/tarot/${page.slug}`;
  const index = TAROT_PAGES.findIndex((p) => p.slug === page.slug);
  const prev = index > 0 ? TAROT_PAGES[index - 1] : undefined;
  const next = index >= 0 && index < TAROT_PAGES.length - 1 ? TAROT_PAGES[index + 1] : undefined;
  const combinations = getCombinationsForCard(page.slug);
  const symbols = getCardSymbols(page.id, language);
  const symbolsUi = getSymbolsUi(language);

  const verdictLabel: Record<YesNo, string> = {
    yes: t("tarotUi.yes"),
    no: t("tarotUi.no"),
    maybe: t("tarotUi.maybe"),
  };

  const locName = getLocalizedCardNameBySlug(page.slug, page.name, language);
  const headingName = language === "en" && page.altName ? `${page.altName} (${page.name})` : locName;
  const pageH1 = getLocalizedCardH1(
    page.slug,
    language === "en" && page.altName ? `${page.altName} (${page.name})` : page.name,
    language,
  );
  const locArcana = getLocalizedArcana(page.arcana, language);
  const locSuit = page.suit ? getLocalizedSuit(page.suit, language) : t("tarotUi.majorNone");
  const locElement = getLocalizedElement(page.element, language);
  const locPlanet = getLocalizedPlanet(page.planet, language);
  const locZodiac = getLocalizedZodiac(page.zodiac, language);
  const summaryLead = getLocalizedCardSummaryLead(
    {
      slug: page.slug,
      name: page.name,
      arcana: page.arcana,
      element: page.element,
      planet: page.planet,
      yesNoUpright: verdictLabel[page.yesNo],
      yesNoRev: verdictLabel[page.yesNoReversed],
    },
    language,
  );

  const uprightKeywords = locCopy?.uprightKeywords ?? page.uprightKeywords;
  const reversedKeywords = locCopy?.reversedKeywords ?? page.reversedKeywords;
  const cardOfTheDay = locCopy?.cardOfTheDay ?? page.cardOfTheDay;
  const numberLabel = locCopy?.numberLabel ?? page.numberLabel;
  const archetype = locCopy?.archetype ?? page.archetype;
  const overview = locCopy?.overview ?? page.overview;
  const upright = locCopy?.upright ?? page.upright;
  const reversed = locCopy?.reversed ?? page.reversed;
  const outcomeUpright = locCopy?.outcomeUpright ?? page.outcomeUpright;
  const outcomeReversed = locCopy?.outcomeReversed ?? page.outcomeReversed;
  const timeline = locCopy?.timeline ?? page.timeline;
  const love = locCopy?.love ?? page.love;
  const career = locCopy?.career ?? page.career;
  const finance = locCopy?.finance ?? page.finance;
  const health = locCopy?.health ?? page.health;
  const spiritual = locCopy?.spiritual ?? page.spiritual;
  const yesNoText = locCopy?.yesNoText ?? page.yesNoText;
  const yesNoReversedText = locCopy?.yesNoReversedText ?? page.yesNoReversedText;
  const advice = locCopy?.advice ?? page.advice;
  const journalPrompts = locCopy?.journalPrompts ?? page.journalPrompts;
  const meditation = locCopy?.meditation ?? page.meditation;
  const affirmation = locCopy?.affirmation ?? page.affirmation;
  const faqs = getLocalizedTarotCardFaqs(page, language, locCopy);
  const displayWordCount =
    language === "en" || !locCopy ? page.wordCount : countLocalizedTarotWords(locCopy, faqs);
  const displayReadingMinutes =
    language === "en" || !locCopy
      ? page.readingMinutes
      : Math.max(3, Math.round(displayWordCount / 200));

  return (
    <ArticleLayout
      crumbs={[{ label: t("tarotUi.all78Cards"), to: "/tarot" }, { label: locName }]}
      eyebrow={`${locArcana}${page.suit ? ` · ${locSuit}` : ""}`}
      title={pageH1}
      intro={language === "en" ? page.intro : (locCopy?.intro ?? `${summaryLead} ${page.intro}`)}
      url={`${SITE_URL}${path}`}
      published={page.published}
      updated={page.updated}
      readingMinutes={displayReadingMinutes}
      wordCount={displayWordCount}
      aside={
        card ? (
          <div className="aspect-[2/3] w-full">
            <CardFront card={card} eager />
          </div>
        ) : null
      }
      afterHeader={
        <section
          aria-label={`${headingName} — ${t("tarotUi.quickSummary")}`}
          className="rounded-2xl border border-[color-mix(in_oklab,var(--gold)_42%,transparent)] bg-[color-mix(in_oklab,var(--bg-elevated,#14111d)_88%,transparent)] p-5 shadow-[0_12px_36px_-18px_rgba(212,175,55,0.35)] sm:p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--gold)]">
            {t("tarotUi.quickSummary")}
          </p>
          {language === "en" && page.directAnswer && (
            <p className="mt-2.5 text-sm leading-relaxed text-foreground/95 sm:text-[15px]">
              {page.directAnswer}
            </p>
          )}
          {language === "en" && (page.asFeelings || page.asActions) && (
            <nav
              aria-label="Jump to section"
              className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs"
            >
              <span className="uppercase tracking-[0.14em] text-muted-foreground">Jump to:</span>
              <a
                href="#upright-meaning"
                className="font-semibold text-[color:var(--gold)] underline underline-offset-4 hover:opacity-85"
              >
                Upright
              </a>
              <a
                href="#reversed-meaning"
                className="font-semibold text-[color:var(--aurora-1)] underline underline-offset-4 hover:opacity-85"
              >
                Reversed
              </a>
              <a
                href="#love"
                className="text-foreground/85 underline underline-offset-4 hover:text-[color:var(--gold)]"
              >
                Love
              </a>
              {page.asFeelings && (
                <a
                  href="#as-feelings"
                  className="text-foreground/85 underline underline-offset-4 hover:text-[color:var(--gold)]"
                >
                  As Feelings
                </a>
              )}
              {page.asActions && (
                <a
                  href="#as-actions"
                  className="text-foreground/85 underline underline-offset-4 hover:text-[color:var(--gold)]"
                >
                  As Actions
                </a>
              )}
              <a
                href="#yes-no"
                className="text-foreground/85 underline underline-offset-4 hover:text-[color:var(--gold)]"
              >
                Yes / No
              </a>
            </nav>
          )}

          <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-white/[0.04] text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">{headingName}</th>
                  <th className="px-4 py-3 font-semibold text-[color:var(--gold)]">
                    {t("tarotUi.upright")}
                  </th>
                  <th className="px-4 py-3 font-semibold text-[color:var(--aurora-1)]">
                    {t("tarotUi.reversed")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <th scope="row" className="px-4 py-3 align-top text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {t("tarotUi.yesNoVerdict")}
                  </th>
                  <td className="px-4 py-3 align-top">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${VERDICT_BADGE[page.yesNo]}`}
                    >
                      {verdictLabel[page.yesNo]}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${VERDICT_BADGE[page.yesNoReversed]}`}
                    >
                      {verdictLabel[page.yesNoReversed]}
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 align-top text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {extra.keywordsLabel}
                  </th>
                  <td className="px-4 py-3 align-top text-foreground/95">
                    {uprightKeywords.join(", ")}
                  </td>
                  <td className="px-4 py-3 align-top text-foreground/95">
                    {reversedKeywords.join(", ")}
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 align-top text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {t("tarotUi.overview")}
                  </th>
                  <td className="px-4 py-3 align-top leading-relaxed text-muted-foreground">
                    {firstSentence(upright[0] ?? page.intro)}
                  </td>
                  <td className="px-4 py-3 align-top leading-relaxed text-muted-foreground">
                    {firstSentence(reversed[0] ?? "")}
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 align-top text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {extra.outcomeLabel}
                  </th>
                  <td className="px-4 py-3 align-top leading-relaxed text-muted-foreground">
                    {firstSentence(outcomeUpright)}
                  </td>
                  <td className="px-4 py-3 align-top leading-relaxed text-muted-foreground">
                    {firstSentence(outcomeReversed)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-5 border-t border-white/10 pt-5">
            <h2 className="font-display text-lg text-foreground sm:text-xl">
              {language === "en"
                ? page.cardOfTheDayTitle
                : `${locName} — ${
                    (
                      {
                        hi: "आज का कार्ड (Card of the Day)",
                        hinglish: "Card of the Day (Aaj ka Card)",
                        bn: "আজকের কার্ড (Card of the Day)",
                        te: "నేటి కార్డ్ (Card of the Day)",
                        mr: "आजचे कार्ड (Card of the Day)",
                        ta: "இன்றைய அட்டை (Card of the Day)",
                        gu: "આજનું કાર્ડ (Card of the Day)",
                        kn: "ಇಂದಿನ ಕಾರ್ಡ್ (Card of the Day)",
                        ml: "ഇന്നത്തെ കാർഡ് (Card of the Day)",
                        pa: "ਅੱਜ ਦਾ ਕਾਰਡ (Card of the Day)",
                        or: "ଆଜିର କାର୍ଡ (Card of the Day)",
                        as: "আজিৰ কাৰ্ড (Card of the Day)",
                      } as Record<string, string>
                    )[language] ?? t("tarotUi.drawDaily")
                  }`}
            </h2>
            <dl className="mt-3 grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
                  {t("tarotUi.todaysEnergy")}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                  {cardOfTheDay.energy}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/90">
                  {t("tarotUi.leanInto")}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                  {cardOfTheDay.leanInto}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--aurora-1)]">
                  {t("tarotUi.watchOut")}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                  {cardOfTheDay.watchOutFor}
                </dd>
              </div>
            </dl>
            {(love[0] || career[0]) && (
              <dl className="mt-4 grid gap-4 border-t border-white/10 pt-4 text-sm sm:grid-cols-2">
                {love[0] && (
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
                      {t("tarotUi.loveHeading")}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {firstSentence(love[0])}
                    </dd>
                  </div>
                )}
                {career[0] && (
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/90">
                      {t("tarotUi.careerHeading")}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {firstSentence(career[0])}
                    </dd>
                  </div>
                )}
              </dl>
            )}
          </div>

          {symbols.length > 0 && (
            <div className="mt-4 border-t border-white/10 pt-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
                {symbolsUi.quickLabel}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                {symbols.map((s) => s.name).join(" · ")}{" "}
                <a
                  href="#symbols"
                  className="ml-1 inline-block text-xs font-semibold text-[color:var(--gold)] underline underline-offset-4"
                >
                  ↓
                </a>
              </p>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs">
            <Link
              to="/tarot/one-card"
              className="font-semibold text-[color:var(--gold)] underline underline-offset-4 hover:opacity-85"
            >
              {t("tarotUi.drawDaily")} →
            </Link>
            <Link
              to="/yes-no-tarot"
              className="text-foreground/85 underline underline-offset-4 hover:text-[color:var(--gold)]"
            >
              {t("tarotUi.yesNoOracle")} →
            </Link>
            <Link
              to="/what-do-reversed-tarot-cards-mean"
              className="text-foreground/85 underline underline-offset-4 hover:text-[color:var(--gold)]"
            >
              {t("tarotUi.reversedGuide")}
            </Link>
          </div>
        </section>
      }
    >
      <ContentSection id="correspondences" title={t("tarotUi.cardAtGlance")} icon={Compass}>
        <InfoGrid
          items={[
            { label: t("tarotUi.cardNumber"), value: numberLabel },
            { label: t("tarotUi.arcana"), value: locArcana },
            { label: t("tarotUi.suit"), value: locSuit },
            { label: t("tarotUi.element"), value: locElement },
            ...(language === "ta" && page.planet.startsWith("Elemental")
              ? []
              : [{ label: t("tarotUi.planet"), value: locPlanet }]),
            { label: t("tarotUi.zodiac"), value: locZodiac },
            { label: t("tarotUi.archetype"), value: archetype },
          ]}
        />
      </ContentSection>

      <ContentSection id="overview" title={t("tarotUi.overview")} icon={BookOpen} paragraphs={overview} />

      {symbols.length > 0 && (
        <ContentSection
          id="symbols"
          title={`${headingName} — ${symbolsUi.sectionHeadingSuffix}`}
          icon={Eye}
        >
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            {symbolsUi.sectionSubheading}
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {symbols.map((sym) => (
              <GlassCard key={sym.id} className="p-5">
                <h3 className="font-display text-base text-[var(--gold)]">{sym.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sym.meaning}</p>
              </GlassCard>
            ))}
          </div>
        </ContentSection>
      )}

      <ContentSection id="meaning" title={`${headingName} — ${extra.meaningHeadingSuffix}`} icon={Sparkles}>
        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard id="upright-meaning" className="scroll-mt-24 p-6">
            <h3 className="font-display text-lg text-[var(--gold)]">{t("tarotUi.uprightMeaning")}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold uppercase tracking-[0.14em] text-[color:var(--gold)]">
                {extra.keywordsLabel}:
              </span>{" "}
              <span className="text-foreground/90">{uprightKeywords.join(", ")}</span>
            </p>
            <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
              {upright.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </GlassCard>
          <GlassCard id="reversed-meaning" className="scroll-mt-24 p-6">
            <h3 className="flex items-center gap-2 font-display text-lg text-[color:var(--aurora-1)]">
              <RefreshCw className="h-4 w-4" aria-hidden />
              {t("tarotUi.reversedMeaning")}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold uppercase tracking-[0.14em] text-[color:var(--aurora-1)]">
                {extra.keywordsLabel}:
              </span>{" "}
              <span className="text-foreground/90">{reversedKeywords.join(", ")}</span>
            </p>
            <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
              {reversed.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              {extra.reversedNotePrefix}{" "}
              <Link
                to="/what-do-reversed-tarot-cards-mean"
                className="text-[color:var(--gold)] hover:underline"
              >
                {extra.reversedNoteLink}
              </Link>
              .
            </p>
          </GlassCard>
        </div>
      </ContentSection>

      {language === "en" && page.deepDive && (
        <>
          <ContentSection
            id="real-life-example"
            title={page.deepDive.realLifeScenario.heading}
            icon={BookOpen}
            paragraphs={page.deepDive.realLifeScenario.paragraphs}
          />

          <ContentSection
            id="imagery-details"
            title={page.deepDive.imageryFocus.heading}
            icon={Eye}
          >
            <div
              className={
                page.deepDive.imageryFocus.items.length >= 3
                  ? "grid gap-4 md:grid-cols-3"
                  : page.deepDive.imageryFocus.items.length === 2
                    ? "grid gap-4 md:grid-cols-2"
                    : "grid gap-4"
              }
            >
              {page.deepDive.imageryFocus.items.map((item) => (
                <GlassCard key={item.detail} className="p-5">
                  <h3 className="font-display text-base text-[var(--gold)]">{item.detail}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.meaning}
                  </p>
                </GlassCard>
              ))}
            </div>
          </ContentSection>

          <ContentSection
            id="compare-cards"
            title={`How ${page.name} compares to related cards`}
            icon={Compass}
          >
            <div
              className={
                page.deepDive.compareCards.length >= 3
                  ? "grid gap-4 md:grid-cols-3"
                  : page.deepDive.compareCards.length === 2
                    ? "grid gap-4 md:grid-cols-2"
                    : "grid gap-4"
              }
            >
              {page.deepDive.compareCards.map((other) => (
                <GlassCard key={other.slug} className="flex flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base text-foreground">
                      <Link
                        to="/tarot/$slug"
                        params={{ slug: other.slug }}
                        className="text-[color:var(--gold)] hover:underline"
                      >
                        {other.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {other.difference}
                    </p>
                  </div>
                  <Link
                    to="/tarot/$slug"
                    params={{ slug: other.slug }}
                    className="mt-3 text-xs font-semibold text-[color:var(--gold)] hover:underline"
                  >
                    Read {other.name} meaning →
                  </Link>
                </GlassCard>
              ))}
            </div>
          </ContentSection>

          <ContentSection
            id="spread-scenarios"
            title={`If ${page.name} appears in your spread`}
            icon={Timer}
          >
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-white/[0.04] text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Spread position</th>
                    <th className="px-4 py-3 font-semibold">What it signals</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {page.deepDive.spreadScenarios.map((row) => (
                    <tr key={row.position}>
                      <th
                        scope="row"
                        className="px-4 py-3 align-top text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--gold)]"
                      >
                        {row.position}
                      </th>
                      <td className="px-4 py-3 align-top leading-relaxed text-muted-foreground">
                        {row.meaning}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ContentSection>

          <ContentSection
            id="common-mistakes"
            title={`Common reader mistakes with ${page.name}`}
            icon={Lightbulb}
          >
            <ul className="space-y-3">
              {page.deepDive.commonMistakes.map((mistake, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]"
                  />
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </ContentSection>
        </>
      )}

      <ContentSection
        id="future-outcome"
        title={`${headingName} — ${extra.outcomeHeadingSuffix}`}
        icon={Timer}
      >
        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard className="p-6">
            <h3 className="font-display text-lg text-[var(--gold)]">
              {t("tarotUi.futureUpright")}
            </h3>
            <p className="mt-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
              {outcomeUpright}
            </p>
          </GlassCard>
          <GlassCard className="p-6">
            <h3 className="font-display text-lg text-[color:var(--aurora-1)]">
              {t("tarotUi.futureReversed")}
            </h3>
            <p className="mt-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
              {outcomeReversed}
            </p>
          </GlassCard>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {timeline
            .filter((item) => item.label !== "Future")
            .map((item) => (
              <GlassCard key={item.label} className="p-5">
                <h3 className="font-display text-base text-[var(--gold)]">
                  {getLocalizedTimeline(item.label, language)} · {extra.positionSuffix}
                </h3>
                <p className="mt-2 text-base sm:text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </GlassCard>
            ))}
        </div>
      </ContentSection>

      <InArticleAd />

      <ContentSection
        id="love"
        title={`${headingName} — ${extra.loveHeadingSuffix}`}
        icon={HeartHandshake}
      >
        {language === "en" && page.loveDetail ? (
          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard className="p-6">
              <h3 className="font-display text-lg text-[var(--gold)]">
                {page.name} Upright in Love
              </h3>
              <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                {page.loveDetail.upright.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="font-display text-lg text-[color:var(--aurora-1)]">
                {page.name} Reversed in Love
              </h3>
              <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                {page.loveDetail.reversed.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </GlassCard>
          </div>
        ) : (
          <div className="space-y-4 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
            {love.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs">
          <Link to="/tarot/love" className="font-semibold text-[var(--gold)] hover:underline">
            {t("lfooter.s3")} →
          </Link>
          <Link to="/tarot/celtic-cross" className="text-foreground/85 hover:text-[var(--gold)] hover:underline">
            {t("lfooter.s1")} →
          </Link>
        </div>
      </ContentSection>

      {language === "en" && page.asFeelings && (
        <ContentSection
          id="as-feelings"
          title={`${headingName} as Feelings`}
          icon={HeartHandshake}
        >
          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard className="p-6">
              <h3 className="font-display text-lg text-[var(--gold)]">Upright as Feelings</h3>
              <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                {page.asFeelings.upright.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="font-display text-lg text-[color:var(--aurora-1)]">Reversed as Feelings</h3>
              <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                {page.asFeelings.reversed.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </GlassCard>
          </div>
        </ContentSection>
      )}

      <ContentSection
        id="career-finances"
        title={`${headingName} — ${extra.careerFinHeadingSuffix}`}
        icon={Briefcase}
      >
        {language === "en" && (page.careerDetail || page.financeDetail) ? (
          <div className="space-y-6">
            {page.careerDetail && (
              <div className="grid gap-6 md:grid-cols-2">
                <GlassCard className="p-6">
                  <h3 className="font-display text-lg text-[var(--gold)]">
                    Career Meaning — Upright
                  </h3>
                  <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                    {page.careerDetail.upright.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </GlassCard>
                <GlassCard className="p-6">
                  <h3 className="font-display text-lg text-[color:var(--aurora-1)]">
                    Career Meaning — Reversed
                  </h3>
                  <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                    {page.careerDetail.reversed.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </GlassCard>
              </div>
            )}
            {page.financeDetail && (
              <div className="grid gap-6 md:grid-cols-2">
                <GlassCard className="p-6">
                  <h3 className="font-display text-lg text-[var(--gold)]">
                    Finances Meaning — Upright
                  </h3>
                  <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                    {page.financeDetail.upright.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </GlassCard>
                <GlassCard className="p-6">
                  <h3 className="font-display text-lg text-[color:var(--aurora-1)]">
                    Finances Meaning — Reversed
                  </h3>
                  <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                    {page.financeDetail.reversed.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </GlassCard>
              </div>
            )}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard className="p-6">
              <h3 className="font-display text-lg text-[var(--gold)]">{t("tarotUi.careerHeading")}</h3>
              <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                {career.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="font-display text-lg text-[var(--gold)]">{t("tarotUi.moneyHeading")}</h3>
              <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                {finance.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </GlassCard>
          </div>
        )}
        <p className="mt-4 text-sm text-muted-foreground">
          {extra.careerNotePrefix}{" "}
          <Link to="/career-tarot-reading" className="text-[color:var(--gold)] hover:underline">
            {extra.careerNoteLink}
          </Link>
          .
        </p>
      </ContentSection>

      {language === "en" && page.asActions && (
        <ContentSection
          id="as-actions"
          title={`${headingName} as Actions`}
          icon={Compass}
        >
          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard className="p-6">
              <h3 className="font-display text-lg text-[var(--gold)]">Upright as Actions</h3>
              <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                {page.asActions.upright.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="font-display text-lg text-[color:var(--aurora-1)]">Reversed as Actions</h3>
              <div className="mt-3 space-y-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                {page.asActions.reversed.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </GlassCard>
          </div>
        </ContentSection>
      )}

      {language === "en" && page.intuitionVsAnxiety && page.intuitionVsAnxiety.length > 0 && (
        <ContentSection
          id="intuition-vs-anxiety"
          title={`${headingName}: Intuition vs. Fear & Anxiety`}
          icon={Eye}
          paragraphs={page.intuitionVsAnxiety}
        />
      )}

      <ContentSection
        id="health"
        title={t("tarotUi.healthHeading")}
        icon={HeartPulse}
        paragraphs={health}
      />
      <ContentSection
        id="spiritual"
        title={t("tarotUi.spiritualHeading")}
        icon={MoonStar}
        paragraphs={spiritual}
      />

      <ContentSection id="yes-no" title={`${headingName} — ${extra.yesNoHeadingSuffix}`} icon={HelpCircle}>
        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard className="p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {t("tarotUi.whenUpright")}
            </p>
            <p className="mt-1 font-display text-3xl aurora-text">{verdictLabel[page.yesNo]}</p>
            <p className="mt-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
              {yesNoText}
            </p>
          </GlassCard>
          <GlassCard className="p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {t("tarotUi.whenReversed")}
            </p>
            <p className="mt-1 font-display text-3xl text-[color:var(--aurora-1)]">
              {verdictLabel[page.yesNoReversed]}
            </p>
            <p className="mt-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
              {yesNoReversedText}
            </p>
          </GlassCard>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          <Link to="/yes-no-tarot" className="font-semibold text-[color:var(--gold)] hover:underline">
            {t("tarotUi.yesNoOracle")} →
          </Link>
        </p>
      </ContentSection>

      <ContentSection id="advice" title={t("tarotUi.adviceHeading")} icon={Lightbulb}>
        <ul className="space-y-3">
          {advice.map((a, i) => (
            <li key={i} className="flex gap-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
              <span
                aria-hidden
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]"
              />
              {a}
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection id="practice" title={t("tarotUi.practiceHeading")} icon={NotebookPen}>
        <div className="grid gap-4 md:grid-cols-2">
          <GlassCard className="p-6">
            <h3 className="font-display text-lg">{t("tarotUi.journalPrompts")}</h3>
            <ul className="mt-3 space-y-2 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
              {journalPrompts.map((p, i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden className="text-[var(--gold)]">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
          <div className="space-y-4">
            <GlassCard className="p-6">
              <h3 className="font-display text-lg">{t("tarotUi.meditation")}</h3>
              <p className="mt-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
                {meditation}
              </p>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="font-display text-lg">{t("tarotUi.affirmation")}</h3>
              <p className="mt-3 text-base sm:text-[15px] italic leading-relaxed text-foreground/90">
                “{affirmation}”
              </p>
            </GlassCard>
          </div>
        </div>
      </ContentSection>

      <RelatedCards
        title={t("tarotUi.relatedCards")}
        items={page.relatedSlugs
          .map((slug) => getTarotPage(slug))
          .filter((p): p is NonNullable<typeof p> => Boolean(p))
          .map((p) => {
            const relCard = getCardById(p.id);
            return {
              slug: p.slug,
              name: getLocalizedCardNameBySlug(p.slug, p.name, language),
              subtitle: (relCard ? getCardKeywords(relCard, language) : p.cardKeywords).join(", "),
              image: p.image,
              base: "/tarot/$slug" as const,
            };
          })}
      />

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle}>
        <FAQAccordion items={faqs} />
      </ContentSection>

      {combinations.length > 0 && (
        <ContentSection
          id="combinations"
          title={`${headingName} — ${t("calcUi.comboCrumb")}`}
          icon={Compass}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {combinations.map((combo) => {
              const nameA = getLocalizedCardNameBySlug(combo.cardASlug, combo.cardA.name, language);
              const nameB = getLocalizedCardNameBySlug(combo.cardBSlug, combo.cardB.name, language);
              const locCombo = getLocalizedCombo(combo, language);
              return (
                <Link
                  key={combo.slug}
                  to="/tarot/combinations/$slug"
                  params={{ slug: combo.slug }}
                  className="block h-full"
                >
                  <GlassCard className="flex h-full flex-col justify-between p-5 transition-colors hover:border-[color-mix(in_oklab,var(--gold)_45%,transparent)]">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
                        {locCombo.themeBadge}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg text-foreground">
                        {nameA} + {nameB}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {locCombo.quickSummary}
                      </p>
                    </div>
                    <span className="mt-3 text-xs font-semibold text-[var(--gold)]">
                      {extra.comboReadMore}
                    </span>
                  </GlassCard>
                </Link>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {extra.comboComparePrefix}{" "}
            <Link to="/tarot/combinations" className="text-[var(--gold)] underline underline-offset-4">
              {extra.comboCompareLink}
            </Link>
            .
          </p>
        </ContentSection>
      )}

      {(() => {
        const sameClusterPeers = TAROT_PAGES.filter((p) => {
          if (p.slug === page.slug || page.relatedSlugs.includes(p.slug)) return false;
          return page.suit ? p.suit === page.suit : p.arcana === "major";
        }).slice(0, 6);

        const cardNumber = card?.number;
        const rootNumber =
          typeof cardNumber === "number" && cardNumber > 0
            ? cardNumber === 11
              ? 11
              : ((cardNumber - 1) % 9) + 1
            : null;
        const numerologySlug =
          rootNumber === 11
            ? "master-number-11"
            : rootNumber
              ? `life-path-${rootNumber}`
              : null;
        const mulankSlug =
          rootNumber && rootNumber >= 1 && rootNumber <= 9 ? `mulank-${rootNumber}` : null;
        const clusterName = page.arcana === "major" ? extra.clusterMajor : locSuit;

        return (
          <ContentSection
            id="topical-cluster"
            title={`${clusterName} — ${extra.clusterSuffix}`}
            icon={Compass}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <GlassCard className="p-5 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
                  {clusterName} ({locElement})
                </p>
                <div className="flex flex-wrap gap-2">
                  {sameClusterPeers.map((peer) => (
                    <Link
                      key={peer.slug}
                      to="/tarot/$slug"
                      params={{ slug: peer.slug }}
                      className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-foreground/90 transition-colors hover:border-[var(--gold)]/55 hover:text-[var(--gold)]"
                    >
                      {getLocalizedCardNameBySlug(peer.slug, peer.name, language)}
                    </Link>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-xs text-muted-foreground">
                  <Link
                    to={
                      page.suit
                        ? (`/guide/tarot-card-meanings#${page.suit}` as any)
                        : "/major-arcana-tarot-cards-meanings"
                    }
                    className="text-[var(--gold)] underline underline-offset-4"
                  >
                    {page.suit ? `${locSuit} — ${t("guideHub.g1Title")}` : t("guideHub.g6Title")} →
                  </Link>
                  <Link to="/guide/tarot-spreads" className="underline underline-offset-4 hover:text-foreground">
                    {t("guideHub.g2Title")}
                  </Link>
                </div>
              </GlassCard>

              <GlassCard className="p-5 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--aurora-1)]">
                  {extra.bridgeTitle}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {summaryLead}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
                  {numerologySlug && (
                    <Link
                      to="/numerology/$slug"
                      params={{ slug: numerologySlug }}
                      className="font-semibold text-[var(--gold)] underline underline-offset-4"
                    >
                      {rootNumber === 11 ? `${extra.masterWord} 11` : `${extra.lifePathWord} ${rootNumber}`} →
                    </Link>
                  )}
                  {mulankSlug && (
                    <Link
                      to="/numerology/$slug"
                      params={{ slug: mulankSlug }}
                      className="font-semibold text-foreground/90 underline underline-offset-4 hover:text-[var(--gold)]"
                    >
                      {extra.rootNumWord} {rootNumber} →
                    </Link>
                  )}
                  <Link
                    to="/numerology/compatibility"
                    className="text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    {t("calcUi.compatHubCrumb")}
                  </Link>
                </div>
              </GlassCard>
            </div>
          </ContentSection>
        );
      })()}

      <KeepExploring
        links={[
          {
            to: "/tarot/combinations",
            label: extra.comboCompareLink,
            blurb: `${locName} — ${t("calcUi.comboHeading")}`,
          },
          {
            to: "/major-arcana-tarot-cards-meanings",
            label: t("guideHub.g6Title"),
            blurb: t("guideHub.g6Body"),
          },
          {
            to: "/what-do-reversed-tarot-cards-mean",
            label: t("guideHub.g5Title"),
            blurb: t("guideHub.g5Body"),
          },
          {
            to: "/yes-no-tarot",
            label: t("tarotHub.rt4Title"),
            blurb: t("tarotHub.rt4Body"),
          },
          {
            to: "/numerology",
            label: t("numerologyLanding2.cta"),
            blurb: t("calcUi.openFreeCalc"),
          },
        ]}
      />

      <PrevNextNav
        base="/tarot/$slug"
        hubTo="/tarot"
        hubLabel={t("tarotUi.all78Cards")}
        prev={prev ? { slug: prev.slug, label: getLocalizedCardNameBySlug(prev.slug, prev.name, language) } : undefined}
        next={next ? { slug: next.slug, label: getLocalizedCardNameBySlug(next.slug, next.name, language) } : undefined}
      />

      <CTASection
        title={`${locName} — ${extra.drawLivePrefix}`}
        body={cardOfTheDay.energy}
        ctaLabel={extra.drawLiveCta}
        to="/reading"
      />
    </ArticleLayout>
  );
}

export function EnTarotCardScreen() {
  return (
    <LocaleProvider lang="en">
      <TarotCardScreen />
    </LocaleProvider>
  );
}
