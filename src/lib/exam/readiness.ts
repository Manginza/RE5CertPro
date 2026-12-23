import { HIGH_WEIGHT_TASK_WARNING, RE1_HIGH_WEIGHT_TOPICS, RE1_MOCK, RE5_MOCK, RE5_TASK_WEIGHTS } from "./constants";
import { accuracy, type ExamMasteryState } from "./mastery";

export type ReadinessLabel = "Ready" | "Almost Ready" | "Needs Work";

export interface ReadinessReport {
  label: ReadinessLabel;
  scorePercent: number;
  passCount: number;
  total: number;
  passed: boolean;
  warnings: string[];
  coveragePercent: number;
}

function labelFrom(passed: boolean, scorePercent: number, passPercent: number, warnings: string[], coveragePercent: number): ReadinessLabel {
  if (passed && warnings.length === 0 && coveragePercent >= 80 && scorePercent >= passPercent + 9) return "Ready";
  if (passed || scorePercent >= passPercent - 8) return "Almost Ready";
  return "Needs Work";
}

export function evaluateRE5Readiness(input: {
  correct: number;
  total: number;
  taskScores: Record<string, { correct: number; total: number }>;
  mastery?: ExamMasteryState;
}): ReadinessReport {
  const total = input.total || RE5_MOCK.questions;
  const scorePercent = total > 0 ? Math.round((input.correct / total) * 100) : 0;
  const passed = input.correct >= RE5_MOCK.passCount && total >= RE5_MOCK.questions;
  const warnings: string[] = [];
  const scores = input.mastery?.tasks ?? input.taskScores;
  for (const [taskId, weight] of Object.entries(RE5_TASK_WEIGHTS)) {
    const bucket = scores[taskId] ?? input.taskScores[taskId];
    if (weight >= 2 && bucket && bucket.total > 0 && accuracy(bucket) < HIGH_WEIGHT_TASK_WARNING) {
      warnings.push(`High-weight Task ${taskId} is below 70%.`);
    }
  }
  const covered = Object.keys(input.taskScores).length;
  const coveragePercent = Math.round((covered / 8) * 100);
  if (coveragePercent < 100) warnings.push("Not every RE5 task was covered in this sitting.");
  return {
    label: labelFrom(passed, scorePercent, RE5_MOCK.passPercent, warnings, coveragePercent),
    scorePercent,
    passCount: RE5_MOCK.passCount,
    total,
    passed,
    warnings,
    coveragePercent,
  };
}

export function evaluateRE1Readiness(input: {
  correct: number;
  total: number;
  topicScores: Record<string, { correct: number; total: number }>;
  mastery?: ExamMasteryState;
}): ReadinessReport {
  const total = input.total || RE1_MOCK.questions;
  const scorePercent = total > 0 ? Math.round((input.correct / total) * 100) : 0;
  const passed = input.correct >= RE1_MOCK.passCount && total >= RE1_MOCK.questions;
  const warnings: string[] = [];
  const scores = input.mastery?.tasks ?? input.topicScores;
  for (const topic of RE1_HIGH_WEIGHT_TOPICS) {
    const bucket = scores[topic] ?? input.topicScores[topic];
    if (bucket && bucket.total > 0 && accuracy(bucket) < HIGH_WEIGHT_TASK_WARNING) {
      warnings.push(`High-weight topic ${topic.replace(/_/g, " ")} is below 70%.`);
    }
  }
  const covered = Object.keys(input.topicScores).length;
  const coveragePercent = Math.min(100, Math.round((covered / 8) * 100));
  return {
    label: labelFrom(passed, scorePercent, RE1_MOCK.passPercent, warnings, coveragePercent),
    scorePercent,
    passCount: RE1_MOCK.passCount,
    total,
    passed,
    warnings,
    coveragePercent,
  };
}
