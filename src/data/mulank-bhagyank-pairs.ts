export type PairHarmony = "synergy" | "balanced" | "dynamic";

export interface MulankBhagyankProfile {
  slug: string;
  mulank: number;
  bhagyank: number;
  title: string;
  description: string;
  keywords: string[];
  headline: string;
  archetypeTitle: string;
  mulankPlanet: string;
  bhagyankPlanet: string;
  harmony: PairHarmony;
  harmonyLabel: string;
  score: number;
  summary: string;
  innerVsOuter: string[];
  careerAlignment: string[];
  careerRoles: string[];
  loveDynamics: string[];
  moneyAndTiming: string[];
  remedies: string[];
  luckyColours: string[];
  luckyDays: string[];
  tarotBridge: {
    mulankCard: string;
    mulankTarotSlug: string;
    bhagyankCard: string;
    bhagyankTarotSlug: string;
    synthesis: string;
  };
  faqs: { question: string; answer: string }[];
  updated: string;
}

export const PAIRS_UPDATED = "2026-12-10";

interface NumberEssence {
  number: number;
  planet: string;
  shortPlanet: string;
  dates: string;
  innerDrive: string;
  destinyPull: string;
  element: string;
  gift: string;
  blindSpot: string;
  careers: string[];
  loveNeed: string;
  remedy: string;
  colours: string[];
  days: string[];
  tarotName: string;
  tarotSlug: string;
  friends: number[];
  challenges: number[];
}

