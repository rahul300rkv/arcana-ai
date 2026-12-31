import { useMemo } from "react";
import { Link } from "@/components/LocalizedLink";
import {
  BookOpen,
  Calculator,
  CalendarClock,
  Compass,
  Globe,
  HelpCircle,
  Scale,
  Shield,
  Sparkles,
} from "@/components/icons";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ContentSection } from "@/components/content/ContentSection";
import { FAQAccordion } from "@/components/content/FAQAccordion";
import { KeepExploring } from "@/components/content/KeepExploring";
import { CTASection } from "@/components/content/CTASection";
import { GlassCard } from "@/components/arcana/GlassCard";
import { InArticleAd } from "@/components/ads/InArticleAd";
import { MULANK_PAGES, MULANK_UPDATED } from "@/data/mulank";
import { setLanguage, useLanguage, useTranslate } from "@/lib/i18n";
import { localizePath } from "@/locales";
import { SITE_URL } from "@/lib/site";

type NumKey = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function toBnDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

const BN_CORE_MEANING: Record<NumKey, string> = {
  1: "নেতৃত্ব, আত্মবিশ্বাস ও উদ্যোগ",
  2: "সংবেদনশীলতা, সহযোগিতা ও অন্তর্দৃষ্টি",
  3: "জ্ঞান, শিক্ষা ও সৃজনশীলতা",
  4: "প্রচলিত চিন্তার বাইরে ভাবনা ও শৃঙ্খলা",
  5: "যোগাযোগ, বুদ্ধি ও পরিবর্তনশীলতা",
  6: "সৌন্দর্য, সম্পর্ক ও সামঞ্জস্য",
  7: "অনুসন্ধান, চিন্তা ও আত্মবিশ্লেষণ",
  8: "শৃঙ্খলা, ধৈর্য ও দায়িত্ব",
  9: "সাহস, কর্মশক্তি ও উদ্যোগ",
};

