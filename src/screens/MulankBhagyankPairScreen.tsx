import { Link } from "@/components/LocalizedLink";
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  Calendar,
  Coins,
  Compass,
  HeartHandshake,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { InfoGrid } from "@/components/content/InfoGrid";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { VedicRemedyTable } from "@/components/numerology/VedicRemedyTable";
import { InArticleAd } from "@/components/ads/InArticleAd";
import {
  buildMulankBhagyankPair,
  type MulankBhagyankProfile,
} from "@/data/mulank-bhagyank-pairs";
import { SITE_URL } from "@/lib/site";
import { useLanguage, useTranslate, setLanguage } from "@/lib/i18n";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import { getNumerologyNumUi } from "@/locales/guides-num-i18n";
import { getLocalizedCardNameBySlug, getLocalizedPlanet } from "@/locales/card-terms";
import { getLocalizedMulankBhagyankPair } from "@/locales/mulank-pairs-i18n";
import { buildMulankPairExtras, countMulankPairWords } from "@/locales/mulank-pair-extras-i18n";

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

function firstSentence(text: string): string {
  const clean = text.trim();
  if (!clean) return "";
  const match = clean.match(/^.+?[।.!?](?=\s|$)/u);
  if (match && match[0].length >= 24) return match[0];
  return clean.length > 220 ? `${clean.slice(0, 217).trimEnd()}…` : clean;
}

