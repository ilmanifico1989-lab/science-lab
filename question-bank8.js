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
    var out = { door: it.door, lesson: it.lesson, title: it.title,
      type: it.type, q: clean(it.q), a: it.a == null ? null : clean(it.a),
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
  function typesOf(items) {
    var seen = [], map = {};
    items.forEach(function (it) {
      var t = String(it.type || "أسئلة").trim() || "أسئلة";
      if (!map[t]) { map[t] = 1; seen.push(t); }
    });
    return seen;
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

  /* ---------- بطاقة سؤال واحدة: إجابة مخفية تظهر بضغطة ---------- */
  function questionCard(it, key, showWhere) {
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
    ans.appendChild(el("b", null, "الإجابة: "));
    ans.appendChild(document.createTextNode(
      it.a != null && String(it.a).trim() !== "" ? String(it.a) :
      "إجابتها النموذجية قيد الإعداد."));
    if (it.src) ans.appendChild(el("div", "qb8-src", "المصدر: " + it.src));
    var btn = el("button", "qb8-btn qb8-reveal", "أظهر الإجابة");
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () {
      var on = ans.classList.toggle("on");
      btn.textContent = on ? "أخفِ الإجابة" : "أظهر الإجابة";
      btn.setAttribute("aria-expanded", on ? "true" : "false");
    });
    q.appendChild(btn);
    q.appendChild(ans);
    q._qbAns = ans; q._qbBtn = btn;
    return q;
  }
  function setAllAnswers(root, on) {
    root.querySelectorAll(".qb8-q").forEach(function (q) {
      if (q._qbAns) q._qbAns.classList.toggle("on", on);
      if (q._qbBtn) {
        q._qbBtn.textContent = on ? "أخفِ الإجابة" : "أظهر الإجابة";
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
      "أسئلة هذا الدرس مصنفة بالنوع. فكّر في الإجابة أولًا، ثم اضغط لإظهارها."));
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
          group.forEach(function (it) { list.appendChild(questionCard(it, key, false)); });
        });
      } else {
        shown.forEach(function (it) { list.appendChild(questionCard(it, key, false)); });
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
    overlay.remove();
    overlay = null;
    document.body.classList.remove("qb8-open");
  }
  /* رجوع الهاتف/زر الرجوع الظاهر يغلق طبقتنا وحدها: هذا الملف
     يُحمّل قبل lab-back.js فيصل مستمعنا أولًا ويوقف الباقي. */
  window.addEventListener("popstate", function (e) {
    if (!overlay) return;
    e.stopImmediatePropagation();
    closeOverlay();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay) history.back();
  });

  /* ---------- 2) التدريب العام ---------- */
  function openTraining(key) {
    var items = bank(key);
    var sheet = openOverlay("التدريب العام — " + LABEL[key]);
    sheet.appendChild(el("p", "qb8-sub",
      "اختر أبوابًا ودروسًا أو حدّد الكل، ونوع الأسئلة وعددها، ثم ولّد التدريب."));
    if (!items.length) {
      sheet.appendChild(el("div", "qb8-soon",
        "أسئلة بنك هذه المادة قيد الإعداد، ويفتح تدريبها العام هنا عند اكتمالها."));
      return;
    }
    var lessonBoxes = [], typeBoxes = [];
    var list = el("div", "qb8-list");
    var count = el("span", "qb8-count", "");
    function checkLab(text, checked) {
      var lab = el("label", "qb8-check");
      lab.style.cssText = "display:flex;gap:6px;align-items:center;margin:3px 0;line-height:1.7";
      var cb = document.createElement("input"); cb.type = "checkbox";
      cb.checked = !!checked;
      lab.appendChild(cb);
      lab.appendChild(el("span", null, text));
      return { lab: lab, cb: cb };
    }
    [1, 2].forEach(function (term) {
      var termItems = items.filter(function (it) { return it._term === term; });
      if (!termItems.length) return;
      sheet.appendChild(el("div", "qb8-label",
        term === 1 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني"));
      doorsOf(termItems).forEach(function (doorId) {
        var doorItems = termItems.filter(function (it) {
          return String(it._doorId) === String(doorId); });
        if (!doorItems.length) return;
        var dh = checkLab(doorLabel(key, doorId, items) +
          " (" + doorItems.length + " سؤالًا)", true);
        dh.lab.style.fontWeight = "800";
        sheet.appendChild(dh.lab);
        var mine = [];
        var seen = {};
        doorItems.forEach(function (it) {
          var lk = it._term + ":" + it._doorNum + "." + it._lessonNum;
          if (seen[lk]) return; seen[lk] = true;
          var n = doorItems.filter(function (x) {
            return x._lessonNum === it._lessonNum; }).length;
          var row = checkLab("الدرس (" + it._lessonNum + "): " +
            it._lessonTitle + " (" + n + ")", true);
          row.lab.style.marginInlineStart = "18px";
          row.cb.dataset.lesson = lk;
          sheet.appendChild(row.lab);
          lessonBoxes.push(row.cb); mine.push(row.cb);
        });
        dh.cb.addEventListener("change", function () {
          mine.forEach(function (cb) { cb.checked = dh.cb.checked; }); });
      });
    });
    sheet.appendChild(el("div", "qb8-label", "نوع السؤال"));
    typesOf(items).forEach(function (t) {
      var row = checkLab(t + " (" + items.filter(function (it) {
        return String(it.type || "أسئلة") === t; }).length + ")", true);
      row.cb.dataset.type = t;
      sheet.appendChild(row.lab); typeBoxes.push(row.cb);
    });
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
      lessonBoxes.concat(typeBoxes).forEach(function (cb) { cb.checked = true; }); });
    mk("إلغاء الكل", "", function () {
      lessonBoxes.concat(typeBoxes).forEach(function (cb) { cb.checked = false; }); });
    var allOn = false;
    var showAll = mk("إظهار كل الإجابات", "", function () {
      allOn = !allOn; setAllAnswers(list, allOn);
      showAll.textContent = allOn ? "إخفاء كل الإجابات" : "إظهار كل الإجابات";
    });
    function generate() {
      var lessons = lessonBoxes.filter(function (cb) { return cb.checked; })
        .map(function (cb) { return cb.dataset.lesson; });
      var types = typeBoxes.filter(function (cb) { return cb.checked; })
        .map(function (cb) { return cb.dataset.type; });
      var pool = items.filter(function (it) {
        return lessons.indexOf(it._term + ":" + it._doorNum + "." +
          it._lessonNum) >= 0 &&
          types.indexOf(String(it.type || "أسئلة")) >= 0;
      });
      var want = Math.max(1, parseInt(num.value, 10) || 20);
      var picked = shuffle(pool).slice(0, want);
      count.textContent = picked.length + " سؤالًا من " + pool.length + " متاحًا";
      list.innerHTML = "";
      if (!picked.length)
        list.appendChild(el("div", "qb8-soon",
          "لا أسئلة بهذا الاختيار؛ حدّد دروسًا وأنواعًا أولًا."));
      picked.forEach(function (it) {
        list.appendChild(questionCard(it, key, true)); });
      allOn = false; showAll.textContent = "إظهار كل الإجابات";
    }
    mk("توليد التدريب", "primary", generate);
    tools.appendChild(count);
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
    picked.forEach(function (it, i) {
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
      "اختر الأبواب والدروس والأنواع، وعدد الأسئلة ودرجة كل سؤال، " +
      "ثم ولّد اختبارًا قابلًا للطباعة مع نسخة إجابات منفصلة."));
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

    sheet.appendChild(el("div", "qb8-label", "الأبواب"));
    var doorGroup = checkGroup(doors, function (d) {
      var pp = d.split(":");
      var n = items.filter(function (it) {
        return it._term === +pp[0] && String(it._doorId) === pp[1]; }).length;
      var sample = items.filter(function (it) {
        return it._term === +pp[0] && String(it._doorId) === pp[1]; })[0];
      return esc((+pp[0] === 1 ? "الفصل الأول — " : "الفصل الثاني — ") +
        (sample ? sample._doorLabel : d)) + " <small>(" + n + " سؤالًا)</small>";
    });
    sheet.appendChild(groupTools(doorGroup));
    sheet.appendChild(doorGroup.node);

    sheet.appendChild(el("div", "qb8-label", "الدروس"));
    var lessonValues = [];
    doors.forEach(function (d) {
      Object.keys(lessonsByDoor[d]).sort(function (a, b) { return a - b; })
        .forEach(function (l) { lessonValues.push(d + "." + l); });
    });
    var lessonGroup = checkGroup(lessonValues, function (v) {
      var p = v.split("."), info = lessonsByDoor[p[0]][p[1]];
      return esc((info.term === 1 ? "الفصل الأول" : "الفصل الثاني") +
        " • الباب (" + info.doorNum + ") • الدرس (" + p[1] + ")") +
        (info.title ? ": " + esc(info.title) : "") +
        " <small>(" + info.n + " سؤالًا)</small>";
    });
    sheet.appendChild(groupTools(lessonGroup));
    sheet.appendChild(lessonGroup.node);

    sheet.appendChild(el("div", "qb8-label", "أنواع الأسئلة"));
    var typeGroup = checkGroup(types, function (t) {
      var n = items.filter(function (it) {
        return String(it.type || "أسئلة") === t;
      }).length;
      return esc(t) + " <small>(" + n + " سؤالًا)</small>";
    });
    sheet.appendChild(groupTools(typeGroup));
    sheet.appendChild(typeGroup.node);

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
    var countInput = field("عدد الأسئلة", Math.min(10, items.length), 1);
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

    function pool() {
      var ds = doorGroup.values();
      var ls = lessonGroup.values();
      var ts = typeGroup.values();
      return items.filter(function (it) {
        return ds.indexOf(it._term + ":" + it._doorId) >= 0 &&
          ls.indexOf(it._term + ":" + it._doorId + "." + it._lessonNum) >= 0 &&
          ts.indexOf(String(it.type || "أسئلة")) >= 0;
      });
    }
    function refresh() {
      var p = pool();
      var want = Math.max(1, parseInt(countInput.value, 10) || 1);
      var points = Math.max(1, parseInt(pointsInput.value, 10) || 1);
      note.className = "qb8-note" + (p.length ? "" : " err");
      note.textContent = p.length ?
        "المتاح من اختيارك: " + p.length + " سؤالًا. سيُولَّد " +
          Math.min(want, p.length) + " سؤالًا × " + points +
          " = " + Math.min(want, p.length) * points + " درجة." +
          (want > p.length ? " (طلبت أكثر من المتاح، فيؤخذ المتاح كله.)" : "") :
        "لا أسئلة مطابقة لاختيارك؛ وسّع الأبواب أو الدروس أو الأنواع.";
      genBtn.disabled = !p.length;
    }
    [doorGroup, lessonGroup, typeGroup].forEach(function (g) {
      g.node.addEventListener("change", refresh);
    });
    countInput.addEventListener("input", refresh);
    pointsInput.addEventListener("input", refresh);
    refresh();

    genBtn.addEventListener("click", function () {
      var p = pool();
      if (!p.length) { refresh(); return; }
      var want = Math.max(1, parseInt(countInput.value, 10) || 1);
      var points = Math.max(1, parseInt(pointsInput.value, 10) || 1);
      var title = titleInput.value.trim() || ("اختبار " + LABEL[key]);
      var picked = shuffle(p).slice(0, Math.min(want, p.length));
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
    openExamBuilder: openExamBuilder, bank: bank };
})();
