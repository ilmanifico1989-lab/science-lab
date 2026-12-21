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
  var bankCache = {};
  function bank(key) {
    if (bankCache[key]) return bankCache[key];
    var all = window.__QB8 || {};
    var arr = all[key];
    var out = Array.isArray(arr) ? arr.filter(function (it) {
      return it && it.q != null && String(it.q).trim() !== "";
    }).map(function (it) { return normalize(key, it); }) : [];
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
      "أسئلة بنك المادة من جميع الأبواب للدراسة والمراجعة. " +
      "صفِّ بالباب أو النوع، واخلط الترتيب متى شئت."));
    if (!items.length) {
      sheet.appendChild(el("div", "qb8-soon",
        "أسئلة بنك هذه المادة قيد الإعداد، ويفتح تدريبها العام هنا عند اكتمالها."));
      return;
    }
    var state = { door: 0, type: "الكل", order: items.slice(),
      shuffled: false, limit: 60 };
    var doorChips = el("div", "qb8-chips");
    var typeChips = el("div", "qb8-chips");
    var tools = el("div", "qb8-tools");
    var count = el("span", "qb8-count", "");
    var list = el("div", "qb8-list");

    function chipRow(row, values, current, onPick) {
      row.innerHTML = "";
      values.forEach(function (v) {
        var c = el("button", "qb8-chip" + (v.value === current ? " on" : ""), v.label);
        c.type = "button";
        c.addEventListener("click", function () { onPick(v.value); });
        row.appendChild(c);
      });
    }
    function paint() {
      chipRow(doorChips,
        [{ value: 0, label: "كل الأبواب" }].concat(doorsOf(items).map(function (d) {
          return { value: d, label: doorLabel(key, d, items) };
        })),
        state.door, function (v) { state.door = v; state.limit = 60; paint(); });
      chipRow(typeChips,
        [{ value: "الكل", label: "كل الأنواع" }].concat(typesOf(items).map(function (t) {
          return { value: t, label: t };
        })),
        state.type, function (v) { state.type = v; state.limit = 60; paint(); });
      var shown = state.order.filter(function (it) {
        return (!state.door || String(it._doorId) === String(state.door)) &&
          (state.type === "الكل" || String(it.type || "أسئلة") === state.type);
      });
      count.textContent = shown.length + " سؤالًا" +
        (state.shuffled ? " • مخلوطة" : "");
      list.innerHTML = "";
      if (!shown.length)
        list.appendChild(el("div", "qb8-soon", "لا أسئلة بهذه التصفية بعد."));
      /* بنك العلوم آلاف الأسئلة: عرض دفعات حتى لا يثقل الهاتف */
      shown.slice(0, state.limit).forEach(function (it) {
        list.appendChild(questionCard(it, key, true));
      });
      if (shown.length > state.limit) {
        var more = el("button", "qb8-btn primary",
          "عرض المزيد (" + (shown.length - state.limit) + " سؤالًا باقيًا)");
        more.type = "button";
        more.style.cssText = "width:100%;padding:13px;margin:8px 0";
        more.addEventListener("click", function () {
          state.limit += 60; paint();
        });
        list.appendChild(more);
      }
    }
    var shuffleBtn = el("button", "qb8-btn primary", "خلط الأسئلة");
    shuffleBtn.type = "button";
    shuffleBtn.addEventListener("click", function () {
      state.order = shuffle(items);
      state.shuffled = true;
      paint();
    });
    var orderBtn = el("button", "qb8-btn", "الترتيب الأصلي");
    orderBtn.type = "button";
    orderBtn.addEventListener("click", function () {
      state.order = items.slice();
      state.shuffled = false;
      paint();
    });
    var showAll = el("button", "qb8-btn", "إظهار كل الإجابات");
    showAll.type = "button";
    var allOn = false;
    showAll.addEventListener("click", function () {
      allOn = !allOn;
      setAllAnswers(list, allOn);
      showAll.textContent = allOn ? "إخفاء كل الإجابات" : "إظهار كل الإجابات";
    });
    tools.appendChild(shuffleBtn);
    tools.appendChild(orderBtn);
    tools.appendChild(showAll);
    tools.appendChild(count);
    sheet.appendChild(el("div", "qb8-label", "الباب"));
    sheet.appendChild(doorChips);
    sheet.appendChild(el("div", "qb8-label", "نوع السؤال"));
    sheet.appendChild(typeChips);
    sheet.appendChild(tools);
    sheet.appendChild(list);
    paint();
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
    var doors = doorsOf(items);
    var types = typesOf(items);
    /* دروس البنك كما هي في البيانات: باب ← دروس بعناوينها */
    var lessonsByDoor = {};
    items.forEach(function (it) {
      var d = it._doorId, l = it._lessonNum;
      lessonsByDoor[d] = lessonsByDoor[d] || {};
      if (!lessonsByDoor[d][l])
        lessonsByDoor[d][l] = { door: d, lesson: l, title: it.title || "", n: 0 };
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
      var n = items.filter(function (it) {
        return String(it._doorId) === String(d); }).length;
      return esc(doorLabel(key, d, items)) + " <small>(" + n + " سؤالًا)</small>";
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
      return esc(doorLabel(key, p[0], items)) + " • الدرس (" + p[1] + ")" +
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
        return ds.indexOf(String(it._doorId)) >= 0 &&
          ls.indexOf(it._doorId + "." + it._lessonNum) >= 0 &&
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
    var panel = document.querySelector(".g8-panel");
    var lessonEl = panel ? panel.querySelector(".lab-lesson")
      : document.querySelector(".lab-lesson");
    /* مدخل مادة سابقة لا يبقى في DOM مخفيًا عند تبديل المادة
       (كالوطنية خارج الخدمة): المدخل الصحيح وحده في حاويته. */
    document.querySelectorAll(".qb8-entry").forEach(function (entry) {
      var valid = panel ? panel.contains(entry)
        : (!lessonEl && entry.closest(".hd"));
      if (!valid) entry.remove();
    });

    /* شاشة درس: خانة بنك الدرس تحت الدرس */
    if (lessonEl) {
      var key = null, grade8 = true;
      if (panel) {
        var aria = panel.getAttribute("aria-label") || "";
        var label = aria.replace(/\s*—.*$/, "").trim();
        key = SUBJ[label] || null;
      } else {
        key = "science";
        grade8 = scienceGrade8();
      }
      if (!key) return;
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
      /* علوم سابع: لا خانة بنك ثامن أصلًا */
      if (!panel && !grade8 && !items.length) {
        var stale = lessonEl.querySelector(":scope > .qb8-box");
        if (stale) stale.remove();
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
      renderLessonBank(box, key, items);
      return;
    }

    /* شاشة أبواب مادة ثامن */
    if (panel) {
      var aria2 = panel.getAttribute("aria-label") || "";
      var label2 = aria2.replace(/\s*—.*$/, "").trim();
      var key2 = SUBJ[label2] || null;
      if (!key2) return; /* الوطنية وغيرها خارج الخدمة */
      var doorsWrap = panel.querySelector(".g8-doors");
      if (!doorsWrap) return;
      var existing = panel.querySelector(":scope .qb8-entry");
      if (existing && existing.dataset.qbKey === key2 &&
          existing.dataset.qbTeacher === String(isTeacher())) return;
      if (existing) existing.remove();
      var entry = entryNode(key2);
      entry.dataset.qbTeacher = String(isTeacher());
      var heading = doorsWrap.previousElementSibling;
      if (heading && heading.classList.contains("hd-h"))
        heading.parentNode.insertBefore(entry, heading);
      else doorsWrap.parentNode.insertBefore(entry, doorsWrap);
      return;
    }

    /* رئيسية العلوم (ثامن فقط): مدخل التدريب/الاختبار فوق الأبواب */
    var hd = document.querySelector(".hd");
    if (!hd || !scienceGrade8()) return;
    var sciDoors = hd.querySelector(".hd-chs");
    if (!sciDoors) return;
    /* التقط عناوين أبواب العلوم الظاهرة لاستعمالها في التصفية */
    sciDoors.querySelectorAll(".hd-ch").forEach(function (btn) {
      var em = btn.querySelector("em");
      var b = btn.querySelector(".bd b");
      var p = parseChip(em ? em.textContent + ": " + (b ? b.textContent : "") : "");
      if (p.door && p.doorTitle) cacheDoorTitle("science", p.door, p.doorTitle);
    });
    var ex = hd.querySelector(":scope .qb8-entry");
    if (ex && ex.dataset.qbKey === "science" &&
        ex.dataset.qbTeacher === String(isTeacher())) return;
    if (ex) ex.remove();
    var sciEntry = entryNode("science");
    sciEntry.dataset.qbTeacher = String(isTeacher());
    var h = sciDoors.previousElementSibling;
    if (h && h.classList.contains("hd-h")) h.parentNode.insertBefore(sciEntry, h);
    else sciDoors.parentNode.insertBefore(sciEntry, sciDoors);
  }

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
