/**
 * Hand-crafted, card-specific editorial deep dives for existing `/tarot/$slug`
 * pages. Every entry contains details that cannot be swapped onto another card:
 * Rider–Waite–Smith imagery nuances, real-life scenarios, sibling card
 * comparisons (with live internal links), spread position tables, and common
 * reader mistakes.
 */

import { MAJOR_DEEP_DIVES } from "./tarot-deep-dives-major";
import { WANDS_DEEP_DIVES } from "./tarot-deep-dives-wands";
import { CUPS_DEEP_DIVES } from "./tarot-deep-dives-cups";
import { SWORDS_DEEP_DIVES } from "./tarot-deep-dives-swords";
import { PENTACLES_DEEP_DIVES } from "./tarot-deep-dives-pentacles";

export interface TarotDeepDive {
  realLifeScenario: {
    heading: string;
    paragraphs: string[];
  };
  imageryFocus: {
    heading: string;
    items: { detail: string; meaning: string }[];
  };
  compareCards: {
    slug: string;
    name: string;
    difference: string;
  }[];
  spreadScenarios: {
    position: string;
    meaning: string;
  }[];
  commonMistakes: string[];
}

export const TAROT_DEEP_DIVES: Record<string, TarotDeepDive> = {
  ...MAJOR_DEEP_DIVES,
  ...WANDS_DEEP_DIVES,
  ...CUPS_DEEP_DIVES,
  ...SWORDS_DEEP_DIVES,
  ...PENTACLES_DEEP_DIVES,
  "seven-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Seven of Wands",
      paragraphs: [
        "Picture a product manager who shipped a successful launch last quarter. Suddenly three rival teams want ownership of the roadmap, stakeholders question the timeline in a packed review meeting, and an executive asks her to absorb two extra projects without extra headcount. She is not starting from zero—she already earned the seat—yet keeping it requires calm pushback, documented data, and the nerve to say no out loud.",
        "In personal life, the same energy shows up during boundary disputes: choosing to keep a wedding guest list small despite relatives lobbying for invitations, sticking to a debt-payoff plan when friends push for an expensive trip, or defending a hard-won career pivot to skeptics who preferred the old version of you.",
      ],
    },
    imageryFocus: {
      heading: "Why the seven staffs and mismatched shoes matter",
      items: [
        {
          detail: "The mismatched footwear (one shoe, one boot)",
          meaning:
            "Pamela Colman Smith famously drew the defender wearing two different shoes—signaling he was caught off guard and rushed to answer the challenge without time to prepare a polished response.",
        },
        {
          detail: "Six wands rising from below vs. one on the ridge",
          meaning:
            "The challengers outnumber him six to one, yet he stands on higher ground with clear leverage. You do not need the biggest crowd to win; you need a defensible stance and steady nerve.",
        },
        {
          detail: "Braced diagonal staff held across the body",
          meaning:
            "Unlike the aggressive overhead swings of the Five of Wands, this staff is held at chest level as a firm shield-and-lever. The card favors assertive defense, not starting unnecessary fights.",
        },
      ],
    },
    compareCards: [
      {
        slug: "five-of-wands",
        name: "Five of Wands",
        difference:
          "Everyone scrambles on flat, equal ground with no clear leader. In the Seven of Wands, you already won the ridge—now others are trying to knock you off it.",
      },
      {
        slug: "six-of-wands",
        name: "Six of Wands",
        difference:
          "The victory parade where crowds applaud your success. The Seven arrives immediately afterward, when visibility attracts jealousy, scrutiny, and fresh competitors.",
      },
      {
        slug: "nine-of-wands",
        name: "Nine of Wands",
        difference:
          "Shows a bandaged guard braced behind a finished fence after repeated battles. Seven is the active defense right now; Nine is sheer stamina near the end of a long campaign.",
      },
    ],
    spreadScenarios: [
      {
        position: "Current situation",
        meaning: "You are fielding skepticism or competing claims; hold firm with facts rather than apologizing for your seat.",
      },
      {
        position: "Challenge / obstacle",
        meaning: "Defensiveness may be turning allies into adversaries. Separate real threats from harmless criticism.",
      },
      {
        position: "Advice",
        meaning: "Pick the one boundary that actually matters and let smaller provocations pass unanswered.",
      },
      {
        position: "Outcome",
        meaning: "Upright, you keep the advantage if you stand your ground. Reversed, conceding too fast costs leverage.",
      },
    ],
    commonMistakes: [
      "Reading it as an automatic 'No': the defender holds high ground and wins when prepared to assert a clear boundary, making it a conditional upright Yes.",
      "Assuming you are the underdog: the card reminds you that you already have the stronger position, even if the opposition looks louder.",
      "Confusing healthy boundaries with hostility: aggressive over-explaining or snapping at bystanders actually weakens your moral high ground.",
    ],
  },

  "five-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Five of Wands",
      paragraphs: [
        "Five capable designers pitch five completely different directions in the same brainstorming room, all talking over one another because nobody defined the success metric first. Nobody is acting out of malice, yet the room burns energy without shipping a single decision.",
        "Outside work, it often looks like harmless friction that drags on too long: siblings debating holiday plans in a loud group chat, teammates fighting for the same ball, or applying for one role alongside forty equally qualified candidates.",
      ],
    },
    imageryFocus: {
      heading: "Key details hidden in the Five of Wands scene",
      items: [
        {
          detail: "Five different colored tunics",
          meaning:
            "Each figure wears distinct clothing, highlighting clashing backgrounds, egos, and creative instincts all chasing the same goal.",
        },
        {
          detail: "No actual injuries or blood",
          meaning:
            "Sticks cross midair like mock sparring rather than lethal combat. The disagreement is noisy and frustrating, yet rarely destructive on its own.",
        },
        {
          detail: "Flat open field with clear blue sky",
          meaning:
            "There is no dark storm overhead and no hidden ambush—this conflict sits right out in the open where rules and structure can resolve it.",
        },
      ],
    },
    compareCards: [
      {
        slug: "five-of-swords",
        name: "Five of Swords",
        difference:
          "Five of Wands is loud, fair sparring where everyone learns something. Five of Swords turns cold, personal, and ruthless with hurt losers walking away.",
      },
      {
        slug: "seven-of-wands",
        name: "Seven of Wands",
        difference:
          "Five is a free-for-all where nobody yet holds the prize. Seven happens after you climb above the crowd and must defend earned territory.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / team reading",
        meaning: "Clarify ownership, deadlines, and tie-breaking criteria before scheduling another meeting.",
      },
      {
        position: "Relationship reading",
        meaning: "Playful bickering or outside opinions crowding a couple; step away from the audience to talk directly.",
      },
      {
        position: "Outcome",
        meaning: "Success requires standing out through sharp execution rather than shouting louder than rivals.",
      },
    ],
    commonMistakes: [
      "Panicking and predicting a breakup or firing: the card usually signals friction, rivalry, or messy brainstorming—not disaster.",
      "Ignoring the reversed shadow: reversed can mean peace returns, but it can also mask resentment swept under the rug.",
    ],
  },

  "six-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Six of Wands",
      paragraphs: [
        "After months of late nights, your research paper gets accepted, a client praises your work publicly in front of leadership, or your name finally lands on the promotion list. People who doubted the idea earlier now ask how you pulled it off.",
        "The card asks you to accept credit graciously without forgetting the teammates who made the win possible—and to remember that visible success immediately resets expectations for the next round.",
      ],
    },
    imageryFocus: {
      heading: "Details that define the Six of Wands victory",
      items: [
        {
          detail: "Two laurel wreaths (head and wand tip)",
          meaning:
            "One wreath crowns personal achievement while the second rides high on the staff—representing public recognition everyone else can clearly see.",
        },
        {
          detail: "White horse beneath the rider",
          meaning:
            "White signals purity of effort and earned merit rather than hollow bragging, while riding elevated highlights rising confidence and morale.",
        },
        {
          detail: "Walking supporters holding staffs upright",
          meaning:
            "Victory attracts allies who rally behind momentum—though keeping their goodwill depends on sharing credit honestly.",
        },
      ],
    },
    compareCards: [
      {
        slug: "four-of-wands",
        name: "Four of Wands",
        difference:
          "Four celebrates a cozy, private milestone with close friends and family. Six takes that win out into the public square for wider acclaim.",
      },
      {
        slug: "seven-of-wands",
        name: "Seven of Wands",
        difference:
          "Six is the applause right after crossing the finish line; Seven is defending that reputation once competitors notice you.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / exams",
        meaning: "Passing results, visible promotions, awards, or winning bids are strongly favored.",
      },
      {
        position: "Advice",
        meaning: "Present your results openly instead of hiding behind false modesty; your track record deserves visibility.",
      },
      {
        position: "Reversed warning",
        meaning: "Check whether delayed credit or ego sensitivity is making a small setback feel worse than it is.",
      },
    ],
    commonMistakes: [
      "Treating victory as permanent: Six of Wands precedes the Seven, reminding you not to coast once applause fades.",
      "Reading reversed only as failure: often the win still happened, just quietly or without the public praise you expected.",
    ],
  },

  "eight-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Eight of Wands",
      paragraphs: [
        "After weeks of silence from recruiters, three interview invites, a flight booking, and a final offer letter all hit your inbox within forty-eight hours. Momentum breaks loose so fast that hesitation becomes the main bottleneck.",
        "This card turns up right when waiting gives way to rapid replies, sudden travel, shipping confirmations, or conversations that jump from casual texting to real plans overnight.",
      ],
    },
    imageryFocus: {
      heading: "What makes the Eight of Wands unique in the deck",
      items: [
        {
          detail: "No human figure anywhere in the card",
          meaning:
            "Unlike almost every other pip card, nobody is holding the wands—events are already airborne and moving past the point where micromanagement helps.",
        },
        {
          detail: "Eight parallel rods descending cleanly",
          meaning:
            "The wands travel together in a tight diagonal rather than scattering randomly, symbolizing aligned timing and clear communication landing swiftly.",
        },
      ],
    },
    compareCards: [
      {
        slug: "seven-of-wands",
        name: "Seven of Wands",
        difference:
          "Seven asks you to hold ground against resistance. Eight drops the fight completely and accelerates everything forward.",
      },
      {
        slug: "the-chariot",
        name: "The Chariot",
        difference:
          "Both signal speed and travel, yet The Chariot requires disciplined willpower to steer two opposing forces; Eight of Wands flies fast once launched.",
      },
    ],
    spreadScenarios: [
      {
        position: "Timing question",
        meaning: "Usually the fastest card in the deck: days or weeks rather than months, especially around messages or travel.",
      },
      {
        position: "Love reading",
        meaning: "Swift text replies, sudden chemistry, long-distance trips, or a relationship moving rapidly to the next stage.",
      },
      {
        position: "Reversed warning",
        meaning: "Missed connections, delayed flights, typos, or rushing a message you will wish you had proofread first.",
      },
    ],
    commonMistakes: [
      "Assuming speed guarantees quality: Eight of Wands moves whatever is already in motion—good or sloppy.",
      "Ignoring communication errors when reversed: double-check attachments, itineraries, and tone before hitting send.",
    ],
  },

  "nine-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Nine of Wands",
      paragraphs: [
        "Think of the final month before finishing a thesis, launching a bootstrapped product, or caring for a recovering family member. You are bruised, tired, and wary of one more surprise—yet the hardest part is already behind you, and steady pacing gets you over the line.",
      ],
    },
    imageryFocus: {
      heading: "Details that define the Nine of Wands",
      items: [
        {
          detail: "White cloth bandage around the forehead",
          meaning:
            "Past battles left real marks, yet the injury is dressed and healing—experience made this guard sharper, not defeated.",
        },
        {
          detail: "Eight upright wands forming a barrier behind him",
          meaning:
            "He built real protection and reserves; he only holds one wand in hand because the perimeter is nearly complete.",
        },
      ],
    },
    compareCards: [
      {
        slug: "seven-of-wands",
        name: "Seven of Wands",
        difference:
          "Seven is active conflict happening right now against visible challengers. Nine is quiet endurance while guarding what survived.",
      },
      {
        slug: "ten-of-wands",
        name: "Ten of Wands",
        difference:
          "Nine keeps one more push in the tank by pacing carefully. Ten collapses under refusing to delegate or put anything down.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / projects",
        meaning: "Close to completion; resist quitting at ninety percent, but schedule real rest right after delivery.",
      },
      {
        position: "Love reading",
        meaning: "Guarded trust from old hurts—go slow and test reliability before dropping every wall overnight.",
      },
    ],
    commonMistakes: [
      "Reading cautious boundaries as paranoia: the card validates wisdom earned from past hits while urging you not to stay locked in battle mode forever.",
    ],
  },

  "the-fool": {
    realLifeScenario: {
      heading: "A real-life example of The Fool",
      paragraphs: [
        "Accepting an entry-level role in a new industry with zero contacts, relocating to a city where you know nobody, or posting your first creative draft online before you feel fully ready—The Fool captures that razor-thin edge between curiosity and risk.",
      ],
    },
    imageryFocus: {
      heading: "Why The Fool is numbered 0",
      items: [
        {
          detail: "Zero sits outside the numbered Major Arcana",
          meaning:
            "It carries raw potential before any pattern locks in—every lesson from The Magician to The World awaits just ahead.",
        },
        {
          detail: "White rose and leaping dog",
          meaning:
            "The white rose shows unclouded intent, while the small dog warns about practical edges right beneath the dreamer's heels.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-magician",
        name: "The Magician",
        difference:
          "The Fool brings openness and willingness to start; The Magician picks up concrete tools and executes the plan.",
      },
    ],
    spreadScenarios: [
      {
        position: "New chapter",
        meaning: "Green light to begin, provided you glance down at basic safety nets (budget, timeline, backup).",
      },
      {
        position: "Reversed",
        meaning: "Either leaping blind without reading the fine print, or stalling indefinitely out of perfectionism.",
      },
    ],
    commonMistakes: [
      "Reading The Fool as stupidity: historically it represents innocent trust and beginner's mind—not ignorance.",
    ],
  },

  "the-magician": {
    realLifeScenario: {
      heading: "A real-life example of The Magician",
      paragraphs: [
        "Launching a freelance service using only the laptop, portfolio, and network already sitting on your desk—stopping the habit of waiting for one more certification before starting.",
      ],
    },
    imageryFocus: {
      heading: "All four suits on one table",
      items: [
        {
          detail: "Wand, cup, sword, and pentacle together",
          meaning:
            "The Magician is the only figure showing every Minor Arcana suit ready at hand—energy, emotion, logic, and practical resources aligned.",
        },
        {
          detail: "Infinity symbol (lemniscate) overhead",
          meaning:
            "Consistent focus bridges abstract ideas ('as above') into tangible finished work ('so below').",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-fool",
        name: "The Fool",
        difference:
          "The Fool trusts the leap without a map. The Magician focuses willpower and uses concrete tools to build the result.",
      },
    ],
    spreadScenarios: [
      {
        position: "Advice",
        meaning: "Stop waiting for extra permission or gear—combine the skills you already have and ship the first version.",
      },
      {
        position: "Reversed",
        meaning: "Watch for scattered half-finished projects, self-doubt, or someone spinning charming promises without substance.",
      },
    ],
    commonMistakes: [
      "Ignoring the shadow side: sharp skill without ethics slides into manipulation or flashy salesmanship.",
    ],
  },

  "the-lovers": {
    realLifeScenario: {
      heading: "A real-life example of The Lovers",
      paragraphs: [
        "Beyond romance, The Lovers often arrives at a values fork: choosing between a higher-paying job that compromises integrity and a smaller role aligned with who you actually want to be.",
      ],
    },
    imageryFocus: {
      heading: "Two trees behind the figures",
      items: [
        {
          detail: "Tree of Knowledge vs. Tree of Life",
          meaning:
            "Echoes temptation, conscience, and deliberate choice—partnership only thrives when both people choose the same core values consciously.",
        },
      ],
    },
    compareCards: [
      {
        slug: "two-of-cups",
        name: "Two of Cups",
        difference:
          "Two of Cups is warm mutual affection and chemistry. The Lovers carries heavier long-term weight: values alignment and life-shaping choice.",
      },
    ],
    spreadScenarios: [
      {
        position: "Love reading",
        meaning: "Deep alignment and choosing each other knowingly, rather than drifting together out of habit.",
      },
      {
        position: "Career / ethics",
        meaning: "Pick the partner or offer whose values hold up under pressure, not just the shiniest pitch.",
      },
    ],
    commonMistakes: [
      "Forcing a romantic reading on every career or personal-growth pull when the card is actually asking about a moral choice.",
    ],
  },

  "the-tower": {
    realLifeScenario: {
      heading: "A real-life example of The Tower",
      paragraphs: [
        "A sudden layoff at an unstable company, an undeniable truth surfacing in a relationship, or an overdue structural repair you kept patching over—painful in the moment, yet clearing away a foundation that was never built to last.",
      ],
    },
    imageryFocus: {
      heading: "Lightning hitting the golden crown",
      items: [
        {
          detail: "Crown knocked off the stone spire",
          meaning:
            "Marks the collapse of rigid pride, brittle assumptions, or status built on shaky ground—clearing space for honest rebuilding.",
        },
      ],
    },
    compareCards: [
      {
        slug: "death",
        name: "Death",
        difference:
          "Death is an inevitable, gradual transition like autumn turning to winter. The Tower is a sudden shock that knocks down weak walls fast.",
      },
    ],
    spreadScenarios: [
      {
        position: "Present / obstacle",
        meaning: "Stop clinging to an illusion that already cracked; salvage the honest lesson and step onto solid ground.",
      },
    ],
    commonMistakes: [
      "Reading The Tower purely as doom: what collapses under lightning usually could not support your next decade anyway.",
    ],
  },

  death: {
    realLifeScenario: {
      heading: "A real-life example of Death",
      paragraphs: [
        "Closing a decade-long career chapter, ending an identity built in college, or letting a friendship naturally wind down once both lives diverge—leaving clean ground for the next season to sprout.",
      ],
    },
    imageryFocus: {
      heading: "The rising sun between two towers",
      items: [
        {
          detail: "Golden dawn on the horizon",
          meaning:
            "The sun is rising—not setting—proving that endings clear space for new life rather than leaving permanent darkness.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-tower",
        name: "The Tower",
        difference:
          "The Tower breaks suddenly from outside shock. Death moves steadily through release, acceptance, and transformation.",
      },
    ],
    spreadScenarios: [
      {
        position: "Advice",
        meaning: "Release what has genuinely finished instead of keeping expired commitments on life support.",
      },
    ],
    commonMistakes: [
      "Predicting physical death: traditional tarot readers never interpret Death literally as mortality.",
    ],
  },

  "eight-of-cups": {
    realLifeScenario: {
      heading: "A real-life example of the Eight of Cups",
      paragraphs: [
        "Leaving a decent job with good perks because the growth ceiling vanished two years ago—or stepping away from a polite relationship that looks fine on social media yet quietly drains you every week.",
      ],
    },
    imageryFocus: {
      heading: "Why the cups are upright and full",
      items: [
        {
          detail: "Eight neat, intact cups left behind",
          meaning:
            "Nothing shattered or betrayed the traveler; you simply outgrew something technically acceptable in search of deeper meaning.",
        },
      ],
    },
    compareCards: [
      {
        slug: "six-of-cups",
        name: "Six of Cups",
        difference:
          "Six looks back warmly at comforting nostalgia. Eight turns away from the past toward uncertain but truer ground ahead.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Answers No to staying stuck in drained routines; favors courageous departure when nothing new can grow.",
      },
    ],
    commonMistakes: [
      "Reading it as running away from conflict: the traveler leaves slowly and deliberately, not out of panic.",
    ],
  },

  "three-of-swords": {
    realLifeScenario: {
      heading: "A real-life example of the Three of Swords",
      paragraphs: [
        "Hearing a blunt truth you suspected for months—a failed deal, painful feedback, or a breakup conversation—where honesty hurts intensely right now yet stops you from wasting another year guessing.",
      ],
    },
    imageryFocus: {
      heading: "Storm clouds behind the pierced heart",
      items: [
        {
          detail: "Rain clearing beneath gray clouds",
          meaning:
            "Grief moves through like weather rather than hardening forever; feeling the ache honestly speeds recovery.",
        },
      ],
    },
    compareCards: [
      {
        slug: "ten-of-swords",
        name: "Ten of Swords",
        difference:
          "Three is sharp heartbreak and painful honesty. Ten is total exhaustion at the end of a long cycle with dawn already breaking.",
      },
    ],
    spreadScenarios: [
      {
        position: "Reversed",
        meaning: "Either forgiveness and healing beginning quietly, or keeping old pain bottled up to avoid crying.",
      },
    ],
    commonMistakes: [
      "Assuming it always means romantic betrayal: often it reflects blunt clarity, grief, or disappointment around expectations.",
    ],
  },

  "ten-of-pentacles": {
    realLifeScenario: {
      heading: "A real-life example of the Ten of Pentacles",
      paragraphs: [
        "Buying a home built for decades, handing a stable family business to the next generation, or structuring savings and insurance so your household stays secure through market swings.",
      ],
    },
    imageryFocus: {
      heading: "Ten pentacles arranged as the Tree of Life",
      items: [
        {
          detail: "Three generations and two hounds",
          meaning:
            "True wealth is shared durability—routines, property, reputation, and family support that outlast any single windfall.",
        },
      ],
    },
    compareCards: [
      {
        slug: "nine-of-pentacles",
        name: "Nine of Pentacles",
        difference:
          "Nine is self-made personal independence and comfort. Ten expands that security into family legacy, shared roots, and long-term institutions.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / finance",
        meaning: "Long-term equity, property, inheritance, stable roles, and decisions worth keeping for ten years.",
      },
    ],
    commonMistakes: [
      "Treating it like a quick lottery ticket: Ten of Pentacles rewards compounding patience, governance, and shared stewardship.",
    ],
  },
};

export function getTarotDeepDive(slug: string): TarotDeepDive | undefined {
  return TAROT_DEEP_DIVES[slug];
}

export function countDeepDiveWords(deepDive?: TarotDeepDive): number {
  if (!deepDive) return 0;
  const parts: string[] = [
    deepDive.realLifeScenario.heading,
    ...deepDive.realLifeScenario.paragraphs,
    deepDive.imageryFocus.heading,
    ...deepDive.imageryFocus.items.flatMap((i) => [i.detail, i.meaning]),
    ...deepDive.compareCards.flatMap((c) => [c.name, c.difference]),
    ...deepDive.spreadScenarios.flatMap((s) => [s.position, s.meaning]),
    ...deepDive.commonMistakes,
  ];
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}
