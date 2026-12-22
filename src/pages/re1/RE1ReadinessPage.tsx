import { useEffect, useMemo, useState } from "react";
import { re1UnseenQuestions } from "@/data/re1UnseenReadiness";

const PASS_MARK = 52;
const DURATION_SECS = 150 * 60;

export default function RE1ReadinessPage() {
  const questions = useMemo(() => re1UnseenQuestions.slice(0, 80), []);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECS);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => {
        if (value <= 1) {
          setSubmitted(true);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);
  const current = questions[index];
  const score = questions.filter((q) => answers[q.id] === q.correct_answer).length;

  if (questions.length < 80) {
    return <div className="p-12 text-center text-red-600">RE1 readiness mock needs 80 unseen questions.</div>;
  }

  if (submitted) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold">RE1 unseen readiness result</h1>
        <p className="mt-4 text-lg">{score} / 80 ({pct}%). Official pass mark is {PASS_MARK}/80 (65%).</p>
        <p className="mt-2 text-slate-600">Exam-day readiness target: 75–80% or higher. These items are excluded from ordinary RE1 practice.</p>
      </div>
    );
  }

  const options = [
    ["A", current.option_a],
    ["B", current.option_b],
    ["C", current.option_c],
    ["D", current.option_d],
  ] as const;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-slate-500">Unseen readiness mock · 80 questions · 150 minutes · pass 52/80 · {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")} left</p>
      <h1 className="mt-2 text-2xl font-bold">Question {index + 1} of 80</h1>
      <p className="mt-6 text-lg">{current.question_text}</p>
      <div className="mt-4 space-y-2">
        {options.map(([letter, text]) => (
          <button
            key={letter}
            type="button"
            onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: letter }))}
            className={`block w-full rounded-lg border px-4 py-3 text-left ${answers[current.id] === letter ? "border-[#1B3A6B] bg-slate-100" : "border-slate-200"}`}
          >
            {letter}. {text}
          </button>
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <button type="button" disabled={index === 0} onClick={() => setIndex((i) => i - 1)} className="rounded-lg border px-4 py-2 disabled:opacity-40">Previous</button>
        {index < 79 ? (
          <button type="button" onClick={() => setIndex((i) => i + 1)} className="rounded-lg bg-[#1B3A6B] px-4 py-2 text-white">Next</button>
        ) : (
          <button type="button" onClick={() => setSubmitted(true)} className="rounded-lg bg-[#1B3A6B] px-4 py-2 text-white">Submit readiness mock</button>
        )}
      </div>
    </div>
  );
}
