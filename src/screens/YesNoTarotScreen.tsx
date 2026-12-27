import { useMemo, useState } from "react";
import { Link } from "@/components/LocalizedLink";
import { Compass, RefreshCw, RotateCcw, Sparkles } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { GoldButton } from "@/components/arcana/GoldButton";
import { TarotCard } from "@/components/tarot/TarotCard";
import { ReadingLanding } from "@/components/tarot/ReadingLanding";
import { DisplayAd } from "@/components/ads/DisplayAd";
import { YES_NO_CONFIG } from "@/data/tarot-landings";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { getCardAstroAttribution } from "@/lib/tarot/astro";
import { getCardKeywords, useQuickDeck } from "@/lib/tarot/card-i18n";
import { DECK, drawCards, getCardById } from "@/lib/tarot/engine";
import {
  getReversedYesNo,
  getUprightYesNo,
  type YesNo,
} from "@/lib/tarot/yesNo";
import type { DrawnCard, TarotCard as TarotCardModel } from "@/lib/tarot/types";
import {
  getLocalizedArcana,
  getLocalizedCardNameBySlug,
  getLocalizedElement,
  getLocalizedPlanet,
  getLocalizedZodiac,
} from "@/locales/card-terms";
import { getLocalizedYesNoExplanation, getYesNoUi } from "@/locales/spreads-i18n";
import { getBofuUi } from "@/locales/bofu-i18n";

const BADGE_CLASSES: Record<YesNo, string> = {
  yes: "border-emerald-400/60 bg-emerald-500/20 text-emerald-200",
  no: "border-rose-400/60 bg-rose-500/20 text-rose-200",
  maybe: "border-[color-mix(in_oklab,var(--gold)_65%,transparent)] bg-[color-mix(in_oklab,var(--gold)_20%,transparent)] text-[color:var(--gold)]",
};

const MINI_BADGE_CLASSES: Record<YesNo, string> = {
  yes: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200",
  no: "border-rose-400/45 bg-rose-500/15 text-rose-200",
  maybe: "border-[color-mix(in_oklab,var(--gold)_45%,transparent)] bg-[color-mix(in_oklab,var(--gold)_15%,transparent)] text-[color:var(--gold)]",
};

function cardSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function verdictToScore(verdict: YesNo): number {
  if (verdict === "yes") return 1;
  if (verdict === "no") return -1;
  return 0;
}