const BN_SUMMARIES: Record<NumKey, string> = {
  1: "মূলাঙ্ক ১-কে সূর্যের প্রতীকী শক্তির সঙ্গে যুক্ত করা হয়। প্রথাগত ব্যাখ্যায় এই সংখ্যার মানুষ স্বাধীনচেতা, উদ্যোগী এবং নিজের সিদ্ধান্ত নিজে নিতে পছন্দ করেন। নেতৃত্বে আগ্রহ থাকলেও অতিরিক্ত জেদ বা অন্যের মতামত উপেক্ষা করা থেকে সাবধান থাকলে এই শক্তি সবচেয়ে ভালোভাবে কাজ করে।",
  2: "মূলাঙ্ক ২ চন্দ্রের সঙ্গে সম্পর্কিত বলে ধরা হয়। সংবেদনশীলতা, সহমর্মিতা ও কূটনৈতিক বোঝাপড়া এদের বড় বৈশিষ্ট্য। দলের মধ্যে সমন্বয় গড়তে এরা দক্ষ; তবে অতিরিক্ত দ্বিধা বা আবেগনির্ভর সিদ্ধান্ত এড়াতে পারলে ব্যক্তিগত ও কর্মজীবনে স্থিরতা বজায় থাকে।",
  3: "বৃহস্পতির প্রতীকী প্রভাবে মূলাঙ্ক ৩ জ্ঞান, শিক্ষা, আশাবাদ ও সৃজনশীল প্রকাশের পরিচয় দেয়। কথা বলা, লেখা বা পথ দেখানোর ক্ষেত্রে এরা স্বাচ্ছন্দ্য বোধ করেন। একসঙ্গে অনেক কাজে মনোযোগ ছড়িয়ে না দিয়ে একটি নির্দিষ্ট লক্ষ্যে স্থির থাকা এদের জন্য উপকারী।",
  4: "রাহুর সঙ্গে যুক্ত মূলাঙ্ক ৪ প্রচলিত ধারার বাইরে চিন্তা, ব্যবহারিক বিশ্লেষণ ও নিয়মবদ্ধ পরিকল্পনার প্রতীক। কঠিন সমস্যা ভেঙে সমাধান খুঁজতে এরা পটু। তবে অতিরিক্ত কঠোরতা বা অহেতুক তর্ক এড়িয়ে নমনীয় দৃষ্টিভঙ্গি রাখলে সাফল্য আরও টেকসই হয়।",
  5: "বুধের প্রভাবে মূলাঙ্ক ৫ দ্রুত বুদ্ধি, যোগাযোগ দক্ষতা ও পরিবর্তনকে মানিয়ে নেওয়ার ক্ষমতা বোঝায়। নতুন পরিবেশ, ভ্রমণ ও ভিন্ন ধারার কাজ এদের আকর্ষণ করে। অস্থিরতা বা অসমাপ্ত পরিকল্পনা কমাতে রুটিন ও স্পষ্ট অগ্রাধিকার ঠিক রাখা সহায়ক হয়।",
  6: "শুক্রের প্রতীকী গুণ বহনকারী মূলাঙ্ক ৬ সৌন্দর্যবোধ, সম্পর্ক, যত্ন ও ভারসাম্যের সঙ্গে যুক্ত। পরিবার, ঘরবাড়ি এবং শিল্প-সৃজনশীল কাজে এদের স্বাভাবিক আকর্ষণ থাকে। অন্যের দায়িত্ব সামলাতে গিয়ে নিজেকে অবহেলা না করে স্পষ্ট সীমা বজায় রাখা জরুরি।",
  7: "কেতুর সঙ্গে সম্পর্কিত মূলাঙ্ক ৭ গবেষণা, গভীর চিন্তা, অন্তর্দৃষ্টি ও আত্মবিশ্লেষণের চিহ্ন। ভাসাভাসা উত্তরের বদলে এরা বিষয়ের গভীরে যেতে পছন্দ করেন। অতিরিক্ত একাকীত্ব বা সন্দেহপ্রবণতা এড়িয়ে বিশ্বস্ত মানুষের সঙ্গে মতবিনিময় করলে মানসিক স্পষ্টতা বাড়ে।",
  8: "শনির প্রতীকী শক্তির অধীনে মূলাঙ্ক ৮ শৃঙ্খলা, ধৈর্য, দীর্ঘমেয়াদী পরিশ্রম ও দায়িত্ববোধের প্রতিফলন। তাড়াহুড়ো নয়, ধারাবাহিক চেষ্টায় এরা বড় লক্ষ্য অর্জন করতে চান। কাজের চাপে অতিরিক্ত কঠোর না হয়ে সম্পর্ক ও বিশ্রামের ভারসাম্য রাখা গুরুত্বপূর্ণ।",
  9: "মঙ্গলের সঙ্গে যুক্ত মূলাঙ্ক ৯ সাহস, উচ্চ কর্মশক্তি, দৃঢ় সংকল্প ও অন্যায়ের বিরুদ্ধে দাঁড়ানোর মানসিকতা বোঝায়। বড় উদ্দেশ্যে কাজ করতে এরা অনুপ্রাণিত হন। তাৎক্ষণিক রাগ বা অস্থির প্রতিক্রিয়া নিয়ন্ত্রণ করতে পারলে এদের শক্তি ইতিবাচক পরিবর্তন আনে।",
};

const BN_LOVE_SUMMARY: Record<NumKey, string> = {
  1: "সম্পর্কে সম্মান, স্পষ্টতা ও পারস্পরিক স্বাধীনতা পছন্দ করেন; সঙ্গীর মতামত শুনলে সম্পর্ক আরও মজবুত হয়।",
  2: "আবেগপ্রবণ ও যত্নশীল সঙ্গী; নীরব অভিমানের বদলে খোলাখুলি কথা বললে দাম্পত্য শান্তিপূর্ণ থাকে।",
  3: "আনন্দময় ও শিক্ষাপ্রিয় ভালোবাসা খোঁজেন; প্রতিশ্রুতি ও মনোযোগে ধারাবাহিকতা রাখলে বন্ধন গভীর হয়।",
  4: "বিশ্বাসযোগ্য ও দীর্ঘমেয়াদী সম্পর্কে আগ্রহী; অতিরিক্ত সন্দেহ বা একগুঁয়েমি এড়িয়ে চললে শান্তি বজায় থাকে।",
  5: "বন্ধুত্ব, খোলামেলা আলাপ ও ব্যক্তিগত স্বাধীনতা চান; অস্থিরতা কমিয়ে নিয়মিত সময় দিলে প্রেম জীবন প্রাণবন্ত ও স্থির থাকে।",
  6: "স্নেহময়, যত্নশীল ও পারিবারিক সম্পর্কে সুখী হন; নিজের চাহিদাও স্পষ্টভাবে বললে ভারসাম্য বজায় থাকে।",
  7: "গভীর মানসিক বোঝাপড়া ও শান্ত নীরবতা ভালোবাসেন; অনুভূতি মাঝে মাঝে মুখে প্রকাশ করলে দূরত্ব ও ভুল বোঝাবুঝি দূর হয়।",
  8: "কাজের মাধ্যমে ও বিশ্বস্ততায় ভালোবাসা দেখান; কঠিন সময়ের পাশাপাশি কোমল কথা ও একসঙ্গে সময় কাটানো সম্পর্ককে উষ্ণ রাখে।",
  9: "গভীর আবেগ ও সুরক্ষামূলক মানসিকতা নিয়ে ভালোবাসেন; রাগের মুহূর্তে একটু থেমে কথা বললে দীর্ঘমেয়াদী সৌহার্দ্য টিকে থাকে।",
};

