import type { Lesson } from '../types';

export const m2Lessons: Lesson[] = [
  {
    id: 'm2-functions', moduleId: 'm2', minutes: 18, topics: ['functions'],
    title: { en: 'Functions, Parameters & Return Values', ar: 'الدوال والمعاملات والقيم المرجعة' },
    intro: {
      en: 'A function is a named block of code you can call many times. Defining it with def does not run it; calling it does. return sends a value back and ends the function immediately.',
      ar: 'الدالة كتلة كود لها اسم تستدعيها مرات عديدة. تعريفها بـ def لا يشغّلها؛ استدعاؤها هو الذي يشغّلها. و return ترجع قيمة وتُنهي الدالة فورًا.',
    },
    objectives: [
      { en: 'Define and call functions.', ar: 'تعريف الدوال واستدعاؤها.' },
      { en: 'Use positional, keyword and default arguments.', ar: 'استخدام الوسائط الموضعية والمسماة والافتراضية.' },
      { en: 'Distinguish return from print.', ar: 'التمييز بين return و print.' },
    ],
    sections: [
      {
        heading: { en: 'Define, then call', ar: 'عرّف ثم استدعِ' },
        body: {
          en: 'Parameters are the names in the definition; arguments are the values you pass when calling.',
          ar: 'المعاملات (parameters) هي الأسماء في التعريف؛ والوسائط (arguments) هي القيم التي تمررها عند الاستدعاء.',
        },
        code: 'def greet(name):\n    return f"Hello, {name}"\n\nprint("Program started")\nprint(greet("Omar"))',
        output: 'Program started\nHello, Omar',
      },
      {
        heading: { en: 'Arguments: positional, keyword, default', ar: 'الوسائط: موضعية ومسماة وافتراضية' },
        body: {
          en: 'Positional arguments match by order, keyword arguments by name. A default value is used only when the argument is not passed. Never use a mutable default like [] — use None instead.',
          ar: 'الوسائط الموضعية تُطابق بالترتيب، والمسماة بالاسم. القيمة الافتراضية تُستخدم فقط إذا لم يُمرَّر الوسيط. لا تستخدم قيمة افتراضية قابلة للتغيير مثل [] — استخدم None بدلًا منها.',
        },
        code: 'def power(base, exp=2):\n    return base ** exp\n\nprint(power(5), power(2, 10), power(exp=3, base=2))',
        output: '25 1024 8',
      },
      {
        heading: { en: 'return vs print', ar: 'return مقابل print' },
        body: {
          en: '`print` shows text; `return` gives a value back to the caller. A function without return returns None. Code after return in the same block never runs.',
          ar: '`print` تعرض نصًا؛ و `return` ترجع قيمة لمن استدعى الدالة. الدالة بدون return ترجع None. والكود بعد return في نفس الكتلة لا يُنفَّذ أبدًا.',
        },
        code: 'def show(x):\n    print(x * 2)\n\ndef double(x):\n    return x * 2\n    print("never runs")\n\na = show(3)\nb = double(3)\nprint(a, b)',
        output: '6\nNone 6',
      },
      {
        heading: { en: 'The call stack', ar: 'مكدس الاستدعاءات' },
        body: {
          en: 'Each call creates a new frame with its own local variables. When the function returns, its frame disappears. Step through the visual to watch frames appear and disappear.',
          ar: 'كل استدعاء ينشئ إطارًا (frame) جديدًا بمتغيراته المحلية. عند رجوع الدالة يختفي إطارها. تابع العرض المرئي لترى الإطارات تظهر وتختفي.',
        },
        code: 'def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))',
        output: '24',
        visual: 'call-stack',
      },
    ],
    mistakes: [
      { text: { en: 'return inside a loop ends the function on the first iteration.', ar: 'return داخل الحلقة تُنهي الدالة في أول دورة.' }, code: 'def total(nums):\n    s = 0\n    for n in nums:\n        s += n\n        return s\nprint(total([1, 2, 3]))' },
      { text: { en: 'Printing inside a function instead of returning, then using the result.', ar: 'الطباعة داخل الدالة بدل الإرجاع ثم استخدام النتيجة.' } },
      { text: { en: 'Mutable default arguments are shared between calls.', ar: 'القيم الافتراضية القابلة للتغيير تُشارك بين الاستدعاءات.' } },
    ],
    checks: ['uq-func-01', 'uq-func-02', 'uq-func-04', 'uq-func-07', 'op-func-04'],
    summary: [
      { en: 'def defines; calling runs.', ar: 'def تعرّف؛ الاستدعاء يشغّل.' },
      { en: 'return ends the function and gives a value back; no return means None.', ar: 'return تُنهي الدالة وترجع قيمة؛ وبدونها ترجع None.' },
      { en: 'Each call gets its own frame.', ar: 'كل استدعاء له إطاره الخاص.' },
    ],
    related: ['m2-scope', 'm2-builtins'],
    exercise: {
      id: 'ex-average',
      prompt: { en: 'Write average(nums) that returns the mean of a list, or None for an empty list.', ar: 'اكتب الدالة average(nums) التي ترجع متوسط القائمة، أو None إذا كانت فارغة.' },
      starter: 'def average(nums):\n    pass\n',
      tests: 'assert average([2, 4, 6]) == 4\nassert average([]) is None\nassert abs(average([1, 2]) - 1.5) < 1e-9',
      solution: 'def average(nums):\n    if not nums:\n        return None\n    return sum(nums) / len(nums)\n',
      hint: { en: 'Check "if not nums" first to avoid dividing by zero.', ar: 'افحص "if not nums" أولًا لتجنب القسمة على صفر.' },
    },
  },
  {
    id: 'm2-scope', moduleId: 'm2', minutes: 12, topics: ['scope'],
    title: { en: 'Scope, Local & Global, Docstrings', ar: 'النطاق والمحلي والعام والـ Docstrings' },
    intro: {
      en: 'Scope decides where a name can be seen. Names created inside a function are local to that call. A function can read global names, but assigning to a name makes it local unless you declare it global.',
      ar: 'النطاق يحدد أين يُرى الاسم. الأسماء المنشأة داخل الدالة محلية لذلك الاستدعاء. الدالة تستطيع قراءة الأسماء العامة، لكن الإسناد إلى اسم يجعله محليًا إلا إذا عرّفته global.',
    },
    objectives: [
      { en: 'Predict NameError for local variables used outside.', ar: 'توقع NameError عند استخدام متغير محلي خارج الدالة.' },
      { en: 'Explain UnboundLocalError and the global keyword.', ar: 'شرح UnboundLocalError والكلمة global.' },
      { en: 'Write and read docstrings.', ar: 'كتابة وقراءة الـ docstrings.' },
    ],
    sections: [
      {
        heading: { en: 'Local names stay inside', ar: 'الأسماء المحلية تبقى في الداخل' },
        body: {
          en: 'A local variable exists only while its function runs.',
          ar: 'المتغير المحلي موجود فقط أثناء تشغيل دالته.',
        },
        code: 'def calculate():\n    result = 42\n    return result\n\nprint(calculate())\nprint(result)',
        output: '42',
        error: 'NameError',
      },
      {
        heading: { en: 'Reading vs assigning globals', ar: 'قراءة العام مقابل الإسناد إليه' },
        body: {
          en: 'Reading a global is fine. If the function assigns to the name anywhere, Python treats it as local in the whole function. To change a global, declare `global name` — but prefer returning values instead.',
          ar: 'قراءة المتغير العام لا مشكلة فيها. إذا أسندت الدالة إلى الاسم في أي مكان، يعامله Python كمحلي في كامل الدالة. لتغيير متغير عام صرّح بـ `global name` — والأفضل إرجاع القيم بدلًا من ذلك.',
        },
        code: 'count = 0\n\ndef inc():\n    global count\n    count += 1\n\ndef inc_pure(c):\n    return c + 1\n\ninc()\nprint(count, inc_pure(count))',
        output: '1 2',
      },
      {
        heading: { en: 'Docstrings', ar: 'الـ Docstrings' },
        body: {
          en: 'The first string inside a function is its docstring. `help(f)` displays it; `f.__doc__` holds it.',
          ar: 'أول نص داخل الدالة هو الـ docstring. و `help(f)` تعرضه، و `f.__doc__` تحتفظ به.',
        },
        code: 'def average(nums):\n    """Return the mean of a non-empty list of numbers."""\n    return sum(nums) / len(nums)\n\nprint(average.__doc__)',
        output: 'Return the mean of a non-empty list of numbers.',
      },
    ],
    mistakes: [
      { text: { en: 'count += 1 inside a function without global → UnboundLocalError.', ar: 'count += 1 داخل الدالة بدون global ← UnboundLocalError.' }, code: 'count = 0\ndef inc():\n    count += 1\ninc()' },
      { text: { en: 'Expecting a local variable to exist after the function returns.', ar: 'توقع بقاء المتغير المحلي بعد رجوع الدالة.' } },
    ],
    checks: ['uq-func-03', 'uq-func-05', 'ch-scope-01', 'op-scope-03'],
    summary: [
      { en: 'Names assigned in a function are local.', ar: 'الأسماء المُسندة داخل الدالة محلية.' },
      { en: 'global lets you rebind a module-level name (use sparingly).', ar: 'global تسمح بتغيير الاسم العام (استخدمها بحذر).' },
      { en: 'Docstrings document functions; help() shows them.', ar: 'الـ docstrings توثّق الدوال، و help() تعرضها.' },
    ],
    related: ['m2-functions'],
  },
  {
    id: 'm2-builtins', moduleId: 'm2', minutes: 10, topics: ['builtins'],
    title: { en: 'Built-in Functions & Modules', ar: 'الدوال الجاهزة والوحدات (Modules)' },
    intro: {
      en: 'Python ships with many built-in functions (len, sum, max, sorted…) and a standard library of modules (math, random, csv…) that you import.',
      ar: 'Python يأتي بدوال جاهزة كثيرة (len و sum و max و sorted…) ومكتبة قياسية من الوحدات (math و random و csv…) تستوردها.',
    },
    objectives: [
      { en: 'Use common built-ins.', ar: 'استخدام الدوال الجاهزة الشائعة.' },
      { en: 'Know what each import form defines.', ar: 'معرفة ما يعرّفه كل شكل من أشكال import.' },
    ],
    sections: [
      {
        heading: { en: 'Useful built-ins', ar: 'دوال جاهزة مفيدة' },
        body: {
          en: '`len`, `sum`, `min`, `max`, `sorted`, `abs`, `round`, `range`, `enumerate`, `zip`, `type`, `isinstance`. `sorted` and `max` accept a `key` function.',
          ar: '`len` و `sum` و `min` و `max` و `sorted` و `abs` و `round` و `range` و `enumerate` و `zip` و `type` و `isinstance`. الدالتان `sorted` و `max` تقبلان دالة `key`.',
        },
        code: 'words = ["kiwi", "fig", "banana"]\nprint(len(words), sorted(words, key=len), max(words, key=len))\nprint(list(zip([1, 2], ["a", "b"])))',
        output: "3 ['fig', 'kiwi', 'banana'] banana\n[(1, 'a'), (2, 'b')]",
      },
      {
        heading: { en: 'Import forms', ar: 'أشكال import' },
        body: {
          en: '`import math` defines the name `math` (use `math.sqrt`). `from math import sqrt` defines only `sqrt` — the name `math` is NOT defined. `import math as m` defines `m`.',
          ar: '`import math` تعرّف الاسم `math` (استخدم `math.sqrt`). و `from math import sqrt` تعرّف `sqrt` فقط — والاسم `math` غير معرّف. و `import math as m` تعرّف `m`.',
        },
        code: 'import math\nfrom math import sqrt\nimport statistics as st\nprint(math.floor(2.7), sqrt(16), st.mean([1, 2, 3]))',
        output: '2 4.0 2',
      },
    ],
    mistakes: [
      { text: { en: 'Using math.sqrt after only "from math import sqrt" → NameError.', ar: 'استخدام math.sqrt بعد "from math import sqrt" فقط ← NameError.' } },
      { text: { en: 'Naming your own variable list, sum or max hides the built-in.', ar: 'تسمية متغيرك list أو sum أو max يخفي الدالة الجاهزة.' } },
    ],
    checks: ['uq-oop-03', 'op-bi-01', 'op-bi-03'],
    summary: [
      { en: 'Built-ins cover most everyday needs.', ar: 'الدوال الجاهزة تغطي معظم الاحتياجات اليومية.' },
      { en: 'from X import y defines y, not X.', ar: 'from X import y تعرّف y وليس X.' },
    ],
    related: ['m2-functions', 'm3-tabular'],
  },
  {
    id: 'm2-dicts', moduleId: 'm2', minutes: 14, topics: ['dicts', 'processing'],
    title: { en: 'Working with Dictionaries', ar: 'العمل مع القواميس' },
    intro: {
      en: 'Dictionaries shine for counting, grouping and representing records. This lesson covers the patterns you will use again and again.',
      ar: 'القواميس ممتازة للعدّ والتجميع وتمثيل السجلات. هذا الدرس يغطي الأنماط التي ستستخدمها كثيرًا.',
    },
    objectives: [
      { en: 'Count and group with get().', ar: 'العدّ والتجميع باستخدام get().' },
      { en: 'Work with nested dicts and lists of dicts.', ar: 'التعامل مع القواميس المتداخلة وقوائم القواميس.' },
      { en: 'Use update() and dict comprehensions.', ar: 'استخدام update() و dict comprehensions.' },
    ],
    sections: [
      {
        heading: { en: 'Counting pattern', ar: 'نمط العدّ' },
        body: {
          en: '`counts[k] = counts.get(k, 0) + 1` starts each new key at 0. Open it in the Lab and watch the dict grow step by step.',
          ar: '`counts[k] = counts.get(k, 0) + 1` تبدأ كل مفتاح جديد من 0. افتحه في المختبر وراقب القاموس يكبر خطوة بخطوة.',
        },
        code: 'words = ["a", "b", "a", "c", "a"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)',
        output: "{'a': 3, 'b': 1, 'c': 1}",
      },
      {
        heading: { en: 'Records and nesting', ar: 'السجلات والتداخل' },
        body: {
          en: 'A list of dicts is a simple table: each dict is a row. Nested dicts are read one level at a time.',
          ar: 'قائمة القواميس جدول بسيط: كل قاموس صف. والقواميس المتداخلة تُقرأ مستوى بعد مستوى.',
        },
        code: 'students = [\n    {"name": "Omar", "scores": {"python": 92, "math": 85}},\n    {"name": "Aisha", "scores": {"python": 88, "math": 95}},\n]\nfor s in students:\n    print(s["name"], s["scores"]["python"])\nbest = max(students, key=lambda s: s["scores"]["math"])\nprint(best["name"])',
        output: 'Omar 92\nAisha 88\nAisha',
      },
      {
        heading: { en: 'update and comprehensions', ar: 'update والـ comprehensions' },
        body: {
          en: '`update` merges another dict in place (overwriting duplicates). A dict comprehension builds a new dict: `{k: v for ...}`.',
          ar: '`update` تدمج قاموسًا آخر في المكان نفسه (وتستبدل المكرر). والـ dict comprehension تبني قاموسًا جديدًا: `{k: v for ...}`.',
        },
        code: 'prices = {"tea": 5, "coffee": 9}\nprices.update({"coffee": 10, "juice": 7})\ndiscounted = {item: p * 0.5 for item, p in prices.items()}\nprint(prices)\nprint(discounted)',
        output: "{'tea': 5, 'coffee': 10, 'juice': 7}\n{'tea': 2.5, 'coffee': 5.0, 'juice': 3.5}",
        visual: 'dict-methods',
      },
    ],
    mistakes: [
      { text: { en: 'counts[w] += 1 on a new key raises KeyError.', ar: 'counts[w] += 1 على مفتاح جديد ترفع KeyError.' }, code: 'counts = {}\ncounts["a"] += 1' },
      { text: { en: 'Changing a dict’s size while looping over it raises RuntimeError — loop over list(d) instead.', ar: 'تغيير حجم القاموس أثناء المرور عليه يرفع RuntimeError — مرّ على list(d) بدلًا من ذلك.' } },
    ],
    checks: ['op-proc-03', 'op-dict-01', 'op-dict-03', 'ch-dict-01'],
    summary: [
      { en: 'get(k, 0) is the counting/grouping workhorse.', ar: 'get(k, 0) أساس العدّ والتجميع.' },
      { en: 'A list of dicts is a simple table.', ar: 'قائمة القواميس جدول بسيط.' },
      { en: 'update overwrites existing keys.', ar: 'update تستبدل المفاتيح الموجودة.' },
    ],
    related: ['m1-dicts', 'm3-processing'],
    exercise: {
      id: 'ex-word-freq',
      prompt: { en: 'Write word_freq(text) that returns a dict of lowercase word counts. word_freq("The cat the") → {"the": 2, "cat": 1}.', ar: 'اكتب الدالة word_freq(text) التي ترجع قاموسًا بعدد مرات كل كلمة (بأحرف صغيرة). word_freq("The cat the") ← {"the": 2, "cat": 1}.' },
      starter: 'def word_freq(text):\n    counts = {}\n    return counts\n',
      tests: 'assert word_freq("The cat the") == {"the": 2, "cat": 1}\nassert word_freq("") == {}\nassert word_freq("a A a") == {"a": 3}',
      solution: 'def word_freq(text):\n    counts = {}\n    for w in text.lower().split():\n        counts[w] = counts.get(w, 0) + 1\n    return counts\n',
      hint: { en: 'Lowercase the text, split it, and use counts.get(w, 0) + 1.', ar: 'حوّل النص لأحرف صغيرة وقسّمه واستخدم counts.get(w, 0) + 1.' },
    },
  },
  {
    id: 'm2-files', moduleId: 'm2', minutes: 14, topics: ['files'],
    title: { en: 'Reading & Writing Files', ar: 'قراءة الملفات وكتابتها' },
    intro: {
      en: 'Files let data outlive your program. Open a file with a mode, read or write, and always close it — the with statement does the closing for you.',
      ar: 'الملفات تجعل البيانات تبقى بعد انتهاء البرنامج. افتح الملف بوضع معيّن، اقرأ أو اكتب، وأغلقه دائمًا — وجملة with تغلقه نيابةً عنك.',
    },
    objectives: [
      { en: 'Choose modes r, w and a.', ar: 'اختيار الأوضاع r و w و a.' },
      { en: 'Read whole files, lines, and iterate line by line.', ar: 'قراءة الملف كاملًا أو أسطره أو المرور عليه سطرًا سطرًا.' },
      { en: 'Handle missing files.', ar: 'التعامل مع الملفات غير الموجودة.' },
    ],
    sections: [
      {
        heading: { en: 'Modes and with', ar: 'الأوضاع وجملة with' },
        body: {
          en: '`"r"` read (default; error if missing), `"w"` write (creates or EMPTIES the file), `"a"` append (adds to the end). `with open(...) as f:` closes the file automatically, even if an error happens.',
          ar: '`"r"` قراءة (الافتراضي؛ خطأ إذا لم يوجد)، `"w"` كتابة (تنشئ الملف أو تفرّغه)، `"a"` إضافة (في النهاية). و `with open(...) as f:` تغلق الملف تلقائيًا حتى لو حدث خطأ.',
        },
        code: 'with open("notes.txt", "w") as f:\n    f.write("first\\n")\nwith open("notes.txt", "a") as f:\n    f.write("second\\n")\nwith open("notes.txt") as f:\n    print(f.read(), end="")',
        output: 'first\nsecond',
      },
      {
        heading: { en: 'Reading line by line', ar: 'القراءة سطرًا سطرًا' },
        body: {
          en: 'Iterating over a file gives lines that still end with "\\n". Use `strip()` to clean them. `readlines()` returns a list of lines.',
          ar: 'المرور على الملف يعطي أسطرًا تنتهي بـ "\\n". استخدم `strip()` لتنظيفها. و `readlines()` ترجع قائمة بالأسطر.',
        },
        code: 'with open("scores.txt", "w") as f:\n    f.write("Omar,92\\nAisha,88\\n")\n\ntotal = 0\nwith open("scores.txt") as f:\n    for line in f:\n        name, score = line.strip().split(",")\n        total += int(score)\nprint(total)',
        output: '180',
      },
      {
        heading: { en: 'When the file is missing', ar: 'عندما يكون الملف غير موجود' },
        body: {
          en: 'Opening a missing file for reading raises FileNotFoundError. Catch it if the file is optional.',
          ar: 'فتح ملف غير موجود للقراءة يرفع FileNotFoundError. التقطه إذا كان الملف اختياريًا.',
        },
        code: 'try:\n    with open("settings.txt") as f:\n        data = f.read()\nexcept FileNotFoundError:\n    data = "defaults"\nprint(data)',
        output: 'defaults',
      },
    ],
    mistakes: [
      { text: { en: 'Opening with "w" when you meant "a" erases the file.', ar: 'الفتح بـ "w" بدل "a" يمسح الملف.' } },
      { text: { en: 'Forgetting that write() does not add a newline.', ar: 'نسيان أن write() لا تضيف سطرًا جديدًا.' } },
      { text: { en: 'Comparing lines without strip(): "Omar\\n" != "Omar".', ar: 'مقارنة الأسطر دون strip(): "Omar\\n" لا تساوي "Omar".' } },
    ],
    checks: ['op-file-01', 'op-file-02', 'op-file-03', 'op-file-04'],
    summary: [
      { en: 'r reads, w overwrites, a appends.', ar: 'r للقراءة، w تكتب من جديد، a تضيف.' },
      { en: 'with closes files for you.', ar: 'with تغلق الملفات تلقائيًا.' },
      { en: 'Lines keep their "\\n" until you strip it.', ar: 'الأسطر تحتفظ بـ "\\n" حتى تحذفها بـ strip.' },
    ],
    related: ['m2-exceptions', 'm3-tabular'],
  },
  {
    id: 'm2-exceptions', moduleId: 'm2', minutes: 14, topics: ['exceptions'],
    title: { en: 'Handling Errors: try / except', ar: 'معالجة الأخطاء: try / except' },
    intro: {
      en: 'Exceptions stop your program unless you handle them. try/except lets you recover from expected problems — like bad input or a missing file — instead of crashing.',
      ar: 'الاستثناءات توقف البرنامج ما لم تعالجها. try/except تتيح لك التعافي من المشكلات المتوقعة — مثل مدخلات خاطئة أو ملف مفقود — بدل التوقف.',
    },
    objectives: [
      { en: 'Catch specific exceptions.', ar: 'التقاط استثناءات محددة.' },
      { en: 'Use else and finally.', ar: 'استخدام else و finally.' },
      { en: 'Raise your own exceptions.', ar: 'رفع استثناءاتك الخاصة.' },
    ],
    sections: [
      {
        heading: { en: 'try / except', ar: 'try / except' },
        body: {
          en: 'When an error happens inside try, the rest of the try block is skipped and the first matching except runs. Catch the most specific exception you expect — not everything.',
          ar: 'عند حدوث خطأ داخل try يُتخطى باقي الكتلة ويُنفَّذ أول except مطابق. التقط الاستثناء المحدد الذي تتوقعه — وليس كل شيء.',
        },
        code: 'def to_int(text):\n    try:\n        return int(text)\n    except ValueError:\n        print(f"{text!r} is not a whole number")\n        return None\n\nprint(to_int("12"), to_int("3.5"))',
        output: "'3.5' is not a whole number\n12 None",
      },
      {
        heading: { en: 'else and finally', ar: 'else و finally' },
        body: {
          en: '`else` runs only if no exception happened. `finally` ALWAYS runs — even after return — which makes it right for cleanup.',
          ar: '`else` تُنفَّذ فقط إذا لم يحدث استثناء. و `finally` تُنفَّذ دائمًا — حتى بعد return — لذلك تناسب التنظيف.',
        },
        code: 'def divide(a, b):\n    try:\n        result = a / b\n    except ZeroDivisionError:\n        return "cannot divide by zero"\n    else:\n        return result\n    finally:\n        print("done:", a, b)\n\nprint(divide(6, 3))\nprint(divide(1, 0))',
        output: 'done: 6 3\n2.0\ndone: 1 0\ncannot divide by zero',
      },
      {
        heading: { en: 'raise', ar: 'raise' },
        body: {
          en: 'Use `raise` to signal a problem your function cannot handle. Choose a fitting type, such as ValueError for a bad value.',
          ar: 'استخدم `raise` للإشارة إلى مشكلة لا تستطيع دالتك معالجتها. اختر نوعًا مناسبًا مثل ValueError للقيمة غير الصالحة.',
        },
        code: 'def set_score(value):\n    if not 0 <= value <= 100:\n        raise ValueError("score must be 0-100")\n    return value\n\ntry:\n    set_score(150)\nexcept ValueError as e:\n    print("Error:", e)',
        output: 'Error: score must be 0-100',
      },
    ],
    mistakes: [
      { text: { en: 'A bare except: hides real bugs (even typos). Catch specific exceptions.', ar: 'except: بدون نوع يخفي أخطاء حقيقية (حتى الأخطاء الإملائية). التقط استثناءات محددة.' } },
      { text: { en: 'Putting a general except Exception before a specific one makes the specific one unreachable.', ar: 'وضع except Exception العام قبل المحدد يجعل المحدد غير قابل للوصول.' } },
    ],
    checks: ['op-exc-01', 'op-exc-02', 'ch-exc-01', 'ch-exc-02'],
    summary: [
      { en: 'Catch specific exceptions you expect.', ar: 'التقط الاستثناءات المحددة التي تتوقعها.' },
      { en: 'else = no error; finally = always.', ar: 'else = لا خطأ؛ finally = دائمًا.' },
      { en: 'raise signals problems to the caller.', ar: 'raise تبلّغ المستدعي بالمشكلة.' },
    ],
    related: ['m1-errors', 'm2-files'],
    exercise: {
      id: 'ex-safe-div',
      prompt: { en: 'Write safe_divide(a, b) that returns a / b, or None when b is 0. Use try/except.', ar: 'اكتب الدالة safe_divide(a, b) التي ترجع a / b أو None إذا كان b صفرًا. استخدم try/except.' },
      starter: 'def safe_divide(a, b):\n    return a / b\n',
      tests: 'assert safe_divide(6, 3) == 2\nassert safe_divide(1, 0) is None',
      solution: 'def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n',
      hint: { en: 'Dividing by zero raises ZeroDivisionError.', ar: 'القسمة على صفر ترفع ZeroDivisionError.' },
    },
  },
];
