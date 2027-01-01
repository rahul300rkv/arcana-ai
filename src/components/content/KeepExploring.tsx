import { Link } from "@/components/LocalizedLink";
import { ArrowUpRight } from "@/components/icons";
import { FleuronKicker } from "@/components/almanac/FolioShell";
import { useLanguage, useTranslate } from "@/lib/i18n";
import { isMirroredLocalizedPath, localizePath } from "@/locales";

type Hub =
  | "/tarot"
  | "/tarot/one-card"
  | "/tarot/three-card"
  | "/tarot/love"
  | "/tarot/celtic-cross"
  | "/career-tarot-reading"
  | "/yes-no-tarot"
  | "/major-arcana-tarot-cards-meanings"
  | "/what-do-reversed-tarot-cards-mean"
  | "/numerology"
  | "/numerology/mulank"
  | "/numerology/bhagyank"
  | "/numerology/namank"
  | "/numerology/compatibility"
  | "/tarot/combinations"
  | "/bhagyank-calculator"
  | "/namank-calculator"
  | "/loshu-grid-calculator"
  | "/personal-year-calculator"
  | "/guide"
  | "/guide/tarot-card-meanings"
  | "/guide/tarot-spreads"
  | "/guide/numerology"
  | "/guide/tarot-for-beginners"
  | "/guide/celtic-cross-guide"
  | "/guide/mulank-vs-bhagyank"
  | "/reading"
  | "/hi"
  | "/hi/numerology/mulank";

export interface HubLink {
  to: Hub;
  label: string;
  blurb: string;
}

/** Contextual hub links inside a unified hairline folio index. */
export function KeepExploring({ links }: { links: HubLink[] }) {
  const t = useTranslate();
  const [language] = useLanguage();

  if (links.length === 0) return null;

  const resolveLink = (to: string) =>
    isMirroredLocalizedPath(to) ? localizePath(to, language) : to;

  const total = links.length;
  const smLastRowStart = total - ((total % 2) || 2);

  return (
    <section
      aria-labelledby="keep-exploring-heading"
      className="scroll-mt-24 border-t border-[#f5e7d0]/15 pt-10"
    >
      <FleuronKicker label="Index" align="left" />
      <h2
        id="keep-exploring-heading"
        className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#faf2e4]"
      >
        {t("common.keepExploring")}
      </h2>
      <ul className="mt-5 rounded-3xl liquid-chrome-card overflow-hidden grid sm:grid-cols-2">
        {links.map((l, idx) => (
          <li
            key={l.to}
            className={`border-[#f5e7d0]/15 ${
              idx < total - 1 ? "border-b" : ""
            } ${idx < smLastRowStart ? "sm:border-b" : "sm:border-b-0"} ${
              idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0"
            }`}
          >
            <Link
              to={resolveLink(l.to) as any}
              className="flex h-full items-start gap-3 p-5 hover:bg-white/[0.04] transition-colors"
            >
              <span className="min-w-0 flex-1">
                <span className="block font-display text-base font-bold text-[#faf2e4] leading-snug break-words">
                  {l.label}
                </span>
                <span className="mt-1 block text-sm sm:text-xs leading-relaxed text-[#d6bfa3] break-words">
                  {l.blurb}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#ead9c3] mt-0.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
