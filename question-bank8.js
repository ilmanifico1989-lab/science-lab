/* بنك أسئلة الصف الثامن داخل مختبر العلوم (قرار عبدالله 2026-12-21):
   1) «بنك أسئلة الدرس» تحت كل درس ثامن، مصنفًا بالنوع، والإجابة
      مخفية تظهر بضغطة.
   2) «التدريب العام» في كل مادة: أسئلة جميع الأبواب، تصفية بالباب
      والنوع، وضع دراسة (سؤال/إجابة) وخلط.
   3) للأستاذ فقط «إنشاء اختبار من البنك»: اختيار أبواب/دروس/أنواع
      وعدد أسئلة ودرجة لكل سؤال، واختبار قابل للطباعة مع نسخة
      إجابات منفصلة.
   التربية الوطنية خارج الخدمة فلا بنك لها. البيانات في
   grade8/question-bank8-data.js بصيغة window.__QB8 ولا تُلمس هنا.
   طبقة مستقلة لا تعدّل آلية الدرس ولا التنقل ولا خانة التحضير:
   تحقن خاناتها في مواضعها وتراقب تبدل الشاشة، ورجوع الهاتف من
   طبقتها يغلقها وحدها (تُحمّل قبل lab-back.js لهذا). */
(function () {
  "use strict";
  var SUBJ = {
    "العلوم": "science", "الرياضيات": "math", "اللغة العربية": "arabic",
    "اللغة الإنجليزية": "english", "التربية الإسلامية": "islamic",
    "القرآن الكريم": "quran", "الحاسوب": "computer",
    "الجغرافيا": "geography", "التاريخ": "history"
  };
  var LABEL = {};
  Object.keys(SUBJ).forEach(function (k) { LABEL[SUBJ[k]] = k; });
  var ORD = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس",
    "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر"];
  /* عناوين أبواب مواد grade8-native من بياناتها نفسها؛ العلوم
     تُلتقط عناوين أبوابها من شاشتها وتُحفظ. */
  var TERM_GLOBALS = {
    math: ["__MATH8_TERM1", "__MATH8_TERM2"], arabic: ["__AR8_TERM1", "__AR8_TERM2"],
    english: ["__EN8_TERM1", "__EN8_TERM2"], islamic: ["__IS8_TERM1", "__IS8_TERM2"],
    quran: ["__QR8_TERM1", "__QR8_TERM2"], computer: ["__C8_TERM1", "__C8_TERM2"],
    geography: ["__GE8_TERM1", "__GE8_TERM2"], history: ["__HI8_TERM1", "__HI8_TERM2"]
  };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function isTeacher() {
    try { return sessionStorage.getItem("lab-role.v1") === "teacher"; }
    catch (e) { return false; }
  }
  /* تطبيع صيغة البيانات: الاستخراج الفعلي يعطي door عنوانًا نصيًا
     وlesson مفتاحًا نصيًا («1:1.1» فصل:باب.درس، ورياضيات/عربي
     «m8|math|1:1.1»، وعلوم «81.1» باب عالمي 81–93.درس)، والعينة
     أرقامًا. نوحّدها هنا دون لمس ملف البيانات:
     _doorId هوية باب فريدة عبر الفصلين، _doorNum رقمه في شاشته،
     _lessonNum رقم الدرس في بابه، _doorLabel اسمه المعروض. */
  function clean(s) { return String(s == null ? "" : s).replace(/\*\*/g, ""); }
  function normalize(key, it) {
    var CANON = { "صح/خطأ": "صح أو خطأ", "إكمال": "أكمل",
      "اختيار": "اختيار من متعدد", "صِل": "مطابقة", "عرّف": "تعريف",
      "علل": "علّل" };
    var out = { door: it.door, lesson: it.lesson, title: it.title,
      type: CANON[it.type] || it.type, q: clean(it.q), a: it.a == null ? null : clean(it.a),
      src: it.src, _term: 0, _doorId: null, _doorNum: 0, _lessonNum: 0,
      _doorLabel: "" };
    var lesson = String(it.lesson == null ? "" : it.lesson);
    var m = /^(?:m8\|(?:math|ar)\|)?(\d+):(\d+)\.(\d+)$/.exec(lesson);
    if (m) {
      out._term = +m[1]; out._doorNum = +m[2]; out._lessonNum = +m[3];
      out._doorId = out._doorNum;
      var dt = String(it.door || "");
      out._doorLabel = /^الباب\s/.test(dt) ? dt :
        "الباب " + (ORD[out._doorNum - 1] || out._doorNum) + (dt ? ": " + dt : "");
      return out;
    }
    m = /^(\d+)\.(\d+)$/.exec(lesson);
    if (m && key === "science" && +m[1] >= 81) {
      var gid = +m[1];
      out._doorId = gid;
      out._term = gid <= 88 ? 1 : 2;
      out._doorNum = gid <= 88 ? gid - 80 : gid - 88;
      out._lessonNum = +m[2];
      out._doorLabel = String(it.door || ("الباب " + out._doorNum));
      return out;
    }
    out._doorNum = parseInt(it.door, 10) || 0;
    out._lessonNum = parseInt(it.lesson, 10) || 0;
    out._doorId = out._doorNum || String(it.door || "");
    out._doorLabel = typeof it.door === "string" && it.door && !out._doorNum ?
      it.door : doorLabel(key, out._doorNum);
    return out;
  }

  var LC_GLOBALS = {
    math: "__MATH8_LC", arabic: "__AR8_LC", english: "__EN8_LC",
    islamic: "__IS8_LC", quran: "__QR8_LC", computer: "__C8_LC",
    geography: "__GE8_LC", history: "__HI8_LC"
  };
  function lcKeyFor(key, term, door, lesson) {
    var k = term + ":" + door + "." + lesson;
    if (key === "math") return "m8|math|" + k;
    if (key === "arabic") return "m8|ar|" + k;
    return k;
  }
  /* تنويع بنك كل درس (عبدالله 2026-12-21): صح أو خطأ وأكمل وصل
     وعرّف واختيار من متعدد في كل درس، ولكل مادة خاصيتها (رياضيات
     مسائل، عربي إعراب، إنجليزية مفردات، قرآن مفردات وأحكام، حاسوب
     تطبيق). كل سؤال مشتق من أزواج مصطلح/تعريف وعبارات عرض الدرس
     وملخصه وخريطته نفسه، وإجابته نص ذلك الموضع، ومصدره موسوم؛
     العبارة الخاطئة في صح/خطأ تبديل تعريفين من الدرس نفسه وتصويبها
     في الإجابة. */
  function derivedItems(key, existing) {
    if (key === "science" || !LC_GLOBALS[key]) return [];
    var lcAll = window[LC_GLOBALS[key]] || {};
    var have = {}, perLesson = {}, perTypes = {};
    existing.forEach(function (it) {
      have[norm(it.q)] = 1;
      var lk = it._term + ":" + it._doorNum + "." + it._lessonNum;
      perLesson[lk] = (perLesson[lk] || 0) + 1;
      perTypes[lk] = perTypes[lk] || {};
      perTypes[lk][it.type] = (perTypes[lk][it.type] || 0) + 1;
    });
    var GENERIC = /^(طريقة أخرى|المعنى|مثال|ملاحظة|تنبيه|الحل|الإجابة|شرح الدرس|العرض|المقدمة|الخلاصة|أولا|ثانيا|ثالثا|رابعا|خامسا|سادسا|سابعا|ثامنا)$/;
    function noisy(x) {
      var w = x.split(" ");
      return w.length > 6 && w.filter(function (v) {
        return v.length === 1;
      }).length / w.length > 0.32;
    }
    var out = [];
    (TERM_GLOBALS[key] || []).forEach(function (g, ti) {
      (window[g] || []).forEach(function (door) {
        (door.lessons || []).forEach(function (title, li) {
          var term = ti + 1, lesson = li + 1;
          var lc = lcAll[lcKeyFor(key, term, door.n, lesson)] || {};
          var lk = term + ":" + door.n + "." + lesson;
          var haveTypes = perTypes[lk] || {};
          var cand = {}, candSeen = {};
          function add(type, q, a, src) {
            q = clean(q); a = clean(a);
            if (!q || !a || a.length > 520 || have[norm(q)] ||
                candSeen[norm(q)]) return;
            candSeen[norm(q)] = 1;
            cand[type] = cand[type] || [];
            cand[type].push({ type: type, q: q, a: a, src: src });
          }
          /* أزواج مصطلح/تعريف من أقسام العرض والخريطة */
          var pairs = [], pairSeen = {};
          function addPair(term, def, src) {
            term = clean(term).replace(/^[0-9٠-٩]+[.、)\-]\s*/, "")
              .replace(/^[«"']|[»"']$/g, "").trim();
            def = clean(def).replace(/\*[^*]*\*/g, "").trim();
            if (term.length < 2 || term.length > 45 || def.length < 8 ||
                def.length > 200 || term.split(" ").length > 4 ||
                GENERIC.test(term) || /[؟?]$/.test(def) ||
                /^(تأمل|لاحظ|اكتب|أوجد|احسب|يعرب|يُعرب)(\s|$)/.test(term) || /^(شمالا|جنوبا|شرقا|غربا|اسمها|خبرها|عواملها|أنواعها|أقسامها)$/.test(term) ||
                noisy(term + " " + def) || pairSeen[norm(term)]) return;
            pairSeen[norm(term)] = 1;
            pairs.push({ term: term, def: def, src: src });
          }
          var secs = (lc.prep && lc.prep.sections) || lc.sections || [];
          var statements = [];
          secs.forEach(function (sec) {
            var head = clean(sec.h || "").replace(/^\d+\s*[.\-)]\s*/, "");
            if (/تقويم/.test(head)) return;
            var src = "من تحضير الدرس" + (head ? " — قسم: " + head : "");
            [].concat(sec.p ? [sec.p] : [], sec.b || []).forEach(function (b) {
              var x = clean(b), m;
              if (x.length < 14 || x.length > 340 || noisy(x)) return;
              if (key === "english" &&
                  (m = /^([A-Za-z][A-Za-z' \-]{1,40}?)\s*(?:\([^)]*\))?\s*—\s*(.+)$/.exec(x)))
                addPair(m[1], m[2], src);
              else if ((m = /^([^:：]{2,45}?)[:：]\s*(.{10,})$/.exec(x)))
                addPair(m[1], m[2], src);
              else if ((m = /^([^:：.]{2,45}?)\s+(?:هو|هي)\s+(.{10,})$/.exec(x)))
                addPair(m[1], m[2], src);
              else if ((m = /(?:يسمى|تسمى|يُسمى|تُسمى)\s+([^،.]{2,40})/.exec(x)))
                addPair(m[1], x, src);
              if (x.length >= 30 && x.length <= 200 && !/[؟?]$/.test(x) &&
                  !/^(س|ج)[:：]/.test(x))
                statements.push({ x: x, src: src, head: head });
              /* خاصية المادة من نص القسم نفسه */
              if (key === "arabic" && /(مرفوع|منصوب|مجرور|مجزوم)/.test(x) &&
                  /مثل[:：]/.test(x))
                add("إعراب", "أعرب ما ورد في مثال الدرس وبيّن علامته: " +
                  x.split(/مثل[:：]/)[1].trim().slice(0, 140), x, src);
              if (key === "quran" && /أحكام/.test(head) &&
                  (m = /^\d+\.\s*\(([^)]+)\)\s*(.+)$/.exec(x)))
                add("استخراج وتعيين",
                  "استخرج حكم التلاوة في قوله: «" + m[1] + "».", x, src);
              if (key === "computer" && /نشاط عملي|تطبيق/.test(head) &&
                  x.length <= 240)
                add("تطبيق", "طبّق عمليًا كما في نشاط الدرس: " + x, x, src);
              if (/لأن/.test(x)) {
                var before = x.split(/لأن/)[0].replace(/[،,]\s*$/, "").trim();
                if (before.length >= 18 && before.length <= 160)
                  add("تعليل", "علّل: " + before + ".", x, src);
              }
            });
          });
          var map = lc.map || {};
          (map.branches || []).forEach(function (br) {
            if (!br.t || !(br.kids || []).length) return;
            (br.kids || []).forEach(function (k) {
              var x = clean(k), m;
              if ((m = /^([^:：]{2,45}?)[:：]\s*(.{6,})$/.exec(x)))
                addPair(m[1], m[2], "من خريطة مفاهيم الدرس");
              else if (x.length >= 8 && x.length <= 120)
                addPair(br.t, x, "من خريطة مفاهيم الدرس");
            });
            if (key === "english")
              add("ذكر وتعداد", 'List the points of "' + br.t + '" in this lesson.',
                br.kids.join(" — "), "من خريطة مفاهيم الدرس");
            else
              add("ذكر وتعداد", "اذكر نقاط «" + br.t + "» في هذا الدرس.",
                br.kids.join(" — "), "من خريطة مفاهيم الدرس");
          });
          (lc.summary || []).forEach(function (s) {
            var x = clean(s), m;
            if ((m = /^([^:：]{2,45}?)[:：]\s*(.{8,})$/.exec(x)))
              addPair(m[1], m[2], "من ملخص الدرس");
            if (x.length >= 30 && x.length <= 200 && !noisy(x))
              statements.unshift({ x: x, src: "من ملخص الدرس", head: "" });
          });
          if (key === "math") {
            var openList = (lc.open && lc.open["اذكر"]) || [];
            openList.forEach(function (o) {
              if (o && o.q && o.a && /[0-9٠-٩]/.test(o.q))
                add("مسألة", String(o.q).replace(/^\([^)]*\)\s*/, ""),
                  o.a, "من أسئلة الدرس المفتوحة");
            });
          }
          var en = key === "english";
          var sensitive = /صفات الله|الرسل|أبي بكر|الصحابة/.test(title || "");
          /* عرّف / أكمل / اختيار من متعدد من الأزواج */
          pairs.forEach(function (p, pi) {
            if (en) {
              add("مطابقة ومفردات", 'What is the meaning of "' + p.term + '"?',
                p.def, p.src);
              add("تعريف", 'Define: "' + p.term + '".', p.def, p.src);
              add("إكمال", "Complete: The word ...... means «" + p.def + "».",
                p.term, p.src);
            } else {
              add("تعريف", "عرّف: " + p.term + ".", p.def, p.src);
              add("إكمال", "أكمل الفراغ: يُقصد بـ«......» : " + p.def,
                p.term, p.src);
              if (key === "quran" ||
                  (key === "arabic" && /قراءة|نصوص/.test(door.t || "")))
                add("مفردات ومعنى", "ما معنى: «" + p.term + "»؟", p.def, p.src);
            }
            var others = pairs.filter(function (o, oi) {
              return oi !== pi && norm(o.def) !== norm(p.def) &&
                o.def.length <= 140;
            });
            if (others.length >= 2 && p.def.length <= 140) {
              var opts = [p.def, others[0].def, others[1].def];
              var rot = (lesson + pi) % 3;
              opts = opts.slice(rot).concat(opts.slice(0, rot));
              var letters = en ? ["a", "b", "c"] : ["أ", "ب", "ج"];
              var ansIdx = opts.indexOf(p.def);
              add("اختيار من متعدد",
                (en ? 'Choose the correct meaning of "' + p.term + '":\n'
                    : "اختر التعريف الصحيح لـ«" + p.term + "»:\n") +
                opts.map(function (o, oi) {
                  return "(" + letters[oi] + ") " + o;
                }).join("\n"),
                "(" + letters[ansIdx] + ") " + p.def, p.src);
            }
          });
          /* صل (مطابقة): ثلاثة أو أربعة أزواج بتعريفات قصيرة */
          var matchPairs = pairs.filter(function (p) {
            return p.def.length <= 110 && p.term.length <= 40;
          }).slice(0, 4);
          if (matchPairs.length < 3)
            matchPairs = pairs.filter(function (p) {
              return p.def.length <= 150 && p.term.length <= 40;
            }).slice(0, 4);
          if (matchPairs.length >= 3) {
            var defs = matchPairs.map(function (p) { return p.def; });
            var shifted = defs.slice(1).concat(defs.slice(0, 1));
            var letters2 = en ? ["a", "b", "c", "d"] : ["أ", "ب", "ج", "د"];
            add("مطابقة",
              (en ? "Match each word with its meaning:\n"
                  : "صِل كل مصطلح بمعناه الصحيح:\n") +
              matchPairs.map(function (p, i) {
                return (i + 1) + ") " + p.term + "        (" +
                  letters2[i] + ") " + shifted[i];
              }).join("\n"),
              matchPairs.map(function (p, i) {
                return (i + 1) + "–" +
                  letters2[shifted.indexOf(p.def)] + " (" + p.term + ")";
              }).join("، "),
              matchPairs[0].src);
          }
          /* صح أو خطأ: عبارة صحيحة من الملخص/العرض، وخاطئة بتبديل
             تعريفين من الدرس وتصويبها في الإجابة */
          statements.slice(0, 3).forEach(function (st) {
            if (en) return;
            add("صح أو خطأ",
              "ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام الخاطئة: " +
              st.x, "صحيحة (✓)", st.src);
          });
          if (pairs.length >= 2 && !sensitive) {
            var p0 = pairs[0], p1 = pairs[1];
            if (en)
              add("صح أو خطأ", 'True or False: "' + p0.term + '" means «' +
                p1.def + "».",
                "False (✗) — \"" + p0.term + "\" means «" + p0.def + "».",
                p0.src);
            else
              add("صح أو خطأ",
                "ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام الخاطئة مع تصحيح الخطأ: " +
                p0.term + " : " + p1.def,
                "خاطئة (✗)، والصواب: " + p0.term + " : " + p0.def, p0.src);
            if (en)
              add("صح أو خطأ", 'True or False: "' + p1.term + '" means «' +
                p1.def + "».", "True (✓)", p1.src);
          }
          /* اختيار الأنواع: الأنواع الموحدة أولًا ثم خاصية المادة،
             ثم تعبئة حتى 14 سؤالًا في الدرس على الأقل */
          var targets = { "صح أو خطأ": 2, "إكمال": 2, "مطابقة": 1,
            "تعريف": 2, "اختيار من متعدد": 1 };
          if (en) { targets["تعريف"] = 1; targets["مطابقة ومفردات"] = 3; }
          if (key === "math") targets["مسألة"] = 3;
          if (key === "arabic" && /نحو/.test(door.t || ""))
            targets["إعراب"] = 2;
          if (key === "arabic" && /قراءة|نصوص/.test(door.t || ""))
            targets["مفردات ومعنى"] = 2;
          if (key === "quran") {
            targets["مفردات ومعنى"] = 2; targets["استخراج وتعيين"] = 2;
          }
          if (key === "computer") targets["تطبيق"] = 1;
          var picked = [], usedQ = {};
          function take(type, n) {
            var list = cand[type] || [], got = 0;
            for (var i = 0; i < list.length && got < n; i++) {
              if (usedQ[norm(list[i].q)]) continue;
              usedQ[norm(list[i].q)] = 1;
              picked.push(list[i]); got++;
            }
          }
          Object.keys(targets).forEach(function (type) {
            var need = targets[type] - (haveTypes[type] || 0);
            if (need > 0) take(type, need);
          });
          var total = (perLesson[lk] || 0) + picked.length;
          ["تعليل", "ذكر وتعداد", "تعريف", "إكمال", "صح أو خطأ",
           "اختيار من متعدد", "مطابقة ومفردات", "إعراب", "مسألة"]
            .forEach(function (type) {
              if (total < 14) {
                var before = picked.length;
                take(type, 14 - total);
                total += picked.length - before;
              }
            });
          picked.slice(0, 9).forEach(function (c) {
            out.push(normalize(key, { door: door.t || door.n,
              lesson: lk, title: title, type: c.type, q: c.q, a: c.a,
              src: c.src }));
            out[out.length - 1]._lessonTitle = title;
          });
        });
      });
    });
    return out;
  }

  /* خصوصية كل مادة (عبدالله 2026-12-21): فوق الأنواع العامة
     (صح أو خطأ، أكمل، اختر، صِل، عرّف) لكل مادة أسئلتها الخاصة
     بها: حاسوب خطوات وموقف عملي ووظيفة أداة، إسلامية حكم وفائدة
     ودليل وشروط وأركان، قرآن حكم تلاوة ومعنى وإرشاد، جغرافيا
     موقع وخريطة وظاهرة ومقارنة، تاريخ أسباب ونتائج وترتيب زمني،
     إنجليزية Grammar واستعمال مفردة وفهم، عربي استخراج وضبط،
     رياضيات خطوات حل وقانون وتطبيق. كل سؤال من أقسام عرض الدرس
     وملخصه وخريطته نفسه وإجابته نص الموضع ومصدره موسوم. */
  function specialtyItems(key, existing) {
    if (key === "science" || !LC_GLOBALS[key]) return [];
    var lcAll = window[LC_GLOBALS[key]] || {};
    var have = {};
    existing.forEach(function (it) { have[norm(it.q)] = 1; });
    var SPEC = {
      computer: [
        ["خطوات تنفيذ", /خطوات|طريقة|إنشاء|حفظ|فتح|إغلاق|تثبيت|تشغيل|استخدام|استعمال/,
         function (h) { return "رتّب واشرح خطوات تنفيذ «" + h + "» كما في الدرس، خطوة خطوة."; }],
        ["موقف عملي", /نشاط|تطبيق|عملي|مثال|حالة/,
         function (h) { return "موقف عملي: طبّق ما تعلمته في «" + h + "» على جهازك، وبيّن ما تفعله وما النتيجة المتوقعة."; }],
        ["وظيفة وأداة", /وظيفة|أداة|زر|أيقونة|قائمة|اختصار|مفتاح|برنامج|جهاز/,
         function (h) { return "ما وظيفة ما ورد في «" + h + "»؟ ومتى تستعمله؟"; }]],
      islamic: [
        ["حكم وفائدة", /حكم|فضل|فائدة|ثمرة|حكمة|مشروعية|أهمية/,
         function (h) { return "بيّن الحكم أو الفائدة في «" + h + "» كما ورد في الدرس."; }],
        ["دليل واستدلال", /دليل|آية|حديث|قال تعالى|قال رسول|استدل/,
         function (h) { return "ما الدليل الوارد في الدرس على «" + h + "»؟ اذكره وبيّن وجه الاستدلال."; }],
        ["شروط وأركان", /شروط|أركان|فرائض|سنن|مبطلات|واجبات|أقسام|أنواع/,
         function (h) { return "عدّد ما ورد في «" + h + "» مرتبًا، وميّز بين أقسامه إن وُجدت."; }]],
      quran: [
        ["حكم تلاوة وسبب", /أحكام|تلاوة|تجويد|مد|إدغام|إخفاء|إظهار|قلقلة/,
         function (h) { return "استخرج حكم التلاوة في «" + h + "» وبيّن سببه كما في الدرس."; }],
        ["معنى وإرشاد", /معنى|إرشاد|هداية|تفسير|مفردات|شرح/,
         function (h) { return "اشرح المعنى وما ترشد إليه الآيات في «" + h + "»."; }],
        ["مفردة في سياقها", /مفردات|كلمات|غريب/,
         function (h) { return "بيّن معنى المفردات الواردة في «" + h + "» في سياق آياتها."; }]],
      geography: [
        ["موقع وخريطة", /موقع|حدود|اتجاه|شمال|جنوب|شرق|غرب|خريطة|قارة|محيط|بحر/,
         function (h) { return "حدّد موقع ما ورد في «" + h + "» واتجاهاته وحدوده كما في الدرس، كأنك تقرأ خريطة."; }],
        ["ظاهرة وتفسير", /سبب|نتيجة|يؤدي|ظاهرة|مناخ|حرارة|رياح|مطر|ضغط/,
         function (h) { return "فسّر الظاهرة الواردة في «" + h + "»: ما سببها وما نتيجتها؟"; }],
        ["مقارنة جغرافية", /مقارنة|بينما|أما|يختلف|تشابه|خصائص|أنواع/,
         function (h) { return "قارن بين ما ورد في «" + h + "» من حيث الخصائص والاختلاف."; }]],
      history: [
        ["أسباب ونتائج", /سبب|أسباب|نتيجة|نتائج|أدى|آثار|عوامل/,
         function (h) { return "بيّن أسباب ما ورد في «" + h + "» ونتائجه كما في الدرس."; }],
        ["ترتيب زمني", /هـ|ميلاد|قرن|عام|سنة|خلافة|عهد|مراحل|تطور/,
         function (h) { return "رتّب أحداث «" + h + "» ترتيبًا زمنيًا كما وردت في الدرس."; }],
        ["حدث وشخصية", /شخصية|قائد|خليفة|ملك|معركة|فتح|دولة|حضارة/,
         function (h) { return "من الشخصية أو ما الحدث البارز في «" + h + "»؟ وما دوره أو أثره؟"; }]],
      english: [
        ["Grammar in use", /grammar|rule|tense|present|past|future|verb|noun|adjective|قاعدة/i,
         function (h) { return 'Use the grammar rule in "' + h + '" in your own sentence, and explain the rule.'; }],
        ["Use the word", /vocabulary|words|meaning|مفردات|كلمات/i,
         function (h) { return 'Use the new words in "' + h + '" in sentences of your own, giving their meanings.'; }],
        ["Reading comprehension", /reading|listening|dialogue|story|text|passage/i,
         function (h) { return 'Answer from the text in "' + h + '": what is it about, and what are its main points?'; }]],
      arabic: [
        ["استخراج من مثال", /مثال|أمثلة|نحو|إعراب|فاعل|مفعول|مبتدأ|خبر|حال|تمييز/,
         function (h) { return "استخرج من أمثلة «" + h + "» المطلوب وبيّن علامته أو نوعه."; }],
        ["ضبط وإملاء", /إملاء|همزة|تاء|ألف|حذف|زيادة|ضبط|ترقيم|خط/,
         function (h) { return "اضبط واكتب صوابًا ما ورد في «" + h + "»، مع بيان القاعدة."; }],
        ["معنى وضد", /مفردات|معنى|ضد|جمع|مفرد|مرادف|نص|قصيدة|قراءة/,
         function (h) { return "بيّن معنى ما ورد في «" + h + "» وضده أو جمعه إن وُجد في الدرس."; }]],
      math: [
        ["خطوات الحل", /حل|مسألة|مثال|طريقة|خطوات|احسب|أوجد/,
         function (h) { return "حلّ مسألة «" + h + "» خطوة خطوة، وبيّن من أين جاء كل رقم."; }],
        ["قانون وتطبيق", /قانون|قاعدة|نظرية|مساحة|محيط|حجم|نسبة|تناسب|معادلة/,
         function (h) { return "اذكر قانون أو قاعدة «" + h + "» وطبّقها على مثال من الدرس."; }],
        ["مسألة تطبيقية", /تطبيق|حيات|سعر|مسافة|زمن|سرعة|كمية/,
         function (h) { return "مسألة تطبيقية من «" + h + "»: حلّها وفسّر النتيجة في سياقها."; }]]
    };
    var spec = SPEC[key];
    if (!spec) return [];
    var out = [];
    (TERM_GLOBALS[key] || []).forEach(function (g, ti) {
      (window[g] || []).forEach(function (door) {
        (door.lessons || []).forEach(function (title, li) {
          var term = ti + 1, lesson = li + 1;
          var lc = lcAll[lcKeyFor(key, term, door.n, lesson)] || {};
          var lk = term + ":" + door.n + "." + lesson;
          var secs = ((lc.prep && lc.prep.sections) || lc.sections || [])
            .filter(function (sec) { return !/تقويم/.test(sec.h || ""); })
            .map(function (sec) {
              var head = clean(sec.h || "").replace(/^\d+\s*[.\-)]\s*/, "").trim();
              var body = [].concat(sec.p ? [sec.p] : [], sec.b || [])
                .map(function (b) { return clean(b).trim(); })
                .filter(function (b) { return b.length >= 12 && b.length <= 300; });
              return { head: head, body: body };
            }).filter(function (sec) { return sec.head && sec.body.length; });
          var summary = (lc.summary || []).map(function (x) {
            return clean(x).trim();
          }).filter(function (x) { return x.length >= 20 && x.length <= 300; });
          var usedLines = {};
          spec.forEach(function (sp, si) {
            var type = sp[0], re = sp[1], mk = sp[2];
            var lines = [], head = "";
            secs.forEach(function (sec) {
              sec.body.forEach(function (b) {
                if (re.test(b) && !usedLines[norm(b)] &&
                    b.length >= 25) {
                  lines.push(b);
                  if (!head && !/^(شرح الدرس|العرض|المقدمة|الخلاصة)$/.test(sec.head))
                    head = sec.head;
                }
              });
            });
            if (!lines.length) {
              var sec2 = secs[si % Math.max(1, secs.length)];
              if (sec2) {
                head = /^(شرح الدرس|العرض|المقدمة|الخلاصة)$/.test(sec2.head) ?
                  title : sec2.head;
                lines = sec2.body.filter(function (b) {
                  return !usedLines[norm(b)] && b.length >= 25;
                });
                if (!lines.length) lines = sec2.body.slice();
              }
            }
            var q, a, src;
            if (lines.length) {
              q = mk(head || title) + (key === "english" ?
                " (Lesson: " + title + ")" : " — في درس: " + title);
              a = lines.slice(0, 4).join("\n");
              lines.slice(0, 4).forEach(function (b) {
                usedLines[norm(b)] = 1;
              });
              src = "من تحضير الدرس" + (head ? " — قسم: " + head : "");
            } else if (summary.length) {
              q = mk(title) + (key === "english" ?
                " (Lesson: " + title + ")" : " — في درس: " + title);
              a = summary.slice(si, si + 3).join("\n") ||
                summary.slice(0, 3).join("\n");
              src = "من ملخص الدرس";
            } else return;
            if (a.length < 40 && summary.length) {
              a = summary.slice(si, si + 3).join("\n") ||
                summary.slice(0, 3).join("\n");
              src = "من ملخص الدرس";
            }
            if (have[norm(q)] || a.length > 900 || a.length < 40) return;
            have[norm(q)] = 1;
            var it = normalize(key, { door: door.t || door.n, lesson: lk,
              title: title, type: type, q: q, a: a, src: src });
            it._lessonTitle = title;
            out.push(it);
          });
        });
      });
    });
    return out;
  }
  var bankCache = {};
  function bank(key) {
    if (bankCache[key]) return bankCache[key];
    var all = window.__QB8 || {};
    var arr = all[key];
    var out = Array.isArray(arr) ? arr.filter(function (it) {
      return it && it.q != null && String(it.q).trim() !== "";
    }).map(function (it) { return normalize(key, it); }) : [];
    out.forEach(function (it) { it._lessonTitle = it.title || ""; });
    try { out = out.concat(derivedItems(key, out)); } catch (e) {}
    try { out = out.concat(specialtyItems(key, out)); } catch (e) {}
    bankCache[key] = out;
    return out;
  }
  function norm(s) {
    return String(s == null ? "" : s)
      .replace(/[ً-ٰٟ]/g, "")
      .replace(/[إأآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/\s+/g, " ").trim().toLowerCase();
  }
  function doorLabel(key, door, items) {
    if (items) {
      for (var i = 0; i < items.length; i++)
        if (String(items[i]._doorId) === String(door))
          return items[i]._doorLabel;
    }
    var t = doorTitle(key, door);
    return "الباب " + (ORD[door - 1] || door) + (t ? ": " + t : "");
  }
  function doorTitle(key, door) {
    var gs = TERM_GLOBALS[key] || [];
    for (var i = 0; i < gs.length; i++) {
      var terms = window[gs[i]] || [];
      for (var j = 0; j < terms.length; j++)
        if (terms[j] && +terms[j].n === +door) return terms[j].t || "";
    }
    try {
      var cache = JSON.parse(localStorage.getItem("qb8-door-titles") || "{}");
      return (cache[key] || {})[door] || "";
    } catch (e) { return ""; }
  }
  function cacheDoorTitle(key, door, title) {
    if (!title) return;
    try {
      var cache = JSON.parse(localStorage.getItem("qb8-door-titles") || "{}");
      cache[key] = cache[key] || {};
      if (cache[key][door] === title) return;
      cache[key][door] = title;
      localStorage.setItem("qb8-door-titles", JSON.stringify(cache));
    } catch (e) {}
  }
  /* تصنيف ثابت (عبدالله 2026-12-21): صح وخطأ ثم اختر ثم أكمل
     وصل وعرّف، وبعدها خصوصية المادة بترتيب ظهورها */
  var TYPE_ORDER = ["صح أو خطأ", "صح/خطأ", "إكمال", "أكمل", "أكمل معادلة",
    "اختيار من متعدد", "اختيار", "مطابقة", "صِل", "تعريف", "عرّف", "إعراب"];
  function typeRank(t) {
    t = String(t || "");
    var i = TYPE_ORDER.indexOf(t);
    if (i >= 0) return i;
    if (/^صح/.test(t)) return 0;
    if (/^أكمل|^إكمال/.test(t)) return 2;
    if (/^اختيار/.test(t)) return 5;
    if (/^مطابقة|^صِل|^صل/.test(t)) return 7;
    if (/^تعريف|^عرّف|^عرف/.test(t)) return 9;
    return TYPE_ORDER.length;
  }
  function typesOf(items) {
    var seen = [], map = {};
    items.forEach(function (it) {
      var t = String(it.type || "أسئلة").trim() || "أسئلة";
      if (!map[t]) { map[t] = 1; seen.push(t); }
    });
    return seen.sort(function (a, b) { return typeRank(a) - typeRank(b); });
  }
  function byTypeOrder(items) {
    return items.slice().sort(function (a, b) {
      return typeRank(String(a.type || "أسئلة")) -
        typeRank(String(b.type || "أسئلة"));
    });
  }
  function doorsOf(items) {
    var seen = {}, out = [];
    items.forEach(function (it) {
      var d = it._doorId;
      if (d !== null && d !== "" && !seen[d]) { seen[d] = it; out.push(d); }
    });
    return out.sort(function (a, b) {
      var x = seen[a], y = seen[b];
      return (x._term - y._term) || (x._doorNum - y._doorNum) ||
        String(a).localeCompare(String(b));
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* توليد متوازن متسلسل (عبدالله: امتحان 50 = 10 صح وخطأ ورا
     بعضهم، 10 أكمل ورا بعضهم...): توزيع العدد بالتساوي على
     الأنواع المختارة بترتيبها، والعجز من نوع يُعوَّض من الباقي،
     والناتج مجموعات متتالية بالنوع لا مخلوطًا. */
  function pickBalanced(pool, want, types) {
    var byType = {};
    types.forEach(function (t) { byType[t] = shuffle(pool.filter(function (it) {
      return String(it.type || "أسئلة") === t; })); });
    var avail = types.filter(function (t) { return byType[t].length; });
    var quota = {}, left = Math.min(want, pool.length);
    avail.forEach(function (t) { quota[t] = 0; });
    var round = 0;
    while (left > 0 && avail.some(function (t) {
      return quota[t] < byType[t].length; })) {
      avail.forEach(function (t) {
        if (left > 0 && quota[t] < byType[t].length &&
            quota[t] <= round) { quota[t]++; left--; }
      });
      round++;
    }
    var out = [];
    avail.forEach(function (t) {
      out = out.concat(byType[t].slice(0, quota[t])); });
    return out;
  }

  /* ---------- تفاعل الطالب مع الإجابة (عبدالله 2026-12-21) ----------
     لا «أظهر الإجابة» فقط: صح/خطأ أزرار، اختر خيارات، صِل نقطة
     بنقطة بالضغط، وأكمل/عرّف/أعرب وباقي الأنواع خانة كتابة ثم
     «صحّح إجابتي»، ويظهر صح أو خطأ فورًا مع الإجابة النموذجية. */
  function ixStyles() {
    if (document.getElementById("qb8-ix-css")) return;
    var st = document.createElement("style"); st.id = "qb8-ix-css";
    st.textContent =
      ".qb8-ix{margin-top:10px}.qb8-ix-hint{font-size:13.5px;font-weight:800;color:#0b5f68;margin-bottom:8px}" +
      ".qb8-ix-opts{display:grid;gap:8px}.qb8-ix-opt{display:block;width:100%;text-align:start;" +
      "padding:11px 14px;border-radius:14px;border:1.5px solid #e3d3ba;background:#fffdf9;" +
      "font:inherit;font-weight:700;line-height:1.8;cursor:pointer;color:#22374d}" +
      ".qb8-ix-opt.sel{border-color:#0e7c86;background:#e6f4f4}" +
      ".qb8-ix-opt.right{background:#dcf5e7;border-color:#1d9e6c;color:#0b6e4f}" +
      ".qb8-ix-opt.wrong{background:#fde3ec;border-color:#d84f7e;color:#8c2340}" +
      ".qb8-ix-opt:disabled{cursor:default;opacity:.92}" +
      ".qb8-ix-tf{display:grid;grid-template-columns:1fr 1fr;gap:8px}" +
      ".qb8-ix-match{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start}" +
      ".qb8-ix-col{display:grid;gap:8px}" +
      ".qb8-ix-write{width:100%;box-sizing:border-box;border:1.5px solid #e3d3ba;border-radius:14px;" +
      "padding:11px 14px;font:inherit;line-height:1.9;background:#fffdf9;color:#22374d;resize:vertical}" +
      ".qb8-ix-feed{display:none;margin-top:10px;border-radius:12px;padding:10px 14px;font-weight:900;line-height:1.8}" +
      ".qb8-ix-feed.on{display:block}.qb8-ix-feed.ok{background:#dcf5e7;color:#0b6e4f}" +
      ".qb8-ix-feed.no{background:#fde3ec;color:#8c2340}" +
      ".qb8-ix-feed.mid{background:#fff3d6;color:#8a5a00}" +
      ".qb8-pick{border:1.5px solid #eed9bd;border-radius:16px;background:#fffdf9;padding:8px 10px;margin:8px 0}" +
      ".qb8-pick-sum{font-weight:900;color:#0b5f68;margin:6px 2px}" +
      ".qb8-pick-row{display:flex;gap:8px;align-items:center;margin:4px 0}" +
      ".qb8-pick-row input{width:20px;height:20px;accent-color:#0e7c86;flex:none}" +
      ".qb8-pick-toggle{flex:1;text-align:start;border:0;background:none;font:inherit;font-weight:900;" +
      "color:#17365d;padding:9px 4px;cursor:pointer;line-height:1.6}" +
      ".qb8-pick-door{margin-inline-start:14px}.qb8-pick-lesson{margin-inline-start:30px;" +
      "display:flex;gap:8px;align-items:flex-start;padding:5px 0;line-height:1.7}" +
      ".qb8-pick-lesson input{width:19px;height:19px;accent-color:#0e7c86;flex:none;margin-top:4px}" +
      ".qb8-typechips{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}" +
      ".qb8-typechip{display:inline-flex;gap:6px;align-items:center;border:1.5px solid #e3d3ba;" +
      "background:#fff;border-radius:99px;padding:7px 13px;font-weight:800;cursor:pointer;color:#33506e}" +
      ".qb8-typechip input{accent-color:#0e7c86;width:17px;height:17px}" +
      ".qb8-typechip:has(input:checked){background:#dcf2f0;border-color:#0e7c86;color:#0b5f68}";
    document.head.appendChild(st);
  }
  function tfAnswer(it) {
    var a = String(it.a == null ? "" : it.a).trim();
    if (!a) return null;
    if (/^(صحيحة|صح|True)/i.test(a)) return true;
    if (/^(خاطئة|خطأ|False)/i.test(a)) return false;
    if (a.indexOf("✓") >= 0 && a.indexOf("✗") < 0) return true;
    if (a.indexOf("✗") >= 0 && a.indexOf("✓") < 0) return false;
    return null;
  }
  function parseOpts(it) {
    var a = String(it.a == null ? "" : it.a).trim();
    if (!a) return null;
    var stem = String(it.q || ""), opts = null;
    if (it.opts && it.opts.length >= 2) opts = it.opts.slice();
    else {
      var re = /\(([أبجدabcd])\)\s*/g, marks = [], m;
      while ((m = re.exec(stem))) marks.push({ i: m.index, end: re.lastIndex, L: m[1] });
      if (marks.length >= 2) {
        opts = marks.map(function (mk, i) {
          return stem.slice(mk.end, i + 1 < marks.length ? marks[i + 1].i : stem.length)
            .replace(/[\s—–-]+$/, "").trim();
        });
        stem = stem.slice(0, marks[0].i).trim();
        if (opts.some(function (o) { return !o; })) opts = null;
      }
    }
    if (!opts) return null;
    var ans = -1, m2 = /^\(([أبجدabcd])\)/.exec(a);
    if (m2) ans = "أبجد".indexOf(m2[1]) >= 0 ? "أبجد".indexOf(m2[1]) :
      "abcd".indexOf(m2[1].toLowerCase());
    if (ans < 0) {
      var na = norm(a.split("\n")[0]);
      opts.forEach(function (o, i) {
        var no = norm(o);
        if (ans < 0 && no && (no === na || na.indexOf(no) === 0 ||
            (no.length > 3 && na.indexOf(no) >= 0))) ans = i;
      });
    }
    if (ans < 0 || ans >= opts.length) return null;
    return { stem: stem, opts: opts, ans: ans };
  }
  function parseMatch(it) {
    var lines = String(it.q || "").split("\n"), pairs = [], rights = [];
    lines.forEach(function (ln) {
      var m = /^(\d+)\)\s*(.+?)\s{2,}\(([أبجدabcd])\)\s*(.+)$/.exec(ln.trim());
      if (m) { pairs.push({ n: m[1], term: m[2].trim() });
        rights.push({ L: m[3], def: m[4].trim() }); }
    });
    if (pairs.length < 3) return null;
    var map = {}, re = /(\d+)\s*[–-]\s*([أبجدabcd])/g, m2;
    while ((m2 = re.exec(String(it.a || "")))) map[m2[1]] = m2[2];
    if (pairs.some(function (p) { return !map[p.n]; })) return null;
    return { stem: lines[0], pairs: pairs, rights: rights, map: map };
  }
  var STOP = { "في":1,"من":1,"إلى":1,"الى":1,"على":1,"أن":1,"ان":1,"ما":1,"هو":1,"هي":1,
    "لا":1,"لم":1,"لن":1,"مع":1,"عن":1,"بعد":1,"قبل":1,"عند":1,"بين":1,"غير":1,"كل":1,
    "أي":1,"اي":1,"ذا":1,"ذو":1,"the":1,"a":1,"an":1,"is":1,"are":1,"of":1,"to":1,"in":1 };
  function keyWords(s) {
    var seen = {}, out = [];
    norm(s).replace(/[^\w\u0600-\u06FF ]/g, " ").split(" ").forEach(function (w) {
      if ((w.length >= 3 || /\d/.test(w)) && !STOP[w] && !seen[w]) {
        seen[w] = 1; out.push(w); }
    });
    return out;
  }
  function gradeWriting(it, text) {
    var a = String(it.a == null ? "" : it.a).trim();
    if (!a) return { state: "none" };
    var nt = norm(text), na = norm(a.split("\n")[0]);
    if (nt && (nt === na || nt.indexOf(na) >= 0 ||
        (nt.length >= 2 && na.indexOf(nt) >= 0 && a.length <= 60)))
      return { state: "ok", ratio: 1 };
    var kw = keyWords(a);
    if (!kw.length) return { state: "mid", ratio: 0 };
    var hit = kw.filter(function (w) { return nt.indexOf(w) >= 0; }).length;
    var ratio = hit / kw.length;
    var shortA = a.length <= 60 && kw.length <= 6;
    if (ratio >= (shortA ? 0.8 : 0.45)) return { state: "ok", ratio: ratio };
    if (ratio >= 0.25) return { state: "mid", ratio: ratio };
    return { state: "no", ratio: ratio };
  }
  /* يبني تفاعل السؤال داخل البطاقة؛ qtEl يُختصر لنص السؤال بلا
     الخيارات المكررة، وonResult(ok) عند أول حسم/كل محاولة. */
  function interactive(it, pool, onResult, qtEl) {
    ixStyles();
    var box = el("div", "qb8-ix");
    var feed = el("div", "qb8-ix-feed");
    feed.setAttribute("aria-live", "polite");
    var done = false;
    function say(state, msg) {
      feed.className = "qb8-ix-feed on " + state;
      feed.textContent = msg;
    }
    function finish(ok) { if (onResult) onResult(ok); }
    var type = String(it.type || "");
    var en = /[A-Za-z]{4}/.test(String(it.q || "")) &&
      !/[\u0600-\u06FF]{4}/.test(String(it.q || ""));
    /* صِل متعدد الأزواج: اضغط المصطلح ثم معناه */
    var match = /مطابقة|صِل/.test(type) ? parseMatch(it) : null;
    if (match) {
      if (qtEl) qtEl.textContent = match.stem;
      box.appendChild(el("div", "qb8-ix-hint",
        "صِل نقطة بنقطة: اضغط المصطلح، ثم اضغط معناه الصحيح."));
      var grid = el("div", "qb8-ix-match");
      var colL = el("div", "qb8-ix-col"), colR = el("div", "qb8-ix-col");
      var sel = null, solved = 0;
      match.pairs.forEach(function (p) {
        var b = el("button", "qb8-ix-opt", p.term); b.type = "button";
        b.dataset.n = p.n;
        b.addEventListener("click", function () {
          if (b.disabled) return;
          colL.querySelectorAll(".qb8-ix-opt").forEach(function (x) {
            x.classList.remove("sel"); });
          b.classList.add("sel"); sel = p;
        });
        colL.appendChild(b);
      });
      match.rights.forEach(function (r) {
        var b = el("button", "qb8-ix-opt", r.def); b.type = "button";
        b.addEventListener("click", function () {
          if (b.disabled) return;
          if (!sel) { say("mid", "اضغط المصطلح أولًا، ثم معناه."); return; }
          if (match.map[sel.n] === r.L) {
            b.classList.add("right"); b.disabled = true;
            var lb = colL.querySelector('[data-n="' + sel.n + '"]');
            if (lb) { lb.classList.remove("sel"); lb.classList.add("right");
              lb.disabled = true; }
            solved++; sel = null;
            if (solved === match.pairs.length) {
              say("ok", "أحسنت، ما شاء الله — وصلت الكل صح ✓");
              done = true; finish(true);
            } else say("ok", "صح ✓ كمّل الباقي (" + solved + " من " +
              match.pairs.length + ").");
          } else {
            b.classList.add("wrong");
            say("no", "خطأ ✗ هذا المعنى لا يناسب «" + sel.term + "»؛ جرّب غيره.");
            setTimeout(function () { b.classList.remove("wrong"); }, 900);
            finish(false);
          }
        });
        colR.appendChild(b);
      });
      grid.appendChild(colL); grid.appendChild(colR);
      box.appendChild(grid); box.appendChild(feed);
      box._ixDone = function () { return done; };
      return box;
    }
    /* صح أو خطأ: زرّان */
    var tf = (/صح/.test(type) || /True or False/i.test(it.q || "")) ?
      tfAnswer(it) : null;
    if (tf !== null) {
      box.appendChild(el("div", "qb8-ix-hint",
        en ? "Choose: True or False?" : "اختر: صحيحة أم خاطئة؟"));
      var row = el("div", "qb8-ix-tf");
      [[true, en ? "True ✓" : "صحيحة ✓"], [false, en ? "False ✗" : "خاطئة ✗"]]
      .forEach(function (pair) {
        var b = el("button", "qb8-ix-opt", pair[1]); b.type = "button";
        b.style.textAlign = "center";
        b.addEventListener("click", function () {
          if (done) return;
          if (pair[0] === tf) {
            b.classList.add("right"); done = true;
            row.querySelectorAll("button").forEach(function (x) {
              x.disabled = true; });
            say("ok", en ? "Correct ✓ Well done!" : "أحسنت، ما شاء الله — إجابتك صحيحة ✓");
            finish(true);
          } else {
            b.classList.add("wrong"); b.disabled = true;
            say("no", en ? "Wrong ✗ Try the other one." :
              "خطأ ✗ جرّب الاختيار الثاني، وستظهر الإجابة النموذجية أسفل.");
            finish(false);
          }
        });
        row.appendChild(b);
      });
      box.appendChild(row); box.appendChild(feed);
      return box;
    }
    /* اختر: خيارات قابلة للضغط (ومطابقة/تصنيف مفردة: صِل المصطلح
       بمعناه من معاني أسئلة مجموعته نفسها) */
    var mc = parseOpts(it);
    var singleMatch = !mc && /مطابقة|تصنيف|صنّف/.test(type) && it.a &&
      String(it.q || "").length <= 80 && pool && pool.length >= 3;
    if (singleMatch) {
      var others = [], seenA = {};
      pool.forEach(function (o) {
        var av = String(o.a == null ? "" : o.a).trim();
        if (av && norm(av) !== norm(it.a) && !seenA[norm(av)] &&
            av.length <= 140) { seenA[norm(av)] = 1; others.push(av); }
      });
      if (others.length >= 2) {
        var opts2 = shuffle([String(it.a).trim()].concat(
          shuffle(others).slice(0, 3)));
        mc = { stem: (en ? "Match: " : "صِل «") + it.q +
          (en ? "" : "» بمعناها الصحيح:"), opts: opts2,
          ans: opts2.indexOf(String(it.a).trim()) };
      }
    }
    if (mc) {
      if (qtEl) qtEl.textContent = mc.stem;
      box.appendChild(el("div", "qb8-ix-hint",
        singleMatch ? "اضغط المعنى الصحيح:" :
        (en ? "Choose the correct answer:" : "اختر الإجابة الصحيحة:")));
      var optsBox = el("div", "qb8-ix-opts");
      mc.opts.forEach(function (o, oi) {
        var b = el("button", "qb8-ix-opt", o); b.type = "button";
        b.setAttribute("dir", "auto");
        b.addEventListener("click", function () {
          if (done) return;
          if (oi === mc.ans) {
            b.classList.add("right"); done = true;
            optsBox.querySelectorAll("button").forEach(function (x) {
              x.disabled = true; });
            say("ok", en ? "Correct ✓ Well done!" : "أحسنت، ما شاء الله — إجابتك صحيحة ✓");
            finish(true);
          } else {
            b.classList.add("wrong"); b.disabled = true;
            say("no", en ? "Wrong ✗ Try another option." :
              "خطأ ✗ جرّب خيارًا آخر.");
            finish(false);
          }
        });
        optsBox.appendChild(b);
      });
      box.appendChild(optsBox); box.appendChild(feed);
      return box;
    }
    /* كتابة: أكمل/عرّف/أعرب وباقي الأنواع */
    box.appendChild(el("div", "qb8-ix-hint",
      en ? "Write your answer, then check it:" :
      "اكتب إجابتك هنا، ثم اضغط «صحّح إجابتي»:"));
    var ta = document.createElement("textarea");
    ta.className = "qb8-ix-write"; ta.rows = 2;
    ta.setAttribute("dir", "auto");
    ta.placeholder = en ? "Your answer…" : "إجابتك…";
    box.appendChild(ta);
    var chk = el("button", "qb8-btn primary", en ? "Check my answer" : "صحّح إجابتي");
    chk.type = "button"; chk.style.marginTop = "8px";
    chk.addEventListener("click", function () {
      var text = ta.value.trim();
      if (!text) { say("mid", en ? "Write your answer first." :
        "اكتب إجابتك أولًا، ثم صحّحها."); ta.focus(); return; }
      var g = gradeWriting(it, text);
      if (g.state === "ok") {
        say("ok", en ? "Correct ✓ Well done!" :
          "أحسنت، ما شاء الله — إجابتك صحيحة ✓");
        done = true; finish(true);
      } else if (g.state === "mid") {
        say("mid", "إجابتك ناقصة/قريبة — قارنها بالإجابة النموذجية أسفل وكمّل الناقص.");
        finish(false);
      } else if (g.state === "none") {
        say("mid", "كتبت إجابتك؛ إجابتها النموذجية قيد الإعداد، فراجع درسك وقارن.");
      } else {
        say("no", en ? "Wrong ✗ Compare with the model answer below." :
          "خطأ ✗ قارن إجابتك بالإجابة النموذجية أسفل، وجرّب من جديد.");
        finish(false);
      }
      if (box._ixReveal) box._ixReveal();
    });
    box.appendChild(chk); box.appendChild(feed);
    return box;
  }

  /* منتقي متدرج (عبدالله): فصلان فوق، اضغط الفصل تظهر أبوابه،
     اضغط الباب تظهر دروسه، واختيار الكل في كل مستوى ودرس واحد
     ممكن؛ لا كل الدروس مطروحة طويلة. */
  function hierarchicalPicker(items, lessonKeyOf, allChecked) {
    ixStyles();
    var wrap = el("div"), boxes = [];
    var sum = el("div", "qb8-pick-sum", "");
    wrap.appendChild(sum);
    function refreshSum() {
      var sel = boxes.filter(function (cb) { return cb.checked; });
      var qs = 0, keys = {};
      sel.forEach(function (cb) { keys[cb.dataset.lesson] = 1; });
      items.forEach(function (it) {
        if (keys[lessonKeyOf(it)]) qs++; });
      sum.textContent = "المختار: " + sel.length + " درسًا • " + qs +
        " سؤالًا متاحًا. اضغط الفصل ثم الباب لاختيار دروس بعينها.";
    }
    [1, 2].forEach(function (term) {
      var termItems = items.filter(function (it) { return it._term === term; });
      if (!termItems.length) return;
      var card = el("div", "qb8-pick");
      var head = el("div", "qb8-pick-row");
      var termCb = document.createElement("input"); termCb.type = "checkbox";
      termCb.checked = !!allChecked;
      termCb.setAttribute("aria-label", "اختيار كل الفصل");
      var doorsBox = el("div"); doorsBox.style.display = "none";
      var toggle = el("button", "qb8-pick-toggle",
        (term === 1 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني") +
        " (" + termItems.length + " سؤالًا) ▼");
      toggle.type = "button";
      toggle.addEventListener("click", function () {
        var open = doorsBox.style.display === "none";
        doorsBox.style.display = open ? "" : "none";
        toggle.textContent = toggle.textContent.replace(open ? "▼" : "▲",
          open ? "▲" : "▼");
      });
      head.appendChild(termCb); head.appendChild(toggle);
      card.appendChild(head); card.appendChild(doorsBox);
      var termBoxes = [];
      doorsOf(termItems).forEach(function (doorId) {
        var doorItems = termItems.filter(function (it) {
          return String(it._doorId) === String(doorId); });
        var dWrap = el("div", "qb8-pick-door");
        var dHead = el("div", "qb8-pick-row");
        var doorCb = document.createElement("input"); doorCb.type = "checkbox";
        doorCb.checked = !!allChecked;
        doorCb.setAttribute("aria-label", "اختيار كل الباب");
        var lessonsBox = el("div"); lessonsBox.style.display = "none";
        var dToggle = el("button", "qb8-pick-toggle",
          doorLabel("", doorId, items) + " (" + doorItems.length + " سؤالًا) ▼");
        dToggle.type = "button";
        dToggle.addEventListener("click", function () {
          var open = lessonsBox.style.display === "none";
          lessonsBox.style.display = open ? "" : "none";
          dToggle.textContent = dToggle.textContent.replace(open ? "▼" : "▲",
            open ? "▲" : "▼");
        });
        dHead.appendChild(doorCb); dHead.appendChild(dToggle);
        dWrap.appendChild(dHead); dWrap.appendChild(lessonsBox);
        var mine = [], seen = {};
        doorItems.forEach(function (it) {
          var lk = lessonKeyOf(it);
          if (seen[lk]) return; seen[lk] = true;
          var n = doorItems.filter(function (x) {
            return lessonKeyOf(x) === lk; }).length;
          var lab = el("label", "qb8-pick-lesson");
          var cb = document.createElement("input"); cb.type = "checkbox";
          cb.checked = !!allChecked; cb.dataset.lesson = lk;
          lab.appendChild(cb);
          lab.appendChild(el("span", null, "الدرس (" + it._lessonNum + "): " +
            (it._lessonTitle || it.title || "") + " (" + n + ")"));
          lessonsBox.appendChild(lab);
          boxes.push(cb); mine.push(cb); termBoxes.push(cb);
          cb.addEventListener("change", function () {
            doorCb.checked = mine.every(function (x) { return x.checked; });
            doorCb.indeterminate = !doorCb.checked &&
              mine.some(function (x) { return x.checked; });
            termCb.checked = termBoxes.every(function (x) { return x.checked; });
            termCb.indeterminate = !termCb.checked &&
              termBoxes.some(function (x) { return x.checked; });
            refreshSum();
          });
        });
        doorCb.addEventListener("change", function () {
          mine.forEach(function (cb) { cb.checked = doorCb.checked; });
          doorCb.indeterminate = false;
          termCb.checked = termBoxes.every(function (x) { return x.checked; });
          termCb.indeterminate = !termCb.checked &&
            termBoxes.some(function (x) { return x.checked; });
          refreshSum();
        });
        doorsBox.appendChild(dWrap);
      });
      termCb.addEventListener("change", function () {
        termBoxes.forEach(function (cb) { cb.checked = termCb.checked; });
        termCb.indeterminate = false;
        doorsBox.querySelectorAll('.qb8-pick-row input[type="checkbox"]')
          .forEach(function (cb) { cb.checked = termCb.checked;
            cb.indeterminate = false; });
        refreshSum();
      });
      wrap.appendChild(card);
    });
    refreshSum();
    return { node: wrap, boxes: boxes, refreshSum: refreshSum,
      setAll: function (on) {
        boxes.forEach(function (cb) { cb.checked = on; });
        wrap.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
          cb.checked = on; cb.indeterminate = false; });
        refreshSum();
      } };
  }
  function typeChips(items) {
    ixStyles();
    var wrap = el("div", "qb8-typechips"), boxes = [];
    typesOf(items).forEach(function (t) {
      var lab = el("label", "qb8-typechip");
      var cb = document.createElement("input"); cb.type = "checkbox";
      cb.checked = true; cb.dataset.type = t; cb.value = t;
      lab.appendChild(cb);
      lab.appendChild(el("span", null, t + " (" + items.filter(function (it) {
        return String(it.type || "أسئلة") === t; }).length + ")"));
      wrap.appendChild(lab); boxes.push(cb);
    });
    return { node: wrap, boxes: boxes,
      values: function () { return boxes.filter(function (b) {
        return b.checked; }).map(function (b) { return b.dataset.type; }); },
      setAll: function (on) { boxes.forEach(function (b) {
        b.checked = on; }); } };
  }

  /* ---------- بطاقة سؤال واحدة: تفاعل ثم إجابة نموذجية ---------- */
  function questionCard(it, key, showWhere, pool, onResult) {
    var q = el("div", "qb8-q");
    var top = el("div", "qb8-qtop");
    top.appendChild(el("span", "qb8-type", String(it.type || "أسئلة")));
    if (showWhere)
      top.appendChild(el("span", "qb8-where",
        it._doorLabel + " • الدرس (" + it._lessonNum + ")" +
        (it.title ? ": " + it.title : "")));
    q.appendChild(top);
    var qt = el("div", "qb8-qtext", String(it.q));
    qt.setAttribute("dir", "auto");
    q.appendChild(qt);
    var ans = el("div", "qb8-ans");
    ans.setAttribute("dir", "auto");
    ans.appendChild(el("b", null, "الإجابة النموذجية: "));
    ans.appendChild(document.createTextNode(
      it.a != null && String(it.a).trim() !== "" ? String(it.a) :
      "إجابتها النموذجية قيد الإعداد."));
    if (it.src) ans.appendChild(el("div", "qb8-src", "المصدر: " + it.src));
    var btn = el("button", "qb8-btn qb8-reveal", "أظهر الإجابة النموذجية");
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    function setAns(on) {
      ans.classList.toggle("on", on);
      btn.textContent = on ? "أخفِ الإجابة النموذجية" : "أظهر الإجابة النموذجية";
      btn.setAttribute("aria-expanded", on ? "true" : "false");
    }
    btn.addEventListener("click", function () {
      setAns(!ans.classList.contains("on")); });
    var ix = interactive(it, pool, function (ok) {
      if (ok) setAns(true);
      if (onResult) onResult(ok);
    }, qt);
    ix._ixReveal = function () { setAns(true); };
    q.appendChild(ix);
    q.appendChild(btn);
    q.appendChild(ans);
    q._qbAns = ans; q._qbBtn = btn;
    return q;
  }
  function setAllAnswers(root, on) {
    root.querySelectorAll(".qb8-q").forEach(function (q) {
      if (q._qbAns) q._qbAns.classList.toggle("on", on);
      if (q._qbBtn) {
        q._qbBtn.textContent = on ? "أخفِ الإجابة النموذجية" : "أظهر الإجابة النموذجية";
        q._qbBtn.setAttribute("aria-expanded", on ? "true" : "false");
      }
    });
  }

  /* ---------- 1) بنك أسئلة الدرس تحت الدرس ---------- */
  function lessonItems(key, door, lesson, title, grade8Confirmed, chipDoorTitle) {
    var items = bank(key);
    var nt = norm(title);
    var byTitle = items.filter(function (it) {
      return nt && norm(it.title) === nt;
    });
    /* العنوان المطابق يحسم أي اختلاف ترقيم وفصل (علوم فصلاها
       يعيدان ترقيم الأبواب)؛ وبلا مطابقة عنوان لا نعرض أسئلة موضع
       إلا إذا تأكدنا أن الشاشة صف ثامن وطابق عنوان الباب. */
    if (byTitle.length) {
      var placed = byTitle.filter(function (it) {
        return it._doorNum === +door && it._lessonNum === +lesson;
      });
      return placed.length ? placed : byTitle;
    }
    if (!grade8Confirmed) return [];
    return items.filter(function (it) {
      if (it._doorNum !== +door || it._lessonNum !== +lesson) return false;
      if (!chipDoorTitle) return true;
      var labelTitle = it._doorLabel.replace(/^الباب\s+[^:]+:\s*/, "");
      return norm(labelTitle) === norm(chipDoorTitle) ||
        norm(it._doorLabel) === norm("الباب " + (ORD[door - 1] || door) + ": " + chipDoorTitle);
    });
  }
  function renderLessonBank(box, key, items) {
    box.innerHTML = "";
    var head = el("div", "qb8-head");
    head.appendChild(el("h3", null, "بنك أسئلة الدرس"));
    head.appendChild(el("span", "qb8-count",
      items.length ? items.length + " سؤالًا" : "قيد الإعداد"));
    box.appendChild(head);
    if (!items.length) {
      box.appendChild(el("div", "qb8-soon",
        "أسئلة بنك هذا الدرس قيد الإعداد، وتظهر هنا تحت درسها عند اكتمالها."));
      return;
    }
    box.appendChild(el("p", "qb8-sub",
      "أسئلة هذا الدرس مصنفة ومتسلسلة بالنوع: أجب بنفسك — اختر أو صِل أو اكتب — ويظهر لك صح أو خطأ فورًا."));
    var list = el("div", "qb8-list");
    var chips = el("div", "qb8-chips");
    var filters = ["الكل"].concat(typesOf(items));
    function paint(filter) {
      list.innerHTML = "";
      var shown = filter === "الكل" ? items :
        items.filter(function (it) { return String(it.type || "أسئلة") === filter; });
      if (filter === "الكل") {
        typesOf(items).forEach(function (t) {
          var group = items.filter(function (it) {
            return String(it.type || "أسئلة") === t;
          });
          list.appendChild(el("div", "qb8-group", t + " (" + group.length + ")"));
          group.forEach(function (it) { list.appendChild(questionCard(it, key, false, group)); });
        });
      } else {
        shown.forEach(function (it) { list.appendChild(questionCard(it, key, false, shown)); });
      }
    }
    filters.forEach(function (f, i) {
      var c = el("button", "qb8-chip" + (i === 0 ? " on" : ""), f);
      c.type = "button";
      c.addEventListener("click", function () {
        chips.querySelectorAll(".qb8-chip").forEach(function (x) {
          x.classList.remove("on");
        });
        c.classList.add("on");
        paint(f);
      });
      chips.appendChild(c);
    });
    box.appendChild(chips);
    box.appendChild(list);
    paint("الكل");
  }

  /* ---------- طبقة عامة (تدريب / إنشاء اختبار) ---------- */
  var overlay = null;
  function openOverlay(title) {
    closeOverlay(true);
    overlay = el("div", "qb8-overlay");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", title);
    var sheet = el("div", "qb8-sheet");
    var bar = el("div", "qb8-topbar");
    var close = el("button", "qb8-close", "✕");
    close.type = "button";
    close.setAttribute("aria-label", "إغلاق");
    close.addEventListener("click", function () { history.back(); });
    bar.appendChild(close);
    bar.appendChild(el("h2", null, title));
    sheet.appendChild(bar);
    overlay.appendChild(sheet);
    document.body.appendChild(overlay);
    document.body.classList.add("qb8-open");
    overlay.scrollTop = 0;
    try { history.pushState({ qb8: 1 }, "", location.href); } catch (e) {}
    return sheet;
  }
  function closeOverlay(silent) {
    if (!overlay) return;
    document.querySelectorAll(".tg-qoverlay").forEach(function (x) {
      x.remove(); });
    gameBack = null;
    overlay.remove();
    overlay = null;
    document.body.classList.remove("qb8-open");
  }
  /* رجوع الهاتف/زر الرجوع الظاهر يغلق طبقتنا وحدها: هذا الملف
     يُحمّل قبل lab-back.js فيصل مستمعنا أولًا ويوقف الباقي. */
  window.addEventListener("popstate", function (e) {
    if (!overlay) return;
    e.stopImmediatePropagation();
    if (gameBack && gameBack()) return;
    closeOverlay();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay) history.back();
  });

  /* ---------- 2) التدريب العام ---------- */
  function openTraining(key) {
    var items = bank(key);
    var sheet = openOverlay("التدريب العام — أنشئ أسئلتك لنفسك — " + LABEL[key]);
    var gameBtn = el("button", "qb8-btn warn tg-entry",
      "لعبة الفرق — مراجعة صفية بقيادة الأستاذ من بنك الأسئلة");
    gameBtn.type = "button";
    gameBtn.addEventListener("click", function () { openTeamGame(key); });
    sheet.appendChild(gameBtn);
    sheet.appendChild(el("p", "qb8-sub",
      "أنشئ أسئلة أو اختبارًا لنفسك: اضغط الفصل الدراسي فتظهر أبوابه، واضغط الباب فتظهر دروسه — أو حدّد الكل — واختر الأنواع والعدد، فتتولد متسلسلة بالنوع وتجيبها بنفسك فيظهر صح أو خطأ فورًا."));
    if (!items.length) {
      sheet.appendChild(el("div", "qb8-soon",
        "أسئلة بنك هذه المادة قيد الإعداد، ويفتح تدريبها العام هنا عند اكتمالها."));
      return;
    }
    var list = el("div", "qb8-list");
    var count = el("span", "qb8-count", "");
    sheet.appendChild(el("div", "qb8-label",
      "اختر نطاق أسئلتك: الفصل، ثم الباب، ثم الدرس"));
    var picker = hierarchicalPicker(items, function (it) {
      return it._term + ":" + it._doorNum + "." + it._lessonNum; }, true);
    sheet.appendChild(picker.node);
    sheet.appendChild(el("div", "qb8-label", "نوع السؤال"));
    var typePick = typeChips(items);
    sheet.appendChild(typePick.node);
    var tools = el("div", "qb8-tools");
    tools.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0";
    var numLab = el("label", null, "عدد الأسئلة: ");
    var num = document.createElement("input");
    num.type = "number"; num.min = "1"; num.value = "20";
    num.style.cssText = "width:80px;font:inherit;padding:6px;border-radius:8px";
    numLab.appendChild(num); tools.appendChild(numLab);
    function mk(label, cls, fn) {
      var b = el("button", "qb8-btn" + (cls ? " " + cls : ""), label);
      b.type = "button"; b.addEventListener("click", fn);
      tools.appendChild(b); return b;
    }
    mk("تحديد الكل", "", function () {
      picker.setAll(true); typePick.setAll(true); });
    mk("إلغاء الكل", "", function () {
      picker.setAll(false); typePick.setAll(false); });
    var score = el("span", "qb8-count", "");
    function generate() {
      var lessons = picker.boxes.filter(function (cb) { return cb.checked; })
        .map(function (cb) { return cb.dataset.lesson; });
      var types = typePick.values();
      var pool = items.filter(function (it) {
        return lessons.indexOf(it._term + ":" + it._doorNum + "." +
          it._lessonNum) >= 0 &&
          types.indexOf(String(it.type || "أسئلة")) >= 0;
      });
      var want = Math.max(1, parseInt(num.value, 10) || 20);
      /* متسلسلة بالنوع ومتوازنة: صح وخطأ ورا بعضهم، ثم أكمل... */
      var picked = pickBalanced(pool, want, typesOf(pool));
      count.textContent = picked.length + " سؤالًا من " + pool.length + " متاحًا";
      var hit = {};
      score.textContent = picked.length ? "نتيجتك: 0 من " + picked.length : "";
      list.innerHTML = "";
      if (!picked.length)
        list.appendChild(el("div", "qb8-soon",
          "لا أسئلة بهذا الاختيار؛ حدّد دروسًا وأنواعًا أولًا."));
      typesOf(picked).forEach(function (t) {
        var group = picked.filter(function (it) {
          return String(it.type || "أسئلة") === t; });
        list.appendChild(el("div", "qb8-group",
          t + " (" + group.length + ")"));
        group.forEach(function (it) {
          var card = questionCard(it, key, true, group, function (ok) {
            if (ok) hit[picked.indexOf(it)] = 1;
            var n = Object.keys(hit).length;
            score.textContent = "نتيجتك: " + n + " من " + picked.length +
              (n === picked.length && picked.length ?
                " — أحسنت، ما شاء الله" : "");
          });
          list.appendChild(card);
        });
      });
    }
    mk("توليد أسئلتي", "primary", generate);
    tools.appendChild(count); tools.appendChild(score);
    sheet.appendChild(tools);
    sheet.appendChild(list);
    generate();
  }

  /* ---------- 3) إنشاء اختبار من البنك (للأستاذ فقط) ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function printDoc(title, bodyHtml) {
    var frame = document.createElement("iframe");
    frame.style.cssText = "position:fixed;width:0;height:0;border:0;visibility:hidden";
    frame.setAttribute("aria-hidden", "true");
    document.body.appendChild(frame);
    var doc = frame.contentWindow.document;
    doc.open();
    doc.write("<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\">" +
      "<title>" + esc(title) + "</title><style>" +
      "body{font-family:'Segoe UI',Tahoma,Arial,sans-serif;color:#111;margin:28px;line-height:1.9}" +
      "h1{text-align:center;font-size:21px;margin:0 0 2px}h2{text-align:center;font-size:16px;margin:0 0 6px;font-weight:700}" +
      ".meta{text-align:center;color:#444;margin-bottom:8px}.head{display:flex;justify-content:space-between;gap:16px;" +
      "border-top:2px solid #111;border-bottom:1px solid #999;padding:8px 0;margin-bottom:14px;font-weight:700}" +
      ".q{margin:16px 0;page-break-inside:avoid}.qt{white-space:pre-wrap;font-size:15.5px}" +
      ".mark{color:#0b5f68;font-weight:800;font-size:13px}.qb8-lines{border-bottom:1px dotted #999;height:30px}" +
      ".ans{white-space:pre-wrap}.src{color:#777;font-size:12px}" +
      "@media print{body{margin:14mm}}" +
      "</style></head><body>" + bodyHtml + "</body></html>");
    doc.close();
    setTimeout(function () {
      try { frame.contentWindow.focus(); frame.contentWindow.print(); } catch (e) {}
      setTimeout(function () { frame.remove(); }, 1500);
    }, 250);
  }
  function examHtml(key, title, picked, points, withAnswers) {
    var total = picked.length * points;
    var h = "<h1>" + esc(title) + "</h1>" +
      "<h2>" + esc(LABEL[key]) + " — الصف الثامن" +
      (withAnswers ? " (نسخة الإجابات)" : "") + "</h2>" +
      "<div class=\"meta\">الدرجة الكلية: " + total + " • عدد الأسئلة: " +
      picked.length + " • لكل سؤال " + points + "</div>";
    if (!withAnswers)
      h += "<div class=\"head\"><span>الاسم: ........................</span>" +
        "<span>الفصل: ............</span><span>التاريخ: ............</span></div>";
    byTypeOrder(picked).forEach(function (it, i) {
      h += "<div class=\"q\"><div class=\"qt\"><b>س" + (i + 1) + ":</b> " +
        esc(it.q) + " <span class=\"mark\">(" + points + ")</span></div>";
      if (withAnswers) {
        h += "<div class=\"ans\"><b>الإجابة:</b> " +
          esc(it.a != null && String(it.a).trim() !== "" ? it.a :
            "إجابتها النموذجية قيد الإعداد.") + "</div>" +
          "<div class=\"src\">" + esc(it._doorLabel) +
          " • الدرس (" + esc(it._lessonNum) + ")" +
          (it.title ? ": " + esc(it.title) : "") +
          (it.src ? " • المصدر: " + esc(it.src) : "") + "</div>";
      } else {
        h += "<div class=\"qb8-lines\"></div><div class=\"qb8-lines\"></div>";
      }
      h += "</div>";
    });
    return h;
  }
  function openExamBuilder(key) {
    if (!isTeacher()) return;
    var items = bank(key);
    var sheet = openOverlay("إنشاء اختبار من البنك — " + LABEL[key]);
    sheet.appendChild(el("p", "qb8-sub",
      "اختر بالباب بالدرس نفس العلوم بالضبط، ثم ضلّل على أنواع الأسئلة " +
      "اللي تبيها من بنك المادة وحدّد كم فقرة من كل نوع؛ النوع اللي ما تضلّلش عليه ما يكونش فيه سؤال."));
    if (!items.length) {
      sheet.appendChild(el("div", "qb8-soon",
        "أسئلة بنك هذه المادة قيد الإعداد، ولا اختبار منها بعد."));
      return;
    }
    var doors = [];
    items.forEach(function (it) {
      var dk = it._term + ":" + it._doorId;
      if (doors.indexOf(dk) < 0) doors.push(dk);
    });
    var types = typesOf(items);
    /* دروس البنك كما هي في البيانات: باب ← دروس بعناوينها */
    var lessonsByDoor = {};
    items.forEach(function (it) {
      var d = it._term + ":" + it._doorId, l = it._lessonNum;
      lessonsByDoor[d] = lessonsByDoor[d] || {};
      if (!lessonsByDoor[d][l])
        lessonsByDoor[d][l] = { door: d, lesson: l, term: it._term,
          doorNum: it._doorNum, title: it._lessonTitle || it.title || "", n: 0 };
      lessonsByDoor[d][l].n++;
    });

    function checkGroup(values, labelOf) {
      var wrap = el("div", "qb8-checks");
      var boxes = values.map(function (v) {
        var lab = el("label", "qb8-check");
        var input = document.createElement("input");
        input.type = "checkbox";
        input.checked = true;
        input.value = String(v);
        lab.appendChild(input);
        var span = el("span");
        span.innerHTML = labelOf(v);
        lab.appendChild(span);
        wrap.appendChild(lab);
        return input;
      });
      return {
        node: wrap,
        values: function () {
          return boxes.filter(function (b) { return b.checked; })
            .map(function (b) { return b.value; });
        },
        setAll: function (on) {
          boxes.forEach(function (b) { b.checked = on; });
        }
      };
    }
    function groupTools(group) {
      var row = el("div", "qb8-tools");
      [["تحديد الكل", true], ["إلغاء الكل", false]].forEach(function (pair) {
        var b = el("button", "qb8-btn", pair[0]);
        b.type = "button";
        b.addEventListener("click", function () { group.setAll(pair[1]); refresh(); });
        row.appendChild(b);
      });
      return row;
    }

    sheet.appendChild(el("div", "qb8-label",
      "اختر نطاق الاختبار: الفصل، ثم الباب، ثم الدرس"));
    var picker = hierarchicalPicker(items, function (it) {
      return it._term + ":" + it._doorId + "." + it._lessonNum; }, true);
    sheet.appendChild(picker.node);
    sheet.appendChild(el("div", "qb8-label",
      "اختر أنواع الأسئلة (يُبنى الامتحان من الأنواع المختارة فقط) وعدد الفقرات"));
    /* نفس آلية العلوم بالضبط (عبدالله 2026-12-22): كل صيغ بنك
       المادة وخصوصيتها خيارات، الأستاذ يضلّل على النوع ويختار كم
       فقرة، ولو ما ضلّلش عليه ما يكونش فيه سؤال من النوع هذا. */
    var typeRows = types.map(function (t) {
      var row = el("div");
      row.style.cssText = "display:flex;align-items:center;gap:8px;" +
        "flex-wrap:wrap;margin-bottom:6px";
      var lab = el("label");
      lab.style.cssText = "min-width:170px;display:inline-flex;gap:6px;align-items:center";
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = ["صح أو خطأ", "أكمل", "إكمال", "اختيار من متعدد",
        "مطابقة", "تعريف", "إعراب", "تعليل", "مسألة",
        "Grammar in use"].indexOf(t) >= 0;
      cb.dataset.type = t;
      lab.appendChild(cb);
      lab.appendChild(el("span", null, t));
      row.appendChild(lab);
      row.appendChild(el("span", null, "عدد الفقرات:"));
      var num = document.createElement("input");
      num.type = "number"; num.min = "1"; num.step = "1"; num.value = "2";
      num.inputMode = "numeric";
      num.style.cssText = "font:inherit;padding:6px;border-radius:8px;" +
        "border:1px solid #c6d2e3;width:70px";
      num.disabled = !cb.checked;
      row.appendChild(num);
      var avail = el("span");
      avail.style.cssText = "color:#4a5b73;font-size:13px";
      row.appendChild(avail);
      cb.addEventListener("change", function () {
        num.disabled = !cb.checked; refresh();
      });
      num.addEventListener("input", refresh);
      return { type: t, cb: cb, num: num, avail: avail, node: row };
    });
    typeRows.forEach(function (r) { sheet.appendChild(r.node); });
    var typeGroup = { node: sheet, values: function () {
      return typeRows.filter(function (r) { return r.cb.checked; })
        .map(function (r) { return r.type; }); } };

    var fields = el("div", "qb8-fields");
    function field(label, value, min) {
      var wrap = el("div", "qb8-field");
      wrap.appendChild(el("label", null, label));
      var input = document.createElement("input");
      input.type = "number";
      input.min = String(min);
      input.step = "1";
      input.value = String(value);
      input.inputMode = "numeric";
      wrap.appendChild(input);
      fields.appendChild(wrap);
      return input;
    }
    var pointsInput = field("درجة كل سؤال", 1, 1);
    sheet.appendChild(fields);
    var titleWrap = el("div", "qb8-field");
    titleWrap.appendChild(el("label", null, "عنوان الاختبار"));
    var titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.value = "اختبار " + LABEL[key];
    titleWrap.appendChild(titleInput);
    sheet.appendChild(titleWrap);

    var note = el("div", "qb8-note", "");
    sheet.appendChild(note);
    var genBtn = el("button", "qb8-btn primary", "توليد الاختبار");
    genBtn.type = "button";
    genBtn.style.cssText = "width:100%;padding:14px;font-size:16px;margin-top:6px";
    sheet.appendChild(genBtn);
    var result = el("div");
    sheet.appendChild(result);

    function selectedLessons() {
      return picker.boxes.filter(function (cb) { return cb.checked; })
        .map(function (cb) { return cb.dataset.lesson; });
    }
    function poolOf(t) {
      var ls = selectedLessons();
      return items.filter(function (it) {
        return ls.indexOf(it._term + ":" + it._doorId + "." +
            it._lessonNum) >= 0 &&
          String(it.type || "أسئلة") === t;
      });
    }
    function plan() {
      return typeRows.filter(function (r) { return r.cb.checked; })
        .map(function (r) {
          var av = poolOf(r.type).length;
          var want = Math.max(1, parseInt(r.num.value, 10) || 1);
          return { type: r.type, avail: av, want: want,
            take: Math.min(want, av) };
        });
    }
    /* عبدالله 2026-12-22: بلا دروس مختارة لا نقول «لا توجد أسئلة»
       والبنك مليان؛ نعرض عدد النوع في بنك المادة ونوجّه للاختيار. */
    var bankTotals = {};
    items.forEach(function (it) {
      var bt = String(it.type || "أسئلة");
      bankTotals[bt] = (bankTotals[bt] || 0) + 1;
    });
    function refresh() {
      var nSel = selectedLessons().length;
      typeRows.forEach(function (r) {
        var av = poolOf(r.type).length;
        var bt = bankTotals[r.type] || 0;
        r.avail.textContent = av ? "المتاح: " + av :
          !nSel ? "في بنك المادة: " + bt + " — اختر دروسًا أولًا" :
          "لا توجد أسئلة من هذا النوع في الدروس المختارة" +
            (bt ? " (في بنك المادة: " + bt + ")" : "");
        r.avail.style.color = av || !nSel ? "#4a5b73" : "#b04a4a";
      });
      var pl = plan();
      var totalQ = pl.reduce(function (a, x) { return a + x.take; }, 0);
      var points = Math.max(1, parseInt(pointsInput.value, 10) || 1);
      note.className = "qb8-note" + (totalQ ? "" : " err");
      note.textContent = totalQ ?
        "سيُولَّد " + totalQ + " سؤالًا (" +
          pl.filter(function (x) { return x.take; }).map(function (x) {
            return x.type + ": " + x.take + " فقرة"; }).join("، ") +
          ") × " + points + " = " + totalQ * points + " درجة." :
        "لا أسئلة مطابقة لاختيارك؛ ضلّل على نوع واختر أبوابًا ودروسًا.";
      genBtn.disabled = !totalQ;
    }
    picker.node.addEventListener("change", refresh);
    pointsInput.addEventListener("input", refresh);
    refresh();

    genBtn.addEventListener("click", function () {
      var pl = plan();
      var points = Math.max(1, parseInt(pointsInput.value, 10) || 1);
      var title = titleInput.value.trim() || ("اختبار " + LABEL[key]);
      var picked = [];
      pl.forEach(function (x) {
        picked = picked.concat(shuffle(poolOf(x.type)).slice(0, x.take));
      });
      if (!picked.length) { refresh(); return; }
      result.innerHTML = "";
      result.appendChild(el("div", "qb8-label",
        "الاختبار المولَّد (" + picked.length + " سؤالًا، الدرجة الكلية " +
        picked.length * points + ")"));
      var tools = el("div", "qb8-tools");
      var printExam = el("button", "qb8-btn primary", "طباعة الاختبار");
      printExam.type = "button";
      printExam.addEventListener("click", function () {
        printDoc(title, examHtml(key, title, picked, points, false));
      });
      var printAns = el("button", "qb8-btn warn", "طباعة نسخة الإجابات");
      printAns.type = "button";
      printAns.addEventListener("click", function () {
        printDoc(title + " — الإجابات", examHtml(key, title, picked, points, true));
      });
      var again = el("button", "qb8-btn", "توليد آخر بأسئلة مختلفة");
      again.type = "button";
      again.addEventListener("click", function () { genBtn.click(); });
      tools.appendChild(printExam);
      tools.appendChild(printAns);
      tools.appendChild(again);
      result.appendChild(tools);
      var tabs = el("div", "qb8-chips");
      var preview = el("div", "qb8-preview");
      [["معاينة الاختبار", false], ["معاينة الإجابات", true]].forEach(function (pair, i) {
        var c = el("button", "qb8-chip" + (i === 0 ? " on" : ""), pair[0]);
        c.type = "button";
        c.addEventListener("click", function () {
          tabs.querySelectorAll(".qb8-chip").forEach(function (x) {
            x.classList.remove("on");
          });
          c.classList.add("on");
          preview.innerHTML = examHtml(key, title, picked, points, pair[1]);
        });
        tabs.appendChild(c);
      });
      result.appendChild(tabs);
      preview.innerHTML = examHtml(key, title, picked, points, false);
      result.appendChild(preview);
      preview.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- 4) لعبة الفرق (عبدالله 2026-12-23) ----------
     مراجعة صفية بقيادة الأستاذ على شاشة واحدة، بآلية العيّنة
     المعتمدة، والأسئلة تُسحب حيًا من بنك المادة المختارة
     بإجاباتها النموذجية، متناسقة متسلسلة بالنوع. النطاق هرمي:
     المادة، ثم الفصل، ثم الأبواب، ثم الدروس، ثم الأنواع وعدد
     الخانات. إن نقص النطاق عن العدد المطلوب يُقال صراحة ولا
     تُملأ الخانات من خارج النطاق ولا تُخترع أسئلة. */
  var gameBack = null;
  var GAME_SUBJECTS = [
    { key: "science", label: "العلوم — ثامن" },
    { key: "math", label: "الرياضيات — ثامن" },
    { key: "arabic", label: "اللغة العربية — ثامن" },
    { key: "english", label: "اللغة الإنجليزية — ثامن" },
    { key: "islamic", label: "التربية الإسلامية — ثامن" },
    { key: "quran", label: "القرآن الكريم — ثامن" },
    { key: "computer", label: "الحاسوب — ثامن" },
    { key: "geography", label: "الجغرافيا — ثامن" },
    { key: "history", label: "التاريخ — ثامن" },
    { key: "science7", label: "العلوم — سابع" },
    { key: "islamic7", label: "التربية الإسلامية — سابع" }
  ];
  function bank7(key) {
    var data = key === "science7" ? window.__SC7 : window.__IS7;
    var out = [];
    if (!data || !data.terms || !data.lessons) return out;
    data.terms.forEach(function (doors, ti) {
      (doors || []).forEach(function (d) {
        (d.lessons || []).forEach(function (title, li) {
          var lc = data.lessons[(ti + 1) + ":" + d.n + "." + (li + 1)] || {};
          (lc.bank || []).forEach(function (b) {
            if (!b || b.q == null || String(b.q).trim() === "") return;
            out.push({ _term: ti + 1, _doorId: d.n, _doorNum: d.n,
              _lessonNum: li + 1,
              _doorLabel: "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t,
              title: title, _lessonTitle: title,
              type: clean(b.type || "أسئلة"), q: clean(b.q),
              a: b.a == null ? null : clean(b.a), opts: b.opts || null,
              src: b.src || "" });
          });
        });
      });
    });
    return out;
  }
  function gameItems(key) {
    var items = (key === "science7" || key === "islamic7") ?
      bank7(key) : bank(key);
    /* اللعبة تحتاج إجابة نموذجية يكشفها الأستاذ؛ ما لا إجابة له
       في البنك يبقى خارج اللعبة ولا تُخترع له إجابة. */
    return items.filter(function (it) {
      return it.a != null && String(it.a).trim() !== "";
    });
  }
  function gamePoints(type) {
    var t = String(type || "");
    if (/^(صح|اختيار|أكمل|إكمال)/.test(t)) return 10;
    if (/^(تعريف|عرّف|ذكر|مطابقة|صِل|تصنيف|ترتيب|مفردات|معنى|إملاء|ترقيم|خط|تحويل)/.test(t))
      return 20;
    return 30;
  }
  function openTeamGame(startKey) {
    var sheet = openOverlay("لعبة الفرق — مراجعة صفية من بنك الأسئلة");
    sheet.appendChild(el("p", "qb8-sub",
      "شاشة واحدة للصف كله بقيادة الأستاذ: كل فريق يختار رقمًا من اللوحة، " +
      "يجيب بصوته، والأستاذ يكشف الإجابة النموذجية ويمنح النقاط أو لا يمنحها. " +
      "الأسئلة من بنك المادة نفسه، متناسقة متسلسلة بالنوع."));
    var setupBox = el("div", "tg-setup");
    var boardBox = el("div", "tg-board-wrap");
    boardBox.style.display = "none";
    sheet.appendChild(setupBox);
    sheet.appendChild(boardBox);

    var curKey = startKey || "science";
    if (!GAME_SUBJECTS.some(function (s) { return s.key === curKey; }))
      curKey = "science";
    var picker = null, typePick = null, items = [];
    var tileCount = 12, teamCount = 2;
    var stage = "setup", suppressPop = false;
    var teams = [], turn = 0, tiles = [], used = {}, current = -1;

    /* المادة */
    setupBox.appendChild(el("div", "qb8-label", "المادة"));
    var subjRow = el("div", "qb8-typechips tg-subjects");
    var subjBtns = {};
    GAME_SUBJECTS.forEach(function (s) {
      var b = el("button", "qb8-chip", s.label);
      b.type = "button"; b.dataset.key = s.key;
      b.addEventListener("click", function () {
        if (curKey === s.key) return;
        curKey = s.key; buildScope();
      });
      subjBtns[s.key] = b; subjRow.appendChild(b);
    });
    setupBox.appendChild(subjRow);

    var scopeBox = el("div");
    setupBox.appendChild(scopeBox);

    /* عدد الخانات والفرق */
    setupBox.appendChild(el("div", "qb8-label", "عدد خانات اللوحة"));
    var tileRow = el("div", "qb8-typechips");
    [8, 12, 16, 20].forEach(function (n) {
      var b = el("button", "qb8-chip" + (n === tileCount ? " on" : ""),
        n + " خانة");
      b.type = "button"; b.dataset.n = n;
      b.addEventListener("click", function () {
        tileCount = n;
        tileRow.querySelectorAll(".qb8-chip").forEach(function (x) {
          x.classList.toggle("on", +x.dataset.n === n);
        });
        refreshNote();
      });
      tileRow.appendChild(b);
    });
    setupBox.appendChild(tileRow);

    setupBox.appendChild(el("div", "qb8-label", "الفرق"));
    var countRow = el("div", "qb8-typechips");
    [2, 3, 4].forEach(function (n) {
      var b = el("button", "qb8-chip" + (n === teamCount ? " on" : ""),
        n === 2 ? "فريقان" : n + " فرق");
      b.type = "button"; b.dataset.n = n;
      b.addEventListener("click", function () {
        teamCount = n;
        countRow.querySelectorAll(".qb8-chip").forEach(function (x) {
          x.classList.toggle("on", +x.dataset.n === n);
        });
        renderNameInputs();
      });
      countRow.appendChild(b);
    });
    setupBox.appendChild(countRow);
    var namesBox = el("div", "tg-names");
    setupBox.appendChild(namesBox);
    var DEFAULT_NAMES = ["الفريق الأول", "الفريق الثاني",
      "الفريق الثالث", "الفريق الرابع"];
    var nameInputs = [];
    function renderNameInputs() {
      var old = nameInputs.map(function (i) { return i.value; });
      namesBox.innerHTML = ""; nameInputs = [];
      for (var i = 0; i < teamCount; i++) {
        var inp = document.createElement("input");
        inp.className = "tg-name"; inp.maxLength = 24;
        inp.value = old[i] || DEFAULT_NAMES[i];
        inp.setAttribute("aria-label", "اسم الفريق " + (i + 1));
        namesBox.appendChild(inp); nameInputs.push(inp);
      }
    }
    renderNameInputs();

    var note = el("div", "qb8-note");
    setupBox.appendChild(note);
    var startBtn = el("button", "qb8-btn warn tg-start", "ابدأ اللعب");
    startBtn.type = "button";
    setupBox.appendChild(startBtn);

    function lessonKeyOf(it) {
      return it._term + ":" + it._doorId + "." + it._lessonNum;
    }
    function pool() {
      if (!picker || !typePick) return [];
      var lessons = picker.boxes.filter(function (cb) { return cb.checked; })
        .map(function (cb) { return cb.dataset.lesson; });
      var types = typePick.values();
      return items.filter(function (it) {
        return lessons.indexOf(lessonKeyOf(it)) >= 0 &&
          types.indexOf(String(it.type || "أسئلة")) >= 0;
      });
    }
    function refreshNote() {
      var p = pool();
      if (!items.length) {
        note.className = "qb8-note err";
        note.textContent = "بنك أسئلة هذه المادة قيد الإعداد، ولا لعبة منها بعد.";
        startBtn.disabled = true; return;
      }
      if (p.length >= tileCount) {
        note.className = "qb8-note";
        note.textContent = "المتاح في النطاق المختار: " + p.length +
          " سؤالًا بإجاباتها النموذجية، واللوحة " + tileCount + " خانة.";
        startBtn.disabled = false;
      } else {
        note.className = "qb8-note err";
        note.textContent = "النطاق المختار فيه " + p.length +
          " سؤالًا فقط، أقل من خانات اللوحة (" + tileCount +
          "). وسّع النطاق أو قلّل الخانات — لا تُملأ اللوحة من خارج النطاق.";
        startBtn.disabled = true;
      }
    }
    function buildScope() {
      Object.keys(subjBtns).forEach(function (k) {
        subjBtns[k].classList.toggle("on", k === curKey);
      });
      items = gameItems(curKey);
      scopeBox.innerHTML = "";
      if (!items.length) { picker = null; typePick = null; refreshNote(); return; }
      scopeBox.appendChild(el("div", "qb8-label",
        "اختر نطاق اللعبة: الفصل، ثم الباب، ثم الدرس"));
      picker = hierarchicalPicker(items, lessonKeyOf, true);
      scopeBox.appendChild(picker.node);
      scopeBox.appendChild(el("div", "qb8-label", "نوع السؤال"));
      typePick = typeChips(items);
      scopeBox.appendChild(typePick.node);
      var tools = el("div", "qb8-tools");
      [["تحديد الكل", true], ["إلغاء الكل", false]].forEach(function (pair) {
        var b = el("button", "qb8-btn", pair[0]);
        b.type = "button";
        b.addEventListener("click", function () {
          picker.setAll(pair[1]); typePick.setAll(pair[1]); refreshNote();
        });
        tools.appendChild(b);
      });
      scopeBox.appendChild(tools);
      picker.node.addEventListener("change", refreshNote);
      typePick.node.addEventListener("change", refreshNote);
      refreshNote();
    }
    buildScope();

    /* ---------- اللوحة واللعب (كما العيّنة المعتمدة) ---------- */
    var turnBox = el("div", "tg-turn");
    var scoresBox = el("div", "tg-scores");
    var board = el("div", "tg-board");
    var endBox = el("div", "tg-end");
    endBox.style.display = "none";
    boardBox.appendChild(turnBox);
    boardBox.appendChild(scoresBox);
    boardBox.appendChild(board);
    boardBox.appendChild(endBox);

    var qOverlay = el("div", "tg-qoverlay");
    qOverlay.setAttribute("role", "dialog");
    qOverlay.setAttribute("aria-modal", "true");
    qOverlay.style.display = "none";
    var qCard = el("div", "tg-qcard");
    var qMeta = el("div", "tg-qmeta");
    var qText = el("div", "tg-qtext"); qText.setAttribute("dir", "auto");
    var qAns = el("div", "tg-qans"); qAns.setAttribute("dir", "auto");
    var qBtns = el("div", "tg-qbtns");
    var showBtn = el("button", "qb8-btn primary", "إظهار الإجابة");
    var awardBtn = el("button", "qb8-btn warn", "");
    var noBtn = el("button", "qb8-btn", "لا نقاط");
    [showBtn, awardBtn, noBtn].forEach(function (b) { b.type = "button"; });
    qBtns.appendChild(showBtn); qBtns.appendChild(awardBtn);
    qBtns.appendChild(noBtn);
    qCard.appendChild(qMeta); qCard.appendChild(qText);
    qCard.appendChild(qAns); qCard.appendChild(qBtns);
    qOverlay.appendChild(qCard);
    document.body.appendChild(qOverlay);

    function renderScores() {
      turnBox.innerHTML = "";
      turnBox.appendChild(document.createTextNode("الدور على: "));
      turnBox.appendChild(el("b", null, teams[turn].name));
      scoresBox.innerHTML = "";
      teams.forEach(function (t, i) {
        var c = el("div", "tg-score" + (i === turn ? " active" : ""));
        c.appendChild(el("div", "tg-score-nm",
          t.name + (i === turn ? " — دوره الآن" : "")));
        c.appendChild(el("div", "tg-score-pt", String(t.score)));
        scoresBox.appendChild(c);
      });
    }
    function renderBoard() {
      board.innerHTML = "";
      tiles.forEach(function (it, i) {
        var b = el("button", "tg-tile" + (used[i] ? " used" : ""));
        b.type = "button"; b.disabled = !!used[i]; b.dataset.i = i;
        b.appendChild(el("span", "tg-tile-num", String(i + 1)));
        b.appendChild(el("span", "tg-tile-pts", it._pts + " نقطة"));
        b.appendChild(el("span", "tg-tile-typ", String(it.type || "أسئلة")));
        b.addEventListener("click", function () { openQuestion(i); });
        board.appendChild(b);
      });
    }
    function showSetup() {
      stage = "setup";
      qOverlay.style.display = "none";
      boardBox.style.display = "none";
      setupBox.style.display = "";
      if (overlay) overlay.scrollTop = 0;
    }
    function startGame() {
      var p = pool();
      if (p.length < tileCount) { refreshNote(); return; }
      /* متناسقة متسلسلة بالنوع كما قاعدة عبدالله */
      tiles = pickBalanced(p, tileCount, typesOf(p)).map(function (it) {
        var c = {}; Object.keys(it).forEach(function (k) { c[k] = it[k]; });
        c._pts = gamePoints(it.type); return c;
      });
      teams = nameInputs.map(function (inp, i) {
        return { name: inp.value.trim() || DEFAULT_NAMES[i], score: 0 };
      });
      turn = 0; used = {}; current = -1; stage = "board";
      setupBox.style.display = "none";
      endBox.style.display = "none";
      board.style.display = "";
      turnBox.style.display = "";
      boardBox.style.display = "";
      renderScores(); renderBoard();
      if (overlay) overlay.scrollTop = 0;
      try { history.pushState({ tg: "board" }, "", location.href); }
      catch (e) {}
    }
    startBtn.addEventListener("click", startGame);

    function openQuestion(i) {
      if (used[i]) return;
      current = i;
      var it = tiles[i];
      qMeta.innerHTML = "";
      qMeta.appendChild(el("span", "tg-chip", String(it.type || "أسئلة")));
      qMeta.appendChild(el("span", "tg-chip",
        it._doorLabel + " • " + (it._lessonTitle || it.title || "")));
      qMeta.appendChild(el("span", "tg-chip gold", it._pts + " نقطة"));
      var q = String(it.q);
      if (it.opts && it.opts.length &&
          q.indexOf(String(it.opts[0])) < 0)
        q += "\n" + it.opts.map(function (o, j) {
          return "(" + "أبجد"[j] + ") " + o;
        }).join(" — ");
      qText.textContent = q;
      qAns.innerHTML = "";
      qAns.appendChild(el("small", null, "الإجابة النموذجية"));
      qAns.appendChild(el("span", null, String(it.a)));
      if (it.src) qAns.appendChild(el("div", "qb8-src", "المصدر: " + it.src));
      qAns.style.display = "none";
      showBtn.style.display = "";
      awardBtn.style.display = "none";
      noBtn.style.display = "none";
      qOverlay.style.display = "flex";
      stage = "question";
      try { history.pushState({ tg: "question" }, "", location.href); }
      catch (e) {}
    }
    showBtn.addEventListener("click", function () {
      qAns.style.display = "block";
      showBtn.style.display = "none";
      awardBtn.textContent = "منح " + tiles[current]._pts +
        " نقطة لـ" + teams[turn].name;
      awardBtn.style.display = "";
      noBtn.style.display = "";
    });
    function closeQuestion(consumeHistory) {
      qOverlay.style.display = "none";
      if (stage === "question") stage = "board";
      if (consumeHistory) {
        suppressPop = true;
        try { history.back(); } catch (e) { suppressPop = false; }
      }
    }
    function finishQuestion(award) {
      if (award) teams[turn].score += tiles[current]._pts;
      used[current] = true;
      closeQuestion(true);
      if (Object.keys(used).length === tiles.length) { endGame(); return; }
      turn = (turn + 1) % teams.length;
      renderScores(); renderBoard();
    }
    awardBtn.addEventListener("click", function () { finishQuestion(true); });
    noBtn.addEventListener("click", function () { finishQuestion(false); });

    function endGame() {
      stage = "end";
      renderScores(); renderBoard();
      var best = Math.max.apply(null, teams.map(function (t) {
        return t.score; }));
      var winners = teams.filter(function (t) {
        return t.score === best; }).map(function (t) { return t.name; });
      endBox.innerHTML = "";
      endBox.appendChild(el("h3", null,
        winners.length > 1 ? "تعادل!" : "الفائز: " + winners[0]));
      endBox.appendChild(el("p", null, teams.map(function (t) {
        return t.name + ": " + t.score + " نقطة";
      }).join(" · ")));
      var again = el("button", "qb8-btn warn tg-start", "العب من جديد");
      again.type = "button";
      again.addEventListener("click", function () {
        suppressPop = true;
        try { history.back(); } catch (e) { suppressPop = false; }
        showSetup();
      });
      endBox.appendChild(again);
      board.style.display = "none";
      turnBox.style.display = "none";
      endBox.style.display = "block";
      if (overlay) overlay.scrollTop = 0;
    }

    /* رجوع الهاتف خطوة خطوة: سؤال ← لوحة ← إعداد ← إغلاق */
    gameBack = function () {
      if (suppressPop) { suppressPop = false; return true; }
      if (stage === "question") { closeQuestion(false); return true; }
      if (stage === "board" || stage === "end") { showSetup(); return true; }
      qOverlay.remove();
      gameBack = null;
      return false;
    };
  }

  /* ---------- مدخل المادة: تدريب عام (+ اختبار للأستاذ) ---------- */
  function entryNode(key) {
    var items = bank(key);
    var wrap = el("div", "qb8-entry");
    wrap.dataset.qbKey = key;
    var train = el("button", "qb8-btn primary");
    train.type = "button";
    train.appendChild(el("span", null, "التدريب العام"));
    train.appendChild(el("small", null, items.length ?
      items.length + " سؤالًا من جميع الأبواب" : "بنك أسئلة المادة قيد الإعداد"));
    train.addEventListener("click", function () { openTraining(key); });
    wrap.appendChild(train);
    if (isTeacher()) {
      var exam = el("button", "qb8-btn warn");
      exam.type = "button";
      exam.appendChild(el("span", null, "إنشاء اختبار من البنك"));
      exam.appendChild(el("small", null, "للأستاذ فقط • قابل للطباعة مع الإجابات"));
      exam.addEventListener("click", function () { openExamBuilder(key); });
      wrap.appendChild(exam);
    }
    return wrap;
  }

  /* ---------- اكتشاف الشاشة الحالية والحقن ---------- */
  function scienceGrade8() {
    var chip = null;
    document.querySelectorAll(".hd-chip.on").forEach(function (c) {
      var t = c.textContent.trim();
      if (t === "الصف الثامن" || t === "الصف السابع") chip = t;
    });
    if (chip) {
      try { sessionStorage.setItem("qb8-sci-grade", chip); } catch (e) {}
      return chip === "الصف الثامن";
    }
    try {
      var saved = sessionStorage.getItem("qb8-sci-grade");
      if (saved) return saved === "الصف الثامن";
      var grades = sessionStorage.getItem("lab-grades") || "";
      if (grades === "8") return true;
      if (grades === "7") return false;
    } catch (e) {}
    return false;
  }
  function parseChip(chipText) {
    var m = /الباب\s+([^\s:]+)\s*:\s*(.*)$/.exec(chipText || "");
    if (!m) return { door: 0, doorTitle: "" };
    var door = ORD.indexOf(m[1]) + 1;
    if (!door) door = parseInt(m[1], 10) || 0;
    return { door: door, doorTitle: (m[2] || "").trim() };
  }
  function sync() {
    if (overlay) return;
    /* عبدالله 2026-12-21: لا أيقونتا تدريب عام/إنشاء اختبار في
       واجهة المواد؛ التدريب في خانة التدريب والاختبار في الأدوات */
    document.querySelectorAll(".qb8-entry").forEach(function (e) { e.remove(); });
    var panel = document.querySelector(".g8-panel");
    var lessonEl = panel ? panel.querySelector(".lab-lesson")
      : document.querySelector(".lab-lesson");
    if (!lessonEl) return;
    /* مواد اللوحة: بنك الدرس داخل أيقونة «أسئلة وتدريبات» نفسها */
    if (panel) {
      var stale = lessonEl.querySelector(":scope > .qb8-box");
      if (stale) stale.remove();
      return;
    }
    var key = "science", grade8 = scienceGrade8();
    var chipEl = lessonEl.querySelector(".lab-chip-ch");
    var parsed = parseChip(chipEl ? chipEl.textContent : "");
    if (parsed.door && parsed.doorTitle)
      cacheDoorTitle(key, parsed.door, parsed.doorTitle);
    var noEl = lessonEl.querySelector(".lab-no");
    var lessonNo = noEl ? parseInt((noEl.textContent.match(/\d+/) || [0])[0], 10) : 0;
    var h2 = lessonEl.querySelector(".lab-lt h2");
    var title = h2 ? h2.textContent.trim() : "";
    var items = lessonItems(key, parsed.door, lessonNo, title, grade8,
      parsed.doorTitle);
    if (!grade8 && !items.length) {
      var stale2 = lessonEl.querySelector(":scope > .qb8-box");
      if (stale2) stale2.remove();
      return;
    }
    var sig = key + "|" + parsed.door + "|" + lessonNo + "|" + title +
      "|" + items.length;
    var box = lessonEl.querySelector(":scope > .qb8-box");
    if (box && box.dataset.qbSig === sig) return;
    if (!box) {
      box = el("section", "qb8-box");
      box.setAttribute("aria-label", "بنك أسئلة الدرس");
      lessonEl.appendChild(box);
    }
    box.dataset.qbSig = sig;
    /* لا مكشوفًا: يظهر فقط عند ضغط أيقونة «أسئلة وتدريبات» */
    box.style.display = box.dataset.qbOpen === sig ? "" : "none";
    renderLessonBank(box, key, items);
  }
  /* علوم ثامن: خانة التدريب نفسها بمنتقيها المتدرج (فصل ثم باب
     ثم درس) وتوليدها المتسلسل التفاعلي، لا قائمة الأبواب والدروس
     كلها مطروحة طويلة (عبدالله 2026-12-21) */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest(".lab-nav button") : null;
    if (!btn || btn.textContent.trim() !== "تدريب") return;
    if (document.querySelector(".g8-panel") || !scienceGrade8()) return;
    e.preventDefault(); e.stopPropagation();
    openTraining("science");
  }, true);
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("button") : null;
    if (!btn || btn.textContent.indexOf("أسئلة وتدريبات") < 0) return;
    if (document.querySelector(".g8-panel")) return;
    setTimeout(function () {
      var box = document.querySelector(".lab-lesson > .qb8-box");
      if (!box) return;
      box.dataset.qbOpen = box.dataset.qbSig;
      box.style.display = "";
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 350);
  }, true);

  var queued = false;
  function queueSync() {
    if (queued) return;
    queued = true;
    setTimeout(function () {
      queued = false;
      try { sync(); } catch (e) { /* لا نكسر التطبيق أبدًا */ }
    }, 120);
  }
  new MutationObserver(queueSync).observe(document.documentElement, {
    subtree: true, childList: true
  });
  if (document.readyState !== "loading") queueSync();
  else document.addEventListener("DOMContentLoaded", queueSync);

  /* للاختبار الآلي فقط */
  window.__QB8_UI = { sync: sync, openTraining: openTraining,
    openTeamGame: openTeamGame, gameItems: gameItems,
    openExamBuilder: openExamBuilder, bank: bank,
    interactive: interactive, ixStyles: ixStyles, typeRank: typeRank,
    pickBalanced: pickBalanced, typesOf: typesOf };
})();
