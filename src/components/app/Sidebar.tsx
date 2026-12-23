import { useEffect, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Link } from "@/components/LocalizedLink";
import { Globe } from "@/components/icons";
import { cn } from "@/lib/utils";
import { Brand } from "@/components/arcana/Brand";
import { ThemeSwitcher } from "@/components/arcana/ThemeSwitcher";
import { appNavItems } from "@/lib/nav";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { LANGUAGE_OPTIONS, type Language } from "@/lib/language";
import {
  getLocaleFromPath,
  isMirroredLocalizedPath,
  localizePath,
  stripLocalePrefix,
} from "@/locales";

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const t = useTranslate();
  const [language, setLanguage] = useLanguage();
  const navigate = useNavigate();

  const pathLocale = getLocaleFromPath(pathname);
  const selectValue: Language = pathLocale.meta.routePrefix !== null ? pathLocale.meta.code : language;

  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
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

  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col p-4">
      <div className="liquid-chrome-card flex h-full flex-col rounded-3xl p-4">
        <div className="px-2 py-3 border-b border-[#f5e7d0]/15">
          <Brand />
          <div className="mt-3 flex flex-col gap-1">
            <div className="flex items-center justify-between text-[11px] text-[#d6bfa3] tabular-nums">
              <span className="uppercase tracking-[0.14em]">Almanac · 2026</span>
              <span className="font-mono">{Math.round(scrollProgress * 100)}%</span>
            </div>
            <div className="h-px w-full bg-[#f5e7d0]/15 overflow-hidden">
              <div
                className="h-full w-full origin-left bg-[#faf2e4] transition-transform duration-150"
                style={{ transform: `scaleX(${scrollProgress})` }}
              />
            </div>
          </div>
        </div>
        <nav className="mt-4 flex flex-1 flex-col gap-1">
          {appNavItems.map((item, idx) => {
            const target = isMirroredLocalizedPath(item.to)
              ? localizePath(item.to, selectValue)
              : item.to;
            const active = stripLocalePrefix(pathname) === item.to;
            return (
              <Link
                key={item.titleKey}
                to={target as any}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all",
                  active
                    ? "bg-[#f5e7d0]/[0.06] text-[#faf2e4] font-semibold border border-[#f5e7d0]/15"
                    : "text-[#d6bfa3]/85 hover:bg-white/[0.04] hover:text-[#faf2e4]",
                )}
              >
                <span className="font-mono text-[10px] tabular-nums opacity-60 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <item.icon
                  className={cn(
                    "h-4 w-4 shrink-0",
                    active && "text-[#ead9c3]",
                  )}
                  strokeWidth={1.6}
                />
                <span className="truncate">{t(item.titleKey)}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 border-t border-border pt-3">
          <div>
            <div className="mb-1.5 px-1 text-[11px] uppercase tracking-wider text-muted-foreground">
              {t("settings.theme")}
            </div>
            <ThemeSwitcher variant="segmented" />
          </div>
          <div>
            <label
              htmlFor="sidebar-lang-select"
              className="mb-1.5 flex items-center gap-1.5 px-1 text-[11px] uppercase tracking-wider text-muted-foreground"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("lnav.language")}</span>
            </label>
            <select
              id="sidebar-lang-select"
              value={selectValue}
              onChange={(e) => handleLanguageChange(e.target.value as Language)}
              className="h-10 w-full cursor-pointer rounded-xl border border-border bg-secondary/40 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-popover text-popover-foreground">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </aside>
  );
}
