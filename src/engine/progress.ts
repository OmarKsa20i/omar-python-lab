// Progress persistence (localStorage). Pure reducers + a small store, unit-tested with an in-memory storage.
// Settings (language, theme) are stored under a separate key, so switching language never touches progress.

export const PROGRESS_KEY = 'opl.progress.v1';
export const SETTINGS_KEY = 'opl.settings.v1';

export type AttemptMode = 'practice' | 'mock' | 'lesson' | 'review';

export interface Attempt {
  qid: string;
  topic: string;
  chosen: string;
  correct: boolean;
  at: number;
  mode: AttemptMode;
}

export interface WrongEntry {
  qid: string;
  topic: string;
  chosen: string; // last wrong choice
  correctAnswer: string;
  firstAt: number;
  lastAt: number;
  attempts: number; // all attempts on this question since it was first missed
  wrongCount: number;
  resolved: boolean; // answered correctly in review after being missed
}

export interface MockResult {
  id: string;
  at: number;
  durationSec: number;
  total: number;
  correct: number;
  percent: number;
  byTopic: Record<string, { correct: number; total: number }>;
  questionIds: string[];
  answers: Record<string, string | null>;
}

export interface Activity {
  at: number;
  kind: 'lesson' | 'practice' | 'mock' | 'exercise' | 'review';
  ref: string; // lesson id / question id / mock id / exercise id
  ok?: boolean;
}

export interface MasteryCriteria {
  minAttempts: number;
  minAccuracy: number; // 0..1
  window: number; // last N attempts considered
}

export interface ProgressState {
  version: 1;
  completedLessons: Record<string, number>;
  attempts: Attempt[];
  wrong: Record<string, WrongEntry>;
  mocks: MockResult[];
  exercisesPassed: Record<string, number>;
  activity: Activity[];
  mastery: MasteryCriteria;
}

export const DEFAULT_MASTERY: MasteryCriteria = { minAttempts: 5, minAccuracy: 0.8, window: 10 };
const MAX_ATTEMPTS = 3000;
const MAX_ACTIVITY = 200;

export function emptyProgress(): ProgressState {
  return { version: 1, completedLessons: {}, attempts: [], wrong: {}, mocks: [], exercisesPassed: {}, activity: [], mastery: { ...DEFAULT_MASTERY } };
}

/** Parse stored JSON defensively: unknown/corrupt data falls back to an empty state instead of crashing. */
export function parseProgress(raw: string | null): ProgressState {
  if (!raw) return emptyProgress();
  try {
    const d = JSON.parse(raw);
    if (!d || d.version !== 1) return emptyProgress();
    const base = emptyProgress();
    return {
      version: 1,
      completedLessons: typeof d.completedLessons === 'object' && d.completedLessons ? d.completedLessons : base.completedLessons,
      attempts: Array.isArray(d.attempts) ? d.attempts : [],
      wrong: typeof d.wrong === 'object' && d.wrong ? d.wrong : {},
      mocks: Array.isArray(d.mocks) ? d.mocks : [],
      exercisesPassed: typeof d.exercisesPassed === 'object' && d.exercisesPassed ? d.exercisesPassed : {},
      activity: Array.isArray(d.activity) ? d.activity : [],
      mastery: { ...DEFAULT_MASTERY, ...(d.mastery ?? {}) },
    };
  } catch {
    return emptyProgress();
  }
}

const pushActivity = (s: ProgressState, a: Activity): Activity[] => [a, ...s.activity].slice(0, MAX_ACTIVITY);

// ── reducers (return new state) ──

export function recordAttempt(
  s: ProgressState,
  a: { qid: string; topic: string; chosen: string; correctAnswer: string; mode: AttemptMode; at?: number },
): ProgressState {
  const at = a.at ?? Date.now();
  const correct = a.chosen === a.correctAnswer;
  const attempt: Attempt = { qid: a.qid, topic: a.topic, chosen: a.chosen, correct, at, mode: a.mode };
  const wrong = { ...s.wrong };
  const prev = wrong[a.qid];
  if (!correct) {
    wrong[a.qid] = {
      qid: a.qid, topic: a.topic, chosen: a.chosen, correctAnswer: a.correctAnswer,
      firstAt: prev?.firstAt ?? at, lastAt: at,
      attempts: (prev?.attempts ?? 0) + 1, wrongCount: (prev?.wrongCount ?? 0) + 1, resolved: false,
    };
  } else if (prev) {
    // A correct answer on a previously-missed question counts as resolving it.
    wrong[a.qid] = { ...prev, attempts: prev.attempts + 1, lastAt: at, resolved: true };
  }
  return {
    ...s,
    attempts: [...s.attempts, attempt].slice(-MAX_ATTEMPTS),
    wrong,
    activity: a.mode === 'mock' ? s.activity : pushActivity(s, { at, kind: a.mode === 'review' ? 'review' : 'practice', ref: a.qid, ok: correct }),
  };
}

export function completeLesson(s: ProgressState, lessonId: string, at = Date.now()): ProgressState {
  if (s.completedLessons[lessonId]) return s;
  return { ...s, completedLessons: { ...s.completedLessons, [lessonId]: at }, activity: pushActivity(s, { at, kind: 'lesson', ref: lessonId }) };
}

export function uncompleteLesson(s: ProgressState, lessonId: string): ProgressState {
  const c = { ...s.completedLessons };
  delete c[lessonId];
  return { ...s, completedLessons: c };
}

export function recordMock(s: ProgressState, m: MockResult): ProgressState {
  return { ...s, mocks: [m, ...s.mocks].slice(0, 50), activity: pushActivity(s, { at: m.at, kind: 'mock', ref: m.id, ok: m.percent >= 60 }) };
}

export function recordExercise(s: ProgressState, exerciseId: string, at = Date.now()): ProgressState {
  return { ...s, exercisesPassed: { ...s.exercisesPassed, [exerciseId]: s.exercisesPassed[exerciseId] ?? at }, activity: pushActivity(s, { at, kind: 'exercise', ref: exerciseId, ok: true }) };
}

export function setMastery(s: ProgressState, m: Partial<MasteryCriteria>): ProgressState {
  const next = { ...s.mastery, ...m };
  next.minAttempts = Math.max(1, Math.min(50, Math.round(next.minAttempts)));
  next.minAccuracy = Math.max(0.1, Math.min(1, next.minAccuracy));
  next.window = Math.max(next.minAttempts, Math.min(100, Math.round(next.window)));
  return { ...s, mastery: next };
}

// ── store ──

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function createProgressStore(storage: KeyValueStorage) {
  let state = parseProgress(storage.getItem(PROGRESS_KEY));
  const listeners = new Set<() => void>();
  const set = (next: ProgressState) => {
    state = next;
    try {
      storage.setItem(PROGRESS_KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable: keep in memory */
    }
    listeners.forEach((l) => l());
  };
  return {
    get: () => state,
    subscribe(l: () => void) {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    update(fn: (s: ProgressState) => ProgressState) {
      set(fn(state));
    },
    reset() {
      set(emptyProgress());
    },
    exportJson: () => JSON.stringify(state, null, 2),
    importJson(raw: string): boolean {
      try {
        if (JSON.parse(raw)?.version !== 1) return false;
      } catch {
        return false;
      }
      set(parseProgress(raw));
      return true;
    },
    /** Re-read storage (e.g. another tab changed it). */
    reload() {
      state = parseProgress(storage.getItem(PROGRESS_KEY));
      listeners.forEach((l) => l());
    },
  };
}

export type ProgressStore = ReturnType<typeof createProgressStore>;
