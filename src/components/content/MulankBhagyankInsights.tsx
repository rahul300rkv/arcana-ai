import { Link } from "@/components/LocalizedLink";
import { Compass, HeartHandshake, Scale, Sparkles } from "@/components/icons";
import { ContentSection } from "@/components/content/ContentSection";
import { GlassCard } from "@/components/arcana/GlassCard";
import {
  buildMulankBhagyankPair,
  getMulankNumberRelations,
} from "@/data/mulank-bhagyank-pairs";
import { useLanguage } from "@/lib/i18n";
import { getLocalizedPlanet } from "@/locales/card-terms";
import {
  getMulankBhagyankInsightsCopy,
  TOP_MULANK_BHAGYANK_PAIRS,
} from "@/locales/mulank-bhagyank-insights-i18n";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

interface Props {
  showMatrixLink?: boolean;
  showNamankBridge?: boolean;
}

/**
 * Shared localized sections targeting high-intent Mulank & Bhagyank queries:
 * - Same Mulank & Bhagyank (1×1 to 9×9)
 * - Best Mulank & Bhagyank combinations
 * - Mulank & Bhagyank Friendly Numbers Chart (1–9)
 * - Optional Mulank + Bhagyank + Namank bridge
 */
export function MulankBhagyankInsights({
  showMatrixLink = true,
  showNamankBridge = true,
}: Props) {
  const [language] = useLanguage();
  const copy = getMulankBhagyankInsightsCopy(language);
  const mWord = BREADCRUMB_LABELS.mulank[language];
  const bWord = BREADCRUMB_LABELS.bhagyank[language];

  return (
    <>
      <ContentSection id="same-mulank-bhagyank" title={copy.sameTitle} icon={Sparkles}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{copy.sameP1}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{copy.sameP2}</p>
        <ul className="mt-4 space-y-2.5">
          {copy.sameBullets.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <span
                aria-hidden
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm font-medium text-foreground/90">{copy.sameGridLabel}</p>
        <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-9">
          {NUMBERS.map((n) => {
            const pair = buildMulankBhagyankPair(n, n);
            return (
              <Link
                key={pair.slug}
                to="/numerology/$slug"
                params={{ slug: pair.slug }}
                className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] px-2 py-2.5 text-center transition-colors hover:border-[color:var(--gold)]/60 hover:bg-[color:var(--gold)]/10"
              >
                <span className="font-display text-sm font-semibold text-foreground">
                  {n}×{n}
                </span>
                <span className="mt-0.5 text-[10px] text-[color:var(--gold)]">
                  {pair.score}%
                </span>
              </Link>
            );
          })}
        </div>
      </ContentSection>

      <ContentSection id="best-combinations" title={copy.bestTitle} icon={HeartHandshake}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {copy.bestIntro}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {TOP_MULANK_BHAGYANK_PAIRS.map((item) => {
            const pair = buildMulankBhagyankPair(item.mulank, item.bhagyank);
            return (
              <Link
                key={pair.slug}
                to="/numerology/$slug"
                params={{ slug: pair.slug }}
                className="block"
              >
                <GlassCard className="h-full p-4 transition-colors hover:border-[color:var(--gold)]/50">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base text-foreground">
                      {mWord} {item.mulank} × {bWord} {item.bhagyank}
                    </span>
                    <span className="text-xs font-semibold text-[color:var(--gold)]">
                      {pair.score}%
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {item.reason[language] ?? item.reason.en}
                  </p>
                </GlassCard>
              </Link>
            );
          })}
        </div>
        {showMatrixLink && (
          <p className="mt-4 text-sm text-muted-foreground">
            <Link
              to="/numerology/compatibility"
              className="font-medium text-[var(--gold)] hover:underline"
            >
              {copy.matrixBtn}
            </Link>
          </p>
        )}
      </ContentSection>

      <ContentSection id="friendly-numbers-chart" title={copy.chartTitle} icon={Scale}>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {copy.chartIntro}
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-[0.14em] text-muted-foreground">
                <th className="py-2.5 pr-4">{copy.colMulank}</th>
                <th className="py-2.5 pr-4">{copy.colPlanet}</th>
                <th className="py-2.5 pr-4 text-[var(--gold)]">{copy.colFriendly}</th>
                <th className="py-2.5">{copy.colChallenging}</th>
              </tr>
            </thead>
            <tbody>
              {NUMBERS.map((n) => {
                const rel = getMulankNumberRelations(n);
                return (
                  <tr key={n} className="border-b border-white/5">
                    <td className="py-3 pr-4 font-display text-foreground">
                      <Link
                        to="/numerology/$slug"
                        params={{ slug: `mulank-${n}` }}
                        className="text-[var(--gold)] hover:underline"
                      >
                        {mWord} {n}
                      </Link>
                    </td>
                    <td className="py-3 pr-4 text-muted-foreground">
                      {getLocalizedPlanet(rel.planet, language)}
                    </td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex flex-wrap gap-1.5">
                        {rel.friends.map((f) => (
                          <Link
                            key={f}
                            to="/numerology/$slug"
                            params={{ slug: `mulank-${n}-bhagyank-${f}` }}
                            className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-200 hover:border-emerald-300"
                          >
                            {f}
                          </Link>
                        ))}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className="inline-flex flex-wrap gap-1.5">
                        {rel.challenges.map((c) => (
                          <Link
                            key={c}
                            to="/numerology/$slug"
                            params={{ slug: `mulank-${n}-bhagyank-${c}` }}
                            className="rounded-md border border-rose-400/30 bg-rose-500/10 px-2 py-0.5 text-xs text-rose-200 hover:border-rose-300"
                          >
                            {c}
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
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {copy.chartNeutralNote}
        </p>
      </ContentSection>

      {showNamankBridge && (
        <ContentSection id="mulank-bhagyank-namank" title={copy.namankTitle} icon={Compass}>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {copy.namankBody}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <Link to="/numerology" className="font-medium text-[var(--gold)] hover:underline">
              {copy.namankBtnDob}
            </Link>
            <Link
              to="/namank-calculator"
              className="font-medium text-foreground/90 underline underline-offset-4 hover:text-[var(--gold)]"
            >
              {copy.namankBtnName}
            </Link>
          </div>
        </ContentSection>
      )}
    </>
  );
}
