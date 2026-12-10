import type { LocaleCode } from "@/locales/types";
import { LOSHU_UI } from "./ui";
import { LOSHU_CELLS, LOSHU_PLANES_COPY } from "./meanings";
import { LOSHU_FAQS } from "./faqs";

export function getLoShuLocale(lang: LocaleCode) {
  return {
    ui: LOSHU_UI[lang] ?? LOSHU_UI.en,
    cells: LOSHU_CELLS[lang] ?? LOSHU_CELLS.en,
    planes: LOSHU_PLANES_COPY[lang] ?? LOSHU_PLANES_COPY.en,
    faqs: LOSHU_FAQS[lang] ?? LOSHU_FAQS.en,
  };
}

export { LOSHU_UI, LOSHU_CELLS, LOSHU_PLANES_COPY, LOSHU_FAQS };
