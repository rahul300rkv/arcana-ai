import { useState } from "react";
import { Link } from "@/components/LocalizedLink";
import { RefreshCw, RotateCcw, Sparkles } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { GoldButton } from "@/components/arcana/GoldButton";
import { TarotCard } from "@/components/tarot/TarotCard";
import { ReadingLanding } from "@/components/tarot/ReadingLanding";
import { YES_NO_CONFIG } from "@/data/tarot-landings";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { drawCards, getCardById } from "@/lib/tarot/engine";
import {
  getReversedYesNo,
  getUprightYesNo,
  type YesNo,
} from "@/lib/tarot/yesNo";
import type { DrawnCard } from "@/lib/tarot/types";
import { getLocalizedCardNameBySlug } from "@/locales/card-terms";
import { getLocalizedYesNoExplanation, getYesNoUi } from "@/locales/spreads-i18n";
import { getBofuUi } from "@/locales/bofu-i18n";

const BADGE_CLASSES: Record<YesNo, string> = {
  yes: "border-emerald-400/60 bg-emerald-500/20 text-emerald-200",
  no: "border-rose-400/60 bg-rose-500/20 text-rose-200",
  maybe: "border-[color-mix(in_oklab,var(--gold)_65%,transparent)] bg-[color-mix(in_oklab,var(--gold)_20%,transparent)] text-[color:var(--gold)]",
};

function cardSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function InteractiveYesNoOracle() {
  const [language] = useLanguage();
  const t = useTranslate();
  const ui = getYesNoUi(language);
  const bofu = getBofuUi(language);
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard | null>(null);
  const [revealed, setRevealed] = useState(false);

  function handleAskUniverse() {
    const [picked] = drawCards(1);
    setDrawn(picked);
    setRevealed(true);
  }

  function handleReset() {
    setDrawn(null);
    setRevealed(false);
  }

  const card = drawn ? getCardById(drawn.cardId) : undefined;
  const verdict: YesNo | null = drawn
    ? drawn.reversed
      ? getReversedYesNo(drawn.cardId)
      : getUprightYesNo(drawn.cardId)
    : null;
  const verdictLabel =
    verdict === "yes"
      ? t("tarotUi.yes")
      : verdict === "no"
        ? t("tarotUi.no")
        : t("tarotUi.maybe");
  const explanation =
    card && drawn && verdict
      ? getLocalizedYesNoExplanation(card, drawn.reversed, verdict, language, verdictLabel)
      : null;
  const slug = card ? cardSlug(card.name) : "";
  const locCardName = card ? getLocalizedCardNameBySlug(slug, card.name, language) : "";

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
          search={{ spread: "single" }}
          className="text-xs font-medium text-[color:var(--gold)] underline underline-offset-4 hover:opacity-80"
        >
          {ui.aiLink}
        </Link>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {ui.sub}
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="yesno-question" className="sr-only">
          {ui.questionPrefix}
        </label>
        <input
          id="yesno-question"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t("tarotUi.yesNoPlaceholder")}
          className="min-h-[48px] flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-[color:var(--gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)]/30"
        />
        <GoldButton size="lg" onClick={handleAskUniverse} className="min-h-[48px] shrink-0">
          <Sparkles className="h-4 w-4" aria-hidden />
          {drawn ? t("tarotUi.drawAnother") : t("tarotUi.askUniverse")}
        </GoldButton>
      </div>

      {drawn && card && verdict && explanation && (
        <div className="mt-8 grid items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-[200px_1fr] sm:p-6">
          <div className="mx-auto w-full max-w-[190px]">
            <TarotCard
              card={card}
              reversed={drawn.reversed}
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
                className={`inline-flex items-center rounded-full border px-5 py-1.5 font-display text-2xl font-bold uppercase tracking-[0.14em] ${BADGE_CLASSES[verdict]}`}
              >
                {verdictLabel}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
                  drawn.reversed
                    ? "border-[color-mix(in_oklab,var(--aurora-1)_50%,transparent)] text-[color:var(--aurora-1)]"
                    : "border-[color-mix(in_oklab,var(--gold)_45%,transparent)] text-[color:var(--gold)]"
                }`}
              >
                {locCardName} · {drawn.reversed ? t("tarotUi.reversed") : t("tarotUi.upright")}
              </span>
            </div>

            <p className="text-base leading-relaxed text-foreground/95">{explanation}</p>

            {drawn.reversed && (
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
                params={{ slug }}
                className="font-semibold text-[color:var(--gold)] underline underline-offset-4 hover:opacity-85"
              >
                {ui.fullMeaningPrefix} ({locCardName})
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
    </GlassCard>
  );
}

export function YesNoTarotScreen() {
  return <ReadingLanding config={YES_NO_CONFIG} interactiveSlot={<InteractiveYesNoOracle />} />;
}
