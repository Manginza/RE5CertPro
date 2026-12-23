import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { re1UnseenQuestions } from "@/data/re1UnseenReadiness";
import { RE1_MOCK } from "@/lib/exam/constants";
import { createAttemptSeed } from "@/lib/exam/rng";
import { shuffleRE1Question } from "@/lib/exam/shuffle";
import { evaluateRE1Readiness } from "@/lib/exam/readiness";
import { ExamReadinessCard } from "@/components/exam/ExamReadinessCard";
import { ComplianceDisclaimer } from "@/components/exam/ComplianceDisclaimer";

export default function RE1ReadinessPage() {
  const attemptSeed = useMemo(() => createAttemptSeed("re1-unseen"), []);
  const questions = useMemo(
    () => re1UnseenQuestions.slice(0, RE1_MOCK.questions).map((q) => shuffleRE1Question(q, attemptSeed)),
    [attemptSeed],
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RE1_MOCK.minutes * 60);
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

  const current = questions[index];
  const score = questions.filter((q) => answers[q.id] === q.correct_answer).length;
  const topicScores: Record<string, { correct: number; total: number }> = {};
  questions.forEach((q) => {
    if (!topicScores[q.topic_tag]) topicScores[q.topic_tag] = { correct: 0, total: 0 };
    topicScores[q.topic_tag].total += 1;
    if (answers[q.id] === q.correct_answer) topicScores[q.topic_tag].correct += 1;
  });
  const report = evaluateRE1Readiness({
    correct: score,
    total: questions.length,
    topicScores,
  });

  if (questions.length < 80) {
    return <div className="p-12 text-center text-rose-400">RE1 readiness mock needs 80 unseen questions.</div>;
  }

  if (submitted) {
    const review = questions.filter((q) => {
      if (filter === "incorrect") return answers[q.id] !== q.correct_answer;
      if (filter === "flagged") return Boolean(flagged[q.id]);
      return true;
    });
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <h1 className="text-3xl font-bold">RE1 unseen readiness result</h1>
        <p className="mt-4 text-lg">{score} / 80. Official pass mark is {RE1_MOCK.passCount}/80 (65%).</p>
        <div className="mt-6">
          <ExamReadinessCard report={report} />
        </div>
        <div className="mt-6 space-y-3">
          {Object.entries(topicScores).map(([topic, stats]) => {
            const pct = Math.round((stats.correct / stats.total) * 100);
            return (
              <div key={topic}>
                <div className="mb-1 flex justify-between text-sm capitalize">
                  <span>{topic.replace(/_/g, " ")}</span>
                  <span>{stats.correct}/{stats.total} ({pct}%)</span>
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
          {review.map((q) => {
            const ok = answers[q.id] === q.correct_answer;
            return (
              <div key={q.id} className={`rounded-xl border p-4 ${ok ? "border-emerald-500/30" : "border-rose-500/30"}`}>
                <p className="font-medium">{q.question_text}</p>
                <p className="mt-2 text-sm">Correct: {q[`option_${q.correct_answer.toLowerCase()}` as "option_a"]}</p>
                <p className="mt-2 text-sm text-muted-foreground">{q.explanation}</p>
                {q.legislative_ref && <p className="mt-2 font-mono text-xs text-muted-foreground">{q.legislative_ref}</p>}
              </div>
            );
          })}
        </div>
        <ComplianceDisclaimer className="mt-8" />
        <Link to="/re1" className="mt-6 inline-flex min-h-11 items-center text-sm text-primary">Back to RE1 dashboard</Link>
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
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
      <p className="text-sm text-muted-foreground">
        Unseen readiness mock · 80 questions · 150 minutes · pass 52/80 · {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")} left
      </p>
      <h1 className="mt-2 text-2xl font-bold">Question {index + 1} of 80</h1>
      <p className="mt-6 text-lg leading-relaxed">{current.question_text}</p>
      <div className="mt-4 space-y-2">
        {options.map(([letter, text]) => (
          <button
            key={letter}
            type="button"
            onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: letter }))}
            className={`block min-h-12 w-full rounded-lg border px-4 py-3 text-left ${answers[current.id] === letter ? "border-primary bg-primary/10" : "border-border"}`}
          >
            {letter}. {text}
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
        {index < 79 ? (
          <button type="button" onClick={() => setIndex((i) => i + 1)} className="min-h-11 rounded-lg bg-primary px-4 py-2 text-primary-foreground">Next</button>
        ) : (
          <button type="button" onClick={() => setSubmitted(true)} className="min-h-11 rounded-lg bg-primary px-4 py-2 text-primary-foreground">Submit readiness mock</button>
        )}
      </div>
      <ComplianceDisclaimer className="mt-8" />
    </div>
  );
}
