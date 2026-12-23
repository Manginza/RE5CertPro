import { describe, expect, it } from "vitest";
import { questions as re5Questions } from "@/components/RE5Exam";
import { re1PracticeBank } from "@/data/re1PracticeBank";
import { re5UnseenQuestions, RE5_UNSEEN_IDS } from "@/data/re5UnseenReadiness";
import { re1UnseenQuestions } from "@/data/re1UnseenReadiness";
import { assembleRE1Mock, assembleRE5Mock, assembleWeakDrill, excludeRE1Unseen, excludeRE5Unseen } from "../assemble";
import { RE1_MOCK, RE5_MOCK } from "../constants";
import { correctLetterDistribution, shuffleRE1Question, shuffleRE5Question, type Letter } from "../shuffle";
import { emptyMastery, recordAttempt, weakKeys } from "../mastery";
import { evaluateRE1Readiness, evaluateRE5Readiness } from "../readiness";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("statutory currency", () => {
  it("never keys R800,000 as the current Ombud cap in RE5 practice or unseen banks", () => {
    for (const q of [...re5Questions, ...re5UnseenQuestions]) {
      const correct = q.options[q.answer];
      expect(correct).not.toMatch(/R800,?000/);
    }
  });

  it("never keys R800,000 as the current Ombud cap in RE1 seed or unseen banks", () => {
    for (const q of [...re1PracticeBank, ...re1UnseenQuestions]) {
      const correct = q[`option_${q.correct_answer.toLowerCase()}` as "option_a"];
      expect(correct).not.toMatch(/R800,?000/);
    }
  });

  it("updates SQL seed files so Firestore can be re-seeded with the R3,500,000 cap", () => {
    const files = [
      "supabase/migrations/re1_seed_questions.sql",
      "supabase/migrations/re1_seed_questions_v3_framework_aligned.sql",
      "supabase/migrations/re1_statutory_currency_2026.sql",
    ];
    for (const file of files) {
      const sql = readFileSync(resolve(process.cwd(), file), "utf8");
      expect(sql).toMatch(/R3,500,000/);
    }
    const v1 = readFileSync(resolve(process.cwd(), "supabase/migrations/re1_seed_questions.sql"), "utf8");
    expect(v1).toMatch(/question_number = 26|^\(26,/m);
    expect(v1).toMatch(/R3,500,000/);
    expect(v1).not.toMatch(/limited to R800,000 per determination/);
  });
});

describe("option shuffling", () => {
  it("preserves the exact correct answer text for RE5 and RE1", () => {
    const re5 = re5Questions[42];
    const original = re5.options[re5.answer];
    const shuffled = shuffleRE5Question(re5, "seed-a");
    expect(shuffled.question.options[shuffled.question.answer]).toBe(original);

    const re1 = re1PracticeBank[0];
    const originalRe1 = re1[`option_${re1.correct_answer.toLowerCase()}` as "option_a"];
    const shuffledRe1 = shuffleRE1Question(re1, "seed-a");
    expect(shuffledRe1[`option_${shuffledRe1.correct_answer.toLowerCase()}` as "option_a"]).toBe(originalRe1);
  });

  it("spreads correct letters across A/B/C/D on a full attempt", () => {
    const letters: Letter[] = re1PracticeBank.map((q, i) => shuffleRE1Question(q, `attempt-${i}`).correct_answer);
    const counts = correctLetterDistribution(letters);
    const total = letters.length;
    for (const letter of ["A", "B", "C", "D"] as Letter[]) {
      const share = counts[letter] / total;
      expect(share).toBeGreaterThan(0.15);
      expect(share).toBeLessThan(0.35);
    }
  });
});

describe("mock assembly", () => {
  it("builds a 50-question RE5 mock with the official cognitive mix", () => {
    const mock = assembleRE5Mock(excludeRE5Unseen(re5Questions), "re5-test");
    expect(mock).toHaveLength(RE5_MOCK.questions);
    expect(RE5_MOCK.minutes).toBe(120);
    expect(RE5_MOCK.passCount).toBe(33);
    expect(new Set(mock.map((q) => q.id)).size).toBe(50);
  });

  it("builds an 80-question RE1 mock from the active practice bank", () => {
    const mock = assembleRE1Mock(re1PracticeBank, "re1-test");
    expect(mock).toHaveLength(RE1_MOCK.questions);
    expect(RE1_MOCK.minutes).toBe(150);
    expect(RE1_MOCK.passCount).toBe(52);
  });
});

describe("unseen mock exclusion", () => {
  it("keeps unseen readiness IDs out of ordinary practice assembly", () => {
    const practice = excludeRE5Unseen(re5Questions);
    for (const id of RE5_UNSEEN_IDS) {
      expect(practice.some((q) => q.id === id)).toBe(false);
    }
    const mock = assembleRE5Mock(re5Questions, "exclude");
    expect(mock.every((q) => q.id < 2001)).toBe(true);

    const re1Practice = excludeRE1Unseen([...re1PracticeBank, ...re1UnseenQuestions]);
    expect(re1Practice.every((q) => (q.question_number ?? 0) < 3000)).toBe(true);
    expect(assembleRE1Mock([...re1PracticeBank, ...re1UnseenQuestions], "exclude").every((q) => (q.question_number ?? 0) < 3000)).toBe(true);
  });
});

describe("weak-area prioritization", () => {
  it("puts previously missed questions and weak tasks first", () => {
    const bank = re5Questions.slice(0, 40);
    const missed = bank[0];
    const weak = bank.find((q) => q.id !== missed.id)!;
    const drill = assembleWeakDrill(bank, {
      missedIds: new Set([String(missed.id)]),
      weakKeys: new Set(["weak-task"]),
      getId: (q) => String(q.id),
      getKey: (q) => (q.id === weak.id ? "weak-task" : "other"),
      limit: 10,
      attemptSeed: "weak",
    });
    expect(drill[0].id).toBe(missed.id);
    expect(drill.some((q) => q.id === weak.id)).toBe(true);
  });

  it("flags tasks below 75% after enough attempts", () => {
    let state = emptyMastery("RE5");
    for (let i = 0; i < 4; i += 1) state = recordAttempt(state, "7", `q${i}`, i === 0);
    expect(weakKeys(state)).toContain("7");
  });
});

describe("readiness thresholds", () => {
  it("uses 33/50 and 52/80 as the official pass counts", () => {
    const re5 = evaluateRE5Readiness({
      correct: 33,
      total: 50,
      taskScores: { "1": { correct: 4, total: 5 } },
    });
    expect(re5.passed).toBe(true);
    expect(re5.passCount).toBe(33);

    const re1 = evaluateRE1Readiness({
      correct: 52,
      total: 80,
      topicScores: { fica_aml: { correct: 4, total: 5 } },
    });
    expect(re1.passed).toBe(true);
    expect(re1.passCount).toBe(52);
  });
});
