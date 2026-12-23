export const COMPLIANCE_DISCLAIMER =
  "Educational exam-preparation guidance only—verify binding obligations against current FSCA Gazettes and your Compliance Officer.";

export const RE5_MOCK = {
  questions: 50,
  minutes: 120,
  passCount: 33,
  passPercent: 66,
  levels: { 1: 15, 2: 20, 3: 10, 4: 5 },
} as const;

export const RE1_MOCK = {
  questions: 80,
  minutes: 150,
  passCount: 52,
  passPercent: 65,
  levels: { 1: 21, 2: 32, 3: 18, 4: 9 },
} as const;

export const WEAK_AREA_THRESHOLD = 75;
export const HIGH_WEIGHT_TASK_WARNING = 70;

export const RE5_UNSEEN_ID_MIN = 2001;
export const RE5_UNSEEN_ID_MAX = 2050;
export const RE1_UNSEEN_NUMBER_MIN = 3000;

export const RE5_TASK_WEIGHTS: Record<number, number> = {
  1: 1,
  2: 1,
  3: 1,
  4: 2,
  5: 1,
  6: 1,
  7: 1,
  8: 2,
};

export const RE1_HIGH_WEIGHT_TOPICS = [
  "key_individual_duties",
  "debarment_s14",
  "compliance_officer",
  "fit_and_proper",
  "representative_oversight",
  "fica_aml",
] as const;
