import type { RootNumber } from "@/lib/numerology/types";

export const PERSONAL_YEAR_UPDATED = "2027-01-01";

export type PersonalYearPacing = "Active" | "Harmony" | "Reflective";

export interface PersonalYearMeaning {
  value: RootNumber;
  title: string;
  tagline: string;
  pacing: PersonalYearPacing;
  planet: string;
  tarotArchetype: string;
  tarotSlug: string;
  overview: [string, string];
  love: string;
  career: string;
  money: string;
  watchOut: string;
  focusSteps: [string, string, string];
}

export const PERSONAL_YEAR_MEANINGS: Record<RootNumber, PersonalYearMeaning> = {
  1: {
    value: 1,
    title: "New Beginnings & Initiative",
    tagline: "Plant the seeds for the next nine years.",
    pacing: "Active",
    planet: "Sun",
    tarotArchetype: "The Magician",
    tarotSlug: "the-magician",
    overview: [
      "Personal Year 1 opens a fresh nine-year cycle. After the clearing and endings of a Year 9, this year invites bold first steps, independent choices, and setting clear intentions for where you want to grow next.",
      "You do not need every detail figured out in January. What matters most in a 1 Year is starting honestly—launching a new habit, pitching an idea, changing direction, or claiming more ownership over your schedule.",
    ],
    love: "Singles often meet someone who marks a genuinely different chapter, while couples benefit from refreshing routines and pursuing shared goals together rather than repeating old scripts.",
    career: "Strong timing for starting a role, side project, business, or skill track. Initiative and visibility tend to pay off faster than waiting quietly for permission.",
    money: "Focus on clean foundations: a new budget, separate savings goal, or modest investment in learning and tools that compound over the next cycle.",
    watchOut: "Starting too many projects at once, impatience with slow early results, or acting solo when honest feedback would save time.",
    focusSteps: [
      "Pick one primary goal for the year so your energy builds real momentum.",
      "Take a visible first step within the first quarter instead of over-planning.",
      "Treat small early missteps as normal feedback for a fresh cycle.",
    ],
  },
  2: {
    value: 2,
    title: "Patience, Partnership & Timing",
    tagline: "Let last year's seeds take root quietly.",
    pacing: "Reflective",
    planet: "Moon",
    tarotArchetype: "The High Priestess",
    tarotSlug: "the-high-priestess",
    overview: [
      "Personal Year 2 slows the tempo right after the rush of Year 1. Instead of pushing hard for instant breakthroughs, this year rewards diplomacy, collaboration, attentive listening, and giving early plans time to mature.",
      "Small details matter more now than grand gestures. Relationships, mentors, and quiet adjustments often reveal the opening you need once timing clicks into place.",
    ],
    love: "One of the strongest cycle years for deepening trust, honest conversations, and emotional steadiness—whether getting to know someone slowly or strengthening an existing partnership.",
    career: "Teamwork, behind-the-scenes support, negotiation, and refining work already underway tend to outperform aggressive solo moves.",
    money: "Favor steady habits, shared financial clarity, and cautious review before committing to risky or hurried agreements.",
    watchOut: "Over-accommodating others at your own expense, reading anxiety into quiet spells, or growing frustrated when progress feels slow.",
    focusSteps: [
      "Invest in two or three key relationships with genuine attention.",
      "Pause before reacting in tense conversations; listen for what is unsaid.",
      "Keep chipping away quietly at the projects you began in Year 1.",
    ],
  },
  3: {
    value: 3,
    title: "Creativity, Expression & Visibility",
    tagline: "Share your voice and expand your circle.",
    pacing: "Active",
    planet: "Jupiter",
    tarotArchetype: "The Empress",
    tarotSlug: "the-empress",
    overview: [
      "Personal Year 3 brings lighter, more expressive energy into the cycle. Ideas that were simmering privately now want an audience—through writing, speaking, creative projects, teaching, or social connection.",
      "Optimism and curiosity run higher in a 3 Year. You often find opportunities through people, introductions, and playful experimentation rather than rigid solo effort.",
    ],
    love: "Warm, sociable, and flirtatious energy encourages meeting new people and bringing lightness, shared hobbies, and candid affection back into long-term relationships.",
    career: "Great for presentations, content, marketing, networking, workshops, and creative pivots where showing up clearly creates momentum.",
    money: "Extra social spending can creep up quickly. Enjoy life while setting a simple cap on discretionary purchases so creative enthusiasm stays sustainable.",
    watchOut: "Scattering focus across too many shiny ideas, leaving tasks half-finished, or saying yes just to keep everyone happy.",
    focusSteps: [
      "Publish, share, or pitch your work more openly than feels comfortable.",
      "Schedule regular creative and social energy alongside focused finish lines.",
      "Close out one project before chasing the next exciting idea.",
    ],
  },
  4: {
    value: 4,
    title: "Structure, Discipline & Groundwork",
    tagline: "Build sturdy systems that actually hold.",
    pacing: "Reflective",
    planet: "Rahu / Uranus",
    tarotArchetype: "The Emperor",
    tarotSlug: "the-emperor",
    overview: [
      "Personal Year 4 trades flashiness for durability. It asks you to roll up your sleeves, organize your routines, reinforce finances, and turn promising ideas into reliable systems that survive real life.",
      "Progress in a 4 Year rarely looks dramatic week by week—yet by December, steady consistency often leaves you standing on far firmer ground than you imagined.",
    ],
    love: "Reliability speaks louder than grand promises this year. Clear expectations, dependable follow-through, and shared practical plans deepen commitment.",
    career: "Ideal for credentials, process upgrades, documentation, operational roles, and steady skill mastery that earns long-term trust.",
    money: "One of the best years to audit recurring costs, pay down balances, build emergency reserves, and keep budgets grounded.",
    watchOut: "Burnout from refusing rest, rigid perfectionism, or resenting routine work that is quietly setting up your future freedom.",
    focusSteps: [
      "Simplify three daily or weekly routines so consistency feels realistic.",
      "Tackle delayed paperwork, maintenance, and financial housekeeping early.",
      "Protect regular sleep, movement, and downtime on the calendar.",
    ],
  },
  5: {
    value: 5,
    title: "Change, Freedom & Discovery",
    tagline: "Stay flexible as new paths open up.",
    pacing: "Active",
    planet: "Mercury",
    tarotArchetype: "The Hierophant",
    tarotSlug: "the-hierophant",
    overview: [
      "Sitting right at the midpoint of the nine-year cycle, Personal Year 5 shakes up stale routines. Travel, career pivots, unexpected invitations, and shifting perspectives frequently turn this into a dynamic, fast-moving year.",
      "Adaptability is your advantage in a 5 Year. Rather than gripping tightly onto last year's rigid plan, keep your priorities clear and let fresh experiences show you better options.",
    ],
    love: "Strong curiosity favors spontaneous plans, new social circles, and honest conversations about personal space and freedom inside relationships.",
    career: "Promising for exploring new markets, lateral moves, sales, media, freelancing, or learning modern tools that widen your options.",
    money: "Income and expenses can fluctuate more than usual. Pair flexibility with a calm buffer so impulsive spending does not erode your freedom.",
    watchOut: "Restlessness for its own sake, abandoning good long-term work too quickly, or overcommitting to every invitation.",
    focusSteps: [
      "Leave reasonable breathing room in your schedule for unexpected turns.",
      "Test new paths through manageable experiments before burning bridges.",
      "Review one outdated habit and deliberately try a fresher approach.",
    ],
  },
  6: {
    value: 6,
    title: "Home, Love & Responsibility",
    tagline: "Care for the people and spaces that matter.",
    pacing: "Harmony",
    planet: "Venus",
    tarotArchetype: "The Lovers",
    tarotSlug: "the-lovers",
    overview: [
      "Personal Year 6 shifts attention toward heart, home, family, and meaningful commitments. Moving house, deepening partnerships, supporting relatives, or improving your daily living environment often take center stage.",
      "Harmony here grows from balanced responsibility—showing up warmly for others while still keeping honest boundaries around your own time and energy.",
    ],
    love: "A classic relationship year for deepening commitment, repairing old friction, talking openly about shared values, or seeking someone who feels genuinely steady.",
    career: "Service, teaching, design, healthcare, hospitality, mentoring, and collaborative leadership tend to feel especially rewarding.",
    money: "Home, family, and comfort expenses often rise. Budget intentionally for quality upgrades while avoiding pressure to overspend for appearances.",
    watchOut: "People-pleasing, taking responsibility for everyone else's feelings, or delaying difficult conversations just to keep temporary peace.",
    focusSteps: [
      "Prioritize honest, warm check-ins with close friends and family.",
      "Upgrade one space or routine at home that affects daily calm.",
      "Balance generosity with clear, kind personal boundaries.",
    ],
  },
  7: {
    value: 7,
    title: "Reflection, Study & Inner Clarity",
    tagline: "Step back, learn deeply, and trust quiet thought.",
    pacing: "Reflective",
    planet: "Ketu / Neptune",
    tarotArchetype: "The Chariot",
    tarotSlug: "the-chariot",
    overview: [
      "Personal Year 7 draws energy inward. Rather than chasing nonstop external hustle, this year rewards research, specialized study, spiritual or reflective practice, and honest reassessment of what actually matters to you.",
      "Progress in a 7 Year is often invisible at first—clarity arrives through quieter mornings, reading, journaling, and giving your mind room to sort signal from noise.",
    ],
    love: "Quality beats quantity. Both singles and couples benefit from thoughtful solitude, emotional honesty, and avoiding pressure to perform socially when quiet recharging is needed.",
    career: "Well suited for deep technical work, analysis, writing, strategy, exams, certifications, and planning ahead before major public launches.",
    money: "Avoid flashy speculation or confusing verbal deals. Review details carefully and invest modestly in durable skills and knowledge.",
    watchOut: "Withdrawing into isolation, overthinking simple choices, or dismissing trusted friends' practical perspectives.",
    focusSteps: [
      "Guard regular screen-free quiet time for reading, thinking, or journaling.",
      "Pick one meaningful subject or skill to study in real depth.",
      "Stay connected with a small circle of grounded people you trust.",
    ],
  },
  8: {
    value: 8,
    title: "Momentum, Mastery & Accountability",
    tagline: "Step into leadership and measure real results.",
    pacing: "Active",
    planet: "Saturn",
    tarotArchetype: "Strength / Justice",
    tarotSlug: "strength",
    overview: [
      "Personal Year 8 brings practical harvest and accountability. The habits, skills, and choices built across earlier years tend to show visible outcomes now—especially around work, leadership, contracts, and finances.",
      "It rewards clear standards, steady composure under pressure, and fair give-and-take rather than shortcuts.",
    ],
    love: "Shared values around effort, fairness, and long-term direction come into focus. Honest conversations about balance and expectations strengthen lasting bonds.",
    career: "Favorable for promotions, negotiations, business milestones, executive responsibility, and claiming credit for consistent past work.",
    money: "A sharp year for reviewing pricing, debt, compensation, and long-term planning—always verifying figures carefully rather than chasing quick wins.",
    watchOut: "Over-identifying with titles or net worth, ignoring personal wellbeing while chasing goals, or letting tension turn into control.",
    focusSteps: [
      "Review contracts, budgets, and goals with plain, honest numbers.",
      "Ask clearly for fair compensation or scope aligned with your output.",
      "Pair ambition with steady rest so strong momentum stays sustainable.",
    ],
  },
  9: {
    value: 9,
    title: "Completion, Release & Renewal",
    tagline: "Clear the stage before the next cycle begins.",
    pacing: "Reflective",
    planet: "Mars",
    tarotArchetype: "The Hermit",
    tarotSlug: "the-hermit",
    overview: [
      "Personal Year 9 closes out the nine-year cycle. Its theme is completion—wrapping up unfinished projects, releasing outgrown habits or commitments, forgiving what no longer helps you carry forward, and recognizing how far you have come.",
      "Think of a 9 Year as clearing desk space in December before starting fresh in January: making room intentionally helps your next Year 1 feel focused instead of cluttered.",
    ],
    love: "Honest closure brings relief—whether letting go of outdated patterns inside a healthy relationship or respectfully ending a connection that has run its course.",
    career: "Excellent for finishing long projects, archiving old work, handing off roles cleanly, and mentoring others rather than launching rushed brand-new bets.",
    money: "Tidy up loose ends: cancel unused subscriptions, settle lingering balances, simplify clutter, and consider charitable or generous gestures within your means.",
    watchOut: "Clinging tightly to situations that have clearly ended, rushing into a brand-new cycle too soon, or skipping gratitude for what worked.",
    focusSteps: [
      "List three unfinished projects or commitments to formally close this year.",
      "Declutter physical, digital, and calendar space so new ideas can breathe.",
      "Reflect on the biggest lessons from the past nine years before planning ahead.",
    ],
  },
};

