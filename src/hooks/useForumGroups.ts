import { useState, useEffect, useCallback } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db } from '@/integrations/firebase/client';

/**
 * useForumGroups — member-created sub-forums (study groups), track-scoped.
 *
 * Groups let members spin up their own forums, e.g. regional crews ("Soweto",
 * "Pretoria") or topic groups ("FICA deep-dive"). Backed by Firestore
 * collections forum_groups / forum_group_members; falls back to a demo set until
 * those collections hold data.
 *
 * createGroup / toggleJoin do best-effort DB writes (no-op gracefully when the
 * collections or auth aren't available); the caller does optimistic local updates.
 */

export type GroupKind = 'region' | 'topic' | 'general';
export type TrackScope = 'RE1' | 'RE5' | 'both';

export interface ForumGroup {
  id: string;
  name: string;
  slug: string;
  description?: string;
  kind: GroupKind;
  scope: TrackScope;
  members: number;
  joined: boolean;
}

type Source = 'loading' | 'live' | 'demo';

const DEMO_GROUPS: ForumGroup[] = [
  { id: 'g-soweto', name: 'Soweto study crew', slug: 'soweto', kind: 'region', scope: 'both', members: 38, joined: false, description: 'Joburg south-west — weekend meetups & accountability.' },
  { id: 'g-pta', name: 'Pretoria (PTA) KIs', slug: 'pretoria', kind: 'region', scope: 'RE1', members: 21, joined: true, description: 'Key Individuals around Tshwane.' },
  { id: 'g-cpt', name: 'Cape Town reps', slug: 'cape-town', kind: 'region', scope: 'RE5', members: 54, joined: false, description: 'RE5 representatives in the Mother City.' },
  { id: 'g-fica', name: 'FICA deep-dive', slug: 'fica-deep-dive', kind: 'topic', scope: 'both', members: 12, joined: false, description: 'For anyone wrestling with AML / verification.' },
];

export const slugify = (name: string) =>
  name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 48);

const inScope = (scope: TrackScope, track: string) => scope === 'both' || scope === track;

export function useForumGroups(track: string) {
  const [groups, setGroups] = useState<ForumGroup[]>([]);
  const [source, setSource] = useState<Source>('loading');

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setSource('loading');
      try {
        const snap = await getDocs(
          query(
            collection(db, 'forum_groups'),
            where('track_scope', 'in', [track, 'both']),
          ),
        );
        const rows = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
        if (rows.length === 0) {
          if (!cancelled) {
            setGroups(DEMO_GROUPS.filter(g => inScope(g.scope, track)));
            setSource('demo');
          }
          return;
        }

        // Order by created_at ascending (client-side; avoids a composite index).
        rows.sort((a, b) => String(a.created_at ?? '').localeCompare(String(b.created_at ?? '')));

        const mapped: ForumGroup[] = rows.map(g => ({
          id: g.id,
          name: g.name,
          slug: g.slug,
          description: g.description ?? undefined,
          kind: (g.kind as GroupKind) ?? 'general',
          scope: (g.track_scope as TrackScope) ?? 'both',
          members: 0, // live counts need a join to forum_group_members; provisional
          joined: false,
        }));
        if (!cancelled) { setGroups(mapped); setSource('live'); }
      } catch {
        if (!cancelled) {
          setGroups(DEMO_GROUPS.filter(g => inScope(g.scope, track)));
          setSource('demo');
        }
      }
    };

    load();
    return () => { cancelled = true; };
  }, [track]);

  const createGroup = useCallback(
    async (input: { name: string; kind: GroupKind; scope: TrackScope; description?: string }) => {
      const slug = slugify(input.name) || `group-${Date.now()}`;
      try {
        const userId = auth.currentUser?.uid;
        if (userId) {
          await addDoc(collection(db, 'forum_groups'), {
            name: input.name,
            slug,
            description: input.description ?? null,
            kind: input.kind,
            track_scope: input.scope,
            created_by: userId,
            created_at: new Date().toISOString(),
          });
        }
      } catch {
        // best-effort; UI still adds it optimistically
      }
      return slug;
    },
    []
  );

  const toggleJoin = useCallback(async (groupId: string, join: boolean) => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) return false;
      // Membership doc id = `${groupId}_${userId}` so join/leave is idempotent.
      const ref = doc(db, 'forum_group_members', `${groupId}_${userId}`);
      if (join) {
        await setDoc(ref, { group_id: groupId, user_id: userId });
      } else {
        await deleteDoc(ref);
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  return { groups, source, createGroup, toggleJoin };
}