const EN_SUMMARIES: Record<NumKey, string> = {
  1: "Linked symbolically with the Sun, Mulank 1 reflects initiative, independence, and a natural push to lead. People under 1 prefer owning their direction rather than waiting for permission. Its strength shines brightest when confidence stays balanced with openness to others' input.",
  2: "Associated with the Moon, Mulank 2 highlights empathy, diplomacy, and strong interpersonal awareness. These individuals tend to notice subtle shifts in mood and mediate well in groups. Setting clear emotional boundaries keeps sensitivity from turning into chronic hesitation.",
  3: "Paired with Jupiter, Mulank 3 represents learning, optimism, teaching, and creative expression. It thrives in roles that rely on communication, storytelling, or mentoring. Focusing energy on fewer priorities at a time prevents scattering good ideas across too many fronts.",
  4: "Traditionally linked with Rahu, Mulank 4 points to unconventional thinking, practical problem-solving, and structured systems. People born under 4 often question surface rules to build something sturdier. Flexibility and patience help turn sharp critique into lasting progress.",
  5: "Governed symbolically by Mercury, Mulank 5 signals curiosity, communication skill, and adaptability. Variety, travel, and fast-moving projects keep engagement high. Building light structure around daily commitments prevents restlessness from leaving promising plans unfinished.",
  6: "Connected with Venus, Mulank 6 emphasizes harmony, aesthetics, care, and responsibility toward loved ones. Home life, community, and design-oriented work often feel deeply rewarding. Caring for others works best when paired with realistic expectations and self-respect.",
  7: "Associated with Ketu, Mulank 7 draws attention toward research, introspection, philosophy, and quiet intuition. People with 7 rarely settle for surface explanations and prefer testing ideas privately. Staying connected with trusted peers prevents reflection from slipping into isolation.",
  8: "Ruled symbolically by Saturn, Mulank 8 reflects discipline, endurance, fairness, and long-term accountability. Progress tends to build steadily through sustained effort rather than shortcuts. Balancing ambition with rest and warmth keeps high standards constructive.",
  9: "Paired with Mars, Mulank 9 carries courage, decisive energy, and a strong drive to act on principle. It naturally gravitates toward purposeful goals and helping causes bigger than oneself. Channeling intensity calmly keeps passion from flaring into impatience.",
};

