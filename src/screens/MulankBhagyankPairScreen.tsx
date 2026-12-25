import { Link } from "@/components/LocalizedLink";
import {
  AlertTriangle,
  ArrowRight,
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
import { localizePath } from "@/locales";
import { useLanguage, useTranslate, setLanguage } from "@/lib/i18n";
import { BREADCRUMB_LABELS } from "@/locales/pages-seo";
import { getNumerologyNumUi } from "@/locales/guides-num-i18n";
import { getLocalizedCardNameBySlug, getLocalizedPlanet } from "@/locales/card-terms";
import { getLocalizedMulankBhagyankPair } from "@/locales/mulank-pairs-i18n";
import {
  buildMulankPairExtras,
  countMulankPairWords,
  getColourSwatchHex,
  getPairRedesignUi,
} from "@/locales/mulank-pair-extras-i18n";

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
const SCORE_SEGMENTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export function MulankBhagyankPairScreen({ pair }: { pair: MulankBhagyankProfile }) {
  const [language] = useLanguage();
  const t = useTranslate();
  const ui = getNumerologyNumUi(language);
  const redesign = getPairRedesignUi(language);
  const p = getLocalizedMulankBhagyankPair(pair.mulank, pair.bhagyank, language);
  const enBase = buildMulankBhagyankPair(pair.mulank, pair.bhagyank);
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

  const mulankCareers =
    p.mulank === p.bhagyank
      ? p.careerRoles
      : getLocalizedMulankBhagyankPair(p.mulank, p.mulank, language).careerRoles;
  const bhagyankCareers =
    p.mulank === p.bhagyank
      ? []
      : getLocalizedMulankBhagyankPair(p.bhagyank, p.bhagyank, language).careerRoles;

  const filledSegments = Math.max(1, Math.min(10, Math.round(p.score / 10)));
  const scoreTier =
    p.score >= 80 ? redesign.scoreHigh : p.score >= 65 ? redesign.scoreMid : redesign.scoreLow;
  const scoreFillClass =
    p.score >= 80
      ? "bg-emerald-400"
      : p.score >= 65
        ? "bg-[color:var(--gold)]"
        : "bg-amber-400";

  const jumpItems = [
    { href: "#snapshot", label: redesign.jumpSnapshot },
    { href: "#strengths-watch-for", label: redesign.jumpStrengths },
    { href: "#career", label: redesign.jumpCareer },
    { href: "#love", label: redesign.jumpLove },
    { href: "#nine-year-forecast", label: redesign.jumpForecast },
    { href: "#weekday-guide", label: redesign.jumpWeekdays },
    { href: "#remedies", label: redesign.jumpRemedies },
    { href: "#faq", label: redesign.jumpFaq },
  ];

  const dynamicWordCount = countMulankPairWords(p, extras);
  const readingMinutes = Math.max(4, Math.ceil(dynamicWordCount / 180));

  return (
    <ArticleLayout
      crumbs={[
        { label: BREADCRUMB_LABELS.numerology[language], to: "/numerology" },
        { label: BREADCRUMB_LABELS.compatibility[language], to: "/numerology/compatibility" },
        { label: `${mulankLabel} ${p.mulank} × ${bhagyankLabel} ${p.bhagyank}` },
      ]}
      eyebrow={`${mulankPlanet} × ${bhagyankPlanet} · ${p.archetypeTitle}`}
      title={p.headline}
      intro={p.summary}
      url={`${SITE_URL}${localizePath(path, language)}`}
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
        <div className="space-y-4">
          <section
            id="snapshot"
            aria-label={ui.pairProfileGlance}
            className="scroll-mt-28 rounded-2xl border border-[color-mix(in_oklab,var(--gold)_38%,transparent)] bg-[color-mix(in_oklab,var(--bg-elevated,#14111d)_88%,transparent)] p-5 text-sm shadow-[0_12px_36px_-18px_rgba(212,175,55,0.28)] sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)]">
                  {t("calcUi.planetaryVerdict")}
                </span>
                <p className="mt-1 font-display text-xl text-foreground">
                  {p.harmonyLabel} · {p.score}/100
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">{scoreTier}</p>
                <div
                  role="progressbar"
                  aria-label={`${p.score} / 100`}
                  aria-valuenow={p.score}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-3 grid max-w-xs grid-cols-10 gap-1"
                >
                  {SCORE_SEGMENTS.map((seg) => (
                    <span
                      key={seg}
                      aria-hidden
                      className={`h-2 rounded-full ${
                        seg < filledSegments ? scoreFillClass : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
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
                    hrefLang="hi"
                    lang="hi"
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
                    hrefLang="en"
                    lang="en"
                    localize={false}
                    onClick={() => setLanguage("en")}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[color:var(--gold)] hover:border-[color:var(--gold)]/50"
                  >
                    English: Mulank {p.mulank} &amp; Bhagyank {p.bhagyank}
                  </Link>
                )}
              </div>
            </div>

            <dl className="mt-5 grid gap-3.5 border-t border-white/10 pt-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                  {extras.ui.mutualRelation}
                </dt>
                <dd className="mt-1 leading-relaxed text-foreground/90">{extras.mutualMaitriText}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                  {extras.ui.sharedLuckyDays}
                </dt>
                <dd className="mt-1 leading-relaxed text-foreground/90">
                  {extras.sharedLuckyDaysText}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                  {t("calcUi.luckyDays")}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                  {p.luckyDays.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                  {t("calcUi.luckyColours")}
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">
                  {p.luckyColours.map((colour, idx) => (
                    <span
                      key={colour}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-foreground/90"
                    >
                      <span
                        aria-hidden
                        className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/25 [.light_&]:border-[#4a1220]/25"
                        style={{ backgroundColor: getColourSwatchHex(enBase.luckyColours[idx] ?? "") }}
                      />
                      {colour}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                  {extras.ui.yearsAheadLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                  {extras.carryingYears.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                  {extras.ui.agesPairLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                  {extras.carryingAges.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                  {extras.ui.friendlyBothLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                  {extras.friendlyBothText}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                  {extras.ui.conflictingBothLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                  {extras.conflictingBothText}
                </dd>
              </div>
            </dl>
          </section>

          <Link
            to="/numerology"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors hover:border-[color:var(--gold)]/50 hover:bg-white/[0.05]"
          >
            <div className="min-w-0">
              <p className="font-display text-base text-foreground group-hover:text-[color:var(--gold)]">
                {redesign.inlineCtaLabel}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {redesign.inlineCtaSub}
              </p>
            </div>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[color:var(--gold)] transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      }
    >
      <nav
        aria-label={ui.pairProfileGlance}
        className="sticky top-[4.75rem] z-20 -mx-4 overflow-x-auto border-y border-white/10 bg-[color-mix(in_oklab,var(--bg-elevated,#14111d)_92%,transparent)] px-4 py-2.5 backdrop-blur-md sm:mx-0 sm:rounded-xl sm:border sm:px-3 [.light_&]:border-[#4a1220]/15 [.light_&]:bg-[rgba(252,247,238,0.95)] [.light_&]:shadow-[0_10px_28px_-14px_rgba(59,11,23,0.18)]"
      >
        <div className="flex w-max items-center gap-1.5 sm:w-auto sm:flex-wrap">
          {jumpItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-[color:var(--gold)]/50 hover:text-foreground [.light_&]:border-[#4a1220]/15 [.light_&]:bg-[#4a1220]/[0.05] [.light_&]:text-[#4a1824] [.light_&]:hover:border-[#4a1220]/35 [.light_&]:hover:bg-[#4a1220]/[0.1] [.light_&]:hover:text-[#1f060d]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <ContentSection
        id="strengths-watch-for"
        title={`${extras.ui.strengthsHeading} · ${extras.ui.watchForHeading}`}
        icon={ShieldCheck}
        className="scroll-mt-36"
      >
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
        className="scroll-mt-36"
      />

      <ContentSection
        id="career"
        title={ui.pairCareerDir}
        icon={Briefcase}
        paragraphs={[...p.careerAlignment, extras.turningAgeNote]}
        className="scroll-mt-36"
      >
        {p.mulank === p.bhagyank ? (
          <div className="flex flex-wrap gap-2">
            {mulankCareers.map((role) => (
              <span key={role} className="rounded-full glass px-3 py-1 text-xs text-muted-foreground">
                {role}
              </span>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <GlassCard className="p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                {redesign.fromMulank(mulankLabel, p.mulank)}
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {mulankCareers.map((role) => (
                  <span
                    key={`m-${role}`}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-foreground/90"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                {redesign.fromBhagyank(bhagyankLabel, p.bhagyank)}
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {bhagyankCareers.map((role) => (
                  <span
                    key={`b-${role}`}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-foreground/90"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        )}
      </ContentSection>

      <ContentSection
        id="love"
        title={ui.pairLoveHarmony}
        icon={HeartHandshake}
        paragraphs={p.loveDynamics}
        className="scroll-mt-36"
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
        className="scroll-mt-36"
      />

      <ContentSection
        id="nine-year-forecast"
        title={extras.ui.forecastHeading}
        icon={Calendar}
        className="scroll-mt-36"
      >
        <p className="text-sm leading-relaxed text-muted-foreground">{extras.ui.forecastSub}</p>
        <div className="mt-4 space-y-2.5 sm:hidden">
          {extras.nineYearForecast.map((row) => (
            <GlassCard key={row.year} className="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-semibold text-foreground">
                  {row.year} ({row.root})
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-[color:var(--gold)]">
                  {row.planet}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{row.verdict}</p>
            </GlassCard>
          ))}
        </div>
        <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02] sm:block">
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

      <ContentSection
        id="weekday-guide"
        title={extras.ui.weekdayHeading}
        icon={Compass}
        className="scroll-mt-36"
      >
        <div className="space-y-2.5 sm:hidden">
          {extras.weekdayGuide.map((row) => (
            <GlassCard key={row.day} className="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-semibold text-foreground">
                  {row.day}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-[color:var(--gold)]">
                  {row.planet}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{row.verdict}</p>
            </GlassCard>
          ))}
        </div>
        <div className="hidden overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02] sm:block">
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

      <ContentSection id="remedies" title={ui.pairRemedies} icon={Wand2} className="scroll-mt-36">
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

      <section aria-labelledby="sibling-pairs-heading" className="scroll-mt-36">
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

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle} className="scroll-mt-36">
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
