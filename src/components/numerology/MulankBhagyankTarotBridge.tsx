import { useEffect, useId, useMemo, useState } from "react";
import { Link } from "@/components/LocalizedLink";
import {
  ArrowRight,
  Compass,
  RotateCcw,
  Scale,
  Sparkles,
  Wand2,
} from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { GoldButton } from "@/components/arcana/GoldButton";
import { DECK, drawCards, getCardById } from "@/lib/tarot/engine";
import type { DrawnCard, TarotCard } from "@/lib/tarot/types";
import { reduceToSingleDigit } from "@/lib/numerology/engine";
import type { RootNumber } from "@/lib/numerology/types";
import { useLanguage } from "@/lib/i18n";
import { getLocalizedCardNameBySlug, getLocalizedPlanet } from "@/locales/card-terms";
import { getLocalizedMulankBhagyankPair } from "@/locales/mulank-pairs-i18n";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import { getTarotBridgeUi } from "@/locales/mulank-bhagyank-tarot-i18n";

interface ArcanaNumberSpec {
  number: RootNumber;
  planet: string;
  primaryName: string;
  primarySlug: string;
  secondary: { name: string; slug: string; note: string }[];
}

const PRIMARY_ARCANA_MAP: Record<RootNumber, ArcanaNumberSpec> = {
  1: {
    number: 1,
    planet: "Sun (Surya)",
    primaryName: "The Magician",
    primarySlug: "the-magician",
    secondary: [
      { name: "The Sun", slug: "the-sun", note: "19 → 10 → 1" },
      { name: "Wheel of Fortune", slug: "wheel-of-fortune", note: "10 → 1" },
    ],
  },
  2: {
    number: 2,
    planet: "Moon (Chandra)",
    primaryName: "The High Priestess",
    primarySlug: "the-high-priestess",
    secondary: [
      { name: "The Moon", slug: "the-moon", note: "18" },
      { name: "Judgement", slug: "judgement", note: "20 → 2" },
    ],
  },
  3: {
    number: 3,
    planet: "Jupiter (Guru)",
    primaryName: "The Empress",
    primarySlug: "the-empress",
    secondary: [
      { name: "The World", slug: "the-world", note: "21 → 3" },
      { name: "The Hanged Man", slug: "the-hanged-man", note: "12 → 3" },
    ],
  },
  4: {
    number: 4,
    planet: "Rahu (Uranus)",
    primaryName: "The Emperor",
    primarySlug: "the-emperor",
    secondary: [
      { name: "Death", slug: "death", note: "13 → 4" },
      { name: "The Fool", slug: "the-fool", note: "22 / 0" },
    ],
  },
  5: {
    number: 5,
    planet: "Mercury (Budh)",
    primaryName: "The Hierophant",
    primarySlug: "the-hierophant",
    secondary: [{ name: "Temperance", slug: "temperance", note: "14 → 5" }],
  },
  6: {
    number: 6,
    planet: "Venus (Shukra)",
    primaryName: "The Lovers",
    primarySlug: "the-lovers",
    secondary: [
      { name: "The Devil", slug: "the-devil", note: "15 → 6" },
      { name: "The Star", slug: "the-star", note: "17" },
    ],
  },
  7: {
    number: 7,
    planet: "Ketu (Neptune)",
    primaryName: "The Chariot",
    primarySlug: "the-chariot",
    secondary: [{ name: "The Tower", slug: "the-tower", note: "16 → 7" }],
  },
  8: {
    number: 8,
    planet: "Saturn (Shani)",
    primaryName: "Strength",
    primarySlug: "strength",
    secondary: [
      { name: "The Star", slug: "the-star", note: "17 → 8" },
      { name: "The Moon", slug: "the-moon", note: "18" },
    ],
  },
  9: {
    number: 9,
    planet: "Mars (Mangal)",
    primaryName: "The Hermit",
    primarySlug: "the-hermit",
    secondary: [
      { name: "The Sun", slug: "the-sun", note: "19 → 1" },
      { name: "The World", slug: "the-world", note: "21" },
    ],
  },
};

const FEATURED_PATTERNS: { m: RootNumber; b: RootNumber }[] = [
  { m: 1, b: 9 },
  { m: 2, b: 6 },
  { m: 2, b: 4 },
  { m: 4, b: 8 },
  { m: 5, b: 7 },
  { m: 3, b: 8 },
];

