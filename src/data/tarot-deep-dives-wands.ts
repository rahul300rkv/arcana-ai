import type { TarotDeepDive } from "./tarot-deep-dives";

/**
 * Hand-crafted deep dives for the remaining 9 Wands cards.
 * Combined with the 5 Wands entries already in `tarot-deep-dives.ts`,
 * this completes 14/14 Wands pages without adding any new routes.
 */
export const WANDS_DEEP_DIVES: Record<string, TarotDeepDive> = {
  "ace-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Ace of Wands",
      paragraphs: [
        "Waking up with a sudden clear pitch for a side project, receiving an unexpected green light to start a new team, or meeting someone who immediately snaps your creative energy back awake after months of autopilot.",
        "Like every Ace, this card hands you raw fuel—not the finished house. Capturing the spark within days through one concrete first step keeps it from cooling into another unused notebook idea.",
      ],
    },
    imageryFocus: {
      heading: "Sprouting leaves falling from the floating wand",
      items: [
        {
          detail: "Glowing hand emerging from a bright cloud",
          meaning:
            "Inspiration lands suddenly as an opening or burst of vitality; saying yes turns potential into live momentum.",
        },
        {
          detail: "Green shoots detaching midair",
          meaning:
            "Energy multiplies outward once planted—new ideas spark follow-on opportunities faster than expected.",
        },
        {
          detail: "Distant hilltop castle along a winding path",
          meaning:
            "Long-term payoff sits clearly on the horizon, waiting for steady follow-through after the initial rush.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-magician",
        name: "The Magician",
        difference:
          "Ace of Wands delivers the spark and desire to start. The Magician adds disciplined technique across all four tools to finish the job.",
      },
      {
        slug: "two-of-wands",
        name: "Two of Wands",
        difference:
          "Ace is saying yes to the fresh impulse today; Two zooms out to map logistics, partnerships, and expansion ahead.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / projects",
        meaning: "Green light for fresh ventures, bold creative pitches, job offers, or restarting stalled passion projects.",
      },
      {
        position: "Love reading",
        meaning: "Immediate spark, playful chemistry, or fresh vitality re-entering a long-term bond.",
      },
      {
        position: "Reversed warning",
        meaning: "Creative fog, false starts, or hesitation letting an exciting opening cool off while waiting for perfect timing.",
      },
    ],
    commonMistakes: [
      "Expecting the Ace to carry the project alone: passion lights the match, while scheduling builds the fire.",
      "Overthinking a fresh idea before testing even a tiny first prototype.",
    ],
  },

  "two-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Two of Wands",
      paragraphs: [
        "Your freelance business is finally stable at home, and now you stare at two concrete doors: stay comfortable with existing clients, or pitch larger international accounts and hire a collaborator. Nothing forces a panic tonight—the tension is choosing which bigger map deserves your next year.",
        "Two of Wands captures that quiet balcony pause between first success and genuine expansion.",
      ],
    },
    imageryFocus: {
      heading: "Holding the globe while anchored to the parapet",
      items: [
        {
          detail: "Miniature globe cradled in the right hand",
          meaning:
            "Your options reach far beyond your current neighborhood; real leverage comes from thinking wider before stepping down.",
        },
        {
          detail: "Second wand bolted straight to the stone wall",
          meaning:
            "You already built a reliable base—growth does not mean burning down what works today.",
        },
        {
          detail: "Open ocean view stretching beyond the castle",
          meaning:
            "Marks genuine strategic planning, international links, travel, or choosing a long-term direction.",
        },
      ],
    },
    compareCards: [
      {
        slug: "three-of-wands",
        name: "Three of Wands",
        difference:
          "Two of Wands drafts the plan safely inside the castle walls. Three steps down to the shore after launching and watches the ships sail out.",
      },
      {
        slug: "ace-of-wands",
        name: "Ace of Wands",
        difference:
          "Ace catches raw excitement; Two turns excitement into concrete options, budgets, and timelines.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Upright leans Maybe—a good opening is there, yet it still requires choosing and committing to one concrete plan. Reversed tilts No due to hesitation or playing overly safe.",
      },
      {
        position: "Advice",
        meaning: "Compare two concrete scenarios side by side and commit to the next measurable milestone rather than daydreaming endlessly.",
      },
    ],
    commonMistakes: [
      "Staying stuck on the balcony forever: planning only pays off once it transitions into Three of Wands execution.",
      "Underestimating the anchor you already hold while chasing shiny distant options.",
    ],
  },

  "three-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Three of Wands",
      paragraphs: [
        "You hit publish on the product, sent out the job applications, or shipped your first batch overseas—now you stand on the ridge watching early responses roll in while preparing for the growth wave next quarter.",
        "Unlike passive waiting, Three of Wands rewards active foresight: lining up capacity, replying cleanly to early interest, and trusting the groundwork already put in motion.",
      ],
    },
    imageryFocus: {
      heading: "Three ships crossing golden water",
      items: [
        {
          detail: "Figure standing firmly forward overlooking the bay",
          meaning:
            "No longer deliberating indoors—early decisions are already out in the world earning feedback.",
        },
        {
          detail: "Three vessels moving toward distant cliffs",
          meaning:
            "Points to trade, international partnerships, expanding reach, travel, and compounding returns arriving over time.",
        },
        {
          detail: "Three tall wands planted neatly into solid earth",
          meaning:
            "Your footing holds steady while ambition widens cleanly.",
        },
      ],
    },
    compareCards: [
      {
        slug: "two-of-wands",
        name: "Two of Wands",
        difference:
          "Two plans inside the courtyard deciding whether to launch. Three has already committed and scans the horizon for incoming momentum.",
      },
      {
        slug: "eight-of-wands",
        name: "Eight of Wands",
        difference:
          "Three watches steady ships cross the horizon. Eight drops rapid messages and arrivals straight into your lap fast.",
      },
    ],
    spreadScenarios: [
      {
        position: "Career / business",
        meaning: "Expansion, overseas clients, remote opportunities, scaling sales, or first tangible traction.",
      },
      {
        position: "Reversed warning",
        meaning: "Shipping delays, narrower vision than expected, or pulling back prematurely before results finish arriving.",
      },
    ],
    commonMistakes: [
      "Reading early silence as failure: ships take time to cross water once launched.",
      "Forgetting to prepare logistics for when the opportunity actually lands.",
    ],
  },

  "four-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Four of Wands",
      paragraphs: [
        "Closing on a first home, throwing a joyful housewarming, celebrating an engagement dinner, or hitting a major team milestone where everyone genuinely pauses to clink glasses before tackling the next big push.",
        "Four of Wands celebrates warm, earned stability—a sturdy roof built together with people who actually show up for you.",
      ],
    },
    imageryFocus: {
      heading: "Garlanded canopy between four rooted wands",
      items: [
        {
          detail: "Four sturdy staffs framing an open flower archway",
          meaning:
            "Echoes four walls and a safe foundation—solid stability strong enough to host celebration and rest.",
        },
        {
          detail: "Welcoming figures waving bouquets",
          meaning:
            "Shared joy multiplies when celebrated with family, friends, or teammates who carried part of the journey.",
        },
        {
          detail: "Stone castle resting peacefully behind the lawn",
          meaning:
            "Real security sits underneath the celebration; this is a lasting milestone, not a fleeting party.",
        },
      ],
    },
    compareCards: [
      {
        slug: "six-of-wands",
        name: "Six of Wands",
        difference:
          "Six celebrates public acclaim and standing out in front of crowds. Four celebrates warm, grounded belonging with your inner circle.",
      },
      {
        slug: "ten-of-cups",
        name: "Ten of Cups",
        difference:
          "Ten of Cups reflects deep lifelong emotional harmony. Four of Wands marks a concrete milestone, home event, or joyful checkpoint along that road.",
      },
    ],
    spreadScenarios: [
      {
        position: "Love / home",
        meaning: "Moving in together, engagements, weddings, family reunions, and warm welcoming gatherings.",
      },
      {
        position: "Career / projects",
        meaning: "Celebrating a solid launch or stable phase before jumping straight into the next demanding sprint.",
      },
    ],
    commonMistakes: [
      "Assuming reversed cancels the celebration entirely: often it signals a delayed event, smaller guest list, or minor tension inside family planning.",
      "Skipping rest and forgetting to savor the checkpoint you earned.",
    ],
  },

  "ten-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Ten of Wands",
      paragraphs: [
        "Saying yes to one extra committee, covering for a coworker's leave, and managing household logistics single-handedly until you cannot even see the front door clearly anymore—even though the project itself was a success that brought you all that extra demand.",
        "Ten of Wands rarely blames enemies. Usually you carried too much out of pride, perfectionism, or fear that delegating would slip standards.",
      ],
    },
    imageryFocus: {
      heading: "Ten rigid staffs blocking the traveler's view",
      items: [
        {
          detail: "Head bowed right beneath the heavy bundle",
          meaning:
            "Overload destroys perspective—when carrying everything yourself, you miss simpler routes sitting just feet away.",
        },
        {
          detail: "Town rooftops visible just ahead",
          meaning:
            "You are genuinely near the finish line; dropping excess weight gets you home intact instead of collapsing fifty yards out.",
        },
        {
          detail: "No one else helping on the open road",
          meaning:
            "Signals reluctance to delegate, ask for support, or say no cleanly before burnout hits.",
        },
      ],
    },
    compareCards: [
      {
        slug: "nine-of-wands",
        name: "Nine of Wands",
        difference:
          "Nine stays alert and paces endurance carefully behind a boundary. Ten overloads past sustainable capacity by refusing to put anything down.",
      },
      {
        slug: "two-of-pentacles",
        name: "Two of Pentacles",
        difference:
          "Two of Pentacles juggles tasks playfully with agility. Ten of Wands stops being nimble and turns into sheer heavy slog.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Upright and reversed both lean No for taking on extra commitments right now—lighten the load first.",
      },
      {
        position: "Advice",
        meaning: "Audit every obligation on your plate: delegate two, drop two, and finish the essential one cleanly.",
      },
    ],
    commonMistakes: [
      "Wearing exhaustion as a badge of honor: grit serves you right up until overwork wrecks your health and quality.",
      "Ignoring the reversed release: reversed can signal finally setting unnecessary burdens down.",
    ],
  },

  "page-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Page of Wands",
      paragraphs: [
        "Signing up for a weekend filmmaking workshop just to see if it sticks, receiving an exciting message about an entry-level creative opening, or nervously pitching your very first independent project with more enthusiasm than polish.",
        "Page of Wands brings fearless curiosity and fresh news—light on ten-year plans, heavy on bright willingness to test and learn.",
      ],
    },
    imageryFocus: {
      heading: "Studying the sprouting staff in the desert",
      items: [
        {
          detail: "Wide-eyed focus on fresh leaves at the tip",
          meaning:
            "Discovery comes before mastery: curiosity opens doors that cynical perfectionism walks straight past.",
        },
        {
          detail: "Bright salamander tunic",
          meaning:
            "Fire-element symbols tied to transformation, playfulness, and sparks that resist getting boxed in.",
        },
        {
          detail: "Open rolling pyramids behind him",
          meaning:
            "Exploration, travel, courses, and fresh horizons calling out beyond familiar routines.",
        },
      ],
    },
    compareCards: [
      {
        slug: "knight-of-wands",
        name: "Knight of Wands",
        difference:
          "Page explores ideas curiously on foot before choosing a lane. Knight leaps onto the horse and charges straight into adventure.",
      },
      {
        slug: "ace-of-wands",
        name: "Ace of Wands",
        difference:
          "Ace delivers pure raw spark; Page translates that spark into a curious student, message, or playful first experiment.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Upright leans Maybe—promising news and curiosity, yet follow-through is still untested. Reversed tilts No due to impatience, flaky promises, or scattered energy.",
      },
      {
        position: "Love reading",
        meaning: "Flirty texts, fresh curiosity, spontaneous outings, or a spirited younger energy entering the picture.",
      },
    ],
    commonMistakes: [
      "Judging early enthusiasm against veteran polish: every strong craft starts awkwardly curious.",
      "Expecting instant lifelong commitment from playful exploratory energy.",
    ],
  },

  "knight-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Knight of Wands",
      paragraphs: [
        "Booking a last-minute flight to pitch a client face to face, pivoting careers energetically after one bold conversation, or experiencing a whirlwind romance full of late-night plans, bold gestures, and magnetic charm.",
        "This knight delivers exhilarating momentum—just verify brakes, budgets, and follow-through before signing everything at full gallop.",
      ],
    },
    imageryFocus: {
      heading: "Rearing chestnut horse and streaming plumes",
      items: [
        {
          detail: "Forelegs suspended straight in midair",
          meaning:
            "Pure kinetic drive and courage—reluctant to sit passively when an exciting opening appears.",
        },
        {
          detail: "Bright red flames flaring from helmet and sleeves",
          meaning:
            "Fearless passion and charisma that energizes rooms fast, though impatience flares equally quickly if slowed.",
        },
        {
          detail: "Dry pyramid landscape",
          meaning:
            "Matches fiery daring with ambition, travel, relocation, and bold risk-taking.",
        },
      ],
    },
    compareCards: [
      {
        slug: "queen-of-wands",
        name: "Queen of Wands",
        difference:
          "Knight burns hot in short explosive bursts; Queen radiates warm, steady magnetism that attracts lasting loyalty.",
      },
      {
        slug: "knight-of-swords",
        name: "Knight of Swords",
        difference:
          "Both race fast. Knight of Swords charges with sharp logic and blunt argument; Knight of Wands charges with heat, charm, and daring.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Upright answers Yes—energy, travel, and bold action push results forward cleanly when paired with follow-through. Reversed shifts to Maybe because recklessness or hot-cold inconsistency creates detours.",
      },
      {
        position: "Love reading",
        meaning: "Passionate chemistry and bold pursuit—just watch whether consistency lasts once the initial chase cools.",
      },
    ],
    commonMistakes: [
      "Mistaking high speed for deep reliability: enjoy the spark while confirming concrete commitments over time.",
      "Reading Knight of Wands only as flaky: upright, he accomplishes remarkable leaps when given an exciting target.",
    ],
  },

  "queen-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the Queen of Wands",
      paragraphs: [
        "Walk into a room where someone greets everyone warmly, cracks a sharp joke, keeps negotiations effortlessly focused, and still guards her private evenings fiercely—that blend of magnetic confidence and clear boundaries is the Queen of Wands.",
        "In work and life, she asks you to step forward visibly without apologizing for your warmth, humor, or ambition.",
      ],
    },
    imageryFocus: {
      heading: "Bright sunflower and the black cat at her feet",
      items: [
        {
          detail: "Sunflower held straight like a scepter",
          meaning:
            "Radiant warmth, optimism, and life-giving confidence that draws allies and opportunities toward her naturally.",
        },
        {
          detail: "Alert black cat sitting calmly ahead",
          meaning:
            "Sharp intuition and fierce independence—beneath her friendly charm sits total awareness of hidden agendas.",
        },
        {
          detail: "Twin carved lions on the throne",
          meaning:
            "Courage, self-respect, and creative leadership owned comfortably without needing to dominate.",
        },
      ],
    },
    compareCards: [
      {
        slug: "king-of-wands",
        name: "King of Wands",
        difference:
          "King directs sweeping strategy and bold enterprise outward; Queen anchors charismatic presence, intuitive clarity, and magnetic community warmth.",
      },
      {
        slug: "queen-of-cups",
        name: "Queen of Cups",
        difference:
          "Queen of Cups leads with gentle empathy and deep emotional stillness. Queen of Wands leads with humor, sparkle, and bold visible confidence.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Upright leans Maybe—your confidence and visibility open doors strongly, though outcomes hinge on staying grounded and authentic. Reversed tilts No when jealousy, insecurity, or burnout dims that spark.",
      },
      {
        position: "Career / networking",
        meaning: "Ideal for pitches, leadership visibility, creative direction, personal branding, and rallying loyal teams.",
      },
    ],
    commonMistakes: [
      "Ignoring the black cat: Queen of Wands is warm and lively, never naive.",
      "Confusing healthy charisma with loud aggression: her power comes from genuine ease in her own skin.",
    ],
  },

  "king-of-wands": {
    realLifeScenario: {
      heading: "A real-life example of the King of Wands",
      paragraphs: [
        "The experienced founder or director who sees three quarters ahead, delegates technical details confidently to specialists, keeps morale upbeat under tight pressure, and turns a bold pitch into a sustainable business instead of a fleeting stunt.",
        "This card challenges you to stop micromanaging small tasks and own the bigger strategic vision cleanly.",
      ],
    },
    imageryFocus: {
      heading: "Living wand and the salamander biting its tail",
      items: [
        {
          detail: "Tall flowering wand gripped firmly upright",
          meaning:
            "Seasoned fire—no longer chasing random sparks like the Knight, yet bursting with creative authority and drive.",
        },
        {
          detail: "Salamander forming a closed circle",
          meaning:
            "Vision paired with follow-through: bold ideas carried all the way around to completion.",
        },
        {
          detail: "Leaning slightly forward off his throne",
          meaning:
            "Engaged, proactive leadership ready to step straight into action whenever decisive direction counts.",
        },
      ],
    },
    compareCards: [
      {
        slug: "the-emperor",
        name: "The Emperor",
        difference:
          "The Emperor commands through rules, stability, and institutional structure. King of Wands leads through inspiring vision, bold gambles, and charisma.",
      },
      {
        slug: "knight-of-wands",
        name: "Knight of Wands",
        difference:
          "Knight rushes headfirst into single adventures. King channels that same fiery courage into long-range strategy and lasting impact.",
      },
    ],
    spreadScenarios: [
      {
        position: "Yes / No",
        meaning: "Upright leans Maybe—strong leadership potential exists, yet real execution depends on disciplined pacing rather than ego alone. Reversed tilts No due to impatience, dominating tone, or overpromising.",
      },
      {
        position: "Career / entrepreneurship",
        meaning: "Favors pitching bold expansion, stepping into executive ownership, mentoring rising talent, and backing big creative bets.",
      },
    ],
    commonMistakes: [
      "Reading dominance as strong leadership: upright King of Wands inspires loyalty through fairness and vision—not bullying.",
      "Forgetting to check practical cashflow alongside sweeping vision.",
    ],
  },
};
