import React from 'react';
import { Link } from 'react-router-dom';

interface Props {
  totalQuestions: number;
  correctAnswers: number;
  scorePercent: number;
  timeTakenSecs: number;
  topicBreakdown: Record<string, { correct: number; total: number }>;
}

export const RE1ResultsSummary: React.FC<Props> = ({ 
  totalQuestions, 
  correctAnswers, 
  scorePercent, 
  timeTakenSecs, 
  topicBreakdown 
}) => {
  const isPass = totalQuestions >= 80 ? correctAnswers >= 52 : scorePercent >= 65;

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  return (
    <div className="space-y-8">
      {/* Score Card */}
      <div className={`p-8 rounded-2xl border text-center ${
        isPass 
          ? 'bg-[#16A34A]/10 border-[#16A34A]/30' 
          : 'bg-[#DC2626]/10 border-[#DC2626]/30'
      }`}>
        <h2 className={`text-3xl font-bold mb-2 ${isPass ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
          {isPass ? 'Congratulations! You Passed.' : 'Keep Studying! You Failed.'}
        </h2>
        <div className="my-6 text-5xl font-black text-foreground sm:text-6xl">
          {scorePercent.toFixed(1)}%
        </div>
        <div className="text-base text-muted-foreground sm:text-lg">
          You scored <span className="font-bold">{correctAnswers}</span> out of {totalQuestions} questions.
          <br />
          Time taken: <span className="font-bold">{formatTime(timeTakenSecs)}</span>
        </div>
      </div>

      {/* Topic Breakdown */}
      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <h3 className="mb-6 text-xl font-bold text-foreground">Topic Breakdown</h3>
        <div className="space-y-4">
          {Object.entries(topicBreakdown).map(([topic, stats]) => {
            const percentage = (stats.correct / stats.total) * 100;
            const isWeak = percentage < 65;
            return (
              <div key={topic} className="flex flex-col gap-1">
                <div className="flex justify-between text-sm font-medium">
                  <span className="capitalize text-foreground">
                    {topic.replace(/_/g, ' ')}
                  </span>
                  <span className={isWeak ? 'text-[#DC2626]' : 'text-[#16A34A]'}>
                    {stats.correct}/{stats.total} ({percentage.toFixed(0)}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted">
                  <div 
                    className={`h-2 rounded-full ${isWeak ? 'bg-[#DC2626]' : 'bg-[#16A34A]'}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommendations */}
      <div className="rounded-2xl border border-border bg-muted/40 p-5 sm:p-6">
        <h3 className="mb-4 text-xl font-bold text-primary">Recommendations</h3>
        <p className="mb-6 text-muted-foreground">
          {isPass 
            ? "Great job! You're showing strong competence across the board. Review any weak topics to solidify your knowledge before booking your real exam." 
            : "Focus your practice on the topics highlighted in red above. The real exam requires a minimum of 52 correct answers."}
        </p>
        <div className="flex flex-wrap gap-4">
          <Link 
            to="/re1/practice" 
            className="inline-flex min-h-12 items-center rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground"
          >
            Practice Weak Topics
          </Link>
          <Link 
            to="/re1/mock-exam" 
            className="inline-flex min-h-12 items-center rounded-lg border border-primary px-6 py-3 font-medium text-primary"
          >
            Retry Mock Exam
          </Link>
        </div>
      </div>
    </div>
  );
};
