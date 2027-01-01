import { useId, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, CalendarDays, RotateCcw, Sparkles } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { GoldButton } from "@/components/arcana/GoldButton";
import { StepTrail, type Step } from "@/components/arcana/StepTrail";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { reduceToSingleDigit, PACING } from "@/lib/numerology/engine";
import { PERSONAL_YEAR_MEANINGS } from "@/data/personal-year";
import type { RootNumber } from "@/lib/numerology/types";

const TARGET_YEARS = Array.from({ length: 11 }, (_, i) => 2025 + i);
const QUICK_YEARS = [2026, 2027, 2028];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MONTHLY_CUE: Record<RootNumber, string> = {
  1: "Fresh starts & first steps",
  2: "Patience, listening & teamwork",
  3: "Expression, creativity & social flow",
  4: "Systems, discipline & steady work",
  5: "Flexibility, change & new options",
  6: "Home, love & shared commitments",
  7: "Quiet study, rest & reflection",
  8: "Accountability, money & momentum",
  9: "Wrapping up & letting go",
};

const PACING_LABEL: Record<string, string> = {
  active: "Action",
  harmony: "Harmony",
  reflective: "Reflective",
};

interface PersonalYearCalcResult {
  day: number;
  month: number;
  targetYear: number;
  personalYear: RootNumber;
  universalYear: RootNumber;
  universalRaw: number;
  rawSum: number;
  masterNote: 11 | 22 | null;
  steps: Step[];
  months: Array<{
    index: number;
    name: string;
    value: RootNumber;
    pacing: string;
    cue: string;
  }>;
  cycle: Array<{
    year: number;
    value: RootNumber;
    title: string;
  }>;
}

function buildSteps(day: number, month: number, targetYear: number): {
  rawSum: number;
  finalValue: RootNumber;
  masterNote: 11 | 22 | null;
  steps: Step[];
} {
  const parts = [
    ...String(day).split(""),
    ...String(month).split(""),
    ...String(targetYear).split(""),
  ];
  const rawSum = parts.reduce((acc, ch) => acc + Number(ch), 0);
  const steps: Step[] = [{ expression: parts.join(" + "), sum: rawSum }];
  let current = rawSum;
  let masterNote: 11 | 22 | null = null;
  while (current > 9) {
    if (current === 11 || current === 22) {
      masterNote = current;
    }
    const digits = String(current).split("");
    const next = digits.reduce((acc, ch) => acc + Number(ch), 0);
    steps.push({ expression: digits.join(" + "), sum: next });
    current = next;
  }
  return { rawSum, finalValue: (current === 0 ? 9 : current) as RootNumber, masterNote, steps };
}

function computePersonalYear(dob: string, targetYear: number): PersonalYearCalcResult | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob.trim());
  if (!m) return null;
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const { rawSum, finalValue, masterNote, steps } = buildSteps(day, month, targetYear);
  const universalRaw = String(targetYear)
    .split("")
    .reduce((acc, ch) => acc + Number(ch), 0);
  const universalYear = reduceToSingleDigit(universalRaw);

  const months = MONTH_NAMES.map((name, i) => {
    const value = reduceToSingleDigit(finalValue + (i + 1));
    return {
      index: i + 1,
      name,
      value,
      pacing: PACING_LABEL[PACING[value]] ?? "Reflective",
      cue: MONTHLY_CUE[value],
    };
  });

  const cycle = Array.from({ length: 9 }, (_, idx) => {
    const y = targetYear - 2 + idx;
    const v = reduceToSingleDigit(day + month + y);
    return {
      year: y,
      value: v,
      title: PERSONAL_YEAR_MEANINGS[v].title.split("&")[0].trim(),
    };
  });

  return {
    day,
    month,
    targetYear,
    personalYear: finalValue,
    universalYear,
    universalRaw,
    rawSum,
    masterNote,
    steps,
    months,
    cycle,
  };
}

interface Props {
  onViewMeaning?: (value: RootNumber) => void;
}

