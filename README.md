# Omar Python Lab

**Don't Just Read Code. See How It Works.** — Python Learning & Visualization

🌐 **الموقع:** https://omarksa20i.github.io/omar-python-lab/

موقع تعليمي ثنائي اللغة (عربي / English) لتعلّم Python والتحضير لجزء Python في اختبار تحديد المستوى لتخصص الذكاء الاصطناعي في KAUST Academy.

> ⚠ منصة تعليمية مستقلة. ليست تابعة لـ KAUST Academy ولا تُغني عن موادها الرسمية. قد يحتوي المحتوى على أخطاء — للملاحظات: qnamrte@gmail.com
وش يحتوي Omar Python Lab؟وش يحتوي Omar Python Lab؟

القسم	الوصف
مسار التعلم (Learning Path)	5 وحدات، 29 درسًا، شرح بالعربي والإنجليزي، أمثلة مُتحقق منها باستخدام Python، أخطاء شائعة، اختبارات فهم وتمارين تطبيقية.
مختبر Python (Python Lab)	محرر أكواد تفاعلي يعمل داخل المتصفح باستخدام Pyodide، مع تتبّع التنفيذ خطوة بخطوة: المتغيرات، الكائنات، المراجع وإطارات التنفيذ.
التدريب (Practice)	167 سؤالًا (65 من أسئلة المقرر + 102 سؤال أصلي)، مع فلترة حسب الموضوع والصعوبة، ونمط تدريب متوازن أو يركز على نقاط الضعف.
مراجعة الأخطاء (Mistake Review)	حفظ الأسئلة التي تمت الإجابة عنها بشكل خاطئ، وإمكانية إعادة حلها ومتابعة التحسن.
الاختبارات التجريبية (Mock Exams)	اختبارات قابلة للتخصيص حسب عدد الأسئلة والصعوبة، مع إمكانية تحديد أسئلة للمراجعة وتحليل الأداء حسب الموضوع.
متابعة التقدم (Progress Tracking)	إحصائيات الأداء، مستوى إتقان كل موضوع، توصيات للتحسين، وإمكانية تصدير واستيراد بيانات التقدم.
## التشغيل على جهازك (Run locally)

تحتاج Node.js 24 و Python 3 (مع pandas) لتشغيل الفحوصات.

```powershell
npm install
```

```powershell
npm run dev
```

ثم افتح الرابط اللي يطلع (مثل http://localhost:5173).

## الأوامر (Scripts)

| الأمر | وش يسوي |
|---|---|
| `npm run dev` | تشغيل الموقع للتطوير |
| `npm run build` | بناء نسخة جاهزة للنشر في `dist/` |
| `npm run preview` | معاينة نسخة `dist/` |
| `npm run typecheck` | فحص TypeScript |
| `npm test` | اختبارات المحرك (التقييم، التقدم، المحتوى) |
| `npm run test:tracer` | اختبارات أداة التتبع بـ Python حقيقي |
| `npm run validate` | فحص المحتوى (روابط، ترجمات، إجابات، تكرار) |
| `npm run check:python` | تشغيل كل كود في الموقع بـ Python حقيقي ومقارنة المخرجات |
| `npm run verify` | كل ما سبق + البناء |

## إضافة محتوى (Adding content)

- الأسئلة: `src/data/questions/` — الدروس: `src/data/lessons/` — الوحدات والمواضيع: `src/data/modules.ts`
- بعد أي تعديل شغّل `npm run verify`. أي خطأ في المحتوى أو مخرجات غير صحيحة يوقف الفحص.

## التوثيق (Docs)

- [ARCHITECTURE.md](ARCHITECTURE.md) — كيف بُني الموقع
- [docs/HOSTING.md](docs/HOSTING.md) — النشر المجاني
- [docs/research/](docs/research/) — جرد المصادر، تقرير الاستخراج، جرد الأسئلة
- [TEST_REPORT.md](TEST_REPORT.md) — نتائج الفحوصات
- [FINAL_REPORT.md](FINAL_REPORT.md) — التقرير النهائي

## المطوّر (Developer)

Omar Al-Jahni — [qnamrte@gmail.com](mailto:qnamrte@gmail.com) · [LinkedIn](https://www.linkedin.com/in/omar-al-jahni-477809285/) · [X](https://x.com/omar998a)
