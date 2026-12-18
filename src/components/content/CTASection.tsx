import { Link } from "@/components/LocalizedLink";
import { Sparkles, ArrowRight } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { isMirroredLocalizedPath, localizePath } from "@/locales";

interface Props {
  title: string;
  body: string;
  ctaLabel: string;
  to:
    | "/reading"
    | "/reading/question"
    | "/numerology"
    | "/numerology/mulank"
    | "/numerology/bhagyank"
    | "/numerology/namank"
    | "/numerology/compatibility"
    | "/bhagyank-calculator"
    | "/namank-calculator"
    | "/loshu-grid-calculator"
    | "/tarot"
    | "/tarot/one-card"
    | "/tarot/three-card"
    | "/tarot/love"
    | "/tarot/celtic-cross"
    | "/career-tarot-reading"
    | "/yes-no-tarot";
  search?: Record<string, string | undefined>;
}

/** Shared conversion block at the end of every content page. */
export function CTASection({ title, body, ctaLabel, to, search }: Props) {
  const t = useTranslate();
  const [language] = useLanguage();
  const resolvedTo = isMirroredLocalizedPath(to) ? localizePath(to, language) : to;

  return (
    <GlassCard className="relative overflow-hidden p-8 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,color-mix(in_oklab,var(--gold)_14%,transparent),transparent_70%)]"
      />
      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden />
          {t("common.freeNoSignup")}
        </span>
        <h2 className="mt-4 font-display text-2xl aurora-text sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-base sm:text-sm leading-relaxed text-muted-foreground">
          {body}
        </p>
        <Link
          to={resolvedTo as any}
          search={search}
          className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--gold-btn-start),var(--gold-btn-mid)_55%,var(--gold-btn-end))] px-6 py-3 text-base sm:text-sm font-medium text-primary-foreground shadow-glow-gold transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {ctaLabel}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </GlassCard>
  );
}
