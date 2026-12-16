/**
 * Lo Shu Grid (Chinese-Vedic 3x3 Numerology Grid) calculation engine.
 * Standard magic square layout (row-major):
 *   4 | 9 | 2
 *   3 | 5 | 7
 *   8 | 1 | 6
 */

export type LoShuGender = "male" | "female";

export const LOSHU_GRID_ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6] as const;

export type PlaneId =
  | "mental"
  | "emotional"
  | "practical"
  | "thought"
  | "willpower"
  | "action"
  | "goldenRajYoga"
  | "silverRajYoga";

export interface LoShuPlaneSpec {
  id: PlaneId;
  numbers: readonly [number, number, number];
  isRajYoga?: boolean;
}

export const LOSHU_PLANES: readonly LoShuPlaneSpec[] = [
  { id: "goldenRajYoga", numbers: [4, 5, 6], isRajYoga: true },
  { id: "silverRajYoga", numbers: [2, 5, 8], isRajYoga: true },
  { id: "mental", numbers: [4, 9, 2] },
  { id: "emotional", numbers: [3, 5, 7] },
  { id: "practical", numbers: [8, 1, 6] },
  { id: "thought", numbers: [4, 3, 8] },
  { id: "willpower", numbers: [9, 5, 1] },
  { id: "action", numbers: [2, 7, 6] },
] as const;

export interface LoShuPlaneResult {
  id: PlaneId;
  numbers: readonly [number, number, number];
  presentCount: 0 | 1 | 2 | 3;
  percentage: 0 | 33 | 67 | 100;
  isComplete: boolean;
  isRajYoga: boolean;
}

export interface LoShuOptions {
  gender: LoShuGender;
  includeMulank?: boolean;
  includeBhagyank?: boolean;
  includeKua?: boolean;
  namankNumber?: number;
  includeNamank?: boolean;
}

export interface LoShuResult {
  dobDigits: number[];
  mulank: number;
  bhagyank: number;
  kua: number;
  namank?: number;
  namankFilledMissing: boolean;
  counts: Record<number, number>;
  cells: Record<number, string>;
  presentNumbers: number[];
  missingNumbers: number[];
  planes: LoShuPlaneResult[];
}

export function reduceToSingleDigit(n: number): number {
  let curr = Math.abs(Math.floor(n));
  if (curr === 0) return 0;
  while (curr > 9) {
    curr = String(curr)
      .split("")
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return curr;
}

export function calculateKuaNumber(year: number, gender: LoShuGender): number {
  const yearSum = reduceToSingleDigit(
    String(year)
      .split("")
      .reduce((acc, ch) => acc + Number(ch), 0),
  );
  let raw = gender === "male" ? reduceToSingleDigit(11 - yearSum) : reduceToSingleDigit(yearSum + 4);
  if (raw === 0) raw = 9;
  if (raw === 5) {
    return gender === "male" ? 2 : 8;
  }
  return raw;
}

export function calculateLoShuGrid(
  day: number,
  month: number,
  year: number,
  options: LoShuOptions,
): LoShuResult {
  const includeMulank = options.includeMulank ?? true;
  const includeBhagyank = options.includeBhagyank ?? true;
  const includeKua = options.includeKua ?? true;
  const includeNamank = options.includeNamank ?? true;
  const namankSingle =
    options.namankNumber && options.namankNumber > 0
      ? reduceToSingleDigit(options.namankNumber)
      : undefined;

  const rawDobStr = `${String(day).padStart(2, "0")}${String(month).padStart(2, "0")}${year}`;
  const dobDigits = rawDobStr
    .split("")
    .map(Number)
    .filter((d) => d >= 1 && d <= 9);

  const mulank = reduceToSingleDigit(day);
  const bhagyank = reduceToSingleDigit(dobDigits.reduce((acc, d) => acc + d, 0));
  const kua = calculateKuaNumber(year, options.gender);

  const counts: Record<number, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0,
  };

  for (const d of dobDigits) {
    counts[d] += 1;
  }

  // Standard Indian Lo Shu convention: compound birth days (not 1-9, 10, 20, 30) contribute Driver/Mulank
  if (includeMulank && day > 9 && day % 10 !== 0) {
    counts[mulank] += 1;
  }
  if (includeBhagyank && bhagyank >= 1 && bhagyank <= 9) {
    counts[bhagyank] += 1;
  }
  if (includeKua && kua >= 1 && kua <= 9) {
    counts[kua] += 1;
  }

  let namankFilledMissing = false;
  if (includeNamank && namankSingle && namankSingle >= 1 && namankSingle <= 9) {
    namankFilledMissing = counts[namankSingle] === 0;
    counts[namankSingle] += 1;
  }

  const cells: Record<number, string> = {};
  const presentNumbers: number[] = [];
  const missingNumbers: number[] = [];

  for (let n = 1; n <= 9; n++) {
    const count = counts[n];
    if (count > 0) {
      cells[n] = String(n).repeat(count);
      presentNumbers.push(n);
    } else {
      cells[n] = "";
      missingNumbers.push(n);
    }
  }

  const pctMap = [0, 33, 67, 100] as const;
  const planes: LoShuPlaneResult[] = LOSHU_PLANES.map((spec) => {
    const presentCount = spec.numbers.filter((n) => counts[n] > 0).length as 0 | 1 | 2 | 3;
    return {
      id: spec.id,
      numbers: spec.numbers,
      presentCount,
      percentage: pctMap[presentCount],
      isComplete: presentCount === 3,
      isRajYoga: Boolean(spec.isRajYoga),
    };
  });

  return {
    dobDigits,
    mulank,
    bhagyank,
    kua,
    namank: namankSingle,
    namankFilledMissing,
    counts,
    cells,
    presentNumbers,
    missingNumbers,
    planes,
  };
}
