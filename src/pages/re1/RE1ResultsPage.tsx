import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/integrations/firebase/client';
import { RE1ResultsSummary } from '@/components/re1/RE1ResultsSummary';
import { RE1QuestionCard } from '@/components/re1/RE1QuestionCard';
import { RE1UserSession, RE1Question } from '@/types/re1';

const RE1ResultsPage = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session');
  const isLocal = searchParams.get('local') === 'true';

  const [session, setSession] = useState<RE1UserSession | null>(null);
  const [questions, setQuestions] = useState<RE1Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'flagged'>('all');
  const flaggedIds: string[] = (() => {
    try { return JSON.parse(localStorage.getItem('re1_mock_exam_flags_review') || '[]'); } catch { return []; }
  })();

  useEffect(() => {
    const loadResults = async () => {
      setLoading(true);
      const snapshot = localStorage.getItem('re1_temp_results');
      if (isLocal || snapshot) {
        const localData = snapshot;
        if (localData) {
          const parsed = JSON.parse(localData);
          setQuestions(parsed.questions);
          
          const correct = parsed.questions.filter((q: RE1Question) => parsed.answers[q.id] === q.correct_answer).length;
          const total = parsed.questions.length;
          const scorePercent = total > 0 ? Number(((correct / total) * 100).toFixed(2)) : 0;
          
          const topicBreakdown: Record<string, { correct: number; total: number }> = {};
          parsed.questions.forEach((q: RE1Question) => {
            if (!topicBreakdown[q.topic_tag]) topicBreakdown[q.topic_tag] = { correct: 0, total: 0 };
            topicBreakdown[q.topic_tag].total += 1;
            if (parsed.answers[q.id] === q.correct_answer) topicBreakdown[q.topic_tag].correct += 1;
          });

          setSession({
            id: 'local',
            session_type: 'mock_exam',
            started_at: '',
            total_questions: total,
            correct_answers: correct,
            score_percent: scorePercent,
            time_taken_secs: parsed.timeTakenSecs,
            answers: parsed.answers,
            topic_breakdown: topicBreakdown
          });
        } else {
          setError("No local results found.");
        }
        setLoading(false);
      } else if (sessionId) {
        try {
          const sessionSnap = await getDoc(doc(db, 're1_user_sessions', sessionId));
          if (!sessionSnap.exists()) throw new Error('Session not found.');
          const data = { id: sessionSnap.id, ...sessionSnap.data() } as RE1UserSession;
          setSession(data);

          // Fetch questions answered in this session. qIds can exceed Firestore's
          // `in` limit (a mock exam is ~80), so fetch each by id in parallel.
          const qIds = Object.keys(data.answers);
          if (qIds.length > 0) {
            const qSnaps = await Promise.all(
              qIds.map((id) => getDoc(doc(db, 're1_questions', id))),
            );
            const qData = qSnaps
              .filter((s) => s.exists())
              .map((s) => ({ id: s.id, ...s.data() }) as RE1Question);
            setQuestions(qData);
          }
        } catch (err: any) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      } else {
        setError("Invalid session ID.");
        setLoading(false);
      }
    };

    loadResults();
  }, [sessionId, isLocal]);

  if (loading) return <div className="p-12 text-center text-xl font-bold text-foreground">Loading results...</div>;
  if (error || !session) return <div className="p-12 text-center font-bold text-rose-400">Error loading results: {error}</div>;

  const displayQuestions = questions.filter((q) => {
    if (reviewFilter === 'incorrect') return session.answers[q.id] !== q.correct_answer;
    if (reviewFilter === 'flagged') return flaggedIds.includes(q.id);
    return true;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:space-y-12 sm:px-6">
        <div className="mb-4">
          <Link to="/re1" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
            ← Back to RE1 Dashboard
          </Link>
        </div>

        <RE1ResultsSummary 
          totalQuestions={session.total_questions}
          correctAnswers={session.correct_answers}
          scorePercent={session.score_percent}
          timeTakenSecs={session.time_taken_secs}
          topicBreakdown={session.topic_breakdown}
        />

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-2xl font-bold text-foreground">Question Review</h3>
            <div className="flex flex-wrap gap-2">
              {(['all', 'incorrect', 'flagged'] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setReviewFilter(value)}
                  className={`min-h-11 rounded-lg border px-4 text-sm font-medium capitalize ${reviewFilter === value ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card'}`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {displayQuestions.map(q => (
              <RE1QuestionCard 
                key={q.id}
                question={q}
                selectedAnswer={session.answers[q.id] || null}
                onSelectAnswer={() => {}}
                showFeedback={true} // Always show feedback in results
              />
            ))}
            {displayQuestions.length === 0 && (
              <div className="text-center text-slate-500 p-8 bg-white rounded-xl border">
                No questions match the current filter.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RE1ResultsPage;
