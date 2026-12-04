import type { Bi } from './types';

/**
 * Interactive method demos. `before`, `returns` and `after` are the exact repr() values
 * Python prints; scripts/check_python.py re-runs every demo through real Python to verify them.
 */
export interface MethodDemo {
  id: string;
  kind: 'list' | 'str' | 'dict';
  method: string;
  variable: string;
  setup: string; // e.g. nums = [3, 1, 2]
  call: string; // e.g. nums.append(4)
  before: string;
  returns?: string; // repr of the return value (absent when it raises)
  after: string; // repr of the variable after the call
  mutates: boolean;
  error?: string; // exception class, when the call raises
  explanation: Bi;
  mistake: Bi;
  verifyCode: string;
  verifyOutput?: string;
}

type DemoInput = Omit<MethodDemo, 'verifyCode' | 'verifyOutput' | 'mutates'>;

function demo(d: DemoInput): MethodDemo {
  const mutates = d.before !== d.after;
  if (d.error) {
    return { ...d, mutates, verifyCode: `${d.setup}\nprint(repr(${d.variable}))\n${d.call}`, verifyOutput: d.before };
  }
  return {
    ...d,
    mutates,
    verifyCode: `${d.setup}\nprint(repr(${d.variable}))\nresult = ${d.call}\nprint(repr(result))\nprint(repr(${d.variable}))`,
    verifyOutput: `${d.before}\n${d.returns}\n${d.after}`,
  };
}

