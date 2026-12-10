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
      <GlassCard className="overflow-hidden border-[color-mix(in_oklab,var(--gold)_32%,transparent)]">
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
