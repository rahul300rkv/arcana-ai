import { useState } from "react";
import { Link } from "@/components/LocalizedLink";
import { ArrowRight, Globe, RotateCcw, Sparkles } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { GoldButton } from "@/components/arcana/GoldButton";
import { TarotCard } from "@/components/tarot/TarotCard";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { setLanguage } from "@/lib/language";
import { getCardKeywords, getCardMeaning, useQuickDeck } from "@/lib/tarot/card-i18n";
import { drawCards, getCardById } from "@/lib/tarot/engine";
import { getReversedYesNo, getUprightYesNo } from "@/lib/tarot/yesNo";
import type { DrawnCard } from "@/lib/tarot/types";
import { getLocalizedCardNameBySlug } from "@/locales/card-terms";
import { getTarotOnlineUi } from "@/locales/tarot-online-i18n";

function cardSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function InstantOnlineTarotReader() {
  const [language] = useLanguage();
  useQuickDeck(language);
  const t = useTranslate();
  const ui = getTarotOnlineUi(language);
  const [mode, setMode] = useState<"single" | "three-card">("single");
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<DrawnCard[]>([]);
  const [revealed, setRevealed] = useState<boolean[]>([]);

  function handleDraw(targetMode: "single" | "three-card" = mode) {
    const count = targetMode === "three-card" ? 3 : 1;
    setDrawn(drawCards(count));
    setRevealed(Array(count).fill(targetMode === "single"));
  }

  function handleModeSwitch(next: "single" | "three-card") {
    if (next === mode) return;
    setMode(next);
    setDrawn([]);
    setRevealed([]);
  }

  function handleRevealAt(idx: number) {
    setRevealed((prev) => prev.map((v, i) => (i === idx ? true : v)));
  }

  function handleRevealAll() {
    setRevealed((prev) => prev.map(() => true));
  }

  function handleReset() {
    setDrawn([]);
    setRevealed([]);
  }

  const verdictLabel = (v: "yes" | "no" | "maybe") =>
    v === "yes" ? t("tarotUi.yes") : v === "no" ? t("tarotUi.no") : t("tarotUi.maybe");

  const anyHidden = drawn.length > 0 && revealed.some((v) => !v);

  return (
    <GlassCard className="mt-10 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
            {ui.eyebrow}
          </p>
          <h2 className="mt-1 font-display text-2xl text-foreground sm:text-3xl">
            {ui.heading}
          </h2>
        </div>

        <div
          className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1"
          role="tablist"
          aria-label={ui.heading}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "single"}
            onClick={() => handleModeSwitch("single")}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition ${
              mode === "single"
                ? "bg-[color:var(--gold)] text-[#24060e]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {ui.modeOne}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "three-card"}
            onClick={() => handleModeSwitch("three-card")}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition ${
              mode === "three-card"
                ? "bg-[color:var(--gold)] text-[#24060e]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {ui.modeThree}
          </button>
        </div>
      </div>

      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{ui.sub}</p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="tarot-online-question" className="sr-only">
          {ui.questionPlaceholder}
        </label>
        <input
          id="tarot-online-question"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleDraw(mode);
            }
          }}
          placeholder={ui.questionPlaceholder}
          className="min-h-[48px] flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 text-base text-foreground placeholder:text-muted-foreground focus:border-[color:var(--gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)]/30 sm:text-sm"
        />
        <GoldButton size="lg" onClick={() => handleDraw(mode)} className="min-h-[48px] shrink-0">
          <Sparkles className="h-4 w-4" aria-hidden />
          {drawn.length > 0
            ? ui.redrawBtn
            : mode === "three-card"
              ? ui.drawThreeBtn
              : ui.drawOneBtn}
        </GoldButton>
      </div>

      {drawn.length > 0 && (
        <div className="mt-7 space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          {anyHidden && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <p className="text-xs text-muted-foreground">{ui.tapCardHint}</p>
              <button
                type="button"
                onClick={handleRevealAll}
                className="rounded-full border border-[color:var(--gold)]/50 bg-[color:var(--gold)]/15 px-3.5 py-1.5 text-xs font-semibold text-[color:var(--gold)] transition hover:bg-[color:var(--gold)]/25"
              >
                {ui.revealAllBtn}
              </button>
            </div>
          )}

          <div
            className={
              drawn.length === 1
                ? "grid items-center gap-6 sm:grid-cols-[190px_1fr]"
                : "grid gap-5 md:grid-cols-3"
            }
          >
            {drawn.map((item, idx) => {
              const card = getCardById(item.cardId);
              if (!card) return null;
              const isRevealed = Boolean(revealed[idx]);
              const slug = cardSlug(card.name);
              const locName = getLocalizedCardNameBySlug(slug, card.name, language);
              const yesNo = item.reversed
                ? getReversedYesNo(card.id)
                : getUprightYesNo(card.id);
              const meaning = getCardMeaning(card, item.reversed, language);
              const kws = getCardKeywords(card, language).slice(0, 3);

              if (drawn.length === 1) {
                return (
                  <div key={card.id} className="contents">
                    <div className="mx-auto w-full max-w-[180px]">
                      <TarotCard
                        card={card}
                        reversed={item.reversed}
                        revealed={isRevealed}
                        onReveal={() => handleRevealAt(idx)}
                      />
                    </div>
                    <div className="space-y-3">
                      {isRevealed ? (
                        <>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-display text-2xl text-foreground">{locName}</span>
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${
                                item.reversed
                                  ? "border-[color-mix(in_oklab,var(--aurora-1)_50%,transparent)] text-[color:var(--aurora-1)]"
                                  : "border-[color-mix(in_oklab,var(--gold)_45%,transparent)] text-[color:var(--gold)]"
                              }`}
                            >
                              {item.reversed ? t("tarotUi.reversed") : t("tarotUi.upright")}
                            </span>
                            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-xs text-muted-foreground">
                              {ui.yesNoLabel}: {verdictLabel(yesNo)}
                            </span>
                          </div>
                          {kws.length > 0 && (
                            <p className="text-xs text-[color:var(--gold)]/90">{kws.join(" · ")}</p>
                          )}
                          <p className="text-sm leading-relaxed text-foreground/90">{meaning}</p>
                          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                            <Link
                              to="/tarot/$slug"
                              params={{ slug }}
                              className="font-semibold text-[color:var(--gold)] underline underline-offset-4 hover:opacity-85"
                            >
                              {ui.fullMeaningBtn} ({locName}) →
                            </Link>
                          </div>
                        </>
                      ) : (
                        <p className="text-sm text-muted-foreground">{ui.tapCardHint}</p>
                      )}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={`${card.id}-${idx}`}
                  className="flex flex-col rounded-xl border border-white/10 bg-white/[0.02] p-4"
                >
                  <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">
                    {idx + 1}. {ui.posLabels[idx]}
                  </p>
                  <div className="mx-auto w-full max-w-[140px]">
                    <TarotCard
                      card={card}
                      reversed={item.reversed}
                      revealed={isRevealed}
                      onReveal={() => handleRevealAt(idx)}
                    />
                  </div>
                  {isRevealed && (
                    <div className="mt-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Link
                          to="/tarot/$slug"
                          params={{ slug }}
                          className="font-display text-base text-foreground hover:text-[color:var(--gold)] hover:underline"
                        >
                          {locName}
                        </Link>
                        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          {item.reversed ? t("tarotUi.reversed") : t("tarotUi.upright")}
                        </span>
                      </div>
                      <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                        {meaning}
                      </p>
                      <Link
                        to="/tarot/$slug"
                        params={{ slug }}
                        className="inline-block text-xs font-semibold text-[color:var(--gold)] underline underline-offset-4 hover:opacity-85"
                      >
                        {ui.fullMeaningBtn} →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs">
            <Link
              to="/reading/question"
              search={{
                spread: mode,
                q: question.trim() || undefined,
              }}
            >
              <GoldButton size="md">
                <Sparkles className="h-4 w-4" aria-hidden />
                {ui.deepAiReaderBtn}
              </GoldButton>
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[38px] items-center gap-1.5 text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              {ui.resetBtn}
            </button>
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground/85">
          <Globe className="h-3.5 w-3.5 text-[color:var(--gold)]" aria-hidden />
          {ui.hindiBarLabel}
        </span>
        {language !== "hi" ? (
          <>
            <Link
              to="/hi/tarot"
              localize={false}
              onClick={() => setLanguage("hi")}
              className="inline-flex items-center gap-1 text-[color:var(--gold)] underline-offset-4 hover:underline"
            >
              {ui.hindiHubLink} <ArrowRight className="h-3 w-3" aria-hidden />
            </Link>
            <Link
              to="/hi/reading"
              localize={false}
              onClick={() => setLanguage("hi")}
              className="inline-flex items-center gap-1 text-foreground/85 underline-offset-4 hover:text-[color:var(--gold)] hover:underline"
            >
              {ui.hindiReadingLink}
            </Link>
            {language !== "hinglish" && (
              <Link
                to="/hinglish/tarot"
                localize={false}
                onClick={() => setLanguage("hinglish")}
                className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {ui.hinglishLink}
              </Link>
            )}
          </>
        ) : (
          <>
            <Link
              to="/hi/reading"
              localize={false}
              className="inline-flex items-center gap-1 text-[color:var(--gold)] underline-offset-4 hover:underline"
            >
              {ui.hindiReadingLink} <ArrowRight className="h-3 w-3" aria-hidden />
            </Link>
            <Link
              to="/tarot"
              localize={false}
              onClick={() => setLanguage("en")}
              className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {ui.englishLink}
            </Link>
          </>
        )}
      </div>
    </GlassCard>
  );
}
