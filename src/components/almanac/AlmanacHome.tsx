import { useEffect, useMemo, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Link } from "@/components/LocalizedLink";
import {
  ArrowDown,
  ArrowRight,
  Calendar,
  ChevronDown,
  Compass,
  Moon,
  Sparkles,
  Sun,
} from "@/components/icons";
import { AuroraBackground } from "@/components/arcana/AuroraBackground";
import { ParticleBackground } from "@/components/arcana/ParticleBackground";
import { Spotlight } from "@/components/arcana/Spotlight";
import { LandingNav } from "@/components/arcana/LandingNav";
import { Footer } from "@/components/landing/Footer";
import { LANGUAGE_OPTIONS, useLanguage, type Language } from "@/lib/language";
import { useTranslate } from "@/lib/i18n";
import { toggleTheme, useResolvedTheme } from "@/lib/theme";
import {
  getLocaleFromPath,
  localizePath,
  stripLocalePrefix,
  type TranslationKey,
} from "@/locales";

const CHAPTERS = [
  { id: "sanctuary", num: "01", label: "Sanctuary" },
  { id: "capabilities", num: "02", label: "Capabilities" },
  { id: "numerology-matrix", num: "03", label: "Matrix" },
  { id: "sacred-ritual", num: "04", label: "Ritual" },
  { id: "spreads", num: "05", label: "Spreads" },
  { id: "tarot-architecture", num: "06", label: "Arcana" },
  { id: "navagraha", num: "07", label: "Navagraha" },
  { id: "treatise", num: "08", label: "Treatise" },
  { id: "faq", num: "09", label: "FAQ" },
] as const;

const FEATURED_ARCANA = [
  {
    slug: "the-fool",
    roman: "0",
    name: "The Fool",
    desc: "New beginnings, innocence, spontaneity",
  },
  {
    slug: "the-high-priestess",
    roman: "II",
    name: "The High Priestess",
    desc: "Intuition, sacred knowledge, inner stillness",
  },
  {
    slug: "the-star",
    roman: "XVII",
    name: "The Star",
    desc: "Hope, quiet faith, renewed purpose",
  },
  {
    slug: "the-magician",
    roman: "I",
    name: "The Magician",
    desc: "Manifestation, resourcefulness, focus",
  },
  {
    slug: "the-sun",
    roman: "XIX",
    name: "The Sun",
    desc: "Clarity, warmth, joyful vitality",
  },
] as const;

const MAJOR_CARD_META = [
  { slug: "the-fool", number: 0, key: "card0" },
  { slug: "the-magician", number: 1, key: "card1" },
  { slug: "the-high-priestess", number: 2, key: "card2" },
  { slug: "the-empress", number: 3, key: "card3" },
  { slug: "the-emperor", number: 4, key: "card4" },
  { slug: "the-hierophant", number: 5, key: "card5" },
  { slug: "the-lovers", number: 6, key: "card6" },
  { slug: "the-chariot", number: 7, key: "card7" },
  { slug: "strength", number: 8, key: "card8" },
  { slug: "the-hermit", number: 9, key: "card9" },
  { slug: "wheel-of-fortune", number: 10, key: "card10" },
  { slug: "the-star", number: 17, key: "card17" },
] as const;

const SPREAD_META = [
  {
    to: "/tarot/celtic-cross",
    key: "spread1",
    title: "Celtic Cross",
    cards: "10 Cards",
    desc: "The traditional ten-card spread revealing conscious focus, subconscious roots, past foundation, immediate challenge, and outcome.",
    meta: "Most Comprehensive",
    cta: "Draw 10 Cards",
  },
  {
    to: "/tarot/three-card",
    key: "spread2",
    title: "Past · Present · Future",
    cards: "3 Cards",
    desc: "A classical timeline mapping the formative energies behind you, where you stand today, and the trajectory unfolding ahead.",
    meta: "Quick Clarity",
    cta: "Draw 3 Cards",
  },
  {
    to: "/tarot/love",
    key: "spread3",
    title: "Love & Relationships",
    cards: "4 Cards",
    desc: "Explore emotional dynamics, unspoken desires, mutual obstacles, and the spiritual potential between you and another soul.",
    meta: "Deep Connection",
    cta: "Draw Love Spread",
  },
  {
    to: "/career-tarot-reading",
    key: "spread4",
    title: "Career & Abundance",
    cards: "4 Cards",
    desc: "Incisive guidance on vocational decisions, leadership opportunities, financial timing, and practical professional momentum.",
    meta: "Strategic Vision",
    cta: "Draw Career Spread",
  },
] as const;

const MONTH_KEYS: TranslationKey[] = [
  "lnum.month1",
  "lnum.month2",
  "lnum.month3",
  "lnum.month4",
  "lnum.month5",
  "lnum.month6",
  "lnum.month7",
  "lnum.month8",
  "lnum.month9",
  "lnum.month10",
  "lnum.month11",
  "lnum.month12",
];

const HERO_IMG_PRIMARY = "/src/assets/images/hero_arcana_altar_1798041757476.jpg";
const HERO_IMG_FALLBACK = "/images/tarot-cosmic-sanctuary.webp";
const PLATE_1_PRIMARY = "/src/assets/images/oracle_hands_draw_1798041757835.jpg";
const PLATE_1_FALLBACK = "/images/tarot-reading-oracle.webp";
const PLATE_2_PRIMARY = "/src/assets/images/vedic_geometry_wheel_1798041757569.jpg";
const PLATE_2_FALLBACK = "/images/vedic-numerology-wheel.webp";

function reduceToSingleDigit(num: number): number {
  let current = num;
  while (current > 9) {
    current = String(current)
      .split("")
      .reduce((acc, ch) => acc + parseInt(ch, 10), 0);
  }
  return current;
}

function FleuronKicker({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3 w-full max-w-xl mx-auto">
      <span className="hidden sm:block h-px flex-1 min-w-4 bg-[#f5e7d0]/15" aria-hidden="true" />
      <span className="text-[#ead9c3] text-[11px] sm:text-xs leading-none shrink-0" aria-hidden="true">
        ✽
      </span>
      <span className="min-w-0 text-center text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#ead9c3] leading-snug break-words">
        {label}
      </span>
      <span className="text-[#ead9c3] text-[11px] sm:text-xs leading-none shrink-0" aria-hidden="true">
        ✽
      </span>
      <span className="hidden sm:block h-px flex-1 min-w-4 bg-[#f5e7d0]/15" aria-hidden="true" />
    </div>
  );
}

export interface AlmanacFaqItem {
  question: string;
  answer: string;
}

interface AlmanacHomeProps {
  faqs: AlmanacFaqItem[];
}

