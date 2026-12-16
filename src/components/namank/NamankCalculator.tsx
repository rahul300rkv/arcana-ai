import { useId, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CalendarDays, Calculator, RotateCcw, Sparkles, Star } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { GoldButton } from "@/components/arcana/GoldButton";
import { StepTrail } from "@/components/arcana/StepTrail";
import { DisplayAd } from "@/components/ads/DisplayAd";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { calculateNamank, parseNameInput, type NamankResult } from "@/lib/numerology/namank";
import { calculateBhagyank, parseDob } from "@/lib/numerology/bhagyank";
import { reduceToSingleDigit } from "@/lib/numerology/engine";
import { getMulankNumberRelations } from "@/data/mulank-bhagyank-pairs";
import { NAMANK_MEANINGS } from "@/data/namank";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { getNamankLocale } from "@/locales/guides-num-i18n";
import {
  evaluateNumberHarmony,
  getNumerologyExtrasUi,
  type CompatVerdict,
} from "@/locales/numerology-extras-i18n";

interface Props {
  onViewMeaning?: (value: number) => void;
}

const VERDICT_BADGE: Record<CompatVerdict, string> = {
  friendly: "border-emerald-400/50 bg-emerald-500/15 text-emerald-200",
  neutral: "border-white/20 bg-white/[0.06] text-foreground/90",
  challenge: "border-amber-400/50 bg-amber-500/15 text-amber-200",
};

