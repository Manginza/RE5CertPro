import { useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/integrations/firebase/client';
import { RE1Question } from '@/types/re1';

// Firestore can't combine two `in` filters (topic_tag + complexity_level) in one
// query, so we fetch the active question bank once and filter/shuffle client-side.
// The RE1 bank is small enough that this is cheaper than maintaining composite
// indexes, and it matches the client-side-filter pattern used elsewhere.
async function fetchActiveQuestions(): Promise<RE1Question[]> {
  const snap = await getDocs(
    query(collection(db, 're1_questions'), where('is_active', '==', true)),
  );
  return snap.docs.map((d) => ({ ...(d.data() as Omit<RE1Question, 'id'>), id: d.id }));
}

const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => 0.5 - Math.random());

export const useRE1Questions = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPracticeQuestions = async (options: { topics: string[]; levels: number[]; limit?: number }) => {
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
      const shuffled = shuffle(all).slice(0, options.limit || 20);
      return { data: shuffled, error: null };
    } catch (err: any) {
      console.error(err);
      setError(err.message);
      return { data: null, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const fetchMockExamQuestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const all = await fetchActiveQuestions();
      const easy = shuffle(all.filter((q) => [1, 2].includes(q.complexity_level))).slice(0, 80);
      const hard = shuffle(all.filter((q) => [3, 4].includes(q.complexity_level))).slice(0, 80);

      // Try to assemble, if not enough questions just use what we have
      const part1 = easy.slice(0, 18);
      const part2 = hard.slice(0, 44);
      const part3 = easy.slice(18, 36);

      let assembled = [...part1, ...part2, ...part3];

      // Fallback if db lacks questions:
      if (assembled.length === 0) {
        assembled = shuffle([...easy, ...hard]);
      }

      return { data: assembled, error: null };
    } catch (err: any) {
      console.error(err);
      setError(err.message);
      return { data: null, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return { fetchPracticeQuestions, fetchMockExamQuestions, loading, error };
};
