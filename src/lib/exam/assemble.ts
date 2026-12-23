import { getMetadata } from "@/data/questionMetadata";
import type { RE1Question } from "@/types/re1";
import { RE1_MOCK, RE1_UNSEEN_NUMBER_MIN, RE5_MOCK, RE5_UNSEEN_ID_MAX, RE5_UNSEEN_ID_MIN } from "./constants";
import { hashSeed, mulberry32, shuffleWithRng } from "./rng";

export function isRE5UnseenId(id: number): boolean {
  return id >= RE5_UNSEEN_ID_MIN && id <= RE5_UNSEEN_ID_MAX;
}

export function isRE1UnseenQuestion(question: { question_number?: number; id?: string }): boolean {
  if ((question.question_number ?? 0) >= RE1_UNSEEN_NUMBER_MIN) return true;
  return Boolean(question.id && String(question.id).startsWith("re1-unseen-"));
}

export function excludeRE5Unseen<T extends { id: number }>(questions: T[]): T[] {
  return questions.filter((q) => !isRE5UnseenId(q.id));
}

export function excludeRE1Unseen<T extends { question_number?: number; id?: string }>(questions: T[]): T[] {
  return questions.filter((q) => !isRE1UnseenQuestion(q));
}

function pickByLevel<T>(
  pool: T[],
  need: number,
  distribution: Record<1 | 2 | 3 | 4, number>,
  getLevel: (item: T) => number,
  rng: () => number,
): T[] {
  const byLevel: Record<number, T[]> = { 1: [], 2: [], 3: [], 4: [] };
  pool.forEach((item) => {
    const level = getLevel(item);
    if (byLevel[level]) byLevel[level].push(item);
  });
  (Object.keys(byLevel) as unknown as number[]).forEach((level) => {
    byLevel[level] = shuffleWithRng(byLevel[level], rng);
  });

  const picked: T[] = [];
  const used = new Set<T>();
  for (const level of [1, 2, 3, 4] as const) {
    const want = distribution[level];
    const chosen = byLevel[level].slice(0, want);
    chosen.forEach((item) => used.add(item));
    picked.push(...chosen);
  }

  if (picked.length < need) {
    const remainder = shuffleWithRng(pool.filter((item) => !used.has(item)), rng);
    picked.push(...remainder.slice(0, need - picked.length));
  }
  return shuffleWithRng(picked.slice(0, need), rng);
}

export function assembleRE5Mock<T extends { id: number; topic: string }>(
  bank: T[],
  attemptSeed = "re5-mock",
): T[] {
  const practice = excludeRE5Unseen(bank);
  const rng = mulberry32(hashSeed(attemptSeed));
  const tagged = practice.map((q) => ({ q, meta: getMetadata(q) }));

  const byLevel: Record<number, typeof tagged> = { 1: [], 2: [], 3: [], 4: [] };
  tagged.forEach((item) => byLevel[item.meta.complexityLevel]?.push(item));
  ([1, 2, 3, 4] as const).forEach((level) => {
    byLevel[level] = shuffleWithRng(byLevel[level], rng);
  });

  const picked: typeof tagged = [];
  const used = new Set<number>();
  const tasksCovered = new Set<number>();

  for (const level of [1, 2, 3, 4] as const) {
    const need = RE5_MOCK.levels[level];
    const chosen: typeof tagged = [];
    for (const item of byLevel[level]) {
      if (chosen.length >= need) break;
      if (used.has(item.q.id)) continue;
      if (!tasksCovered.has(item.meta.taskId)) {
        chosen.push(item);
        used.add(item.q.id);
        tasksCovered.add(item.meta.taskId);
      }
    }
    for (const item of byLevel[level]) {
      if (chosen.length >= need) break;
      if (used.has(item.q.id)) continue;
      chosen.push(item);
      used.add(item.q.id);
      tasksCovered.add(item.meta.taskId);
    }
    picked.push(...chosen);
  }

  if (picked.length < RE5_MOCK.questions) {
    for (const item of shuffleWithRng(tagged, rng)) {
      if (picked.length >= RE5_MOCK.questions) break;
      if (used.has(item.q.id)) continue;
      picked.push(item);
      used.add(item.q.id);
    }
  }

  return shuffleWithRng(picked, rng)
    .slice(0, RE5_MOCK.questions)
    .map((item) => item.q);
}

export function assembleRE1Mock(
  bank: RE1Question[],
  attemptSeed = "re1-mock",
): RE1Question[] {
  const practice = excludeRE1Unseen(bank).filter((q) => q.is_active !== false);
  const rng = mulberry32(hashSeed(attemptSeed));
  return pickByLevel(
    practice,
    RE1_MOCK.questions,
    RE1_MOCK.levels,
    (q) => q.complexity_level,
    rng,
  );
}

export function assembleWeakDrill<T>(
  bank: T[],
  options: {
    missedIds: Set<string>;
    weakKeys: Set<string>;
    getId: (item: T) => string;
    getKey: (item: T) => string;
    limit: number;
    attemptSeed?: string;
  },
): T[] {
  const rng = mulberry32(hashSeed(options.attemptSeed ?? "weak-drill"));
  const missed = shuffleWithRng(
    bank.filter((item) => options.missedIds.has(options.getId(item))),
    rng,
  );
  const weak = shuffleWithRng(
    bank.filter(
      (item) =>
        !options.missedIds.has(options.getId(item)) &&
        options.weakKeys.has(options.getKey(item)),
    ),
    rng,
  );
  const rest = shuffleWithRng(
    bank.filter(
      (item) =>
        !options.missedIds.has(options.getId(item)) &&
        !options.weakKeys.has(options.getKey(item)),
    ),
    rng,
  );
  return [...missed, ...weak, ...rest].slice(0, options.limit);
}
