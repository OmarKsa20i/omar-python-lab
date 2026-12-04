import type { Module, Topic } from './types';

// To add a new module later (e.g. Math for AI), add it here, add its topics below,
// and add a lessons file in ./lessons. The validator checks every reference.
export const modules: Module[] = [
  {
    id: 'm1',
    number: 1,
    title: { en: 'Python Basics', ar: 'أساسيات Python' },
    description: {
      en: 'Scripts and notebooks, variables, types, strings, operators, errors, conditionals, loops, and the core collections: lists, sets and dictionaries.',
      ar: 'السكربتات والـ Notebooks، المتغيرات، الأنواع، النصوص، العمليات، الأخطاء، الشروط، الحلقات، والمجموعات الأساسية: list و set و dict.',
    },
  },
  {
    id: 'm2',
    number: 2,
    title: { en: 'Functions, Files & Dictionaries', ar: 'الدوال والملفات والقواميس' },
    description: {
      en: 'Writing functions, parameters and return values, scope, docstrings, built-ins, working with dictionaries, reading and writing files, and handling errors.',
      ar: 'كتابة الدوال، المعاملات والقيم المرجعة، النطاق (scope)، الـ docstrings، الدوال الجاهزة، التعامل مع القواميس، قراءة وكتابة الملفات، ومعالجة الأخطاء.',
    },
  },
  {
    id: 'm3',
    number: 3,
    title: { en: 'Data Collection & Processing', ar: 'جمع البيانات ومعالجتها' },
    description: {
      en: 'Choosing data structures, processing and cleaning records, tabular data, transformations, and a first look at pandas.',
      ar: 'اختيار هياكل البيانات، معالجة السجلات وتنظيفها، البيانات الجدولية، التحويلات، ومقدمة في pandas.',
    },
  },
  {
    id: 'm4',
    number: 4,
    title: { en: 'Classes & Inheritance', ar: 'الأصناف والوراثة' },
    description: {
      en: 'Classes and objects, attributes and methods, constructors, encapsulation, properties, inheritance vs composition, special methods, polymorphism, ABCs and duck typing.',
      ar: 'الأصناف والكائنات، الخصائص والدوال، الـ constructor، التغليف، الـ properties، الوراثة مقابل التركيب، الدوال الخاصة، تعدد الأشكال، الأصناف المجردة و duck typing.',
    },
  },
  {
    id: 'm5',
    number: 5,
    title: { en: 'Introduction to Data Science', ar: 'مقدمة في علم البيانات' },
    description: {
      en: 'What data analysis is, datasets, exploring data, basic visualization, a typical workflow, and the common tools.',
      ar: 'ما هو تحليل البيانات، مجموعات البيانات، استكشاف البيانات، التمثيل البصري البسيط، سير العمل المعتاد، والأدوات الشائعة.',
    },
  },
];

export const topics: Topic[] = [
  { id: 'intro', moduleId: 'm1', title: { en: 'Python, scripts & notebooks', ar: 'Python والسكربتات والـ Notebooks' } },
  { id: 'variables', moduleId: 'm1', title: { en: 'Variables & types', ar: 'المتغيرات والأنواع' } },
  { id: 'strings', moduleId: 'm1', title: { en: 'Strings', ar: 'النصوص (Strings)' } },
  { id: 'operators', moduleId: 'm1', title: { en: 'Operators & expressions', ar: 'العمليات والتعابير' } },
  { id: 'errors', moduleId: 'm1', title: { en: 'Errors & type conversion', ar: 'الأخطاء وتحويل الأنواع' } },
  { id: 'conditionals', moduleId: 'm1', title: { en: 'Conditionals', ar: 'الجمل الشرطية' } },
  { id: 'loops', moduleId: 'm1', title: { en: 'Loops', ar: 'الحلقات التكرارية' } },
  { id: 'lists', moduleId: 'm1', title: { en: 'Lists', ar: 'القوائم (Lists)' } },
  { id: 'sets', moduleId: 'm1', title: { en: 'Sets', ar: 'المجموعات (Sets)' } },
  { id: 'dicts', moduleId: 'm1', title: { en: 'Dictionaries', ar: 'القواميس (Dictionaries)' } },
  { id: 'functions', moduleId: 'm2', title: { en: 'Functions', ar: 'الدوال' } },
  { id: 'scope', moduleId: 'm2', title: { en: 'Scope & docstrings', ar: 'النطاق والـ docstrings' } },
  { id: 'builtins', moduleId: 'm2', title: { en: 'Built-ins & modules', ar: 'الدوال الجاهزة والوحدات' } },
  { id: 'files', moduleId: 'm2', title: { en: 'Files', ar: 'الملفات' } },
  { id: 'exceptions', moduleId: 'm2', title: { en: 'Error handling', ar: 'معالجة الأخطاء' } },
  { id: 'processing', moduleId: 'm3', title: { en: 'Data processing & cleaning', ar: 'معالجة البيانات وتنظيفها' } },
  { id: 'pandas', moduleId: 'm3', title: { en: 'Tabular data & pandas', ar: 'البيانات الجدولية و pandas' } },
  { id: 'classes', moduleId: 'm4', title: { en: 'Classes & objects', ar: 'الأصناف والكائنات' } },
  { id: 'encapsulation', moduleId: 'm4', title: { en: 'Encapsulation & properties', ar: 'التغليف والـ properties' } },
  { id: 'inheritance', moduleId: 'm4', title: { en: 'Inheritance & composition', ar: 'الوراثة والتركيب' } },
  { id: 'special-methods', moduleId: 'm4', title: { en: 'Special methods', ar: 'الدوال الخاصة (dunder)' } },
  { id: 'polymorphism', moduleId: 'm4', title: { en: 'Polymorphism, ABCs & duck typing', ar: 'تعدد الأشكال والأصناف المجردة و duck typing' } },
  { id: 'data-science', moduleId: 'm5', title: { en: 'Data science workflow', ar: 'سير عمل علم البيانات' } },
];

export const topicById = (id: string) => topics.find((t) => t.id === id);
export const moduleById = (id: string) => modules.find((m) => m.id === id);