export function MulankBhagyankPairScreen({ pair }: { pair: MulankBhagyankProfile }) {
  const [language] = useLanguage();
  const t = useTranslate();
  const ui = getNumerologyNumUi(language);
  const p = getLocalizedMulankBhagyankPair(pair.mulank, pair.bhagyank, language);
  const extras = buildMulankPairExtras(pair.mulank, pair.bhagyank, language);
  const path = `/numerology/${p.slug}`;

  const mulankLabel = BREADCRUMB_LABELS.mulank[language];
  const bhagyankLabel = BREADCRUMB_LABELS.bhagyank[language];
  const mulankPlanet = getLocalizedPlanet(p.mulankPlanet, language);
  const bhagyankPlanet = getLocalizedPlanet(p.bhagyankPlanet, language);
  const mulankCard = getLocalizedCardNameBySlug(
    p.tarotBridge.mulankTarotSlug,
    p.tarotBridge.mulankCard,
    language,
  );
  const bhagyankCard = getLocalizedCardNameBySlug(
    p.tarotBridge.bhagyankTarotSlug,
    p.tarotBridge.bhagyankCard,
    language,
  );

  const dynamicWordCount = countMulankPairWords(p, extras);
  const readingMinutes = Math.max(4, Math.ceil(dynamicWordCount / 180));

  return (
    <ArticleLayout
      crumbs={[
        { label: BREADCRUMB_LABELS.numerology[language], to: "/numerology" },
        { label: BREADCRUMB_LABELS.compatibility[language], to: "/numerology/compatibility" },
        { label: `${mulankLabel} ${p.mulank} × ${bhagyankLabel} ${p.bhagyank}` },
      ]}
      eyebrow={`${mulankPlanet} × ${bhagyankPlanet}`}
      title={p.headline}
      intro={p.summary}
      url={`${SITE_URL}${path}`}
      updated={p.updated}
      readingMinutes={readingMinutes}
      wordCount={dynamicWordCount}
      aside={
        <GlassCard className="grid aspect-square place-items-center p-6 text-center">
          <div>
            <span className="block font-display text-4xl aurora-text">
              {p.mulank} · {p.bhagyank}
            </span>
            <span className="mt-2 block text-xs uppercase tracking-[0.2em] text-[color:var(--gold)]">
              {p.score}/100 {ui.pairScoreMatch}
            </span>
          </div>
        </GlassCard>
      }
      afterHeader={
        <section
          aria-label={`${mulankLabel} ${p.mulank} × ${bhagyankLabel} ${p.bhagyank}`}
          className="rounded-2xl border border-[color-mix(in_oklab,var(--gold)_38%,transparent)] bg-[color-mix(in_oklab,var(--bg-elevated,#14111d)_88%,transparent)] p-5 text-sm shadow-[0_12px_36px_-18px_rgba(212,175,55,0.28)] sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[color:var(--gold)]">
                {t("calcUi.planetaryVerdict")}
              </span>
              <p className="mt-1 font-display text-lg text-foreground">
                {p.harmonyLabel} ({p.score}/100)
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <Link
                to="/numerology/$slug"
                params={{ slug: `mulank-${p.mulank}` }}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-foreground hover:border-[color:var(--gold)]/50"
              >
                {ui.pairMulankGuide} {p.mulank}
              </Link>
              <Link
                to="/numerology/$slug"
                params={{ slug: `life-path-${p.bhagyank}` }}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-foreground hover:border-[color:var(--gold)]/50"
              >
                {ui.pairBhagyankGuide} {p.bhagyank}
              </Link>
              {language === "en" ? (
                <Link
                  to="/hi/numerology/$slug"
                  params={{ slug: p.slug }}
                  localize={false}
                  onClick={() => setLanguage("hi")}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[color:var(--gold)] hover:border-[color:var(--gold)]/50"
                >
                  हिंदी: मूलांक {p.mulank} भाग्यांक {p.bhagyank}
                </Link>
              ) : (
                <Link
                  to="/numerology/$slug"
                  params={{ slug: p.slug }}
                  localize={false}
                  onClick={() => setLanguage("en")}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[color:var(--gold)] hover:border-[color:var(--gold)]/50"
                >
                  English: Mulank {p.mulank} &amp; Bhagyank {p.bhagyank}
                </Link>
              )}
            </div>
          </div>

          <dl className="mt-4 grid gap-3 border-t border-white/10 pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
                {ui.pairProfileGlance}
              </dt>
              <dd className="mt-1 leading-relaxed text-foreground/90">
                {p.mulank} ({mulankPlanet}) × {p.bhagyank} ({bhagyankPlanet}) · {p.archetypeTitle}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
                {ui.pairCareerDir}
              </dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                {p.careerRoles.slice(0, 4).join(", ")}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/90">
                {ui.pairLoveHarmony}
              </dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                {firstSentence(p.loveDynamics[0] ?? "")}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--aurora-1)]">
                {t("calcUi.luckyDays")} · {t("calcUi.luckyColours")}
              </dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">
                {p.luckyDays.join(", ")} · {p.luckyColours.join(", ")}
              </dd>
            </div>
          </dl>
        </section>
      }
    >
      <ContentSection id="profile-at-a-glance" title={ui.pairProfileGlance} icon={Compass}>
        <InfoGrid
          items={[
            { label: ui.pairMulankDriver, value: `${p.mulank} (${mulankPlanet})` },
            { label: ui.pairBhagyankDestiny, value: `${p.bhagyank} (${bhagyankPlanet})` },
            { label: extras.ui.mutualRelation, value: extras.mutualMaitriText },
            { label: ui.pairSynergyRating, value: `${p.harmonyLabel} (${p.score}/100)` },
            { label: t("tarotUi.archetype"), value: p.archetypeTitle },
            { label: extras.ui.sharedLuckyDays, value: extras.sharedLuckyDaysText },
            { label: t("calcUi.luckyDays"), value: p.luckyDays.join(", ") },
            { label: t("calcUi.luckyColours"), value: p.luckyColours.join(", ") },
            { label: extras.ui.yearsAheadLabel, value: extras.carryingYears.join(", ") },
            { label: extras.ui.agesPairLabel, value: extras.carryingAges.join(", ") },
            { label: extras.ui.friendlyBothLabel, value: extras.friendlyBothText },
            { label: extras.ui.conflictingBothLabel, value: extras.conflictingBothText },
          ]}
        />
      </ContentSection>

      <ContentSection id="strengths-watch-for" title={`${extras.ui.strengthsHeading} · ${extras.ui.watchForHeading}`} icon={ShieldCheck}>
        <div className="grid gap-4 sm:grid-cols-2">
          <GlassCard className="p-5">
            <h3 className="flex items-center gap-2 font-display text-lg text-foreground">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden />
              {extras.ui.strengthsHeading}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {extras.strengths.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
          <GlassCard className="p-5">
            <h3 className="flex items-center gap-2 font-display text-lg text-foreground">
              <AlertTriangle className="h-4 w-4 text-[color:var(--gold)]" aria-hidden />
              {extras.ui.watchForHeading}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {extras.watchFor.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--gold)]" />
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </ContentSection>

      <ContentSection
        id="inner-vs-outer"
        title={`${ui.pairInnerVsOuter} (${mulankLabel} ${p.mulank} × ${bhagyankLabel} ${p.bhagyank})`}
        icon={BookOpen}
        paragraphs={p.innerVsOuter}
      />

      <ContentSection
        id="career"
        title={ui.pairCareerDir}
        icon={Briefcase}
        paragraphs={[...p.careerAlignment, extras.turningAgeNote]}
      >
        <div className="flex flex-wrap gap-2">
          {p.careerRoles.map((role) => (
            <span key={role} className="rounded-full glass px-3 py-1 text-xs text-muted-foreground">
              {role}
            </span>
          ))}
        </div>
      </ContentSection>

      <ContentSection
        id="love"
        title={ui.pairLoveHarmony}
        icon={HeartHandshake}
        paragraphs={p.loveDynamics}
      >
        <GlassCard className="mt-2 p-5">
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                {extras.ui.partnerNumbersLabel}
              </dt>
              <dd className="mt-1 text-foreground/90">{extras.partnerNumbersText}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                {extras.ui.marriageAgesLabel}
              </dt>
              <dd className="mt-1 text-foreground/90">{extras.marriageWindowAges.join(", ")}</dd>
            </div>
          </dl>
        </GlassCard>
      </ContentSection>

      <ContentSection
        id="timing"
        title={ui.pairMoneyTiming}
        icon={Coins}
        paragraphs={p.moneyAndTiming}
      />

      <ContentSection id="nine-year-forecast" title={extras.ui.forecastHeading} icon={Calendar}>
        <p className="text-sm leading-relaxed text-muted-foreground">{extras.ui.forecastSub}</p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-[0.14em] text-[color:var(--gold)]">
                <th className="px-4 py-3 font-semibold">{extras.ui.colYear}</th>
                <th className="px-4 py-3 font-semibold">{extras.ui.colGraha}</th>
                <th className="px-4 py-3 font-semibold">{extras.ui.colGuidance}</th>
              </tr>
            </thead>
            <tbody>
              {extras.nineYearForecast.map((row) => (
                <tr key={row.year} className="border-b border-white/5 last:border-b-0">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-foreground">
                    {row.year} ({row.root})
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-foreground/90">{row.planet}</td>
                  <td className="px-4 py-3 leading-relaxed text-muted-foreground">{row.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection id="weekday-guide" title={extras.ui.weekdayHeading} icon={Compass}>
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-[0.14em] text-[color:var(--gold)]">
                <th className="px-4 py-3 font-semibold">{extras.ui.colWeekday}</th>
                <th className="px-4 py-3 font-semibold">{extras.ui.colGraha}</th>
                <th className="px-4 py-3 font-semibold">{extras.ui.colGuidance}</th>
              </tr>
            </thead>
            <tbody>
              {extras.weekdayGuide.map((row) => (
                <tr key={row.day} className="border-b border-white/5 last:border-b-0">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-foreground">{row.day}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-foreground/90">{row.planet}</td>
                  <td className="px-4 py-3 leading-relaxed text-muted-foreground">{row.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      <InArticleAd />

      <ContentSection id="tarot-bridge" title={ui.pairTarotBridge} icon={Sparkles}>
        <GlassCard className="p-6">
          <p className="text-base leading-relaxed text-muted-foreground">
            {p.tarotBridge.synthesis}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <Link
              to="/tarot/$slug"
              params={{ slug: p.tarotBridge.mulankTarotSlug }}
              className="font-semibold text-[color:var(--gold)] hover:underline"
            >
              {ui.pairMulankCard} {mulankCard} →
            </Link>
            <Link
              to="/tarot/$slug"
              params={{ slug: p.tarotBridge.bhagyankTarotSlug }}
              className="font-semibold text-[color:var(--gold)] hover:underline"
            >
              {ui.pairBhagyankCard} {bhagyankCard} →
            </Link>
          </div>
        </GlassCard>
      </ContentSection>

      <ContentSection id="remedies" title={ui.pairRemedies} icon={Wand2}>
        <VedicRemedyTable
          numbers={Array.from(new Set([p.mulank, p.bhagyank]))}
          labels={
            p.mulank === p.bhagyank
              ? { [p.mulank]: `${mulankLabel} & ${bhagyankLabel} ${p.mulank}` }
              : {
                  [p.mulank]: `${mulankLabel} ${p.mulank}`,
                  [p.bhagyank]: `${bhagyankLabel} ${p.bhagyank}`,
                }
          }
        />
        <GlassCard className="mt-5 p-5">
          <p className="text-sm leading-relaxed text-foreground/90">
            <span className="font-semibold text-[color:var(--gold)]">{extras.ui.remedyRulePrefix}</span>{" "}
            {extras.remedyRule}
          </p>
        </GlassCard>
        <ul className="mt-5 space-y-3">
          {p.remedies.map((r) => (
            <li key={r} className="flex gap-3 text-base sm:text-[15px] leading-relaxed text-muted-foreground">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--gold)]" />
              {r}
            </li>
          ))}
        </ul>
      </ContentSection>

      <section aria-labelledby="sibling-pairs-heading" className="scroll-mt-24">
        <h2 id="sibling-pairs-heading" className="font-display text-2xl aurora-text sm:text-3xl">
          {ui.pairComparePrefix} {p.mulank} {ui.pairCompareSuffix}
        </h2>
        <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-9">
          {NUMBERS.map((b) => {
            const sib = buildMulankBhagyankPair(p.mulank, b);
            const active = b === p.bhagyank;
            return (
              <Link
                key={sib.slug}
                to="/numerology/$slug"
                params={{ slug: sib.slug }}
                className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-colors ${
                  active
                    ? "border-[color:var(--gold)] bg-[color:var(--gold)]/15 text-foreground"
                    : "border-white/10 bg-white/[0.02] text-muted-foreground hover:border-[color:var(--gold)]/50 hover:text-foreground"
                }`}
              >
                <span className="font-display text-sm font-semibold">
                  {p.mulank}×{b}
                </span>
                <span className="text-[10px] text-[color:var(--gold)]">{sib.score}%</span>
              </Link>
            );
          })}
        </div>
        <div className="mt-6">
          <h3 className="font-display text-lg text-foreground">{extras.ui.crossPairsHeading}</h3>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {extras.crossPairs.map((cp) => (
              <Link
                key={cp.slug}
                to="/numerology/$slug"
                params={{ slug: cp.slug }}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-[color:var(--gold)]/50 hover:text-foreground"
              >
                {mulankLabel} {cp.mulank} + {bhagyankLabel} {cp.bhagyank}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle}>
        <FAQAccordion items={p.faqs} />
      </ContentSection>

      <KeepExploring
        links={[
          {
            to: "/numerology/compatibility",
            label: t("calcUi.compatHubCrumb"),
            blurb: ui.compatIntro,
          },
          {
            to: "/numerology",
            label: t("numerology.title"),
            blurb: t("numerology.subtitle"),
          },
          {
            to: "/guide/mulank-vs-bhagyank",
            label: `${mulankLabel} × ${bhagyankLabel}`,
            blurb: t("numerologyLanding.subtitle"),
          },
          {
            to: "/tarot/combinations",
            label: t("calcUi.comboCrumb"),
            blurb: t("calcUi.comboHeading"),
          },
        ]}
      />

      <CTASection
        title={ui.compatCtaTitle}
        body={ui.compatCtaBody}
        ctaLabel={t("calcUi.openFreeCalc")}
        to="/numerology"
      />
    </ArticleLayout>
  );
}