const ESSENCE: Record<number, NumberEssence> = {
  1: {
    number: 1,
    planet: "Sun (Surya)",
    shortPlanet: "Surya",
    dates: "1, 10, 19, 28",
    innerDrive: "autonomy, decisive initiative, and visible personal ownership",
    destinyPull: "stepping into independent leadership and pioneering unfamiliar territory",
    element: "Fire",
    gift: "crisp executive courage and unwillingness to drift passively",
    blindSpot: "impatience with slower collaborators and brittle pride when uncredited",
    careers: ["Founder & Managing Director", "Administrative Leadership", "Surgical & Clinical Lead"],
    loveNeed: "direct respect, loyal warmth, and clear personal boundaries without games",
    remedy: "Offer clean water from a copper vessel to the morning sun on Sundays and share credit generously with juniors.",
    colours: ["Sun gold", "Amber"],
    days: ["Sunday", "Monday"],
    tarotName: "The Magician",
    tarotSlug: "the-magician",
    friends: [1, 2, 3, 9],
    challenges: [4, 8],
  },
  2: {
    number: 2,
    planet: "Moon (Chandra)",
    shortPlanet: "Chandra",
    dates: "2, 11, 20, 29",
    innerDrive: "emotional attunement, diplomacy, and thoughtful mediation",
    destinyPull: "building trust-centered alliances, healing environments, and intuitive craft",
    element: "Water",
    gift: "reading unspoken room dynamics and sustaining calm dialogue",
    blindSpot: "second-guessing clear instincts to keep fragile peace",
    careers: ["Psychology & Counseling", "Editorial & Design Direction", "People Operations & Diplomacy"],
    loveNeed: "emotional transparency, gentle reassurance, and a calm home atmosphere",
    remedy: "Keep a consistent sleep window, drink from a silver or clean glass vessel on Mondays, and speak boundaries early.",
    colours: ["Pearl white", "Silver"],
    days: ["Monday", "Sunday"],
    tarotName: "The High Priestess",
    tarotSlug: "the-high-priestess",
    friends: [1, 2, 4, 7],
    challenges: [5, 8],
  },
  3: {
    number: 3,
    planet: "Jupiter (Guru)",
    shortPlanet: "Guru",
    dates: "3, 12, 21, 30",
    innerDrive: "optimism, teaching, moral clarity, and expressive expansion",
    destinyPull: "mentorship, institutional growth, publishing, and advisory authority",
    element: "Ether / Fire",
    gift: "articulating complex truths cleanly while lifting room morale",
    blindSpot: "scattering focus across too many promising projects at once",
    careers: ["Advisory & Wealth Strategy", "Higher Education & Publishing", "Legal & Policy Counsel"],
    loveNeed: "shared intellectual curiosity, humor, and ethical respect",
    remedy: "Honor mentors and teachers every Thursday, finish one flagship commitment before adding the next, and favor clean yellow or cream tones.",
    colours: ["Saffron yellow", "Warm cream"],
    days: ["Thursday", "Tuesday"],
    tarotName: "The Empress",
    tarotSlug: "the-empress",
    friends: [1, 3, 6, 9],
    challenges: [4, 8],
  },
  4: {
    number: 4,
    planet: "Rahu (North Node)",
    shortPlanet: "Rahu",
    dates: "4, 13, 22, 31",
    innerDrive: "systematic analysis, skepticism of hype, and unconventional problem-solving",
    destinyPull: "architecting resilient infrastructure, technical mastery, and disruptive reform",
    element: "Earth / Air",
    gift: "spotting structural flaws before they collapse and outlasting surface trends",
    blindSpot: "over-rigidness in debate and lingering distrust during transitions",
    careers: ["Systems Architecture & Engineering", "Quantitative Research", "Industrial Operations"],
    loveNeed: "steadfast reliability, honest speech, and room to decompress mentally",
    remedy: "Keep workspaces tidy, honor Wednesday planning rituals, and soften blunt feedback with calm context.",
    colours: ["Electric blue", "Slate grey"],
    days: ["Saturday", "Wednesday"],
    tarotName: "The Emperor",
    tarotSlug: "the-emperor",
    friends: [4, 5, 7, 8],
    challenges: [1, 3],
  },
  5: {
    number: 5,
    planet: "Mercury (Budha)",
    shortPlanet: "Budha",
    dates: "5, 14, 23",
    innerDrive: "curiosity, quick commercial wit, adaptability, and freedom of movement",
    destinyPull: "connecting markets, media, technology, and diverse networks at pace",
    element: "Air / Earth",
    gift: "translating ideas rapidly across audiences and pivoting smoothly under pressure",
    blindSpot: "restless distraction that abandons projects right before compounding payoff",
    careers: ["Product Strategy & Growth", "Venture & Equity Trading", "Communications & Media"],
    loveNeed: "playful banter, novelty, and personal breathing room without jealousy",
    remedy: "Write three non-negotiable weekly priorities every Wednesday and spend time outdoors away from screens.",
    colours: ["Emerald green", "Ivory"],
    days: ["Wednesday", "Friday"],
    tarotName: "The Hierophant",
    tarotSlug: "the-hierophant",
    friends: [1, 4, 5, 6],
    challenges: [2, 9],
  },
  6: {
    number: 6,
    planet: "Venus (Shukra)",
    shortPlanet: "Shukra",
    dates: "6, 15, 24",
    innerDrive: "aesthetic harmony, relational care, warmth, and sensory quality",
    destinyPull: "stewardship of home, creative commerce, hospitality, and community beauty",
    element: "Earth / Water",
    gift: "turning ordinary environments into welcoming, high-trust spaces",
    blindSpot: "over-extending to please everyone until quiet resentment builds",
    careers: ["Design & Architecture", "Hospitality & Luxury Brand Building", "Healthcare & Wellness"],
    loveNeed: "affectionate consistency, shared beauty at home, and mutual appreciation",
    remedy: "Keep Friday evening rituals sacred for beauty and gratitude, and track luxury spending against long-term savings.",
    colours: ["Rose ivory", "Pastel blue"],
    days: ["Friday", "Wednesday"],
    tarotName: "The Lovers",
    tarotSlug: "the-lovers",
    friends: [3, 5, 6, 9],
    challenges: [7, 8],
  },
  7: {
    number: 7,
    planet: "Ketu (South Node)",
    shortPlanet: "Ketu",
    dates: "7, 16, 25",
    innerDrive: "deep inquiry, solitude, intuitive verification, and distaste for noise",
    destinyPull: "original research, spiritual discernment, and specialized mastery",
    element: "Water / Ether",
    gift: "piercing through superficial spin to find root truth",
    blindSpot: "withdrawing into isolation instead of explaining what you actually need",
    careers: ["Deep Research & Data Science", "Cybersecurity & Forensics", "Philosophy & Holistic Practice"],
    loveNeed: "quiet respect for private recharge time paired with sincere mental depth",
    remedy: "Journal weekly insights without self-judgment, care for stray animals, and schedule grounded social check-ins.",
    colours: ["Soft gold", "Misty green"],
    days: ["Monday", "Wednesday"],
    tarotName: "The Chariot",
    tarotSlug: "the-chariot",
    friends: [2, 4, 7, 9],
    challenges: [6, 8],
  },
  8: {
    number: 8,
    planet: "Saturn (Shani)",
    shortPlanet: "Shani",
    dates: "8, 17, 26",
    innerDrive: "endurance, accountability, institutional discipline, and long-horizon focus",
    destinyPull: "stewarding scale, law, finance, and enduring structures that mature after age 32",
    element: "Earth",
    gift: "composure during long setbacks that break faster, flashier peers",
    blindSpot: "emotional austerity and mistaking heavy struggle for the only honest path",
    careers: ["Corporate Finance & Law", "Real Estate & Infrastructure", "Operations & Governance"],
    loveNeed: "loyal partnership anchored in shared responsibility and unhurried presence",
    remedy: "Serve elders and working staff respectfully on Saturdays, guard rest strictly, and let warmth show at home.",
    colours: ["Midnight navy", "Charcoal"],
    days: ["Saturday", "Friday"],
    tarotName: "Justice",
    tarotSlug: "justice",
    friends: [4, 5, 8],
    challenges: [1, 3, 6],
  },
  9: {
    number: 9,
    planet: "Mars (Mangal)",
    shortPlanet: "Mangal",
    dates: "9, 18, 27",
    innerDrive: "protective courage, physical stamina, idealism, and decisive action",
    destinyPull: "championing humanitarian causes, bold turnarounds, and resilient service",
    element: "Fire",
    gift: "stepping into crisis rooms calmly and finishing hard chapters cleanly",
    blindSpot: "sharp temper when ideals meet bureaucratic delay",
    careers: ["Emergency Medicine & Surgery", "Defense, Policy & Civic Action", "Construction & Athletics"],
    loveNeed: "fierce mutual loyalty, physical vitality, and non-defensive repair after arguments",
    remedy: "Channel excess Martian heat through vigorous morning exercise on Tuesdays and pause 24 hours before sharp replies.",
    colours: ["Crimson", "Coral saffron"],
    days: ["Tuesday", "Thursday"],
    tarotName: "The Hermit",
    tarotSlug: "the-hermit",
    friends: [1, 3, 6, 9],
    challenges: [5, 8],
  },
};

