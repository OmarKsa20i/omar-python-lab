import type { Lesson } from '../types';

export const m1Lessons: Lesson[] = [
  {
    id: 'm1-intro', moduleId: 'm1', minutes: 12, topics: ['intro'],
    title: { en: 'Python, Scripts, Jupyter & Colab', ar: 'Python والسكربتات و Jupyter و Colab' },
    intro: {
      en: 'Python is a high-level programming language: you write readable instructions, and the Python interpreter runs them for you. You can run Python as a script file or interactively in a notebook.',
      ar: 'Python لغة برمجة عالية المستوى: تكتب أوامر مقروءة، ومفسّر Python ينفذها لك. يمكنك تشغيل Python كملف سكربت أو بشكل تفاعلي في Notebook.',
    },
    objectives: [
      { en: 'Place Python among natural, high-level, low-level and machine languages.', ar: 'تحديد موقع Python بين اللغة الطبيعية واللغات عالية ومنخفضة المستوى ولغة الآلة.' },
      { en: 'Run a .py script from a terminal.', ar: 'تشغيل ملف .py من الطرفية.' },
      { en: 'Explain how notebook cells share state and why run order matters.', ar: 'شرح كيف تتشارك خلايا الـ Notebook الحالة ولماذا يهم ترتيب التشغيل.' },
    ],
    sections: [
      {
        heading: { en: 'Levels of language', ar: 'مستويات اللغة' },
        body: {
          en: 'From closest to humans to closest to the machine: natural language (Arabic, English) → high-level languages (Python) → low-level languages (assembly) → machine language (bits). Python uses readable words like `print`, but it still has strict rules: `print(5 + 5)` works, while `Print(5 + 5)` or `print 5 + 5` do not.\n\nA computer has a CPU that executes instructions, memory (RAM) that holds what is being worked on right now, and storage that keeps files and programs for the long term.',
          ar: 'من الأقرب للبشر إلى الأقرب للآلة: اللغة الطبيعية (العربية، الإنجليزية) ← اللغات عالية المستوى (Python) ← اللغات منخفضة المستوى (assembly) ← لغة الآلة (bits). Python تستخدم كلمات مقروءة مثل `print`، لكن لها قواعد صارمة: `print(5 + 5)` تعمل، بينما `Print(5 + 5)` أو `print 5 + 5` لا تعمل.\n\nفي الحاسب: المعالج (CPU) ينفذ الأوامر، والذاكرة (RAM) تحفظ ما يُعمل عليه الآن، والتخزين يحفظ الملفات والبرامج على المدى الطويل.',
        },
        code: 'print(5 + 5)\nprint("Hello, Python")',
        output: '10\nHello, Python',
      },
      {
        heading: { en: 'Scripts: .py files', ar: 'السكربتات: ملفات .py' },
        body: {
          en: 'A script is a text file ending in `.py`. You run it from a terminal by typing the interpreter name and then the file name: `python hello.py`. The whole file runs from top to bottom, once.',
          ar: 'السكربت ملف نصي ينتهي بـ `.py`. تشغّله من الطرفية بكتابة اسم المفسّر ثم اسم الملف: `python hello.py`. يُنفَّذ الملف كاملًا من الأعلى للأسفل مرة واحدة.',
        },
        code: '# Terminal (not Python):\npython hello.py',
        runnable: false,
      },
      {
        heading: { en: 'Notebooks: Jupyter and Google Colab', ar: 'الـ Notebooks: Jupyter و Google Colab' },
        body: {
          en: 'A notebook is made of cells. Code cells run Python; Markdown cells hold explanations. You run cells one at a time (Shift+Enter), in any order you choose. All cells share one running Python process, called the kernel.\n\nThat is why run order matters, and why deleting a cell does not delete the variables it already created — they are still in the kernel’s memory until you restart the runtime.\n\nGoogle Colab is a free hosted notebook. Its free tier can give you GPU and TPU runtimes, but that access is limited and depends on availability. If a cell gets stuck in an infinite loop, use Runtime → Interrupt execution.',
          ar: 'الـ Notebook مكوّن من خلايا: خلايا كود تشغّل Python، وخلايا Markdown للشرح. تشغّل الخلايا واحدة تلو الأخرى (Shift+Enter) وبالترتيب الذي تختاره. كل الخلايا تشترك في عملية Python واحدة تسمى الـ kernel.\n\nلذلك يهم ترتيب التشغيل، ولذلك أيضًا حذف خلية لا يحذف المتغيرات التي أنشأتها — تبقى في ذاكرة الـ kernel حتى تعيد تشغيل الـ runtime.\n\nGoogle Colab منصة Notebook مجانية. الفئة المجانية قد تتيح GPU و TPU، لكن هذا الوصول محدود ويعتمد على التوفر. إذا علقت خلية في حلقة لا نهائية استخدم Runtime ← Interrupt execution.',
        },
        code: '# Imagine these are three separate notebook cells:\nx = 0          # cell 1 (run once)\nx = x + 1      # cell 2 (run twice)\nx = x + 1\nprint(x)       # cell 3',
        output: '2',
      },
    ],
    mistakes: [
      { text: { en: 'Assuming a deleted cell’s variables are gone. Restart the runtime to really clear them.', ar: 'الظن أن متغيرات الخلية المحذوفة اختفت. أعد تشغيل الـ runtime لمسحها فعلًا.' } },
      { text: { en: 'Writing Print or forgetting the closing parenthesis.', ar: 'كتابة Print بحرف كبير أو نسيان إغلاق القوس.' }, code: 'Print(5 + 5)   # NameError\nprint(5 + 5    # SyntaxError' },
    ],
    checks: ['uq-mcq1-01', 'uq-mcq1-03', 'uq-mcq1-04', 'uq-mcq1-09'],
    summary: [
      { en: 'Python is a high-level language with strict syntax.', ar: 'Python لغة عالية المستوى بصياغة صارمة.' },
      { en: 'Scripts run top to bottom: python file.py.', ar: 'السكربت يعمل من الأعلى للأسفل: python file.py.' },
      { en: 'Notebook cells share one kernel, so run order matters.', ar: 'خلايا الـ Notebook تشترك في kernel واحد، فيهم ترتيب التشغيل.' },
    ],
    related: ['m1-variables', 'm1-errors'],
  },
  {
    id: 'm1-variables', moduleId: 'm1', minutes: 12, topics: ['variables'],
    title: { en: 'Variables & Data Types', ar: 'المتغيرات وأنواع البيانات' },
    intro: {
      en: 'A variable is a name that refers to a value. In Python, the value has the type — not the name — so the same name can later refer to a value of a different type.',
      ar: 'المتغير اسم يشير إلى قيمة. في Python النوع يخص القيمة وليس الاسم، لذلك يمكن للاسم نفسه أن يشير لاحقًا إلى قيمة من نوع آخر.',
    },
    objectives: [
      { en: 'Assign and reassign variables with =.', ar: 'إسناد المتغيرات وإعادة إسنادها بـ =.' },
      { en: 'Recognise int, float, str, bool and None.', ar: 'التعرف على int و float و str و bool و None.' },
      { en: 'Follow Python’s naming rules and conventions.', ar: 'اتباع قواعد وأعراف التسمية في Python.' },
    ],
    sections: [
      {
        heading: { en: 'Assignment', ar: 'الإسناد' },
        body: {
          en: '`=` means “make this name refer to this value”. It is not a comparison — that is `==`. Assigning again replaces what the name refers to.',
          ar: '`=` تعني "اجعل هذا الاسم يشير إلى هذه القيمة". ليست مقارنة — المقارنة هي `==`. الإسناد مرة أخرى يستبدل ما يشير إليه الاسم.',
        },
        code: 'age = 20\nprint(age)\nage = "twenty"\nprint(age, type(age).__name__)',
        output: '20\ntwenty str',
      },
      {
        heading: { en: 'The basic types', ar: 'الأنواع الأساسية' },
        body: {
          en: '`int` whole numbers, `float` decimals, `str` text, `bool` True/False, and `None` for “no value”. Use `type()` to check.',
          ar: '`int` أعداد صحيحة، `float` أعداد عشرية، `str` نصوص، `bool` صح/خطأ، و `None` تعني "لا قيمة". استخدم `type()` للتحقق.',
        },
        code: 'values = [42, 3.14, "hi", True, None]\nfor v in values:\n    print(repr(v), type(v).__name__)',
        output: "42 int\n3.14 float\n'hi' str\nTrue bool\nNone NoneType",
      },
      {
        heading: { en: 'Naming rules vs conventions', ar: 'قواعد التسمية مقابل الأعراف' },
        body: {
          en: 'Rules (enforced): letters, digits and _ only; cannot start with a digit; cannot be a keyword like `for`; names are case-sensitive.\n\nConventions (style): use snake_case, choose descriptive names, write constants in CAPITALS.',
          ar: 'القواعد (يفرضها Python): أحرف وأرقام و _ فقط؛ لا يبدأ برقم؛ لا يكون كلمة محجوزة مثل `for`؛ والأسماء حساسة لحالة الأحرف.\n\nالأعراف (أسلوب): استخدم snake_case، واختر أسماء واضحة، واكتب الثوابت بأحرف كبيرة.',
        },
        code: 'student_name = "Omar"\nMAX_SCORE = 100\nscore, Score = 1, 2\nprint(score, Score)',
        output: '1 2',
      },
      {
        heading: { en: 'Names point to objects', ar: 'الأسماء تشير إلى كائنات' },
        body: {
          en: 'Several names can refer to the same object. Open the visual below and step through it to see names on the left and objects on the right.',
          ar: 'عدة أسماء يمكن أن تشير إلى الكائن نفسه. افتح العرض التالي وتابع خطوة بخطوة لترى الأسماء يسارًا والكائنات يمينًا.',
        },
        visual: 'references',
      },
    ],
    mistakes: [
      { text: { en: 'Starting a name with a digit is a SyntaxError.', ar: 'بدء الاسم برقم يسبب SyntaxError.' }, code: '1st_place = "Omar"' },
      { text: { en: 'Using = when you mean ==.', ar: 'استخدام = بدل ==.' } },
    ],
    checks: ['uq-mcq2-02', 'uq-mcq2-04', 'uq-mcq2-06', 'op-var-03'],
    summary: [
      { en: '= assigns; == compares.', ar: '= للإسناد، و == للمقارنة.' },
      { en: 'Values have types; names can be reassigned to any type.', ar: 'القيم لها أنواع، والأسماء يمكن إعادة إسنادها لأي نوع.' },
      { en: 'A name cannot start with a digit (rule); snake_case is a convention.', ar: 'الاسم لا يبدأ برقم (قاعدة)؛ و snake_case عُرف.' },
    ],
    related: ['m1-strings', 'm1-operators'],
  },
  {
    id: 'm1-strings', moduleId: 'm1', minutes: 15, topics: ['strings'],
    title: { en: 'Strings', ar: 'النصوص (Strings)' },
    intro: {
      en: 'A string is an ordered sequence of characters. You can index it, slice it and call methods on it — but you cannot change it in place, because strings are immutable.',
      ar: 'النص سلسلة مرتبة من الأحرف. يمكنك فهرسته وتقطيعه واستدعاء دواله — لكن لا يمكنك تعديله في مكانه لأن النصوص immutable.',
    },
    objectives: [
      { en: 'Index with positive and negative indexes.', ar: 'الفهرسة بفهارس موجبة وسالبة.' },
      { en: 'Slice with start, stop and step.', ar: 'التقطيع باستخدام البداية والنهاية والخطوة.' },
      { en: 'Use common string methods and f-strings.', ar: 'استخدام دوال النصوص الشائعة و f-strings.' },
    ],
    sections: [
      {
        heading: { en: 'Indexing', ar: 'الفهرسة' },
        body: {
          en: 'Indexes start at 0. Negative indexes count from the end: `-1` is the last character, `-2` the second-to-last.',
          ar: 'الفهارس تبدأ من 0. الفهارس السالبة تعدّ من النهاية: `-1` آخر حرف، و `-2` الحرف قبل الأخير.',
        },
        code: 'word = "programming"\nprint(word[0], word[3], word[-1], word[-2])',
        output: 'p g g n',
      },
      {
        heading: { en: 'Slicing', ar: 'التقطيع' },
        body: {
          en: '`s[start:stop:step]` takes characters from start up to — but not including — stop. Missing values mean “from the beginning” / “to the end”. `s[::-1]` reverses.',
          ar: '`s[start:stop:step]` يأخذ الأحرف من start حتى stop دون أن يشمله. القيم المحذوفة تعني "من البداية" / "حتى النهاية". و `s[::-1]` يعكس النص.',
        },
        code: 'word = "programming"\nprint(word[3:7])\nprint(word[0:8:2])\nprint(word[:3], word[-3:])\nprint(word[::-1])',
        output: 'gram\nporm\npro ing\ngnimmargorp',
      },
      {
        heading: { en: 'Immutability and methods', ar: 'عدم القابلية للتغيير والدوال' },
        body: {
          en: 'String methods never change the original string — they return a new one. Keep the result by assigning it. Try each method in the interactive demo.',
          ar: 'دوال النصوص لا تغيّر النص الأصلي أبدًا — بل ترجع نصًا جديدًا. احفظ النتيجة بإسنادها. جرّب كل دالة في العرض التفاعلي.',
        },
        code: 'name = "  omar  "\nclean = name.strip().title()\nprint(repr(name), repr(clean))\nprint("a,b,c".split(","))\nprint("-".join(["2026", "12", "04"]))',
        output: "'  omar  ' 'Omar'\n['a', 'b', 'c']\n2026-12-04",
        visual: 'str-methods',
      },
      {
        heading: { en: 'f-strings', ar: 'الـ f-strings' },
        body: {
          en: 'Put `f` before the quotes and write expressions inside `{ }`. Add a format after a colon, e.g. `{x:.2f}` for two decimals.',
          ar: 'ضع `f` قبل علامات التنصيص واكتب التعابير داخل `{ }`. أضف تنسيقًا بعد النقطتين، مثل `{x:.2f}` لمنزلتين عشريتين.',
        },
        code: 'name = "Aisha"\navg = 87.456\nprint(f"{name} scored {avg:.2f}")',
        output: 'Aisha scored 87.46',
      },
    ],
    mistakes: [
      { text: { en: 'Trying to change one character: strings are immutable.', ar: 'محاولة تغيير حرف واحد: النصوص غير قابلة للتغيير.' }, code: 's = "cat"\ns[0] = "b"   # TypeError' },
      { text: { en: 'Calling a method without keeping the result: name.strip() alone does not change name.', ar: 'استدعاء دالة دون حفظ النتيجة: name.strip() وحدها لا تغيّر name.' } },
      { text: { en: 'Forgetting that the stop index is excluded.', ar: 'نسيان أن فهرس النهاية غير مشمول.' } },
    ],
    checks: ['uq-mcq2-03', 'uq-mcq2-08', 'uq-mcq2-09', 'uq-mcq2-10', 'op-str-04'],
    summary: [
      { en: 'Index from 0; negative indexes count from the end.', ar: 'الفهرسة تبدأ من 0، والسالبة تعدّ من النهاية.' },
      { en: 'Slices exclude the stop index.', ar: 'التقطيع لا يشمل فهرس النهاية.' },
      { en: 'Methods return new strings; the original never changes.', ar: 'الدوال ترجع نصوصًا جديدة، والأصلي لا يتغير.' },
    ],
    related: ['m1-variables', 'm1-lists'],
    exercise: {
      id: 'ex-initials',
      prompt: { en: 'Write initials(full_name) that returns the uppercase initials, e.g. initials("omar al jahni") → "OAJ". Ignore extra spaces.', ar: 'اكتب الدالة initials(full_name) التي ترجع الأحرف الأولى بأحرف كبيرة، مثل initials("omar al jahni") ← "OAJ". تجاهل المسافات الزائدة.' },
      starter: 'def initials(full_name):\n    # your code here\n    pass\n',
      tests: 'assert initials("omar al jahni") == "OAJ"\nassert initials("  aisha   noor ") == "AN"\nassert initials("laila") == "L"',
      solution: 'def initials(full_name):\n    return "".join(part[0].upper() for part in full_name.split())\n',
      hint: { en: 'split() with no argument handles extra spaces. Then take part[0] of each word.', ar: 'split() بدون وسيط تتعامل مع المسافات الزائدة. ثم خذ part[0] من كل كلمة.' },
    },
  },
  {
    id: 'm1-operators', moduleId: 'm1', minutes: 10, topics: ['operators'],
    title: { en: 'Operators & Expressions', ar: 'العمليات والتعابير' },
    intro: {
      en: 'An expression is anything Python can evaluate to a value: 2 + 3, x > 5, name.upper(). Operators combine values, and precedence decides the order.',
      ar: 'التعبير هو أي شيء يحسبه Python إلى قيمة: 2 + 3، x > 5، name.upper(). العمليات تجمع القيم، والأولوية تحدد الترتيب.',
    },
    objectives: [
      { en: 'Use arithmetic operators including //, % and **.', ar: 'استخدام العمليات الحسابية بما فيها // و % و **.' },
      { en: 'Use comparison and logical operators.', ar: 'استخدام عمليات المقارنة والعمليات المنطقية.' },
      { en: 'Predict results using precedence.', ar: 'توقع النتائج باستخدام الأولوية.' },
    ],
    sections: [
      {
        heading: { en: 'Arithmetic', ar: 'العمليات الحسابية' },
        body: {
          en: '`+ - *` as usual; `/` always gives a float; `//` floor division; `%` remainder; `**` power. Note: `^` is NOT power in Python.',
          ar: '`+ - *` كالمعتاد؛ `/` تعطي دائمًا float؛ `//` قسمة صحيحة؛ `%` باقي القسمة؛ `**` الأس. انتبه: `^` ليست الأس في Python.',
        },
        code: 'print(7 / 2, 7 // 2, 7 % 2, 2 ** 3)\nprint(2 ^ 3)  # bitwise XOR, not power',
        output: '3.5 3 1 8\n1',
      },
      {
        heading: { en: 'Comparison and logic', ar: 'المقارنة والمنطق' },
        body: {
          en: 'Comparisons (`== != < <= > >=`) give True/False and can be chained: `0 <= x <= 100`. Logic: `not` first, then `and`, then `or`.',
          ar: 'المقارنات (`== != < <= > >=`) تعطي True/False ويمكن تسلسلها: `0 <= x <= 100`. المنطق: `not` أولًا ثم `and` ثم `or`.',
        },
        code: 'x = 42\nprint(0 <= x <= 100)\nprint(True or False and False)\nprint(not x > 50)',
        output: 'True\nTrue\nTrue',
      },
      {
        heading: { en: 'Precedence', ar: 'الأولوية' },
        body: {
          en: 'From high to low: `**`, then `* / // %`, then `+ -`, then comparisons, then `not`, `and`, `or`. Use parentheses when in doubt — they make code clearer.',
          ar: 'من الأعلى للأدنى: `**` ثم `* / // %` ثم `+ -` ثم المقارنات ثم `not` و `and` و `or`. استخدم الأقواس عند الشك — فهي توضح الكود.',
        },
        code: 'print(2 + 3 * 4 ** 2)\nprint((2 + 3) * 4)',
        output: '50\n20',
      },
    ],
    mistakes: [
      { text: { en: 'Using ^ for powers.', ar: 'استخدام ^ للأس.' } },
      { text: { en: 'Comparing floats with == (0.1 + 0.2 == 0.3 is False). Use math.isclose.', ar: 'مقارنة الأعداد العشرية بـ == (0.1 + 0.2 == 0.3 تعطي False). استخدم math.isclose.' }, code: 'import math\nprint(math.isclose(0.1 + 0.2, 0.3))' },
    ],
    checks: ['uq-mcq2-07', 'op-op-01', 'op-op-02', 'uq-cond-05'],
    summary: [
      { en: '/ gives float, // floors, % is the remainder, ** is power.', ar: '/ تعطي float، و // قسمة صحيحة، و % الباقي، و ** الأس.' },
      { en: 'and binds tighter than or.', ar: 'and أولويتها أعلى من or.' },
      { en: 'Parentheses make intent clear.', ar: 'الأقواس توضّح المقصود.' },
    ],
    related: ['m1-variables', 'm1-conditionals'],
  },
  {
    id: 'm1-errors', moduleId: 'm1', minutes: 12, topics: ['errors'],
    title: { en: 'Errors, Tracebacks & Type Conversion', ar: 'الأخطاء والـ Traceback وتحويل الأنواع' },
    intro: {
      en: 'Errors are normal. A traceback tells you which line failed and why. Many beginner errors come from mixing types, so converting between types is a key skill.',
      ar: 'الأخطاء أمر طبيعي. الـ traceback يخبرك أي سطر فشل ولماذا. كثير من أخطاء المبتدئين سببها خلط الأنواع، لذلك تحويل الأنواع مهارة أساسية.',
    },
    objectives: [
      { en: 'Read a traceback from the bottom up.', ar: 'قراءة الـ traceback من الأسفل للأعلى.' },
      { en: 'Recognise SyntaxError, NameError, TypeError, ValueError and IndexError.', ar: 'التعرف على SyntaxError و NameError و TypeError و ValueError و IndexError.' },
      { en: 'Convert with int(), float(), str().', ar: 'التحويل باستخدام int() و float() و str().' },
    ],
    sections: [
      {
        heading: { en: 'Reading a traceback', ar: 'قراءة الـ traceback' },
        body: {
          en: 'Read the last line first: it names the error type and message. The lines above show where it happened, including the line number.',
          ar: 'اقرأ السطر الأخير أولًا: فيه نوع الخطأ ورسالته. والأسطر التي فوقه تبيّن مكان حدوثه مع رقم السطر.',
        },
        code: 'price_text = "3.5"\nqty = 2\nprice = int(price_text)   # line 3 fails\nprint(price * qty)',
        error: 'ValueError',
      },
      {
        heading: { en: 'Common error types', ar: 'أنواع الأخطاء الشائعة' },
        body: {
          en: '`SyntaxError`: the code is not valid Python. `NameError`: a name was never defined. `TypeError`: wrong type for an operation (e.g. "Age: " + 20). `ValueError`: right type, bad value (e.g. int("3.5")). `IndexError`: index out of range. `KeyError`: missing dict key.',
          ar: '`SyntaxError`: الكود ليس Python صحيحًا. `NameError`: اسم غير معرّف. `TypeError`: نوع خاطئ للعملية (مثل "Age: " + 20). `ValueError`: النوع صحيح والقيمة غير صالحة (مثل int("3.5")). `IndexError`: فهرس خارج النطاق. `KeyError`: مفتاح غير موجود في القاموس.',
        },
        code: 'age = 20\nprint("Age: " + str(age))\nprint(f"Age: {age}")',
        output: 'Age: 20\nAge: 20',
      },
      {
        heading: { en: 'Type conversion', ar: 'تحويل الأنواع' },
        body: {
          en: '`int("42")` → 42. `int("3.5")` raises ValueError — convert with `float()` first. `int(3.9)` truncates to 3; `round(3.9)` gives 4. `input()` always returns a str.',
          ar: '`int("42")` ← 42. أما `int("3.5")` فترفع ValueError — حوّل بـ `float()` أولًا. `int(3.9)` تقطع إلى 3، و `round(3.9)` تعطي 4. و `input()` ترجع دائمًا نصًا.',
        },
        code: 'print(int("42") + 1)\nprint(float("3.5"), int(float("3.5")))\nprint(int(3.9), round(3.9))\nprint(str(7) + "7")',
        output: '43\n3.5 3\n3 4\n77',
      },
    ],
    mistakes: [
      { text: { en: 'int("3.5") raises ValueError.', ar: 'int("3.5") ترفع ValueError.' }, code: 'int("3.5")' },
      { text: { en: 'Reading only the first line of a traceback. The useful part is at the bottom.', ar: 'قراءة السطر الأول فقط من الـ traceback. الجزء المفيد في الأسفل.' } },
    ],
    checks: ['uq-mcq2-05', 'op-err-01', 'op-err-04', 'op-err-05'],
    summary: [
      { en: 'Read tracebacks bottom-up: error type, message, then line.', ar: 'اقرأ الـ traceback من الأسفل: نوع الخطأ ثم الرسالة ثم السطر.' },
      { en: 'TypeError = wrong type; ValueError = right type, bad value.', ar: 'TypeError نوع خاطئ؛ ValueError نوع صحيح بقيمة غير صالحة.' },
      { en: 'int("3.5") fails; int(float("3.5")) works.', ar: 'int("3.5") تفشل؛ int(float("3.5")) تعمل.' },
    ],
    related: ['m2-exceptions', 'm1-variables'],
  },
  {
    id: 'm1-conditionals', moduleId: 'm1', minutes: 12, topics: ['conditionals'],
    title: { en: 'Conditionals: if, elif, else', ar: 'الجمل الشرطية: if و elif و else' },
    intro: {
      en: 'Conditionals let your program choose. Python runs the FIRST branch whose condition is true in an if/elif/else chain, then skips the rest.',
      ar: 'الشروط تجعل البرنامج يختار. في سلسلة if/elif/else ينفذ Python أول فرع شرطه صحيح ثم يتخطى الباقي.',
    },
    objectives: [
      { en: 'Write if/elif/else chains and trace them.', ar: 'كتابة سلاسل if/elif/else وتتبعها.' },
      { en: 'Choose between one chain and independent ifs.', ar: 'الاختيار بين سلسلة واحدة وجمل if مستقلة.' },
      { en: 'Use indentation correctly.', ar: 'استخدام المسافات البادئة بشكل صحيح.' },
    ],
    sections: [
      {
        heading: { en: 'One chain: only the first true branch runs', ar: 'سلسلة واحدة: يُنفَّذ أول فرع صحيح فقط' },
        body: {
          en: 'Order your checks from most specific to least specific. Indentation (4 spaces) marks which lines belong to each branch.',
          ar: 'رتّب الشروط من الأكثر تحديدًا إلى الأقل. المسافات البادئة (4 مسافات) تحدد الأسطر التابعة لكل فرع.',
        },
        code: 'score = 82\nif score >= 90:\n    print("Excellent")\nelif score >= 70:\n    print("Good")\nelse:\n    print("Keep practicing")',
        output: 'Good',
      },
      {
        heading: { en: 'Independent ifs: every true branch runs', ar: 'جمل if مستقلة: يُنفَّذ كل فرع صحيح' },
        body: {
          en: 'If several outcomes can all be true (like earning two badges), use separate if statements, not elif.',
          ar: 'إذا كان يمكن أن تتحقق عدة نتائج معًا (مثل الحصول على شارتين)، استخدم جمل if منفصلة وليس elif.',
        },
        code: 'attendance, score = 95, 91\nif attendance >= 90:\n    print("Attendance badge")\nif score >= 90:\n    print("Score badge")',
        output: 'Attendance badge\nScore badge',
      },
      {
        heading: { en: 'Validating input', ar: 'التحقق من المدخلات' },
        body: {
          en: 'A clean pattern: rule out each invalid case with if/elif, and put the real work in the final else.',
          ar: 'نمط نظيف: استبعد كل حالة غير صالحة بـ if/elif، وضع العمل الفعلي في else الأخيرة.',
        },
        code: 'def grade(score):\n    if not isinstance(score, int):\n        return "not a number"\n    elif score < 0 or score > 100:\n        return "out of range"\n    else:\n        return "pass" if score >= 60 else "fail"\n\nprint(grade("x"), grade(120), grade(75))',
        output: 'not a number out of range pass',
      },
    ],
    mistakes: [
      { text: { en: 'Using = instead of == in a condition (SyntaxError).', ar: 'استخدام = بدل == في الشرط (SyntaxError).' } },
      { text: { en: 'Inconsistent indentation causes IndentationError.', ar: 'المسافات البادئة غير المتسقة تسبب IndentationError.' } },
      { text: { en: 'Using elif when both outcomes can happen.', ar: 'استخدام elif عندما يمكن حدوث النتيجتين معًا.' } },
    ],
    checks: ['uq-cond-01', 'uq-cond-03', 'uq-cond-06', 'uq-cond-07', 'op-cond-01'],
    summary: [
      { en: 'In a chain, only the first true branch runs.', ar: 'في السلسلة يُنفَّذ أول فرع صحيح فقط.' },
      { en: 'Independent ifs can all run.', ar: 'جمل if المستقلة يمكن أن تُنفَّذ كلها.' },
      { en: 'Empty values (0, "", [], None) count as False.', ar: 'القيم الفارغة (0، ""، []، None) تُعتبر False.' },
    ],
    related: ['m1-operators', 'm1-loops'],
  },
  {
    id: 'm1-loops', moduleId: 'm1', minutes: 15, topics: ['loops'],
    title: { en: 'Loops: for and while', ar: 'الحلقات: for و while' },
    intro: {
      en: 'Loops repeat work. Use for to go through a sequence, and while to repeat until a condition becomes False.',
      ar: 'الحلقات تكرر العمل. استخدم for للمرور على متسلسلة، و while للتكرار حتى يصبح الشرط False.',
    },
    objectives: [
      { en: 'Loop with for, range and enumerate.', ar: 'التكرار بـ for و range و enumerate.' },
      { en: 'Write while loops that end.', ar: 'كتابة حلقات while تنتهي.' },
      { en: 'Use break, continue and accumulators correctly.', ar: 'استخدام break و continue والمجمِّعات بشكل صحيح.' },
    ],
    sections: [
      {
        heading: { en: 'for, range and enumerate', ar: 'for و range و enumerate' },
        body: {
          en: '`range(start, stop, step)` stops BEFORE stop. `enumerate` gives (index, item) pairs, starting at 0.',
          ar: '`range(start, stop, step)` تتوقف قبل stop. و `enumerate` تعطي أزواج (الفهرس، العنصر) بدءًا من 0.',
        },
        code: 'print(list(range(0, 10, 2)))\nfor i, item in enumerate(["pen", "book"]):\n    print(i, item)',
        output: '[0, 2, 4, 6, 8]\n0 pen\n1 book',
      },
      {
        heading: { en: 'Accumulators', ar: 'المجمِّعات' },
        body: {
          en: 'Initialise the accumulator BEFORE the loop. Putting `total = 0` inside the loop is a silent mistake: no error, wrong answer.',
          ar: 'هيّئ المجمِّع قبل الحلقة. وضع `total = 0` داخل الحلقة خطأ صامت: لا يظهر خطأ لكن النتيجة خاطئة.',
        },
        code: 'total = 0\nfor n in [4, 8, 15]:\n    total += n\nprint(total)',
        output: '27',
      },
      {
        heading: { en: 'while loops', ar: 'حلقات while' },
        body: {
          en: 'A while loop must change something that eventually makes its condition False — and that update must be indented inside the loop.',
          ar: 'حلقة while يجب أن تغيّر شيئًا يجعل شرطها False في النهاية — ويجب أن يكون سطر التحديث داخل الحلقة.',
        },
        code: 'count = 1\nwhile count <= 3:\n    print(count)\n    count = count + 1\nprint("Done")',
        output: '1\n2\n3\nDone',
      },
      {
        heading: { en: 'break, continue and nested loops', ar: 'break و continue والحلقات المتداخلة' },
        body: {
          en: '`break` leaves the loop; `continue` skips to the next iteration. In nested loops, the inner loop runs completely for each outer iteration. Try “Visualize” to watch it step by step.',
          ar: '`break` يخرج من الحلقة، و `continue` ينتقل للدورة التالية. في الحلقات المتداخلة تُنفَّذ الداخلية كاملة في كل دورة للخارجية. جرّب "عرض مرئي" لمتابعتها خطوة بخطوة.',
        },
        code: 'for row in [[1, 2], [3, 4]]:\n    for value in row:\n        if value == 2:\n            continue\n        print(value)',
        output: '1\n3\n4',
      },
    ],
    mistakes: [
      { text: { en: 'Forgetting to update the while variable → infinite loop. In Colab: Runtime → Interrupt.', ar: 'نسيان تحديث متغير while ← حلقة لا نهائية. في Colab: Runtime ← Interrupt.' } },
      { text: { en: 'Resetting the accumulator inside the loop.', ar: 'تصفير المجمِّع داخل الحلقة.' }, code: 'for n in [1, 2, 3]:\n    total = 0\n    total += n\nprint(total)  # 3, not 6' },
      { text: { en: 'Expecting range(1, 5) to include 5.', ar: 'توقع أن range(1, 5) تشمل 5.' } },
    ],
    checks: ['uq-loop-01', 'uq-loop-03', 'uq-loop-05', 'uq-loop-07', 'op-loop-02'],
    summary: [
      { en: 'range stops before its end value.', ar: 'range تتوقف قبل قيمتها النهائية.' },
      { en: 'Initialise accumulators before the loop.', ar: 'هيّئ المجمِّعات قبل الحلقة.' },
      { en: 'A while loop needs an update inside its body.', ar: 'حلقة while تحتاج تحديثًا داخل جسمها.' },
    ],
    related: ['m1-conditionals', 'm1-lists'],
    exercise: {
      id: 'ex-count-evens',
      prompt: { en: 'Write count_evens(nums) that returns how many numbers in the list are even.', ar: 'اكتب الدالة count_evens(nums) التي ترجع عدد الأعداد الزوجية في القائمة.' },
      starter: 'def count_evens(nums):\n    count = 0\n    # loop over nums here\n    return count\n',
      tests: 'assert count_evens([1, 2, 4, 7]) == 2\nassert count_evens([]) == 0\nassert count_evens([0, -2, 3]) == 2',
      solution: 'def count_evens(nums):\n    count = 0\n    for n in nums:\n        if n % 2 == 0:\n            count += 1\n    return count\n',
      hint: { en: 'n % 2 == 0 is True for even numbers.', ar: 'n % 2 == 0 تكون True للأعداد الزوجية.' },
    },
  },
  {
    id: 'm1-lists', moduleId: 'm1', minutes: 18, topics: ['lists'],
    title: { en: 'Lists', ar: 'القوائم (Lists)' },
    intro: {
      en: 'A list is an ordered, mutable collection. Many list methods change the list in place and return None — knowing which ones do is a classic exam point.',
      ar: 'القائمة مجموعة مرتبة وقابلة للتغيير. كثير من دوال القوائم تغيّر القائمة في مكانها وترجع None — ومعرفة ذلك نقطة اختبار كلاسيكية.',
    },
    objectives: [
      { en: 'Index, slice and test membership in lists.', ar: 'فهرسة القوائم وتقطيعها وفحص العضوية فيها.' },
      { en: 'Know which methods mutate and what they return.', ar: 'معرفة الدوال التي تعدّل وما الذي ترجعه.' },
      { en: 'Understand aliasing vs copying.', ar: 'فهم الـ aliasing مقابل النسخ.' },
    ],
    sections: [
      {
        heading: { en: 'Basics', ar: 'الأساسيات' },
        body: {
          en: 'Lists use the same indexing and slicing as strings, but you CAN change items. `in` checks membership.',
          ar: 'القوائم تستخدم الفهرسة والتقطيع مثل النصوص، لكن يمكنك تغيير عناصرها. و `in` تفحص العضوية.',
        },
        code: 'scores = [88, 92, 75, 96, 81]\nprint(scores[3], scores[-1], scores[1:3])\nscores[0] = 90\nprint(scores, 75 in scores)',
        output: '96 81 [92, 75]\n[90, 92, 75, 96, 81] True',
      },
      {
        heading: { en: 'Methods: mutate vs return', ar: 'الدوال: تعديل مقابل إرجاع' },
        body: {
          en: '`append`, `extend`, `insert`, `remove`, `sort`, `reverse` change the list and return None. `pop` changes it AND returns the removed item. `count` and `index` only read. `index` raises ValueError when the value is missing; `count` returns 0.\n\nUse the demo below: pick a method, run it, and compare the return value with the updated list.',
          ar: '`append` و `extend` و `insert` و `remove` و `sort` و `reverse` تغيّر القائمة وترجع None. و `pop` تغيّرها وترجع العنصر المحذوف. أما `count` و `index` فللقراءة فقط. و `index` ترفع ValueError إذا لم توجد القيمة، بينما `count` ترجع 0.\n\nاستخدم العرض التالي: اختر دالة وشغّلها وقارن القيمة المرجعة بالقائمة بعد التحديث.',
        },
        code: 'scores = [88, 92, 75]\nresult = scores.sort()\nprint(result, scores)\nprint(sorted([3, 1, 2]))',
        output: 'None [75, 88, 92]\n[1, 2, 3]',
        visual: 'list-methods',
      },
      {
        heading: { en: 'Aliasing and copies', ar: 'الـ Aliasing والنسخ' },
        body: {
          en: '`b = a` does not copy — both names refer to the same list. Use `a.copy()` or `a[:]` for a new list.',
          ar: '`b = a` لا تنسخ — الاسمان يشيران إلى نفس القائمة. استخدم `a.copy()` أو `a[:]` لقائمة جديدة.',
        },
        code: 'a = [1, 2]\nb = a\nc = a.copy()\nb.append(3)\nprint(a, c)',
        output: '[1, 2, 3] [1, 2]',
        visual: 'references',
      },
      {
        heading: { en: 'List comprehensions', ar: 'الـ List comprehensions' },
        body: {
          en: '`[expression for item in iterable if condition]` builds a new list in one line.',
          ar: '`[expression for item in iterable if condition]` تبني قائمة جديدة في سطر واحد.',
        },
        code: 'nums = [1, 2, 3, 4, 5]\nprint([n * n for n in nums if n % 2 == 1])',
        output: '[1, 9, 25]',
      },
    ],
    mistakes: [
      { text: { en: 'scores = scores.sort() makes scores None.', ar: 'scores = scores.sort() تجعل scores تساوي None.' }, code: 'scores = [3, 1]\nscores = scores.sort()\nprint(scores)' },
      { text: { en: 'nums.index(7) when 7 is missing raises ValueError (it never returns -1).', ar: 'nums.index(7) مع عدم وجود 7 ترفع ValueError (ولا ترجع -1).' } },
      { text: { en: 'append(list) nests a list; use extend to add items.', ar: 'append(list) تضيف قائمة متداخلة؛ استخدم extend لإضافة العناصر.' } },
    ],
    checks: ['uq-mcq3-01', 'uq-lsd-01', 'uq-lsd-02', 'uq-lsd-10', 'op-list-01'],
    summary: [
      { en: 'Lists are ordered and mutable.', ar: 'القوائم مرتبة وقابلة للتغيير.' },
      { en: 'Most mutating methods return None; pop returns the item.', ar: 'معظم دوال التعديل ترجع None، و pop ترجع العنصر.' },
      { en: 'b = a shares one list; a.copy() makes a new one.', ar: 'b = a تشارك قائمة واحدة، و a.copy() تنشئ جديدة.' },
    ],
    related: ['m1-sets', 'm1-dicts', 'm1-strings'],
    exercise: {
      id: 'ex-top-three',
      prompt: { en: 'Write top_three(scores) that returns the three highest scores, largest first, WITHOUT changing the original list.', ar: 'اكتب الدالة top_three(scores) التي ترجع أعلى ثلاث درجات من الأكبر للأصغر، دون تغيير القائمة الأصلية.' },
      starter: 'def top_three(scores):\n    pass\n',
      tests: 'data = [70, 95, 88, 60, 99]\nassert top_three(data) == [99, 95, 88]\nassert data == [70, 95, 88, 60, 99], "the original list must not change"\nassert top_three([5, 1]) == [5, 1]',
      solution: 'def top_three(scores):\n    return sorted(scores, reverse=True)[:3]\n',
      hint: { en: 'sorted() returns a new list; slice the first three.', ar: 'sorted() ترجع قائمة جديدة؛ خذ أول ثلاثة بالتقطيع.' },
    },
  },
  {
    id: 'm1-sets', moduleId: 'm1', minutes: 10, topics: ['sets'],
    title: { en: 'Sets', ar: 'المجموعات (Sets)' },
    intro: {
      en: 'A set is an unordered collection of unique values. It is ideal for removing duplicates and for fast membership tests.',
      ar: 'الـ set مجموعة غير مرتبة من القيم الفريدة. مثالية لحذف التكرار وللفحص السريع للعضوية.',
    },
    objectives: [
      { en: 'Create sets and remove duplicates.', ar: 'إنشاء sets وحذف التكرار.' },
      { en: 'Use union, intersection and difference.', ar: 'استخدام الاتحاد والتقاطع والفرق.' },
      { en: 'Know that sets have no indexing.', ar: 'معرفة أن الـ sets لا تدعم الفهرسة.' },
    ],
    sections: [
      {
        heading: { en: 'Unique and unordered', ar: 'فريدة وغير مرتبة' },
        body: {
          en: 'Duplicates disappear. Because sets are unordered, `s[0]` is a TypeError. `{}` is an empty DICT — use `set()` for an empty set.',
          ar: 'التكرار يختفي. ولأن الـ sets غير مرتبة فإن `s[0]` يسبب TypeError. و `{}` قاموس فارغ — استخدم `set()` لمجموعة فارغة.',
        },
        code: 'nums = {1, 2, 2, 3, 3, 3}\nprint(len(nums))\nprint(sorted(set([5, 1, 5, 2])))\nprint(type({}).__name__, type(set()).__name__)',
        output: '3\n[1, 2, 5]\ndict set',
      },
      {
        heading: { en: 'Set operations', ar: 'عمليات المجموعات' },
        body: {
          en: '`a | b` union, `a & b` intersection, `a - b` difference (in a but not in b), `a ^ b` symmetric difference.',
          ar: '`a | b` الاتحاد، `a & b` التقاطع، `a - b` الفرق (في a وليس في b)، `a ^ b` الفرق المتماثل.',
        },
        code: 'a = {1, 2, 3}\nb = {3, 4, 5}\nprint(len(a | b), a & b, a - b)',
        output: '5 {3} {1, 2}',
      },
    ],
    mistakes: [
      { text: { en: 'Indexing a set: s[0] raises TypeError.', ar: 'فهرسة الـ set: s[0] ترفع TypeError.' }, code: 's = {1, 2}\nprint(s[0])' },
      { text: { en: 'Using {} expecting an empty set.', ar: 'استخدام {} على أنها set فارغة.' } },
    ],
    checks: ['uq-lsd-03', 'uq-lsd-04', 'uq-lsd-08', 'op-set-02'],
    summary: [
      { en: 'Sets hold unique values with no order.', ar: 'الـ sets تحتوي قيمًا فريدة بلا ترتيب.' },
      { en: '| & - give union, intersection, difference.', ar: '| & - تعطي الاتحاد والتقاطع والفرق.' },
      { en: 'Empty set: set(), not {}.', ar: 'المجموعة الفارغة: set() وليس {}.' },
    ],
    related: ['m1-lists', 'm1-dicts'],
  },
  {
    id: 'm1-dicts', moduleId: 'm1', minutes: 15, topics: ['dicts'],
    title: { en: 'Dictionaries', ar: 'القواميس (Dictionaries)' },
    intro: {
      en: 'A dictionary maps keys to values. Lookups are by key, not position. Keys must be unique and hashable (str, int, tuple — not list).',
      ar: 'القاموس يربط مفاتيح بقيم. البحث يتم بالمفتاح وليس بالموقع. المفاتيح يجب أن تكون فريدة و hashable (str و int و tuple — وليس list).',
    },
    objectives: [
      { en: 'Add, update, read and delete entries.', ar: 'إضافة العناصر وتحديثها وقراءتها وحذفها.' },
      { en: 'Use keys(), values(), items() and get().', ar: 'استخدام keys() و values() و items() و get().' },
      { en: 'Know that "in" checks keys.', ar: 'معرفة أن "in" تفحص المفاتيح.' },
    ],
    sections: [
      {
        heading: { en: 'Reading and writing', ar: 'القراءة والكتابة' },
        body: {
          en: '`d[key] = value` adds or overwrites. `d[key]` reads but raises KeyError if missing; `d.get(key, default)` is the safe version. `del d[key]` removes (KeyError if missing).',
          ar: '`d[key] = value` تضيف أو تستبدل. `d[key]` تقرأ لكنها ترفع KeyError إذا لم يوجد المفتاح، و `d.get(key, default)` النسخة الآمنة. `del d[key]` تحذف (KeyError إذا لم يوجد).',
        },
        code: 'grades = {"Aisha": 88, "Omar": 92}\ngrades["Sara"] = 79\ngrades["Omar"] = 95\nprint(grades)\nprint(grades.get("Laila"), grades.get("Laila", 0))',
        output: "{'Aisha': 88, 'Omar': 95, 'Sara': 79}\nNone 0",
      },
      {
        heading: { en: 'Views and membership', ar: 'العروض (views) والعضوية' },
        body: {
          en: '`in` checks KEYS only. Use `.values()` to search values. `.items()` gives (key, value) pairs — the usual way to loop. Try the dictionary demo.',
          ar: '`in` تفحص المفاتيح فقط. استخدم `.values()` للبحث في القيم. و `.items()` تعطي أزواج (مفتاح، قيمة) — الطريقة المعتادة للمرور. جرّب عرض القواميس.',
        },
        code: 'grades = {"Aisha": 88, "Omar": 92}\nprint("Aisha" in grades, 88 in grades, 88 in grades.values())\nfor name, g in grades.items():\n    print(name, g)',
        output: 'True False True\nAisha 88\nOmar 92',
        visual: 'dict-methods',
      },
    ],
    mistakes: [
      { text: { en: 'del on a missing key raises KeyError.', ar: 'del على مفتاح غير موجود ترفع KeyError.' }, code: 'd = {"a": 1}\ndel d["b"]' },
      { text: { en: 'Using a list as a key (TypeError: unhashable).', ar: 'استخدام list كمفتاح (TypeError: unhashable).' } },
      { text: { en: 'Checking a value with "in d" instead of "in d.values()".', ar: 'فحص قيمة بـ "in d" بدل "in d.values()".' } },
    ],
    checks: ['uq-lsd-05', 'uq-lsd-06', 'uq-lsd-07', 'op-dict-02'],
    summary: [
      { en: 'Dicts map unique, hashable keys to values.', ar: 'القواميس تربط مفاتيح فريدة و hashable بقيم.' },
      { en: 'get() avoids KeyError; d[key] does not.', ar: 'get() تتجنب KeyError، أما d[key] فلا.' },
      { en: '"in" checks keys only.', ar: '"in" تفحص المفاتيح فقط.' },
    ],
    related: ['m2-dicts', 'm1-sets'],
  },
];