/** Live "your Namank would be…" preview shown the moment a valid name is typed. */
function LivePreview({ name }: { name: string }) {
  const t = useTranslate();
  const preview = useMemo(() => {
    const trimmed = name.trim();
    if (!trimmed || !/[A-Za-z]/.test(trimmed)) return null;
    try {
      return calculateNamank(trimmed);
    } catch {
      return null;
    }
  }, [name]);

  return (
    <AnimatePresence>
      {preview && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden"
        >
          <div
            className="mt-3 rounded-xl border p-3"
            style={{
              borderColor: "color-mix(in oklab, var(--gold) 35%, transparent)",
              background:
                "linear-gradient(135deg, color-mix(in oklab, var(--gold) 10%, transparent), transparent 70%)",
            }}
          >
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {t("calcUi.yourNamank")}
              </span>
              <motion.span
                key={preview.value}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="font-display text-xl text-[color:var(--gold)]"
              >
                {preview.value}
              </motion.span>
              {preview.isMasterNumber && (
                <span className="text-xs text-muted-foreground">· {t("calcUi.masterNumber")}</span>
              )}
            </div>
            <StepTrail steps={preview.steps} className="mt-2" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function NamankCalculator({ onViewMeaning }: Props) {
  const inputId = useId();
  const dobId = useId();
  const [lang] = useLanguage();
  const t = useTranslate();
  const nmUi = getNamankLocale(lang);
  const extrasUi = getNumerologyExtrasUi(lang);
  const [nameInput, setNameInput] = useState("");
  const [dobInput, setDobInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<NamankResult | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const dobAnalysis = useMemo(() => {
    if (!dobInput.trim()) return null;
    try {
      const parsed = parseDob(dobInput);
      const mulank = reduceToSingleDigit(parsed.day);
      const bhagyank = calculateBhagyank(parsed.day, parsed.month, parsed.year);
      const bhagyankRoot = reduceToSingleDigit(bhagyank.value);
      return { mulank, bhagyank: bhagyank.value, bhagyankRoot };
    } catch {
      return null;
    }
  }, [dobInput]);

  const dobHarmony = useMemo(() => {
    if (!result || !dobAnalysis) return null;
    const namankRoot = reduceToSingleDigit(result.value);
    const mulankRel = getMulankNumberRelations(dobAnalysis.mulank);
    const bhagyankRel = getMulankNumberRelations(dobAnalysis.bhagyankRoot);
    return {
      mulankVerdict: evaluateNumberHarmony(
        dobAnalysis.mulank,
        namankRoot,
        mulankRel.friends,
        mulankRel.challenges,
      ),
      bhagyankVerdict: evaluateNumberHarmony(
        dobAnalysis.bhagyankRoot,
        namankRoot,
        bhagyankRel.friends,
        bhagyankRel.challenges,
      ),
    };
  }, [result, dobAnalysis]);

  const verdictLabel = (v: CompatVerdict) =>
    v === "friendly"
      ? extrasUi.compatFriendly
      : v === "challenge"
        ? extrasUi.compatChallenge
        : extrasUi.compatNeutral;

  function onCalculate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    try {
      const cleaned = parseNameInput(nameInput);
      const calc = calculateNamank(cleaned);
      setResult(calc);
      setSubmittedName(cleaned);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("calcUi.errGeneric"));
      setResult(null);
    }
  }

  function onReset() {
    setNameInput("");
    setDobInput("");
    setError(null);
    setResult(null);
    setSubmittedName(null);
  }

  const meaning = result ? NAMANK_MEANINGS[result.value] : null;

  return (
    <GlassCard className="relative overflow-hidden p-6 sm:p-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--gold)] to-transparent opacity-60" />

      <form onSubmit={onCalculate} className="grid gap-5" noValidate>
        <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Label htmlFor={inputId}>{t("calcUi.yourFullName")}</Label>
            <Input
              id={inputId}
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={t("calcUi.namePlaceholder")}
              autoComplete="name"
              className="mt-2 transition-all focus-visible:ring-[color:var(--gold)]"
              aria-describedby={error ? `${inputId}-error` : undefined}
              aria-invalid={error ? true : undefined}
            />
          </div>
          <div>
            <Label htmlFor={dobId} className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-[color:var(--gold)]" aria-hidden />
              <span>{extrasUi.dobOptionalLabel}</span>
            </Label>
            <Input
              id={dobId}
              type="date"
              value={dobInput}
              onChange={(e) => setDobInput(e.target.value)}
              className="mt-2 transition-all focus-visible:ring-[color:var(--gold)]"
            />
            <p className="mt-1 text-[11px] text-muted-foreground">{extrasUi.dobOptionalHint}</p>
          </div>
        </div>

        <LivePreview name={nameInput} />
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            id={`${inputId}-error`}
            role="alert"
            className="flex items-center gap-1.5 text-xs text-red-400"
          >
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {error}
          </motion.p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <GoldButton type="submit" className="flex-1">
            <Calculator className="h-4 w-4" aria-hidden />
            {t("calcUi.calcNamank")}
          </GoldButton>
          <GoldButton type="button" variant="secondary" onClick={onReset} className="sm:w-auto">
            <RotateCcw className="h-4 w-4" aria-hidden />
            {t("calcUi.reset")}
          </GoldButton>
        </div>
      </form>

      <AnimatePresence>
        {result && meaning && submittedName && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 border-t border-white/10 pt-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center text-center"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <Sparkles className="h-3 w-3 text-[var(--gold)]" aria-hidden />
                {t("calcUi.yourNamank")}
              </span>

              <div className="relative mt-5">
                <motion.div
                  aria-hidden
                  className="absolute inset-0 rounded-full blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, color-mix(in oklab, var(--gold) 55%, transparent), transparent 70%)",
                  }}
                  animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.9, 1.05, 0.9] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  key={result.value}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="relative grid h-28 w-28 place-items-center rounded-full border sm:h-32 sm:w-32"
                  style={{
                    borderColor: "color-mix(in oklab, var(--gold) 55%, transparent)",
                    background:
                      "linear-gradient(140deg, color-mix(in oklab, var(--gold) 14%, transparent), transparent 60%)",
                    boxShadow: "inset 0 0 32px color-mix(in oklab, var(--gold) 18%, transparent)",
                  }}
                >
                  <Star
                    aria-hidden
                    className="absolute right-2 top-2 h-3.5 w-3.5 text-[color:var(--gold)] opacity-70"
                  />
                  <span className="font-display text-6xl aurora-text sm:text-7xl">
                    {result.value}
                  </span>
                </motion.div>
              </div>

              <p className="mt-4 font-display text-lg text-foreground/90 sm:text-xl">
                {meaning.title}
              </p>
              {result.isMasterNumber && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-1 text-xs text-[var(--gold)]"
                >
                  {t("calcUi.masterNote")}
                </motion.p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mx-auto mt-6 max-w-sm rounded-xl glass p-4 text-center"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {t("calcUi.calcBreakdown")}
              </p>
              <p className="mt-2 font-display text-sm text-foreground/90">
                {t("calcUi.nameLabel")} {submittedName}
              </p>

              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {result.breakdown.map((item, index) => (
                  <div
                    key={`${item.letter}-${index}`}
                    className="flex h-9 w-9 flex-col items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]"
                  >
                    <span className="text-xs font-medium">{item.letter}</span>
                    <span className="text-[10px] text-[color:var(--gold)]">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex justify-center">
                <StepTrail steps={result.steps} className="justify-center sm:text-xs" />
              </div>
              <p className="mt-3 font-display text-sm text-[var(--gold)]">
                {t("calcUi.yourNamankIs")} {result.value}
              </p>
            </motion.div>

            {dobAnalysis && dobHarmony && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 }}
                className="mx-auto mt-4 max-w-lg rounded-xl border border-[color-mix(in_oklab,var(--gold)_30%,transparent)] bg-white/[0.03] p-4"
              >
                <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
                  {extrasUi.compatEyebrow}
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                    <p className="text-xs text-muted-foreground">
                      {extrasUi.compatWithMulank}{" "}
                      <span className="font-display text-sm text-foreground">
                        {dobAnalysis.mulank}
                      </span>
                    </p>
                    <span
                      className={`mt-2 inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${VERDICT_BADGE[dobHarmony.mulankVerdict]}`}
                    >
                      {verdictLabel(dobHarmony.mulankVerdict)}
                    </span>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                    <p className="text-xs text-muted-foreground">
                      {extrasUi.compatWithBhagyank}{" "}
                      <span className="font-display text-sm text-foreground">
                        {dobAnalysis.bhagyank}
                      </span>
                    </p>
                    <span
                      className={`mt-2 inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${VERDICT_BADGE[dobHarmony.bhagyankVerdict]}`}
                    >
                      {verdictLabel(dobHarmony.bhagyankVerdict)}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
              className="mx-auto mt-6 max-w-lg text-center text-base sm:text-sm leading-relaxed text-muted-foreground"
            >
              {meaning.meaning}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="mt-6 flex justify-center"
            >
              <button
                type="button"
                onClick={() => onViewMeaning?.(result.value)}
                className="inline-flex min-h-12 items-center gap-1.5 px-4 text-base sm:text-sm font-medium text-[var(--gold)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                {nmUi.seeFullPrefix} {result.value} ↓
              </button>
            </motion.div>

            <div className="mt-8">
              <DisplayAd variant="result" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
