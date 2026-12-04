import { describe, expect, it } from 'vitest';
import { allQuestions } from '../src/data/questions';
import { lessons } from '../src/data/lessons';
import { scoreExam, seededRng, selectQuestions, topicStats, filterPool } from '../src/engine/assessment';
import { emptyProgress, recordAttempt } from '../src/engine/progress';
import { recommend } from '../src/engine/recommend';

describe('selectQuestions', () => {
  it('returns the requested count with no duplicates', () => {
    const qs = selectQuestions(allQuestions, { count: 30, rng: seededRng(1) });
    expect(qs).toHaveLength(30);
    expect(new Set(qs.map((q) => q.id)).size).toBe(30);
  });

  it('never returns more than the filtered pool', () => {
    const qs = selectQuestions(allQuestions, { count: 999, topics: ['sets'], rng: seededRng(2) });
    expect(qs.length).toBe(allQuestions.filter((q) => q.topic === 'sets').length);
  });

  it('balances topics: no topic gets more than its fair share + 1 in a mixed set', () => {
    const qs = selectQuestions(allQuestions, { count: 46, rng: seededRng(3) });
    const counts: Record<string, number> = {};
    for (const q of qs) counts[q.topic] = (counts[q.topic] ?? 0) + 1;
    const topicCount = new Set(allQuestions.map((q) => q.topic)).size;
    const fair = Math.ceil(46 / topicCount);
    for (const c of Object.values(counts)) expect(c).toBeLessThanOrEqual(fair);
    expect(Object.keys(counts).length).toBe(topicCount);
  });

  it('mixes difficulty levels in a short mixed set (not all easy)', () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const qs = selectQuestions(allQuestions, { count: 12, rng: seededRng(seed) });
      const easy = qs.filter((q) => q.difficulty === 'easy').length;
      expect(easy).toBeLessThanOrEqual(8);
      expect(qs.some((q) => q.difficulty !== 'easy')).toBe(true);
    }
  });

  it('respects difficulty and source filters', () => {
    const qs = selectQuestions(allQuestions, { count: 20, difficulties: ['hard'], sources: ['CHALLENGE'], rng: seededRng(4) });
    expect(qs.length).toBeGreaterThan(0);
    for (const q of qs) {
      expect(q.difficulty).toBe('hard');
      expect(q.source).toBe('CHALLENGE');
    }
  });

  it('puts unseen questions before already-answered ones', () => {
    const lists = allQuestions.filter((q) => q.topic === 'lists');
    let p = emptyProgress();
    // answer all but one list question correctly
    for (const q of lists.slice(1)) p = recordAttempt(p, { qid: q.id, topic: q.topic, chosen: q.answer, correctAnswer: q.answer, mode: 'practice', at: 1000 });
    const first = selectQuestions(allQuestions, { count: 1, topics: ['lists'], progress: p, rng: seededRng(5) })[0];
    expect(first.id).toBe(lists[0].id);
  });

  it('onlyIncorrect returns unresolved mistakes only', () => {
    const [a, b] = allQuestions;
    let p = emptyProgress();
    p = recordAttempt(p, { qid: a.id, topic: a.topic, chosen: 'X', correctAnswer: a.answer, mode: 'practice' });
    p = recordAttempt(p, { qid: b.id, topic: b.topic, chosen: 'X', correctAnswer: b.answer, mode: 'practice' });
    p = recordAttempt(p, { qid: b.id, topic: b.topic, chosen: b.answer, correctAnswer: b.answer, mode: 'review' });
    expect(filterPool(allQuestions, { count: 10, onlyIncorrect: true, progress: p }).map((q) => q.id)).toEqual([a.id]);
  });

  it('adaptive strategy favours weak topics', () => {
    let p = emptyProgress();
    const sets = allQuestions.filter((q) => q.topic === 'sets');
    const loops = allQuestions.filter((q) => q.topic === 'loops');
    for (let i = 0; i < 6; i++) {
      p = recordAttempt(p, { qid: sets[i % sets.length].id, topic: 'sets', chosen: 'X', correctAnswer: 'A', mode: 'practice', at: i });
      p = recordAttempt(p, { qid: loops[i].id, topic: 'loops', chosen: loops[i].answer, correctAnswer: loops[i].answer, mode: 'practice', at: i });
    }
    let setsPicked = 0, loopsPicked = 0;
    for (let seed = 0; seed < 40; seed++) {
      const qs = selectQuestions(allQuestions, { count: 4, topics: ['sets', 'loops'], strategy: 'adaptive', progress: p, rng: seededRng(seed) });
      setsPicked += qs.filter((q) => q.topic === 'sets').length;
      loopsPicked += qs.filter((q) => q.topic === 'loops').length;
    }
    expect(setsPicked).toBeGreaterThan(loopsPicked);
  });
});

describe('scoreExam', () => {
  it('scores correct, incorrect and unanswered separately', () => {
    const qs = allQuestions.slice(0, 4);
    const wrongChoice = (q: (typeof qs)[number]) => q.choices.find((c) => c.id !== q.answer)!.id;
    const r = scoreExam(qs, { [qs[0].id]: qs[0].answer, [qs[1].id]: qs[1].answer, [qs[2].id]: wrongChoice(qs[2]) });
    expect(r.correct).toBe(2);
    expect(r.total).toBe(4);
    expect(r.answered).toBe(3);
    expect(r.percent).toBe(50);
    expect(r.incorrect).toEqual([qs[2].id]);
    expect(r.unanswered).toEqual([qs[3].id]);
    const topicTotal = Object.values(r.byTopic).reduce((s, b) => s + b.total, 0);
    expect(topicTotal).toBe(4);
  });

  it('handles an empty exam', () => {
    expect(scoreExam([], {}).percent).toBe(0);
  });
});

describe('mastery', () => {
  it('distinguishes practiced, needs-revision and mastered', () => {
    let p = emptyProgress();
    const add = (topic: string, ok: boolean, i: number) =>
      (p = recordAttempt(p, { qid: `${topic}-${i}`, topic, chosen: ok ? 'A' : 'B', correctAnswer: 'A', mode: 'practice', at: i }));
    add('strings', true, 1);
    for (let i = 0; i < 6; i++) add('lists', true, 10 + i);
    for (let i = 0; i < 4; i++) add('sets', false, 20 + i);
    const s = topicStats(p);
    expect(s.strings.status).toBe('practiced');
    expect(s.lists.status).toBe('mastered');
    expect(s.sets.status).toBe('needs-revision');
  });

  it('uses configurable criteria', () => {
    let p = emptyProgress();
    p = { ...p, mastery: { minAttempts: 2, minAccuracy: 0.5, window: 4 } };
    p = recordAttempt(p, { qid: 'a', topic: 'loops', chosen: 'A', correctAnswer: 'A', mode: 'practice', at: 1 });
    p = recordAttempt(p, { qid: 'b', topic: 'loops', chosen: 'A', correctAnswer: 'A', mode: 'practice', at: 2 });
    expect(topicStats(p).loops.status).toBe('mastered');
  });
});

describe('recommend', () => {
  it('starts with the first lesson for a new learner', () => {
    expect(recommend(emptyProgress(), lessons)[0]).toEqual({ kind: 'next-lesson', lessonId: lessons[0].id });
  });
  it('suggests reviewing mistakes when there are open ones', () => {
    const q = allQuestions[0];
    const p = recordAttempt(emptyProgress(), { qid: q.id, topic: q.topic, chosen: 'X', correctAnswer: q.answer, mode: 'practice' });
    expect(recommend(p, lessons)[0]).toEqual({ kind: 'review-mistakes', count: 1 });
  });
});
