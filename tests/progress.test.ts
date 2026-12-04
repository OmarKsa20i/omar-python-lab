import { describe, expect, it } from 'vitest';
import {
  PROGRESS_KEY, completeLesson, createProgressStore, emptyProgress, parseProgress, recordAttempt, recordMock, setMastery,
  type KeyValueStorage,
} from '../src/engine/progress';

function memoryStorage(): KeyValueStorage & { data: Record<string, string> } {
  const data: Record<string, string> = {};
  return { data, getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; }, removeItem: (k) => { delete data[k]; } };
}

describe('progress persistence', () => {
  it('persists and reloads state across store instances', () => {
    const storage = memoryStorage();
    const a = createProgressStore(storage);
    a.update((s) => completeLesson(s, 'm1-intro', 5));
    a.update((s) => recordAttempt(s, { qid: 'q1', topic: 'lists', chosen: 'B', correctAnswer: 'A', mode: 'practice', at: 6 }));
    const b = createProgressStore(storage);
    expect(b.get().completedLessons['m1-intro']).toBe(5);
    expect(b.get().attempts).toHaveLength(1);
    expect(b.get().wrong.q1).toMatchObject({ chosen: 'B', correctAnswer: 'A', topic: 'lists', attempts: 1, resolved: false });
  });

  it('survives corrupt or foreign data', () => {
    expect(parseProgress('{not json')).toEqual(emptyProgress());
    expect(parseProgress(JSON.stringify({ version: 99 }))).toEqual(emptyProgress());
    const partial = parseProgress(JSON.stringify({ version: 1, attempts: 'oops' }));
    expect(partial.attempts).toEqual([]);
    expect(partial.mastery.minAttempts).toBe(5);
  });

  it('does not touch the settings key (language switch keeps progress)', () => {
    const storage = memoryStorage();
    storage.setItem('opl.settings.v1', JSON.stringify({ lang: 'ar' }));
    const s = createProgressStore(storage);
    s.update((p) => completeLesson(p, 'm1-lists'));
    storage.setItem('opl.settings.v1', JSON.stringify({ lang: 'en' }));
    expect(createProgressStore(storage).get().completedLessons['m1-lists']).toBeTruthy();
    expect(Object.keys(storage.data).sort()).toEqual(['opl.settings.v1', PROGRESS_KEY].sort());
  });

  it('tracks wrong answers: attempts, wrongCount and resolution', () => {
    let p = emptyProgress();
    p = recordAttempt(p, { qid: 'q', topic: 't', chosen: 'B', correctAnswer: 'A', mode: 'practice', at: 1 });
    p = recordAttempt(p, { qid: 'q', topic: 't', chosen: 'C', correctAnswer: 'A', mode: 'review', at: 2 });
    expect(p.wrong.q).toMatchObject({ chosen: 'C', attempts: 2, wrongCount: 2, firstAt: 1, lastAt: 2, resolved: false });
    p = recordAttempt(p, { qid: 'q', topic: 't', chosen: 'A', correctAnswer: 'A', mode: 'review', at: 3 });
    expect(p.wrong.q).toMatchObject({ attempts: 3, wrongCount: 2, resolved: true });
  });

  it('completing a lesson twice keeps the first date', () => {
    let p = completeLesson(emptyProgress(), 'x', 1);
    p = completeLesson(p, 'x', 2);
    expect(p.completedLessons.x).toBe(1);
    expect(p.activity).toHaveLength(1);
  });

  it('records mock exams newest first', () => {
    let p = emptyProgress();
    const m = (id: string, at: number) => ({ id, at, durationSec: 1, total: 1, correct: 1, percent: 100, byTopic: {}, questionIds: [], answers: {} });
    p = recordMock(p, m('a', 1));
    p = recordMock(p, m('b', 2));
    expect(p.mocks.map((x) => x.id)).toEqual(['b', 'a']);
  });

  it('clamps mastery settings', () => {
    const p = setMastery(emptyProgress(), { minAttempts: 0, minAccuracy: 2, window: 1 });
    expect(p.mastery).toEqual({ minAttempts: 1, minAccuracy: 1, window: 1 });
  });

  it('import rejects invalid JSON and export round-trips', () => {
    const s = createProgressStore(memoryStorage());
    s.update((p) => completeLesson(p, 'm2-files', 9));
    const json = s.exportJson();
    const t = createProgressStore(memoryStorage());
    expect(t.importJson('nope')).toBe(false);
    expect(t.importJson(json)).toBe(true);
    expect(t.get().completedLessons['m2-files']).toBe(9);
  });
});
