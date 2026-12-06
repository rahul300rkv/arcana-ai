import { Link } from "@/components/LocalizedLink";
import { AppShell } from "@/components/app/AppShell";
import { SpreadCard } from "@/components/tarot/SpreadCard";
import { CheckCircle2, Lock, ShieldCheck, Sparkles } from "@/components/icons";
import { getLocalizedSpread, SPREAD_LIST } from "@/lib/tarot/spreads";
import { readingStore } from "@/lib/tarot/store";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { getBofuUi } from "@/locales/bofu-i18n";
import type { SpreadId } from "@/lib/tarot/types";

export function ReadingIndexScreen() {
  const [language] = useLanguage();
  const t = useTranslate();
  const bofu = getBofuUi(language);

  return (
    <AppShell>
      <header className="mb-6 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{t("reading.step1")}</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">
          {t("reading.chooseTitle")} <span className="aurora-text">{t("reading.chooseAccent")}</span>
        </h1>
        <p className="mt-2 text-muted-foreground">{t("reading.chooseSub")}</p>
      </header>

      <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 text-foreground/90">
          <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden />
          {bofu.trustFree}
        </span>
        <span aria-hidden className="text-white/20">·</span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden />
          {bofu.trustNoSignup}
        </span>
        <span aria-hidden className="text-white/20">·</span>
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden />
          {bofu.trustPrivate}
        </span>
        <span aria-hidden className="text-white/20">·</span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden />
          {bofu.trustDeterministic}
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SPREAD_LIST.map((s) => (
          <SpreadCard
            key={s.id}
            spread={s}
            onSelect={() => readingStore.setSpread(s.id as SpreadId)}
          />
        ))}
      </div>

      <section
        aria-labelledby="spread-decision-matrix-heading"
        className="mt-14 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--gold)]">
          {bofu.matrixEyebrow}
        </p>
        <h2
          id="spread-decision-matrix-heading"
          className="mt-2 font-display text-2xl aurora-text sm:text-3xl"
        >
          {bofu.matrixHeading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{bofu.matrixSub}</p>

        <div className="mt-6 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04] text-xs uppercase tracking-[0.14em] text-[color:var(--gold)]">
                <th className="px-4 py-3">{bofu.colSpread}</th>
                <th className="px-4 py-3">{bofu.colBestFor}</th>
                <th className="px-4 py-3">{bofu.colCardsTime}</th>
                <th className="px-4 py-3 text-right">{bofu.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {SPREAD_LIST.map((raw) => {
                const localized = getLocalizedSpread(raw, t);
                return (
                  <tr key={raw.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-display text-base text-foreground">
                      {localized.name}
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">{localized.description}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-muted-foreground">
                      {localized.count} {t("reading.cardsUnit")} · ~{localized.minutes}{" "}
                      {t("reading.minUnit")}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <Link
                        to="/reading/question"
                        search={{ spread: raw.id }}
                        onClick={() => readingStore.setSpread(raw.id as SpreadId)}
                        className="inline-flex items-center rounded-full border border-[color-mix(in_oklab,var(--gold)_45%,transparent)] px-3.5 py-1.5 text-xs font-semibold text-[color:var(--gold)] transition-colors hover:bg-[color:var(--gold)]/10"
                      >
                        {bofu.startBtn}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
