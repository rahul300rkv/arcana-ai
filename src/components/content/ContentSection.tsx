import type { ReactNode } from "react";
import type { AppIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

interface Props {
  id: string;
  title: string;
  icon?: AppIcon;
  /** Renders as h2 by default; pass "h3" for nested sections. */
  as?: "h2" | "h3";
  paragraphs?: string[];
  children?: ReactNode;
  className?: string;
}

/** A titled prose block with subtle archival hairline rule. Every long-form section uses this. */
export function ContentSection({
  id,
  title,
  icon: Icon,
  as = "h2",
  paragraphs,
  children,
  className,
}: Props) {
  const Heading = as;
  const isTop = as === "h2";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "scroll-mt-24",
        isTop && "border-t border-[#f5e7d0]/15 pt-10 first:border-t-0 first:pt-0",
        className,
      )}
    >
      <Heading
        id={`${id}-heading`}
        className={cn(
          "flex min-w-0 items-start sm:items-center gap-2.5 font-display tracking-wide leading-snug break-words",
          isTop ? "text-xl sm:text-3xl text-[#faf2e4]" : "text-lg sm:text-xl text-[#faf2e4]",
        )}
      >
        {Icon ? (
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#f5e7d0]/15 bg-[#f5e7d0]/[0.06] text-[#ead9c3]">
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
        ) : isTop ? (
          <span className="mt-1 sm:mt-0 text-sm text-[#ead9c3] leading-none shrink-0" aria-hidden="true">
            ✽
          </span>
        ) : null}
        <span className="min-w-0 break-words">{title}</span>
      </Heading>
      {paragraphs && paragraphs.length > 0 && (
        <div className="mt-4 min-w-0 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#e3cfb6]/90 break-words">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
      {children && <div className="mt-5 min-w-0">{children}</div>}
    </section>
  );
}
