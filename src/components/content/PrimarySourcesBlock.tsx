import { BookOpen } from "@/components/icons";
import { FolioPlateHeader } from "@/components/almanac/FolioShell";
import { getLocalizedSourceNote, getSourcesForDomain, getSourcesUi } from "@/data/sources";
import { useLanguage } from "@/lib/i18n";

export function PrimarySourcesBlock({
  domain = "all",
  className = "",
}: {
  domain?: "tarot" | "numerology" | "all";
  className?: string;
}) {
  const [language] = useLanguage();
  const ui = getSourcesUi(language);
  const sources = getSourcesForDomain(domain);

  return (
    <section className={`rounded-3xl liquid-chrome-card overflow-hidden ${className}`.trim()}>
      <FolioPlateHeader
        left={
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" aria-hidden />
            <span>{ui.heading}</span>
          </span>
        }
        right={`${sources.length} ${ui.citationsWord}`}
      />
      <div className="px-6 py-4 border-b border-[#f5e7d0]/15 text-sm leading-relaxed text-[#e3cfb6]/90">
        {ui.intro}
      </div>
      <ul className="divide-y divide-white/10 text-sm text-[#e3cfb6]/90">
        {sources.map((s) => (
          <li key={s.id} className="px-6 py-4">
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#faf2e4] underline underline-offset-4 hover:text-[#ead9c3] transition-colors"
            >
              {s.citation}
            </a>
            <p className="mt-1 text-xs leading-relaxed text-[#d6bfa3]">
              {getLocalizedSourceNote(s, language)}
            </p>
          </li>
        ))}
      </ul>
      <div className="px-6 py-3 border-t border-[#f5e7d0]/15 bg-[#120307]/55 text-xs leading-relaxed text-[#d6bfa3]/90">
        {ui.epistemicNote}
      </div>
    </section>
  );
}
