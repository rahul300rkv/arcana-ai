export interface UniqueCardCopy {
  /** Two original paragraphs describing Rider-Waite-Smith visual imagery & core archetype. */
  overview: [string, string];
  /** Two original paragraphs unpacking upright expression and practical conditions. */
  upright: [string, string];
  /** Two original paragraphs unpacking reversed expression without generic templates. */
  reversed: [string, string];
  /** Two original paragraphs covering romantic partnerships, singles, and emotional bonds. */
  love: [string, string];
  /** Two original paragraphs covering work, projects, leadership, and study. */
  career: [string, string];
  /** Two original paragraphs covering spending, earning, risk, and financial habits. */
  finance: [string, string];
  /** Two original paragraphs covering vitality, stress signals, and grounded wellbeing. */
  health: [string, string];
  /** Two original paragraphs covering inner lesson, values, and contemplative practice. */
  spiritual: [string, string];
  /** Card-specific explanation for Yes / No / Conditional draws. */
  yesNoText: string;
  /** Unique past, present, and future reading angles. */
  timeline: [string, string, string];
  /** Three card-specific practical steps. */
  advice: [string, string, string];
  /** Three unique reflective journal prompts. */
  journalPrompts: [string, string, string];
  /** Card-specific meditation or visualization practice. */
  meditation: string;
  /** Distinct affirmation anchored in this card's voice. */
  affirmation: string;
  /** Four card-specific FAQs exploring imagery, combinations, or common questions. */
  faqs: Array<{ question: string; answer: string }>;
  /** Optional curated Card of the Day takeaway override. */
  cardOfTheDay?: {
    energy: string;
    leanInto: string;
    watchOutFor: string;
  };
  /** Optional curated SEO title override (under 60 chars). */
  seoTitle?: string;
  /** Optional curated SEO meta description override (under 155 chars). */
  seoDescription?: string;
  /** Optional 2-3 sentence direct answer rendered at the top of the card summary (English). */
  directAnswer?: string;
  /** Optional hand-written reversed Yes/No explanation overriding the auto-generated line. */
  yesNoReversedText?: string;
  /** Optional Upright / Reversed split for Love (English). */
  loveDetail?: { upright: string[]; reversed: string[] };
  /** Optional Upright / Reversed split for Career (English). */
  careerDetail?: { upright: string[]; reversed: string[] };
  /** Optional Upright / Reversed split for Finances (English). */
  financeDetail?: { upright: string[]; reversed: string[] };
  /** Optional "As Feelings" Upright / Reversed section (English). */
  asFeelings?: { upright: string[]; reversed: string[] };
  /** Optional "As Actions" Upright / Reversed section (English). */
  asActions?: { upright: string[]; reversed: string[] };
  /** Optional "Intuition vs. Anxiety" reflection block (English). */
  intuitionVsAnxiety?: string[];
}
