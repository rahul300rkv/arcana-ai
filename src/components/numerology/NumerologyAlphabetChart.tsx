import { useLanguage, useTranslate, type TranslationKey } from "@/lib/i18n";
import { GlassCard } from "@/components/arcana/GlassCard";
import { getNumerologyExtrasUi } from "@/locales/numerology-extras-i18n";

const CHALDEAN_ROWS: { num: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; letters: string }[] = [
  { num: 1, letters: "A, I, J, Q, Y" },
  { num: 2, letters: "B, K, R" },
  { num: 3, letters: "C, G, L, S" },
  { num: 4, letters: "D, M, T" },
  { num: 5, letters: "E, H, N, X" },
  { num: 6, letters: "U, V, W" },
  { num: 7, letters: "O, Z" },
  { num: 8, letters: "F, P" },
];

export function NumerologyAlphabetChart() {
  const [language] = useLanguage();
  const t = useTranslate();
  const ui = getNumerologyExtrasUi(language);

  return (
    <GlassCard id="numerology-alphabets-chart" className="p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
        {ui.alphaEyebrow}
      </p>
      <h3 className="mt-1 font-display text-xl text-foreground sm:text-2xl">
        {ui.alphaTitle}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{ui.alphaSub}</p>

      <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[460px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.04] text-[11px] uppercase tracking-[0.16em] text-[var(--gold)]">
              <th className="px-4 py-2.5">{ui.alphaColNum}</th>
              <th className="px-4 py-2.5">{ui.alphaColLetters}</th>
              <th className="px-4 py-2.5">{ui.alphaColPlanet}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {CHALDEAN_ROWS.map((row) => (
              <tr key={row.num} className="hover:bg-white/[0.02]">
                <td className="px-4 py-2.5 font-display text-lg text-[var(--gold)]">{row.num}</td>
                <td className="px-4 py-2.5 font-mono text-sm font-semibold text-foreground">
                  {row.letters}
                </td>
                <td className="px-4 py-2.5 text-xs text-muted-foreground">
                  {t(`lnum.p${row.num}.planet` as TranslationKey)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 space-y-1 text-xs text-muted-foreground">
        <p>{ui.alphaNineNote}</p>
        <p className="text-[11px] opacity-85">{ui.alphaPythagoreanNote}</p>
      </div>
    </GlassCard>
  );
}
