import type { Bi } from './types';

export interface LabExample {
  id: string;
  title: Bi;
  code: string;
  output?: string; // verified by scripts/check_python.py
  error?: string;
  needsPandas?: boolean;
}

export const labExamples: LabExample[] = [
  {
    id: 'names-vs-objects',
    title: { en: 'Names vs objects (aliasing)', ar: 'الأسماء مقابل الكائنات (aliasing)' },
    code: 'a = [1, 2, 3]\nb = a          # b refers to the SAME list\nc = a.copy()   # c is a new list\nb.append(4)\nprint(a)\nprint(c)\nprint(a is b, a is c)',
    output: '[1, 2, 3, 4]\n[1, 2, 3]\nTrue False',
  },
  {
    id: 'list-methods',
    title: { en: 'List methods: mutate vs return', ar: 'دوال القوائم: تعديل مقابل إرجاع' },
    code: 'scores = [88, 92, 75]\nresult = scores.sort()\nprint(result)\nprint(scores)\nnew = sorted([3, 1, 2])\nprint(new)\nlast = scores.pop()\nprint(last, scores)',
    output: 'None\n[75, 88, 92]\n[1, 2, 3]\n92 [75, 88]',
  },
  {
    id: 'function-frames',
    title: { en: 'Function calls and local scope', ar: 'استدعاء الدوال والنطاق المحلي' },
    code: 'def area(w, h):\n    result = w * h\n    return result\n\ndef total_area(rooms):\n    total = 0\n    for w, h in rooms:\n        total += area(w, h)\n    return total\n\nprint(total_area([(3, 4), (2, 5)]))',
    output: '22',
  },
  {
    id: 'recursion',
    title: { en: 'Recursion: factorial', ar: 'التعاود: المضروب' },
    code: 'def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))',
    output: '24',
  },
  {
    id: 'dict-counting',
    title: { en: 'Counting with a dictionary', ar: 'العدّ باستخدام القاموس' },
    code: 'words = ["a", "b", "a", "c", "a"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)',
    output: "{'a': 3, 'b': 1, 'c': 1}",
  },
  {
    id: 'class-objects',
    title: { en: 'Classes, objects and self', ar: 'الأصناف والكائنات و self' },
    code: 'class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n\nacc = Account("Omar")\nacc.deposit(50)\nacc.deposit(25)\nprint(acc.owner, acc.balance)',
    output: 'Omar 75',
  },
  {
    id: 'inheritance',
    title: { en: 'Inheritance and super()', ar: 'الوراثة و super()' },
    code: 'class Person:\n    def __init__(self, name):\n        self.name = name\n\n    def describe(self):\n        return f"{self.name}"\n\nclass Student(Person):\n    def __init__(self, name, major):\n        super().__init__(name)\n        self.major = major\n\n    def describe(self):\n        return f"{self.name} ({self.major})"\n\nfor p in [Person("Laila"), Student("Omar", "AI")]:\n    print(p.describe())',
    output: 'Laila\nOmar (AI)',
  },
  {
    id: 'exceptions',
    title: { en: 'try / except / finally', ar: 'try / except / finally' },
    code: 'def to_number(text):\n    try:\n        return int(text)\n    except ValueError:\n        return float(text)\n    finally:\n        print("checked", text)\n\nprint(to_number("7"))\nprint(to_number("3.5"))',
    output: 'checked 7\n7\nchecked 3.5\n3.5',
  },
  {
    id: 'cleaning',
    title: { en: 'Cleaning messy records', ar: 'تنظيف سجلات غير مرتبة' },
    code: 'raw = ["  Omar,92 ", "aisha,88", "", "LAILA, n/a", "sara,79"]\nclean = []\nfor line in raw:\n    line = line.strip()\n    if not line:\n        continue\n    name, score = [p.strip() for p in line.split(",")]\n    if not score.isdigit():\n        continue\n    clean.append({"name": name.title(), "score": int(score)})\nprint(clean)',
    output: "[{'name': 'Omar', 'score': 92}, {'name': 'Aisha', 'score': 88}, {'name': 'Sara', 'score': 79}]",
  },
  {
    id: 'pandas-basics',
    title: { en: 'pandas: filter, sort, group', ar: 'pandas: تصفية وترتيب وتجميع' },
    needsPandas: true,
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "name": ["Omar", "Aisha", "Laila", "Sara"],\n    "track": ["AI", "AI", "Data", "Data"],\n    "score": [92, 88, 71, 79],\n})\nprint(df[df["score"] > 75].sort_values("score", ascending=False))\nprint(df.groupby("track")["score"].mean())',
    output: '    name track  score\n0   Omar    AI     92\n1  Aisha    AI     88\n3   Sara  Data     79\ntrack\nAI      90.0\nData    75.0\nName: score, dtype: float64',
  },
];
