import { BookOpen } from "@/components/icons";
import { GlassCard } from "@/components/arcana/GlassCard";
import { getSourcesForDomain, getSourcesUi } from "@/data/sources";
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
    <GlassCard className={`space-y-4 p-6 sm:p-8 ${className}`.trim()}>
      <div className="flex items-center gap-2 text-[var(--gold)]">
        <BookOpen className="h-4 w-4" aria-hidden />
        <h2 className="font-display text-xl text-foreground">{ui.heading}</h2>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{ui.intro}</p>
      <ul className="space-y-3 text-sm text-muted-foreground">
        {sources.map((s) => (
          <li
            key={s.id}
            className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3"
          >
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4 hover:text-[var(--gold)]"
            >
              {s.citation}
            </a>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.note}</p>
          </li>
        ))}
      </ul>
      <p className="text-xs leading-relaxed text-muted-foreground/90">{ui.epistemicNote}</p>
    </GlassCard>
  );
}
