import { useLanguage, useTranslate } from "@/lib/i18n";
import { getLocalizedSpread, getSpread } from "@/lib/tarot/spreads";
import { getCelticOnlineUi, getCelticRedesignUi } from "@/locales/celtic-cross-online-i18n";

function PositionTile({
  num,
  name,
  meaning,
  highlight = false,
}: {
  num: number;
  name: string;
  meaning: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-3 text-center transition-colors ${
        highlight
          ? "border-[color-mix(in_oklab,var(--gold)_60%,transparent)] bg-[color-mix(in_oklab,var(--gold)_12%,transparent)] [.light_&]:border-[#7a2338]/40 [.light_&]:bg-[#7a2338]/[0.07]"
          : "border-white/15 bg-white/[0.03] [.light_&]:border-[#4a1220]/15 [.light_&]:bg-white/60"
      }`}
    >
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[color:var(--gold)]/20 text-[11px] font-bold text-[color:var(--gold)] [.light_&]:bg-[#4a1220]/10 [.light_&]:text-[#4a1220]">
        {num}
      </span>
      <p className="mt-1.5 font-display text-sm text-foreground">{name}</p>
      <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{meaning}</p>
    </div>
  );
}

export function CelticCrossDiagram() {
  const [language] = useLanguage();
  const t = useTranslate();
  const ui = getCelticOnlineUi(language);
  const redesign = getCelticRedesignUi(language);
  const spread = getLocalizedSpread(getSpread("celtic-cross"), t);
  const pos = spread.positions;

  return (
    <section
      id="layout"
      aria-labelledby="celtic-diagram-heading"
      className="scroll-mt-36 rounded-2xl border border-white/15 bg-white/[0.02] p-6 sm:p-8 [.light_&]:border-[#4a1220]/15 [.light_&]:bg-[#4a1220]/[0.025]"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
        {ui.diagramEyebrow}
      </p>
      <h2 id="celtic-diagram-heading" className="mt-1 font-display text-2xl aurora-text sm:text-3xl">
        {ui.diagramTitle}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {ui.diagramSub}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-[color:var(--gold)]/90 [.light_&]:text-[#5c1626]">
        {redesign.traditionNote}
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        {/* Part I: The Central Cross (1-6) */}
        <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-4 sm:p-5 [.light_&]:border-[#4a1220]/20 [.light_&]:bg-white/40">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
            {ui.crossLabel}
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-center">
            <div className="sm:col-start-2">
              {pos[4] && <PositionTile num={5} name={pos[4].name} meaning={pos[4].meaning} />}
            </div>

            <div className="sm:col-start-1 sm:row-start-2">
              {pos[2] && <PositionTile num={3} name={pos[2].name} meaning={pos[2].meaning} />}
            </div>

            <div className="space-y-2 sm:col-start-2 sm:row-start-2">
              {pos[0] && (
                <PositionTile num={1} name={pos[0].name} meaning={pos[0].meaning} highlight />
              )}
              {pos[1] && (
                <PositionTile num={2} name={pos[1].name} meaning={pos[1].meaning} highlight />
              )}
            </div>

            <div className="sm:col-start-3 sm:row-start-2">
              {pos[3] && <PositionTile num={4} name={pos[3].name} meaning={pos[3].meaning} />}
            </div>

            <div className="sm:col-start-2 sm:row-start-3">
              {pos[5] && <PositionTile num={6} name={pos[5].name} meaning={pos[5].meaning} />}
            </div>
          </div>
        </div>

        {/* Part II: The Staff (7-10, rising bottom-to-top) */}
        <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-4 sm:p-5 [.light_&]:border-[#4a1220]/20 [.light_&]:bg-white/40">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
            {ui.staffLabel}
          </p>
          <div className="flex flex-col gap-3">
            {[9, 8, 7, 6].map((idx) => {
              const p = pos[idx];
              if (!p) return null;
              return (
                <PositionTile
                  key={idx}
                  num={idx + 1}
                  name={p.name}
                  meaning={p.meaning}
                  highlight={idx === 9}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