export const methodDemos: MethodDemo[] = [
  // ── list ──
  demo({
    id: 'list-append', kind: 'list', method: 'append', variable: 'nums', setup: 'nums = [3, 1, 2]', call: 'nums.append(4)',
    before: '[3, 1, 2]', returns: 'None', after: '[3, 1, 2, 4]',
    explanation: { en: 'Adds one item to the end of the list, changing the list in place. Returns None.', ar: 'تضيف عنصرًا واحدًا في نهاية القائمة وتغيّر القائمة نفسها. ترجع None.' },
    mistake: { en: 'nums = nums.append(4) replaces your list with None.', ar: 'كتابة nums = nums.append(4) تستبدل القائمة بـ None.' },
  }),
  demo({
    id: 'list-append-list', kind: 'list', method: 'append', variable: 'nums', setup: 'nums = [1, 2]', call: 'nums.append([3, 4])',
    before: '[1, 2]', returns: 'None', after: '[1, 2, [3, 4]]',
    explanation: { en: 'append adds its argument as ONE item — a list becomes a nested list.', ar: 'append تضيف الوسيط كعنصر واحد — القائمة تصبح قائمة متداخلة.' },
    mistake: { en: 'Use extend() if you want to add each item separately.', ar: 'استخدم extend() إذا أردت إضافة كل عنصر على حدة.' },
  }),
  demo({
    id: 'list-extend', kind: 'list', method: 'extend', variable: 'nums', setup: 'nums = [1, 2]', call: 'nums.extend([3, 4])',
    before: '[1, 2]', returns: 'None', after: '[1, 2, 3, 4]',
    explanation: { en: 'Adds every item of an iterable to the end, in place. Returns None.', ar: 'تضيف كل عناصر المتسلسلة في النهاية داخل القائمة نفسها. ترجع None.' },
    mistake: { en: 'nums.extend("ab") adds the characters "a" and "b", not the string "ab".', ar: 'nums.extend("ab") تضيف الحرفين "a" و "b" وليس النص "ab".' },
  }),
  demo({
    id: 'list-insert', kind: 'list', method: 'insert', variable: 'nums', setup: 'nums = [10, 20, 30]', call: 'nums.insert(1, 15)',
    before: '[10, 20, 30]', returns: 'None', after: '[10, 15, 20, 30]',
    explanation: { en: 'insert(i, x) puts x before position i; later items shift right. Returns None.', ar: 'insert(i, x) تضع x قبل الموقع i وتُزاح العناصر التالية. ترجع None.' },
    mistake: { en: 'The order is (index, value), not (value, index).', ar: 'الترتيب (الموقع، القيمة) وليس (القيمة، الموقع).' },
  }),
  demo({
    id: 'list-remove', kind: 'list', method: 'remove', variable: 'nums', setup: 'nums = [5, 3, 5, 9]', call: 'nums.remove(5)',
    before: '[5, 3, 5, 9]', returns: 'None', after: '[3, 5, 9]',
    explanation: { en: 'Removes the FIRST item equal to the value. Returns None.', ar: 'تحذف أول عنصر يساوي القيمة فقط. ترجع None.' },
    mistake: { en: 'remove() of a missing value raises ValueError; it does not remove all copies.', ar: 'remove() لقيمة غير موجودة ترفع ValueError، ولا تحذف كل النسخ.' },
  }),
  demo({
    id: 'list-pop', kind: 'list', method: 'pop', variable: 'nums', setup: 'nums = [10, 20, 30]', call: 'nums.pop()',
    before: '[10, 20, 30]', returns: '30', after: '[10, 20]',
    explanation: { en: 'Removes AND returns the last item (or the item at an index: pop(0)).', ar: 'تحذف العنصر الأخير وترجعه (أو العنصر عند موقع معيّن: pop(0)).' },
    mistake: { en: 'pop() on an empty list raises IndexError.', ar: 'pop() على قائمة فارغة ترفع IndexError.' },
  }),
  demo({
    id: 'list-pop-index', kind: 'list', method: 'pop', variable: 'nums', setup: 'nums = [10, 20, 30]', call: 'nums.pop(0)',
    before: '[10, 20, 30]', returns: '10', after: '[20, 30]',
    explanation: { en: 'pop(i) removes and returns the item at index i.', ar: 'pop(i) تحذف وترجع العنصر عند الموقع i.' },
    mistake: { en: 'pop takes an index; remove takes a value.', ar: 'pop تأخذ موقعًا، و remove تأخذ قيمة.' },
  }),
  demo({
    id: 'list-sort', kind: 'list', method: 'sort', variable: 'scores', setup: 'scores = [88, 92, 75]', call: 'scores.sort()',
    before: '[88, 92, 75]', returns: 'None', after: '[75, 88, 92]',
    explanation: { en: 'Sorts the list in place (ascending; reverse=True for descending). Returns None.', ar: 'ترتب القائمة في مكانها (تصاعديًا؛ reverse=True للتنازلي). ترجع None.' },
    mistake: { en: 'scores = scores.sort() makes scores None. Use sorted(scores) if you need a new list.', ar: 'scores = scores.sort() تجعل scores تساوي None. استخدم sorted(scores) إذا أردت قائمة جديدة.' },
  }),
  demo({
    id: 'list-reverse', kind: 'list', method: 'reverse', variable: 'nums', setup: 'nums = [1, 2, 3]', call: 'nums.reverse()',
    before: '[1, 2, 3]', returns: 'None', after: '[3, 2, 1]',
    explanation: { en: 'Reverses the order in place. It does not sort. Returns None.', ar: 'تعكس الترتيب في مكانها ولا ترتب. ترجع None.' },
    mistake: { en: 'reverse() is not "sort descending" — it only flips the current order.', ar: 'reverse() ليست ترتيبًا تنازليًا — فقط تعكس الترتيب الحالي.' },
  }),
  demo({
    id: 'list-count', kind: 'list', method: 'count', variable: 'nums', setup: 'nums = [5, 3, 5, 9]', call: 'nums.count(7)',
    before: '[5, 3, 5, 9]', returns: '0', after: '[5, 3, 5, 9]',
    explanation: { en: 'Returns how many times the value appears. A missing value gives 0, never an error.', ar: 'ترجع عدد مرات ظهور القيمة. القيمة غير الموجودة تعطي 0 دون خطأ.' },
    mistake: { en: 'count does not change the list.', ar: 'count لا تغيّر القائمة.' },
  }),
  demo({
    id: 'list-index', kind: 'list', method: 'index', variable: 'nums', setup: 'nums = [5, 3, 5, 9]', call: 'nums.index(5)',
    before: '[5, 3, 5, 9]', returns: '0', after: '[5, 3, 5, 9]',
    explanation: { en: 'Returns the position of the FIRST matching item.', ar: 'ترجع موقع أول عنصر مطابق.' },
    mistake: { en: 'If the value is missing, index() raises ValueError (it does not return -1).', ar: 'إذا لم توجد القيمة ترفع index() خطأ ValueError (ولا ترجع -1).' },
  }),
  demo({
    id: 'list-index-missing', kind: 'list', method: 'index', variable: 'nums', setup: 'nums = [5, 3, 5, 9]', call: 'nums.index(7)',
    before: '[5, 3, 5, 9]', after: '[5, 3, 5, 9]', error: 'ValueError',
    explanation: { en: '7 is not in the list, so index() raises ValueError.', ar: '7 غير موجودة في القائمة، لذلك ترفع index() خطأ ValueError.' },
    mistake: { en: 'Check with "if 7 in nums:" first, or use count().', ar: 'افحص أولًا بـ "if 7 in nums:" أو استخدم count().' },
  }),
  // ── str ──
  demo({
    id: 'str-split', kind: 'str', method: 'split', variable: 'line', setup: 'line = "a,b,,c"', call: 'line.split(",")',
    before: "'a,b,,c'", returns: "['a', 'b', '', 'c']", after: "'a,b,,c'",
    explanation: { en: 'Returns a NEW list of parts. The string itself never changes (strings are immutable).', ar: 'ترجع قائمة جديدة من الأجزاء. النص نفسه لا يتغير (النصوص immutable).' },
    mistake: { en: 'Two separators in a row give an empty string "" in the result.', ar: 'فاصلان متتاليان ينتجان نصًا فارغًا "" في النتيجة.' },
  }),
  demo({
    id: 'str-split-default', kind: 'str', method: 'split', variable: 'text', setup: 'text = "  hello   world "', call: 'text.split()',
    before: "'  hello   world '", returns: "['hello', 'world']", after: "'  hello   world '",
    explanation: { en: 'With no argument, split() splits on any run of whitespace and drops empty parts.', ar: 'بدون وسيط، تقسم split() عند أي مسافات متتالية وتتجاهل الأجزاء الفارغة.' },
    mistake: { en: 'split(" ") behaves differently: it keeps empty strings.', ar: 'split(" ") تتصرف بشكل مختلف: تُبقي النصوص الفارغة.' },
  }),
  demo({
    id: 'str-join', kind: 'str', method: 'join', variable: 'sep', setup: 'sep = "-"', call: 'sep.join(["2026", "12", "04"])',
    before: "'-'", returns: "'2026-12-04'", after: "'-'",
    explanation: { en: 'Called on the separator; joins a list of strings into one new string.', ar: 'تُستدعى على الفاصل، وتدمج قائمة نصوص في نص جديد.' },
    mistake: { en: 'All items must be strings: "-".join([1, 2]) raises TypeError.', ar: 'يجب أن تكون كل العناصر نصوصًا: "-".join([1, 2]) ترفع TypeError.' },
  }),
  demo({
    id: 'str-strip', kind: 'str', method: 'strip', variable: 'name', setup: 'name = "  Omar \\n"', call: 'name.strip()',
    before: "'  Omar \\n'", returns: "'Omar'", after: "'  Omar \\n'",
    explanation: { en: 'Returns a copy without leading/trailing whitespace (spaces, tabs, newlines).', ar: 'ترجع نسخة بدون المسافات والأسطر الجديدة في البداية والنهاية.' },
    mistake: { en: 'name.strip() alone does nothing useful — assign it: name = name.strip().', ar: 'name.strip() وحدها لا تغيّر شيئًا — أسندها: name = name.strip().' },
  }),
  demo({
    id: 'str-replace', kind: 'str', method: 'replace', variable: 's', setup: 's = "banana"', call: 's.replace("a", "o")',
    before: "'banana'", returns: "'bonono'", after: "'banana'",
    explanation: { en: 'Returns a new string with every match replaced (or only the first n with a third argument).', ar: 'ترجع نصًا جديدًا مع استبدال كل التطابقات (أو أول n فقط بوسيط ثالث).' },
    mistake: { en: 'The original string is unchanged.', ar: 'النص الأصلي لا يتغير.' },
  }),
  demo({
    id: 'str-upper', kind: 'str', method: 'upper', variable: 'code', setup: 'code = "py101"', call: 'code.upper()',
    before: "'py101'", returns: "'PY101'", after: "'py101'",
    explanation: { en: 'Returns an uppercase copy. Digits are unchanged.', ar: 'ترجع نسخة بأحرف كبيرة. الأرقام لا تتغير.' },
    mistake: { en: 'It returns a new string; it does not modify code.', ar: 'ترجع نصًا جديدًا ولا تعدّل code.' },
  }),
  demo({
    id: 'str-lower', kind: 'str', method: 'lower', variable: 'email', setup: 'email = "Omar@Example.COM"', call: 'email.lower()',
    before: "'Omar@Example.COM'", returns: "'omar@example.com'", after: "'Omar@Example.COM'",
    explanation: { en: 'Returns a lowercase copy — useful for case-insensitive comparison.', ar: 'ترجع نسخة بأحرف صغيرة — مفيدة للمقارنة دون حساسية لحالة الأحرف.' },
    mistake: { en: 'Compare a.lower() == b.lower(), not a == b, when case should not matter.', ar: 'قارن a.lower() == b.lower() بدل a == b عندما لا تهم حالة الأحرف.' },
  }),
  // ── dict ──
  demo({
    id: 'dict-keys', kind: 'dict', method: 'keys', variable: 'grades', setup: 'grades = {"Aisha": 88, "Omar": 92}', call: 'grades.keys()',
    before: "{'Aisha': 88, 'Omar': 92}", returns: "dict_keys(['Aisha', 'Omar'])", after: "{'Aisha': 88, 'Omar': 92}",
    explanation: { en: 'Returns a live view of the keys (in insertion order).', ar: 'ترجع عرضًا حيًا (view) للمفاتيح بترتيب الإضافة.' },
    mistake: { en: 'A view is not a list: use list(grades.keys()) if you need indexing.', ar: 'الـ view ليس قائمة: استخدم list(grades.keys()) إذا احتجت الفهرسة.' },
  }),
  demo({
    id: 'dict-values', kind: 'dict', method: 'values', variable: 'grades', setup: 'grades = {"Aisha": 88, "Omar": 92}', call: 'grades.values()',
    before: "{'Aisha': 88, 'Omar': 92}", returns: 'dict_values([88, 92])', after: "{'Aisha': 88, 'Omar': 92}",
    explanation: { en: 'Returns a view of the values.', ar: 'ترجع عرضًا للقيم.' },
    mistake: { en: '88 in grades checks KEYS; use 88 in grades.values() for values.', ar: '88 in grades تفحص المفاتيح؛ استخدم 88 in grades.values() للقيم.' },
  }),
  demo({
    id: 'dict-items', kind: 'dict', method: 'items', variable: 'grades', setup: 'grades = {"Aisha": 88, "Omar": 92}', call: 'grades.items()',
    before: "{'Aisha': 88, 'Omar': 92}", returns: "dict_items([('Aisha', 88), ('Omar', 92)])", after: "{'Aisha': 88, 'Omar': 92}",
    explanation: { en: 'Returns (key, value) pairs — perfect for "for name, grade in grades.items():".', ar: 'ترجع أزواج (مفتاح، قيمة) — مناسبة لـ "for name, grade in grades.items():".' },
    mistake: { en: 'Looping over the dict itself gives keys only.', ar: 'المرور على القاموس نفسه يعطي المفاتيح فقط.' },
  }),
  demo({
    id: 'dict-get', kind: 'dict', method: 'get', variable: 'grades', setup: 'grades = {"Aisha": 88, "Omar": 92}', call: 'grades.get("Sara")',
    before: "{'Aisha': 88, 'Omar': 92}", returns: 'None', after: "{'Aisha': 88, 'Omar': 92}",
    explanation: { en: 'Returns the value for a key, or None if the key is missing — no KeyError.', ar: 'ترجع قيمة المفتاح، أو None إذا لم يوجد — دون KeyError.' },
    mistake: { en: 'grades["Sara"] would raise KeyError.', ar: 'grades["Sara"] سترفع KeyError.' },
  }),
  demo({
    id: 'dict-get-default', kind: 'dict', method: 'get', variable: 'grades', setup: 'grades = {"Aisha": 88, "Omar": 92}', call: 'grades.get("Sara", 0)',
    before: "{'Aisha': 88, 'Omar': 92}", returns: '0', after: "{'Aisha': 88, 'Omar': 92}",
    explanation: { en: 'The second argument is the default returned for a missing key. The dict is not changed.', ar: 'الوسيط الثاني هو القيمة الافتراضية للمفتاح المفقود. القاموس لا يتغير.' },
    mistake: { en: 'get() does not add the key to the dict.', ar: 'get() لا تضيف المفتاح للقاموس.' },
  }),
  demo({
    id: 'dict-update', kind: 'dict', method: 'update', variable: 'grades', setup: 'grades = {"Aisha": 88, "Omar": 92}', call: 'grades.update({"Omar": 95, "Sara": 79})',
    before: "{'Aisha': 88, 'Omar': 92}", returns: 'None', after: "{'Aisha': 88, 'Omar': 95, 'Sara': 79}",
    explanation: { en: 'Adds new keys and overwrites existing ones, in place. Returns None.', ar: 'تضيف مفاتيح جديدة وتستبدل الموجودة، داخل القاموس نفسه. ترجع None.' },
    mistake: { en: 'Existing values are overwritten without warning.', ar: 'القيم الموجودة تُستبدل دون تحذير.' },
  }),
];
