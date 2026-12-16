import { useEffect, useId, useMemo, useState } from "react";
import { Calculator, CheckCircle2, RotateCcw, Sparkles } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { GoldButton } from "@/components/arcana/GoldButton";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { VedicRemedyTable } from "@/components/numerology/VedicRemedyTable";
import { formatDobIndian, parseDob } from "@/lib/numerology/bhagyank";
import {
  calculateLoShuGrid,
  LOSHU_GRID_ORDER,
  reduceToSingleDigit,
  type LoShuGender,
} from "@/lib/numerology/loshu";
import { calculateNamank, type NamankResult } from "@/lib/numerology/namank";
import { useLanguage } from "@/lib/i18n";
import { getLoShuLocale } from "@/locales/loshu";
import { getLoShuNamePredictionsUi } from "@/locales/loshu-name-predictions-i18n";
import { Link } from "@/components/LocalizedLink";
import { DisplayAd } from "@/components/ads/DisplayAd";

const SAMPLE_DOBS = [
  { iso: "1995-08-15", label: "15/08/1995" },
  { iso: "1990-05-24", label: "24/05/1990" },
  { iso: "1986-04-09", label: "09/04/1986" },
] as const;

export function LoShuCalculator() {
  const dobId = useId();
  const nameId = useId();
  const [lang] = useLanguage();
  const { ui, cells, planes: planesCopy } = getLoShuLocale(lang);
  const predUi = getLoShuNamePredictionsUi(lang);

  const [dobInput, setDobInput] = useState("1995-08-15");
  const [nameInput, setNameInput] = useState("");
  const [gender, setGender] = useState<LoShuGender>("male");
  const [includeMulank, setIncludeMulank] = useState(true);
  const [includeBhagyank, setIncludeBhagyank] = useState(true);
  const [includeKua, setIncludeKua] = useState(true);
  const [includeNamank, setIncludeNamank] = useState(true);
  const [maxDate, setMaxDate] = useState("2026-12-31");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMaxDate(new Date().toISOString().slice(0, 10));
  }, []);

  const namankResult = useMemo<NamankResult | null>(() => {
    const clean = nameInput.trim();
    if (!clean || !/[A-Za-z]/.test(clean)) return null;
    try {
      return calculateNamank(clean);
    } catch {
      return null;
    }
  }, [nameInput]);

  const namankSingle = namankResult ? reduceToSingleDigit(namankResult.value) : undefined;

  const result = useMemo(() => {
    if (!dobInput) return null;
    try {
      const { day, month, year } = parseDob(dobInput);
      return calculateLoShuGrid(day, month, year, {
        gender,
        includeMulank,
        includeBhagyank,
        includeKua,
        namankNumber: namankSingle,
        includeNamank,
      });
    } catch {
      return null;
    }
  }, [dobInput, gender, includeMulank, includeBhagyank, includeKua, namankSingle, includeNamank]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!dobInput) {
      setError(ui.errSelectDob);
      return;
    }
    try {
      parseDob(dobInput);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : ui.errSelectDob);
    }
  }

  function onReset() {
    setDobInput("");
    setNameInput("");
    setError(null);
  }

  return (
    <GlassCard className="relative overflow-hidden p-5 sm:p-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--gold)] to-transparent opacity-60" />

      <form onSubmit={onSubmit} className="grid gap-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor={dobId}>{ui.dobLabel}</Label>
            <Input
              id={dobId}
              type="date"
              value={dobInput}
              min="1900-01-01"
              max={maxDate}
              onChange={(e) => {
                setDobInput(e.target.value);
                setError(null);
              }}
              className="mt-2"
              aria-invalid={error ? true : undefined}
            />
            {dobInput && (
              <p className="mt-1.5 text-xs text-muted-foreground">
                {formatDobIndian(dobInput)} (DD/MM/YYYY)
              </p>
            )}
            {error && (
              <p role="alert" className="mt-1.5 text-xs text-red-400">
                {error}
              </p>
            )}
          </div>

          <div>
            <span className="block text-sm font-medium text-foreground">{ui.genderLabel}</span>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {(["male", "female"] as const).map((g) => {
                const active = gender === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`min-h-10 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "border-[var(--gold)] bg-[var(--gold)]/15 text-foreground"
                        : "border-white/15 bg-white/[0.03] text-muted-foreground hover:text-foreground"
                    }`}
                    aria-pressed={active}
                  >
                    {g === "male" ? ui.male : ui.female}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sm:col-span-2">
            <Label htmlFor={nameId}>{predUi.nameLabel}</Label>
            <Input
              id={nameId}
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={predUi.namePlaceholder}
              className="mt-2"
            />
            <p className="mt-1.5 text-xs text-muted-foreground">{predUi.nameHelper}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs">
          <label className="inline-flex cursor-pointer items-center gap-2 text-foreground/90">
            <input
              type="checkbox"
              checked={includeMulank}
              onChange={(e) => setIncludeMulank(e.target.checked)}
              className="h-4 w-4 accent-[var(--gold)]"
            />
            <span>{ui.includeMulank}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-foreground/90">
            <input
              type="checkbox"
              checked={includeBhagyank}
              onChange={(e) => setIncludeBhagyank(e.target.checked)}
              className="h-4 w-4 accent-[var(--gold)]"
            />
            <span>{ui.includeBhagyank}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-foreground/90">
            <input
              type="checkbox"
              checked={includeKua}
              onChange={(e) => setIncludeKua(e.target.checked)}
              className="h-4 w-4 accent-[var(--gold)]"
            />
            <span>{ui.includeKua}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-foreground/90">
            <input
              type="checkbox"
              checked={includeNamank}
              onChange={(e) => setIncludeNamank(e.target.checked)}
              className="h-4 w-4 accent-[var(--gold)]"
            />
            <span>{predUi.includeNamank}</span>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>{ui.sampleTitle}</span>
            {SAMPLE_DOBS.map((s) => (
              <button
                key={s.iso}
                type="button"
                onClick={() => {
                  setDobInput(s.iso);
                  setError(null);
                }}
                className="rounded-lg border border-white/15 bg-white/[0.03] px-2.5 py-1 text-foreground/85 hover:border-[var(--gold)]/55 hover:text-[var(--gold)]"
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <GoldButton type="submit">
              <Calculator className="h-4 w-4" aria-hidden />
              {ui.calculateBtn}
            </GoldButton>
            <GoldButton type="button" variant="secondary" onClick={onReset}>
              <RotateCcw className="h-4 w-4" aria-hidden />
              {ui.resetBtn}
            </GoldButton>
          </div>
        </div>
      </form>

      {result && (
        <div className="mt-8 space-y-8 border-t border-white/10 pt-8">
          <div className={`grid gap-4 ${namankResult ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
            <Link
              to="/numerology/$slug"
              params={{ slug: `mulank-${result.mulank}` }}
              className="block rounded-2xl border border-white/15 bg-white/[0.03] p-4 transition-colors hover:border-[var(--gold)]/55"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {ui.driverLabel}
              </span>
              <span className="mt-1 block font-display text-3xl aurora-text">
                {result.mulank}
              </span>
              <span className="mt-1 block text-xs text-[var(--gold)]">{cells[result.mulank].title}</span>
            </Link>

            <Link
              to="/numerology/$slug"
              params={{ slug: `mulank-${result.mulank}-bhagyank-${result.bhagyank}` }}
              className="block rounded-2xl border border-white/15 bg-white/[0.03] p-4 transition-colors hover:border-[var(--gold)]/55"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {ui.conductorLabel}
              </span>
              <span className="mt-1 block font-display text-3xl aurora-text">
                {result.bhagyank}
              </span>
              <span className="mt-1 block text-xs text-[var(--gold)]">
                {result.mulank} × {result.bhagyank} →
              </span>
            </Link>

            <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-4">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {ui.kuaLabel}
              </span>
              <span className="mt-1 block font-display text-3xl text-[var(--aurora-1)]">
                {result.kua}
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {cells[result.kua].direction} · {cells[result.kua].element}
              </span>
            </div>

            {namankResult && namankSingle && (
              <Link
                to="/namank-calculator"
                className="block rounded-2xl border border-[color-mix(in_oklab,var(--gold)_40%,transparent)] bg-[color-mix(in_oklab,var(--gold)_8%,transparent)] p-4 transition-colors hover:border-[var(--gold)]/70"
              >
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {predUi.namankCardLabel}
                </span>
                <span className="mt-1 block font-display text-3xl aurora-text">
                  {namankResult.value}
                  {namankResult.value !== namankSingle && (
                    <span className="ml-1.5 text-base text-[var(--gold)]">→ {namankSingle}</span>
                  )}
                </span>
                <span className="mt-1 block text-xs text-[var(--gold)]">
                  {predUi.compoundPrefix} {namankResult.total} ·{" "}
                  {includeNamank
                    ? result.namankFilledMissing
                      ? predUi.fillsMissingBadge
                      : predUi.reinforcesBadge
                    : cells[namankSingle].title}
                </span>
              </Link>
            )}
          </div>

          <div>
            <h3 className="font-display text-xl text-foreground sm:text-2xl">
              {ui.gridHeading}
            </h3>
            <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
              {LOSHU_GRID_ORDER.map((houseNum) => {
                const filled = result.cells[houseNum];
                const meta = cells[houseNum];
                const isPresent = Boolean(filled);
                return (
                  <div
                    key={houseNum}
                    className={`relative flex min-h-28 flex-col justify-between rounded-2xl border p-3.5 sm:min-h-32 sm:p-4 ${
                      isPresent
                        ? "border-[color-mix(in_oklab,var(--gold)_52%,transparent)] bg-[color-mix(in_oklab,var(--gold)_10%,transparent)]"
                        : "border-white/10 bg-white/[0.02] opacity-80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      <span>#{houseNum}</span>
                      <span>{meta.direction}</span>
                    </div>
                    <div className="my-1 text-center font-display text-3xl sm:text-4xl">
                      {isPresent ? (
                        <span className="aurora-text tracking-wider">{filled}</span>
                      ) : (
                        <span className="text-muted-foreground/35">—</span>
                      )}
                    </div>
                    <p className="truncate text-center text-[11px] text-foreground/85">
                      {meta.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                {ui.presentLabel} ({result.presentNumbers.length}/9)
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {result.presentNumbers.map((n) => (
                  <span
                    key={n}
                    className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-foreground"
                  >
                    {n} ({result.counts[n]}×)
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-rose-400/25 bg-rose-500/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-300">
                {ui.missingLabel} ({result.missingNumbers.length}/9)
              </p>
              {result.missingNumbers.length === 0 ? (
                <p className="mt-2 text-xs text-emerald-200">{ui.allPresentText}</p>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  {result.missingNumbers.map((n) => (
                    <span
                      key={n}
                      className="rounded-lg border border-rose-400/35 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-200"
                    >
                      {n} · {cells[n].element}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div
            id="loshu-predictions"
            className="rounded-2xl border border-[color-mix(in_oklab,var(--gold)_38%,transparent)] bg-[color-mix(in_oklab,var(--gold)_6%,transparent)] p-5 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
              {predUi.predEyebrow}
            </p>
            <h3 className="mt-1 font-display text-xl text-foreground sm:text-2xl">
              {predUi.predHeading}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{predUi.predSub}</p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                  {predUi.predPlanesTitle}
                </p>
                {(() => {
                  const completePlanes = result.planes.filter((p) => p.isComplete);
                  if (completePlanes.length === 0) {
                    return (
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {predUi.predNoCompletePlane}
                      </p>
                    );
                  }
                  return (
                    <ul className="mt-2 space-y-2 text-xs leading-relaxed text-muted-foreground">
                      {completePlanes.map((p) => {
                        const copy = planesCopy[p.id];
                        return (
                          <li key={p.id}>
                            <strong className="text-foreground">{copy.name}:</strong> {copy.desc}
                          </li>
                        );
                      })}
                    </ul>
                  );
                })()}
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                  {predUi.predRepeatedTitle}
                </p>
                {(() => {
                  const repeated = result.presentNumbers.filter((n) => result.counts[n] >= 2);
                  if (repeated.length === 0) {
                    return (
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {predUi.predNoRepeated}
                      </p>
                    );
                  }
                  return (
                    <div className="mt-2 space-y-2 text-xs leading-relaxed text-muted-foreground">
                      <ul className="space-y-1.5">
                        {repeated.map((n) => (
                          <li key={n}>
                            <strong className="text-foreground">
                              {n} ({result.counts[n]}×) · {cells[n].title}:
                            </strong>{" "}
                            {cells[n].meaning}
                          </li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-[var(--gold)]/90">{predUi.predRepeatedNote}</p>
                    </div>
                  );
                })()}
              </div>
            </div>

            {namankResult && namankSingle && includeNamank && (
              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-muted-foreground">
                <p className="font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                  {predUi.predNameSynergyTitle}
                </p>
                <p className="mt-1.5">
                  <strong className="text-foreground">
                    {namankResult.cleanedName} ({predUi.namankCardLabel} {namankSingle}
                    {namankResult.value !== namankSingle ? ` / ${namankResult.value}` : ""})
                  </strong>{" "}
                  — #{namankSingle} ({cells[namankSingle].title}){" "}
                  {result.namankFilledMissing ? predUi.predNameBridges : predUi.predNameReinforces}
                </p>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <p className="text-muted-foreground">
                <strong className="text-foreground">{predUi.predMissingTitle}:</strong>{" "}
                {result.missingNumbers.length === 0
                  ? predUi.predAllPresent
                  : result.missingNumbers.map((n) => `#${n} (${cells[n].title})`).join(" · ")}
              </p>
              {result.missingNumbers.length > 0 && (
                <a
                  href="#loshu-remedies"
                  className="font-semibold text-[var(--gold)] underline underline-offset-4 hover:opacity-85"
                >
                  {predUi.predRemediesLink}
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-display text-xl text-foreground sm:text-2xl">
              <Sparkles className="h-5 w-5 text-[var(--gold)]" aria-hidden />
              {ui.planesHeading}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {result.planes.map((plane) => {
                const copy = planesCopy[plane.id];
                const badgeText = plane.isComplete
                  ? ui.completeBadge
                  : plane.presentCount > 0
                    ? `${ui.partialBadge} (${plane.presentCount}/3 · ${plane.percentage}%)`
                    : `${ui.emptyBadge} (0/3)`;

                return (
                  <div
                    key={plane.id}
                    className={`rounded-xl border p-4 ${
                      plane.isComplete
                        ? "border-[color-mix(in_oklab,var(--gold)_55%,transparent)] bg-[color-mix(in_oklab,var(--gold)_10%,transparent)]"
                        : "border-white/10 bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-base text-foreground">{copy.name}</span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                          plane.isComplete
                            ? "bg-emerald-500/20 text-emerald-200"
                            : "bg-white/[0.06] text-muted-foreground"
                        }`}
                      >
                        {plane.isComplete && <CheckCircle2 className="h-3 w-3" aria-hidden />}
                        {badgeText}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{copy.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {result.missingNumbers.length > 0 && (
            <div>
              <h3 className="mb-3 font-display text-xl text-[var(--gold)] sm:text-2xl">
                {ui.remediesForMissingTitle}
              </h3>
              <VedicRemedyTable
                numbers={result.missingNumbers}
                showLoShuLink={false}
              />
            </div>
          )}

          <DisplayAd variant="result" />
        </div>
      )}
    </GlassCard>
  );
}
