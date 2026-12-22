import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db } from '@/integrations/firebase/client';

/**
 * useForumRoom — loads the day-anchored "Today's Room" from the forum_* Firestore
 * collections.
 *
 * Returns `posts: null` whenever the room can't be loaded (collections empty,
 * no daily thread, or error) so the caller falls back to its own demo data.
 * Once a daily thread + posts exist in Firestore, the same page renders live
 * with no further changes.
 *
 * Provisional bits (documented so they aren't mistaken for final):
 *  - Author display name needs a join to user_profiles; until then we show a
 *    generic label. Add it when a public display-name column exists.
 *  - Per-post type (eli5 / stuck) is inferred here; the schema models those as
 *    thread types, so a future `post_type` column would make this exact.
 */

export type TrustState = 'unverified' | 'verified' | 'corrected';
export type PostType = 'eli5' | 'stuck' | 'check_in' | 'reply';

export interface ForumPost {
  id: string;
  author: string;
  initials: string;
  type: PostType;
  trust?: TrustState;
  body: string;
  upvotes?: number;
  replies?: number;
  linkedQuestion?: string;
  legislativeRef?: string;
  escalatesInHrs?: number;
  children?: ForumPost[];
}

type Source = 'loading' | 'live' | 'demo';

interface UseForumRoom {
  posts: ForumPost[] | null;
  source: Source;
  loading: boolean;
  error: string | null;
  checkIn: (confidence?: 'low' | 'med' | 'high') => Promise<boolean>;
  upvote: (postId: string) => Promise<boolean>;
}

const initialsFrom = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() ?? '')
    .join('') || '··';

export function useForumRoom(track: string, day: number): UseForumRoom {
  const [posts, setPosts] = useState<ForumPost[] | null>(null);
  const [source, setSource] = useState<Source>('loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setSource('loading');
      setError(null);
      try {
        const threadSnap = await getDocs(
          query(
            collection(db, 'forum_threads'),
            where('track', '==', track),
            where('day', '==', day),
            where('type', '==', 'daily'),
            limit(1),
          ),
        );
        const thread = threadSnap.docs[0];
        if (!thread) {
          if (!cancelled) { setPosts(null); setSource('demo'); }
          return;
        }

        // Equality on thread_id, then filter is_hidden + sort client-side to
        // avoid a composite index.
        const postsSnap = await getDocs(
          query(
            collection(db, 'forum_posts'),
            where('thread_id', '==', thread.id),
          ),
        );
        const rows = postsSnap.docs
          .map(d => ({ id: d.id, ...(d.data() as any) }))
          .filter(r => r.is_hidden !== true)
          .sort((a, b) => String(a.created_at ?? '').localeCompare(String(b.created_at ?? '')));

        if (rows.length === 0) {
          if (!cancelled) { setPosts(null); setSource('demo'); }
          return;
        }

        const byParent = new Map<string, typeof rows>();
        rows.forEach(r => {
          if (r.parent_post_id) {
            const arr = byParent.get(r.parent_post_id) ?? [];
            arr.push(r);
            byParent.set(r.parent_post_id, arr);
          }
        });

        const mapRow = (r: (typeof rows)[number], isChild: boolean): ForumPost => ({
          id: r.id,
          author: 'Member',
          initials: initialsFrom('Member'),
          type: r.is_check_in ? 'check_in' : isChild ? 'reply' : 'eli5',
          trust: (r.trust_state as TrustState) ?? 'unverified',
          body: r.body,
          upvotes: r.upvotes ?? 0,
          children: isChild
            ? undefined
            : (byParent.get(r.id) ?? []).map(c => mapRow(c, true)),
        });

        const mapped = rows
          .filter(r => !r.parent_post_id)
          .map(r => mapRow(r, false));

        if (!cancelled) { setPosts(mapped); setSource('live'); }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load room');
          setPosts(null);
          setSource('demo');
        }
      }
    };

    load();
    return () => { cancelled = true; };
  }, [track, day]);

  // Best-effort writes — no-op gracefully if tables/auth aren't available.
  const checkIn = useCallback(
    async (confidence?: 'low' | 'med' | 'high') => {
      try {
        const userId = auth.currentUser?.uid;
        if (!userId) return false;
        // Doc id = `${userId}_${track}_${day}` → one check-in per user per day.
        await setDoc(
          doc(db, 'forum_check_ins', `${userId}_${track}_${day}`),
          { user_id: userId, track, day, confidence: confidence ?? null },
        );
        return true;
      } catch {
        return false;
      }
    },
    [track, day]
  );

  const upvote = useCallback(async (postId: string) => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return false;
      // Doc id = `${postId}_${userId}` → one vote per user per post.
      await setDoc(
        doc(db, 'forum_post_votes', `${postId}_${userId}`),
        { post_id: postId, user_id: userId, value: 1 },
      );
      return true;
    } catch {
      return false;
    }
  }, []);

  return { posts, source, loading: source === 'loading', error, checkIn, upvote };
}
