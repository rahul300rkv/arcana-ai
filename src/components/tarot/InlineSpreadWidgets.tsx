import { useState } from "react";
import { Link } from "@/components/LocalizedLink";
import { ArrowRight, Layers, RotateCcw, Sparkles } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { GoldButton } from "@/components/arcana/GoldButton";
import { TarotCard } from "@/components/tarot/TarotCard";
import { DisplayAd } from "@/components/ads/DisplayAd";
import { useLanguage, useTranslate } from "@/lib/i18n";
import {
  getCardMeaning,
  getCardTopicMeaning,
  useQuickDeck,
} from "@/lib/tarot/card-i18n";
import { drawCards, getCardById } from "@/lib/tarot/engine";
import { getLocalizedSpread, getSpread } from "@/lib/tarot/spreads";
import type { DrawnCard } from "@/lib/tarot/types";
import { getBofuUi } from "@/locales/bofu-i18n";
import { getCelticOnlineUi } from "@/locales/celtic-cross-online-i18n";
import {
  getLocalizedArcana,
  getLocalizedCardNameBySlug,
  getLocalizedSuit,
} from "@/locales/card-terms";

function cardSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function InteractiveOneCardSpread() {
  const [language] = useLanguage();
  useQuickDeck(language);
  const t = useTranslate();
  const bofu = getBofuUi(language);
  const spread = getLocalizedSpread(getSpread("single"), t);
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard | null>(null);
  const [revealed, setRevealed] = useState(false);

  function handleDraw() {
    const [picked] = drawCards(1);
    setDrawn(picked);
    setRevealed(true);
  }

  function handleReset() {
    setDrawn(null);
    setRevealed(false);
  }

  const card = drawn ? getCardById(drawn.cardId) : undefined;
  const slug = card ? cardSlug(card.name) : "";
  const locName = card ? getLocalizedCardNameBySlug(slug, card.name, language) : "";
  const locSuit = card
    ? card.arcana === "major"
      ? getLocalizedArcana("major", language)
      : getLocalizedSuit(card.suit, language)
    : "";

  return (
    <GlassCard className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
            {spread.name} · 1 {t("tarotUi.cardUnit")}
          </p>
          <h2 className="mt-1 font-display text-2xl text-foreground sm:text-3xl">
            {bofu.quickDrawTitleOne}
          </h2>
        </div>
        <Link
          to="/reading/question"
          search={{ spread: "single", q: question.trim() || undefined }}
          className="text-xs font-medium text-[color:var(--gold)] underline underline-offset-4 hover:opacity-80"
        >
          {bofu.getDeepAiReading}
        </Link>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{bofu.quickDrawSubOne}</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="one-card-question" className="sr-only">
          {t("tarotUi.focusedQuestion")}
        </label>
        <input
          id="one-card-question"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={bofu.heroQuickQuestionPlaceholder}
          className="min-h-[48px] flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-[color:var(--gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)]/30"
        />
        <GoldButton size="lg" onClick={handleDraw} className="min-h-[48px] shrink-0">
          <Sparkles className="h-4 w-4" aria-hidden />
          {drawn ? bofu.clearDrawBtn : bofu.drawCardsBtn}
        </GoldButton>
      </div>

      {drawn && card && (
        <div className="mt-8 space-y-6">
          <div className="grid items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-[200px_1fr] sm:p-6">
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
                <p className="text-sm italic text-muted-foreground">“{question.trim()}”</p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-2xl text-foreground">{locName}</span>
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
                    drawn.reversed
                      ? "border-[color-mix(in_oklab,var(--aurora-1)_50%,transparent)] text-[color:var(--aurora-1)]"
                      : "border-[color-mix(in_oklab,var(--gold)_45%,transparent)] text-[color:var(--gold)]"
                  }`}
                >
                  {drawn.reversed ? t("tarotUi.reversed") : t("tarotUi.upright")} · {locSuit}
                </span>
              </div>

              <p className="text-base leading-relaxed text-foreground/95">
                {getCardMeaning(card, drawn.reversed, language)}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
                <Link
                  to="/reading/question"
                  search={{ spread: "single", q: question.trim() || undefined }}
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
                  {bofu.viewCardMeaning}
                </Link>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                  {bofu.clearDrawBtn}
                </button>
              </div>
            </div>
          </div>

          {revealed && <DisplayAd variant="result" />}
        </div>
      )}
    </GlassCard>
  );
}

export function InteractiveLoveSpread() {
  const [language] = useLanguage();
  useQuickDeck(language);
  const t = useTranslate();
  const bofu = getBofuUi(language);
  const spread = getLocalizedSpread(getSpread("love"), t);
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard[] | null>(null);
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false, false]);

  function handleDraw() {
    setDrawn(drawCards(4));
    setRevealed([false, false, false, false]);
  }

  function handleRevealCard(index: number) {
    setRevealed((prev) => prev.map((v, i) => (i === index ? true : v)));
  }

  function handleRevealAll() {
    setRevealed([true, true, true, true]);
  }

  function handleReset() {
    setDrawn(null);
    setRevealed([false, false, false, false]);
  }

  const allRevealed = drawn !== null && revealed.every(Boolean);

  return (
    <GlassCard className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
            {spread.name} · 4 {t("tarotUi.cardsUnit")}
          </p>
          <h2 className="mt-1 font-display text-2xl text-foreground sm:text-3xl">
            {bofu.quickDrawTitleLove}
          </h2>
        </div>
        <Link
          to="/reading/question"
          search={{ spread: "love", q: question.trim() || undefined }}
          className="text-xs font-medium text-[color:var(--gold)] underline underline-offset-4 hover:opacity-80"
        >
          {bofu.getDeepAiReading}
        </Link>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{bofu.quickDrawSubLove}</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="love-spread-question" className="sr-only">
          {t("tarotUi.focusedQuestion")}
        </label>
        <input
          id="love-spread-question"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={bofu.heroQuickQuestionPlaceholder}
          className="min-h-[48px] flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-[color:var(--gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)]/30"
        />
        <GoldButton size="lg" onClick={handleDraw} className="min-h-[48px] shrink-0">
          <Sparkles className="h-4 w-4" aria-hidden />
          {drawn ? bofu.clearDrawBtn : bofu.drawCardsBtn}
        </GoldButton>
      </div>

      {drawn && (
        <div className="mt-7 space-y-6">
          {question.trim() && (
            <p className="text-sm italic text-muted-foreground">“{question.trim()}”</p>
          )}

          {!allRevealed && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-muted-foreground">
              <span>{t("tarotUi.tapOrRevealAll")}</span>
              <button
                type="button"
                onClick={handleRevealAll}
                className="min-h-[40px] rounded-full border border-[color-mix(in_oklab,var(--gold)_45%,transparent)] px-4 py-1.5 text-xs font-semibold text-[color:var(--gold)] transition-colors hover:bg-[color:var(--gold)]/10"
              >
                {bofu.revealAllCards}
              </button>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {drawn.map((draw, i) => {
              const card = getCardById(draw.cardId);
              const pos = spread.positions[i];
              if (!card || !pos) return null;
              const isRevealed = revealed[i];
              const slug = cardSlug(card.name);
              const locName = getLocalizedCardNameBySlug(slug, card.name, language);
              const meaningText = !draw.reversed
                ? getCardTopicMeaning(card, "love", language)
                : getCardMeaning(card, true, language);

              return (
                <div
                  key={`${draw.cardId}-${i}`}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                >
                  <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
                    {pos.name}
                  </p>
                  <p className="mt-1 text-center text-xs text-muted-foreground">{pos.meaning}</p>
                  <div className="mx-auto mt-4 w-full max-w-[165px]">
                    <TarotCard
                      card={card}
                      reversed={draw.reversed}
                      revealed={isRevealed}
                      onReveal={() => handleRevealCard(i)}
                    />
                  </div>
                  {isRevealed ? (
                    <div className="mt-4 flex flex-1 flex-col justify-between space-y-3 text-center">
                      <div>
                        <p className="font-display text-base text-foreground">{locName}</p>
                        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
                          {draw.reversed ? t("tarotUi.reversed") : t("tarotUi.upright")}
                        </p>
                        <p className="mt-2.5 text-left text-xs leading-relaxed text-muted-foreground">
                          {meaningText}
                        </p>
                      </div>
                      <Link
                        to="/tarot/$slug"
                        params={{ slug }}
                        className="inline-block text-xs font-medium text-[color:var(--gold)] underline underline-offset-4 hover:opacity-80"
                      >
                        {bofu.viewCardMeaning}
                      </Link>
                    </div>
                  ) : (
                    <p className="mt-4 text-center text-xs text-muted-foreground">
                      {t("tarotUi.tapReveal")}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            {revealed.some(Boolean) ? (
              <Link
                to="/reading/question"
                search={{ spread: "love", q: question.trim() || undefined }}
              >
                <GoldButton size="md">
                  <Sparkles className="h-4 w-4" aria-hidden />
                  {bofu.getDeepAiReading}
                </GoldButton>
              </Link>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              {bofu.clearDrawBtn}
            </button>
          </div>

          {revealed.some(Boolean) && <DisplayAd variant="result" />}
        </div>
      )}
    </GlassCard>
  );
}

export function InteractiveCelticPreviewSpread() {
  const [language] = useLanguage();
  useQuickDeck(language);
  const t = useTranslate();
  const bofu = getBofuUi(language);
  const celticUi = getCelticOnlineUi(language);
  const spread = getLocalizedSpread(getSpread("celtic-cross"), t);
  const [mode, setMode] = useState<"full10" | "quick3">("full10");
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard[] | null>(null);
  const [revealed, setRevealed] = useState<boolean[]>([]);

  const activePositions =
    mode === "full10"
      ? spread.positions.map((p, idx) => ({ num: idx + 1, ...p }))
      : [
          { num: 1, ...spread.positions[0] },
          { num: 2, ...spread.positions[1] },
          { num: 10, ...spread.positions[9] },
        ];

  function handleDraw(targetMode: "full10" | "quick3" = mode) {
    const count = targetMode === "full10" ? 10 : 3;
    setDrawn(drawCards(count));
    setRevealed(Array(count).fill(false));
  }

  function handleModeChange(next: "full10" | "quick3") {
    if (next === mode) return;
    setMode(next);
    setDrawn(null);
    setRevealed([]);
  }

  function handleRevealCard(index: number) {
    setRevealed((prev) => prev.map((v, i) => (i === index ? true : v)));
  }

  function handleRevealAll() {
    setRevealed((prev) => prev.map(() => true));
  }

  function handleReset() {
    setDrawn(null);
    setRevealed([]);
  }

  const allRevealed = drawn !== null && revealed.length === drawn.length && revealed.every(Boolean);

  function renderDrawnCardTile(draw: DrawnCard, i: number) {
    const card = getCardById(draw.cardId);
    const pos = activePositions[i];
    if (!card || !pos) return null;
    const isRevealed = Boolean(revealed[i]);
    const slug = cardSlug(card.name);
    const locName = getLocalizedCardNameBySlug(slug, card.name, language);

    return (
      <div
        key={`${draw.cardId}-${i}`}
        className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-4"
      >
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
          {pos.num}. {pos.name}
        </p>
        <p className="mt-1 text-center text-xs text-muted-foreground">{pos.meaning}</p>
        <div className="mx-auto mt-4 w-full max-w-[165px]">
          <TarotCard
            card={card}
            reversed={draw.reversed}
            revealed={isRevealed}
            onReveal={() => handleRevealCard(i)}
          />
        </div>
        {isRevealed ? (
          <div className="mt-4 flex flex-1 flex-col justify-between space-y-3 text-center">
            <div>
              <p className="font-display text-lg text-foreground">{locName}</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
                {draw.reversed ? t("tarotUi.reversed") : t("tarotUi.upright")}
              </p>
              <p className="mt-2.5 text-left text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {getCardMeaning(card, draw.reversed, language)}
              </p>
            </div>
            <Link
              to="/tarot/$slug"
              params={{ slug }}
              className="inline-block text-xs font-medium text-[color:var(--gold)] underline underline-offset-4 hover:opacity-80"
            >
              {bofu.viewCardMeaning}
            </Link>
          </div>
        ) : (
          <p className="mt-4 text-center text-xs text-muted-foreground">{t("tarotUi.tapReveal")}</p>
        )}
      </div>
    );
  }

  return (
    <GlassCard className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
            <Layers className="h-3.5 w-3.5" aria-hidden />
            {spread.name} · 10 {t("tarotUi.cardsUnit")}
          </p>
          <h2 className="mt-1 font-display text-2xl text-foreground sm:text-3xl">
            {bofu.quickDrawTitleCeltic}
          </h2>
        </div>

        <div
          className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1"
          role="tablist"
          aria-label={spread.name}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "full10"}
            onClick={() => handleModeChange("full10")}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition ${
              mode === "full10"
                ? "bg-[color:var(--gold)] text-[#24060e]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {celticUi.modeFull10}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "quick3"}
            onClick={() => handleModeChange("quick3")}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition ${
              mode === "quick3"
                ? "bg-[color:var(--gold)] text-[#24060e]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {celticUi.modeQuick3}
          </button>
        </div>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{bofu.quickDrawSubCeltic}</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="celtic-preview-question" className="sr-only">
          {t("tarotUi.focusedQuestion")}
        </label>
        <input
          id="celtic-preview-question"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleDraw(mode);
            }
          }}
          placeholder={bofu.heroQuickQuestionPlaceholder}
          className="min-h-[48px] flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 text-base text-foreground placeholder:text-muted-foreground focus:border-[color:var(--gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)]/30 sm:text-sm"
        />
        <GoldButton
          size="lg"
          onClick={() => handleDraw(mode)}
          className="min-h-[48px] shrink-0"
        >
          <Sparkles className="h-4 w-4" aria-hidden />
          {drawn ? bofu.clearDrawBtn : mode === "full10" ? celticUi.draw10Btn : celticUi.draw3Btn}
        </GoldButton>
        <Link
          to="/reading/question"
          search={{ spread: "celtic-cross", q: question.trim() || undefined }}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 text-xs font-semibold text-foreground transition-colors hover:border-[color:var(--gold)]/50 hover:bg-white/[0.08]"
        >
          {spread.name} AI <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      {drawn && (
        <div className="mt-7 space-y-6">
          {!allRevealed && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-muted-foreground">
              <span>{t("tarotUi.tapOrRevealAll")}</span>
              <button
                type="button"
                onClick={handleRevealAll}
                className="min-h-[40px] rounded-full border border-[color-mix(in_oklab,var(--gold)_45%,transparent)] px-4 py-1.5 text-xs font-semibold text-[color:var(--gold)] transition-colors hover:bg-[color:var(--gold)]/10"
              >
                {bofu.revealAllCards}
              </button>
            </div>
          )}

          {mode === "full10" && drawn.length === 10 ? (
            <div className="space-y-8">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">
                  {celticUi.crossGroupTitle}
                </p>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {drawn.slice(0, 6).map((draw, idx) => renderDrawnCardTile(draw, idx))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">
                  {celticUi.staffGroupTitle}
                </p>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {drawn.slice(6, 10).map((draw, idx) => renderDrawnCardTile(draw, idx + 6))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-3">
              {drawn.map((draw, i) => renderDrawnCardTile(draw, i))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <Link
              to="/reading/question"
              search={{ spread: "celtic-cross", q: question.trim() || undefined }}
            >
              <GoldButton size="md">
                <Sparkles className="h-4 w-4" aria-hidden />
                {bofu.getDeepAiReading}
              </GoldButton>
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              {bofu.clearDrawBtn}
            </button>
          </div>

          {revealed.some(Boolean) && <DisplayAd variant="result" />}
        </div>
      )}
    </GlassCard>
  );
}