export function PersonalYearCalculator({ onViewMeaning }: Props) {
  const dobId = useId();
  const yearId = useId();
  const [dobInput, setDobInput] = useState("");
  const [targetYear, setTargetYear] = useState<number>(2027);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PersonalYearCalcResult | null>(null);

  const preview = useMemo(() => computePersonalYear(dobInput, targetYear), [dobInput, targetYear]);

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!dobInput) {
      setError("Please select your date of birth first.");
      setResult(null);
      return;
    }
    const calc = computePersonalYear(dobInput, targetYear);
    if (!calc) {
      setError("Please enter a valid date of birth.");
      setResult(null);
      return;
    }
    setResult(calc);
  }

  function handleYearSelect(y: number) {
    setTargetYear(y);
    if (dobInput && result) {
      const updated = computePersonalYear(dobInput, y);
      if (updated) setResult(updated);
    }
  }

  function handleReset() {
    setDobInput("");
    setTargetYear(2027);
    setError(null);
    setResult(null);
  }

  const activeMeaning = result ? PERSONAL_YEAR_MEANINGS[result.personalYear] : null;

  return (
    <div className="space-y-6">
      <GlassCard className="p-5 sm:p-7">
        <form onSubmit={handleCalculate} className="space-y-5" noValidate>
          <div className="grid gap-5 sm:grid-cols-[1.3fr_1fr]">
            <div>
              <Label htmlFor={dobId} className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Date of Birth
              </Label>
              <Input
                id={dobId}
                type="date"
                value={dobInput}
                onChange={(e) => {
                  setDobInput(e.target.value);
                  setError(null);
                }}
                max="2027-12-31"
                className="mt-2 h-12"
              />
              <p className="mt-1.5 text-xs text-muted-foreground">
                Only your birth day and month are used — never your birth year.
              </p>
            </div>

            <div>
              <Label htmlFor={yearId} className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Target Calendar Year
              </Label>
              <select
                id={yearId}
                value={targetYear}
                onChange={(e) => handleYearSelect(Number(e.target.value))}
                className="mt-2 h-12 w-full rounded-md border border-input bg-background/60 px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]/60"
              >
                {TARGET_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUICK_YEARS.map((y) => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => handleYearSelect(y)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      targetYear === y
                        ? "border-[var(--gold)] bg-[color-mix(in_oklab,var(--gold)_18%,transparent)] text-[var(--gold)]"
                        : "border-white/15 text-muted-foreground hover:border-[var(--gold)]/40 hover:text-foreground"
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <AnimatePresence>
            {preview && !result && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div
                  className="rounded-xl border p-3.5"
                  style={{
                    borderColor: "color-mix(in oklab, var(--gold) 35%, transparent)",
                    background:
                      "linear-gradient(135deg, color-mix(in oklab, var(--gold) 10%, transparent), transparent 70%)",
                  }}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                      Instant preview ({preview.targetYear})
                    </span>
                    <span className="font-display text-xl text-[var(--gold)]">
                      Personal Year {preview.personalYear}
                    </span>
                    {preview.masterNote && (
                      <span className="text-xs text-muted-foreground">
                        ({preview.masterNote}/{preview.personalYear})
                      </span>
                    )}
                  </div>
                  <StepTrail steps={preview.steps} className="mt-2" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <p role="alert" className="text-sm text-rose-300">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <GoldButton type="submit" className="min-h-12 px-6">
              <Calculator className="mr-2 h-4 w-4" aria-hidden />
              Calculate Personal Year
            </GoldButton>
            {(dobInput || result) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm text-muted-foreground transition-colors hover:border-white/30 hover:text-foreground"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                Reset
              </button>
            )}
          </div>
        </form>
      </GlassCard>

      <AnimatePresence mode="wait">
        {result && activeMeaning && (
          <motion.div
            key={`${result.day}-${result.month}-${result.targetYear}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            <GlassCard className="p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
                    {result.day} {MONTH_SHORT[result.month - 1]} · {result.targetYear}
                  </p>
                  <h3 className="mt-1 font-display text-3xl text-foreground sm:text-4xl">
                    Personal Year <span className="aurora-text">{result.personalYear}</span>
                    {result.masterNote && (
                      <span className="ml-2 text-lg text-muted-foreground">
                        ({result.masterNote}/{result.personalYear})
                      </span>
                    )}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-foreground/90">
                    {activeMeaning.title}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {activeMeaning.overview[0]}
                  </p>
                </div>

                <div className="shrink-0 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center sm:min-w-[140px]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Universal Year
                  </p>
                  <p className="mt-1 font-display text-2xl text-foreground">
                    {result.universalYear}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {result.targetYear} ({result.universalRaw} → {result.universalYear})
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Step-by-step calculation
                </p>
                <StepTrail steps={result.steps} className="mt-2" />
                {result.masterNote && (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    Your intermediate sum landed on{" "}
                    <strong className="text-foreground">{result.masterNote}</strong>. Strict 1–9
                    reduction finishes at {result.personalYear}; some Western traditions also read
                    this as a heightened Master Year {result.masterNote}/{result.personalYear}.
                  </p>
                )}
              </div>

              <div className="mt-5 grid gap-4 border-t border-white/10 pt-5 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gold)]">
                    Pace
                  </p>
                  <p className="mt-1 text-foreground/90">{activeMeaning.pacing} cycle</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/90">
                    Ruling Planet
                  </p>
                  <p className="mt-1 text-foreground/90">{activeMeaning.planet}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--aurora-1)]">
                    Tarot Archetype
                  </p>
                  <p className="mt-1 text-foreground/90">{activeMeaning.tarotArchetype}</p>
                </div>
              </div>

              {onViewMeaning && (
                <div className="mt-5 pt-1">
                  <button
                    type="button"
                    onClick={() => onViewMeaning(result.personalYear)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--gold)]/45 bg-[color-mix(in_oklab,var(--gold)_10%,transparent)] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)] transition-colors hover:bg-[color-mix(in_oklab,var(--gold)_18%,transparent)]"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden />
                    Read full Personal Year {result.personalYear} meaning ↓
                  </button>
                </div>
              )}
            </GlassCard>

            <GlassCard className="p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[var(--gold)]" aria-hidden />
                <h3 className="font-display text-lg text-foreground">
                  Your 9-Year Cycle ({result.cycle[0].year}–{result.cycle[8].year})
                </h3>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Tap any year below to inspect its Personal Year and monthly rhythm.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-9">
                {result.cycle.map((item) => {
                  const isActive = item.year === result.targetYear;
                  return (
                    <button
                      key={item.year}
                      type="button"
                      onClick={() => handleYearSelect(item.year)}
                      className={`rounded-xl border px-2 py-3 text-center transition-colors ${
                        isActive
                          ? "border-[var(--gold)] bg-[color-mix(in_oklab,var(--gold)_16%,transparent)]"
                          : "border-white/10 bg-white/[0.02] hover:border-[var(--gold)]/45"
                      }`}
                    >
                      <span className="block text-[11px] text-muted-foreground">{item.year}</span>
                      <span
                        className={`mt-0.5 block font-display text-xl ${
                          isActive ? "text-[var(--gold)]" : "text-foreground"
                        }`}
                      >
                        {item.value}
                      </span>
                    </button>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard className="p-5 sm:p-6">
              <h3 className="font-display text-lg text-foreground">
                12 Personal Months for {result.targetYear}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Each month combines your Personal Year ({result.personalYear}) with the calendar
                month number (1–12), reduced to a single digit.
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-white/[0.04] text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2.5">Month</th>
                      <th className="px-4 py-2.5 text-[var(--gold)]">Personal Month</th>
                      <th className="px-4 py-2.5">Pace</th>
                      <th className="px-4 py-2.5">Theme</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {result.months.map((m) => (
                      <tr key={m.index}>
                        <th scope="row" className="px-4 py-2.5 font-medium text-foreground">
                          {m.name}
                        </th>
                        <td className="px-4 py-2.5 font-display text-base text-[var(--gold)]">
                          {m.value}
                        </td>
                        <td className="px-4 py-2.5 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                          {m.pacing}
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground">{m.cue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
