import { useEffect, useMemo, useState } from "react";
import { re5UnseenQuestions } from "@/data/re5UnseenReadiness";

const PASS_MARK = 33;
const DURATION_SECS = 120 * 60;

export default function ReadinessMockPage() {
  const questions = useMemo(() => re5UnseenQuestions.slice(0, 50), []);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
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

  const score = questions.filter((q) => answers[q.id] === q.answer).length;
  const current = questions[index];

  if (submitted) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold">RE5 unseen readiness result</h1>
        <p className="mt-4 text-lg">
          {score} / {questions.length} ({pct}%). Official pass mark is {PASS_MARK}/50 (66%).
        </p>
        <p className="mt-2 text-muted-foreground">
          Exam-day readiness target: 75–80% or higher on this unseen paper. These question IDs are excluded from ordinary practice.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-muted-foreground">Unseen readiness mock · 50 questions · 120 minutes · pass 33/50 · {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")} left</p>
      <h1 className="mt-2 text-2xl font-bold">Question {index + 1} of {questions.length}</h1>
      <p className="mt-6 text-lg">{current.q}</p>
      <div className="mt-4 space-y-2">
        {current.options.map((option, optionIndex) => (
          <button
            key={option}
            type="button"
            onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: optionIndex }))}
            className={`block w-full rounded-lg border px-4 py-3 text-left ${answers[current.id] === optionIndex ? "border-primary bg-primary/10" : "border-border"}`}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <button type="button" disabled={index === 0} onClick={() => setIndex((i) => i - 1)} className="rounded-lg border px-4 py-2 disabled:opacity-40">Previous</button>
        {index < questions.length - 1 ? (
          <button type="button" onClick={() => setIndex((i) => i + 1)} className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">Next</button>
        ) : (
          <button type="button" onClick={() => setSubmitted(true)} className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">Submit readiness mock</button>
        )}
      </div>
    </div>
  );
}