export interface PersonalYearExample {
  label: string;
  dob: string;
  targetYear: number;
  formula: string;
  rawSum: number;
  reduction?: string;
  result: RootNumber;
  note: string;
}

export const PERSONAL_YEAR_WORKED_EXAMPLES: PersonalYearExample[] = [
  {
    label: "2027 Example (Standard reduction)",
    dob: "23 July",
    targetYear: 2027,
    formula: "2 + 3 (day) + 7 (month) + 2 + 0 + 2 + 7 (year)",
    rawSum: 23,
    reduction: "2 + 3 = 5",
    result: 5,
    note: "2027 is a Universal Year 2 (from 11). This birthday enters Personal Year 5 — a flexible year of change.",
  },
  {
    label: "2027 Example (Master intermediate 22)",
    dob: "19 October",
    targetYear: 2027,
    formula: "1 + 9 (day) + 1 + 0 (month) + 2 + 0 + 2 + 7 (year)",
    rawSum: 22,
    reduction: "2 + 2 = 4",
    result: 4,
    note: "Birth year is never added. The sum lands on 22, which reduces to Personal Year 4 (or 22/4 in Master Year traditions).",
  },
];

export const PERSONAL_YEAR_FAQS = [
  {
    question: "What is a Personal Year number in numerology?",
    answer:
      "A Personal Year number is a single digit from 1 to 9 representing the broad annual theme you are moving through inside a repeating nine-year cycle. Unlike your birth-derived Mulank or Life Path number, it shifts every calendar year and is traditionally used for reflection and planning rather than fixed predictions.",
  },
  {
    question: "How do you calculate your Personal Year number?",
    answer:
      "Add your birth day, birth month, and all four digits of the target calendar year, then reduce the total to a single digit between 1 and 9. Your birth year is excluded because the calculation overlays the current year's energy onto your birthday.",
  },
  {
    question: "What is the Universal Year number for 2027?",
    answer:
      "Add the digits of 2027: 2 + 0 + 2 + 7 = 11, which reduces to 2 (1 + 1). That makes 2027 a Universal Year 2 (with an underlying 11/2 note in Master Number traditions), emphasizing patience, cooperation, and steady alignment.",
  },
  {
    question: "When does a Personal Year change — January 1 or my birthday?",
    answer:
      "Most modern Western and Vedic numerology calculators switch the Personal Year on January 1 so it aligns cleanly with the calendar year and Universal Year. Some practitioners also observe a subtle transition window starting around your birthday or during the final quarter of the preceding year.",
  },
  {
    question: "Can a Personal Year be a Master Number (11 or 22)?",
    answer:
      "In strict 1–9 reduction, every Personal Year reduces to a single digit (11 becomes 2, and 22 becomes 4). Some Western numerology schools highlight 11/2 or 22/4 as heightened Master Years when the unreduced sum lands on 11 or 22; our calculator displays both so you can read either tradition.",
  },
  {
    question: "How is a Personal Year different from Mulank and Bhagyank (Life Path)?",
    answer:
      "Your Mulank (Birth Number) comes from your birth day alone, and your Bhagyank (Life Path / Destiny Number) comes from your complete date of birth including your birth year—both stay permanent for life. Your Personal Year changes every year and describes the temporary seasonal backdrop rather than your core traits.",
  },
];
