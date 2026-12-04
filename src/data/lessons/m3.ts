import type { Lesson } from '../types';

export const m3Lessons: Lesson[] = [
  {
    id: 'm3-structures', moduleId: 'm3', minutes: 10, topics: ['processing'],
    title: { en: 'Choosing Data Structures', ar: 'اختيار هياكل البيانات' },
    intro: {
      en: 'Before processing data, choose a shape for it. The right structure makes the code short and fast; the wrong one makes everything harder.',
      ar: 'قبل معالجة البيانات اختر شكلها. الهيكل المناسب يجعل الكود قصيرًا وسريعًا، والخاطئ يصعّب كل شيء.',
    },
    objectives: [
      { en: 'Pick list, tuple, set or dict for a task.', ar: 'اختيار list أو tuple أو set أو dict للمهمة.' },
      { en: 'Represent records as dicts or tuples.', ar: 'تمثيل السجلات كقواميس أو tuples.' },
    ],
    sections: [
      {
        heading: { en: 'Which structure?', ar: 'أي هيكل؟' },
        body: {
          en: '**list** – ordered, changeable sequence (scores in order).\n\n**tuple** – fixed, ordered group (a coordinate, a database row). Immutable, so it can be a dict key.\n\n**set** – unique values, fast `in` (seen emails).\n\n**dict** – look up by key (student → grade).',
          ar: '**list** – متسلسلة مرتبة قابلة للتغيير (درجات بالترتيب).\n\n**tuple** – مجموعة ثابتة مرتبة (إحداثية، صف من قاعدة بيانات). غير قابلة للتغيير لذا تصلح مفتاحًا في القاموس.\n\n**set** – قيم فريدة و `in` سريعة (بريد تمت رؤيته).\n\n**dict** – بحث بالمفتاح (طالب ← درجة).',
        },
        code: 'point = (24.7, 46.7)            # tuple: fixed pair\nseen = {"a@x.com"}               # set: fast membership\ngrades = {"Omar": 92}            # dict: lookup by key\nscores = [92, 88, 71]            # list: ordered values\nlocations = {point: "Riyadh"}   # tuples can be keys\nprint("a@x.com" in seen, grades["Omar"], locations[(24.7, 46.7)])',
        output: 'True 92 Riyadh',
      },
      {
        heading: { en: 'Records', ar: 'السجلات' },
        body: {
          en: 'A list of dicts is readable and flexible: each record names its fields. This is also exactly the shape pandas can turn into a table.',
          ar: 'قائمة القواميس مقروءة ومرنة: كل سجل يسمّي حقوله. وهذا بالضبط الشكل الذي يحوّله pandas إلى جدول.',
        },
        code: 'records = [\n    {"name": "Omar", "track": "AI", "score": 92},\n    {"name": "Laila", "track": "Data", "score": 71},\n]\nprint([r["name"] for r in records if r["track"] == "AI"])',
        output: "['Omar']",
      },
    ],
    mistakes: [
      { text: { en: 'Searching a long list with "in" repeatedly — convert it to a set first.', ar: 'البحث المتكرر في قائمة طويلة بـ "in" — حوّلها إلى set أولًا.' } },
      { text: { en: 'Using parallel lists (names[i], scores[i]) instead of one list of records.', ar: 'استخدام قوائم متوازية (names[i] و scores[i]) بدل قائمة سجلات واحدة.' } },
    ],
    checks: ['op-set-03', 'op-proc-01', 'op-proc-05'],
    summary: [
      { en: 'list = ordered, tuple = fixed, set = unique, dict = lookup.', ar: 'list مرتبة، tuple ثابتة، set فريدة، dict للبحث.' },
      { en: 'A list of dicts is the natural shape for records.', ar: 'قائمة القواميس الشكل الطبيعي للسجلات.' },
    ],
    related: ['m3-processing', 'm1-dicts'],
  },
  {
    id: 'm3-processing', moduleId: 'm3', minutes: 16, topics: ['processing'],
    title: { en: 'Processing & Cleaning Data', ar: 'معالجة البيانات وتنظيفها' },
    intro: {
      en: 'Real data is messy: extra spaces, inconsistent case, empty rows, values that are not numbers. Cleaning turns it into something you can trust.',
      ar: 'البيانات الحقيقية غير مرتبة: مسافات زائدة، حالة أحرف غير متسقة، صفوف فارغة، وقيم ليست أرقامًا. التنظيف يحوّلها إلى بيانات يمكن الوثوق بها.',
    },
    objectives: [
      { en: 'Strip, normalise and convert values.', ar: 'تنظيف القيم وتوحيدها وتحويلها.' },
      { en: 'Filter, sort, transform and group records.', ar: 'تصفية السجلات وترتيبها وتحويلها وتجميعها.' },
    ],
    sections: [
      {
        heading: { en: 'A cleaning loop', ar: 'حلقة تنظيف' },
        body: {
          en: 'Clean each value step by step: strip spaces, skip empty lines, normalise case, validate before converting.',
          ar: 'نظّف كل قيمة خطوة بخطوة: احذف المسافات، تخطَّ الأسطر الفارغة، وحّد حالة الأحرف، وتحقق قبل التحويل.',
        },
        code: 'raw = ["  Omar,92 ", "aisha,88", "", "LAILA, n/a", "sara,79"]\nclean = []\nfor line in raw:\n    line = line.strip()\n    if not line:\n        continue\n    name, score = [p.strip() for p in line.split(",")]\n    if not score.isdigit():\n        continue\n    clean.append({"name": name.title(), "score": int(score)})\nprint(clean)',
        output: "[{'name': 'Omar', 'score': 92}, {'name': 'Aisha', 'score': 88}, {'name': 'Sara', 'score': 79}]",
      },
      {
        heading: { en: 'Filter, sort, transform, group', ar: 'تصفية، ترتيب، تحويل، تجميع' },
        body: {
          en: 'These four operations cover most processing. The interactive table below lets you apply each one and see the rows change, with the equivalent Python.',
          ar: 'هذه العمليات الأربع تغطي معظم المعالجة. الجدول التفاعلي التالي يتيح لك تطبيق كل عملية ورؤية الصفوف تتغير، مع كود Python المكافئ.',
        },
        code: 'rows = [\n    {"name": "Omar", "track": "AI", "score": 92},\n    {"name": "Aisha", "track": "AI", "score": 88},\n    {"name": "Laila", "track": "Data", "score": 71},\n]\npassed = [r for r in rows if r["score"] >= 75]\nranked = sorted(rows, key=lambda r: r["score"], reverse=True)\nnames = [r["name"].upper() for r in rows]\nby_track = {}\nfor r in rows:\n    by_track.setdefault(r["track"], []).append(r["name"])\nprint(len(passed), ranked[0]["name"], names, by_track)',
        output: "2 Omar ['OMAR', 'AISHA', 'LAILA'] {'AI': ['Omar', 'Aisha'], 'Data': ['Laila']}",
        visual: 'data-ops',
      },
    ],
    mistakes: [
      { text: { en: 'Converting before validating: int("n/a") crashes the whole loop.', ar: 'التحويل قبل التحقق: int("n/a") يوقف الحلقة كلها.' } },
      { text: { en: 'Forgetting that "Omar" and "omar" are different strings.', ar: 'نسيان أن "Omar" و "omar" نصان مختلفان.' } },
    ],
    checks: ['op-proc-02', 'op-proc-03', 'op-proc-04', 'op-proc-05'],
    summary: [
      { en: 'strip → skip empties → normalise → validate → convert.', ar: 'حذف المسافات ← تخطي الفارغ ← التوحيد ← التحقق ← التحويل.' },
      { en: 'Filter, sort, transform and group cover most processing.', ar: 'التصفية والترتيب والتحويل والتجميع تغطي معظم المعالجة.' },
    ],
    related: ['m3-structures', 'm3-pandas'],
    exercise: {
      id: 'ex-clean-names',
      prompt: { en: 'Write clean_names(names) that strips spaces, drops empty strings, title-cases each name and removes duplicates, keeping first-seen order.', ar: 'اكتب الدالة clean_names(names) التي تحذف المسافات، وتستبعد النصوص الفارغة، وتجعل أول حرف كبيرًا، وتحذف التكرار مع الحفاظ على ترتيب الظهور الأول.' },
      starter: 'def clean_names(names):\n    result = []\n    return result\n',
      tests: 'assert clean_names([" omar", "AISHA ", "", "Omar"]) == ["Omar", "Aisha"]\nassert clean_names([]) == []',
      solution: 'def clean_names(names):\n    result = []\n    seen = set()\n    for n in names:\n        n = n.strip().title()\n        if n and n not in seen:\n            seen.add(n)\n            result.append(n)\n    return result\n',
      hint: { en: 'Use a set to remember names you already added.', ar: 'استخدم set لتذكّر الأسماء التي أضفتها.' },
    },
  },
  {
    id: 'm3-tabular', moduleId: 'm3', minutes: 12, topics: ['processing', 'files'],
    title: { en: 'Tabular Data & CSV', ar: 'البيانات الجدولية و CSV' },
    intro: {
      en: 'Most datasets are tables: rows are records, columns are fields. CSV (comma-separated values) is the simplest file format for tables.',
      ar: 'معظم مجموعات البيانات جداول: الصفوف سجلات والأعمدة حقول. وملفات CSV (قيم مفصولة بفواصل) أبسط صيغة للجداول.',
    },
    objectives: [
      { en: 'Read CSV with the csv module.', ar: 'قراءة CSV باستخدام وحدة csv.' },
      { en: 'Convert CSV strings into numbers.', ar: 'تحويل نصوص CSV إلى أرقام.' },
    ],
    sections: [
      {
        heading: { en: 'csv.DictReader', ar: 'csv.DictReader' },
        body: {
          en: '`DictReader` uses the header row as keys, giving one dict per row. Every value is a STRING — convert numbers yourself.',
          ar: '`DictReader` تستخدم صف العناوين كمفاتيح وتعطي قاموسًا لكل صف. كل قيمة نص — حوّل الأرقام بنفسك.',
        },
        code: 'import csv\n\nwith open("scores.csv", "w", newline="") as f:\n    f.write("name,score\\nOmar,92\\nAisha,88\\n")\n\nwith open("scores.csv", newline="") as f:\n    rows = list(csv.DictReader(f))\nprint(rows[0])\nprint(sum(int(r["score"]) for r in rows))',
        output: "{'name': 'Omar', 'score': '92'}\n180",
      },
      {
        heading: { en: 'Writing CSV', ar: 'كتابة CSV' },
        body: {
          en: '`csv.DictWriter` writes dicts back as rows. Open the file with `newline=""` to avoid blank lines on Windows.',
          ar: '`csv.DictWriter` تكتب القواميس كصفوف. افتح الملف مع `newline=""` لتجنب أسطر فارغة في Windows.',
        },
        code: 'import csv\nrows = [{"name": "Omar", "passed": True}, {"name": "Laila", "passed": False}]\nwith open("out.csv", "w", newline="") as f:\n    writer = csv.DictWriter(f, fieldnames=["name", "passed"])\n    writer.writeheader()\n    writer.writerows(rows)\nwith open("out.csv") as f:\n    print(f.read().strip())',
        output: 'name,passed\nOmar,True\nLaila,False',
      },
    ],
    mistakes: [
      { text: { en: 'Summing CSV values without int(): "92" + "88" is "9288".', ar: 'جمع قيم CSV دون int(): "92" + "88" تعطي "9288".' } },
      { text: { en: 'Splitting lines by "," by hand breaks on quoted values like "Riyadh, KSA" — use the csv module.', ar: 'تقسيم الأسطر يدويًا بـ "," يفشل مع القيم المقتبسة مثل "Riyadh, KSA" — استخدم وحدة csv.' } },
    ],
    checks: ['ch-proc-01', 'op-file-05'],
    summary: [
      { en: 'CSV values come in as strings.', ar: 'قيم CSV تُقرأ كنصوص.' },
      { en: 'DictReader/DictWriter map rows to dicts.', ar: 'DictReader و DictWriter تحوّل الصفوف إلى قواميس.' },
    ],
    related: ['m2-files', 'm3-pandas'],
  },
  {
    id: 'm3-pandas', moduleId: 'm3', minutes: 18, topics: ['pandas'],
    title: { en: 'Basic pandas', ar: 'أساسيات pandas' },
    intro: {
      en: 'pandas gives you the DataFrame: a table with named columns and fast operations. Everything you did by hand with lists of dicts becomes one line.',
      ar: 'pandas توفر الـ DataFrame: جدول بأعمدة مسماة وعمليات سريعة. كل ما فعلته يدويًا بقوائم القواميس يصبح سطرًا واحدًا.',
    },
    objectives: [
      { en: 'Create a DataFrame and inspect it.', ar: 'إنشاء DataFrame وفحصه.' },
      { en: 'Select, filter, sort and group.', ar: 'الاختيار والتصفية والترتيب والتجميع.' },
      { en: 'Handle missing values.', ar: 'التعامل مع القيم المفقودة.' },
    ],
    sections: [
      {
        heading: { en: 'DataFrame and Series', ar: 'DataFrame و Series' },
        body: {
          en: 'A DataFrame is a table; one column is a Series. `df.shape` is (rows, columns). `df["col"]` gives a Series; `df[["col"]]` gives a DataFrame. The Lab can run pandas too (it loads the first time, so it takes a moment).',
          ar: 'الـ DataFrame جدول، والعمود الواحد Series. و `df.shape` تعني (الصفوف، الأعمدة). `df["col"]` تعطي Series، و `df[["col"]]` تعطي DataFrame. المختبر يشغّل pandas أيضًا (يُحمَّل أول مرة لذا يأخذ لحظة).',
        },
        code: 'import pandas as pd\ndf = pd.DataFrame({\n    "name": ["Omar", "Aisha", "Laila", "Sara"],\n    "track": ["AI", "AI", "Data", "Data"],\n    "score": [92, 88, 71, 79],\n})\nprint(df.shape)\nprint(df["score"].max(), type(df["score"]).__name__)',
        output: '(4, 3)\n92 Series',
      },
      {
        heading: { en: 'Filter, sort, group', ar: 'تصفية، ترتيب، تجميع' },
        body: {
          en: 'A condition on a column gives a boolean mask; `df[mask]` keeps matching rows. `sort_values` and `groupby` return NEW objects — assign the result.',
          ar: 'الشرط على عمود يعطي قناعًا منطقيًا، و `df[mask]` تبقي الصفوف المطابقة. `sort_values` و `groupby` ترجعان كائنات جديدة — أسند النتيجة.',
        },
        code: 'import pandas as pd\ndf = pd.DataFrame({\n    "name": ["Omar", "Aisha", "Laila", "Sara"],\n    "track": ["AI", "AI", "Data", "Data"],\n    "score": [92, 88, 71, 79],\n})\nprint(df[df["score"] > 75].sort_values("score", ascending=False))\nprint(df.groupby("track")["score"].mean())',
        output: '    name track  score\n0   Omar    AI     92\n1  Aisha    AI     88\n3   Sara  Data     79\ntrack\nAI      90.0\nData    75.0\nName: score, dtype: float64',
      },
      {
        heading: { en: 'Missing values and new columns', ar: 'القيم المفقودة والأعمدة الجديدة' },
        body: {
          en: '`isna()` finds missing values; `fillna()` replaces them; `dropna()` removes rows. Create a column by assigning to it.',
          ar: '`isna()` تجد القيم المفقودة، و `fillna()` تستبدلها، و `dropna()` تحذف الصفوف. أنشئ عمودًا بالإسناد إليه.',
        },
        code: 'import pandas as pd\ndf = pd.DataFrame({"name": ["Omar", "Aisha", "Laila"], "score": [92, None, 71]})\nprint(df["score"].isna().sum())\ndf["score"] = df["score"].fillna(0)\ndf["passed"] = df["score"] >= 75\nprint(df["passed"].tolist())',
        output: '1\n[True, False, False]',
      },
    ],
    mistakes: [
      { text: { en: 'df.sort_values("score") alone does not change df.', ar: 'df.sort_values("score") وحدها لا تغيّر df.' } },
      { text: { en: 'Using and/or between masks — use & and | with parentheses: df[(a > 1) & (b < 5)].', ar: 'استخدام and و or بين الأقنعة — استخدم & و | مع أقواس: df[(a > 1) & (b < 5)].' } },
    ],
    checks: ['op-pd-01', 'op-pd-02', 'op-pd-03', 'ch-pd-01'],
    summary: [
      { en: 'DataFrame = table; Series = one column.', ar: 'DataFrame جدول؛ Series عمود واحد.' },
      { en: 'Boolean masks filter rows.', ar: 'الأقنعة المنطقية تصفّي الصفوف.' },
      { en: 'Most methods return new objects; assign the result.', ar: 'معظم الدوال ترجع كائنات جديدة؛ أسند النتيجة.' },
    ],
    related: ['m3-processing', 'm5-explore'],
  },
];
