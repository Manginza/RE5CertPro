import React from 'react';
import { RE1Question } from '@/types/re1';

interface Props {
  question: RE1Question;
  selectedAnswer: 'A' | 'B' | 'C' | 'D' | null;
  onSelectAnswer: (answer: 'A' | 'B' | 'C' | 'D') => void;
  showFeedback: boolean;
}

export const RE1QuestionCard: React.FC<Props> = ({ question, selectedAnswer, onSelectAnswer, showFeedback }) => {
  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-emerald-600';
      case 2: return 'bg-sky-600';
      case 3: return 'bg-amber-600';
      case 4: return 'bg-rose-600';
      default: return 'bg-slate-500';
    }
  };

  const isCorrect = selectedAnswer === question.correct_answer;

  return (
    <div className="mb-6 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap gap-2">
        <span className={`rounded-md px-2 py-1 text-xs font-bold uppercase tracking-wider text-white ${getLevelColor(question.complexity_level)}`}>
          Level {question.complexity_level}
        </span>
        <span className="rounded-md border border-border bg-muted px-2 py-1 text-xs capitalize text-muted-foreground">
          {question.topic_tag.replace(/_/g, ' ')}
        </span>
      </div>

      <h3 className="mb-6 text-base font-medium leading-relaxed text-foreground sm:text-xl">
        {question.question_number && <span className="mr-2 font-bold text-primary">{question.question_number}.</span>}
        {question.question_text}
      </h3>

      <div className="flex flex-col gap-3">
        {(['A', 'B', 'C', 'D'] as const).map((opt) => {
          const isSelected = selectedAnswer === opt;
          const isActuallyCorrect = question.correct_answer === opt;

          let btnClass = "flex min-h-12 items-start gap-3 rounded-xl border p-4 text-left transition-colors ";

          if (!showFeedback) {
            btnClass += isSelected
              ? "border-primary bg-primary/10"
              : "border-border hover:border-primary/50 hover:bg-accent/40";
          } else if (isActuallyCorrect) {
            btnClass += "border-emerald-500 bg-emerald-500/10";
          } else if (isSelected && !isActuallyCorrect) {
            btnClass += "border-rose-500 bg-rose-500/10";
          } else {
            btnClass += "border-border opacity-70";
          }

          return (
            <button
              key={opt}
              onClick={() => !showFeedback && onSelectAnswer(opt)}
              disabled={showFeedback}
              className={btnClass}
            >
              <span className={`mt-0.5 font-bold ${showFeedback && isActuallyCorrect ? 'text-emerald-400' : showFeedback && isSelected ? 'text-rose-400' : 'text-primary'}`}>
                {opt})
              </span>
              <span className="text-sm leading-relaxed text-foreground sm:text-base">
                {question[`option_${opt.toLowerCase()}` as keyof RE1Question]}
              </span>
            </button>
          );
        })}
      </div>

      {showFeedback && (
        <div className={`mt-6 rounded-xl border p-4 sm:p-5 ${isCorrect ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-rose-500/20 bg-rose-500/5'}`}>
          <div className="mb-2 flex items-center gap-2">
            <span className={`font-bold ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isCorrect ? '✓ Correct' : '✗ Incorrect'}
            </span>
          </div>
          <p className="mb-3 text-sm leading-relaxed text-foreground sm:text-base">
            {question.explanation}
          </p>
          {question.legislative_ref && (
            <div className="inline-block rounded bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
              Ref: {question.legislative_ref}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
