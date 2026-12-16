import { useId, useMemo, useState } from "react";
import { Smartphone } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { reduceToSingleDigit } from "@/lib/numerology/engine";
import { getMulankNumberRelations } from "@/data/mulank-bhagyank-pairs";
import { useLanguage, useTranslate, type TranslationKey } from "@/lib/i18n";
import {
  evaluateNumberHarmony,
  getNumerologyExtrasUi,
  type CompatVerdict,
} from "@/locales/numerology-extras-i18n";

const VERDICT_STYLES: Record<CompatVerdict, string> = {
  friendly: "border-emerald-400/50 bg-emerald-500/15 text-emerald-200",
  neutral: "border-white/20 bg-white/[0.06] text-foreground/90",
  challenge: "border-amber-400/50 bg-amber-500/15 text-amber-200",
};

export function MobileNumberCalculator({
  defaultMulank,
}: {
  defaultMulank?: number;
}) {
  const phoneId = useId();
  const mulankSelectId = useId();
  const [language] = useLanguage();
  const t = useTranslate();
  const ui = getNumerologyExtrasUi(language);

  const [phoneInput, setPhoneInput] = useState("9876543210");
  const [selectedMulank, setSelectedMulank] = useState<string>(
    defaultMulank ? String(defaultMulank) : "",
  );

  const effectiveMulank = selectedMulank
    ? Number(selectedMulank)
    : defaultMulank ?? 0;

  const parsed = useMemo(() => {
    const digits = phoneInput.replace(/\D/g, "");
    if (!digits) return null;
    const total = digits.split("").reduce((acc, ch) => acc + Number(ch), 0);
    if (total === 0) return null;
    const root = reduceToSingleDigit(total);
    const last4Str = digits.slice(-4);
    const last4Sum = last4Str.split("").reduce((acc, ch) => acc + Number(ch), 0);
    const last4Root = last4Sum > 0 ? reduceToSingleDigit(last4Sum) : 0;
    return { digits, total, root, last4Str, last4Root };
  }, [phoneInput]);

  const harmony = useMemo(() => {
    if (!parsed || !effectiveMulank || effectiveMulank < 1 || effectiveMulank > 9) {
      return null;
    }
    const rel = getMulankNumberRelations(effectiveMulank);
    return evaluateNumberHarmony(
      effectiveMulank,
      parsed.root,
      rel.friends,
      rel.challenges,
    );
  }, [parsed, effectiveMulank]);

  const verdictLabel = (v: CompatVerdict) =>
    v === "friendly"
      ? ui.compatFriendly
      : v === "challenge"
        ? ui.compatChallenge
        : ui.compatNeutral;

  return (
    <GlassCard id="mobile-number-numerology" className="p-6 sm:p-8">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
        <Smartphone className="h-4 w-4" aria-hidden />
        <span>{ui.mobileEyebrow}</span>
      </div>
      <h2 className="mt-2 font-display text-2xl text-foreground sm:text-3xl">
        {ui.mobileTitle}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {ui.mobileSub}
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1.3fr_0.7fr]">
        <div>
          <Label htmlFor={phoneId}>{ui.mobileInputLabel}</Label>
          <Input
            id={phoneId}
            type="tel"
            inputMode="numeric"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder={ui.mobilePlaceholder}
            className="mt-2 font-mono tracking-wider"
          />
        </div>
        <div>
          <Label htmlFor={mulankSelectId}>{ui.mobileBirthNumLabel}</Label>
          <select
            id={mulankSelectId}
            value={selectedMulank || (defaultMulank ? String(defaultMulank) : "")}
            onChange={(e) => setSelectedMulank(e.target.value)}
            className="mt-2 flex h-10 w-full rounded-md border border-white/15 bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            <option value="">{ui.mobileBirthNumAuto}</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <option key={n} value={n}>
                {n} · {t(`lnum.p${n}.planet` as TranslationKey)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {parsed && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {ui.mobileTotalLabel}
            </p>
            <p className="mt-1 font-display text-3xl text-foreground">{parsed.total}</p>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground truncate">
              {parsed.digits.split("").join("+")}
            </p>
          </div>

          <div className="rounded-xl border border-[color-mix(in_oklab,var(--gold)_45%,transparent)] bg-[color-mix(in_oklab,var(--gold)_8%,transparent)] p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {ui.mobileRootLabel}
            </p>
            <p className="mt-1 font-display text-3xl aurora-text">{parsed.root}</p>
            <p className="mt-1 text-xs text-[var(--gold)]">
              {ui.mobilePlanetPrefix} {t(`lnum.p${parsed.root}.planet` as TranslationKey)}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {ui.mobileLast4Label} ({parsed.last4Str})
            </p>
            <p className="mt-1 font-display text-3xl text-foreground">{parsed.last4Root}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {t(`lnum.p${parsed.last4Root}.planet` as TranslationKey)}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {ui.mobileCompatLabel}
            </p>
            {harmony ? (
              <>
                <span
                  className={`mt-2 inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${VERDICT_STYLES[harmony]}`}
                >
                  {verdictLabel(harmony)}
                </span>
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                  {ui.compatWithMulank} {effectiveMulank}
                </p>
              </>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">
                {t(`lnum.p${parsed.root}.traits` as TranslationKey)}
              </p>
            )}
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-muted-foreground">{ui.mobilePrivacyNote}</p>
    </GlassCard>
  );
}
