import type { Lesson } from '../types';

export const m4Lessons: Lesson[] = [
  {
    id: 'm4-classes', moduleId: 'm4', minutes: 18, topics: ['classes'],
    title: { en: 'Classes, Objects, Attributes & Methods', ar: 'الأصناف والكائنات والخصائص والدوال' },
    intro: {
      en: 'A class is a blueprint; an object (instance) is one thing built from it. Objects bundle data (attributes) with behaviour (methods).',
      ar: 'الصنف (class) مخطط؛ والكائن (instance) شيء واحد مبني منه. الكائنات تجمع البيانات (الخصائص) مع السلوك (الدوال).',
    },
    objectives: [
      { en: 'Define a class with __init__ and methods.', ar: 'تعريف صنف بـ __init__ ودوال.' },
      { en: 'Explain self.', ar: 'شرح self.' },
      { en: 'Distinguish instance and class attributes; is vs ==.', ar: 'التمييز بين خصائص الكائن والصنف؛ و is مقابل ==.' },
    ],
    sections: [
      {
        heading: { en: 'The constructor and self', ar: 'الـ constructor و self' },
        body: {
          en: '`__init__` runs when you create an object and sets up its attributes. `self` is the object the method was called on: `acc.deposit(50)` is really `Account.deposit(acc, 50)`.',
          ar: '`__init__` تُنفَّذ عند إنشاء الكائن وتهيئ خصائصه. و `self` هو الكائن الذي استُدعيت عليه الدالة: `acc.deposit(50)` تعني فعليًا `Account.deposit(acc, 50)`.',
        },
        code: 'class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n\nacc = Account("Omar")\nacc.deposit(50)\nprint(acc.owner, acc.deposit(25))',
        output: 'Omar 75',
        visual: 'class-object',
      },
      {
        heading: { en: 'Each object has its own state', ar: 'لكل كائن حالته الخاصة' },
        body: {
          en: 'Instance attributes (set on self) belong to one object. Class attributes (set in the class body) are shared by all objects.',
          ar: 'خصائص الكائن (المُسندة إلى self) تخص كائنًا واحدًا. وخصائص الصنف (في جسم الصنف) تشترك فيها كل الكائنات.',
        },
        code: 'class Student:\n    school = "Omar Python Lab"   # class attribute\n\n    def __init__(self, name):\n        self.name = name          # instance attribute\n\na = Student("Aisha")\nb = Student("Laila")\nprint(a.name, b.name, a.school == b.school)',
        output: 'Aisha Laila True',
      },
      {
        heading: { en: 'Identity vs equality', ar: 'الهوية مقابل التساوي' },
        body: {
          en: '`==` asks “same value?”; `is` asks “same object?”. Use `is` for None checks: `if x is None:`.',
          ar: '`==` تسأل "نفس القيمة؟"، و `is` تسأل "نفس الكائن؟". استخدم `is` لفحص None: `if x is None:`.',
        },
        code: 'a = [1, 2]\nb = [1, 2]\nc = a\nprint(a == b, a is b, a is c)\nx = None\nprint(x is None)',
        output: 'True False True\nTrue',
      },
    ],
    mistakes: [
      { text: { en: 'Forgetting self in a method definition → TypeError when called.', ar: 'نسيان self في تعريف الدالة ← TypeError عند الاستدعاء.' } },
      { text: { en: 'Writing name = name instead of self.name = name in __init__ (the attribute is never stored).', ar: 'كتابة name = name بدل self.name = name في __init__ (لا تُخزَّن الخاصية).' } },
    ],
    checks: ['op-cls-01', 'op-cls-02', 'op-cls-03', 'uq-oop-08'],
    summary: [
      { en: 'A class is a blueprint; objects are instances.', ar: 'الصنف مخطط والكائنات نسخ منه.' },
      { en: '__init__ sets up attributes on self.', ar: '__init__ تهيئ الخصائص على self.' },
      { en: '== compares values; is compares identity.', ar: '== تقارن القيم؛ is تقارن الهوية.' },
    ],
    related: ['m4-encapsulation', 'm4-inheritance'],
    exercise: {
      id: 'ex-rectangle',
      prompt: { en: 'Create a class Rectangle with width and height, and methods area() and perimeter().', ar: 'أنشئ صنفًا Rectangle له width و height ودالتان area() و perimeter().' },
      starter: 'class Rectangle:\n    def __init__(self, width, height):\n        pass\n',
      tests: 'r = Rectangle(3, 4)\nassert r.area() == 12\nassert r.perimeter() == 14\nassert Rectangle(1, 1).area() == 1',
      solution: 'class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n    def perimeter(self):\n        return 2 * (self.width + self.height)\n',
      hint: { en: 'Store the values on self in __init__, then use self.width in the methods.', ar: 'خزّن القيم على self في __init__ ثم استخدم self.width في الدوال.' },
    },
  },
  {
    id: 'm4-encapsulation', moduleId: 'm4', minutes: 14, topics: ['encapsulation'],
    title: { en: 'Encapsulation, Properties & Setters', ar: 'التغليف والـ Properties والـ Setters' },
    intro: {
      en: 'Encapsulation means an object protects its own data. Python relies on conventions (_name), name mangling (__name), and properties that validate values.',
      ar: 'التغليف يعني أن الكائن يحمي بياناته. Python يعتمد على الأعراف (_name)، و name mangling (__name)، والـ properties التي تتحقق من القيم.',
    },
    objectives: [
      { en: 'Explain _name and __name.', ar: 'شرح _name و __name.' },
      { en: 'Write a property with a validating setter.', ar: 'كتابة property مع setter يتحقق من القيمة.' },
    ],
    sections: [
      {
        heading: { en: '_internal and __mangled', ar: '_داخلي و __مُعدَّل الاسم' },
        body: {
          en: 'One underscore is a convention: “internal, don’t touch”. Two underscores trigger name mangling: inside class Student, `self.__secret` is stored as `_Student__secret`, so `obj.__secret` fails from outside.',
          ar: 'شرطة واحدة عُرف: "داخلي، لا تلمسه". وشرطتان تفعّلان name mangling: داخل الصنف Student تُخزَّن `self.__secret` باسم `_Student__secret`، لذلك يفشل `obj.__secret` من الخارج.',
        },
        code: 'class Student:\n    def __init__(self, name):\n        self.name = name\n        self._note = "internal"\n        self.__secret = 42\n\na = Student("Aisha")\nprint(a._note, a._Student__secret)\nprint(hasattr(a, "__secret"))',
        output: 'internal 42\nFalse',
      },
      {
        heading: { en: 'Properties and setters', ar: 'الـ Properties والـ Setters' },
        body: {
          en: '`@property` makes a method look like an attribute. `@x.setter` runs whenever someone assigns `obj.x = value` — including inside `__init__` — so validation happens everywhere.',
          ar: '`@property` تجعل الدالة تبدو كخاصية. و `@x.setter` تُنفَّذ كلما أسند أحد `obj.x = value` — بما في ذلك داخل `__init__` — فيتم التحقق في كل مكان.',
        },
        code: 'class Exam:\n    def __init__(self, score):\n        self.score = score          # goes through the setter\n\n    @property\n    def score(self):\n        return self._score\n\n    @score.setter\n    def score(self, value):\n        if not 0 <= value <= 100:\n            raise ValueError("score must be 0-100")\n        self._score = value\n\ne = Exam(88)\ne.score = 95\nprint(e.score)\ntry:\n    Exam(-40)\nexcept ValueError as err:\n    print("rejected:", err)',
        output: '95\nrejected: score must be 0-100',
      },
    ],
    mistakes: [
      { text: { en: 'A property without a setter is read-only: assigning raises AttributeError.', ar: 'الـ property بدون setter للقراءة فقط: الإسناد يرفع AttributeError.' } },
      { text: { en: 'Inside the getter, returning self.score instead of self._score → infinite recursion.', ar: 'إرجاع self.score بدل self._score داخل الـ getter ← تعاود لا نهائي.' } },
    ],
    checks: ['uq-oop-01', 'uq-oop-02', 'op-enc-01', 'op-enc-02'],
    summary: [
      { en: '_name = convention; __name = name mangling.', ar: '_name عُرف؛ __name تعديل الاسم.' },
      { en: 'Setters validate every assignment, including in __init__.', ar: 'الـ setters تتحقق من كل إسناد بما فيه داخل __init__.' },
    ],
    related: ['m4-classes', 'm4-special'],
  },
  {
    id: 'm4-inheritance', moduleId: 'm4', minutes: 16, topics: ['inheritance'],
    title: { en: 'Inheritance & Composition', ar: 'الوراثة والتركيب' },
    intro: {
      en: 'Inheritance models “is a” (a Student is a Person). Composition models “has a” (a Course has students). Say the relationship out loud to choose.',
      ar: 'الوراثة تمثل علاقة "هو" (الطالب هو شخص). والتركيب يمثل علاقة "يملك" (الدورة تملك طلابًا). قل العلاقة بصوت عالٍ لتختار.',
    },
    objectives: [
      { en: 'Create subclasses and override methods.', ar: 'إنشاء أصناف فرعية وإعادة تعريف الدوال.' },
      { en: 'Call super().__init__.', ar: 'استدعاء super().__init__.' },
      { en: 'Choose composition for has-a relationships.', ar: 'اختيار التركيب لعلاقات "يملك".' },
    ],
    sections: [
      {
        heading: { en: 'Subclasses and super()', ar: 'الأصناف الفرعية و super()' },
        body: {
          en: 'A subclass inherits everything from its parent and can override methods. Call `super().__init__(...)` so the parent sets up its attributes.',
          ar: 'الصنف الفرعي يرث كل شيء من الأب ويمكنه إعادة تعريف الدوال. استدعِ `super().__init__(...)` ليهيئ الأب خصائصه.',
        },
        code: 'class Person:\n    def __init__(self, name):\n        self.name = name\n\n    def describe(self):\n        return self.name\n\nclass Student(Person):\n    def __init__(self, name, major):\n        super().__init__(name)\n        self.major = major\n\n    def describe(self):\n        return f"{self.name} ({self.major})"\n\ns = Student("Omar", "AI")\nprint(s.describe(), isinstance(s, Person))',
        output: 'Omar (AI) True',
      },
      {
        heading: { en: 'Composition', ar: 'التركيب' },
        body: {
          en: 'Store one object as an attribute of another. A Course is not a kind of Student — it HAS students.',
          ar: 'خزّن كائنًا كخاصية في كائن آخر. الدورة ليست نوعًا من الطلاب — بل تملك طلابًا.',
        },
        code: 'class Student:\n    def __init__(self, name):\n        self.name = name\n\nclass Course:\n    def __init__(self, title):\n        self.title = title\n        self.students = []\n\n    def enroll(self, student):\n        self.students.append(student)\n\npy = Course("Python")\npy.enroll(Student("Aisha"))\npy.enroll(Student("Laila"))\nprint(py.title, [s.name for s in py.students])',
        output: "Python ['Aisha', 'Laila']",
      },
    ],
    mistakes: [
      { text: { en: 'Forgetting super().__init__ → the parent’s attributes are missing (AttributeError later).', ar: 'نسيان super().__init__ ← خصائص الأب مفقودة (AttributeError لاحقًا).' } },
      { text: { en: 'Using inheritance for has-a relationships.', ar: 'استخدام الوراثة لعلاقات "يملك".' } },
    ],
    checks: ['uq-oop-04', 'op-inh-01', 'op-inh-02', 'op-inh-04'],
    summary: [
      { en: '"is a" → inheritance; "has a" → composition.', ar: '"هو" ← وراثة؛ "يملك" ← تركيب.' },
      { en: 'Call super().__init__ in subclass constructors.', ar: 'استدعِ super().__init__ في constructor الصنف الفرعي.' },
    ],
    related: ['m4-classes', 'm4-polymorphism'],
  },
  {
    id: 'm4-special', moduleId: 'm4', minutes: 14, topics: ['special-methods'],
    title: { en: 'Special (Dunder) Methods', ar: 'الدوال الخاصة (Dunder)' },
    intro: {
      en: 'Special methods like __str__, __len__ and __eq__ let your objects work with Python’s built-in syntax: print, len, ==, +, [ ] and more.',
      ar: 'الدوال الخاصة مثل __str__ و __len__ و __eq__ تجعل كائناتك تعمل مع صيغ Python الجاهزة: print و len و == و + و [ ] وغيرها.',
    },
    objectives: [
      { en: 'Implement __str__ and __repr__ correctly.', ar: 'كتابة __str__ و __repr__ بشكل صحيح.' },
      { en: 'Support len(), indexing, == and +.', ar: 'دعم len() والفهرسة و == و +.' },
    ],
    sections: [
      {
        heading: { en: '__str__ and __repr__', ar: '__str__ و __repr__' },
        body: {
          en: '`print(obj)` uses `__str__`; containers and the console use `__repr__`. Both must RETURN a string. If `__str__` prints instead of returning, the print happens and then a TypeError follows.',
          ar: '`print(obj)` تستخدم `__str__`، والحاويات والطرفية تستخدم `__repr__`. يجب أن ترجع كلتاهما نصًا. إذا كانت `__str__` تطبع بدل أن ترجع، تتم الطباعة ثم يُرفع TypeError.',
        },
        code: 'class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def __str__(self):\n        return f"Student {self.name}"\n\n    def __repr__(self):\n        return f"Student({self.name!r})"\n\ns = Student("Aisha")\nprint(s)\nprint([s])',
        output: "Student Aisha\n[Student('Aisha')]",
      },
      {
        heading: { en: 'len, [ ], == and +', ar: 'len و [ ] و == و +' },
        body: {
          en: '`len(x)` calls `__len__`, `x[i]` calls `__getitem__`, `a == b` calls `__eq__`, `a + b` calls `__add__`.',
          ar: '`len(x)` تستدعي `__len__`، و `x[i]` تستدعي `__getitem__`، و `a == b` تستدعي `__eq__`، و `a + b` تستدعي `__add__`.',
        },
        code: 'class Playlist:\n    def __init__(self, songs):\n        self.songs = list(songs)\n\n    def __len__(self):\n        return len(self.songs)\n\n    def __getitem__(self, i):\n        return self.songs[i]\n\n    def __add__(self, other):\n        return Playlist(self.songs + other.songs)\n\n    def __eq__(self, other):\n        return self.songs == other.songs\n\na = Playlist(["intro", "theme"])\nb = Playlist(["outro"])\nc = a + b\nprint(len(c), c[2], a == Playlist(["intro", "theme"]))',
        output: '3 outro True',
      },
    ],
    mistakes: [
      { text: { en: '__str__ that prints instead of returning.', ar: '__str__ تطبع بدل أن ترجع.' }, code: 'class S:\n    def __str__(self):\n        print("S")\nprint(S())' },
      { text: { en: 'Without __eq__, == compares identity, so two equal-looking objects are not ==.', ar: 'بدون __eq__ تقارن == الهوية، فكائنان متشابهان ليسا متساويين.' } },
    ],
    checks: ['uq-oop-05', 'uq-oop-06', 'op-sm-01', 'op-sm-02'],
    summary: [
      { en: 'Dunder methods connect your class to Python syntax.', ar: 'الدوال الخاصة تربط صنفك بصيغ Python.' },
      { en: '__str__/__repr__ must return strings.', ar: '__str__ و __repr__ يجب أن ترجعا نصوصًا.' },
    ],
    related: ['m4-classes', 'm4-polymorphism'],
  },
  {
    id: 'm4-polymorphism', moduleId: 'm4', minutes: 14, topics: ['polymorphism'],
    title: { en: 'Polymorphism, ABCs & Duck Typing', ar: 'تعدد الأشكال والأصناف المجردة و Duck Typing' },
    intro: {
      en: 'Polymorphism means one call, many behaviours: shape.area() works for any shape. Python offers two styles: duck typing (just have the method) and abstract base classes (a formal contract).',
      ar: 'تعدد الأشكال يعني استدعاءً واحدًا بسلوكيات متعددة: shape.area() تعمل لأي شكل. Python يقدم أسلوبين: duck typing (يكفي وجود الدالة) والأصناف المجردة (عقد رسمي).',
    },
    objectives: [
      { en: 'Write polymorphic code.', ar: 'كتابة كود متعدد الأشكال.' },
      { en: 'Compare ABC errors with duck-typing errors.', ar: 'مقارنة أخطاء ABC بأخطاء duck typing.' },
    ],
    sections: [
      {
        heading: { en: 'Duck typing', ar: 'Duck typing' },
        body: {
          en: '“If it walks like a duck…”: Python does not check the class, only whether the method exists when called. A missing method shows up as AttributeError at call time.',
          ar: '"إذا كان يمشي كالبطة…": Python لا يفحص الصنف، فقط وجود الدالة عند الاستدعاء. الدالة المفقودة تظهر كـ AttributeError وقت الاستدعاء.',
        },
        code: 'class Square:\n    def __init__(self, s):\n        self.s = s\n\n    def area(self):\n        return self.s ** 2\n\nclass Circle:\n    def __init__(self, r):\n        self.r = r\n\n    def area(self):\n        return round(3.14159 * self.r ** 2, 2)\n\nfor shape in [Square(3), Circle(1)]:\n    print(type(shape).__name__, shape.area())',
        output: 'Square 9\nCircle 3.14',
      },
      {
        heading: { en: 'Abstract base classes', ar: 'الأصناف المجردة (ABC)' },
        body: {
          en: 'An ABC declares methods every subclass must implement. Creating an object of a class that still has abstract methods raises TypeError immediately — earlier than duck typing would fail.',
          ar: 'الصنف المجرد يعلن دوالًا يجب على كل صنف فرعي تنفيذها. إنشاء كائن من صنف ما زالت فيه دوال مجردة يرفع TypeError فورًا — أبكر من فشل duck typing.',
        },
        code: 'from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        ...\n\nclass Square(Shape):\n    def __init__(self, s):\n        self.s = s\n\n    def area(self):\n        return self.s ** 2\n\nclass Broken(Shape):\n    pass\n\nprint(Square(2).area())\ntry:\n    Broken()\nexcept TypeError:\n    print("Broken cannot be created")',
        output: '4\nBroken cannot be created',
      },
    ],
    mistakes: [
      { text: { en: 'Expecting an ABC to complain only when the method is called — it complains at creation.', ar: 'توقع أن يعترض الـ ABC عند الاستدعاء فقط — بل يعترض عند الإنشاء.' } },
    ],
    checks: ['uq-oop-07', 'op-poly-01', 'op-poly-02', 'op-poly-03'],
    summary: [
      { en: 'Duck typing: AttributeError when the missing method is called.', ar: 'duck typing: AttributeError عند استدعاء الدالة المفقودة.' },
      { en: 'ABC: TypeError when an incomplete class is instantiated.', ar: 'ABC: TypeError عند إنشاء كائن من صنف ناقص.' },
    ],
    related: ['m4-inheritance', 'm4-special'],
  },
];
