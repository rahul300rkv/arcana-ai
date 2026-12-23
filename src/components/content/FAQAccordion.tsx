import { useId, useState } from "react";
import { ChevronDown } from "@/components/icons";

export interface FaqItem {
  question: string;
  answer: string;
}

/** Unified hairline FAQ accordion with smooth CSS grid-rows transition. */
export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const uid = useId();

  if (items.length === 0) return null;

  return (
    <div className="rounded-3xl liquid-chrome-card overflow-hidden divide-y divide-white/10">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${uid}-faq-panel-${idx}`;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full min-h-14 flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 text-left font-display text-base sm:text-lg font-bold text-[#faf2e4] hover:bg-white/[0.03] transition-colors"
            >
              <span className="min-w-0 break-words leading-snug">{item.question}</span>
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
                <div className="px-4 sm:px-6 pb-5 pt-0.5 text-[15px] leading-relaxed text-[#e3cfb6]/95 break-words">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
