import type { Bi } from './types';

/**
 * Small table used by the Data Operations visual. Each operation is computed in JS for the
 * instant table view, and its pandas code is checked against the JS result by scripts/check_python.py.
 */
export type Row = Record<string, string | number | boolean>;

export const students: Row[] = [
  { name: 'Omar', track: 'AI', score: 92 },
  { name: 'Aisha', track: 'AI', score: 88 },
  { name: 'Laila', track: 'Data', score: 71 },
  { name: 'Sara', track: 'Data', score: 79 },
  { name: 'Yousef', track: 'Web', score: 64 },
];
export const mentors: Row[] = [
  { track: 'AI', mentor: 'Dr. Huda' },
  { track: 'Data', mentor: 'Dr. Faisal' },
];

export const setupCode = `import pandas as pd
df = pd.DataFrame({
    "name": ["Omar", "Aisha", "Laila", "Sara", "Yousef"],
    "track": ["AI", "AI", "Data", "Data", "Web"],
    "score": [92, 88, 71, 79, 64],
})
mentors = pd.DataFrame({"track": ["AI", "Data"], "mentor": ["Dr. Huda", "Dr. Faisal"]})`;

export interface DataOp {
  id: string;
  label: Bi;
  explain: Bi;
  pandas: string; // assigns `result`
  plain: string; // plain Python equivalent on a list of dicts named rows
  run: (rows: Row[]) => Row[];
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export const dataOps: DataOp[] = [
  {
    id: 'filter',
    label: { en: 'Filter', ar: 'تصفية' },
    explain: { en: 'Keep only rows where score is at least 75.', ar: 'إبقاء الصفوف التي درجتها 75 فأكثر فقط.' },
    pandas: 'result = df[df["score"] >= 75]',
    plain: 'result = [r for r in rows if r["score"] >= 75]',
    run: (rows) => rows.filter((r) => (r.score as number) >= 75),
  },
  {
    id: 'sort',
    label: { en: 'Sort', ar: 'ترتيب' },
    explain: { en: 'Order rows by score, highest first. A new table is returned.', ar: 'ترتيب الصفوف حسب الدرجة من الأعلى. يُرجَع جدول جديد.' },
    pandas: 'result = df.sort_values("score", ascending=False)',
    plain: 'result = sorted(rows, key=lambda r: r["score"], reverse=True)',
    run: (rows) => [...rows].sort((a, b) => (b.score as number) - (a.score as number)),
  },
  {
    id: 'select',
    label: { en: 'Select columns', ar: 'اختيار أعمدة' },
    explain: { en: 'Keep only the name and score columns.', ar: 'إبقاء عمودي name و score فقط.' },
    pandas: 'result = df[["name", "score"]]',
    plain: 'result = [{"name": r["name"], "score": r["score"]} for r in rows]',
    run: (rows) => rows.map((r) => ({ name: r.name, score: r.score })),
  },
  {
    id: 'transform',
    label: { en: 'Transform', ar: 'تحويل' },
    explain: { en: 'Add a new column: passed is True when score >= 75.', ar: 'إضافة عمود جديد: passed تكون True إذا كانت الدرجة 75 فأكثر.' },
    pandas: 'result = df.assign(passed=df["score"] >= 75)',
    plain: 'result = [{**r, "passed": r["score"] >= 75} for r in rows]',
    run: (rows) => rows.map((r) => ({ ...r, passed: (r.score as number) >= 75 })),
  },
  {
    id: 'group',
    label: { en: 'Group', ar: 'تجميع' },
    explain: { en: 'Average score per track.', ar: 'متوسط الدرجة لكل مسار.' },
    pandas: 'result = df.groupby("track", as_index=False)["score"].mean()',
    plain: 'groups = {}\nfor r in rows:\n    groups.setdefault(r["track"], []).append(r["score"])\nresult = [{"track": t, "score": sum(s) / len(s)} for t, s in groups.items()]',
    run: (rows) => {
      const g = new Map<string, number[]>();
      for (const r of rows) g.set(r.track as string, [...(g.get(r.track as string) ?? []), r.score as number]);
      return [...g.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([track, s]) => ({ track, score: round2(s.reduce((x, y) => x + y, 0) / s.length) }));
    },
  },
  {
    id: 'merge',
    label: { en: 'Merge', ar: 'دمج' },
    explain: { en: 'Join each student with the mentor of their track. "inner" keeps only tracks found in both tables (Web has no mentor).', ar: 'ربط كل طالب بمرشد مساره. "inner" يُبقي فقط المسارات الموجودة في الجدولين (مسار Web بلا مرشد).' },
    pandas: 'result = df.merge(mentors, on="track", how="inner")',
    plain: 'by_track = {m["track"]: m["mentor"] for m in mentors}\nresult = [{**r, "mentor": by_track[r["track"]]} for r in rows if r["track"] in by_track]',
    run: (rows) => rows.filter((r) => mentors.some((m) => m.track === r.track)).map((r) => ({ ...r, mentor: mentors.find((m) => m.track === r.track)!.mentor })),
  },
];
