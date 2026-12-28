import type { FaqItem } from "@/components/content/FAQAccordion";

/** Shared English FAQs for /guide/numerology so JSON-LD and visible content stay identical. */
export const GUIDE_NUMEROLOGY_FAQS: FaqItem[] = [
  {
    question: "What is a Mulank number?",
    answer:
      "Your Mulank, or root number, is the single digit you get by reducing your day of birth. Born on the 28th? 2+8=10, then 1+0=1, so your Mulank is 1.",
  },
  {
    question: "How is a Personal Year number calculated?",
    answer:
      "Add your birth day and birth month to the target year, then reduce the total to a single digit. That number describes the theme of that year for you.",
  },
  {
    question: "How is a Personal Month number calculated?",
    answer:
      "Add your Personal Year number to the calendar month number and reduce the result to a single digit.",
  },
  {
    question: "Are master numbers 11 and 22 reduced?",
    answer:
      "In this guide the final Mulank is reduced to 1–9, while 11 and 22 are treated as master life path numbers with their own dedicated pages.",
  },
];
