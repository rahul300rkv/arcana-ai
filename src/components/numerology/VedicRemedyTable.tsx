import { Link } from "@/components/LocalizedLink";
import { GlassCard } from "@/components/arcana/GlassCard";
import { getRemedyTableUi, getVedicRemedyRow } from "@/data/vedic-remedies-i18n";
import { useLanguage } from "@/lib/i18n";

export interface VedicRemedyTableProps {
  numbers: number[];
  labels?: Record<number, string>;
  showLoShuLink?: boolean;
  caption?: string;
}

export function VedicRemedyTable({
  numbers,
  labels,
  showLoShuLink = true,
  caption,
}: VedicRemedyTableProps) {
  const [language] = useLanguage();
  const ui = getRemedyTableUi(language);
  const uniqueNums = Array.from(
    new Set(numbers.filter((n) => Number.isInteger(n) && n >= 1 && n <= 9)),
  );

  if (uniqueNums.length === 0) return null;

  return (
    <div className="space-y-3">
      {/* Mobile: stacked cards with collapsible secondary details */}
      <div className="space-y-3 md:hidden">
        {uniqueNums.map((num) => {
          const row = getVedicRemedyRow(num, language);
          const badge = labels?.[num];
          return (
            <GlassCard
              key={num}
              className="border-[color-mix(in_oklab,var(--gold)_32%,transparent)] p-4"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--gold)]/45 bg-[var(--gold)]/10 font-display text-lg font-semibold text-[var(--gold)]">
                  {num}
                </span>
                <div className="min-w-0">
                  <span className="block font-medium leading-tight text-foreground">
                    {row.planet}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {badge ? `${badge} · ${row.deity}` : row.deity}
                  </span>
                </div>
              </div>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                    {ui.mantra}
                  </dt>
                  <dd className="mt-0.5 leading-relaxed text-foreground/95">{row.mantra}</dd>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                      {ui.fastDay}
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-muted-foreground">{row.fastDay}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                      {ui.charity}
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-muted-foreground">{row.daan}</dd>
                  </div>
                </div>
              </dl>
              <details className="group mt-3 border-t border-white/10 pt-2.5">
                <summary className="cursor-pointer list-none text-xs font-semibold text-[var(--gold)] flex items-center justify-between">
                  <span>{ui.gemColour} &amp; {ui.loShuCure}</span>
                  <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
                </summary>
                <dl className="mt-2.5 space-y-2 text-xs leading-relaxed">
                  <div>
                    <dt className="font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {ui.gemColour}
                    </dt>
                    <dd className="mt-0.5 text-foreground/90">
                      {row.gemRudraksha} · <span className="text-[var(--gold)]">{row.colour}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {ui.loShuCure}
                    </dt>
                    <dd className="mt-0.5 text-muted-foreground">{row.loShuRemedy}</dd>
                  </div>
                </dl>
              </details>
            </GlassCard>
          );
        })}
      </div>

      {/* Desktop: full structured table */}
      <GlassCard className="hidden overflow-hidden border-[color-mix(in_oklab,var(--gold)_32%,transparent)] md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <caption className="sr-only">{caption ?? ui.tableCaption}</caption>
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04] text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                <th scope="col" className="px-4 py-3">
                  {ui.number}
                </th>
                <th scope="col" className="px-4 py-3">
                  {ui.planetDeity}
                </th>
                <th scope="col" className="px-4 py-3">
                  {ui.mantra}
                </th>
                <th scope="col" className="px-4 py-3">
                  {ui.fastDay}
                </th>
                <th scope="col" className="px-4 py-3">
                  {ui.charity}
                </th>
                <th scope="col" className="px-4 py-3">
                  {ui.gemColour}
                </th>
                <th scope="col" className="px-4 py-3">
                  {ui.loShuCure}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {uniqueNums.map((num) => {
                const row = getVedicRemedyRow(num, language);
                const badge = labels?.[num];
                return (
                  <tr key={num} className="align-top transition-colors hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-display">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--gold)]/45 bg-[var(--gold)]/10 text-base font-semibold text-[var(--gold)]">
                        {num}
                      </span>
                      {badge ? (
                        <span className="mt-1.5 block text-[10px] font-sans font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                          {badge}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3.5 text-foreground/95">
                      <span className="block font-medium">{row.planet}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{row.deity}</span>
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-foreground/90">
                      {row.mantra}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-muted-foreground">
                      {row.fastDay}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-muted-foreground">
                      {row.daan}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-muted-foreground">
                      <span className="block text-foreground/90">{row.gemRudraksha}</span>
                      <span className="mt-1 block text-[var(--gold)]">{row.colour}</span>
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-muted-foreground">
                      {row.loShuRemedy}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {showLoShuLink && (
        <p className="text-xs text-muted-foreground">
          <Link
            to="/loshu-grid-calculator"
            className="font-semibold text-[var(--gold)] underline underline-offset-4"
          >
            {ui.loShuLinkText}
          </Link>
        </p>
      )}
    </div>
  );
}
