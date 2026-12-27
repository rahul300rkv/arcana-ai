import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site";
import { buildContentJsonLd, buildContentMeta } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";

const PATH = "/guide/mulank-vs-bhagyank";
const TITLE = "What Is Mulank & Bhagyank? How to Calculate";
const DESCRIPTION =
  "What is Mulank and Bhagyank? Learn how to calculate both numbers from your birth date with a free calculator, formulas, examples & 1–9 Navagraha traits.";
const UPDATED = "2026-12-27";

const FAQS = [
  {
    question: "What is Mulank and Bhagyank?",
    answer:
      "Mulank (Root or Birth Number) comes from the calendar day you were born (1–31) and describes your core personality and natural instincts. Bhagyank (Destiny Number) comes from your full date of birth (DD + MM + YYYY) and reflects your broader life path, career arc, and long-term direction.",
  },
  {
    question: "How to calculate Mulank and Bhagyank from your date of birth?",
    answer:
      "To calculate Mulank, add only the digits of your birth day until one digit (1–9) remains—for example, born on the 28th: 2 + 8 = 10, then 1 + 0 = 1. To calculate Bhagyank, add every digit of your full date of birth—for example, 28/11/1994: 2+8+1+1+1+9+9+4 = 35, then 3+5 = 8.",
  },
  {
    question: "What is the difference between Mulank and Bhagyank?",
    answer:
      "Mulank (also called Moolank) is calculated only from your day of birth and describes your core personality and instinctive nature. Bhagyank is calculated from your full date of birth and describes your life path, destiny, and the larger arc your life tends to follow.",
  },
  {
    question: "Which number matters more, Mulank or Bhagyank?",
    answer:
      "Neither outranks the other: they describe different layers. Mulank is closer to how you naturally behave day to day, while Bhagyank shapes the long-term direction and major turning points of your life. A full reading considers both together.",
  },
  {
    question: "Can Mulank and Bhagyank be the same number?",
    answer:
      "Yes. If your birth day itself already reduces cleanly and lines up with your full birth date's reduced total, the two numbers can match. When they do, most Indian numerologists read it as a sign of unusual internal alignment between your personality and your life direction.",
  },
  {
    question: "Is this the same as Western numerology's Life Path number?",
    answer:
      "Bhagyank is calculated the same way as the Western Life Path number: reducing the full birth date to a single digit. Mulank has no exact Western equivalent; it's closer to, but not identical to, a birth-day or personality number used in some Western systems.",
  },
  {
    question: "Do master numbers 11 and 22 apply to Bhagyank?",
    answer:
      "Classical Vedic Ank Shastra reduces every birth-date total down to a single digit from 1 to 9 because each number maps directly to one of the nine Navagraha planets. Keeping Master Numbers 11, 22, or 33 unreduced comes primarily from Western/Pythagorean numerology, though some modern Indian numerologists note them as secondary layers alongside the reduced 1–9 digit.",
  },
];

export const Route = createFileRoute("/guide/mulank-vs-bhagyank")({
  head: () => ({
    meta: buildContentMeta({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      keywords: [
        "what is mulank and bhagyank",
        "how to calculate bhagyank and mulank",
        "how to calculate mulank and bhagyank",
        "what is bhagyank and mulank",
        "mulank vs bhagyank",
        "indian numerology",
        "vedic numerology",
        "moolank calculation",
        "bhagyank calculation",
        "birth number vs destiny number",
      ],
    }),
    links: [
      { rel: "canonical", href: `https://astrofree.vercel.app${PATH}` },
      ...getAllHreflangLinks(PATH, "https://astrofree.vercel.app"),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildContentJsonLd({
            path: PATH,
            title: TITLE,
            description: DESCRIPTION,
            updated: UPDATED,
            crumbs: [
              { name: "Guides", path: "/guide" },
              { name: "Mulank vs Bhagyank", path: PATH },
            ],
            faqs: FAQS,
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/guides/GuideMulankVsBhagyankScreen"),
    "GuideMulankVsBhagyankScreen",
  ),
});
