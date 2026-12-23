import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flag } from 'lucide-react';
import { useRE1Questions } from '@/hooks/useRE1Questions';
import { useRE1Session } from '@/hooks/useRE1Session';
import { RE1QuestionCard } from '@/components/re1/RE1QuestionCard';
import { RE1Timer } from '@/components/re1/RE1Timer';
import { RE1Question } from '@/types/re1';

const STORAGE_KEY = 're1_mock_exam_end_time';
const ANSWERS_KEY = 're1_mock_exam_answers';
const FLAGS_KEY = 're1_mock_exam_flags';

const RE1MockExamPage = () => {
  const navigate = useNavigate();
  const { fetchMockExamQuestions, loading, error } = useRE1Questions();
  const { saveSession, saving } = useRE1Session();

  const [questions, setQuestions] = useState<RE1Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState(false);

  const loadExam = async () => {
    setLoadError(null);
    setTimedOut(false);
    const { data, error: fetchError } = await fetchMockExamQuestions();
    if (fetchError) {
      setLoadError(fetchError);
      return;
    }
    if (data) {
      const numberedData = data.map((q, i) => ({ ...q, question_number: i + 1 }));
      setQuestions(numberedData);
      setStartedAt(Date.now());

      const savedAnswers = localStorage.getItem(ANSWERS_KEY);
      if (savedAnswers) {
        try {
          setAnswers(JSON.parse(savedAnswers));
        } catch (e) {
          console.error('Failed to parse saved answers');
        }
      }
      const savedFlags = localStorage.getItem(FLAGS_KEY);
      if (savedFlags) {
        try {
          setFlagged(JSON.parse(savedFlags));
        } catch (e) {
          console.error('Failed to parse saved flags');
        }
      }
    }
  };

  useEffect(() => {
    document.body.classList.add('exam-focus');
    loadExam();
    const timeout = window.setTimeout(() => setTimedOut(true), 15000);
    return () => {
      document.body.classList.remove('exam-focus');
      window.clearTimeout(timeout);
    };
  }, []);

  const handleAnswerSelect = (answer: 'A' | 'B' | 'C' | 'D') => {
    const currentQ = questions[currentIndex];
    const newAnswers = { ...answers, [currentQ.id]: answer };
    setAnswers(newAnswers);
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(newAnswers));
  };

  const toggleFlag = () => {
    const currentQ = questions[currentIndex];
    const next = { ...flagged, [currentQ.id]: !flagged[currentQ.id] };
    setFlagged(next);
    localStorage.setItem(FLAGS_KEY, JSON.stringify(next));
  };

  const handleTimeExpire = () => {
    handleSubmit(true);
  };

  const handleSubmit = async (forced = false) => {
    if (!forced) {
      const answeredCount = Object.keys(answers).length;
      if (answeredCount < questions.length) {
        const confirm = window.confirm(`You have only answered ${answeredCount} of ${questions.length} questions. Are you sure you want to submit?`);
        if (!confirm) return;
      }
    }

    const timeTakenSecs = startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0;

    localStorage.setItem('re1_mock_exam_flags_review', JSON.stringify(Object.keys(flagged).filter((id) => flagged[id])));
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(ANSWERS_KEY);
    localStorage.removeItem(FLAGS_KEY);

    localStorage.setItem('re1_temp_results', JSON.stringify({ questions, answers, timeTakenSecs, flagged }));

    const res = await saveSession({
      type: 'mock_exam',
      questions,
      answers,
      timeTakenSecs
    });

    if (res.data) {
      navigate(`/re1/mock-exam/results?session=${res.data.id}`);
    } else {
      alert("Failed to save session to database, but you can still view results.");
      localStorage.setItem('re1_temp_results', JSON.stringify({ questions, answers, timeTakenSecs }));
      navigate(`/re1/mock-exam/results?local=true`);
    }
  };

  if (loading && questions.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
        <div className="h-10 w-10 animate-pulse rounded-full bg-primary/30" />
        <p className="text-lg font-semibold text-foreground">Loading 80 mock exam questions…</p>
        {timedOut && (
          <button onClick={loadExam} className="min-h-11 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground">
            Retry loading
          </button>
        )}
      </div>
    );
  }
  if (error || loadError) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="mb-4 text-rose-400">Error: {error || loadError}</p>
        <button onClick={loadExam} className="min-h-11 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground">
          Try again
        </button>
      </div>
    );
  }
  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="mb-3 text-2xl font-bold">Mock exam unavailable</h1>
        <p className="mb-6 text-muted-foreground">
          No active RE1 questions were returned. Check your connection and try again.
        </p>
        <button onClick={loadExam} className="min-h-11 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground">
          Reload questions
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;

  const navigator = (
    <div>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-bold">Question navigator</h3>
        <span className="text-xs text-muted-foreground">{answeredCount}/{questions.length}</span>
      </div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-5">
        {questions.map((q, i) => {
          const isAnswered = !!answers[q.id];
          const isCurrent = i === currentIndex;
          const isFlagged = !!flagged[q.id];

          let btnClass = "flex min-h-11 w-full items-center justify-center rounded-lg text-sm font-medium border transition-colors ";
          if (isCurrent) {
            btnClass += "border-2 border-primary ring-2 ring-primary/20 ";
          } else {
            btnClass += "border-border ";
          }

          if (isFlagged) {
            btnClass += "bg-amber-500/20 text-amber-200";
          } else if (isAnswered) {
            btnClass += "bg-primary text-primary-foreground";
          } else {
            btnClass += "bg-muted text-muted-foreground hover:bg-accent";
          }

          return (
            <button
              key={q.id}
              onClick={() => {
                setCurrentIndex(i);
                setNavOpen(false);
              }}
              className={btnClass}
              aria-label={`Question ${i + 1}${isFlagged ? ', flagged' : ''}${isAnswered ? ', answered' : ', unanswered'}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-4 text-xs font-medium text-muted-foreground">
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-primary"></span> Answered</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded border bg-muted"></span> Unanswered</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-amber-500/40"></span> Flagged ({flaggedCount})</span>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="sticky top-14 z-40 flex items-center justify-between gap-2 border-b border-border bg-card/95 px-3 py-2 shadow-sm sm:top-16 sm:px-4">
        <div className="hidden font-bold text-foreground sm:block">RE1 Mock Exam</div>
        <RE1Timer
          totalSeconds={150 * 60}
          onExpire={handleTimeExpire}
          storageKey={STORAGE_KEY}
        />
        <div className="flex items-center gap-2">
          <button
            onClick={() => setNavOpen(true)}
            className="min-h-11 rounded-lg border border-border px-3 text-sm font-medium md:hidden"
          >
            Questions
          </button>
          <button
            onClick={() => handleSubmit(false)}
            disabled={saving}
            className="min-h-11 rounded-lg bg-rose-600 px-3 text-sm font-bold text-white hover:bg-rose-600/90 disabled:opacity-50 sm:px-4"
          >
            {saving ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-grow flex-col gap-6 p-4 md:flex-row">
        <div className="flex-grow md:w-3/4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">Question {currentIndex + 1} of {questions.length}</p>
            <button
              onClick={toggleFlag}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm font-medium ${
                flagged[currentQ.id] ? 'border-amber-400 bg-amber-400/15 text-amber-200' : 'border-border text-muted-foreground'
              }`}
            >
              <Flag className="h-4 w-4" />
              {flagged[currentQ.id] ? 'Flagged' : 'Flag'}
            </button>
          </div>

          <RE1QuestionCard
            question={currentQ}
            selectedAnswer={answers[currentQ.id] || null}
            onSelectAnswer={handleAnswerSelect}
            showFeedback={false}
          />

          <div className="mt-2 flex justify-between gap-3">
            <button
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="min-h-12 rounded-lg border border-border px-5 font-medium disabled:opacity-30"
            >
              ← Previous
            </button>
            <button
              onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
              disabled={currentIndex === questions.length - 1}
              className="min-h-12 rounded-lg bg-primary px-5 font-medium text-primary-foreground disabled:opacity-30"
            >
              Next →
            </button>
          </div>
        </div>

        <aside className="sticky top-36 hidden self-start rounded-xl border border-border bg-card p-4 md:block md:w-1/4">
          {navigator}
        </aside>
      </div>

      {navOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button className="absolute inset-0 bg-black/50" aria-label="Close question navigator" onClick={() => setNavOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[75vh] overflow-y-auto rounded-t-2xl border border-border bg-card p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {navigator}
          </div>
        </div>
      )}
    </div>
  );
};

export default RE1MockExamPage;
