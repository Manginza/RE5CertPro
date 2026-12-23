import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { re5UnseenQuestions } from "@/data/re5UnseenReadiness";
import { RE5_MOCK } from "@/lib/exam/constants";
import { createAttemptSeed } from "@/lib/exam/rng";
import { shuffleRE5Question } from "@/lib/exam/shuffle";
import { evaluateRE5Readiness } from "@/lib/exam/readiness";
import { ExamReadinessCard } from "@/components/exam/ExamReadinessCard";
import { ComplianceDisclaimer } from "@/components/exam/ComplianceDisclaimer";
import { getMetadata, TASK_LABELS } from "@/data/questionMetadata";

export default function ReadinessMockPage() {
  const attemptSeed = useMemo(() => createAttemptSeed("re5-unseen"), []);
  const questions = useMemo(
    () =>
      re5UnseenQuestions.slice(0, RE5_MOCK.questions).map((q) =>
        shuffleRE5Question(q, attemptSeed, q.explanation).question,
      ),
    [attemptSeed],
  );
  const explanations = useMemo(() => {
    const map: Record<number, { correct: string; wrong: Record<number, string> }> = {};
    re5UnseenQuestions.slice(0, RE5_MOCK.questions).forEach((q) => {
      map[q.id] = shuffleRE5Question(q, attemptSeed, q.explanation).explanation ?? q.explanation;
    });
    return map;
  }, [attemptSeed]);

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RE5_MOCK.minutes * 60);
  const [filter, setFilter] = useState<"all" | "incorrect" | "flagged">("all");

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
  const taskScores: Record<string, { correct: number; total: number }> = {};
  questions.forEach((q) => {
    const taskId = String(getMetadata(q).taskId);
    if (!taskScores[taskId]) taskScores[taskId] = { correct: 0, total: 0 };
    taskScores[taskId].total += 1;
    if (answers[q.id] === q.answer) taskScores[taskId].correct += 1;
  });
  const report = evaluateRE5Readiness({
    correct: score,
    total: questions.length,
    taskScores,
  });

  if (submitted) {
    const review = questions.filter((q) => {
      if (filter === "incorrect") return answers[q.id] !== q.answer;
      if (filter === "flagged") return Boolean(flagged[q.id]);
      return true;
    });
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <h1 className="text-3xl font-bold">RE5 unseen readiness result</h1>
        <p className="mt-4 text-lg">
          {score} / {questions.length}. Official pass mark is {RE5_MOCK.passCount}/50 (66%).
        </p>
        <div className="mt-6">
          <ExamReadinessCard report={report} />
        </div>
        <div className="mt-6 space-y-3">
          {Object.entries(TASK_LABELS).map(([taskId, label]) => {
            const data = taskScores[taskId];
            const pct = data ? Math.round((data.correct / data.total) * 100) : 0;
            return (
              <div key={taskId}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{label}</span>
                  <span>{data ? `${data.correct}/${data.total} (${pct}%)` : "not tested"}</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {(["all", "incorrect", "flagged"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`min-h-11 rounded-lg border px-4 text-sm font-medium capitalize ${filter === value ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
            >
              {value}
            </button>
          ))}
        </div>
        <div className="mt-6 space-y-4">
          {review.map((q, i) => {
            const ok = answers[q.id] === q.answer;
            const ex = explanations[q.id];
            return (
              <div key={q.id} className={`rounded-xl border p-4 ${ok ? "border-emerald-500/30" : "border-rose-500/30"}`}>
                <p className="text-xs text-muted-foreground">Q{i + 1} · {q.topic}</p>
                <p className="mt-2 font-medium">{q.q}</p>
                <p className="mt-2 text-sm">Correct: {q.options[q.answer]}</p>
                {ex && <p className="mt-2 text-sm text-muted-foreground">{ex.correct}</p>}
              </div>
            );
          })}
        </div>
        <ComplianceDisclaimer className="mt-8" />
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center text-sm text-primary">Back to RE5 practice</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <p className="text-sm text-muted-foreground">
        Unseen readiness mock · 50 questions · 120 minutes · pass 33/50 · {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")} left
      </p>
      <h1 className="mt-2 text-2xl font-bold">Question {index + 1} of {questions.length}</h1>
      <p className="mt-6 text-lg leading-relaxed">{current.q}</p>
      <div className="mt-4 space-y-2">
        {current.options.map((option, optionIndex) => (
          <button
            key={`${current.id}-${optionIndex}`}
            type="button"
            onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: optionIndex }))}
            className={`block min-h-12 w-full rounded-lg border px-4 py-3 text-left ${answers[current.id] === optionIndex ? "border-primary bg-primary/10" : "border-border"}`}
          >
            {String.fromCharCode(65 + optionIndex)}. {option}
          </button>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" disabled={index === 0} onClick={() => setIndex((i) => i - 1)} className="min-h-11 rounded-lg border px-4 py-2 disabled:opacity-40">Previous</button>
        <button
          type="button"
          onClick={() => setFlagged((prev) => ({ ...prev, [current.id]: !prev[current.id] }))}
          className="min-h-11 rounded-lg border px-4 py-2"
        >
          {flagged[current.id] ? "Unflag" : "Flag"}
        </button>
        {index < questions.length - 1 ? (
          <button type="button" onClick={() => setIndex((i) => i + 1)} className="min-h-11 rounded-lg bg-primary px-4 py-2 text-primary-foreground">Next</button>
        ) : (
          <button type="button" onClick={() => setSubmitted(true)} className="min-h-11 rounded-lg bg-primary px-4 py-2 text-primary-foreground">Submit readiness mock</button>
        )}
      </div>
      <ComplianceDisclaimer className="mt-8" />
    </div>
  );
}
