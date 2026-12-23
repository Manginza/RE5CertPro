import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRE1Questions } from '@/hooks/useRE1Questions';
import { RE1QuestionCard } from '@/components/re1/RE1QuestionCard';
import { DiscussPanel } from '@/components/community/DiscussPanel';
import { RE1Question, RE1TopicTag } from '@/types/re1';
import { loadMastery, persistMastery, recordAttempt } from '@/lib/exam/mastery';

const ALL_TOPICS: RE1TopicTag[] = [
  'debarment_s14', 'fit_and_proper', 'key_individual_duties', 'compliance_officer',
  'fais_ombud', 'general_code_of_conduct', 'needs_analysis', 'disclosure_requirements',
  'fsca_licensing', 'license_lapse_suspension', 'business_rescue', 'fica_aml',
  'regulatory_levies', 'dofa_timelines', 'representative_oversight', 'medical_schemes_act'
];

// Placeholder until a topic -> syllabus-day map exists; the Discuss panel keys
// the forum room by (track, day). Until then it falls back to demo data.
const DISCUSS_DAY = 4;

const RE1PracticePage = () => {
  const { fetchPracticeQuestions, loading, error } = useRE1Questions();
  
  const [questions, setQuestions] = useState<RE1Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<number[]>([]);
  
  // Session State
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [discussOpen, setDiscussOpen] = useState(false);
  const [weakDrill, setWeakDrill] = useState(false);

  const startSession = async (drill = false) => {
    setWeakDrill(drill);
    const { data } = await fetchPracticeQuestions({ 
      topics: selectedTopics, 
      levels: selectedLevels,
      limit: 20,
      weakDrill: drill,
    });
    
    if (data) {
      setQuestions(data);
      setCurrentIndex(0);
      setAnswers({});
      setShowFeedback(false);
      setSessionStarted(true);
    }
  };

  const handleAnswerSelect = (answer: 'A' | 'B' | 'C' | 'D') => {
    if (showFeedback) return;
    
    const currentQ = questions[currentIndex];
    setAnswers(prev => ({ ...prev, [currentQ.id]: answer }));
    setShowFeedback(true);
    loadMastery('RE1').then((state) => {
      const next = recordAttempt(state, currentQ.topic_tag, currentQ.id, answer === currentQ.correct_answer);
      return persistMastery(next);
    }).catch(() => {});
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowFeedback(false);
    }
  };

  const toggleTopic = (t: string) => {
    setSelectedTopics(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  };

  const toggleLevel = (l: number) => {
    setSelectedLevels(prev => prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l]);
  };

  if (!sessionStarted) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-4xl px-4 py-8">
        <Link to="/re1" className="mb-6 inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground hover:text-foreground">← Back to RE1 Dashboard</Link>
        <h1 className="mb-8 text-3xl font-bold text-foreground">Practice Configuration</h1>
        
        <div className="mb-8 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 text-xl font-bold">Select Topics</h2>
          <div className="flex flex-wrap gap-2">
            {ALL_TOPICS.map(t => (
              <button
                key={t}
                onClick={() => toggleTopic(t)}
                className={`min-h-11 rounded-full border px-3 py-2 text-sm font-medium transition-colors ${
                  selectedTopics.includes(t) 
                    ? 'border-primary bg-primary text-primary-foreground' 
                    : 'border-border bg-muted text-muted-foreground hover:bg-accent'
                }`}
              >
                {t.replace(/_/g, ' ').replace(/\b(fais|fsca|fica|aml|dofa|fsp)\b/gi, (m) => m.toUpperCase()).replace(/\b\w/g, (c) => c.toUpperCase())}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 text-xl font-bold">Select Complexity Levels</h2>
          <div className="flex flex-wrap gap-3">
            {[1, 2, 3, 4].map(l => (
              <label key={l} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border px-3">
                <input 
                  type="checkbox" 
                  checked={selectedLevels.includes(l)}
                  onChange={() => toggleLevel(l)}
                  className="h-5 w-5 rounded border-border"
                />
                <span className="font-medium">Level {l}</span>
              </label>
            ))}
          </div>
        </div>

        <button 
          onClick={() => startSession(false)}
          disabled={loading}
          className="min-h-12 w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {loading && !weakDrill ? 'Loading questions...' : 'Start Practice Session'}
        </button>
        <button
          onClick={() => startSession(true)}
          disabled={loading}
          className="mt-3 min-h-12 w-full rounded-xl border border-rose-400/50 bg-rose-500/10 py-4 text-base font-bold text-rose-100 disabled:opacity-50"
        >
          {loading && weakDrill ? 'Loading weak-area drill...' : 'Drill Weak Areas / Missed Questions'}
        </button>

        {error && <div className="mt-4 text-red-600 bg-red-50 p-4 rounded-lg">{error}</div>}
        </div>
      </div>
    );
  }

  if (questions.length === 0) return <div className="p-12 text-center text-slate-500">No questions found for the selected filters.</div>;

  const currentQ = questions[currentIndex];
  const correctCount = Object.keys(answers).filter(id => answers[id] === questions.find(q => q.id === id)?.correct_answer).length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <button onClick={() => setSessionStarted(false)} className="min-h-11 text-sm font-medium text-muted-foreground hover:text-foreground">
          End Practice
        </button>
        <button onClick={() => setDiscussOpen(true)} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary">
          Discuss this question
        </button>
        <div className="rounded-full border border-border bg-muted px-3 py-1 text-sm font-bold">
          Score: {correctCount} / {Object.keys(answers).length}
        </div>
        <div className="rounded-full border border-border bg-muted px-3 py-1 text-sm font-bold">
          Q {currentIndex + 1} of {questions.length}
        </div>
      </div>

      <RE1QuestionCard
        question={currentQ}
        selectedAnswer={answers[currentQ.id] || null}
        onSelectAnswer={handleAnswerSelect}
        showFeedback={showFeedback}
      />

      <div className="flex justify-end mt-6">
        {showFeedback && currentIndex < questions.length - 1 && (
          <button 
            onClick={handleNext}
            className="min-h-12 rounded-lg bg-primary px-8 py-3 font-bold text-primary-foreground"
          >
            Next Question
          </button>
        )}
        {showFeedback && currentIndex === questions.length - 1 && (
          <button
            onClick={() => setSessionStarted(false)}
            className="min-h-12 rounded-lg bg-emerald-600 px-8 py-3 font-bold text-white"
          >
            Finish Practice
          </button>
        )}
      </div>
      </div>
      <DiscussPanel
        open={discussOpen}
        onClose={() => setDiscussOpen(false)}
        track="RE1"
        day={DISCUSS_DAY}
        topic={currentQ.topic_tag.replace(/_/g, ' ')}
        questionRef={`RE1 Q${currentIndex + 1}`}
        legislativeRef={currentQ.legislative_ref}
      />
    </div>
  );
};

export default RE1PracticePage;
