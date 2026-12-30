import { type ReactNode, useEffect, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Link } from "@/components/LocalizedLink";
import { ArrowDown, Moon, Sun } from "@/components/icons";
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
} from "@/locales";
import { getShellUi } from "@/locales/shell-home-i18n";
import { cn } from "@/lib/utils";

export interface FolioChapter {
  id: string;
  num: string;
  label: string;
}

export function FleuronKicker({
  label,
  className,
  align = "center",
}: {
  label: string;
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 w-full",
        align === "center" ? "justify-center max-w-xl mx-auto" : "justify-start",
        className,
      )}
    >
      {align === "center" && (
        <span className="h-px flex-1 bg-[#f5e7d0]/15" aria-hidden="true" />
      )}
      <span className="text-[#ead9c3] text-xs leading-none shrink-0" aria-hidden="true">
        ✽
      </span>
      <span className="min-w-0 text-center sm:text-left text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#ead9c3] leading-snug break-words">
        {label}
      </span>
      <span className="text-[#ead9c3] text-xs leading-none shrink-0" aria-hidden="true">
        ✽
      </span>
      <span className="h-px flex-1 min-w-3 bg-[#f5e7d0]/15" aria-hidden="true" />
    </div>
  );
}

export function FolioPlateHeader({
  left,
  right,
  className,
}: {
  left: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "px-4 sm:px-5 py-2.5 border-b border-[#f5e7d0]/15 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#ead9c3]",
        className,
      )}
    >
      <span className="min-w-0 break-words">{left}</span>
      {right ? <span className="tabular-nums shrink-0">{right}</span> : null}
    </div>
  );
}

interface FolioShellProps {
  children: ReactNode;
  afterMain?: ReactNode;
  /** Optional explicit chapters for the left rail; if omitted, sections with IDs are auto-discovered. */
  chapters?: FolioChapter[];
  /** Label shown in the left rail under AstroFree. */
  folioLabel?: string;
  /** Label shown in the right slim rail below the fleuron. */
  rightTag?: string;
  /** Optional width constraint for the centered reading column. */
  mainClassName?: string;
  /** Show subtle particle background (false by default on long reading pages for optimal smoothness). */
  particles?: boolean;
  /** Show mouse spotlight (false by default on deep article pages). */
  spotlight?: boolean;
  /** Optional extra quick CTA element inside the right slim rail. */
  rightSlot?: ReactNode;
}

const DEFAULT_SHORTCUTS = [
  { to: "/", num: "01", key: "navSanctuary" },
  { to: "/tarot", num: "02", key: "navTarot" },
  { to: "/tarot/celtic-cross", num: "03", key: "navSpreads" },
  { to: "/numerology", num: "04", key: "navNumerology" },
  { to: "/guide", num: "05", key: "navGuides" },
  { to: "/reading", num: "06", key: "navReading" },
] as const;

function shortenHeading(text: string): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (cleaned.length <= 20) return cleaned;
  const words = cleaned.split(" ");
  let out = "";
  for (const w of words) {
    if (!out) out = w;
    else if ((out + " " + w).length <= 19) out += " " + w;
    else break;
  }
  return out.length < cleaned.length ? `${out}…` : out;
}

/**
 * Shared 3-zone editorial folio shell used across AstroFree content, spread,
 * hub, guide, and policy pages so the entire site shares one cohesive layout
 * while preserving the native dark/light burgundy-and-cream theme.
 */
