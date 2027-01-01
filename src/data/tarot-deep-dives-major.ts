import type { TarotDeepDive } from "./tarot-deep-dives";

/**
 * Hand-crafted deep dives for the remaining 17 Major Arcana cards.
 * Combined with the 5 Major Arcana entries already in `tarot-deep-dives.ts`,
 * this completes 22/22 Major Arcana pages without adding any new routes.
 */
export const MAJOR_DEEP_DIVES: Record<string, TarotDeepDive> = {
  "the-high-priestess": {
    realLifeScenario: {
      heading: "A real-life example of The High Priestess",
      paragraphs: [
        "You receive a job offer that looks generous on paper, yet something in the final interview left you uneasy—a vague answer about turnover or an abrupt shift in tone when you asked about hours. Rather than signing overnight or accusing anyone, you pause, sleep on it, and quietly gather more context before committing.",
        "In relationships and creative work, The High Priestess often appears when the most useful information has not been spoken aloud yet. Silence, pattern recognition, and private reflection give you sharper answers than frantic texting or asking ten friends to vote on your choice.",
      ],
    },
    imageryFocus: {
      heading: "Boaz, Jachin, and the veiled scroll",
      items: [
        {
          detail: "Black (B) and white (J) pillars",
          meaning:
            "Borrowed from temple symbolism, the two pillars frame duality—spoken vs. unspoken, conscious vs. subconscious—with the High Priestess seated squarely between them rather than picking one extreme.",
        },
        {
          detail: "Partially hidden 'TORA' scroll",
          meaning:
            "Her mantle covers part of the parchment, showing that full truth arrives in layers. Forcing premature certainty misses what is still unfolding behind the veil.",
        },
        {
          detail: "Pomegranate curtain and crescent moon",
          meaning:
            "The thin veil decorated with pomegranates separates surface chatter from quiet inner knowing, while the crescent moon at her feet ties her insight to timing, cycles, and patience.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-magician",
        name: "The Magician",
        difference:
          "The Magician acts outward with visible tools and persuasion. The High Priestess waits inward, listening until the hidden facts surface on their own.",
      },
      {
        slug: "the-hermit",
        name: "The Hermit",
        difference:
          "Both favor quiet solitude, yet The Hermit seeks wisdom through deliberate study and experience while The High Priestess relies on intuition and unspoken cues.",
      },
      {
        slug: "the-moon",
        name: "The Moon",
        difference:
          "The Moon blurs perception with fear, illusion, and mixed signals. The High Priestess stays calm and lucid inside the mystery, even without every answer.",
      },
    ],
    spreadScenarios: [
      {
        position: "Current situation",
        meaning: "Key details are still undisclosed or developing behind the scenes; avoid making irreversible promises yet.",
      },
      {
        position: "Advice",
        meaning: "Keep plans private for a few days, trust subtle gut reads, and observe actions instead of pressing for quick explanations.",
      },
      {
        position: "Yes / No",
        meaning: "Upright leans Maybe—timing is not ripe for a blunt yes or no. Reversed tilts No because ignored intuition or hidden facts muddy the choice.",
      },
    ],
    commonMistakes: [
      "Expecting an instant concrete verdict: The High Priestess deliberately withholds certainty until missing context reveals itself.",
      "Confusing anxiety with intuition: real intuition feels calm and steady even when inconvenient, whereas fear feels urgent and frantic.",
    ],
  },

  "the-empress": {
    realLifeScenario: {
      heading: "A real-life example of The Empress",
      paragraphs: [
        "Think of tending a creative business or home project that finally starts producing on its own because you stopped micromanaging it every hour—regular sleep, steady nourishment, patient iteration, and room for ideas to mature into real revenue or comfort.",
        "In family and romantic life, The Empress marks periods of warmth, hospitality, physical recovery, or literal pregnancy and caregiving—any season where generosity and steady care multiply what you invest.",
      ],
    },
    imageryFocus: {
      heading: "Twelve stars, wheat, and the Venus shield",
      items: [
        {
          detail: "Crown of twelve stars",
          meaning:
            "Twelve echoes the zodiac wheel and full calendar year, pointing to natural rhythms of growth rather than overnight shortcuts.",
        },
        {
          detail: "Ripening wheat and cypress grove",
          meaning:
            "The golden field promises tangible harvest from sustained effort, while flowing water linking forest to garden ties emotion directly to creative fertility.",
        },
        {
          detail: "Heart-shaped shield bearing the glyph of Venus",
          meaning:
            "Explicitly connects The Empress to beauty, affection, sensory pleasure, and material comfort earned through care rather than force.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-emperor",
        name: "The Emperor",
        difference:
          "The Empress cultivates growth through warmth, abundance, and organic timing; The Emperor protects that growth with rules, borders, and structure.",
      },
      {
        slug: "nine-of-pentacles",
        name: "Nine of Pentacles",
        difference:
          "Nine of Pentacles spotlights self-made personal independence and refined comfort. The Empress feels broader, warmer, and more generative toward others.",
      },
    ],
    spreadScenarios: [
      {
        position: "Love / family",
        meaning: "Strong affection, sensual warmth, deepening comfort, or expanding a shared home and family.",
      },
      {
        position: "Career / creativity",
        meaning: "Ideas conceived now have staying power; invest in quality, design, and client care rather than rushing a cheap launch.",
      },
      {
        position: "Reversed warning",
        meaning: "Watch for over-giving to the point of exhaustion, smothering boundaries, or stalled creative energy.",
      },
    ],
    commonMistakes: [
      "Assuming The Empress only predicts pregnancy: in most everyday readings it points to creativity, physical wellbeing, abundance, and nurturing environments.",
      "Forgetting her earthy practicality: abundance here requires tending the soil, not passively wishing for a harvest.",
    ],
  },

  "the-emperor": {
    realLifeScenario: {
      heading: "A real-life example of The Emperor",
      paragraphs: [
        "After a chaotic quarter of missed deadlines and unclear roles, a founder finally puts clear ownership, weekly budgets, and firm meeting agendas on paper. Everyone breathes easier—not because things got warmer, but because expectations stopped shifting overnight.",
        "Personally, The Emperor arrives when willpower and structure solve what wishful thinking could not: setting a non-negotiable savings transfer, honoring bedtimes, or holding a firm boundary with someone who keeps testing your limits.",
      ],
    },
    imageryFocus: {
      heading: "Ram heads, armor, and the bare mountains",
      items: [
        {
          detail: "Four carved ram heads on the stone throne",
          meaning:
            "Rams link directly to Aries—initiative, assertion, and leadership that steps forward first when responsibility needs a clear owner.",
        },
        {
          detail: "Steel armor tucked beneath a red robe",
          meaning:
            "He stays ready to defend order at a moment's notice, pairing outward authority with disciplined self-command.",
        },
        {
          detail: "Ankh scepter and golden orb",
          meaning:
            "Balances life-force (the ankh) with material responsibility (the orb). True authority sustains what it governs rather than crushing it.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-empress",
        name: "The Empress",
        difference:
          "The Empress creates fertile conditions for life and ideas to expand; The Emperor builds the walls, laws, and calendar that keep them durable.",
      },
      {
        slug: "king-of-wands",
        name: "King of Wands",
        difference:
          "Both command rooms naturally. King of Wands leads through charisma and bold vision; The Emperor leads through rules, systems, and steady precedent.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / leadership",
        meaning: "Step into accountability, formalize agreements in writing, and prioritize execution over improvising.",
      },
      {
        position: "Love reading",
        meaning: "Dependable, protective commitment—or a warning to check whether one partner is controlling decisions instead of sharing them.",
      },
      {
        position: "Yes / No",
        meaning: "Upright is a solid Yes when backed by discipline and structure. Reversed shifts to No due to rigidity, ego clashes, or weak follow-through.",
      },
    ],
    commonMistakes: [
      "Reading The Emperor automatically as a tyrant: upright, he represents fair protection and reliability; domination usually shows up reversed.",
      "Ignoring the barren mountains behind him: pure logic without warmth (The Empress) eventually turns lonely and brittle.",
    ],
  },

  "the-hierophant": {
    realLifeScenario: {
      heading: "A real-life example of The Hierophant",
      paragraphs: [
        "Instead of reinventing a complex legal, medical, or career process from scratch, you hire a credentialed mentor, enroll in a structured apprenticeship, or follow a time-tested playbook that already helped hundreds of people succeed safely.",
        "In family and relationships, The Hierophant shows up around formal commitments—engagement traditions, shared cultural rituals, counseling, or discovering where your own values align (or clash) with what you were taught growing up.",
      ],
    },
    imageryFocus: {
      heading: "Crossed keys, triple crown, and two acolytes",
      items: [
        {
          detail: "Two crossed golden keys at his feet",
          meaning:
            "Symbolize unlocking established knowledge through study, practice, and guidance rather than guessing in the dark.",
        },
        {
          detail: "Three-tiered crown and triple cross",
          meaning:
            "Points to structured layers of meaning—body, mind, and spirit—or practical rules connecting everyday ethics to long-term legacy.",
        },
        {
          detail: "Two kneeling learners in robes of roses and lilies",
          meaning:
            "Highlights mentorship and community transmission: wisdom shared transparently across generations, not hoarded alone.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-high-priestess",
        name: "The High Priestess",
        difference:
          "The High Priestess guards private, unspoken intuition. The Hierophant teaches formal, public doctrine and structured traditions.",
      },
      {
        slug: "the-lovers",
        name: "The Lovers",
        difference:
          "The Lovers tests personal conscience and mutual choice; The Hierophant adds institutions, vows, family approval, and shared community norms.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / study",
        meaning: "Favors accredited courses, licensing exams, mentorship, established companies, and playing by proven rules.",
      },
      {
        position: "Love / commitment",
        meaning: "Points toward formalizing a bond, shared traditions, or aligning expectations with extended family.",
      },
      {
        position: "Yes / No",
        meaning: "Upright leans Yes—especially through established channels or trusted guidance. Reversed tilts No when blind conformity or broken trust undermines the path.",
      },
    ],
    commonMistakes: [
      "Assuming The Hierophant is always boring or oppressive: upright, tried-and-true structure saves years of avoidable trial and error.",
      "Forgetting the reversed meaning: reversed can represent healthy non-conformity and questioning outdated rules that no longer fit.",
    ],
  },

  "the-chariot": {
    realLifeScenario: {
      heading: "A real-life example of The Chariot",
      paragraphs: [
        "You have to relocate for a dream role while balancing family expectations at home—two pulling urges that refuse to wait politely. The Chariot does not eliminate the tension; it steers both horses forward by picking one firm destination and refusing to drop the reins.",
        "In everyday pulls, it often arrives right before breakthroughs in fitness goals, tight launch deadlines, licensing exams, long-distance travel, or vehicle purchases where pure focus beats raw talent.",
      ],
    },
    imageryFocus: {
      heading: "Two sphinxes with no physical reins",
      items: [
        {
          detail: "One black sphinx and one white sphinx",
          meaning:
            "Opposing instincts—caution vs. ambition, emotion vs. logic—pull in different directions unless disciplined willpower aligns them.",
        },
        {
          detail: "No leather reins in the driver's hands",
          meaning:
            "Control comes from mental focus, confidence, and clarity of purpose rather than brute force.",
        },
        {
          detail: "Starry canopy and crescent shoulder guards",
          meaning:
            "Links cosmic timing and emotional self-mastery to forward victory—the city lies behind him because he already chose the road ahead.",
        },
      ],
    },
    compareCards: [
      {
        slug: "eight-of-wands",
        name: "Eight of Wands",
        difference:
          "Eight of Wands represents events hurtling rapidly once launched. The Chariot demands active steering through competing pressures.",
      },
      {
        slug: "strength",
        name: "Strength",
        difference:
          "Both master raw impulses: The Chariot pushes ahead through bold willpower; Strength steadies the storm through calm patience and gentleness.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / goals",
        meaning: "Strong forward drive, promotions, winning bids, or decisive relocation; keep distractions sharply pruned.",
      },
      {
        position: "Reversed warning",
        meaning: "Scattered energy, stalled plans, or barreling ahead stubbornly without checking whether the road actually leads where you want.",
      },
    ],
    commonMistakes: [
      "Reading speed as automatic success: ignoring conflicting goals underneath eventually pulls the chariot sideways.",
      "Forcing people along for the ride: willpower moves your own choices, not someone else's consent.",
    ],
  },

  strength: {
    realLifeScenario: {
      heading: "A real-life example of Strength",
      paragraphs: [
        "Someone criticizes your project harshly in a public thread. Your first instinct is to fire back with sarcasm. Strength is closing the draft, waiting an hour, and replying calmly with facts—keeping total self-respect without losing your temper or giving up the floor.",
        "It also appears throughout long recoveries, patience with a frightened pet or anxious loved one, and rebuilding confidence after a setback where quiet daily consistency outperforms loud willpower.",
      ],
    },
    imageryFocus: {
      heading: "Bare hands closing the lion's jaw",
      items: [
        {
          detail: "White robe laced with garlands of flowers",
          meaning:
            "Unlike armored fighters, the woman carries no sword or shield—pure composure and empathy tame the force that violence would only provoke.",
        },
        {
          detail: "Infinity symbol (lemniscate) overhead",
          meaning:
            "Echoes The Magician's sign of infinite focus, tying enduring emotional balance directly to steady inner confidence.",
        },
        {
          detail: "Calm lion leaning into her touch",
          meaning:
            "The lion is not killed or chained; pride, appetite, and anger are befriended and channeled constructively.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-chariot",
        name: "The Chariot",
        difference:
          "The Chariot drives boldly outward to conquer obstacles. Strength works quietly from the inside, turning impulse into poised courage.",
      },
      {
        slug: "the-hermit",
        name: "The Hermit",
        difference:
          "The Hermit withdraws completely to understand himself. Strength stays right inside the arena with the lion, steady and present.",
      },
    ],
    spreadScenarios: [
      {
        position: "Advice",
        meaning: "Lead with steady calm, repeat your boundary gently, and refuse to escalate a heated moment.",
      },
      {
        position: "Love reading",
        meaning: "Deep patience, emotional safety, forgiving small flaws, and steady loyalty over drama.",
      },
      {
        position: "Career / work",
        meaning: "Quiet leadership, steady resilience on complex projects, and influence earned through composure rather than volume.",
      },
      {
        position: "Reversed warning",
        meaning: "Self-doubt, insecurity, low energy, or raw emotion spilling out after over-holding tension—pause to recover before pushing ahead.",
      },
    ],
    commonMistakes: [
      "Reading Strength as suppressing anger completely: the lion keeps its vitality—you direct its power rather than pretending it does not exist.",
      "Reading Strength reversed as permanent weakness or failure: it almost always flags temporary self-doubt, burnout, or impatience asking for recovery.",
      "Confusing Strength #8 with Justice #11 in older decks: Rider–Waite–Smith intentionally places Strength at 8 to align with Leo.",
    ],
  },

  "the-hermit": {
    realLifeScenario: {
      heading: "A real-life example of The Hermit",
      paragraphs: [
        "After a busy year of nonstop advice from friends, podcasts, and social feeds, you mute notifications for a long weekend, pull out a blank notebook, and finally hear what you genuinely want next for your career or marriage.",
        "This card rarely asks you to vanish forever. It marks a deliberate pause to sort fact from noise, finish deep research, consult one wise mentor, and step back into the world with a clearer lantern.",
      ],
    },
    imageryFocus: {
      heading: "The six-pointed star inside the lantern",
      items: [
        {
          detail: "Lantern illuminating only a short radius",
          meaning:
            "Truth arrives step by step—enough light for your next honest move, not a floodlight revealing the next ten years.",
        },
        {
          detail: "Snowy mountain peak",
          meaning:
            "Perspective takes effort and temporary distance from everyday chatter, allowing calm hindsight.",
        },
        {
          detail: "Plain gray cloak and tall wooden staff",
          meaning:
            "No royal ornaments or spectators: humility, focus, and steady self-reliance carry him cleanly.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-high-priestess",
        name: "The High Priestess",
        difference:
          "The High Priestess sits behind a veil tuning into silent intuition. The Hermit climbs deliberately with a lantern of lived experience.",
      },
      {
        slug: "four-of-swords",
        name: "Four of Swords",
        difference:
          "Four of Swords focuses on mental rest and physical recovery. The Hermit actively searches for truth, values, and long-term direction.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / decisions",
        meaning: "Audit your numbers, study quietly, or seek one seasoned specialist rather than chasing group consensus.",
      },
      {
        position: "Yes / No",
        meaning: "Upright leans Maybe—pause and reflect before acting. Reversed tilts No when isolation turns into avoidance or stubborn secrecy.",
      },
    ],
    commonMistakes: [
      "Assuming The Hermit guarantees loneliness: chosen solitude restores clarity and actually deepens future relationships.",
      "Staying withdrawn too long: the lantern is meant to guide both your next step and eventually others behind you.",
    ],
  },

  "wheel-of-fortune": {
    realLifeScenario: {
      heading: "A real-life example of Wheel of Fortune",
      paragraphs: [
        "A colleague leaves unexpectedly and suddenly opens the leadership role you hoped for a year ago—or an industry trend shifts overnight, rewarding skills you quietly built two winters back while stalling an outdated business model.",
        "The Wheel reminds you that timing and external cycles matter alongside effort: ride the tailwind cleanly when it lifts you, and keep humble reserves ready for when the spoke turns back downward.",
      ],
    },
    imageryFocus: {
      heading: "Four winged creatures and the rotating wheel",
      items: [
        {
          detail: "Angel, eagle, lion, and bull reading in the corners",
          meaning:
            "Represent the four fixed zodiac signs (Aquarius, Scorpio, Leo, Taurus) studying steady truth while life keeps spinning in the center.",
        },
        {
          detail: "TARO / ROTA lettering around the rim",
          meaning:
            "Spells both 'Tarot' and 'wheel' in Latin—signaling repeating cycles where nothing good or painful stays pinned at the top forever.",
        },
        {
          detail: "Sphinx poised flat across the summit",
          meaning:
            "Balanced awareness at the still hub keeps you calm whether the outer rim lifts or dips.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-tower",
        name: "The Tower",
        difference:
          "The Tower breaks brittle structures with a sudden shock. Wheel of Fortune shifts circumstances through wider timing, luck, and turning cycles.",
      },
      {
        slug: "the-world",
        name: "The World",
        difference:
          "Wheel of Fortune spins mid-story through fresh twists; The World completes the full cycle cleanly with earned integration.",
      },
    ],
    spreadScenarios: [
      {
        position: "Timing / change",
        meaning: "Unexpected openings, travel, lucky breaks, or rapid pivots favored—stay flexible enough to catch the window.",
      },
      {
        position: "Reversed warning",
        meaning: "Delays, bad timing, or fighting a change that has already arrived; cut losses on stubborn habits.",
      },
    ],
    commonMistakes: [
      "Reading it as passive fate with zero agency: you cannot stop the wheel, yet you control your balance and preparation at the center.",
      "Assuming an upswing never cools off: save, document, and build goodwill while luck runs warm.",
    ],
  },

  justice: {
    realLifeScenario: {
      heading: "A real-life example of Justice",
      paragraphs: [
        "Contract negotiations, tax filings, custody agreements, performance reviews, or owning up to a mistake cleanly before it snowballs—Justice shows up wherever facts, fairness, and documented cause-and-effect decide the verdict.",
        "Rather than punishing arbitrarily, it mirrors back the exact quality of past choices: fair preparation brings fair protection, while shortcuts eventually surface under bright daylight.",
      ],
    },
    imageryFocus: {
      heading: "Upright sword and level golden scales",
      items: [
        {
          detail: "Double-edged sword held straight upward",
          meaning:
            "Truth cuts cleanly on both sides—objective clarity without playing favorites or softening uncomfortable facts.",
        },
        {
          detail: "Balanced brass scales",
          meaning:
            "Weighs evidence, intent, and real-world consequence side by side before reaching a decision.",
        },
        {
          detail: "Square clasp pinning the cloak",
          meaning:
            "Echoes grounded stability and structured accountability rather than impulsive emotional reaction.",
        },
      ],
    },
    compareCards: [
      {
        slug: "judgement",
        name: "Judgement",
        difference:
          "Justice reviews concrete deeds, contracts, and fairness right here in everyday life. Judgement marks a deeper spiritual awakening and second chance.",
      },
      {
        slug: "two-of-swords",
        name: "Two of Swords",
        difference:
          "Two of Swords puts on a blindfold to avoid deciding. Justice looks straight ahead with open eyes and owns the ruling.",
      },
    ],
    spreadScenarios: [
      {
        position: "Legal / work",
        meaning: "Contracts, reviews, settlements, and audits land squarely on documented evidence; keep records tidy.",
      },
      {
        position: "Yes / No",
        meaning: "Upright leans Maybe—the answer depends directly on facts, fairness, and past effort. Reversed leans No due to bias, missing accountability, or unfair terms.",
      },
    ],
    commonMistakes: [
      "Expecting Justice to automatically favor your side: the card promises fair alignment with facts, not blind loyalty.",
      "Ignoring your own half of the scales: check where honesty with yourself clears the entire dispute.",
    ],
  },

  "the-hanged-man": {
    realLifeScenario: {
      heading: "A real-life example of The Hanged Man",
      paragraphs: [
        "Waiting weeks on a visa, medical result, or hiring freeze while every instinct screams to fix it right now—The Hanged Man invites you to stop thrashing against the pause and use the stillness to look at the entire problem upside down.",
        "Often the breakthrough arrives only when you trade one outdated assumption for patience, acceptance, or a modest voluntary sacrifice that unlocks a much wiser path next month.",
      ],
    },
    imageryFocus: {
      heading: "Serene face and golden halo upside down",
      items: [
        {
          detail: "No pain or panic in his expression",
          meaning:
            "He hangs voluntarily by one ankle, signaling deliberate surrender and shifted perspective rather than helplessness.",
        },
        {
          detail: "Radiant halo around his lowered head",
          meaning:
            "Reversing usual habits sparks fresh insight—solutions invisible when rushing upright become obvious once you pause.",
        },
        {
          detail: "Free leg folded into a figure four",
          meaning:
            "Quiet discipline inside limbo: nothing is wasted when waiting becomes conscious reflection.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-hermit",
        name: "The Hermit",
        difference:
          "The Hermit actively withdraws to study and search. The Hanged Man accepts an unavoidable pause and shifts mindset instead of chasing answers.",
      },
      {
        slug: "eight-of-swords",
        name: "Eight of Swords",
        difference:
          "Eight of Swords feels trapped by anxious limiting thoughts. The Hanged Man chooses calm stillness knowingly until timing opens.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Both upright and reversed lean No for forcing immediate movement right now; wait for clearer leverage.",
      },
      {
        position: "Advice",
        meaning: "Release urgency for a week, rethink your default assumption, and let the real trade-off show itself.",
      },
    ],
    commonMistakes: [
      "Reading it as defeat or doom: surrender here means stopping wasted friction so smarter insight can arrive.",
      "Staying stuck in martyr mode: waiting serves insight—not passively tolerating unhealthy situations forever.",
    ],
  },

  temperance: {
    realLifeScenario: {
      heading: "A real-life example of Temperance",
      paragraphs: [
        "Rebuilding steady habits after a stressful launch: moderating coffee, pacing workouts, blending part-time consulting with job hunting, or patiently bridging two very different communication styles inside a relationship.",
        "Nothing flashy explodes under Temperance—instead, small daily calibrations combine opposing ingredients into something surprisingly resilient and calm.",
      ],
    },
    imageryFocus: {
      heading: "Water flowing seamlessly between two cups",
      items: [
        {
          detail: "Diagonal stream poured between golden goblets",
          meaning:
            "Represents active blending and constant calibration—finding the exact middle ratio between intensity and rest.",
        },
        {
          detail: "One foot in water, one on dry ground",
          meaning:
            "Balances emotional empathy with practical realism so neither extreme hijacks your choices.",
        },
        {
          detail: "Sun crown rising along the distant path",
          meaning:
            "Patience is not stalling; steady moderation keeps the long road cleanly open.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-star",
        name: "The Star",
        difference:
          "The Star pours hope freely onto healing ground after crisis. Temperance carefully blends ingredients day by day to restore lasting balance.",
      },
      {
        slug: "two-of-pentacles",
        name: "Two of Pentacles",
        difference:
          "Two of Pentacles juggles busy everyday schedules playfully. Temperance goes deeper—harmonizing values, health, and inner calm.",
      },
    ],
    spreadScenarios: [
      {
        position: "Health / routines",
        meaning: "Gradual, sustainable changes (sleep, hydration, pacing) outperform crash resets every single time.",
      },
      {
        position: "Love reading",
        meaning: "Mutual compromise, calm repair conversations, and balanced pacing without rushing or pulling away.",
      },
    ],
    commonMistakes: [
      "Thinking moderation means settling for mediocrity: Temperance forges stronger metal by controlling heat precisely.",
      "Expecting instant fireworks: its quiet steady wins compound over weeks rather than hours.",
    ],
  },

  "the-devil": {
    realLifeScenario: {
      heading: "A real-life example of The Devil",
      paragraphs: [
        "Staying in a draining job purely for golden handcuffs, doomscrolling past midnight despite promising to stop, or circling back to an intense ex knowing the exact same dynamic starts again on day three—The Devil spotlights habits where comfort and entrapment overlap.",
        "The hopeful twist sits right in the picture: awareness exposes how loose the chains really are the moment you decide to lift them off.",
      ],
    },
    imageryFocus: {
      heading: "Loose chains and the inverted torch",
      items: [
        {
          detail: "Slack iron loops around both necks",
          meaning:
            "Neither figure is bolted shut—habit, fear, status, or craving keeps them standing voluntarily beneath the pedestal.",
        },
        {
          detail: "Downward torch lighting the tail",
          meaning:
            "Short-term sparks can quietly burn down long-term wellbeing if unchecked appetites run the show.",
        },
        {
          detail: "Shadowy black backdrop",
          meaning:
            "Strips away polite excuses so you can name the obsession, contract, or jealousy honestly—and reclaim choice.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-lovers",
        name: "The Lovers",
        difference:
          "The Lovers mirrors conscious, values-based union beneath bright daylight. The Devil mirrors intense attachment driven by craving, ego, or fear.",
      },
      {
        slug: "nine-of-swords",
        name: "Nine of Swords",
        difference:
          "Nine of Swords traps you in looping worry. The Devil binds you to tangible habits, money traps, or seductive power dynamics.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Upright leans No—an attachment, hidden string, or unhealthy shortcut distorts the outcome. Reversed shifts to Maybe as you begin loosening its grip.",
      },
      {
        position: "Career / finance",
        meaning: "Check fine print, burnout trade-offs, overspending triggers, or prestige that costs your freedom.",
      },
    ],
    commonMistakes: [
      "Reading The Devil as literal evil or superstition: it deals with very human loops—burnout, compulsion, jealousy, and misplaced loyalty.",
      "Blaming external fate: noticing the loose chain is the fastest step toward stepping away.",
    ],
  },

  "the-star": {
    realLifeScenario: {
      heading: "A real-life example of The Star",
      paragraphs: [
        "The quiet morning weeks after a tough breakup, layoff, or stressful move when you finally catch yourself humming again, updating your portfolio calmly, and imagining next year without dread.",
        "The Star does not shout like The Sun; it offers steady breathing room, honest optimism, generous support, and gentle proof that you are rebuilding on cleaner ground.",
      ],
    },
    imageryFocus: {
      heading: "One eight-pointed star and two pouring pitchers",
      items: [
        {
          detail: "One pitcher watering the pool, one feeding the earth",
          meaning:
            "Replenishes both inner emotional peace and practical everyday life without holding back defensively.",
        },
        {
          detail: "Seven smaller stars encircling one bright beacon",
          meaning:
            "Focuses hope clearly on one guiding north star while staying open to unexpected helpers and fresh inspiration.",
        },
        {
          detail: "Naked figure kneeling calmly by clear water",
          meaning:
            "Unmasked honesty after crisis: pretending to be fine gives way to real healing and transparency.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-tower",
        name: "The Tower",
        difference:
          "The Tower brings the sudden clearing storm. The Star arrives right afterward with clear night air, healing, and quiet direction.",
      },
      {
        slug: "the-sun",
        name: "The Sun",
        difference:
          "The Star offers serene, gentle hope during recovery. The Sun delivers radiant, unmistakable daylight joy and visible triumph.",
      },
    ],
    spreadScenarios: [
      {
        position: "Healing / advice",
        meaning: "Share your real voice openly, trust gradual recovery, and pursue the project that genuinely restores your energy.",
      },
      {
        position: "Love reading",
        meaning: "Renewed trust, emotionally safe connection, and moving past old hurts without cynicism.",
      },
    ],
    commonMistakes: [
      "Expecting overnight perfection: The Star restores faith and momentum—keep showing up consistently as repairs take root.",
      "Dismissing quiet hope as naive: clear calm optimism after crisis is one of the deck's strongest recovery omens.",
    ],
  },

  "the-moon": {
    realLifeScenario: {
      heading: "A real-life example of The Moon",
      paragraphs: [
        "Waiting overnight for a reply after a vague message and spinning three worst-case stories before breakfast—or stepping into an opaque deal where promises sound flattering, yet concrete numbers stay missing.",
        "The Moon cautions against signing major agreements or picking permanent fights in foggy lighting. Let the tide settle and verify what is real under morning daylight.",
      ],
    },
    imageryFocus: {
      heading: "Wolf, dog, crayfish, and the winding path",
      items: [
        {
          detail: "Wild wolf and domestic dog howling side by side",
          meaning:
            "Tame routine and untamed instinct react nervously to shadows—reflecting anxiety when clarity runs thin.",
        },
        {
          detail: "Crayfish emerging from dark water",
          meaning:
            "Surfaces buried fears, dreams, or unspoken memories asking to be acknowledged honestly rather than stuffed down.",
        },
        {
          detail: "Narrow path passing between two stone towers",
          meaning:
            "There IS a real road forward through uncertainty—it simply rewards slow, alert steps instead of sprinting blind.",
        },
        {
          detail: "15 falling yods beneath the combined moon face",
          meaning:
            "The golden droplets shaped like the Hebrew letter yod symbolize subtle insight, intuition, and emotional inspiration drifting quietly through an uncertain night.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-high-priestess",
        name: "The High Priestess",
        difference:
          "The High Priestess sits serene and lucid inside silence. The Moon stirs distortion, vivid dreams, worry, and half-truths.",
      },
      {
        slug: "seven-of-cups",
        name: "Seven of Cups",
        difference:
          "Seven of Cups tempts with shiny distracting options. The Moon shrouds the actual terrain in mist and projection.",
      },
      {
        slug: "the-sun",
        name: "The Sun",
        difference:
          "The Sun brings direct daylight clarity, warmth, and plain truth. The Moon sits right before it—dimmer lighting where facts still need checking.",
      },
      {
        slug: "the-star",
        name: "The Star",
        difference:
          "The Star radiates calm recovery and steady hope after a hard turn. The Moon introduces doubt and emotional fog before dawn breaks.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Upright and reversed both lean No for locking in big commitments while facts remain foggy.",
      },
      {
        position: "Advice",
        meaning: "Fact-check assumptions directly, log vivid dreams or anxieties without mistaking them for prophecy, and delay high-stakes signatures.",
      },
    ],
    commonMistakes: [
      "Assuming everyone is lying to you: often the fog comes equally from your own unexamined worry or incomplete data.",
      "Panicking instead of verifying: simple direct questions dissolve Moon confusion faster than rumination.",
    ],
  },

  "the-sun": {
    realLifeScenario: {
      heading: "A real-life example of The Sun",
      paragraphs: [
        "Getting crystal-clear approval on a proposal with zero hidden clauses, celebrating a healthy recovery with loved ones outdoors, or finally realizing you no longer have to shrink your personality to fit a room.",
        "Wherever The Sun lands, confusion evaporates: facts show up openly, confidence runs warm and generous, and honest work receives straightforward applause.",
      ],
    },
    imageryFocus: {
      heading: "Radiant sun, sunflowers, and the bare-back child",
      items: [
        {
          detail: "Unshaded golden sun casting straight and wavy rays",
          meaning:
            "Total daylight clarity—nothing left lurking in shadows, uniting warmth (wavy) with direct truth (straight).",
        },
        {
          detail: "Child riding easily with arms wide open",
          meaning:
            "Uncomplicated vitality, honesty, and joy free from cynical armor or perfectionism.",
        },
        {
          detail: "Four bright sunflowers above the garden wall",
          meaning:
            "Grounded prosperity and everyday fulfillment growing steadily alongside personal happiness.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-star",
        name: "The Star",
        difference:
          "The Star restores fragile quiet hope during night recovery. The Sun delivers full daytime vitality, clarity, and celebration.",
      },
      {
        slug: "six-of-wands",
        name: "Six of Wands",
        difference:
          "Six of Wands celebrates winning a specific contest or praise. The Sun radiates broader wellbeing, openness, and sustained warmth.",
      },
    ],
    spreadScenarios: [
      {
        position: "Love / family",
        meaning: "Open affection, joy, playful ease, transparency, and strong news around children or shared milestones.",
      },
      {
        position: "Reversed nuance",
        meaning: "Usually softens rather than ruins—delayed good news, slight burnout, or overlooking bright wins because of one minor annoyance.",
      },
    ],
    commonMistakes: [
      "Reading The Sun reversed as total disaster: its core brightness persists—just slightly muted, delayed, or temporarily clouded.",
      "Letting overconfidence blind you to small logistics while celebrating early.",
    ],
  },

  judgement: {
    realLifeScenario: {
      heading: "A real-life example of Judgement",
      paragraphs: [
        "Receiving a clear wake-up call that turns a whole chapter around: accepting a career pivot you postponed for five years, making genuine amends with someone you drifted from, or finishing a major assessment that clears old baggage completely.",
        "Judgement asks for honest self-evaluation without crushing guilt—hear the call, drop the expired excuse, and step into the next version of your life decisively.",
      ],
    },
    imageryFocus: {
      heading: "Trumpet call and figures rising open-armed",
      items: [
        {
          detail: "Banner-draped golden trumpet from the clouds",
          meaning:
            "An undeniable realization, invitation, or deadline that breaks old inertia cleanly.",
        },
        {
          detail: "Families rising calmly from open wooden coffins",
          meaning:
            "Rebirth and second chances—releasing outdated roles and stepping forward lighter and more awake.",
        },
        {
          detail: "Distant mountain ridge across clear water",
          meaning:
            "The bigger horizon waiting immediately after you answer honestly.",
        },
      ],
    },
    compareCards: [
      {
        slug: "justice",
        name: "Justice",
        difference:
          "Justice weighs external evidence, rules, and fairness objectively. Judgement marks an inner reckoning, forgiveness, and life-shaping calling.",
      },
      {
        slug: "death",
        name: "Death",
        difference:
          "Death closes an expiring chapter quietly. Judgement sounds the trumpet right afterward to wake up what comes next.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / life purpose",
        meaning: "Passing key evaluations, second-chance interviews, major pivots, or choosing work that actually matters to you.",
      },
      {
        position: "Reversed warning",
        meaning: "Ignoring a clear wake-up call out of self-doubt, harsh inner criticism, or clinging to outdated stories.",
      },
    ],
    commonMistakes: [
      "Reading Judgement as harsh external shaming: upright, it represents liberation, forgiveness, and clear awakening—not condemnation.",
      "Waiting for another sign after the trumpet already blew.",
    ],
  },

  "the-world": {
    realLifeScenario: {
      heading: "A real-life example of The World",
      paragraphs: [
        "Defending a degree you worked years for, completing a relocation abroad, wrapping up a multi-year business turnaround, or closing a personal chapter with genuine peace—no lingering loose ends, no bitter scorekeeping.",
        "The World celebrates mastery and full-circle fulfillment right before a completely bigger game opens up ahead.",
      ],
    },
    imageryFocus: {
      heading: "Laurel wreath and the dancer between two wands",
      items: [
        {
          detail: "Oval laurel wreath tied with crimson ribbons",
          meaning:
            "Marks genuine completion, earned integration, and the infinity loops linking endings cleanly to new beginnings.",
        },
        {
          detail: "Four fixed signs framing the corners again",
          meaning:
            "Echoes Wheel of Fortune—yet now the dancer moves effortlessly inside the cycle instead of riding helplessly along its rim.",
        },
        {
          detail: "Two upright wands held in light balance",
          meaning:
            "Confidence won across every suit: energy, heart, mind, and material skill working seamlessly together.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-fool",
        name: "The Fool",
        difference:
          "The Fool steps onto the road with zero baggage and pure curiosity. The World dances at the finish line carrying everything learned—ready for the next spiral.",
      },
      {
        slug: "ten-of-pentacles",
        name: "Ten of Pentacles",
        difference:
          "Ten of Pentacles anchors lasting material wealth and family legacy. The World spans global completion across life, travel, learning, and self-hood.",
      },
    ],
    spreadScenarios: [
      {
        position: "Outcome",
        meaning: "Clean completion, graduation, international travel, successful long-term goals, and earned fulfillment.",
      },
      {
        position: "Reversed warning",
        meaning: "Almost finished—wrap up the lingering last five percent (paperwork, farewell, final edit) instead of leaving loose threads open.",
      },
    ],
    commonMistakes: [
      "Assuming The World ends every adventure permanently: every major completion naturally clears room for a fresh Fool's leap.",
      "Skipping celebration and rushing immediately to the next sprint without absorbing what you achieved.",
    ],
  },
};
