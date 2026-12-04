// Recommendations derived only from the learner's real recorded performance.
import type { Lesson } from '../data/types';
import type { ProgressState } from './progress';
import { topicStats } from './assessment';

export type Recommendation =
  | { kind: 'review-mistakes'; count: number }
  | { kind: 'revise-topic'; topic: string; lessonId?: string; accuracy: number }
  | { kind: 'practice-topic'; topic: string; reason: 'unpracticed-completed-lesson' }
  | { kind: 'next-lesson'; lessonId: string }
  | { kind: 'take-mock' };

export function recommend(p: ProgressState, lessons: Lesson[], max = 4): Recommendation[] {
  const out: Recommendation[] = [];
  const stats = topicStats(p);
  const open = Object.values(p.wrong).filter((w) => !w.resolved).length;
  if (open > 0) out.push({ kind: 'review-mistakes', count: open });

  const weak = Object.entries(stats)
    .filter(([, s]) => s.status === 'needs-revision')
    .sort((a, b) => a[1].recentAccuracy - b[1].recentAccuracy);
  for (const [topic, s] of weak) {
    out.push({ kind: 'revise-topic', topic, lessonId: lessons.find((l) => l.topics.includes(topic))?.id, accuracy: s.recentAccuracy });
  }

  // Completed lessons whose topics were never practiced
  for (const l of lessons) {
    if (!p.completedLessons[l.id]) continue;
    const t = l.topics.find((tp) => !stats[tp]);
    if (t && !out.some((r) => r.kind === 'practice-topic' && r.topic === t)) out.push({ kind: 'practice-topic', topic: t, reason: 'unpracticed-completed-lesson' });
  }

  const next = lessons.find((l) => !p.completedLessons[l.id]);
  if (next) out.push({ kind: 'next-lesson', lessonId: next.id });

  const doneCount = Object.keys(p.completedLessons).length;
  if (doneCount >= 5 && p.mocks.length === 0) out.push({ kind: 'take-mock' });
  return out.slice(0, max);
}