const MAJOR_DECK: TarotCard[] = DECK.filter((c) => c.arcana === "major");

function cardSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function clampInt(raw: string, min: number, max: number, fallback: number): number {
  const n = Number.parseInt(raw, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function computeBirthCard(day: number, month: number, year: number): {
  rawSum: number;
  arcanaNumber: number;
  displayLabel: string;
  card: TarotCard | undefined;
} {
  const pad2 = (v: number) => String(v).padStart(2, "0");
  const digitStr = `${pad2(day)}${pad2(month)}${year}`;
  const rawSum = digitStr.split("").reduce((acc, ch) => acc + Number(ch), 0);
  let val = rawSum;
  while (val > 22) {
    val = String(val)
      .split("")
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  const arcanaNumber = val === 22 ? 0 : val;
  const displayLabel = val === 22 ? "22 / 0" : String(val);
  const card = MAJOR_DECK.find((c) => c.number === arcanaNumber);
  return { rawSum, arcanaNumber, displayLabel, card };
}

export function MulankBhagyankTarotBridge({
  mode = "guide",
  initialDay = 29,
  initialMonth = 3,
  initialYear = 1988,
  targetYear: initialTargetYear = 2026,
}: {
  mode?: "guide" | "calculator";
  initialDay?: number;
  initialMonth?: number;
  initialYear?: number;
  targetYear?: number;
}) {
  const idPrefix = useId();
  const [language] = useLanguage();
  const ui = getTarotBridgeUi(language);
  const mWord = BREADCRUMB_LABELS.mulank[language];
  const bWord = BREADCRUMB_LABELS.bhagyank[language];

  const [day, setDay] = useState(initialDay);
  const [month, setMonth] = useState(initialMonth);
  const [year, setYear] = useState(initialYear);
  const [targetYear, setTargetYear] = useState(initialTargetYear);

  useEffect(() => {
    setDay(initialDay);
    setMonth(initialMonth);
    setYear(initialYear);
  }, [initialDay, initialMonth, initialYear]);

  useEffect(() => {
    setTargetYear(initialTargetYear);
  }, [initialTargetYear]);

  const [spreadType, setSpreadType] = useState<"alignment" | "decision">("alignment");
  const [deckScope, setDeckScope] = useState<"major" | "full">("major");
  const [drawn, setDrawn] = useState<DrawnCard[]>([]);

  const calc = useMemo(() => {
    const safeDay = Math.max(1, Math.min(31, day));
    const safeMonth = Math.max(1, Math.min(12, month));
    const safeYear = Math.max(1900, Math.min(2100, year));
    const safeTargetYear = Math.max(1900, Math.min(2100, targetYear));

    const mulank = reduceToSingleDigit(safeDay);
    const birthCard = computeBirthCard(safeDay, safeMonth, safeYear);
    const bhagyank = reduceToSingleDigit(birthCard.rawSum);
    const pyRaw = safeDay + safeMonth + safeTargetYear;
    const personalYear = reduceToSingleDigit(pyRaw);

    const mulankSpec = PRIMARY_ARCANA_MAP[mulank];
    const bhagyankSpec = PRIMARY_ARCANA_MAP[bhagyank];
    const pySpec = PRIMARY_ARCANA_MAP[personalYear];
    const pairInfo = getLocalizedMulankBhagyankPair(mulank, bhagyank, language);

    return {
      mulank,
      bhagyank,
      personalYear,
      pyRaw,
      birthCard,
      mulankSpec,
      bhagyankSpec,
      pySpec,
      pairInfo,
    };
  }, [day, month, year, targetYear, language]);

  const activePositions =
    spreadType === "alignment" ? ui.alignmentPositions : ui.decisionPositions;

  const handleDrawSpread = () => {
    const pool = deckScope === "major" ? MAJOR_DECK : DECK;
    setDrawn(drawCards(activePositions.length, pool));
  };

  const loadWorkedExample = () => {
    setDay(29);
    setMonth(3);
    setYear(1988);
  };

  const mulankCardLoc = getLocalizedCardNameBySlug(
    calc.mulankSpec.primarySlug,
    calc.mulankSpec.primaryName,
    language,
  );
  const bhagyankCardLoc = getLocalizedCardNameBySlug(
    calc.bhagyankSpec.primarySlug,
    calc.bhagyankSpec.primaryName,
    language,
  );
  const birthCardSlug = calc.birthCard.card ? cardSlug(calc.birthCard.card.name) : "the-fool";
  const birthCardLoc = calc.birthCard.card
    ? getLocalizedCardNameBySlug(birthCardSlug, calc.birthCard.card.name, language)
    : getLocalizedCardNameBySlug("the-fool", "The Fool", language);
  const pyCardLoc = getLocalizedCardNameBySlug(
    calc.pySpec.primarySlug,
    calc.pySpec.primaryName,
    language,
  );

  return (
    <div id="mulank-bhagyank-tarot-bridge" className="space-y-8">
      {/* 1. Interactive 0–21 Birth Card & Dual Archetype Synthesizer */}
      <GlassCard className="relative overflow-hidden border-[color:var(--gold)]/35 p-5 sm:p-7">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--gold)] to-transparent opacity-60" />
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              <span>{ui.eyebrow}</span>
            </p>
            <h3 className="mt-1.5 font-display text-2xl text-foreground sm:text-3xl">
              {ui.calcTitle}
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">{ui.calcSub}</p>
          </div>
          <button
            type="button"
            onClick={loadWorkedExample}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:border-[color:var(--gold)]/50 hover:text-[color:var(--gold)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden />
            {ui.useExampleBtn}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <label htmlFor={`${idPrefix}-day`} className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {ui.dayLabel}
            </span>
            <input
              id={`${idPrefix}-day`}
              type="number"
              inputMode="numeric"
              min={1}
              max={31}
              value={day}
              onChange={(e) => setDay(clampInt(e.target.value, 1, 31, day))}
              className="h-11 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-center font-display text-base text-foreground outline-none focus:border-[color:var(--gold)]"
            />
          </label>
          <label htmlFor={`${idPrefix}-month`} className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {ui.monthLabel}
            </span>
            <input
              id={`${idPrefix}-month`}
              type="number"
              inputMode="numeric"
              min={1}
              max={12}
              value={month}
              onChange={(e) => setMonth(clampInt(e.target.value, 1, 12, month))}
              className="h-11 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-center font-display text-base text-foreground outline-none focus:border-[color:var(--gold)]"
            />
          </label>
          <label htmlFor={`${idPrefix}-year`} className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {ui.yearLabel}
            </span>
            <input
              id={`${idPrefix}-year`}
              type="number"
              inputMode="numeric"
              min={1900}
              max={2100}
              value={year}
              onChange={(e) => setYear(clampInt(e.target.value, 1900, 2100, year))}
              className="h-11 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-center font-display text-base text-foreground outline-none focus:border-[color:var(--gold)]"
            />
          </label>
          <label htmlFor={`${idPrefix}-tyear`} className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {ui.targetYearLabel}
            </span>
            <input
              id={`${idPrefix}-tyear`}
              type="number"
              inputMode="numeric"
              min={1900}
              max={2100}
              value={targetYear}
              onChange={(e) =>
                setTargetYear(clampInt(e.target.value, 1900, 2100, targetYear))
              }
              className="h-11 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-center font-display text-base text-foreground outline-none focus:border-[color:var(--gold)]"
            />
          </label>
        </div>

        {/* 4 Archetype Readout Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[color:var(--gold)]/30 bg-[color:var(--gold)]/[0.06] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">
              {ui.mulankCardLabel}
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-2xl gold-text">{calc.mulank}</span>
              <span className="text-xs text-muted-foreground">
                {getLocalizedPlanet(calc.mulankSpec.planet, language)}
              </span>
            </div>
            <Link
              to="/tarot/$slug"
              params={{ slug: calc.mulankSpec.primarySlug }}
              className="mt-1 block font-display text-base text-foreground hover:text-[color:var(--gold)]"
            >
              {mulankCardLoc}
            </Link>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              {ui.secondaryLabel}{" "}
              {calc.mulankSpec.secondary
                .map((s) => getLocalizedCardNameBySlug(s.slug, s.name, language))
                .join(", ")}
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/[0.03] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {ui.bhagyankCardLabel}
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-2xl text-foreground">{calc.bhagyank}</span>
              <span className="text-xs text-muted-foreground">
                {getLocalizedPlanet(calc.bhagyankSpec.planet, language)}
              </span>
            </div>
            <Link
              to="/tarot/$slug"
              params={{ slug: calc.bhagyankSpec.primarySlug }}
              className="mt-1 block font-display text-base text-foreground hover:text-[color:var(--gold)]"
            >
              {bhagyankCardLoc}
            </Link>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              {ui.secondaryLabel}{" "}
              {calc.bhagyankSpec.secondary
                .map((s) => getLocalizedCardNameBySlug(s.slug, s.name, language))
                .join(", ")}
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/[0.03] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {ui.birthCardLabel}
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-2xl text-[color:var(--gold)]">
                {calc.birthCard.displayLabel}
              </span>
              <span className="text-xs text-muted-foreground">
                {ui.unreducedTotalLabel}: {calc.birthCard.rawSum}
              </span>
            </div>
            <Link
              to="/tarot/$slug"
              params={{ slug: birthCardSlug }}
              className="mt-1 block font-display text-base text-foreground hover:text-[color:var(--gold)]"
            >
              {birthCardLoc}
            </Link>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              {bWord} {calc.bhagyank} ({calc.birthCard.rawSum} → {calc.birthCard.displayLabel} →{" "}
              {calc.bhagyank})
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/[0.03] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {ui.personalYearLabel}
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-2xl text-foreground">{calc.personalYear}</span>
              <span className="text-xs text-muted-foreground">
                ({targetYear} · {calc.pyRaw} → {calc.personalYear})
              </span>
            </div>
            <Link
              to="/tarot/$slug"
              params={{ slug: calc.pySpec.primarySlug }}
              className="mt-1 block font-display text-base text-foreground hover:text-[color:var(--gold)]"
            >
              {pyCardLoc}
            </Link>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              {getLocalizedPlanet(calc.pySpec.planet, language)}
            </p>
          </div>
        </div>

        {/* Live 5-Step Integrated Reading Sequence */}
        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-display text-base text-foreground sm:text-lg">
              {ui.readingSequenceTitle}
            </h4>
            <Link
              to="/numerology/$slug"
              params={{ slug: `mulank-${calc.mulank}-bhagyank-${calc.bhagyank}` }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[color:var(--gold)] hover:underline"
            >
              {ui.explorePairCta} ({calc.mulank}×{calc.bhagyank}: {calc.pairInfo.score}/100)
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          <ol className="mt-3 grid gap-2.5 text-xs leading-relaxed text-muted-foreground sm:grid-cols-2 lg:grid-cols-5">
            <li className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <span className="block font-semibold text-[color:var(--gold)]">{ui.step1Label}</span>
              <span className="mt-1 block text-foreground/90">
                {mWord} {calc.mulank} · {getLocalizedPlanet(calc.mulankSpec.planet, language)} →{" "}
                {mulankCardLoc}
              </span>
            </li>
            <li className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <span className="block font-semibold text-[color:var(--gold)]">{ui.step2Label}</span>
              <span className="mt-1 block text-foreground/90">
                {bWord} {calc.bhagyank} · {getLocalizedPlanet(calc.bhagyankSpec.planet, language)} →{" "}
                {bhagyankCardLoc}
              </span>
            </li>
            <li className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <span className="block font-semibold text-[color:var(--gold)]">{ui.step3Label}</span>
              <span className="mt-1 block text-foreground/90">
                {calc.pairInfo.harmonyLabel} ({calc.pairInfo.score}/100)
              </span>
            </li>
            <li className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <span className="block font-semibold text-[color:var(--gold)]">{ui.step4Label}</span>
              <span className="mt-1 block text-foreground/90">{calc.pairInfo.tarotBridge.synthesis}</span>
            </li>
            <li className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <span className="block font-semibold text-[color:var(--gold)]">{ui.step5Label}</span>
              <span className="mt-1 block text-foreground/90">
                {pyCardLoc} ({calc.personalYear}) — {calc.pairInfo.luckyDays[0]}
              </span>
            </li>
          </ol>
        </div>
      </GlassCard>

      {/* 2. Interactive Combined Tarot Spreads (5-Card Alignment & 4-Card Decision) */}
      <GlassCard className="p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
              <Wand2 className="h-3.5 w-3.5" aria-hidden />
              <span>
                {mWord} {calc.mulank} × {bWord} {calc.bhagyank}
              </span>
            </p>
            <h3 className="mt-1.5 font-display text-2xl text-foreground sm:text-3xl">
              {ui.spreadsTitle}
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">{ui.spreadsSub}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSpreadType("alignment");
                setDrawn([]);
              }}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                spreadType === "alignment"
                  ? "border-[color:var(--gold)]/70 bg-[color:var(--gold)]/15 text-[color:var(--gold)]"
                  : "border-white/15 bg-white/[0.03] text-muted-foreground hover:text-foreground"
              }`}
            >
              {ui.tabAlignment}
            </button>
            <button
              type="button"
              onClick={() => {
                setSpreadType("decision");
                setDrawn([]);
              }}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                spreadType === "decision"
                  ? "border-[color:var(--gold)]/70 bg-[color:var(--gold)]/15 text-[color:var(--gold)]"
                  : "border-white/15 bg-white/[0.03] text-muted-foreground hover:text-foreground"
              }`}
            >
              {ui.tabDecision}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-xl border border-white/10 bg-white/[0.02] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setDeckScope("major")}
                className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                  deckScope === "major"
                    ? "bg-white/10 font-semibold text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {ui.deckMajorOnly}
              </button>
              <button
                type="button"
                onClick={() => setDeckScope("full")}
                className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                  deckScope === "full"
                    ? "bg-white/10 font-semibold text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {ui.deckFull78}
              </button>
            </div>
            <GoldButton onClick={handleDrawSpread} className="px-4 py-2 text-xs">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {drawn.length > 0 ? ui.redrawBtn : ui.drawSpreadBtn}
            </GoldButton>
          </div>
        </div>

        <div
          className={`mt-5 grid gap-3 ${
            activePositions.length === 5
              ? "sm:grid-cols-2 lg:grid-cols-5"
              : "sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {activePositions.map((pos, idx) => {
            const pick = drawn[idx];
            const card = pick ? getCardById(pick.cardId) : undefined;
            const slug = card ? cardSlug(card.name) : "";
            const locCardName = card
              ? getLocalizedCardNameBySlug(slug, card.name, language)
              : "";
            return (
              <div
                key={`${spreadType}-${pos.position}`}
                className="flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.03] p-4"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">
                    0{pos.position}
                  </span>
                  <h4 className="mt-1 font-display text-base text-foreground">{pos.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{pos.prompt}</p>
                </div>

                {card && pick ? (
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to="/tarot/$slug"
                        params={{ slug }}
                        className="font-display text-base text-[color:var(--gold)] hover:underline"
                      >
                        {locCardName}
                      </Link>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${
                          pick.reversed
                            ? "border-amber-400/40 bg-amber-500/15 text-amber-200"
                            : "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                        }`}
                      >
                        {pick.reversed ? ui.reversedBadge : ui.uprightBadge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {pick.reversed ? card.reversedMeaning : card.uprightMeaning}
                    </p>
                    <Link
                      to="/tarot/$slug"
                      params={{ slug }}
                      className="mt-2 inline-block text-[11px] font-semibold text-foreground/85 hover:text-[color:var(--gold)]"
                    >
                      {ui.readCardLink}
                    </Link>
                  </div>
                ) : (
                  <div className="mt-4 rounded-lg border border-dashed border-white/15 bg-white/[0.015] px-3 py-4 text-center text-[11px] text-muted-foreground">
                    {pos.position === 1
                      ? `${mWord} ${calc.mulank}: ${mulankCardLoc}`
                      : pos.position === 2
                        ? `${bWord} ${calc.bhagyank}: ${bhagyankCardLoc}`
                        : `0–21: ${birthCardLoc}`}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* 3. Full Guide Reference Sections */}
      {mode === "guide" && (
        <div className="space-y-8">
          {/* Vehicle vs Road */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-2xl text-foreground">
              <Compass className="h-5 w-5 text-[color:var(--gold)]" aria-hidden />
              {ui.howInteractTitle}
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <GlassCard className="p-5">
                <h4 className="font-display text-lg text-[color:var(--gold)]">{ui.vehicleLabel}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {ui.vehicleText}
                </p>
              </GlassCard>
              <GlassCard className="p-5">
                <h4 className="font-display text-lg text-[color:var(--gold)]">{ui.roadLabel}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ui.roadText}</p>
              </GlassCard>
            </div>
          </div>

          {/* 1-9 Primary + Secondary Major Arcana Table */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-2xl text-foreground">
              <Scale className="h-5 w-5 text-[color:var(--gold)]" aria-hidden />
              {ui.tableTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ui.tableSub}</p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-white/[0.04] text-[11px] uppercase tracking-[0.16em] text-[color:var(--gold)]">
                  <tr>
                    <th className="px-4 py-3">{ui.colNumber}</th>
                    <th className="px-4 py-3">{ui.colPlanet}</th>
                    <th className="px-4 py-3">{ui.colPrimary}</th>
                    <th className="px-4 py-3">{ui.colSecondary}</th>
                  </tr>
                </thead>
                <tbody>
                  {([1, 2, 3, 4, 5, 6, 7, 8, 9] as RootNumber[]).map((num) => {
                    const spec = PRIMARY_ARCANA_MAP[num];
                    return (
                      <tr key={num} className="border-t border-white/10">
                        <td className="px-4 py-3 font-display text-base text-[color:var(--gold)]">
                          <Link
                            to="/numerology/$slug"
                            params={{ slug: `mulank-${num}` }}
                            className="hover:underline"
                          >
                            {num}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-foreground/90">
                          {getLocalizedPlanet(spec.planet, language)}
                        </td>
                        <td className="px-4 py-3 font-medium">
                          <Link
                            to="/tarot/$slug"
                            params={{ slug: spec.primarySlug }}
                            className="text-foreground hover:text-[color:var(--gold)] hover:underline"
                          >
                            {getLocalizedCardNameBySlug(spec.primarySlug, spec.primaryName, language)}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          <span className="flex flex-wrap gap-x-3 gap-y-1">
                            {spec.secondary.map((sec) => (
                              <Link
                                key={sec.slug}
                                to="/tarot/$slug"
                                params={{ slug: sec.slug }}
                                className="hover:text-[color:var(--gold)] hover:underline"
                              >
                                {getLocalizedCardNameBySlug(sec.slug, sec.name, language)}{" "}
                                <span className="text-xs opacity-70">({sec.note})</span>
                              </Link>
                            ))}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Worked Example: 29 March 1988 */}
          <GlassCard className="border-[color:var(--gold)]/30 bg-[color:var(--gold)]/[0.04] p-5 sm:p-6">
            <h3 className="font-display text-xl text-foreground sm:text-2xl">{ui.workedTitle}</h3>
            <p className="mt-1 text-sm font-medium text-[color:var(--gold)]">
              {ui.workedSubtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{ui.workedSketch}</p>
          </GlassCard>

          {/* Featured Combination Patterns */}
          <div>
            <h3 className="font-display text-2xl text-foreground">{ui.patternsTitle}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{ui.patternsSub}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURED_PATTERNS.map(({ m, b }) => {
                const pair = getLocalizedMulankBhagyankPair(m, b, language);
                const mSpec = PRIMARY_ARCANA_MAP[m];
                const bSpec = PRIMARY_ARCANA_MAP[b];
                return (
                  <Link
                    key={pair.slug}
                    to="/numerology/$slug"
                    params={{ slug: pair.slug }}
                    className="block"
                  >
                    <GlassCard className="h-full p-4 transition-colors hover:border-[color:var(--gold)]/55">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base text-foreground">
                          {mWord} {m} × {bWord} {b}
                        </span>
                        <span className="text-xs font-semibold text-[color:var(--gold)]">
                          {pair.score}%
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[color:var(--gold)]/90">
                        {getLocalizedCardNameBySlug(mSpec.primarySlug, mSpec.primaryName, language)} +{" "}
                        {getLocalizedCardNameBySlug(bSpec.primarySlug, bSpec.primaryName, language)}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {pair.tarotBridge.synthesis}
                      </p>
                    </GlassCard>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Remedies & Balancing Work */}
          <div>
            <h3 className="font-display text-2xl text-foreground">{ui.remediesTitle}</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {ui.remediesItems.map((item) => (
                <GlassCard key={item.title} className="p-5">
                  <h4 className="font-display text-base text-[color:var(--gold)]">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