export function MulankHubScreen() {
  const t = useTranslate();
  const [language] = useLanguage();
  const isBn = language === "bn";
  const isEn = language === "en";

  const faqs = useMemo(
    () => [
      { question: t("numHub.faq1Q"), answer: t("numHub.faq1A") },
      { question: t("numHub.faq2Q"), answer: t("numHub.faq2A") },
      { question: t("numHub.faq4Q"), answer: t("numHub.faq4A") },
      { question: t("numHub.faq5Q"), answer: t("numHub.faq5A") },
      { question: t("numHub.faq6Q"), answer: t("numHub.faq6A") },
      { question: t("numHub.faq7Q"), answer: t("numHub.faq7A") },
    ],
    [t],
  );

  const numerologyPath = localizePath("/numerology", language);
  const mulankPath = localizePath("/numerology/mulank", language);
  const fmtNum = (val: string | number) => (isBn ? toBnDigits(val) : String(val));

  return (
    <ArticleLayout
      crumbs={[
        { label: t("numerology.navLabel"), to: numerologyPath },
        { label: t("mulankHub.crumb") },
      ]}
      eyebrow={t("mulankHub.eyebrow")}
      title={t("mulankHub.title")}
      intro={t("mulankHub.intro")}
      url={`${SITE_URL}${mulankPath}`}
      updated={MULANK_UPDATED}
      readingMinutes={isEn || isBn ? 10 : 8}
      wordCount={isEn || isBn ? 2050 : 1450}
      sourceDomain="numerology"
      aside={
        <GlassCard className="grid aspect-square place-items-center p-6">
          <span className="font-display text-5xl aurora-text">
            {isBn ? "১–৯" : "1–9"}
          </span>
        </GlassCard>
      }
      afterHeader={
        <div className="space-y-3">
          {isBn && (
            <div className="rounded-2xl border border-[color:var(--gold)]/35 bg-white/[0.03] px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--gold)]">
                মূলাঙ্ক কি? (সংক্ষিপ্ত উত্তর)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                কেবল আপনার জন্মদিনের তারিখ (১–৩১) যোগ করে ১ থেকে ৯-এর একটি একক সংখ্যায় নামালে যে সংখ্যা পাওয়া যায়, সেটিই <strong>মূলাঙ্ক</strong> (যেমন ২৮ তারিখ → ২ + ৮ = ১০ → ১ + ০ = ১)। মূলাঙ্ক আপনার সহজাত স্বভাব ও প্রেমের ধরন বোঝাতে সাহায্য করে, আর পূর্ণ জন্মতারিখ থেকে পাওয়া ভাগ্যাঙ্ক দীর্ঘমেয়াদী জীবনের দিক নির্দেশ করে।
              </p>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-3.5 text-xs">
            <span className="text-muted-foreground">
              {isBn
                ? "৮১টি মূলাঙ্ক × ভাগ্যাঙ্ক সমন্বয় অথবা সরাসরি জন্মসংখ্যা ক্যালকুলেটর দেখুন:"
                : isEn
                  ? t("mulankHub.bannerText")
                  : t("numHub.rel1Body")}
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {isEn && (
                <Link
                  to="/hi/numerology/mulank"
                  onClick={() => setLanguage("hi")}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--gold)] hover:underline"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden />
                  {t("lnav.hindiHub")} (/hi)
                </Link>
              )}
              <Link
                to={numerologyPath as any}
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--gold)] hover:underline"
              >
                {t("mulankHub.autoCalcLink")} →
              </Link>
              <Link
                to="/numerology/compatibility"
                className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-[var(--gold)] hover:underline"
              >
                {t("mulankHub.bannerMatrix")} →
              </Link>
            </div>
          </div>
        </div>
      }
    >
      <ContentSection
        id="what-is-mulank"
        title={t("mulankHub.whatTitle")}
        icon={BookOpen}
        paragraphs={[
          t("mulankHub.whatP1"),
          t("mulankHub.whatP2"),
          t("mulankHub.whatP3"),
        ]}
      />

      <ContentSection
        id="how-to-calculate"
        title={t("mulankHub.howTitle")}
        icon={Calculator}
        paragraphs={[t("mulankHub.howP1"), t("mulankHub.howP2")]}
      >
        <GlassCard className="p-6 space-y-4">
          <p className="text-sm font-medium text-foreground">{t("mulankHub.exampleIntro")}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gold)]">
                {t("mulankHub.crumb")}
              </p>
              <p className="mt-2 font-display text-xl aurora-text">
                {isBn ? "২৩ → ২ + ৩ = ৫" : "23 → 2 + 3 = 5"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {isBn ? "অধিপতি: বুধ (কেবল জন্মদিন)" : "Ruled by Mercury (birth day only)"}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gold)]">
                {t("numHub.colBhagyank")}
              </p>
              <p className="mt-2 font-display text-lg aurora-text">
                {isBn ? "২+৩+০+৭+১+৯+৯+৮ = ৩৯ → ১২ → ৩" : "2+3+0+7+1+9+9+8 = 39 → 12 → 3"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {isBn ? "অধিপতি: বৃহস্পতি (পূর্ণ জন্মতারিখ)" : "Ruled by Jupiter (full birth date)"}
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("mulankHub.exampleDesc")}
          </p>
          <Link
            to={numerologyPath}
            className="inline-flex min-h-10 items-center text-sm font-semibold text-[var(--gold)] hover:underline"
          >
            {t("mulankHub.autoCalcLink")} →
          </Link>
        </GlassCard>
      </ContentSection>

      <ContentSection id="all-numbers" title={t("mulankHub.allTitle")} icon={Compass}>
        <div className="overflow-x-auto rounded-2xl border border-white/12 bg-white/[0.02]">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04] text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th scope="col" className="px-4 py-3">{t("mulankHub.crumb")}</th>
                <th scope="col" className="px-4 py-3">{t("numHub.colBirthDates")}</th>
                <th scope="col" className="px-4 py-3">{t("numHub.colPlanet")}</th>
                <th scope="col" className="px-4 py-3">
                  {isBn ? "মূল অর্থ" : isEn ? "Core Meaning" : t("numHub.personalityPrefix").replace(/:\s*$/, "")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {MULANK_PAGES.map((p) => {
                const n = p.number as NumKey;
                const planet = t(`lnum.p${n}.planet` as `lnum.p${NumKey}.planet`);
                const coreText = isBn
                  ? BN_CORE_MEANING[n]
                  : t(`numHub.row${n}Desc` as `numHub.row${NumKey}Desc`);
                return (
                  <tr key={p.slug} className="transition hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-display text-base">
                      <Link
                        to="/numerology/$slug"
                        params={{ slug: p.slug }}
                        className="text-[var(--gold)] hover:underline"
                      >
                        {fmtNum(p.number)}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {p.dates.map(fmtNum).join(", ")}
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-foreground/90">
                      {planet}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                      {coreText}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {MULANK_PAGES.map((p) => {
            const n = p.number as NumKey;
            const summary = isBn
              ? BN_SUMMARIES[n]
              : isEn
                ? EN_SUMMARIES[n]
                : `${t(`numHub.row${n}Desc` as `numHub.row${NumKey}Desc`)} ${t(`lnum.p${n}.traits` as `lnum.p${NumKey}.traits`)}.`;
            return (
              <li key={p.slug}>
                <GlassCard className="flex h-full flex-col justify-between gap-3 p-5">
                  <div>
                    <div className="flex items-start gap-3.5">
                      <span className="font-display text-3xl leading-none aurora-text">
                        {fmtNum(p.number)}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-base leading-snug text-foreground">
                          {t("mulankHub.crumb")} {fmtNum(p.number)}:{" "}
                          {t(`lnum.p${n}.name` as `lnum.p${NumKey}.name`)}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {t("mulankHub.bornOnPrefix")} {p.dates.map(fmtNum).join(", ")}
                          {" · "}
                          {t(`lnum.p${n}.planet` as `lnum.p${NumKey}.planet`)}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {summary}
                    </p>
                    {isBn && (
                      <p className="mt-2.5 border-t border-white/10 pt-2.5 text-xs leading-relaxed text-muted-foreground">
                        <span className="font-semibold text-[var(--gold)]">প্রেম জীবন:</span>{" "}
                        {BN_LOVE_SUMMARY[n]}
                      </p>
                    )}
                  </div>
                  <Link
                    to="/numerology/$slug"
                    params={{ slug: p.slug }}
                    className="inline-flex items-center text-xs font-semibold text-[var(--gold)] underline-offset-4 hover:underline"
                  >
                    {isBn
                      ? `মূলাঙ্ক ${fmtNum(p.number)}-এর সম্পূর্ণ ব্যাখ্যা পড়ুন →`
                      : `${t("numHub.readLinkPrefix")} ${p.number} →`}
                  </Link>
                </GlassCard>
              </li>
            );
          })}
        </ul>
      </ContentSection>

      <InArticleAd />

      <ContentSection
        id="how-to-use"
        title={t("mulankHub.howUseTitle")}
        icon={Sparkles}
        paragraphs={[
          t("mulankHub.howUseP1"),
          t("mulankHub.howUseP2"),
          t("mulankHub.howUseP3"),
        ]}
      />

      <ContentSection id="mulank-vs-bhagyank" title={t("numHub.vsTitle")} icon={Scale}>
        <div className="overflow-x-auto rounded-2xl border border-white/12 bg-white/[0.02]">
          <table className="w-full min-w-[460px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04] text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th scope="col" className="px-4 py-3">{t("numHub.colAspect")}</th>
                <th scope="col" className="px-4 py-3">{t("mulankHub.crumb")}</th>
                <th scope="col" className="px-4 py-3">{t("numHub.colBhagyank")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-foreground">
                  {t("numHub.vsR1A")}
                </th>
                <td className="px-4 py-3 text-muted-foreground">{t("numHub.vsR1B")}</td>
                <td className="px-4 py-3 text-muted-foreground">{t("numHub.vsR1C")}</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-foreground">
                  {t("numHub.vsR2A")}
                </th>
                <td className="px-4 py-3 text-muted-foreground">{t("numHub.vsR2B")}</td>
                <td className="px-4 py-3 text-muted-foreground">{t("numHub.vsR2C")}</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-foreground">
                  {t("numHub.vsR3A")}
                </th>
                <td className="px-4 py-3 text-muted-foreground">{t("numHub.vsR3B")}</td>
                <td className="px-4 py-3 text-muted-foreground">{t("numHub.vsR3C")}</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-foreground">
                  {t("numHub.vsR4A")}
                </th>
                <td className="px-4 py-3 text-muted-foreground">{t("numHub.vsR4B")}</td>
                <td className="px-4 py-3 text-muted-foreground">{t("numHub.vsR4C")}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection
        id="planetary-rulership"
        title={
          isBn
            ? "মূলাঙ্কের সঙ্গে গ্রহের সম্পর্ক কী?"
            : isEn
              ? "How do ruling planets relate to Mulank?"
              : t("numHub.planetsTitle")
        }
        icon={Compass}
        paragraphs={
          isBn
            ? [
                "ভারতীয় সংখ্যাতত্ত্বের প্রচলিত ধারায় ১ থেকে ৯ পর্যন্ত প্রতিটি অঙ্ককে একটি প্রতীকী গ্রহের সঙ্গে মিলিয়ে ব্যাখ্যা করা হয়: ১ সূর্য, ২ চন্দ্র, ৩ বৃহস্পতি, ৪ রাহু, ৫ বুধ, ৬ শুক্র, ৭ কেতু, ৮ শনি এবং ৯ মঙ্গল। এই মিলের মাধ্যমে সংখ্যার চরিত্র সহজে মনে রাখা যায়।",
                "তবে এই গ্রহ-সম্পর্ককে শাস্ত্রীয় বৈদিক জ্যোতিষের (Jyotish) জন্মছক বা গ্রহাবস্থানের বিকল্প হিসেবে ধরা উচিত নয়। সংখ্যাতত্ত্ব কেবল জন্মতারিখের অঙ্ক যোগের ওপর ভিত্তি করে চলে, আর বিভিন্ন সংখ্যাতাত্ত্বিক ধারায় (যেমন পাশ্চাত্য পাইথাগোরিয়ান বা ক্যালডিয়ান) ৪ বা ৭-এর ব্যাখ্যায় পার্থক্যও দেখা যায়।",
              ]
            : isEn
              ? [
                  "In popular Indian numerology, digits 1 through 9 are symbolically associated with nine planetary archetypes: 1 Sun, 2 Moon, 3 Jupiter, 4 Rahu, 5 Mercury, 6 Venus, 7 Ketu, 8 Saturn, and 9 Mars. This shorthand helps readers remember each number's traditional temperament.",
                  "These pairings should not be confused with classical Vedic astrology (Jyotish), which computes actual astronomical planet placements using exact birth time and place. Other numerology systems—such as Western Pythagorean or Chaldean traditions—may interpret digits like 4 or 7 differently.",
                ]
              : [t("numHub.planetsP1"), t("numHub.planetsP2")]
        }
      />

      <ContentSection
        id="personal-year"
        title={t("numHub.pyTitle")}
        icon={CalendarClock}
        paragraphs={[t("numHub.pyBody")]}
      >
        {(isBn || isEn) && (
          <GlassCard className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold)]">
              {isBn ? "উদাহরণ: ২০২৭ পার্সোনাল ইয়ার" : "Worked Example: 2027 Personal Year"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {isBn
                ? "জন্মদিন ২৩, জন্মমাস জুলাই (৭) এবং লক্ষ্য বছর ২০২৭:"
                : "Birth day 23, birth month July (7), and target year 2027:"}
            </p>
            <p className="mt-3 font-display text-xl aurora-text">
              {isBn ? "২ + ৩ + ৭ + ২ + ০ + ২ + ৭ = ২৩ → ২ + ৩ = ৫" : "2 + 3 + 7 + 2 + 0 + 2 + 7 = 23 → 2 + 3 = 5"}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {isBn
                ? "অর্থাৎ ২০২৭ সালের পার্সোনাল ইয়ার ৫। এটি একটি আলাদা বার্ষিক হিসাব—এতে আপনার স্থায়ী মূলাঙ্ক কখনো বদলায় না।"
                : "Result: Personal Year 5 for 2027. This is a separate annual cycle and never changes your permanent Mulank."}
            </p>
          </GlassCard>
        )}
      </ContentSection>

      {(isBn || isEn) && (
        <ContentSection
          id="limitations"
          title={isBn ? "সংখ্যাতত্ত্বের সীমাবদ্ধতা" : "Limitations of numerology"}
          icon={Shield}
          paragraphs={
            isBn
              ? [
                  "সংখ্যাতত্ত্ব একটি সাংস্কৃতিক ও প্রতীকী ঐতিহ্য—বৈজ্ঞানিকভাবে প্রমাণিত ভবিষ্যদ্বাণী পদ্ধতি নয়। জন্মদিন দেখে কোনো মানুষের আয়, স্বাস্থ্য, সম্পর্ক বা নির্দিষ্ট ঘটনার ফল নিশ্চিতভাবে বলা যায় না।",
                  "AstroFree-তে এই তথ্যগুলো কেবল শিক্ষামূলক ও আত্ম-বিশ্লেষণের উদ্দেশ্যে দেওয়া হয়েছে। চিকিৎসা, আইন বা আর্থিক সিদ্ধান্তের জন্য সর্বদা যোগ্য পেশাদারের পরামর্শ ও বাস্তব তথ্যের ওপর নির্ভর করুন।",
                ]
              : [
                  "Numerology is a cultural and symbolic tradition, not an empirically proven forecasting science. A birth date cannot definitively predict income, health, relationship outcomes, or fixed life events.",
                  "AstroFree presents Mulank interpretations for education and self-reflection only. Always rely on real-world evidence and qualified professionals for medical, legal, or financial decisions.",
                ]
          }
        />
      )}

      <ContentSection id="faq" title={t("common.faqHeading")} icon={HelpCircle}>
        <FAQAccordion items={faqs} />
      </ContentSection>

      <KeepExploring
        links={
          [
            {
              to: numerologyPath,
              label: t("numHub.rel1Title"),
              blurb: t("numHub.rel1Body"),
            },
            {
              to: "/bhagyank-calculator",
              label: t("numHub.rel2Title"),
              blurb: t("numHub.rel2Body"),
            },
            {
              to: "/guide/mulank-vs-bhagyank",
              label: t("numHub.rel4Title"),
              blurb: t("numHub.rel4Body"),
            },
            {
              to: "/guide/numerology",
              label: t("guideHub.g3Title"),
              blurb: t("guideHub.g3Body"),
            },
            {
              to: "/numerology/compatibility",
              label: t("mulankHub.bannerMatrix"),
              blurb: isBn
                ? "৮১টি মূলাঙ্ক ও ভাগ্যাঙ্ক সমন্বয়ের পূর্ণ অর্থ এক জায়গায় দেখুন।"
                : isEn
                  ? "Browse all 81 Mulank × Bhagyank combination interpretations."
                  : t("numHub.rel4Body"),
            },
          ] as Array<{ to: any; label: string; blurb: string }>
        }
      />

      <CTASection
        title={t("mulankHub.ctaTitle")}
        body={t("mulankHub.ctaBody")}
        ctaLabel={t("mulankHub.ctaBtn")}
        to={numerologyPath as any}
      />
    </ArticleLayout>
  );
}
