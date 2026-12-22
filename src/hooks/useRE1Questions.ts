import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { RE1Question } from '@/types/re1';

const MOCK_SIZE = 80;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const useRE1Questions = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPracticeQuestions = async (options: { topics: string[], levels: number[], limit?: number }) => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase
        .from('re1_questions')
        .select('*')
        .eq('is_active', true)
        .lt('question_number', 3000);

      if (options.topics.length > 0) {
        query = query.in('topic_tag', options.topics);
      }
      if (options.levels.length > 0) {
        query = query.in('complexity_level', options.levels);
      }

      const { data, error: sbError } = await query;
      if (sbError) throw sbError;

      const shuffled = shuffle((data as RE1Question[]) ?? []);
      return { data: shuffled.slice(0, options.limit || 20), error: null };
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
      const { data, error: sbError } = await supabase
        .from('re1_questions')
        .select('*')
        .eq('is_active', true)
        .lt('question_number', 3000);

      if (sbError) throw sbError;
      const bank = shuffle((data as RE1Question[]) ?? []);
      if (bank.length < MOCK_SIZE) {
        const message = `RE1 mock exam needs ${MOCK_SIZE} practice questions, but only ${bank.length} are available.`;
        setError(message);
        return { data: null, error: message };
      }
      return { data: bank.slice(0, MOCK_SIZE), error: null };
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
