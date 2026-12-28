import { Link } from "@/components/LocalizedLink";
import { ArrowRight, Compass, Sparkles } from "@/components/icons";
import { ContentSection } from "@/components/content/ContentSection";
import { GlassCard } from "@/components/arcana/GlassCard";
import {
  MULANK_PLANET_SHORT,
  MULANK_REF_UI,
  getGrahaMaitriRows,
  type GrahaRelation,
} from "@/data/mulank-reference";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import type { LocaleCode } from "@/locales/types";

function relationBadgeClass(rel: GrahaRelation): string {
  if (rel === "friend") return "text-emerald-300 border-emerald-400/30 bg-emerald-500/10";
  if (rel === "challenge") return "text-amber-300 border-amber-400/30 bg-amber-500/10";
  return "text-muted-foreground border-white/15 bg-white/[0.03]";
}

/** Shared Graha Maitri (friendly/neutral/enemy) table + all 9 Bhagyank combo links across all 13 languages. */
export function MulankReferenceSections({
  number,
  lang,
}: {
  number: number;
  lang: LocaleCode;
}) {
  const ui = MULANK_REF_UI[lang];
  const mWord = BREADCRUMB_LABELS.mulank[lang];
  const bWord = BREADCRUMB_LABELS.bhagyank[lang];
  const rows = getGrahaMaitriRows(number);

  const relLabel = (r: GrahaRelation) =>
    r === "friend" ? ui.relFriend : r === "challenge" ? ui.relChallenge : ui.relNeutral;

  return (
    <>
      <ContentSection id="graha-maitri" title={ui.grahaTitle} icon={Compass}>
        <p className="text-base sm:text-[15px] leading-relaxed text-muted-foreground">
          {ui.grahaIntro}
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">{ui.colNumber}</th>
                <th className="px-4 py-3 font-medium">{ui.colPlanet}</th>
                <th className="px-4 py-3 font-medium">{ui.colPerspective}</th>
                <th className="px-4 py-3 font-medium">{ui.colMutual}</th>
                <th className="px-4 py-3 text-right font-medium">{ui.colScore}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((row) => (
                <tr key={row.other} className="transition-colors hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      to={lang === "hi" ? "/hi/numerology/$slug" : "/numerology/$slug"}
                      params={{ slug: `mulank-${row.other}` }}
                      className="text-[var(--gold)] hover:underline"
                    >
                      {mWord} {row.other}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {MULANK_PLANET_SHORT[row.other][lang]}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${relationBadgeClass(row.relation)}`}
                    >
                      {relLabel(row.relation)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <Link
                      to="/numerology/$slug"
                      params={{ slug: `mulank-${number}-bhagyank-${row.other}` }}
                      className="hover:text-[var(--gold)] hover:underline"
                    >
                      {ui.harmony[row.harmonyKey]}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs text-foreground">
                    {row.score}/100
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection id="bhagyank-combinations" title={ui.combosTitle} icon={Sparkles}>
        <p className="text-base sm:text-[15px] leading-relaxed text-muted-foreground">
          {ui.combosIntro}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {rows.map((row) => (
            <Link
              key={row.other}
              to="/numerology/$slug"
              params={{ slug: `mulank-${number}-bhagyank-${row.other}` }}
              className="group block h-full"
            >
              <GlassCard className="flex h-full flex-col justify-between p-4 transition-colors hover:border-[color:var(--gold)]/45">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-foreground">
                      {mWord} {number} × {bWord} {row.other}
                    </span>
                    <span className="font-mono text-xs text-[var(--gold)]">{row.score}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {MULANK_PLANET_SHORT[row.other][lang]} · {ui.harmony[row.harmonyKey]}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--gold)] group-hover:underline">
                  {ui.viewPair} <ArrowRight className="h-3 w-3" aria-hidden />
                </span>
              </GlassCard>
            </Link>
          ))}
        </div>
      </ContentSection>
    </>
  );
}
