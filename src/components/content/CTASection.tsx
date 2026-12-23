import { Link } from "@/components/LocalizedLink";
import { Sparkles, ArrowRight } from "@/components/icons";
import { FolioPlateHeader } from "@/components/almanac/FolioShell";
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

/** Shared conversion folio panel at the end of content pages. */
export function CTASection({ title, body, ctaLabel, to, search }: Props) {
  const t = useTranslate();
  const [language] = useLanguage();
  const resolvedTo = isMirroredLocalizedPath(to) ? localizePath(to, language) : to;

  return (
    <div className="rounded-3xl liquid-chrome-card overflow-hidden">
      <FolioPlateHeader
        left={
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("common.freeNoSignup")}</span>
          </span>
        }
        right="AstroFree"
      />
      <div className="relative px-6 py-8 sm:px-10 sm:py-10 text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#faf2e4] [text-wrap:balance]">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#e3cfb6]/90">
          {body}
        </p>
        <Link
          to={resolvedTo as any}
          search={search}
          className="liquid-chrome-btn mt-6 inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-bold tracking-wide"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