export function FolioShell({
  children,
  afterMain,
  chapters: explicitChapters,
  folioLabel = "Almanac · 2026",
  rightTag = "78 Keys · 13 Langs",
  mainClassName = "max-w-4xl",
  particles = false,
  spotlight = false,
  rightSlot,
}: FolioShellProps) {
  const t = useTranslate();
  const [language, setLanguage] = useLanguage();
  const resolvedTheme = useResolvedTheme();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const pathLocale = getLocaleFromPath(pathname);
  const selectValue: Language =
    pathLocale.meta.routePrefix !== null ? pathLocale.meta.code : language;
  const shellUi = getShellUi(selectValue);
  const resolvedRightTag = rightTag === "78 Keys · 13 Langs" ? shellUi.rightTag : rightTag;

  const [discoveredChapters, setDiscoveredChapters] = useState<FolioChapter[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const chapters = explicitChapters && explicitChapters.length > 0
    ? explicitChapters
    : discoveredChapters;

  // Auto-discover sections inside <main data-folio-main> so every page gets a live chapter rail.
  useEffect(() => {
    if (explicitChapters && explicitChapters.length > 0) {
      setActiveId((prev) =>
        explicitChapters.some((c) => c.id === prev) ? prev : explicitChapters[0].id,
      );
      return;
    }
    const rafId = window.requestAnimationFrame(() => {
      const mainEl = document.querySelector<HTMLElement>("[data-folio-main]");
      if (!mainEl) {
        setDiscoveredChapters([]);
        return;
      }
      const sections = Array.from(mainEl.querySelectorAll<HTMLElement>("section[id]"));
      const items: FolioChapter[] = [];
      for (const sec of sections) {
        const heading = sec.querySelector<HTMLElement>("h2, h3");
        const raw = heading?.textContent?.trim();
        if (!raw) continue;
        items.push({
          id: sec.id,
          num: String(items.length + 1).padStart(2, "0"),
          label: shortenHeading(raw),
        });
        if (items.length >= 10) break;
      }
      setDiscoveredChapters(items);
      setActiveId((prev) => (items.some((c) => c.id === prev) ? prev : (items[0]?.id ?? "")));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, explicitChapters]);

  // Track active section in view.
  useEffect(() => {
    if (chapters.length === 0 || typeof IntersectionObserver === "undefined") return;
    const elements = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters]);

  // Smooth scroll progress bar via rAF.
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
  }, [pathname]);

  function handleLanguageChange(next: Language) {
    setLanguage(next);
    const stripped = stripLocalePrefix(pathname);
    void navigate({
      to: localizePath(stripped, next),
      search: true,
    } as any);
  }

  const activeIndex = chapters.findIndex((c) => c.id === activeId);
  const activeMeta = activeIndex >= 0 ? chapters[activeIndex] : chapters[0];
  const progressPercent = Math.round(scrollProgress * 100);
  const totalCount = String(chapters.length || 1).padStart(2, "0");

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-background text-foreground antialiased">
      <AuroraBackground />
      {particles && <ParticleBackground count={35} />}
      {spotlight && <Spotlight />}
      <LandingNav />

      <div className="relative z-10 w-full grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[172px_minmax(0,1fr)_136px] pt-24 lg:pt-20">
        {/* LEFT NUMBERED FOLIO PAGER RAIL */}
        <aside className="hidden lg:flex flex-col border-r border-[#f5e7d0]/15 px-3.5 py-10">
          <div className="sticky top-24 flex flex-col gap-5">
            <div className="pb-4 border-b border-[#f5e7d0]/15">
              <Link
                to={localizePath("/", selectValue) as any}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ead9c3] hover:text-[#faf2e4] transition-colors"
              >
                AstroFree
              </Link>
              <p className="mt-1 text-xs text-[#d6bfa3] tabular-nums truncate">
                {folioLabel}
              </p>
            </div>

            {/* Live reading progress bar */}
            <div className="flex flex-col gap-1.5" aria-hidden="true">
              <div className="flex items-center justify-end text-[11px] text-[#d6bfa3] tabular-nums">
                <span className="font-mono">{progressPercent}%</span>
              </div>
              <div className="h-px w-full bg-[#f5e7d0]/15 overflow-hidden">
                <div
                  className="h-full w-full origin-left bg-[#faf2e4] transition-transform duration-150"
                  style={{ transform: `scaleX(${scrollProgress})` }}
                />
              </div>
            </div>

            {chapters.length > 0 ? (
              <nav aria-label={shellUi.pageSectionsAria} className="flex flex-col gap-0.5">
                {chapters.map((ch) => {
                  const isActive = activeMeta?.id === ch.id;
                  return (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      className={cn(
                        "flex items-baseline gap-2 rounded-xl px-2.5 py-1.5 text-xs transition-colors duration-150",
                        isActive
                          ? "bg-[#f5e7d0]/[0.06] text-[#faf2e4] font-semibold"
                          : "text-[#d6bfa3]/80 hover:text-[#faf2e4] hover:bg-white/[0.04]",
                      )}
                    >
                      <span className="font-mono text-[11px] tabular-nums opacity-75 shrink-0">
                        {ch.num}
                      </span>
                      <span className="truncate">{ch.label}</span>
                    </a>
                  );
                })}
              </nav>
            ) : (
              <nav aria-label={shellUi.sanctuaryNavAria} className="flex flex-col gap-0.5">
                {DEFAULT_SHORTCUTS.map((item) => {
                  const target = localizePath(item.to, selectValue);
                  const isActive = stripLocalePrefix(pathname) === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={target as any}
                      className={cn(
                        "flex items-baseline gap-2 rounded-xl px-2.5 py-1.5 text-xs transition-colors duration-150 whitespace-nowrap",
                        isActive
                          ? "bg-[#f5e7d0]/[0.06] text-[#faf2e4] font-semibold"
                          : "text-[#d6bfa3]/80 hover:text-[#faf2e4] hover:bg-white/[0.04]",
                      )}
                    >
                      <span className="font-mono text-[11px] tabular-nums opacity-75 shrink-0">
                        {item.num}
                      </span>
                      <span>{shellUi[item.key]}</span>
                    </Link>
                  );
                })}
              </nav>
            )}

            {/* Quick Language & Theme Controls */}
            <div className="pt-4 border-t border-[#f5e7d0]/15 flex flex-col gap-2.5">
              <label className="flex flex-col gap-1">
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#d6bfa3]/80">
                  {t("lnav.language")}
                </span>
                <select
                  aria-label={t("lnav.language")}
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
                aria-label={resolvedTheme === "light" ? shellUi.switchToDark : shellUi.switchToLight}
              >
                <span>{resolvedTheme === "light" ? shellUi.darkMode : shellUi.lightMode}</span>
                {resolvedTheme === "light" ? (
                  <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </aside>

        {/* CENTRAL WORKSPACE */}
        <div className="min-w-0 w-full flex flex-col">
          <main
            data-folio-main
            className={cn(
              "relative mx-auto w-full min-w-0 px-4 pb-20 pt-8 sm:px-6 lg:px-10 sm:pt-12",
              mainClassName,
            )}
          >
            {children}
          </main>
          {afterMain && (
            <div className={cn("relative mx-auto w-full min-w-0 px-4 pb-10 sm:px-6 lg:px-10", mainClassName)}>
              {afterMain}
            </div>
          )}
        </div>

        {/* RIGHT SLIM FOLIO EDITION RAIL */}
        <aside className="hidden lg:flex flex-col border-l border-[#f5e7d0]/15 px-3 py-10">
          <div className="sticky top-24 flex flex-col items-center gap-6 text-center">
            <div className="pb-4 border-b border-[#f5e7d0]/15 w-full">
              {chapters.length > 0 && activeMeta ? (
                <>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ead9c3] tabular-nums block">
                    {activeMeta.num} / {totalCount}
                  </span>
                  <span className="text-xs font-medium text-[#faf2e4] mt-1 block truncate">
                    {activeMeta.label}
                  </span>
                </>
              ) : (
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ead9c3] tabular-nums block">
                  {progressPercent}%
                </span>
              )}
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="text-lg text-[#ead9c3]" aria-hidden="true">
                ✽
              </span>
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#d6bfa3] leading-tight">
                {resolvedRightTag}
              </span>
            </div>

            {rightSlot ? (
              <div className="w-full pt-4 border-t border-[#f5e7d0]/15 flex flex-col gap-2">
                {rightSlot}
              </div>
            ) : (
              <div className="w-full pt-4 border-t border-[#f5e7d0]/15 flex flex-col gap-2">
                <Link
                  to={localizePath("/reading", selectValue) as any}
                  className="w-full rounded-full border border-[#f5e7d0]/30 bg-[#3a0c18]/75 py-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-[#faf2e4] hover:border-[#f5e7d0]/60 transition-colors"
                >
                  {shellUi.drawCard}
                </Link>
                <Link
                  to={localizePath("/numerology", selectValue) as any}
                  className="text-[11px] text-[#d6bfa3] hover:text-[#faf2e4] hover:underline underline-offset-4"
                >
                  {shellUi.calculator}
                </Link>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="mt-1 inline-flex items-center justify-center gap-1 text-[11px] text-[#d6bfa3] hover:text-[#faf2e4] transition-colors"
                >
                  <ArrowDown className="h-3 w-3 rotate-180" aria-hidden="true" />
                  <span>{shellUi.top}</span>
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
}
