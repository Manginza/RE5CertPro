import { hashSeed, mulberry32, shuffleWithRng } from "./rng";

export type Letter = "A" | "B" | "C" | "D";
export const LETTERS: Letter[] = ["A", "B", "C", "D"];

export interface RE5QuestionLike {
  id: number | string;
  q: string;
  options: string[];
  answer: number;
  topic?: string;
}

export interface RE5ExplanationLike {
  correct: string;
  wrong: Record<number, string>;
}

export interface ShuffledRE5Question<T extends RE5QuestionLike = RE5QuestionLike> {
  question: T;
  originalAnswerText: string;
  explanation?: RE5ExplanationLike;
}

export function shuffleRE5Question<T extends RE5QuestionLike>(
  question: T,
  attemptSeed: string,
  explanation?: RE5ExplanationLike,
): ShuffledRE5Question<T> {
  const rng = mulberry32(hashSeed(`${attemptSeed}:re5:${question.id}`));
  const indexed = question.options.map((text, index) => ({ text, index }));
  const shuffled = shuffleWithRng(indexed, rng);
  const nextOptions = shuffled.map((item) => item.text);
  const nextAnswer = shuffled.findIndex((item) => item.index === question.answer);
  const originalAnswerText = question.options[question.answer];

  let nextExplanation = explanation;
  if (explanation) {
    const wrong: Record<number, string> = {};
    shuffled.forEach((item, newIndex) => {
      if (item.index === question.answer) return;
      const prior = explanation.wrong[item.index];
      if (prior) wrong[newIndex] = prior;
    });
    nextExplanation = { correct: explanation.correct, wrong };
  }

  return {
    question: { ...question, options: nextOptions, answer: nextAnswer },
    originalAnswerText,
    explanation: nextExplanation,
  };
}

export interface RE1QuestionLike {
  id: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: Letter;
  explanation?: string;
}

export function optionText(question: RE1QuestionLike, letter: Letter): string {
  return question[`option_${letter.toLowerCase()}` as "option_a"];
}

export function shuffleRE1Question<T extends RE1QuestionLike>(
  question: T,
  attemptSeed: string,
): T {
  const rng = mulberry32(hashSeed(`${attemptSeed}:re1:${question.id}`));
  const original = LETTERS.map((letter) => ({
    letter,
    text: optionText(question, letter),
  }));
  const shuffled = shuffleWithRng(original, rng);
  const correctText = optionText(question, question.correct_answer);
  const nextCorrect = LETTERS[shuffled.findIndex((item) => item.text === correctText)];

  return {
    ...question,
    option_a: shuffled[0].text,
    option_b: shuffled[1].text,
    option_c: shuffled[2].text,
    option_d: shuffled[3].text,
    correct_answer: nextCorrect,
  };
}

export function shuffleQuizOptions<T extends { id: string; options: { letter: Letter; text: string }[]; correct: Letter; distractorAnalysis?: Partial<Record<Letter, string>> }>(
  question: T,
  attemptSeed: string,
): T {
  const rng = mulberry32(hashSeed(`${attemptSeed}:quiz:${question.id}`));
  const shuffled = shuffleWithRng(question.options, rng);
  const correctText = question.options.find((o) => o.letter === question.correct)?.text;
  const remapped = shuffled.map((option, index) => ({
    letter: LETTERS[index],
    text: option.text,
  }));
  const nextCorrect = remapped.find((o) => o.text === correctText)?.letter ?? question.correct;
  const nextDistractors: Partial<Record<Letter, string>> = {};
  if (question.distractorAnalysis) {
    remapped.forEach((option) => {
      const original = question.options.find((o) => o.text === option.text);
      if (!original || original.letter === question.correct) return;
      const analysis = question.distractorAnalysis?.[original.letter];
      if (analysis) nextDistractors[option.letter] = analysis;
    });
  }
  return {
    ...question,
    options: remapped,
    correct: nextCorrect,
    distractorAnalysis: question.distractorAnalysis ? nextDistractors : undefined,
  };
}

export function correctLetterDistribution(letters: Letter[]): Record<Letter, number> {
  const counts: Record<Letter, number> = { A: 0, B: 0, C: 0, D: 0 };
  letters.forEach((letter) => {
    counts[letter] += 1;
  });
  return counts;
}
