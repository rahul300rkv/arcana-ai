import { useMemo, useState } from "react";
import { Link } from "@/components/LocalizedLink";
import { ArrowRight, Calculator } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { calculateBhagyank, parseDob } from "@/lib/numerology/bhagyank";
import { reduceToSingleDigit } from "@/lib/numerology/engine";
import { buildMulankBhagyankPair, getNumberEssence } from "@/data/mulank-bhagyank-pairs";

function buildDaySteps(day: number): string {
  if (day <= 9) return `${day}`;
  const digits = String(day).split("").map(Number);
  let sum = digits.reduce((a, b) => a + b, 0);
  const parts = [`${digits.join(" + ")} = ${sum}`];
  while (sum > 9) {
    const nextDigits = String(sum).split("").map(Number);
    sum = nextDigits.reduce((a, b) => a + b, 0);
    parts.push(`${nextDigits.join(" + ")} = ${sum}`);
  }
  return parts.join(" → ");
}

function reduceToNine(n: number): number {
  return reduceToSingleDigit(n);
}

export function MulankBhagyankQuickCalc() {
  const [dob, setDob] = useState("1994-11-28");

  const result = useMemo(() => {
    if (!dob) return { error: null, data: null };
    try {
      const { day, month, year } = parseDob(dob);
      const mulank = reduceToSingleDigit(day);
      const mulankSteps = buildDaySteps(day);
      const bhagRes = calculateBhagyank(day, month, year);
      const bhagyankVedic = reduceToNine(bhagRes.value);
      const bhagSteps = bhagRes.steps
        .map((s) => `${s.expression} = ${s.sum}`)
        .join(" → ");
      const mEss = getNumberEssence(mulank);
      const bEss = getNumberEssence(bhagyankVedic);
      const pair = buildMulankBhagyankPair(mulank, bhagyankVedic);
      return {
        error: null,
        data: {
          day,
          month,
          year,
          mulank,
          mulankSteps,
          bhagyankVedic,
          bhagyankRaw: bhagRes.value,
          isMaster: bhagRes.isMasterNumber,
          bhagSteps,
          mEss,
          bEss,
          pair,
        },
      };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Enter a valid date of birth.",
        data: null,
      };
    }
  }, [dob]);

  return (
    <GlassCard className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">
            <Calculator className="h-3.5 w-3.5" aria-hidden />
            Quick Calculator
          </p>
          <h3 className="mt-1 font-display text-lg text-foreground sm:text-xl">
            Check Your Mulank &amp; Bhagyank
          </h3>
        </div>
        <div className="w-full sm:w-auto">
          <label htmlFor="guide-dob-input" className="sr-only">
            Date of birth
          </label>
          <input
            id="guide-dob-input"
            type="date"
            value={dob}
            max={new Date().toISOString().slice(0, 10)}
            min="1900-01-01"
            onChange={(e) => setDob(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-sm text-foreground focus:border-[color:var(--gold)] focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)]/30 sm:w-auto"
          />
        </div>
      </div>

      {result.error && (
        <p className="mt-3 text-xs text-rose-300" role="alert">
          {result.error}
        </p>
      )}

      {result.data && (
        <div className="mt-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                Mulank (Root Number)
              </p>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold text-foreground">
                  {result.data.mulank}
                </span>
                <span className="text-xs text-muted-foreground">
                  {result.data.mEss.planet}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Day {result.data.day}: {result.data.mulankSteps}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                Bhagyank (Destiny Number)
              </p>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold text-foreground">
                  {result.data.bhagyankVedic}
                </span>
                <span className="text-xs text-muted-foreground">
                  {result.data.bEss.planet}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                {result.data.bhagSteps}
                {result.data.isMaster && (
                  <> → {result.data.bhagyankRaw} (Master {result.data.bhagyankRaw} reduces to {result.data.bhagyankVedic} in classical Vedic 1–9)</>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[color-mix(in_oklab,var(--gold)_30%,transparent)] bg-[color-mix(in_oklab,var(--gold)_8%,transparent)] px-4 py-3 text-sm">
            <div className="min-w-0">
              <span className="font-semibold text-foreground">
                Mulank {result.data.mulank} × Bhagyank {result.data.bhagyankVedic}
              </span>
              <span className="mx-2 text-muted-foreground">·</span>
              <span className="text-xs text-muted-foreground">
                {result.data.pair.harmonyLabel} ({result.data.pair.score}/100)
              </span>
            </div>
            <Link
              to="/numerology/$slug"
              params={{ slug: result.data.pair.slug }}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[color:var(--gold)] hover:underline"
            >
              Read full combination <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      )}
    </GlassCard>
  );
}