function getHarmony(m: number, b: number): { harmony: PairHarmony; label: string; score: number } {
  if (m === b) {
    return {
      harmony: "synergy",
      label: "Pure Amplification (Same Planet)",
      score: 88,
    };
  }
  if (m === 8 && b === 3) {
    return {
      harmony: "balanced",
      label: "Balanced Neutrality",
      score: 78,
    };
  }
  const mEss = ESSENCE[m];
  const bEss = ESSENCE[b];
  const mLikesB = mEss.friends.includes(b);
  const bLikesM = bEss.friends.includes(m);
  const mChallengesB = mEss.challenges.includes(b);
  const bChallengesM = bEss.challenges.includes(m);

  if (mLikesB && bLikesM) {
    return { harmony: "synergy", label: "High Planetary Synergy", score: 92 };
  }
  if ((mLikesB && !bChallengesM) || (bLikesM && !mChallengesB)) {
    return { harmony: "synergy", label: "Supportive Alignment", score: 84 };
  }
  if (mChallengesB && bChallengesM) {
    return { harmony: "dynamic", label: "High-Contrast Mastery", score: 66 };
  }
  if (mChallengesB || bChallengesM) {
    return { harmony: "dynamic", label: "Creative Tension (Growth)", score: 71 };
  }
  return { harmony: "balanced", label: "Balanced Neutrality", score: 78 };
}

const PLANET_GLOSS: Record<number, string> = {
  1: "leadership & self-drive",
  2: "empathy & intuition",
  3: "wisdom & teaching",
  4: "logic & unconventional focus",
  5: "adaptability & communication",
  6: "harmony & care",
  7: "detachment & deep insight",
  8: "discipline & endurance",
  9: "courage & action",
};

function formatEnglishList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

export function getNumberEssence(num: number): NumberEssence {
  return ESSENCE[num] ?? ESSENCE[1];
}