function InteractiveYesNoOracle() {
  useQuickDeck(useLanguage()[0]);
  const [language] = useLanguage();
  const t = useTranslate();
  const ui = getYesNoUi(language);
  const bofu = getBofuUi(language);
  const [mode, setMode] = useState<"single" | "three">("single");
  const [question, setQuestion] = useState("");
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [revealed, setRevealed] = useState(false);

  function drawForMode(targetMode: "single" | "three" = mode) {
    const count = targetMode === "three" ? 3 : 1;
    setDrawnCards(drawCards(count));
    setRevealed(true);
  }

  function handleModeSwitch(nextMode: "single" | "three") {
    if (nextMode === mode) return;
    setMode(nextMode);
    setDrawnCards([]);
    setRevealed(false);
  }

  function handlePromptPick(qText: string) {
    setQuestion(qText);
    drawForMode(mode);
  }

  function handleReset() {
    setDrawnCards([]);
    setRevealed(false);
  }

  const resolvedItems = useMemo(() => {
    const getVerdictLabel = (v: YesNo) =>
      v === "yes" ? t("tarotUi.yes") : v === "no" ? t("tarotUi.no") : t("tarotUi.maybe");

    return drawnCards
      .map((d) => {
        const card = getCardById(d.cardId);
        if (!card) return null;
        const verdict: YesNo = d.reversed
          ? getReversedYesNo(d.cardId)
          : getUprightYesNo(d.cardId);
        const slug = cardSlug(card.name);
        const locCardName = getLocalizedCardNameBySlug(slug, card.name, language);
        const astro = getCardAstroAttribution(card);
        const locPlanet = getLocalizedPlanet(astro.planet, language);
        const locElement = getLocalizedElement(astro.element, language);
        const locZodiac = getLocalizedZodiac(astro.zodiac, language);
        const label = getVerdictLabel(verdict);
        const explanation = getLocalizedYesNoExplanation(card, d.reversed, verdict, language, label);
        return {
          drawn: d,
          card,
          verdict,
          verdictLabel: label,
          slug,
          locCardName,
          locPlanet,
          locElement,
          locZodiac,
          explanation,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [drawnCards, language, t]);

  const threeSummary = useMemo(() => {
    if (mode !== "three" || resolvedItems.length !== 3) return null;
    const score = resolvedItems.reduce((sum, item) => sum + verdictToScore(item.verdict), 0);
    if (score >= 2) return { label: ui.threeSummaryStrongYes, tone: "yes" as YesNo };
    if (score === 1) return { label: ui.threeSummaryLeaningYes, tone: "yes" as YesNo };
    if (score === 0) return { label: ui.threeSummaryMaybe, tone: "maybe" as YesNo };
    if (score === -1) return { label: ui.threeSummaryLeaningNo, tone: "no" as YesNo };
    return { label: ui.threeSummaryStrongNo, tone: "no" as YesNo };
  }, [mode, resolvedItems, ui]);

  const singleItem = mode === "single" ? resolvedItems[0] : undefined;
  const anyReversed = resolvedItems.some((i) => i.drawn.reversed);

  return (
    <GlassCard className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
            {ui.kicker}
          </p>
          <h2 className="mt-1 font-display text-2xl text-foreground sm:text-3xl">
            {ui.heading}
          </h2>
        </div>
        <Link
          to="/reading/question"
          search={{ spread: mode === "three" ? "three-card" : "single" }}
          className="text-xs font-medium text-[color:var(--gold)] underline underline-offset-4 hover:opacity-80"
        >
          {ui.aiLink}
        </Link>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {ui.sub}
      </p>

      <div className="mt-4 inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1" role="tablist" aria-label={ui.threeSpreadTitle}>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "single"}
          onClick={() => handleModeSwitch("single")}
          className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold transition ${
            mode === "single"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {ui.modeSingle}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "three"}
          onClick={() => handleModeSwitch("three")}
          className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold transition ${
            mode === "three"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {ui.modeThree}
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="yesno-question" className="sr-only">
          {ui.questionPrefix}
        </label>
        <input
          id="yesno-question"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              drawForMode(mode);
            }
          }}
          placeholder={t("tarotUi.yesNoPlaceholder")}
          className="min-h-[48px] flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-[color:var(--gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)]/30"
        />
        <GoldButton size="lg" onClick={() => drawForMode(mode)} className="min-h-[48px] shrink-0">
          <Sparkles className="h-4 w-4" aria-hidden />
          {resolvedItems.length > 0 ? t("tarotUi.drawAnother") : t("tarotUi.askUniverse")}
        </GoldButton>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-muted-foreground">{ui.promptsLabel}</span>
        {ui.prompts.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => handlePromptPick(p.question)}
            className="min-h-[32px] rounded-lg border border-white/15 bg-white/[0.03] px-2.5 py-1 text-foreground/85 transition hover:border-[color:var(--gold)]/60 hover:text-[color:var(--gold)]"
          >
            {p.label}
          </button>
        ))}
      </div>

      {singleItem && (
        <div className="mt-8 grid items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-[200px_1fr] sm:p-6">
          <div className="mx-auto w-full max-w-[190px]">
            <TarotCard
              card={singleItem.card}
              reversed={singleItem.drawn.reversed}
              revealed={revealed}
              onReveal={() => setRevealed(true)}
            />
          </div>

          <div className="space-y-4">
            {question.trim() && (
              <p className="text-sm italic text-muted-foreground">
                {ui.questionPrefix} “{question.trim()}”
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full border px-5 py-1.5 font-display text-2xl font-bold uppercase tracking-[0.14em] ${BADGE_CLASSES[singleItem.verdict]}`}
              >
                {singleItem.verdictLabel}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
                  singleItem.drawn.reversed
                    ? "border-[color-mix(in_oklab,var(--aurora-1)_50%,transparent)] text-[color:var(--aurora-1)]"
                    : "border-[color-mix(in_oklab,var(--gold)_45%,transparent)] text-[color:var(--gold)]"
                }`}
              >
                {singleItem.locCardName} · {singleItem.drawn.reversed ? t("tarotUi.reversed") : t("tarotUi.upright")}
              </span>
            </div>

            <p className="text-xs text-muted-foreground">
              <strong className="text-foreground/90">{ui.astroLabel}:</strong> {singleItem.locPlanet} · {singleItem.locElement} · {singleItem.locZodiac}
            </p>

            <p className="text-base leading-relaxed text-foreground/95">{singleItem.explanation}</p>

            {singleItem.drawn.reversed && (
              <p className="flex flex-wrap items-center gap-2 rounded-xl border border-[color-mix(in_oklab,var(--aurora-1)_38%,transparent)] bg-[color-mix(in_oklab,var(--aurora-1)_10%,transparent)] px-3.5 py-2.5 text-xs text-foreground/90">
                <RefreshCw className="h-3.5 w-3.5 shrink-0 text-[color:var(--aurora-1)]" aria-hidden />
                <span>{ui.revNotice}</span>
                <Link
                  to="/what-do-reversed-tarot-cards-mean"
                  className="font-semibold text-[color:var(--gold)] underline underline-offset-4 hover:opacity-85"
                >
                  {ui.revLink}
                </Link>
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
              <Link
                to="/reading/question"
                search={{
                  spread: "single",
                  q: question.trim() || undefined,
                }}
              >
                <GoldButton size="md">
                  <Sparkles className="h-4 w-4" aria-hidden />
                  {bofu.getDeepAiReading}
                </GoldButton>
              </Link>
              <Link
                to="/tarot/$slug"
                params={{ slug: singleItem.slug }}
                className="font-semibold text-[color:var(--gold)] underline underline-offset-4 hover:opacity-85"
              >
                {ui.fullMeaningPrefix} ({singleItem.locCardName})
              </Link>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                {t("tarotUi.clearOracle")}
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === "three" && resolvedItems.length === 3 && threeSummary && (
        <div className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              {question.trim() && (
                <p className="mb-1 text-xs italic text-muted-foreground">
                  {ui.questionPrefix} “{question.trim()}”
                </p>
              )}
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {ui.threeSpreadTitle}
              </p>
            </div>
            <span
              className={`inline-flex items-center rounded-full border px-4 py-1.5 font-display text-lg font-bold uppercase tracking-[0.12em] ${BADGE_CLASSES[threeSummary.tone]}`}
            >
              {threeSummary.label}
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {resolvedItems.map((item) => (
              <div
                key={item.card.id}
                className="flex flex-col rounded-xl border border-white/10 bg-white/[0.02] p-4"
              >
                <div className="mx-auto w-full max-w-[140px]">
                  <TarotCard
                    card={item.card}
                    reversed={item.drawn.reversed}
                    revealed={revealed}
                    onReveal={() => setRevealed(true)}
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${MINI_BADGE_CLASSES[item.verdict]}`}
                  >
                    {item.verdictLabel}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {item.drawn.reversed ? t("tarotUi.reversed") : t("tarotUi.upright")}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base text-foreground">
                  <Link
                    to="/tarot/$slug"
                    params={{ slug: item.slug }}
                    className="hover:text-[color:var(--gold)] hover:underline"
                  >
                    {item.locCardName}
                  </Link>
                </h3>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {item.locPlanet} · {item.locElement}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>

          {anyReversed && (
            <p className="flex flex-wrap items-center gap-2 rounded-xl border border-[color-mix(in_oklab,var(--aurora-1)_38%,transparent)] bg-[color-mix(in_oklab,var(--aurora-1)_10%,transparent)] px-3.5 py-2.5 text-xs text-foreground/90">
              <RefreshCw className="h-3.5 w-3.5 shrink-0 text-[color:var(--aurora-1)]" aria-hidden />
              <span>{ui.revNotice}</span>
              <Link
                to="/what-do-reversed-tarot-cards-mean"
                className="font-semibold text-[color:var(--gold)] underline underline-offset-4 hover:opacity-85"
              >
                {ui.revLink}
              </Link>
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs">
            <Link
              to="/reading/question"
              search={{
                spread: "three-card",
                q: question.trim() || undefined,
              }}
            >
              <GoldButton size="md">
                <Sparkles className="h-4 w-4" aria-hidden />
                {bofu.getDeepAiReading}
              </GoldButton>
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              {t("tarotUi.clearOracle")}
            </button>
          </div>
        </div>
      )}

      {(singleItem || (mode === "three" && resolvedItems.length === 3)) && revealed && (
        <DisplayAd variant="result" className="mt-6" />
      )}
    </GlassCard>
  );
}

type TableFilter = "major" | "yes" | "no" | "maybe" | "all";

const QUICK_PICK_GROUPS: {
  tone: YesNo;
  titleEn: string;
  noteEn: string;
  cardIds: string[];
}[] = [
  {
    tone: "yes",
    titleEn: "Strong Yes Cards (Upright)",
    noteEn: "Clear momentum, fulfillment, and supportive timing.",
    cardIds: [
      "major-19",
      "major-17",
      "major-21",
      "major-10",
      "wands-six",
      "cups-nine",
      "cups-ten",
      "pentacles-ten",
    ],
  },
  {
    tone: "no",
    titleEn: "Strong No Cards (Upright)",
    noteEn: "Friction, disruption, or a signal to pause first.",
    cardIds: [
      "major-16",
      "major-15",
      "swords-three",
      "swords-nine",
      "swords-ten",
      "pentacles-five",
      "cups-five",
      "wands-ten",
    ],
  },
  {
    tone: "maybe",
    titleEn: "Conditional Maybe Cards",
    noteEn: "Wait for clearer facts, patience, or better timing.",
    cardIds: [
      "major-02",
      "major-09",
      "major-11",
      "cups-seven",
      "swords-two",
      "swords-four",
      "pentacles-two",
      "pentacles-seven",
    ],
  },
];

function YesNoReferenceTable() {
  const [language] = useLanguage();
  const quickReady = useQuickDeck(language);
  const t = useTranslate();
  const ui = getYesNoUi(language);
  const [filter, setFilter] = useState<TableFilter>("major");

  const quickGroups = useMemo(() => {
    const labelByTone: Record<YesNo, string> = {
      yes: t("tarotUi.yes"),
      no: t("tarotUi.no"),
      maybe: t("tarotUi.maybe"),
    };
    return QUICK_PICK_GROUPS.map((group) => ({
      ...group,
      label: language === "en" ? group.titleEn : labelByTone[group.tone],
      cards: group.cardIds
        .map((id) => getCardById(id))
        .filter((card): card is TarotCardModel => Boolean(card))
        .map((card) => {
          const slug = cardSlug(card.name);
          return {
            id: card.id,
            slug,
            name: getLocalizedCardNameBySlug(slug, card.name, language),
          };
        }),
    }));
  }, [language, t]);

  const rows = useMemo(() => {
    const verdictLabel = (v: YesNo) =>
      v === "yes" ? t("tarotUi.yes") : v === "no" ? t("tarotUi.no") : t("tarotUi.maybe");

    const filtered: TarotCardModel[] = DECK.filter((card) => {
      if (filter === "major") return card.arcana === "major";
      if (filter === "yes") return getUprightYesNo(card.id) === "yes";
      if (filter === "no") return getUprightYesNo(card.id) === "no";
      if (filter === "maybe") return getUprightYesNo(card.id) === "maybe";
      return true;
    });

    return filtered.map((card) => {
      const slug = cardSlug(card.name);
      const astro = getCardAstroAttribution(card);
      const upright = getUprightYesNo(card.id);
      const reversed = getReversedYesNo(card.id);
      const keywords = getCardKeywords(card, language);
      const cue =
        language === "en" || quickReady
          ? keywords.slice(0, 2).join(", ")
          : `${getLocalizedZodiac(astro.zodiac, language)} · ${getLocalizedArcana(card.arcana, language)}`;
      return {
        id: card.id,
        slug,
        name: getLocalizedCardNameBySlug(slug, card.name, language),
        planet: getLocalizedPlanet(astro.planet, language),
        element: getLocalizedElement(astro.element, language),
        upright,
        uprightLabel: verdictLabel(upright),
        reversed,
        reversedLabel: verdictLabel(reversed),
        cue,
      };
    });
  }, [filter, language, quickReady, t]);

  const filterButtons: { key: TableFilter; label: string }[] = [
    { key: "major", label: ui.filterMajor },
    { key: "yes", label: ui.filterYes },
    { key: "no", label: ui.filterNo },
    { key: "maybe", label: ui.filterMaybe },
    { key: "all", label: ui.filterAll78 },
  ];

  return (
    <section
      id="yes-no-card-chart"
      aria-labelledby="yes-no-chart-heading"
      className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-8"
    >
      <div className="flex items-center gap-2 text-[color:var(--gold)]">
        <Compass className="h-4 w-4" aria-hidden />
        <p className="text-xs font-semibold uppercase tracking-[0.22em]">
          {ui.tableEyebrow}
        </p>
      </div>
      <h2
        id="yes-no-chart-heading"
        className="mt-2 font-display text-2xl aurora-text sm:text-3xl"
      >
        {ui.tableHeading}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {ui.tableSub}
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {quickGroups.map((group) => (
          <div
            key={group.tone}
            className="rounded-xl border border-white/10 bg-white/[0.025] p-4"
          >
            <h3 className="flex items-center gap-2 font-display text-base text-foreground">
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${MINI_BADGE_CLASSES[group.tone]}`}
              >
                {group.tone === "yes"
                  ? t("tarotUi.yes")
                  : group.tone === "no"
                    ? t("tarotUi.no")
                    : t("tarotUi.maybe")}
              </span>
              {language === "en" && <span>{group.label.replace(/\s*\(Upright\)/, "")}</span>}
            </h3>
            {language === "en" && (
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {group.noteEn}
              </p>
            )}
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
              {group.cards.map((card) => (
                <li key={card.id}>
                  <Link
                    to="/tarot/$slug"
                    params={{ slug: card.slug }}
                    className="text-foreground/90 underline-offset-4 hover:text-[color:var(--gold)] hover:underline"
                  >
                    {card.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={ui.tableHeading}>
        {filterButtons.map((btn) => (
          <button
            key={btn.key}
            type="button"
            role="tab"
            aria-selected={filter === btn.key}
            onClick={() => setFilter(btn.key)}
            className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === btn.key
                ? "border-primary bg-primary text-primary-foreground"
                : "border-white/15 bg-white/[0.03] text-muted-foreground hover:border-white/30 hover:text-foreground"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.04] text-xs uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-semibold">{ui.colCard}</th>
              <th scope="col" className="px-4 py-3 font-semibold">{ui.colAstrology}</th>
              <th scope="col" className="px-4 py-3 font-semibold">{ui.colUpright}</th>
              <th scope="col" className="px-4 py-3 font-semibold">{ui.colReversed}</th>
              <th scope="col" className="px-4 py-3 font-semibold">{ui.colCue}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((row) => (
              <tr key={row.id} className="transition hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-medium">
                  <Link
                    to="/tarot/$slug"
                    params={{ slug: row.slug }}
                    className="text-foreground underline-offset-4 hover:text-[color:var(--gold)] hover:underline"
                  >
                    {row.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">
                  {row.planet} · {row.element}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${MINI_BADGE_CLASSES[row.upright]}`}
                  >
                    {row.uprightLabel}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${MINI_BADGE_CLASSES[row.reversed]}`}
                  >
                    {row.reversedLabel}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{row.cue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function YesNoTarotScreen() {
  return (
    <ReadingLanding
      config={YES_NO_CONFIG}
      interactiveSlot={<InteractiveYesNoOracle />}
      afterInteractiveSlot={<YesNoReferenceTable />}
    />
  );
}
