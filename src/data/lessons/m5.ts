import type { Lesson } from '../types';

export const m5Lessons: Lesson[] = [
  {
    id: 'm5-what-is-ds', moduleId: 'm5', minutes: 10, topics: ['data-science'],
    title: { en: 'What Is Data Analysis?', ar: 'ما هو تحليل البيانات؟' },
    intro: {
      en: 'Data analysis turns raw data into answers. It starts with a clear question and ends with a conclusion someone can act on.',
      ar: 'تحليل البيانات يحوّل البيانات الخام إلى إجابات. يبدأ بسؤال واضح وينتهي باستنتاج يمكن العمل به.',
    },
    objectives: [
      { en: 'Describe rows, columns and data types in a dataset.', ar: 'وصف الصفوف والأعمدة وأنواع البيانات في مجموعة بيانات.' },
      { en: 'Distinguish numeric and categorical variables.', ar: 'التمييز بين المتغيرات الرقمية والفئوية.' },
    ],
    sections: [
      {
        heading: { en: 'Datasets', ar: 'مجموعات البيانات' },
        body: {
          en: 'In a tidy dataset each row is one observation (a student, a sale) and each column is one variable (score, city). Numeric variables can be averaged; categorical variables are labels you count.',
          ar: 'في مجموعة البيانات المرتبة كل صف مشاهدة واحدة (طالب، عملية بيع) وكل عمود متغير واحد (درجة، مدينة). المتغيرات الرقمية يمكن حساب متوسطها، والفئوية تسميات نعدّها.',
        },
        code: 'import pandas as pd\ndf = pd.DataFrame({\n    "city": ["Riyadh", "Jeddah", "Riyadh", "Dammam"],\n    "score": [92, 85, 78, 88],\n})\nprint(df.shape)\nprint(df.dtypes["score"])',
        output: '(4, 2)\nint64',
      },
      {
        heading: { en: 'Questions first', ar: 'السؤال أولًا' },
        body: {
          en: 'Good questions are specific: “Which city has the highest average score?” is better than “What does the data say?”. The question decides which columns and operations you need.',
          ar: 'الأسئلة الجيدة محددة: "أي مدينة لديها أعلى متوسط درجات؟" أفضل من "ماذا تقول البيانات؟". السؤال يحدد الأعمدة والعمليات التي تحتاجها.',
        },
        code: 'import pandas as pd\ndf = pd.DataFrame({\n    "city": ["Riyadh", "Jeddah", "Riyadh", "Dammam"],\n    "score": [92, 85, 78, 88],\n})\nprint(df.groupby("city")["score"].mean().idxmax())',
        output: 'Dammam',
      },
    ],
    mistakes: [
      { text: { en: 'Starting analysis without a question — you end up with charts that answer nothing.', ar: 'بدء التحليل دون سؤال — فتنتهي برسوم لا تجيب عن شيء.' } },
    ],
    checks: ['sp-ds-04', 'sp-ds-05', 'op-pd-01'],
    summary: [
      { en: 'Rows = observations, columns = variables.', ar: 'الصفوف مشاهدات والأعمدة متغيرات.' },
      { en: 'A specific question guides the analysis.', ar: 'السؤال المحدد يوجّه التحليل.' },
    ],
    related: ['m5-explore', 'm3-pandas'],
  },
  {
    id: 'm5-explore', moduleId: 'm5', minutes: 14, topics: ['data-science', 'pandas'],
    title: { en: 'Exploring Data', ar: 'استكشاف البيانات' },
    intro: {
      en: 'Exploration means getting to know your data before drawing conclusions: its size, its values, its gaps and its surprises.',
      ar: 'الاستكشاف يعني التعرف على بياناتك قبل الاستنتاج: حجمها وقيمها وفجواتها ومفاجآتها.',
    },
    objectives: [
      { en: 'Summarise numbers with describe(), mean and median.', ar: 'تلخيص الأرقام بـ describe() والمتوسط والوسيط.' },
      { en: 'Count categories with value_counts().', ar: 'عدّ الفئات بـ value_counts().' },
      { en: 'Spot missing values and outliers.', ar: 'اكتشاف القيم المفقودة والشاذة.' },
    ],
    sections: [
      {
        heading: { en: 'First look', ar: 'النظرة الأولى' },
        body: {
          en: '`head()`, `shape`, `dtypes`, `isna().sum()` and `describe()` are the usual first commands.',
          ar: '`head()` و `shape` و `dtypes` و `isna().sum()` و `describe()` هي الأوامر الأولى المعتادة.',
        },
        code: 'import pandas as pd\ndf = pd.DataFrame({"score": [70, 85, 90, None, 95]})\nprint(df["score"].isna().sum())\nprint(df["score"].describe()[["count", "mean", "max"]].tolist())',
        output: '1\n[4.0, 85.0, 95.0]',
      },
      {
        heading: { en: 'Mean vs median', ar: 'المتوسط مقابل الوسيط' },
        body: {
          en: 'The mean is pulled by extreme values; the median is the middle value and resists outliers. If they differ a lot, look for outliers.',
          ar: 'المتوسط يتأثر بالقيم المتطرفة، أما الوسيط فهو القيمة الوسطى ويقاوم القيم الشاذة. إذا اختلفا كثيرًا فابحث عن قيم شاذة.',
        },
        code: 'import pandas as pd\nsalaries = pd.Series([5000, 5200, 5100, 4900, 50000])\nprint(salaries.mean(), salaries.median())',
        output: '14040.0 5100.0',
      },
      {
        heading: { en: 'Categories', ar: 'الفئات' },
        body: {
          en: '`value_counts()` counts how often each label appears. Combine with `groupby` to compare groups.',
          ar: '`value_counts()` تعدّ مرات ظهور كل تسمية. اجمعها مع `groupby` للمقارنة بين المجموعات.',
        },
        code: 'import pandas as pd\ndf = pd.DataFrame({\n    "track": ["AI", "Data", "AI", "AI", "Data"],\n    "score": [90, 70, 80, 85, 75],\n})\nprint(df["track"].value_counts().to_dict())\nprint(df.groupby("track")["score"].median().to_dict())',
        output: "{'AI': 3, 'Data': 2}\n{'AI': 85.0, 'Data': 72.5}",
      },
    ],
    mistakes: [
      { text: { en: 'Reporting only the mean when the data has outliers.', ar: 'الاكتفاء بالمتوسط مع وجود قيم شاذة.' } },
      { text: { en: 'Ignoring missing values — many functions skip them silently.', ar: 'تجاهل القيم المفقودة — كثير من الدوال تتخطاها بصمت.' } },
    ],
    checks: ['op-ds-06', 'op-ds-07', 'op-pd-05'],
    summary: [
      { en: 'Check shape, types, missing values and summary statistics first.', ar: 'افحص الأبعاد والأنواع والقيم المفقودة والإحصاءات الوصفية أولًا.' },
      { en: 'Median resists outliers; mean does not.', ar: 'الوسيط يقاوم القيم الشاذة؛ المتوسط لا.' },
    ],
    related: ['m5-visualization', 'm3-pandas'],
  },
  {
    id: 'm5-visualization', moduleId: 'm5', minutes: 12, topics: ['data-science'],
    title: { en: 'Basic Visualization', ar: 'التمثيل البصري البسيط' },
    intro: {
      en: 'A good chart answers one question at a glance. Pick the chart type from the question: compare categories, show a distribution, or show change over time.',
      ar: 'الرسم الجيد يجيب عن سؤال واحد بنظرة. اختر نوع الرسم حسب السؤال: مقارنة فئات، أو إظهار توزيع، أو إظهار تغيّر عبر الزمن.',
    },
    objectives: [
      { en: 'Choose bar, histogram or line charts.', ar: 'اختيار الرسم العمودي أو المدرج التكراري أو الخطي.' },
      { en: 'Know the basic matplotlib/pandas plotting calls.', ar: 'معرفة أوامر الرسم الأساسية في matplotlib و pandas.' },
    ],
    sections: [
      {
        heading: { en: 'Which chart?', ar: 'أي رسم؟' },
        body: {
          en: '**Bar chart** – compare categories (average score per city).\n\n**Histogram** – distribution of one numeric column (how scores spread).\n\n**Line chart** – change over time (scores by week).\n\nSwitch between them in the interactive chart below.',
          ar: '**الرسم العمودي** – مقارنة الفئات (متوسط الدرجات لكل مدينة).\n\n**المدرج التكراري** – توزيع عمود رقمي واحد (كيف تنتشر الدرجات).\n\n**الرسم الخطي** – التغيّر عبر الزمن (الدرجات أسبوعيًا).\n\nبدّل بينها في الرسم التفاعلي التالي.',
        },
        visual: 'charts',
      },
      {
        heading: { en: 'Plotting code', ar: 'كود الرسم' },
        body: {
          en: 'In Jupyter or Colab, charts appear under the cell. This site’s Lab shows text output only, so run plotting code in a notebook.',
          ar: 'في Jupyter أو Colab تظهر الرسوم تحت الخلية. مختبر هذا الموقع يعرض المخرجات النصية فقط، لذلك شغّل كود الرسم في Notebook.',
        },
        code: 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.DataFrame({"week": [1, 2, 3, 4], "score": [70, 76, 81, 88]})\ndf.plot(x="week", y="score", kind="line", title="Score by week")\nplt.show()',
        runnable: false,
      },
    ],
    mistakes: [
      { text: { en: 'Pie charts with many slices are hard to read — prefer a bar chart.', ar: 'الرسوم الدائرية بشرائح كثيرة صعبة القراءة — فضّل الرسم العمودي.' } },
      { text: { en: 'Charts without axis labels or titles.', ar: 'رسوم بلا عناوين للمحاور أو للرسم.' } },
    ],
    checks: ['sp-ds-02', 'sp-ds-03'],
    summary: [
      { en: 'Bar = compare, histogram = distribution, line = time.', ar: 'عمودي = مقارنة، مدرج تكراري = توزيع، خطي = زمن.' },
      { en: 'Label your axes and title your chart.', ar: 'سمِّ المحاور وضع عنوانًا للرسم.' },
    ],
    related: ['m5-explore', 'm5-workflow'],
  },
  {
    id: 'm5-workflow', moduleId: 'm5', minutes: 10, topics: ['data-science'],
    title: { en: 'Workflow & Tools', ar: 'سير العمل والأدوات' },
    intro: {
      en: 'Data work follows a repeatable workflow, supported by a small set of tools you have already met in this course.',
      ar: 'العمل مع البيانات يتبع سير عمل قابلًا للتكرار، مدعومًا بمجموعة صغيرة من الأدوات التي تعرفت عليها في هذا المسار.',
    },
    objectives: [
      { en: 'List the steps of a data workflow.', ar: 'ذكر خطوات سير عمل البيانات.' },
      { en: 'Match common tools to their jobs.', ar: 'ربط الأدوات الشائعة بوظائفها.' },
    ],
    sections: [
      {
        heading: { en: 'The workflow', ar: 'سير العمل' },
        body: {
          en: '1. Ask a question. 2. Collect the data (files, CSV, APIs). 3. Clean it. 4. Explore and analyse. 5. Communicate the result (a chart, a short report). Expect to loop back — exploration often reveals more cleaning.',
          ar: '1. اطرح سؤالًا. 2. اجمع البيانات (ملفات، CSV، APIs). 3. نظّفها. 4. استكشف وحلّل. 5. اعرض النتيجة (رسم، تقرير قصير). توقّع العودة للخلف — الاستكشاف كثيرًا ما يكشف حاجة لتنظيف إضافي.',
        },
        code: 'import pandas as pd\n# 2. collect\nraw = pd.DataFrame({"name": [" Omar", "aisha", "Laila", None], "score": ["92", "88", "n/a", "70"]})\n# 3. clean\ndf = raw.dropna(subset=["name"]).copy()\ndf["name"] = df["name"].str.strip().str.title()\ndf["score"] = pd.to_numeric(df["score"], errors="coerce")\ndf = df.dropna(subset=["score"])\n# 4. analyse\nprint(df["name"].tolist(), df["score"].mean())',
        output: "['Omar', 'Aisha'] 90.0",
      },
      {
        heading: { en: 'Tools', ar: 'الأدوات' },
        body: {
          en: '**Python** – the language. **Jupyter / Colab** – notebooks to explore step by step. **pandas** – tables. **NumPy** – fast numeric arrays. **matplotlib** – charts. **csv / open()** – reading files.',
          ar: '**Python** – اللغة. **Jupyter / Colab** – Notebooks للاستكشاف خطوة بخطوة. **pandas** – الجداول. **NumPy** – مصفوفات رقمية سريعة. **matplotlib** – الرسوم. **csv / open()** – قراءة الملفات.',
        },
      },
    ],
    mistakes: [
      { text: { en: 'Cleaning by hand in a spreadsheet: you cannot repeat it. Write the cleaning in code.', ar: 'التنظيف يدويًا في جدول بيانات لا يمكن تكراره. اكتب التنظيف بالكود.' } },
    ],
    checks: ['sp-ds-01', 'sp-ds-05', 'sp-intro-02'],
    summary: [
      { en: 'Question → collect → clean → explore → communicate.', ar: 'سؤال ← جمع ← تنظيف ← استكشاف ← عرض.' },
      { en: 'pandas, NumPy and matplotlib cover most beginner work.', ar: 'pandas و NumPy و matplotlib تغطي معظم عمل المبتدئين.' },
    ],
    related: ['m5-what-is-ds', 'm3-processing'],
  },
];
