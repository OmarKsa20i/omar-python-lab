// Assessment engine: question selection, scoring, performance analysis. Pure functions (unit-tested).
import type { Difficulty, Question, QuestionSource } from '../data/types';
import type { ProgressState } from './progress';

export type Rng = () => number;

/** Small seeded PRNG (mulberry32) so tests are deterministic. */
export function seededRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: T[], rng: Rng): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface SelectOptions {
  count: number;
  topics?: string[]; // empty/undefined = all
  difficulties?: Difficulty[]; // empty/undefined = all
  sources?: QuestionSource[]; // empty/undefined = all
  strategy?: 'balanced' | 'adaptive';
  /** Only questions answered incorrectly and not yet resolved. */
  onlyIncorrect?: boolean;
  exclude?: string[];
  progress?: ProgressState;
  rng?: Rng;
}

export function filterPool(pool: Question[], o: SelectOptions): Question[] {
  return pool.filter(
    (q) =>
      (!o.topics?.length || o.topics.includes(q.topic)) &&
      (!o.difficulties?.length || o.difficulties.includes(q.difficulty)) &&
      (!o.sources?.length || o.sources.includes(q.source)) &&
      (!o.exclude?.length || !o.exclude.includes(q.id)) &&
      (!o.onlyIncorrect || (o.progress?.wrong[q.id] && !o.progress.wrong[q.id].resolved)),
  );
}

/** Per-question priority: lower = asked sooner. Unseen first, then unresolved mistakes, then least-recently seen. */
function priority(q: Question, progress?: ProgressState): number {
  if (!progress) return 0;
  const w = progress.wrong[q.id];
  if (w && !w.resolved) return 1;
  const seen = lastSeen(progress)[q.id];
  if (seen === undefined) return 0;
  return 2 + seen / 1e13; // older attempts come first
}

const lastSeenCache = new WeakMap<ProgressState, Record<string, number>>();
function lastSeen(p: ProgressState): Record<string, number> {
  let m = lastSeenCache.get(p);
  if (!m) {
    m = {};
    for (const a of p.attempts) m[a.qid] = Math.max(m[a.qid] ?? 0, a.at);
    lastSeenCache.set(p, m);
  }
  return m;
}

/**
 * Balanced selection: round-robin across topics so no topic dominates; inside a topic,
 * unseen and previously-wrong questions come first, difficulties are interleaved.
 * Adaptive selection: topics are drawn with weights that grow as accuracy drops.
 */
export function selectQuestions(pool: Question[], o: SelectOptions): Question[] {
  const rng = o.rng ?? Math.random;
  const filtered = filterPool(pool, o);
  const byTopic = new Map<string, Question[]>();
  for (const q of shuffle(filtered, rng)) {
    if (!byTopic.has(q.topic)) byTopic.set(q.topic, []);
    byTopic.get(q.topic)!.push(q);
  }
  const topicOrder = shuffle([...byTopic.keys()], rng);
  topicOrder.forEach((topic, i) => {
    const qs = byTopic.get(topic)!;
    // stable sort by priority (shuffle above randomises ties), then interleave difficulty levels.
    // Each topic starts at a different level so a short mixed set is not all easy questions.
    qs.sort((a, b) => priority(a, o.progress) - priority(b, o.progress));
    byTopic.set(topic, interleaveDifficulty(qs, o.progress, i % 3));
  });
  const queues = topicOrder.map((t) => ({ topic: t, qs: byTopic.get(t)! }));
  const out: Question[] = [];
  const target = Math.min(o.count, filtered.length);

  if (o.strategy === 'adaptive' && o.progress) {
    const stats = topicStats(o.progress);
    const weight = (t: string) => {
      const s = stats[t];
      if (!s || s.attempts === 0) return 1.5;
      return 0.5 + (1 - s.recentAccuracy) * 3;
    };
    while (out.length < target) {
      const live = queues.filter((q) => q.qs.length);
      const total = live.reduce((s, q) => s + weight(q.topic), 0);
      let r = rng() * total;
      let pick = live[live.length - 1];
      for (const q of live) {
        r -= weight(q.topic);
        if (r <= 0) { pick = q; break; }
      }
      out.push(pick.qs.shift()!);
    }
    return out;
  }

  while (out.length < target) {
    for (const q of queues) {
      if (out.length >= target) break;
      const next = q.qs.shift();
      if (next) out.push(next);
    }
  }
  return out;
}

