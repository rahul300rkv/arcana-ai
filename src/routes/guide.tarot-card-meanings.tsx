import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site";
import { buildPageJsonLd } from "@/lib/content-seo";
import { getAllHreflangLinks } from "@/locales";

const MEANINGS_FAQS = [
  {
    question: "How many tarot cards are there?",
    answer:
      "A standard tarot deck has 78 cards: 22 Major Arcana trump cards tracing major life chapters from The Fool to The World, and 56 Minor Arcana cards split evenly across four elemental suits of 14 cards each.",
  },
  {
    question: "What does a reversed tarot card mean?",
    answer:
      "A reversed card usually softens, delays, blocks, or turns inward the upright archetype, signaling where energy feels internalized, resisted, or overdue for balanced adjustment rather than signifying automatic doom.",
  },
  {
    question: "Which tarot deck are these meanings based on?",
    answer:
      "All meanings follow the classic 1909 Rider–Waite–Smith pictorial system illustrated by Pamela Colman Smith under Arthur Edward Waite, chosen for its clear narrative scenes across every pip card.",
  },
  {
    question: "How do the four Minor Arcana suits map to daily life?",
    answer:
      "Wands (Fire) track creativity, ambition, and courage; Cups (Water) trace relationships, intuition, and emotional depth; Swords (Air) dissect intellect, conflict, and candid truth; and Pentacles (Earth) anchor finances, physical health, craftsmanship, and steady security.",
  },
  {
    question: "Should beginners memorize keywords or read the card artwork first?",
    answer:
      "Always observe posture, color, gaze direction, and weather inside the illustration before consulting memorized keywords. Connecting visual cues directly to your spread question produces far sharper, less mechanical readings.",
  },
];

export const Route = createFileRoute("/guide/tarot-card-meanings")({
  head: () => ({
    meta: [
      { title: "All 78 Tarot Card Meanings List (Upright & Reversed) | AstroFree" },
      {
        name: "description",
        content:
          "Complete 78 tarot card meanings list: instant Major & Minor Arcana upright, reversed, love & yes/no cheat sheet based on Rider-Waite-Smith—100% free.",
      },
      {
        name: "keywords",
        content:
          "tarot card meanings, all 78 tarot card meanings list, major arcana meanings, minor arcana meanings, tarot cards upright reversed, tarot card guide, wands cups swords pentacles meanings",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "All 78 Tarot Card Meanings List (Upright & Reversed) | AstroFree" },
      { property: "og:url", content: `${SITE_URL}/guide/tarot-card-meanings` },
    ],
    links: [
      { rel: "canonical", href: `https://astrofree.vercel.app/guide/tarot-card-meanings` },
      ...getAllHreflangLinks("/guide/tarot-card-meanings", "https://astrofree.vercel.app"),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildPageJsonLd({
            path: "/guide/tarot-card-meanings",
            title: "All 78 Tarot Card Meanings List (Upright & Reversed) | AstroFree",
            description:
              "Complete 78 tarot card meanings list: instant Major & Minor Arcana upright, reversed, love & yes/no cheat sheet based on Rider-Waite-Smith—100% free.",
            crumbs: [
              {
                name: "Guides",
                path: "/guide",
              },
              {
                name: "Tarot Card Meanings",
                path: "/guide/tarot-card-meanings",
              },
            ],
            faqs: MEANINGS_FAQS,
            article: {
              published: "2026-08-07",
              updated: "2026-11-16",
              section: "Tarot",
            },
          }),
        ),
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/screens/guides/GuideTarotCardMeaningsScreen"),
    "GuideTarotCardMeaningsScreen",
  ),
});
