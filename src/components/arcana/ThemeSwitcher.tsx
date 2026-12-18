import { useEffect, useState } from "react";
import { Moon, Sun } from "@/components/icons";
import { cn } from "@/lib/utils";
import { setThemePreference, toggleTheme, useResolvedTheme } from "@/lib/theme";
import { useTranslate } from "@/lib/i18n";

interface ThemeSwitcherProps {
  variant?: "icon" | "segmented";
  className?: string;
}

/**
 * Day / Night mode switcher synced to the shared theme store.
 * Avoids hydration mismatch by deferring active light-state visuals until mounted.
 */
export function ThemeSwitcher({ variant = "icon", className }: ThemeSwitcherProps) {
  const resolved = useResolvedTheme();
  const t = useTranslate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolved === "light";
  const lightLabel = t("settings.light");
  const darkLabel = t("settings.dark");
  const nextLabel = isLight ? darkLabel : lightLabel;

  if (variant === "segmented") {
    return (
      <div
        role="group"
        aria-label={t("settings.theme")}
        className={cn(
          "grid grid-cols-2 gap-1 rounded-full border border-border bg-secondary/55 p-1 backdrop-blur-sm",
          className,
        )}
      >
        <button
          type="button"
          onClick={() => setThemePreference("light")}
          aria-pressed={isLight}
          className={cn(
            "flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200",
            isLight
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Sun className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          <span>{lightLabel}</span>
        </button>
        <button
          type="button"
          onClick={() => setThemePreference("dark")}
          aria-pressed={!isLight}
          className={cn(
            "flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200",
            !isLight
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Moon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          <span>{darkLabel}</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleTheme()}
      aria-label={`${t("settings.theme")}: ${nextLabel}`}
      title={`${t("settings.theme")}: ${nextLabel}`}
      aria-pressed={isLight}
      className={cn(
        "relative grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[#f5e7d0]/20 bg-[#f5e7d0]/[0.06] text-[#faf2e4] shadow-[inset_0_1px_1px_rgba(255,248,235,0.2)] transition-all duration-200 hover:border-[#f5e7d0]/40 hover:bg-[#f5e7d0]/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [.light_&]:border-[#4a1220]/20 [.light_&]:bg-[#4a1220]/[0.06] [.light_&]:text-[#3b0b17] [.light_&]:shadow-none [.light_&]:hover:border-[#4a1220]/35 [.light_&]:hover:bg-[#4a1220]/[0.12]",
        className,
      )}
    >
      <Sun
        className={cn(
          "h-4 w-4 transition-all duration-300",
          isLight ? "scale-0 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100",
        )}
        strokeWidth={1.7}
        aria-hidden="true"
      />
      <Moon
        className={cn(
          "absolute h-4 w-4 transition-all duration-300",
          isLight ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0",
        )}
        strokeWidth={1.7}
        aria-hidden="true"
      />
    </button>
  );
}