/** Interleave easy/medium/hard inside each priority bucket (unseen, open mistakes, seen) so buckets keep their order. */
function interleaveDifficulty(qs: Question[], progress?: ProgressState, start = 0): Question[] {
  const buckets = new Map<number, Question[]>();
  for (const q of qs) {
    const b = Math.floor(priority(q, progress));
    if (!buckets.has(b)) buckets.set(b, []);
    buckets.get(b)!.push(q);
  }
  const levels: Difficulty[] = ['easy', 'medium', 'hard'];
  const order = [...levels.slice(start), ...levels.slice(0, start)];
  const out: Question[] = [];
  for (const b of [...buckets.keys()].sort((x, y) => x - y)) {
    const byD: Record<Difficulty, Question[]> = { easy: [], medium: [], hard: [] };
    for (const q of buckets.get(b)!) byD[q.difficulty].push(q);
    const size = buckets.get(b)!.length;
    let taken = 0;
    while (taken < size) {
      for (const d of order) {
        const n = byD[d].shift();
        if (n) { out.push(n); taken++; }
      }
    }
  }
  return out;
}

export const isCorrect = (q: Question, chosen: string | null | undefined) => chosen === q.answer;

export interface Breakdown {
  correct: number;
  total: number;
}
export interface ExamResult {
  correct: number;
  total: number;
  answered: number;
  percent: number;
  byTopic: Record<string, Breakdown>;
  byDifficulty: Record<string, Breakdown>;
  bySource: Record<string, Breakdown>;
  incorrect: string[];
  unanswered: string[];
  weakTopics: string[];
  strongTopics: string[];
}

export function scoreExam(questions: Question[], answers: Record<string, string | null | undefined>): ExamResult {
  const add = (rec: Record<string, Breakdown>, k: string, ok: boolean) => {
    rec[k] ??= { correct: 0, total: 0 };
    rec[k].total++;
    if (ok) rec[k].correct++;
  };
  const r: ExamResult = { correct: 0, total: questions.length, answered: 0, percent: 0, byTopic: {}, byDifficulty: {}, bySource: {}, incorrect: [], unanswered: [], weakTopics: [], strongTopics: [] };
  for (const q of questions) {
    const a = answers[q.id];
    const ok = isCorrect(q, a);
    if (a == null) r.unanswered.push(q.id);
    else r.answered++;
    if (ok) r.correct++;
    else if (a != null) r.incorrect.push(q.id);
    add(r.byTopic, q.topic, ok);
    add(r.byDifficulty, q.difficulty, ok);
    add(r.bySource, q.source, ok);
  }
  r.percent = r.total ? Math.round((r.correct / r.total) * 100) : 0;
  for (const [t, b] of Object.entries(r.byTopic)) {
    const acc = b.correct / b.total;
    if (acc < 0.6) r.weakTopics.push(t);
    else if (acc >= 0.8 && b.total >= 2) r.strongTopics.push(t);
  }
  return r;
}

export interface TopicStat {
  attempts: number;
  correct: number;
  accuracy: number;
  recentAccuracy: number; // over the mastery window
  recentCount: number;
  status: 'not-started' | 'practiced' | 'needs-revision' | 'mastered';
  openMistakes: number;
}

export function topicStats(p: ProgressState): Record<string, TopicStat> {
  const by: Record<string, { all: boolean[] }> = {};
  for (const a of [...p.attempts].sort((x, y) => x.at - y.at)) {
    (by[a.topic] ??= { all: [] }).all.push(a.correct);
  }
  const open: Record<string, number> = {};
  for (const w of Object.values(p.wrong)) if (!w.resolved) open[w.topic] = (open[w.topic] ?? 0) + 1;
  const out: Record<string, TopicStat> = {};
  const { minAttempts, minAccuracy, window } = p.mastery;
  const topicsSeen = new Set([...Object.keys(by), ...Object.keys(open)]);
  for (const t of topicsSeen) {
    const all = by[t]?.all ?? [];
    const recent = all.slice(-window);
    const correct = all.filter(Boolean).length;
    const recentAccuracy = recent.length ? recent.filter(Boolean).length / recent.length : 0;
    let status: TopicStat['status'] = all.length ? 'practiced' : 'not-started';
    if (all.length >= minAttempts && recentAccuracy >= minAccuracy && !(open[t] > 0)) status = 'mastered';
    else if ((all.length >= 3 && recentAccuracy < 0.6) || (open[t] ?? 0) >= 2) status = 'needs-revision';
    out[t] = { attempts: all.length, correct, accuracy: all.length ? correct / all.length : 0, recentAccuracy, recentCount: recent.length, status, openMistakes: open[t] ?? 0 };
  }
  return out;
}
