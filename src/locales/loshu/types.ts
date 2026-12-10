import type { PlaneId } from "@/lib/numerology/loshu";

export interface LoShuCellMeaning {
  title: string;
  element: string;
  direction: string;
  meaning: string;
}

export interface LoShuPlaneCopy {
  name: string;
  desc: string;
}

export interface LoShuUiCopy {
  crumb: string;
  eyebrow: string;
  title: string;
  intro: string;
  quickBoxHeading: string;
  quickBullets: string[];
  dobLabel: string;
  genderLabel: string;
  male: string;
  female: string;
  includeMulank: string;
  includeBhagyank: string;
  includeKua: string;
  calculateBtn: string;
  resetBtn: string;
  sampleTitle: string;
  gridHeading: string;
  driverLabel: string;
  conductorLabel: string;
  kuaLabel: string;
  presentLabel: string;
  missingLabel: string;
  allPresentText: string;
  planesHeading: string;
  completeBadge: string;
  partialBadge: string;
  emptyBadge: string;
  rajYogaTag: string;
  remediesForMissingTitle: string;
  errSelectDob: string;
  secWhatIsTitle: string;
  secWhatIsParas: string[];
  secHouseTitle: string;
  secPlanesTitle: string;
  secAllRemediesTitle: string;
  ctaTitle: string;
  ctaBody: string;
}

export type LoShuCellsMap = Record<number, LoShuCellMeaning>;
export type LoShuPlanesMap = Record<PlaneId, LoShuPlaneCopy>;
export type LoShuFaqItem = { question: string; answer: string };
