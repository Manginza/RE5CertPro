import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/integrations/firebase/client";
import { WEAK_AREA_THRESHOLD } from "./constants";

export interface MasteryBucket {
  correct: number;
  total: number;
}

export interface ExamMasteryState {
  track: "RE5" | "RE1";
  tasks: Record<string, MasteryBucket>;
  missedIds: string[];
  updatedAt: string;
}

const storageKey = (track: "RE5" | "RE1") => `re5pro-mastery-${track}`;

export function emptyMastery(track: "RE5" | "RE1"): ExamMasteryState {
  return { track, tasks: {}, missedIds: [], updatedAt: new Date().toISOString() };
}

export function loadLocalMastery(track: "RE5" | "RE1"): ExamMasteryState {
  try {
    const raw = localStorage.getItem(storageKey(track));
    if (!raw) return emptyMastery(track);
    const parsed = JSON.parse(raw) as ExamMasteryState;
    return {
      track,
      tasks: parsed.tasks ?? {},
      missedIds: parsed.missedIds ?? [],
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    return emptyMastery(track);
  }
}

export function saveLocalMastery(state: ExamMasteryState): void {
  localStorage.setItem(storageKey(state.track), JSON.stringify(state));
}

export function recordAttempt(
  state: ExamMasteryState,
  key: string,
  questionId: string,
  correct: boolean,
): ExamMasteryState {
  const bucket = state.tasks[key] ?? { correct: 0, total: 0 };
  const missed = new Set(state.missedIds);
  if (correct) missed.delete(questionId);
  else missed.add(questionId);
  return {
    ...state,
    tasks: {
      ...state.tasks,
      [key]: { correct: bucket.correct + (correct ? 1 : 0), total: bucket.total + 1 },
    },
    missedIds: [...missed],
    updatedAt: new Date().toISOString(),
  };
}

export function accuracy(bucket?: MasteryBucket): number {
  if (!bucket || bucket.total === 0) return 0;
  return Math.round((bucket.correct / bucket.total) * 100);
}

export function weakKeys(state: ExamMasteryState, threshold = WEAK_AREA_THRESHOLD): string[] {
  return Object.entries(state.tasks)
    .filter(([, bucket]) => bucket.total >= 3 && accuracy(bucket) < threshold)
    .map(([key]) => key);
}

export async function loadMastery(track: "RE5" | "RE1"): Promise<ExamMasteryState> {
  const local = loadLocalMastery(track);
  const uid = auth.currentUser?.uid;
  if (!uid) return local;
  try {
    const snap = await getDoc(doc(db, "exam_mastery", `${uid}_${track}`));
    if (!snap.exists()) return local;
    const remote = snap.data() as {
      tasks?: ExamMasteryState["tasks"];
      missed_ids?: string[];
      missedIds?: string[];
      updated_at?: string;
      updatedAt?: string;
    };
    const merged: ExamMasteryState = {
      track,
      tasks: { ...local.tasks, ...(remote.tasks ?? {}) },
      missedIds: [...new Set([...(local.missedIds ?? []), ...(remote.missed_ids ?? remote.missedIds ?? [])])],
      updatedAt: remote.updated_at ?? remote.updatedAt ?? local.updatedAt,
    };
    saveLocalMastery(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function persistMastery(state: ExamMasteryState): Promise<void> {
  saveLocalMastery(state);
  const uid = auth.currentUser?.uid;
  if (!uid) return;
  try {
    await setDoc(doc(db, "exam_mastery", `${uid}_${state.track}`), {
      user_id: uid,
      track: state.track,
      tasks: state.tasks,
      missed_ids: state.missedIds,
      updated_at: state.updatedAt,
    });
  } catch {
    // Signed-out or rules/network failure: localStorage already holds the snapshot.
  }
}
