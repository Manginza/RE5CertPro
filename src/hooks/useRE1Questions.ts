import { useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/integrations/firebase/client';
import { RE1Question } from '@/types/re1';
import { re1PracticeBank } from '@/data/re1PracticeBank';
import { assembleRE1Mock, assembleWeakDrill, excludeRE1Unseen } from '@/lib/exam/assemble';
import { shuffleRE1Question } from '@/lib/exam/shuffle';
import { createAttemptSeed } from '@/lib/exam/rng';
import { loadMastery, weakKeys } from '@/lib/exam/mastery';

async function fetchActiveQuestions(): Promise<RE1Question[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 're1_questions'), where('is_active', '==', true)),
    );
    const remote = snap.docs.map((d) => ({ ...(d.data() as Omit<RE1Question, 'id'>), id: d.id }));
    if (remote.length > 0) return excludeRE1Unseen(remote);
  } catch (err) {
    console.error(err);
  }
  return excludeRE1Unseen(re1PracticeBank);
}

function prepareAttempt(questions: RE1Question[], attemptSeed: string): RE1Question[] {
  return questions.map((q) => shuffleRE1Question(q, attemptSeed));
}

export const useRE1Questions = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPracticeQuestions = async (options: {
    topics: string[];
    levels: number[];
    limit?: number;
    weakDrill?: boolean;
  }) => {
    setLoading(true);
    setError(null);
    try {
      let all = await fetchActiveQuestions();
      if (options.topics.length > 0) {
        all = all.filter((q) => options.topics.includes(q.topic_tag));
      }
      if (options.levels.length > 0) {
        all = all.filter((q) => options.levels.includes(q.complexity_level));
      }
      const attemptSeed = createAttemptSeed('re1-practice');
      let selected = all;
      if (options.weakDrill) {
        const mastery = await loadMastery('RE1');
        selected = assembleWeakDrill(all, {
          missedIds: new Set(mastery.missedIds),
          weakKeys: new Set(weakKeys(mastery)),
          getId: (q) => q.id,
          getKey: (q) => q.topic_tag,
          limit: options.limit || 20,
          attemptSeed,
        });
      } else {
        selected = [...all].sort(() => 0.5 - Math.random()).slice(0, options.limit || 20);
      }
      return { data: prepareAttempt(selected, attemptSeed), error: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to load questions';
      console.error(err);
      setError(message);
      return { data: null, error: message };
    } finally {
      setLoading(false);
    }
  };

  const fetchMockExamQuestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const all = await fetchActiveQuestions();
      if (all.length < 80) {
        const message = `RE1 mock exam needs 80 practice questions, but only ${all.length} are available.`;
        setError(message);
        return { data: null, error: message };
      }
      const attemptSeed = createAttemptSeed('re1-mock');
      const assembled = assembleRE1Mock(all, attemptSeed);
      return { data: prepareAttempt(assembled, attemptSeed), error: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to load mock exam';
      console.error(err);
      setError(message);
      return { data: null, error: message };
    } finally {
      setLoading(false);
    }
  };

  return { fetchPracticeQuestions, fetchMockExamQuestions, loading, error };
};