export function buildMulankBhagyankPair(mulank: number, bhagyank: number): MulankBhagyankProfile {
  const m = ESSENCE[mulank];
  const b = ESSENCE[bhagyank];
  const { harmony, label, score } = getHarmony(mulank, bhagyank);
  const slug = `mulank-${mulank}-bhagyank-${bhagyank}`;

  const isSame = mulank === bhagyank;
  const archetypeTitle = isSame
    ? `Double ${m.shortPlanet} Concentration`
    : `${m.shortPlanet} Driver on ${b.shortPlanet} Path`;

  const title = `Mulank ${mulank} and Bhagyank ${bhagyank}: Career, Love & Remedies`;
  const description = `Mulank ${mulank} and Bhagyank ${bhagyank} (Moolank ${mulank} Bhagyank ${bhagyank}): ${m.shortPlanet} × ${b.shortPlanet} career, love, score (${score}/100) & Vedic remedies.`;

  const summary = isSame
    ? `You carry double ${m.shortPlanet} energy (${PLANET_GLOSS[mulank]}) in both daily habits and life direction. Below you will find your compatibility score, career fit, relationship pattern, 9-year outlook, and practical remedies.`
    : harmony === "synergy"
      ? `Your Mulank ${mulank} blends ${m.shortPlanet} (${PLANET_GLOSS[mulank]}) with a Bhagyank ${bhagyank} destiny ruled by ${b.shortPlanet} (${PLANET_GLOSS[bhagyank]}). Read on for your match score, best careers, love dynamics, upcoming turning-point years, and simple remedies.`
      : harmony === "balanced"
        ? `This pairing brings ${m.shortPlanet} (${PLANET_GLOSS[mulank]}) into daily life and ${b.shortPlanet} (${PLANET_GLOSS[bhagyank]}) into long-term destiny—a steady, middle-ground mix. Here is your full guide to career, love, lucky timing, and balancing habits.`
        : `This pairing contrasts ${m.shortPlanet} (${PLANET_GLOSS[mulank]}) with ${b.shortPlanet} (${PLANET_GLOSS[bhagyank]}), creating real friction early on and strong growth over time. Below is your career fit, relationship guide, yearly forecast, and grounding remedies.`;

  const innerVsOuter = isSame
    ? [
        `Born on the ${m.dates} of the month with a full birth-date sum of ${bhagyank}, you carry an unbroken ${m.shortPlanet} channel. People notice consistency immediately—your first impression matches who you are years later.`,
        `Because both numbers reinforce each other, watch out for blind-spot echo chambers under stress. Honest feedback from contrasting personalities keeps your judgment sharp.`,
      ]
    : [
        `Your Mulank ${mulank} (birth dates ${m.dates}) drives your quick, instinctive reactions—leaning naturally toward ${m.innerDrive}.`,
        `Bhagyank ${bhagyank} describes a broader direction shaped by ${b.destinyPull}. It does not activate at a fixed age; your choices, circumstances and experience shape how these qualities develop.`,
      ];

  const careerAlignment = isSame
    ? [
        `Direction tends to click earlier than usual because your instincts and external opportunities reward the same strengths. Deep specialization usually pays more than scattered multitasking.`,
        `Guard against burnout from repeating familiar habits when a pivot is due. Partnering with complementary numbers widens your commercial reach.`,
      ]
    : [
        `You perform strongest in roles that let ${m.shortPlanet}'s day-to-day instincts support ${b.shortPlanet}'s long-term path.`,
        harmony === "dynamic"
          ? `Early friction often comes from choosing work that suits only Mulank ${mulank} while ignoring Bhagyank ${bhagyank}. Hybrid roles bridging both lists below turn that contrast into an edge.`
          : `The two themes can complement each other when disciplined execution supports learning and growth. Choose important dates for practical reasons rather than treating a weekday as a guarantee.`,
      ];

  const careerRoles = Array.from(new Set([...m.careers, ...b.careers]));

  const loveDynamics = [
    `In relationships, your Mulank ${mulank} side asks for ${m.loveNeed}. Over the long term, Bhagyank ${bhagyank} deepens when you also honor ${b.loveNeed}.`,
    harmony === "dynamic"
      ? `Partners may notice a shift between your brisk ${m.shortPlanet} workday pace and quieter ${b.shortPlanet} needs at home. Naming expectations early prevents small misunderstandings from lingering.`
      : `With mutual respect and clear long-term goals, this pairing settles easily into warm, steady companionship.`,
  ];

  const moneyAndTiming = [
    `Financial progress is not tied to a guaranteed age or numerology cycle. A realistic budget, steady saving and informed decisions matter more than rushed bets.`,
    `Schedule key deals or fresh starts around ${m.days[0]} and ${b.days[0]} when your focus feels clearest.`,
  ];

  const remedies = Array.from(
    new Set([
      m.remedy,
      ...(isSame ? [] : [b.remedy]),
      harmony === "dynamic"
        ? `Bridge ${m.shortPlanet} and ${b.shortPlanet} energy intentionally by writing weekly reflections comparing what felt instinctive (${mulank}) versus what moved your larger goal (${bhagyank}) forward.`
        : `Honor both ${m.days[0]} and ${b.days[0]} as calm planning anchors rather than rushed reaction days.`,
    ]),
  );

  const tarotSynthesis = isSame
    ? `${m.tarotName} stands twice over this chart, highlighting undivided focus on mastering its core archetype without splitting your energy.`
    : `${m.tarotName} (Mulank ${mulank}) describes the immediate doorway you step through, while ${b.tarotName} (Bhagyank ${bhagyank}) reveals the enduring lesson that matures across your decades.`;

  return {
    slug,
    mulank,
    bhagyank,
    title,
    description,
    keywords: [
      `mulank ${mulank} and bhagyank ${bhagyank}`,
      `moolank ${mulank} bhagyank ${bhagyank}`,
      `mulank ${mulank} bhagyank ${bhagyank}`,
      `moolank ${mulank} and bhagyank ${bhagyank}`,
      `mulank ${mulank} and bhagyank ${bhagyank} combination`,
      `driver ${mulank} conductor ${bhagyank}`,
      `mulank ${mulank} compatibility with bhagyank ${bhagyank}`,
      `${m.shortPlanet.toLowerCase()} ${b.shortPlanet.toLowerCase()} numerology`,
    ],
    headline: `Mulank ${mulank} and Bhagyank ${bhagyank} Combination`,
    archetypeTitle,
    mulankPlanet: m.planet,
    bhagyankPlanet: b.planet,
    harmony,
    harmonyLabel: label,
    score,
    summary,
    innerVsOuter,
    careerAlignment,
    careerRoles,
    loveDynamics,
    moneyAndTiming,
    remedies,
    luckyColours: Array.from(new Set([...m.colours, ...b.colours])),
    luckyDays: Array.from(new Set([...m.days, ...b.days])),
    tarotBridge: {
      mulankCard: m.tarotName,
      mulankTarotSlug: m.tarotSlug,
      bhagyankCard: b.tarotName,
      bhagyankTarotSlug: b.tarotSlug,
      synthesis: tarotSynthesis,
    },
    faqs: [
      {
        question: `Is Mulank ${mulank} and Bhagyank ${bhagyank} (Moolank ${mulank} Bhagyank ${bhagyank}) a good combination?`,
        answer:
          harmony === "synergy"
            ? `Yes. In Vedic Ank Shastra, ${m.planet} (Mulank ${mulank}) and ${b.planet} (Bhagyank ${bhagyank}) share a ${label.toLowerCase()} bond (compatibility index ${score}/100), allowing daily habits and long-term destiny to support each other.`
            : harmony === "balanced"
              ? `In this numerology interpretation, it is a balanced pairing. ${m.planet} and ${b.planet} are considered neutral in the conventional natural-friendship framework; the numbers alone cannot predict outcomes.`
              : `It is a high-growth ${score}/100 combination. Because ${m.planet} and ${b.planet} carry contrasting lessons, early patience pays off hugely once you blend ${m.shortPlanet}'s drive with ${b.shortPlanet}'s long view.`,
      },
      {
        question: `Which career suits Mulank ${mulank} and Bhagyank ${bhagyank} best?`,
        answer: `Top paths combine Mulank ${mulank}'s ${m.gift} with Bhagyank ${bhagyank}'s destiny pull toward ${b.destinyPull}, including ${careerRoles.slice(0, 4).join(", ")}.`,
      },
      {
        question: `What are the lucky colours and days for Mulank ${mulank} + Bhagyank ${bhagyank}?`,
        answer: `The most supportive days are ${formatEnglishList(Array.from(new Set([...m.days, ...b.days])))}, paired with ${formatEnglishList(Array.from(new Set([...m.colours, ...b.colours])))}.`,
      },
    ],
    updated: PAIRS_UPDATED,
  };
}

export const ALL_MULANK_BHAGYANK_SLUGS: string[] = [];
for (let m = 1; m <= 9; m++) {
  for (let b = 1; b <= 9; b++) {
    ALL_MULANK_BHAGYANK_SLUGS.push(`mulank-${m}-bhagyank-${b}`);
  }
}

export function parseMulankBhagyankSlug(slug: string): { mulank: number; bhagyank: number } | null {
  const match = /^mulank-([1-9])-bhagyank-([1-9])$/.exec(slug);
  if (!match) return null;
  return { mulank: Number(match[1]), bhagyank: Number(match[2]) };
}

export function getMulankBhagyankPair(slug: string): MulankBhagyankProfile | undefined {
  const parsed = parseMulankBhagyankSlug(slug);
  if (!parsed) return undefined;
  return buildMulankBhagyankPair(parsed.mulank, parsed.bhagyank);
}

export function getMulankNumberRelations(num: number): {
  number: number;
  planet: string;
  friends: number[];
  challenges: number[];
} {
  const e = ESSENCE[num] ?? ESSENCE[1];
  return {
    number: e.number,
    planet: e.planet,
    friends: e.friends,
    challenges: e.challenges,
  };
}