export function AlmanacHome({ faqs }: AlmanacHomeProps) {
  const t = useTranslate();
  const [language, setLanguage] = useLanguage();
  const resolvedTheme = useResolvedTheme();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const pathLocale = getLocaleFromPath(pathname);
  const selectValue: Language =
    pathLocale.meta.routePrefix !== null ? pathLocale.meta.code : language;

  const [activeChapter, setActiveChapter] = useState<string>("sanctuary");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [day, setDay] = useState<number>(15);
  const [month, setMonth] = useState<number>(6);
  const [year, setYear] = useState<number>(1995);

  const [heroSrc, setHeroSrc] = useState(HERO_IMG_PRIMARY);
  const [plate1Src, setPlate1Src] = useState(PLATE_1_PRIMARY);
  const [plate2Src, setPlate2Src] = useState(PLATE_2_PRIMARY);

  const { mulank, bhagyank, archetype } = useMemo(() => {
    const m = reduceToSingleDigit(day);
    const digits = `${day}${month}${year}`
      .split("")
      .reduce((acc, ch) => acc + parseInt(ch, 10), 0);
    const b = reduceToSingleDigit(digits);
    const keyNum = (m >= 1 && m <= 9 ? m : 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
    return {
      mulank: m,
      bhagyank: b,
      archetype: {
        name: t(`lnum.p${keyNum}.name` as TranslationKey),
        planet: t(`lnum.p${keyNum}.planet` as TranslationKey),
        traits: t(`lnum.p${keyNum}.traits` as TranslationKey),
        tarot: t(`lnum.p${keyNum}.tarot` as TranslationKey),
      },
    };
  }, [day, month, year, t]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setScrollProgress(pct);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  function handleLanguageChange(next: Language) {
    setLanguage(next);
    const stripped = stripLocalePrefix(pathname);
    void navigate({
      to: localizePath(stripped, next),
      search: true,
    } as any);
  }

  const years = useMemo(
    () => Array.from({ length: 80 }, (_, idx) => 2026 - idx),
    [],
  );

  const activeChapterMeta =
    CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];
  const progressPercent = Math.round(scrollProgress * 100);
  const lordKeys = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
  const isEn = language === "en";

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-background text-foreground antialiased selection:bg-[#6e1427]/60 selection:text-[#faf2e4]">
      <AuroraBackground />
      <ParticleBackground count={45} />
      <Spotlight />
      <LandingNav />

      {/* 3-Zone Editorial Folio Shell adapted into AstroFree's native theme */}
      <div className="relative z-10 w-full grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[172px_minmax(0,1fr)_136px] pt-[84px] lg:pt-20">
        {/* LEFT NUMBERED CHAPTER PAGER RAIL */}
        <aside className="hidden lg:flex flex-col border-r border-[#f5e7d0]/15 px-3.5 py-10">
          <div className="sticky top-24 flex flex-col gap-5">
            <div className="pb-4 border-b border-[#f5e7d0]/15">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ead9c3]">
                AstroFree
              </p>
              <p className="mt-1 text-xs text-[#d6bfa3] tabular-nums">
                Almanac · 2026
              </p>
            </div>

            {/* Subtle scroll-progress line */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px] text-[#d6bfa3] tabular-nums">
                <span>Reading</span>
                <span className="font-mono">{progressPercent}%</span>
              </div>
              <div className="h-px w-full bg-[#f5e7d0]/15 overflow-hidden">
                <div
                  className="h-full w-full origin-left bg-[#faf2e4] transition-transform duration-150"
                  style={{ transform: `scaleX(${scrollProgress})` }}
                />
              </div>
            </div>

            <nav aria-label="Chapter Index" className="flex flex-col gap-0.5">
              {CHAPTERS.map((ch) => {
                const isActive = activeChapter === ch.id;
                return (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className={`flex items-baseline gap-2 rounded-xl px-2.5 py-1.5 text-xs transition-colors duration-150 whitespace-nowrap ${
                      isActive
                        ? "bg-[#f5e7d0]/[0.06] text-[#faf2e4] font-semibold"
                        : "text-[#d6bfa3]/80 hover:text-[#faf2e4] hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="font-mono text-[11px] tabular-nums opacity-75">
                      {ch.num}
                    </span>
                    <span>{ch.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Quick Language & Theme Controls */}
            <div className="pt-4 border-t border-[#f5e7d0]/15 flex flex-col gap-2.5">
              <label className="flex flex-col gap-1">
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#d6bfa3]/80">
                  Language
                </span>
                <select
                  aria-label="Language"
                  value={selectValue}
                  onChange={(e) => handleLanguageChange(e.target.value as Language)}
                  className="w-full rounded-xl border border-[#f5e7d0]/20 bg-[#2e0913]/80 px-2.5 py-1.5 text-xs text-[#faf2e4] focus:border-[#f5e7d0] focus:outline-none"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                      className="bg-[#23070f] text-[#faf2e4]"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={() => toggleTheme()}
                className="w-full inline-flex items-center justify-between gap-2 rounded-xl border border-[#f5e7d0]/20 bg-[#2e0913]/65 px-2.5 py-1.5 text-xs font-medium text-[#faf2e4] hover:border-[#f5e7d0]/45 transition-colors whitespace-nowrap"
                aria-label={`Switch to ${resolvedTheme === "light" ? "dark" : "light"} mode`}
              >
                <span>{resolvedTheme === "light" ? "Dark Mode" : "Light Mode"}</span>
                {resolvedTheme === "light" ? (
                  <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="pt-3 border-t border-[#f5e7d0]/15 flex flex-col gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#d6bfa3]/80">
                Privacy
              </span>
              <span className="text-xs text-[#e3cfb6]/90">Local · No signup</span>
            </div>
          </div>
        </aside>

        {/* CENTRAL WORKSPACE */}
        <main className="min-w-0 flex flex-col">
          {/* 00 ANIMATED ORBITAL INTRODUCTION */}
          <section
            id="storm-intro"
            aria-label="AstroFree Introduction"
            className="relative w-full min-h-0 sm:min-h-[72vh] border-b border-[#f5e7d0]/15 overflow-hidden flex flex-col items-center justify-center sm:justify-between gap-7 sm:gap-0 px-4 sm:px-8 pt-8 pb-8 sm:pt-20 sm:pb-12"
          >
            {/* Subtle rotating astrolabe geometry in native cream/gold tone */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15 sm:opacity-20"
            >
              <svg
                className="w-[360px] h-[360px] sm:w-[580px] sm:h-[580px] shrink-0 text-[#ead9c3] alm-orbital"
                viewBox="0 0 400 400"
                fill="none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="180"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeDasharray="4 6"
                />
                <circle cx="200" cy="200" r="144" stroke="currentColor" strokeWidth="0.75" />
                <circle
                  cx="200"
                  cy="200"
                  r="96"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  strokeDasharray="2 4"
                />
                <path
                  d="M200 12 L200 388 M12 200 L388 200 M67 67 L333 333 M333 67 L67 333"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </svg>
            </div>

            <div className="relative z-10 w-full max-w-3xl mx-auto sm:flex-1 flex flex-col items-center justify-center text-center gap-5 sm:gap-6">
              <div className="alm-reveal-1 w-full">
                <FleuronKicker label="Ancient Wisdom · Vedic Numerology · AI" />
              </div>

              <div className="alm-reveal-2 flex flex-col items-center gap-2.5 sm:gap-3 w-full">
                <h1 className="font-display text-[2.75rem] sm:text-7xl font-extrabold leading-[1.06] pb-1 tracking-tight chrome-text [text-wrap:balance] break-words max-w-full">
                  {isEn ? "AstroFree" : t("lhero.head1")}
                </h1>
                <p className="font-display text-lg sm:text-4xl font-bold leading-snug text-[#faf2e4] [text-wrap:balance] max-w-sm sm:max-w-full">
                  {isEn
                    ? "Free AI Tarot Readings & Vedic Numerology"
                    : t("lhero.head2")}
                </p>
              </div>

              <div
                className="alm-reveal-3 w-20 sm:w-24 h-px bg-[#faf2e4] opacity-40"
                aria-hidden="true"
              />

              <p className="alm-reveal-4 text-[15px] sm:text-lg leading-relaxed text-[#e3cfb6]/90 max-w-md sm:max-w-prose [text-wrap:pretty]">
                {isEn
                  ? "Enter the sanctuary for free 78-card AI tarot readings and Vedic numerology insights."
                  : t("lhero.sub")}
              </p>

              <div className="alm-reveal-5 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:w-auto sm:flex-row sm:items-center sm:gap-4 pt-1">
                <a
                  href="#sanctuary"
                  className="liquid-chrome-btn inline-flex min-h-12 w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-3 text-center text-sm font-bold tracking-wide"
                >
                  <span>Enter Sanctuary</span>
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <Link
                  to={localizePath("/reading", selectValue) as any}
                  className="inline-flex min-h-12 w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-full border border-[#f5e7d0]/30 bg-[#3a0c18]/75 px-6 sm:px-7 py-3 text-center text-sm font-semibold text-[#faf2e4] hover:border-[#f5e7d0]/60 transition-colors"
                >
                  <span>{isEn ? "Begin Tarot Reading" : t("lhero.ctaTarot")}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <div className="alm-reveal-5 grid w-full max-w-xs grid-cols-2 gap-x-3 gap-y-2.5 pt-2 text-xs text-[#dfd0bc] sm:flex sm:max-w-none sm:w-auto sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-4 sm:gap-y-2 sm:text-sm">
                <Link
                  to={localizePath("/numerology/mulank", selectValue) as any}
                  className="rounded-full border border-[#f5e7d0]/15 bg-[#f5e7d0]/[0.04] px-3 py-2 text-center hover:text-[#faf2e4] hover:border-[#f5e7d0]/35 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:hover:underline underline-offset-4 transition-colors"
                >
                  Mulank Calculator
                </Link>
                <span className="hidden sm:inline text-[#f5e7d0]/30" aria-hidden="true">
                  ·
                </span>
                <Link
                  to={localizePath("/tarot/celtic-cross", selectValue) as any}
                  className="rounded-full border border-[#f5e7d0]/15 bg-[#f5e7d0]/[0.04] px-3 py-2 text-center hover:text-[#faf2e4] hover:border-[#f5e7d0]/35 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:hover:underline underline-offset-4 transition-colors"
                >
                  Celtic Cross
                </Link>
                <span className="hidden sm:inline text-[#f5e7d0]/30" aria-hidden="true">
                  ·
                </span>
                <Link
                  to={localizePath("/major-arcana-tarot-cards-meanings", selectValue) as any}
                  className="rounded-full border border-[#f5e7d0]/15 bg-[#f5e7d0]/[0.04] px-3 py-2 text-center hover:text-[#faf2e4] hover:border-[#f5e7d0]/35 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:hover:underline underline-offset-4 transition-colors"
                >
                  Major Arcana
                </Link>
                <span className="hidden sm:inline text-[#f5e7d0]/30" aria-hidden="true">
                  ·
                </span>
                <Link
                  to={localizePath("/yes-no-tarot", selectValue) as any}
                  className="rounded-full border border-[#f5e7d0]/15 bg-[#f5e7d0]/[0.04] px-3 py-2 text-center hover:text-[#faf2e4] hover:border-[#f5e7d0]/35 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:hover:underline underline-offset-4 transition-colors"
                >
                  Yes / No Tarot
                </Link>
              </div>
            </div>

            {/* Bottom-of-intro Scroll Cue */}
            <a
              href="#sanctuary"
              className="alm-reveal-5 relative z-10 mt-1 sm:mt-10 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#ead9c3] hover:text-[#faf2e4] transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </section>

          {/* 01 HERO SANCTUARY */}
          <section
            id="sanctuary"
            className="px-4 sm:px-6 lg:px-10 py-10 sm:py-20 border-b border-[#f5e7d0]/15"
          >
            <div className="max-w-5xl mx-auto flex flex-col gap-7 sm:gap-10">
              <FleuronKicker label="Unveil What the Stars & Arcana Whisper" />

              <div className="flex flex-col items-center text-center gap-4 sm:gap-5">
                <h2 className="font-display text-2xl sm:text-5xl font-extrabold tracking-tight leading-tight text-[#faf2e4] max-w-4xl [text-wrap:balance]">
                  {isEn
                    ? "An Archival Sanctuary for Tarot & Ank Shastra"
                    : t("lhero.head2")}
                </h2>
                <p className="text-[15px] sm:text-lg leading-relaxed text-[#e3cfb6]/90 max-w-prose [text-wrap:pretty]">
                  Step into an intuitive sanctuary for 78-card tarot divination and Vedic
                  numerology archetypes. Guided by modern AI and rooted in sacred tradition,
                  every reading stays private, reflective, and free.
                </p>

                <div className="flex w-full max-w-xs flex-col items-stretch justify-center gap-3 pt-1 sm:max-w-none sm:w-auto sm:flex-row sm:items-center sm:gap-4">
                  <Link
                    to={localizePath("/reading", selectValue) as any}
                    className="liquid-chrome-btn inline-flex min-h-12 w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-full px-5 sm:px-6 py-3 text-center text-sm font-bold"
                  >
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Begin Sacred Tarot Reading</span>
                  </Link>
                  <a
                    href="#numerology-matrix"
                    className="inline-flex min-h-12 w-full sm:w-auto max-w-full items-center justify-center rounded-full border border-[#f5e7d0]/30 bg-[#3a0c18]/75 px-5 sm:px-6 py-3 text-center text-sm font-semibold text-[#faf2e4] hover:border-[#f5e7d0]/60 transition-colors"
                  >
                    Calculate Vedic Numerology
                  </a>
                </div>
              </div>

              {/* Hero Media Frame with Ruled Archival Header */}
              <figure className="rounded-3xl liquid-chrome-card overflow-hidden">
                <div className="px-4 sm:px-5 py-3 border-b border-[#f5e7d0]/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#ead9c3]">
                  <span className="font-semibold uppercase tracking-[0.16em]">
                    Altar Plate · Major &amp; Minor Arcana
                  </span>
                  <span className="font-mono uppercase tracking-wider tabular-nums">
                    78 Cards · 13 Languages
                  </span>
                </div>
                <div className="p-3 sm:p-4">
                  <div className="overflow-hidden rounded-2xl border border-[#f5e7d0]/15">
                    <img
                      src={heroSrc}
                      onError={() => {
                        if (heroSrc !== HERO_IMG_FALLBACK) setHeroSrc(HERO_IMG_FALLBACK);
                      }}
                      referrerPolicy="no-referrer"
                      alt="Sunlit altar of fanned botanical tarot cards, brushed brass astrolabe, and dried marigold petals on archival ivory paper"
                      className="w-full h-[260px] sm:h-[380px] object-cover"
                    />
                  </div>
                </div>
                <figcaption className="px-5 py-3 border-t border-[#f5e7d0]/15 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#dfd0bc]">
                  <span>
                    Private, reflective, and free — no account or payment required
                  </span>
                  <span className="font-mono text-xs text-[#ead9c3] tabular-nums">
                    Edition 2026
                  </span>
                </figcaption>
              </figure>

              {/* Unified Hairline 5-Card Major Arcana Strip */}
              <div className="rounded-3xl liquid-chrome-card overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
                {FEATURED_ARCANA.map((card, idx) => (
                  <Link
                    key={card.slug}
                    to={localizePath(`/tarot/${card.slug}`, selectValue) as any}
                    className={`p-5 flex flex-col justify-between gap-2 hover:bg-white/[0.04] transition-colors duration-150 ${
                      idx < FEATURED_ARCANA.length - 1
                        ? "border-b lg:border-b-0 lg:border-r border-[#f5e7d0]/15"
                        : ""
                    } ${idx === 0 || idx === 2 ? "sm:border-r" : ""}`}
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ead9c3] tabular-nums">
                      Major Arcana · {card.roman}
                    </span>
                    <span className="font-display text-lg font-bold text-[#faf2e4]">
                      {card.name}
                    </span>
                    <span className="text-xs leading-snug text-[#dfd0bc]/90">
                      {card.desc}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 02 SANCTUARY CAPABILITIES (Alternating Band, 1:1 List / Plate Split) */}
          <section
            id="capabilities"
            className="bg-[#120307]/55 px-4 sm:px-6 lg:px-10 py-16 sm:py-20 border-b border-[#f5e7d0]/15"
          >
            <div className="max-w-5xl mx-auto flex flex-col gap-12">
              <div className="flex flex-col items-center text-center gap-4">
                <FleuronKicker
                  label={isEn ? "Sanctuary Capabilities" : t("lfeat.eyebrow")}
                />
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf2e4] [text-wrap:balance]">
                  {isEn
                    ? "Designed for Depth, Clarity & Sacred Reverence"
                    : t("lfeat.title")}
                </h2>
                <p className="text-base text-[#e3cfb6]/90 max-w-prose">
                  {isEn
                    ? "Explore a complete suite of traditional esoteric tools unified with modern artificial intelligence."
                    : t("lfeat.subtitle")}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left stacked ruled capability rows */}
                <div className="lg:col-span-7 rounded-3xl liquid-chrome-card divide-y divide-white/10">
                  <article className="p-6 sm:p-7 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#ead9c3]">
                      <span className="uppercase tracking-[0.14em]">
                        The Oracle&apos;s Altar
                      </span>
                      <span className="font-mono uppercase tabular-nums">
                        78 Hand-crafted Arcana
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#faf2e4]">
                      8 Sacred Tarot Spreads for Every Seeking
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                      Whether you seek the comprehensive 10-position Celtic Cross, romantic
                      clarity with the Love &amp; Soulmate spread, or concise daily direction,
                      each card draw honors traditional position symbolism and archetypal
                      resonance.
                    </p>
                    <Link
                      to={localizePath("/tarot", selectValue) as any}
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4 w-fit"
                    >
                      <span>Explore All Spreads</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>

                  <article className="p-6 sm:p-7 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#ead9c3]">
                      <span className="uppercase tracking-[0.14em]">Vedic Mathematics</span>
                      <span className="font-mono uppercase tabular-nums">Numbers 1–9</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#faf2e4]">
                      Mulank, Bhagyank &amp; Namank
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                      Reveal your root number, planetary lord, life destiny path, and name
                      vibration, mapped directly to corresponding Major Arcana tarot cards.
                    </p>
                    <Link
                      to={localizePath("/numerology", selectValue) as any}
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4 w-fit"
                    >
                      <span>Calculate Your Numbers</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>

                  <article className="p-6 sm:p-7 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#ead9c3]">
                      <span className="uppercase tracking-[0.14em]">Modern Intelligence</span>
                      <span className="font-mono uppercase tabular-nums">13 Languages</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#faf2e4]">
                      Deep Contextual AI Synthesis
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                      Readings weave together your question, card upright or reversed
                      positions, and Vedic energy pacing into grounded, empathetic insights in
                      13 languages.
                    </p>
                    <Link
                      to={localizePath("/reading", selectValue) as any}
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4 w-fit"
                    >
                      <span>Ask The Oracle</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>

                  <article className="p-6 sm:p-7 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#ead9c3]">
                      <span className="uppercase tracking-[0.14em]">Sacred Rituals</span>
                      <span className="font-mono uppercase">Client-Side Storage</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#faf2e4]">
                      Private Journal &amp; Daily Card Ritual
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                      Begin each morning by drawing a single card to anchor your intention.
                      Review your personal reading history, spot recurring archetypes, and
                      observe your cycles over months and years, stored privately in your
                      browser.
                    </p>
                    <Link
                      to={localizePath("/journal", selectValue) as any}
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4 w-fit"
                    >
                      <span>Open Sanctuary Journal</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>
                </div>

                {/* Right Archival Plates with Ruled Headers */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <figure className="rounded-3xl liquid-chrome-card overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-[#f5e7d0]/15 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#ead9c3]">
                      <span>Plate I</span>
                      <span>Oracle Draw</span>
                    </div>
                    <div className="p-3">
                      <div className="overflow-hidden rounded-2xl border border-[#f5e7d0]/15">
                        <img
                          src={plate1Src}
                          onError={() => {
                            if (plate1Src !== PLATE_1_FALLBACK) setPlate1Src(PLATE_1_FALLBACK);
                          }}
                          referrerPolicy="no-referrer"
                          alt="Hands gently drawing an illustrated vintage tarot card on a sunlit linen table"
                          className="w-full h-56 object-cover"
                        />
                      </div>
                    </div>
                    <figcaption className="px-4 pb-3.5 text-xs italic text-[#dfd0bc]">
                      Reflective oracle draw honoring upright and reversed orientations.
                    </figcaption>
                  </figure>

                  <figure className="rounded-3xl liquid-chrome-card overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-[#f5e7d0]/15 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#ead9c3]">
                      <span>Plate II</span>
                      <span>Navagraha Yantra</span>
                    </div>
                    <div className="p-3">
                      <div className="overflow-hidden rounded-2xl border border-[#f5e7d0]/15">
                        <img
                          src={plate2Src}
                          onError={() => {
                            if (plate2Src !== PLATE_2_FALLBACK) setPlate2Src(PLATE_2_FALLBACK);
                          }}
                          referrerPolicy="no-referrer"
                          alt="Vedic numerology sacred geometry yantra wheel mapping numbers 1 through 9 to Navagraha planetary lords"
                          className="w-full h-56 object-cover"
                        />
                      </div>
                    </div>
                    <figcaption className="px-4 pb-3.5 text-xs italic text-[#dfd0bc]">
                      Sacred geometry wheel mapping numbers 1 through 9 to Navagraha lords.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* 03 INTERACTIVE VEDIC NUMEROLOGY MATRIX */}
          <section
            id="numerology-matrix"
            className="px-4 sm:px-6 lg:px-10 py-16 sm:py-20 border-b border-[#f5e7d0]/15"
          >
            <div className="max-w-5xl mx-auto flex flex-col gap-10">
              <div className="flex flex-col items-center text-center gap-4">
                <FleuronKicker
                  label={isEn ? "Vedic Science of Numbers" : t("lnum.eyebrow")}
                />
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf2e4] [text-wrap:balance]">
                  {isEn ? "Instant Sacred Numerology Matrix" : t("lnum.title")}
                </h2>
                <p className="text-base text-[#e3cfb6]/90 max-w-prose">
                  {isEn
                    ? "Discover your Mulank (birth root) and Bhagyank (destiny vibration). Test your birth date live right now."
                    : t("lnum.subtitle")}
                </p>
              </div>

              <div className="rounded-3xl liquid-chrome-card overflow-hidden">
                <div className="px-6 py-4 border-b border-[#f5e7d0]/15 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#ead9c3]">
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#faf2e4]" aria-hidden="true" />
                    <span>Interactive Birth Date Test · Select Your Date of Birth</span>
                  </span>
                  <span className="font-mono">Ank Shastra Engine</span>
                </div>

                {/* Controls */}
                <div className="p-6 sm:p-8 border-b border-[#f5e7d0]/15 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#ead9c3]">
                      {t("lnum.day")}
                    </span>
                    <select
                      id="dob-day"
                      value={day}
                      onChange={(e) => setDay(Number(e.target.value))}
                      className="w-full min-h-11 rounded-xl border border-[#f5e7d0]/25 bg-[#2e0913]/80 px-3.5 py-2.5 text-sm text-[#faf2e4] tabular-nums focus:border-[#f5e7d0] focus:outline-none"
                    >
                      {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                        <option key={d} value={d} className="bg-[#23070f] text-[#faf2e4]">
                          {d}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#ead9c3]">
                      {t("lnum.month")}
                    </span>
                    <select
                      id="dob-month"
                      value={month}
                      onChange={(e) => setMonth(Number(e.target.value))}
                      className="w-full min-h-11 rounded-xl border border-[#f5e7d0]/25 bg-[#2e0913]/80 px-3.5 py-2.5 text-sm text-[#faf2e4] tabular-nums focus:border-[#f5e7d0] focus:outline-none"
                    >
                      {MONTH_KEYS.map((mk, idx) => (
                        <option
                          key={mk}
                          value={idx + 1}
                          className="bg-[#23070f] text-[#faf2e4]"
                        >
                          {t(mk)} ({idx + 1})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#ead9c3]">
                      {t("lnum.year")}
                    </span>
                    <select
                      id="dob-year"
                      value={year}
                      onChange={(e) => setYear(Number(e.target.value))}
                      className="w-full min-h-11 rounded-xl border border-[#f5e7d0]/25 bg-[#2e0913]/80 px-3.5 py-2.5 text-sm text-[#faf2e4] tabular-nums focus:border-[#f5e7d0] focus:outline-none"
                    >
                      {years.map((y) => (
                        <option key={y} value={y} className="bg-[#23070f] text-[#faf2e4]">
                          {y}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Output Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#f5e7d0]/15">
                  <div className="p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[#f5e7d0]/15 flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#ead9c3]">
                      Mulank (Root)
                    </span>
                    <span className="font-display text-5xl font-extrabold chrome-text tabular-nums my-1">
                      {mulank}
                    </span>
                    <span className="text-sm font-medium text-[#faf2e4]">
                      {archetype.planet}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[#f5e7d0]/15 flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#ead9c3]">
                      Bhagyank (Destiny)
                    </span>
                    <span className="font-display text-5xl font-extrabold chrome-text tabular-nums my-1">
                      {bhagyank}
                    </span>
                    <span className="text-sm font-medium text-[#faf2e4]">
                      Full Life Path
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col gap-1 justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#ead9c3]">
                      Tarot Archetype
                    </span>
                    <span className="font-display text-3xl font-bold text-[#faf2e4] leading-tight">
                      {archetype.tarot}
                    </span>
                    <span className="text-sm font-mono text-[#dfd0bc] tabular-nums">
                      Major Arcana {mulank}
                    </span>
                  </div>
                </div>

                {/* Summary & Deep Links */}
                <div className="p-6 sm:p-8 bg-[#120307]/55 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex flex-col gap-1 max-w-prose">
                    <h3 className="font-display text-xl font-bold text-[#faf2e4]">
                      {archetype.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                      Governed by {archetype.planet} and attuned to the archetype of{" "}
                      {archetype.tarot}. Core traits: {archetype.traits}.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 min-w-0">
                    <Link
                      to={
                        localizePath(
                          `/numerology/mulank-${mulank}-bhagyank-${bhagyank}`,
                          selectValue,
                        ) as any
                      }
                      className="text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4 tabular-nums"
                    >
                      Read {mulank} × {bhagyank} Match →
                    </Link>
                    <Link
                      to={localizePath("/numerology", selectValue) as any}
                      className="liquid-chrome-btn inline-flex max-w-full items-center justify-center rounded-full px-5 py-2.5 text-center text-xs font-bold uppercase tracking-wider"
                    >
                      Complete Forecast
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 04 THE SACRED RITUAL — Unified Hairline 3-Column Frame */}
          <section
            id="sacred-ritual"
            className="bg-[#120307]/55 px-4 sm:px-6 lg:px-10 py-16 sm:py-20 border-b border-[#f5e7d0]/15"
          >
            <div className="max-w-5xl mx-auto flex flex-col gap-10">
              <div className="flex flex-col items-center text-center gap-4">
                <FleuronKicker label={isEn ? "The Sacred Ritual" : t("lhow.eyebrow")} />
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf2e4]">
                  {isEn ? "How AstroFree Divines Your Path" : t("lhow.title")}
                </h2>
                <p className="text-base text-[#e3cfb6]/90 max-w-prose">
                  Three mindful steps designed to quiet modern noise and channel inner
                  clarity.
                </p>
              </div>

              <div className="rounded-3xl liquid-chrome-card overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
                <div className="p-7 sm:p-8 flex flex-col gap-3">
                  <span className="font-display text-4xl font-extrabold chrome-text tabular-nums">
                    01
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#faf2e4]">
                    Frame Your Sacred Intention
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                    Pause with an open question about love, work, or direction so the spread
                    acts as a focused mirror rather than noise.
                  </p>
                </div>
                <div className="p-7 sm:p-8 flex flex-col gap-3">
                  <span className="font-display text-4xl font-extrabold chrome-text tabular-nums">
                    02
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#faf2e4]">
                    Shuffle &amp; Draw Sacred Cards
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                    Select from 8 traditional spreads across the full 78-card deck, honoring
                    upright and reversed orientations authentically.
                  </p>
                </div>
                <div className="p-7 sm:p-8 flex flex-col gap-3">
                  <span className="font-display text-4xl font-extrabold chrome-text tabular-nums">
                    03
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#faf2e4]">
                    Synthesize Divine Clarity
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                    Receive calm, contextual interpretations weaving every card position
                    together in your preferred language.
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <Link
                  to={localizePath("/reading", selectValue) as any}
                  className="liquid-chrome-btn inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-sm font-bold whitespace-nowrap"
                >
                  Begin Your Personal Ritual
                </Link>
              </div>
            </div>
          </section>

          {/* 05 THE SACRED FORMATIONS (SPREADS) */}
          <section
            id="spreads"
            className="px-4 sm:px-6 lg:px-10 py-16 sm:py-20 border-b border-[#f5e7d0]/15"
          >
            <div className="max-w-5xl mx-auto flex flex-col gap-10">
              <div className="flex flex-col items-center text-center gap-4">
                <FleuronKicker
                  label={isEn ? "The Sacred Formations" : t("lhome.spreadsEye")}
                />
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf2e4]">
                  {isEn ? "Choose Your Gateway of Divination" : t("lhome.spreadsTitle")}
                </h2>
                <p className="text-base text-[#e3cfb6]/90 max-w-prose">
                  {t("lfeat.subtitle")}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SPREAD_META.map((s) => (
                  <article
                    key={s.to}
                    className="rounded-3xl liquid-chrome-card liquid-chrome-card-hover p-6 sm:p-7 flex flex-col justify-between gap-5"
                  >
                    <header className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f5e7d0]/15">
                      <h3 className="font-display text-xl font-bold text-[#faf2e4] min-w-0 break-words">
                        {isEn ? s.title : t(`lhome.${s.key}.title` as TranslationKey)}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-[#ead9c3] tabular-nums shrink-0">
                        {isEn ? s.cards : t(`lhome.${s.key}.cards` as TranslationKey)}
                      </span>
                    </header>
                    <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                      {isEn ? s.desc : t(`lhome.${s.key}.desc` as TranslationKey)}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-xs font-medium uppercase tracking-wider text-[#d6bfa3]">
                        {isEn ? s.meta : t(`lhome.${s.key}.badge` as TranslationKey)}
                      </span>
                      <Link
                        to={localizePath(s.to, selectValue) as any}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4"
                      >
                        <span>{s.cta}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  to={localizePath("/tarot", selectValue) as any}
                  className="liquid-chrome-btn inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider"
                >
                  <span>
                    {isEn ? "Browse All 8 Tarot Spreads" : t("lhome.browseSpreads")}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/hi"
                  localize={false}
                  onClick={() => setLanguage("hi")}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#f5e7d0]/30 bg-[#3a0c18]/75 px-6 py-3 text-xs font-semibold text-[#faf2e4] hover:border-[#f5e7d0]/60 transition-colors"
                >
                  <span>हिन्दी संस्करण (/hi)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          {/* 06 ESOTERIC FOUNDATIONS & UNIFIED HAIRLINE ARCHETYPE INDEX */}
          <section
            id="tarot-architecture"
            className="bg-[#120307]/55 px-4 sm:px-6 lg:px-10 py-16 sm:py-20 border-b border-[#f5e7d0]/15"
          >
            <div className="max-w-5xl mx-auto flex flex-col gap-10">
              <div className="flex flex-col items-center text-center gap-4">
                <FleuronKicker
                  label={isEn ? "Esoteric Foundations" : t("lhome.archEye")}
                />
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf2e4]">
                  {isEn ? "The Symbolic Architecture of Tarot" : t("lhome.archTitle")}
                </h2>
                <p className="text-base text-[#e3cfb6]/90 max-w-prose">
                  {t("lhome.archSub")}
                </p>
              </div>

              <div className="rounded-3xl liquid-chrome-card overflow-hidden grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
                <div className="p-7 sm:p-8 flex flex-col gap-4">
                  <div className="flex items-center gap-2.5 text-[#ead9c3]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      22 Archetypal Keys
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#faf2e4]">
                    {t("lhome.majorTitle")}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#e3cfb6]/90">
                    {t("lhome.majorBody")}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4 text-sm">
                    <Link
                      to={
                        localizePath(
                          "/major-arcana-tarot-cards-meanings",
                          selectValue,
                        ) as any
                      }
                      className="font-semibold text-[#faf2e4] hover:underline underline-offset-4"
                    >
                      {t("lhome.majorTag1")} →
                    </Link>
                    <Link
                      to={
                        localizePath(
                          "/what-do-reversed-tarot-cards-mean",
                          selectValue,
                        ) as any
                      }
                      className="text-[#ead9c3] hover:text-[#faf2e4] hover:underline underline-offset-4"
                    >
                      {t("guideHub.g5Title")} →
                    </Link>
                  </div>
                </div>

                <div className="p-7 sm:p-8 flex flex-col gap-4">
                  <div className="flex items-center gap-2.5 text-[#ead9c3]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      56 Cards · Four Elemental Planes
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#faf2e4]">
                    {t("lhome.minorTitle")}
                  </h3>
                  <ul className="flex flex-col gap-2.5 text-[15px] leading-relaxed text-[#dfd0bc]">
                    <li>
                      <strong className="text-[#faf2e4]">{t("lhome.suit1Title")}</strong>{" "}
                      {t("lhome.suit1Desc")}
                    </li>
                    <li>
                      <strong className="text-[#faf2e4]">{t("lhome.suit2Title")}</strong>{" "}
                      {t("lhome.suit2Desc")}
                    </li>
                    <li>
                      <strong className="text-[#faf2e4]">{t("lhome.suit3Title")}</strong>{" "}
                      {t("lhome.suit3Desc")}
                    </li>
                    <li>
                      <strong className="text-[#faf2e4]">{t("lhome.suit4Title")}</strong>{" "}
                      {t("lhome.suit4Desc")}
                    </li>
                  </ul>
                  <div className="pt-2">
                    <Link
                      to={localizePath("/guide/tarot-card-meanings", selectValue) as any}
                      className="text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4"
                    >
                      {t("lfooter.w2")} →
                    </Link>
                  </div>
                </div>
              </div>

              {/* Unified Hairline 12-Card Archetype Index */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#faf2e4]">
                    {t("lhome.majDirTitle")}
                  </h3>
                  <Link
                    to={
                      localizePath(
                        "/major-arcana-tarot-cards-meanings",
                        selectValue,
                      ) as any
                    }
                    className="text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4"
                  >
                    {t("lhome.majDirLink")} →
                  </Link>
                </div>

                <div className="rounded-3xl liquid-chrome-card overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                  {MAJOR_CARD_META.map((card, idx) => (
                    <Link
                      key={card.slug}
                      to={localizePath(`/tarot/${card.slug}`, selectValue) as any}
                      className={`p-4 sm:p-5 hover:bg-white/[0.04] transition-colors border-[#f5e7d0]/15 ${
                        idx < 10 ? "border-b" : "border-b-0"
                      } ${idx < 9 ? "sm:border-b" : "sm:border-b-0"} ${
                        idx < 8 ? "lg:border-b" : "lg:border-b-0"
                      } ${idx % 2 === 0 ? "border-r" : "border-r-0"} ${
                        idx % 3 !== 2 ? "sm:border-r" : "sm:border-r-0"
                      } ${idx % 4 !== 3 ? "lg:border-r" : "lg:border-r-0"}`}
                    >
                      <div className="font-mono text-[11px] font-semibold text-[#ead9c3] tabular-nums">
                        {t("lhome.keyPrefix")} {card.number}
                      </div>
                      <div className="font-display text-sm sm:text-base font-bold leading-snug text-[#faf2e4] mt-1 break-words">
                        {t(`lhome.${card.key}.name` as TranslationKey)}
                      </div>
                      <div className="text-xs text-[#d6bfa3] mt-0.5 leading-snug break-words">
                        {t(`lhome.${card.key}.theme` as TranslationKey)}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 07 ANCIENT INDIAN NUMEROLOGY: SACRED TRIAD & UNIFIED 9 PLANETARY LORDS */}
          <section
            id="navagraha"
            className="px-4 sm:px-6 lg:px-10 py-16 sm:py-20 border-b border-[#f5e7d0]/15"
          >
            <div className="max-w-5xl mx-auto flex flex-col gap-10">
              <div className="flex flex-col items-center text-center gap-4">
                <FleuronKicker
                  label={isEn ? "Ancient Indian Numerology" : t("lhome.triadEye")}
                />
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf2e4] [text-wrap:balance]">
                  {isEn
                    ? "The Sacred Triad: Mulank, Bhagyank & Namank"
                    : t("lhome.triadTitle")}
                </h2>
                <p className="text-base text-[#e3cfb6]/90 max-w-prose">
                  {t("lhome.triadSub")}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <article className="rounded-3xl liquid-chrome-card liquid-chrome-card-hover p-7 flex flex-col justify-between gap-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#ead9c3]">
                      {t("lhome.triad1Eye")}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#faf2e4]">
                      {t("lhome.triad1Title")}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#e3cfb6]/90">
                      {t("lhome.triad1Body")}
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-[#f5e7d0]/15">
                    <Link
                      to={localizePath("/numerology/mulank", selectValue) as any}
                      className="text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4"
                    >
                      {t("lhome.triad1Cta")} →
                    </Link>
                  </footer>
                </article>

                <article className="rounded-3xl liquid-chrome-card liquid-chrome-card-hover p-7 flex flex-col justify-between gap-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#ead9c3]">
                      {t("lhome.triad2Eye")}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#faf2e4]">
                      {t("lhome.triad2Title")}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#e3cfb6]/90">
                      {t("lhome.triad2Body")}
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-[#f5e7d0]/15">
                    <Link
                      to={localizePath("/bhagyank-calculator", selectValue) as any}
                      className="text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4"
                    >
                      {t("lhome.triad2Cta")} →
                    </Link>
                  </footer>
                </article>

                <article className="rounded-3xl liquid-chrome-card liquid-chrome-card-hover p-7 flex flex-col justify-between gap-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#ead9c3]">
                      {t("lhome.triad3Eye")}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#faf2e4]">
                      {t("lhome.triad3Title")}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#e3cfb6]/90">
                      {t("lhome.triad3Body")}
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-[#f5e7d0]/15">
                    <Link
                      to={localizePath("/namank-calculator", selectValue) as any}
                      className="text-sm font-semibold text-[#faf2e4] hover:underline underline-offset-4"
                    >
                      {t("lhome.triad3Cta")} →
                    </Link>
                  </footer>
                </article>
              </div>

              {/* Unified Hairline 9 Planetary Lords Matrix */}
              <div className="rounded-3xl liquid-chrome-card overflow-hidden">
                <div className="px-6 py-4 border-b border-[#f5e7d0]/15 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#faf2e4]">
                    {t("lhome.lordsTitle")}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#ead9c3] tabular-nums">
                    Navagraha · 1–9
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3">
                  {lordKeys.map((num, idx) => (
                    <div
                      key={num}
                      className={`p-5 border-[#f5e7d0]/15 ${
                        idx < 6 ? "md:border-b" : "md:border-b-0"
                      } ${idx < 8 ? "border-b" : ""} ${
                        idx % 3 !== 2 ? "md:border-r" : ""
                      }`}
                    >
                      <strong className="chrome-text text-sm block tabular-nums">
                        {t(`lhome.lord${num}Title` as TranslationKey)}
                      </strong>
                      <span className="text-xs sm:text-[13px] text-[#e3cfb6]/90 mt-1 block leading-snug">
                        {t(`lhome.lord${num}Desc` as TranslationKey)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 08 COMPREHENSIVE EDITORIAL TREATISE */}
          <section
            id="treatise"
            className="bg-[#17040a]/80 px-4 sm:px-6 lg:px-10 py-16 sm:py-20 border-b border-[#f5e7d0]/15"
          >
            <div className="max-w-3xl mx-auto flex flex-col gap-10">
              <div className="text-center flex flex-col gap-4">
                <FleuronKicker label={t("lhome.treatiseEye")} />
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#faf2e4] [text-wrap:balance]">
                  {t("lhome.treatiseTitle")}
                </h2>
                <p className="text-base text-[#e3cfb6]/90 max-w-2xl mx-auto leading-relaxed">
                  {t("lhome.treatiseSub")}
                </p>
              </div>

              <div className="rounded-3xl liquid-chrome-card p-6 sm:p-10 space-y-8 text-[15px] leading-[1.75] text-[#e3cfb6]/95">
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#faf2e4]">
                    {t("lhome.tSec1Title")}
                  </h3>
                  <p className="first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-[#faf2e4] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85]">
                    {t("lhome.tSec1P1")}
                  </p>
                  <p>{t("lhome.tSec1P2")}</p>
                </div>

                <div className="pt-6 border-t border-[#f5e7d0]/15 space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#faf2e4]">
                    {t("lhome.tSec2Title")}
                  </h3>
                  <p>{t("lhome.tSec2P1")}</p>
                  <p>{t("lhome.tSec2P2")}</p>
                </div>

                <div className="pt-6 border-t border-[#f5e7d0]/15 space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#faf2e4]">
                    {t("lhome.tSec3Title")}
                  </h3>
                  <p>{t("lhome.tSec3P1")}</p>
                  <ul className="list-disc pl-5 space-y-2 text-[#dfd0bc]">
                    {lordKeys.map((num) => (
                      <li key={num}>{t(`lhome.tSec3B${num}` as TranslationKey)}</li>
                    ))}
                  </ul>
                  <p>{t("lhome.tSec3P2")}</p>
                </div>

                <div className="pt-6 border-t border-[#f5e7d0]/15 space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#faf2e4]">
                    {t("lhome.tSec4Title")}
                  </h3>
                  <p>{t("lhome.tSec4P1")}</p>
                  <p>{t("lhome.tSec4P2")}</p>
                </div>

                <div className="pt-6 border-t border-[#f5e7d0]/15 space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#faf2e4]">
                    {t("lhome.tSec5Title")}
                  </h3>
                  <p>{t("lhome.tSec5P1")}</p>
                  <p>{t("lhome.tSec5P2")}</p>
                </div>
              </div>
            </div>
          </section>

          {/* 09 FAQ & COMPACT EDITORIAL COLOPHON */}
          <section
            id="faq"
            className="bg-[#120307]/55 px-4 sm:px-6 lg:px-10 py-16 sm:py-20"
          >
            <div className="max-w-3xl mx-auto flex flex-col gap-10">
              <div className="text-center flex flex-col gap-4">
                <FleuronKicker
                  label={isEn ? "Frequently Asked Questions" : t("lhome.faqEye")}
                />
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#faf2e4]">
                  {isEn
                    ? "Everything You Need to Know About AstroFree"
                    : t("lhome.faqTitle")}
                </h2>
              </div>

              {/* Unified Hairline FAQ Accordion with Smooth Grid Transition */}
              <div className="rounded-3xl liquid-chrome-card overflow-hidden divide-y divide-white/10">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  const panelId = `almanac-faq-panel-${idx}`;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full min-h-14 flex items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-bold text-[#faf2e4] hover:bg-white/[0.03] transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 text-[#ead9c3] transition-transform duration-200 shrink-0 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        id={panelId}
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0 pointer-events-none"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-6 pb-5 pt-1 text-[15px] leading-relaxed text-[#e3cfb6]/95">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Compact Editorial Colophon Bar */}
              <div className="rounded-2xl liquid-chrome-card px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-[#faf2e4]">
                    AstroFree Editorial Desk · Tarot &amp; Numerology Research
                  </span>
                  <span className="text-xs text-[#d6bfa3] tabular-nums">
                    Published Jul 15, 2026 · Updated Dec 11, 2026 · {t("lhome.authorReadTime")}
                  </span>
                </div>
                <div className="flex items-center gap-5 text-xs font-semibold shrink-0">
                  <Link
                    to={localizePath("/editorial-policy", selectValue) as any}
                    className="text-[#faf2e4] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Editorial Policy
                  </Link>
                  <Link
                    to={localizePath("/about", selectValue) as any}
                    className="text-[#ead9c3] hover:text-[#faf2e4] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Methodology
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* RIGHT SLIM FOLIO EDITION RAIL (Live Chapter & DOB Match Link) */}
        <aside className="hidden lg:flex flex-col border-l border-[#f5e7d0]/15 px-3 py-10">
          <div className="sticky top-24 flex flex-col items-center gap-6 text-center">
            <div className="pb-4 border-b border-[#f5e7d0]/15 w-full">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ead9c3] tabular-nums block">
                {activeChapterMeta.num} / 09
              </span>
              <span className="text-xs font-medium text-[#faf2e4] mt-1 block">
                {activeChapterMeta.label}
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="text-lg text-[#ead9c3]" aria-hidden="true">
                ✽
              </span>
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#d6bfa3] leading-tight">
                78 Keys · 13 Langs
              </span>
            </div>

            <div className="w-full pt-4 border-t border-[#f5e7d0]/15 flex flex-col gap-2">
              <span className="font-mono text-[11px] text-[#ead9c3] tabular-nums">
                M{mulank} × B{bhagyank}
              </span>
              <Link
                to={
                  localizePath(
                    `/numerology/mulank-${mulank}-bhagyank-${bhagyank}`,
                    selectValue,
                  ) as any
                }
                className="w-full rounded-full border border-[#f5e7d0]/30 bg-[#3a0c18]/75 py-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-[#faf2e4] hover:border-[#f5e7d0]/60 transition-colors"
              >
                View Match
              </Link>
              <a
                href="#numerology-matrix"
                className="text-[11px] text-[#d6bfa3] hover:text-[#faf2e4] hover:underline underline-offset-4"
              >
                Live Matrix
              </a>
            </div>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
}
