/* مواد الصف السابع داخل مختبر العلوم بنفس آلية مواد الصف الثامن:
   شريط مواد تحت الترويسة، لوحة داخل المختبر نفسه بنفس أصناف
   العلوم (lab-lesson/lab-media/lab-actions/hd-ch)، فصلان وأبواب
   ودروس، خانة تحضير داخل الدرس بأربع خانات للأستاذ، ملخص وخريطة
   وبنك أسئلة تحت الدرس، تدريب عام وإنشاء اختبار للأستاذ.
   علوم سابع 79 درسًا بمحاكاتها وفيديو/عروض الدروس القديمة المطابقة،
   وإسلامية سابع 25 موضوعًا بلا صور إطلاقًا وبلا محاكاة.
   v179: فتحت رياضيات/عربي/إنجليزية/جغرافيا/تاريخ/حاسوب سابع
   بأبوابها ودروسها من تقسيم الأسابيع الوزاري، ودروسها موسومة
   «قيد الإعداد» بصدق وبنكها فارغ حتى تُخدم تحضيراتها وعروضها؛
   والقرآن مدخل «قيد الإعداد» فقط لأن كتابه ناقص (نوح فقط،
   والمعارج والحاقة غائبتان) ولا تقسيم وزاريًا له، والوطنية
   خارج الخدمة فلا مدخل لها.
   لا يمس علوم/مواد الثامن ولا علوم سابع القديمة في الرئيسية. */
(function () {
  "use strict";
  var ORD = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس",
    "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر"];
  /* ترتيب الشريط وألوانه وأيقوناته نفس شريط مواد الثامن */
  function sIco(p) {
    return '<svg class="ui-ic mono" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
  }
  var SUBJ = {
    science: { label: "العلوم", hint: "79 درسًا — فصلان", c: "#0e7c86", bg: "#d9f2f0",
      data: function () { return window.__SC7; }, islamic: false,
      icon: sIco('<path d="M9 3h6M10 3v6l-5 9.2A2 2 0 0 0 6.8 21h10.4a2 2 0 0 0 1.8-2.8L14 9V3"/><path d="M7.5 15h9"/>') },
    math: { label: "الرياضيات", hint: "75 درسًا — فصلان", c: "#12808a", bg: "#dff3f1",
      data: function () { return window.__MA7; }, islamic: false,
      icon: sIco('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>') },
    arabic: { label: "اللغة العربية", hint: "51 موضوعًا — فصلان", c: "#177f7a", bg: "#e0f3ec",
      data: function () { return window.__AR7; }, islamic: false,
      icon: sIco('<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>') },
    english: { label: "اللغة الإنجليزية", hint: "57 درسًا — فصلان", c: "#d84f7e", bg: "#fde3ec",
      data: function () { return window.__EN7; }, islamic: false,
      icon: sIco('<path d="M4 5h9M8.5 3v2c0 4-2.5 7.5-5.5 9.5M5.5 8.5c1.8 3 4.8 5.5 8 6.5M13 21l4.5-10L22 21M14.8 17h5.4"/>') },
    islamic: { label: "التربية الإسلامية", hint: "25 موضوعًا — فصلان", c: "#1d9e6c", bg: "#dcf5e7",
      data: function () { return window.__IS7; }, islamic: true },
    history: { label: "التاريخ", hint: "30 موضوعًا — قيد الإعداد", c: "#a86a2c", bg: "#f6e8d5",
      data: function () { return window.__HI7; }, islamic: false,
      icon: sIco('<path d="M4 21h16M5 21v-9M9.5 21v-9M14.5 21v-9M19 21v-9M3 12l9-7 9 7z"/>') },
    geography: { label: "الجغرافيا", hint: "45 درسًا — فصلان", c: "#3d8b37", bg: "#e2f3dc",
      data: function () { return window.__GE7; }, islamic: false,
      icon: sIco('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/>') },
    computer: { label: "الحاسوب", hint: "12 درسًا — محاكاة عملية", c: "#2f6bf0", bg: "#ddeafd",
      data: function () { return window.__CO7; }, islamic: false,
      icon: sIco('<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2.5 20h19"/>') },
    quran: { label: "القرآن الكريم", hint: "سورة نوح — تلقين وتسميع", c: "#0f766e", bg: "#d7f0ec",
      data: function () { return window.__QR7; }, islamic: false,
      icon: sIco('<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13M8 9.5h1.5M14.5 9.5H16"/>') }
  };

  /* تنويع بنك سابع (عبدالله 2026-12-21): صِل وعرّف وصح أو خطأ
     وأكمل في كل درس، مشتقة من أزواج مصطلح/تعريف في عرض الدرس
     وملخصه وخريطته نفسه، وإجابتها نص ذلك الموضع. */
  (function diversify7() {
    function clean7(s) {
      return String(s == null ? "" : s).replace(/\*\*/g, "")
        .replace(/\s+/g, " ").trim();
    }
    [[window.__SC7, "science"], [window.__IS7, "islamic"]].forEach(function (pair) {
      var data = pair[0], subj7 = pair[1];
      if (!data || !data.lessons) return;
      Object.keys(data.lessons).forEach(function (k) {
        var lc = data.lessons[k];
        lc.bank = lc.bank || [];
        var types = {};
        lc.bank.forEach(function (b) { types[b.type] = 1; });
        var pairs = [], seen = {};
        function addPair(term, def) {
          term = clean7(term).replace(/^[0-9٠-٩]+[.、)\-]\s*/, "");
          def = clean7(def);
          if (term.length < 2 || term.length > 40 || def.length < 8 ||
              def.length > 180 || term.split(" ").length > 4 ||
              /^(أولا|ثانيا|ثالثا|مثال|ملاحظة|تنبيه|شرح الدرس|العرض)$/.test(term) ||
              seen[term]) return;
          seen[term] = 1; pairs.push({ term: term, def: def });
        }
        (lc.sections || []).forEach(function (sec) {
          if (/تقويم/.test(sec.h || "")) return;
          (sec.b || []).forEach(function (b) {
            var x = clean7(b), m;
            if (x.length < 14 || x.length > 320) return;
            if ((m = /^([^:：]{2,40}?)[:：]\s*(.{10,})$/.exec(x)))
              addPair(m[1], m[2]);
            else if ((m = /^([^:：.]{2,40}?)\s+(?:هو|هي)\s+(.{10,})$/.exec(x)))
              addPair(m[1], m[2]);
          });
        });
        ((lc.map || {}).branches || []).forEach(function (br) {
          (br.kids || []).forEach(function (kid) {
            var x = clean7(kid), m;
            if ((m = /^([^:：]{2,40}?)[:：]\s*(.{6,})$/.exec(x)))
              addPair(m[1], m[2]);
            else if (br.t && x.length >= 8 && x.length <= 110)
              addPair(br.t, x);
          });
        });
        (lc.summary || []).forEach(function (s) {
          var m = /^([^:：]{2,40}?)[:：]\s*(.{8,})$/.exec(clean7(s));
          if (m) addPair(m[1], m[2]);
        });
        if (!pairs.length) return;
        var haveQ = {};
        lc.bank.forEach(function (b) { haveQ[b.q] = 1; });
        function push(type, q, a) {
          if (haveQ[q]) return; haveQ[q] = 1;
          lc.bank.push({ type: type, q: q, a: a,
            src: "من تحضير الدرس وملخصه" });
        }
        if (!types["عرّف"] && !types["تعريف"])
          push("عرّف", "عرّف: " + pairs[0].term + ".", pairs[0].def);
        if (!types["أكمل"] && !types["إكمال"])
          push("أكمل", "أكمل الفراغ: يُقصد بـ«......» : " + pairs[0].def,
            pairs[0].term);
        if (!types["صح أو خطأ"] && !types["صح/خطأ"] && pairs.length >= 2)
          push("صح أو خطأ",
            "ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام الخاطئة مع تصحيح الخطأ: " +
            pairs[0].term + " : " + pairs[1].def,
            "خاطئة (✗)، والصواب: " + pairs[0].term + " : " + pairs[0].def);
        var mp = pairs.filter(function (p) { return p.def.length <= 110; })
          .slice(0, 4);
        if (!types["مطابقة"] && mp.length >= 3) {
          var defs = mp.map(function (p) { return p.def; });
          var shifted = defs.slice(1).concat(defs.slice(0, 1));
          var letters = ["أ", "ب", "ج", "د"];
          push("مطابقة", "صِل كل مصطلح بمعناه الصحيح:\n" +
            mp.map(function (p, i) {
              return (i + 1) + ") " + p.term + "        (" + letters[i] +
                ") " + shifted[i];
            }).join("\n"),
            mp.map(function (p, i) {
              return (i + 1) + "–" + letters[shifted.indexOf(p.def)] +
                " (" + p.term + ")";
            }).join("، "));
        }

        /* خصوصية المادة في سابع: علوم تجربة وقانون، إسلامية حكم ودليل */
        var SPEC7 = subj7 === "science" ? [
          ["تجربة واستنتاج", /تجربة|ملاحظة|استنتاج|نتيجة|محاكاة/,
           function (h) { return "ماذا تلاحظ وتستنتج من «" + h + "»؟ بيّن الملاحظة ثم الاستنتاج."; }],
          ["قانون وتطبيق", /قانون|معادلة|حساب|قياس|كثافة|سرعة|كتلة|حجم|حرارة/,
           function (h) { return "اذكر قانون أو طريقة قياس «" + h + "» وطبّقها على مثال من الدرس."; }]]
        : [
          ["حكم وفائدة", /حكم|فضل|فائدة|ثمرة|حكمة|أهمية/,
           function (h) { return "بيّن الحكم أو الفائدة في «" + h + "» كما ورد في الدرس."; }],
          ["دليل واستدلال", /دليل|آية|حديث|قال تعالى|قال رسول|استدل/,
           function (h) { return "ما الدليل الوارد في الدرس على «" + h + "»؟ اذكره وبيّن وجه الاستدلال."; }]];
        var secs7 = (lc.sections || []).filter(function (sec) {
          return !/تقويم/.test(sec.h || "");
        }).map(function (sec) {
          return { head: clean7(sec.h || "").replace(/^\d+\s*[.\-)]\s*/, ""),
            body: (sec.b || []).map(clean7).filter(function (b) {
              return b.length >= 12 && b.length <= 300; }) };
        }).filter(function (sec) { return sec.head && sec.body.length; });
        SPEC7.forEach(function (sp, si) {
          var sec = null;
          for (var i = 0; i < secs7.length; i++)
            if (sp[1].test(secs7[i].head) ||
                sp[1].test(secs7[i].body.join(" "))) { sec = secs7[i]; break; }
          if (!sec) sec = secs7[si % Math.max(1, secs7.length)];
          if (sec) push(sp[0], sp[2](sec.head),
            sec.body.slice(0, 4).join("\n"));
        });
      });
    });
  })();

  var panel = null, hiddenCols = null, state = null;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function ico(p) {
    return '<svg class="ui-ic mono" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
  }
  var ICONS = {
    act: ico('<path d="M9 3h6M10 3v6l-5 9.2A2 2 0 0 0 6.8 21h10.4a2 2 0 0 0 1.8-2.8L14 9V3"/><path d="M7.5 15h9"/>'),
    ex: ico('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    summary: ico('<path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h5"/>'),
    map: ico('<circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8.5 7.5 10.5 15M15.5 7.5 13.5 15M9 6h6"/>'),
    bank: ico('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5A2.5 2.5 0 1 1 12 12v1.5M12 17h.01"/>'),
    practical: ico('<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z"/>'),
    game: ico('<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 12v3M6.5 13.5h3M16 12h.01M18 15h.01"/>'),
    review: ico('<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/>'),
    test: ico('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
    book: ico('<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>')
  };
  function thumb(kind) {
    var g = { act: ["#10b8a6", "#2f6bf0"], slides: ["#ff6a5b", "#ffb020"], video: ["#7b5cff", "#2f6bf0"] }[kind];
    var inner = {
      act: '<path d="M52 12h16M55 12v16L44 52a5 5 0 0 0 4.4 7.4h23.2A5 5 0 0 0 76 52L65 28V12" fill="#fff" fill-opacity=".92" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M47.5 46h25l4 7a4 4 0 0 1-3.5 6H47a4 4 0 0 1-3.5-6z" fill="#7b5cff"/>',
      slides: '<rect x="28" y="14" width="64" height="42" rx="6" fill="#fff" fill-opacity=".94"/><path d="M36 46l14-14 10 9 12-13 12 18z" fill="#ff8a5b"/><circle cx="80" cy="24" r="5" fill="#ffb020"/><path d="M60 56v6M46 64h28" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
      video: '<circle cx="60" cy="35" r="21" fill="#fff" fill-opacity=".94"/><path d="M53 25l16 10-16 10z" fill="#7b5cff"/>'
    }[kind];
    return '<svg class="ui-th" viewBox="0 0 120 70" aria-hidden="true"><defs><linearGradient id="g7' + kind +
      '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + g[0] + '"/><stop offset="1" stop-color="' +
      g[1] + '"/></linearGradient></defs><rect width="120" height="70" fill="url(#g7' + kind + ')"/>' +
      '<circle cx="104" cy="10" r="22" fill="#fff" opacity=".12"/><circle cx="14" cy="64" r="20" fill="#fff" opacity=".1"/>' +
      inner + "</svg>";
  }
  function isTeacher() {
    try { return sessionStorage.getItem("lab-role.v1") === "teacher"; } catch (e) { return false; }
  }
  function toast(msg) {
    var t = document.querySelector(".g8-toast"); if (t) t.remove();
    t = el("div", "g8-toast", msg); t.setAttribute("role", "status");
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("show"); }, 10);
    setTimeout(function () { t.remove(); }, 3200);
  }

  /* ---------- شريط مواد الصف السابع ---------- */
  var strip = el("nav", "ds-strip g7-strip");
  strip.setAttribute("aria-label", "مواد الصف السابع");
  strip.style.display = "none";
  var head = el("div", "ds-strip-head", "مواد الصف السابع");
  strip.appendChild(head);
  var row = el("div", "ds-strip-row");
  Object.keys(SUBJ).forEach(function (key) {
    var s = SUBJ[key];
    var b = el("button", "g7-subj" + (s.soon ? " soon" : ""));
    b.type = "button"; b.dataset.g7 = key;
    b.style.setProperty("--sc", s.c); b.style.setProperty("--sbg", s.bg);
    /* الإسلامية بلا صور إطلاقًا: زرها نص فقط */
    if (!s.islamic) {
      var ic = el("span", "g7-subj-ic"); ic.innerHTML = s.icon || ICONS.act; b.appendChild(ic);
    }
    b.appendChild(el("b", null, s.label));
    b.appendChild(el("small", null, s.hint));
    b.addEventListener("click", function () { mount(key, b); });
    row.appendChild(b);
  });
  strip.appendChild(row);
  document.body.appendChild(strip);

  function refreshStrip() {
    var grades = "", role = "";
    try {
      grades = sessionStorage.getItem("lab-grades") || "";
      role = sessionStorage.getItem("lab-role.v1") || "";
    } catch (e) {}
    var show = !document.querySelector(".lg") && role && grades.indexOf("7") >= 0;
    if (show) {
      var top = document.querySelector(".lab-top");
      var ds = document.querySelector(".ds-strip:not(.g7-strip)");
      var anchor = (ds && ds.style.display !== "none") ? ds : top;
      if (anchor && strip.previousElementSibling !== anchor)
        anchor.insertAdjacentElement("afterend", strip);
    }
    strip.style.display = show ? "" : "none";
  }
  new MutationObserver(refreshStrip).observe(document.documentElement,
    { subtree: true, childList: true });
  refreshStrip();

  /* ---------- التقدم ---------- */
  function progStore() {
    try { return JSON.parse(localStorage.getItem("g7-progress.v1") || "{}") || {}; }
    catch (e) { return {}; }
  }
  function recMutate(fn) {
    try {
      var all = progStore();
      var subj = all[state.key] || (all[state.key] = {});
      var rec = subj[state.term] || (subj[state.term] = { started: [], last: null });
      fn(rec);
      localStorage.setItem("g7-progress.v1", JSON.stringify(all));
      return rec;
    } catch (e) { return {}; }
  }
  function termLessons() {
    var out = [], data = SUBJ[state.key].data();
    (data.terms[state.term] || []).forEach(function (d) {
      d.lessons.forEach(function (t, li) {
        out.push({ door: d, lesson: li, title: t,
          key: (state.term + 1) + ":" + d.n + "." + (li + 1) });
      });
    });
    return out;
  }
  function progInfo() {
    var lessons = termLessons();
    var rec = ((progStore()[state.key] || {})[state.term]) || {};
    var started = (rec.started || []).filter(function (k) {
      return lessons.some(function (l) { return l.key === k; }); });
    var done = (rec.done || []).filter(function (k) {
      return lessons.some(function (l) { return l.key === k; }); });
    var last = lessons.filter(function (l) { return l.key === rec.last; })[0] || null;
    var firstUndone = lessons.filter(function (l) { return done.indexOf(l.key) < 0; })[0] || null;
    return { lessons: lessons, started: started, done: done,
      pct: lessons.length ? Math.round(done.length / lessons.length * 100) : 0,
      next: (last && done.indexOf(last.key) < 0 ? last : firstUndone) || lessons[0] || null };
  }
  function lessonKey() { return (state.term + 1) + ":" + state.door.n + "." + (state.lesson + 1); }
  function lessonData() { return SUBJ[state.key].data().lessons[lessonKey()] || {}; }
  function markStarted() {
    recMutate(function (rec) {
      var k = lessonKey();
      if (rec.started.indexOf(k) < 0) rec.started.push(k);
      rec.last = k;
    });
  }
  function markItem(kind, idx, on) {
    recMutate(function (rec) {
      rec[kind] = rec[kind] || {};
      var arr = rec[kind][lessonKey()] || (rec[kind][lessonKey()] = []);
      var at = arr.indexOf(idx);
      if (on && at < 0) arr.push(idx);
      if (!on && at >= 0) arr.splice(at, 1);
    });
  }
  function itemDone(kind, idx) {
    var rec = ((progStore()[state.key] || {})[state.term]) || {};
    return (((rec[kind] || {})[lessonKey()]) || []).indexOf(idx) >= 0;
  }
  /* إكمال الدرس 80% من نشاطاته وأسئلة بنكه معًا وبخوض النوعين، كالثامن */
  function doneCheck(lc) {
    var actN = Math.min(8, quizPool(lc).length || (lc.bank || []).length);
    var bankN = (lc.bank || []).length;
    var rec = ((progStore()[state.key] || {})[state.term]) || {};
    var k = lessonKey();
    var actDone = Math.min(actN, ((rec.act || {})[k] || []).length);
    var bankDone = Math.min(bankN, ((rec.bank || {})[k] || []).length);
    var total = actN + bankN, correct = actDone + bankDone;
    var complete = actN > 0 && bankN > 0 && actDone > 0 && bankDone > 0 && correct / total >= 0.8;
    recMutate(function (r) {
      r.done = r.done || [];
      var at = r.done.indexOf(k);
      if (complete && at < 0) r.done.push(k);
      if (!complete && at >= 0) r.done.splice(at, 1);
    });
    return { actN: actN, bankN: bankN, actDone: actDone, bankDone: bankDone,
      complete: complete, pct: total ? Math.round(correct / total * 100) : 0 };
  }
  function doneBanner(lc) {
    var box = el("div", "g8-done-banner");
    function paint() {
      var c = doneCheck(lc);
      box.textContent = !(c.actN + c.bankN) ?
        "نشاطات الدرس وبنك أسئلته قيد الإعداد." :
        c.complete ?
        "أحسنت، ما شاء الله — أكملت الدرس بنسبة " + c.pct + "%، أنت مؤهل للانتقال إلى الدرس التالي." :
        "لإكمال الدرس يلزم 80% صحيحة: نشاطات " + c.actDone + " من " + c.actN +
        " • أسئلة بنك " + c.bankDone + " من " + c.bankN + " • نسبتك الآن " + c.pct + "%.";
      box.classList.toggle("complete", c.complete);
    }
    paint(); box._paint = paint;
    return box;
  }

  /* ---------- فتح/إغلاق اللوحة ---------- */
  function closeNative() {
    document.documentElement.classList.remove("g8-open", "g8-tool");
    if (panel) { panel.remove(); panel = null; }
    if (hiddenCols) { hiddenCols.style.display = ""; hiddenCols = null; }
    state = null;
    strip.querySelectorAll(".g7-subj").forEach(function (b) { b.classList.remove("cur"); });
    var tree = document.querySelector(".g7-tree-wrap"); if (tree) tree.remove();
  }
  function mount(key, btn) {
    /* لو لوحة ثامن مفتوحة أغلقها بآليتها نفسها أولًا */
    if (document.querySelector(".g8-panel:not(.g7-panel)")) {
      document.querySelectorAll(".ds-subj").forEach(function (b) {
        if (((b.querySelector("b") || {}).textContent || "") === "العلوم") b.click();
      });
    }
    closeNative();
    document.documentElement.classList.add("g8-open");
    state = { key: key, term: 0, door: null, lesson: null, view: null,
      slide: 0, tree: false, train: null, exam: null };
    panel = el("section", "g8-panel g7-panel");
    /* وسم لا يطابق مفاتيح بنك ثامن حتى لا يحقن أسئلته في سابع */
    panel.setAttribute("aria-label", key === "science" ? "علوم الصف السابع" :
      key === "islamic" ? "إسلامية الصف السابع" :
      SUBJ[key].label + " — الصف السابع");
    panel.style.setProperty("--g8c", SUBJ[key].c);
    strip.insertAdjacentElement("afterend", panel);
    var cols = document.querySelector(".lab-cols");
    if (cols) { cols.style.display = "none"; hiddenCols = cols; }
    strip.querySelectorAll(".g7-subj").forEach(function (b) {
      b.classList.toggle("cur", b.dataset.g7 === key); });
    render(); window.scrollTo(0, 0);
  }

  function hero() {
    var h = el("section", "hd-hero g8-hero");
    var info = progInfo();
    var t = el("div");
    t.appendChild(el("small", null, "مرحبًا بك في"));
    t.appendChild(el("h1", null, SUBJ[state.key].label));
    var chips = el("div", "hd-chips");
    chips.appendChild(el("button", "hd-chip on", "الصف السابع"));
    var bar = el("div", "g8-sem");
    bar.setAttribute("role", "tablist"); bar.setAttribute("aria-label", "الفصل الدراسي");
    ["الفصل الأول", "الفصل الثاني"].forEach(function (t2, i) {
      var b = el("button", "hd-chip" + (i === state.term ? " on" : ""), t2); b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === state.term ? "true" : "false");
      b.addEventListener("click", function () {
        state.term = i; state.door = null; state.lesson = null; state.view = null;
        state.train = null; state.exam = null; render();
      });
      bar.appendChild(b);
    });
    chips.appendChild(bar);
    t.appendChild(chips);
    h.appendChild(t);
    if (!state.door && !state.view && info.next) {
      var nx = el("div", "hd-resume");
      nx.appendChild(el("small", null, "الدرس التالي لك"));
      nx.appendChild(el("b", null, "الدرس (" + (info.next.lesson + 1) + "): " + info.next.title));
      var track = el("div", "hd-bar");
      var fill = el("i"); fill.style.width = info.pct + "%";
      track.appendChild(fill); nx.appendChild(track);
      nx.appendChild(el("small", null,
        "أنجزت " + info.done.length + " من " + info.lessons.length + " دروس"));
      var go = el("button", "hd-go",
        !info.started.length && !info.done.length ? "ابدأ الدرس الأول" : "ابدأ الدرس");
      go.type = "button";
      go.addEventListener("click", function () {
        state.door = info.next.door; state.lesson = info.next.lesson;
        state.view = null; render(); window.scrollTo(0, 0);
      });
      nx.appendChild(go); h.appendChild(nx);
    }
    return h;
  }
  function statsBar() {
    var wrap = el("div", "hd-stats g8-stats");
    var data = SUBJ[state.key].data();
    var doors = data.terms[state.term] || [];
    var lessons = 0, sims = 0, videos = 0, decks = 0, bank = 0;
    doors.forEach(function (d) {
      d.lessons.forEach(function (t, li) {
        lessons++;
        var lc = data.lessons[(state.term + 1) + ":" + d.n + "." + (li + 1)] || {};
        if (lc.sim) sims++;
        videos += (lc.videos || []).length;
        if ((lc.deck || []).length) decks++;
        bank += (lc.bank || []).length;
      });
    });
    var items = SUBJ[state.key].islamic ?
      [[String(lessons), "موضوعًا في هذا الفصل"], [String(doors.length), "أبواب"],
       [String(bank), "سؤالًا في البنك"], ["بلا صور", "نص فقط"]] :
      sims > 0 ?
      [[String(lessons), "درسًا في هذا الفصل"], [String(doors.length), "أبواب"],
       [String(sims), "تجربة محاكاة"], [String(bank), "سؤالًا في البنك"]] :
      [[String(lessons), "درسًا في هذا الفصل"], [String(doors.length), "أبواب"],
       [String(decks), "عرضًا تقديميًا"], [String(bank), "سؤالًا في البنك"]];
    items.forEach(function (it) {
      var c = el("div", "hd-stat");
      if (SUBJ[state.key].islamic) c.setAttribute("data-ds-stat", "1");
      c.appendChild(el("b", null, it[0])); c.appendChild(el("span", null, it[1]));
      wrap.appendChild(c);
    });
    return wrap;
  }
  function entryBar() {
    var wrap = el("div", "g7-entry");
    var total = allBank().length;
    var tr = el("button", "lab-btn is-primary", "التدريب العام — " + total + " سؤالًا من جميع الأبواب");
    tr.type = "button";
    tr.addEventListener("click", function () {
      state.view = "training"; state.door = null; state.lesson = null; render(); window.scrollTo(0, 0);
    });
    wrap.appendChild(tr);
    if (isTeacher()) {
      var ex = el("button", "lab-btn", "إنشاء اختبار من البنك — للأستاذ فقط");
      ex.type = "button";
      ex.addEventListener("click", function () {
        state.view = "exam"; state.door = null; state.lesson = null; render(); window.scrollTo(0, 0);
      });
      wrap.appendChild(ex);
    }
    return wrap;
  }
  function renderDoors() {
    /* لا أيقونتا تدريب/اختبار في واجهة المادة */
    panel.appendChild(el("h2", "hd-h",
      "أبواب " + (state.term === 0 ? "الفصل الأول" : "الفصل الثاني")));
    var wrap = el("div", "hd-chs g8-doors");
    SUBJ[state.key].data().terms[state.term].forEach(function (d) {
      var btn = el("button", "hd-ch"); btn.type = "button";
      btn.appendChild(el("span", "ds-door-num", String(d.n)));
      var top = el("div", "top");
      if (!SUBJ[state.key].islamic) top.innerHTML = ICONS.book;
      top.appendChild(el("em", null, "الباب " + (ORD[d.n - 1] || d.n)));
      btn.appendChild(top);
      var bd = el("div", "bd");
      bd.appendChild(el("b", null, d.t));
      bd.appendChild(el("small", null, d.lessons.length + " دروس"));
      btn.appendChild(bd);
      btn.addEventListener("click", function () {
        state.door = d; state.lesson = 0; state.view = null; render(); window.scrollTo(0, 0);
      });
      wrap.appendChild(btn);
    });
    panel.appendChild(wrap);
  }

  /* ---------- بنك الأسئلة والاختيارات ---------- */
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function allBank() {
    var out = [], data = SUBJ[state.key].data();
    (data.terms[state.term] || []).forEach(function (d) {
      d.lessons.forEach(function (t, li) {
        var lc = data.lessons[(state.term + 1) + ":" + d.n + "." + (li + 1)] || {};
        (lc.bank || []).forEach(function (b) {
          out.push({ door: d.n, doorTitle: d.t, lesson: li + 1, title: t,
            type: canonType(b.type), q: b.q, a: b.a, opts: b.opts });
        });
      });
    });
    return out;
  }
  function allBankAll() {
    var out = [], data = SUBJ[state.key].data();
    [0, 1].forEach(function (term) {
      (data.terms[term] || []).forEach(function (d) {
        d.lessons.forEach(function (t, li) {
          var lc = data.lessons[(term + 1) + ":" + d.n + "." + (li + 1)] || {};
          (lc.bank || []).forEach(function (b) {
            out.push({ term: term, door: d.n, doorTitle: d.t, lesson: li + 1,
              title: t, type: canonType(b.type), q: b.q, a: b.a, opts: b.opts });
          });
        });
      });
    });
    return out;
  }
  /* أسئلة اختيار قابلة للتصحيح الفوري من بنك الدرس نفسه:
     خيارات صريحة، أو صح/خطأ، أو خيارات (أ)(ب)(ج) داخل نص السؤال */
  function quizPool(lc) {
    var out = [];
    (lc.bank || []).forEach(function (b) {
      var opts = null, ans = -1;
      if (b.opts && b.opts.length >= 2) {
        opts = b.opts;
        ans = opts.findIndex(function (o) { return o.trim() === String(b.a).trim(); });
        if (ans < 0) {
          var m = /^\((.)\)/.exec(String(b.a).trim());
          if (m) ans = "أبجد".indexOf(m[1]);
        }
      } else if (/صح|خطأ/.test(b.type) || /صح أم خطأ|صح أو خطأ/.test(b.q)) {
        opts = ["صح", "خطأ"];
        ans = /^خطأ/.test(String(b.a).trim()) ? 1 : /^صح/.test(String(b.a).trim()) ? 0 : -1;
      } else {
        var parts = String(b.q).split(/\(([أبجد])\)\s*/);
        if (parts.length >= 5) {
          opts = [];
          for (var i = 2; i < parts.length; i += 2) opts.push(parts[i].trim());
          var m2 = /^\((.)\)/.exec(String(b.a).trim());
          if (m2) ans = "أبجد".indexOf(m2[1]);
        }
      }
      if (opts && ans >= 0 && ans < opts.length)
        out.push({ q: b.q, opts: opts, ans: ans, a: b.a, type: b.type });
    });
    return out;
  }
  function scoreBox(total) {
    var box = el("div", "g8-done-banner", "نتيجتك: 0 من " + total);
    var hit = {};
    box._hit = function (i, ok) {
      if (ok) hit[i] = 1;
      var n = Object.keys(hit).length;
      box.textContent = "نتيجتك: " + n + " من " + total +
        (n === total && total ? " — أحسنت، ما شاء الله" : "");
      box.classList.toggle("complete", total > 0 && n / total >= 0.8);
    };
    return box;
  }
  function quizCard(it, i, onHit) {
    var q = el("div", "g8-q");
    q.appendChild(el("div", "g8-qtext", (i + 1) + ". " + it.q));
    it.opts.forEach(function (o, oi) {
      var ob = el("button", "g8-opt", o); ob.type = "button";
      ob.addEventListener("click", function () {
        ob.classList.add(oi === it.ans ? "right" : "wrong");
        if (oi === it.ans) {
          q.querySelectorAll(".g8-opt").forEach(function (e, ei) {
            if (ei === it.ans) e.classList.add("right"); });
          var w = q.querySelector(".g8-ans"); if (w) w.classList.add("on");
          if (onHit) onHit(true);
        } else if (onHit) onHit(false);
      });
      q.appendChild(ob);
    });
    q.appendChild(el("div", "g8-ans", "أحسنت، ما شاء الله — الإجابة: " + it.a));
    return q;
  }
  function revealCard(it, i, selfKind, banner, pool) {
    var q = el("div", "g8-q");
    if (it.type) q.appendChild(el("span", "lvl", it.type));
    var qt7 = el("span", "g8-qtext", it.q);
    q.appendChild(qt7);
    var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة النموذجية"); rb.type = "button";
    var ans = el("div", "g8-ans", it.a || "إجابتها النموذجية قيد الإعداد.");
    rb.addEventListener("click", function () { ans.classList.toggle("on"); });
    /* تفاعل: اختر/صِل/اكتب ويظهر صح أو خطأ فورًا */
    if (window.__QB8_UI && window.__QB8_UI.interactive) {
      var ix7 = window.__QB8_UI.interactive(it, pool || [it], function (ok) {
        if (ok) { ans.classList.add("on");
          if (selfKind) { markItem(selfKind, i, true);
            if (banner && banner._paint) banner._paint(); } }
      }, qt7);
      ix7._ixReveal = function () { ans.classList.add("on"); };
      q.appendChild(ix7);
    }
    q.appendChild(document.createElement("br")); q.appendChild(rb);
    if (selfKind) {
      var sb = el("button", "lab-btn g8-selfcheck"); sb.type = "button";
      var paint = function () {
        var on = itemDone(selfKind, i);
        sb.textContent = on ? "✓ جاوبتها صح بنفسي" : "جاوبتها صح بنفسي؟";
        sb.classList.toggle("on", on);
      };
      sb.addEventListener("click", function () {
        markItem(selfKind, i, !itemDone(selfKind, i)); paint();
        if (banner) banner._paint();
      });
      paint(); q.appendChild(sb);
    }
    q.appendChild(ans);
    return q;
  }

  /* ---------- الدرس ---------- */
  var VIEWS = { act: "نشاط تفاعلي", slides: "عرض تقديمي", video: "فيديو تعليمي", talqeen: "تلقين القرآن", tasmia: "تسميع القرآن",
    summary: "ملخص الدرس", map: "خريطة مفاهيم", ex: "مثال محلول",
    bank: "أسئلة وتدريبات", practical: "نشاط عملي", game: "لعبة تعليمية",
    review: "لعبة مراجعة", test: "اختبار الدرس",
    training: "التدريب العام", exam: "إنشاء اختبار من البنك" };
  function prepVals(lc, key) {
    var data = key ? SUBJ[state.key].data().lessons[key] || {} : lc;
    return {
      goals: (data.goals || []).slice(0, 3),
      intro: data.intro ? [data.intro] : [],
      show: window.__prepShowLines ?
        window.__prepShowLines(data.summary, data.sections) :
        (data.summary || []).slice(0, 6),
      eval: (data.evalQs || []).slice(0, 3).map(function (q) {
        return q.q + (q.a ? " — الإجابة: " + q.a : ""); })
    };
  }
  function prepEditGet(key, box) {
    try { return localStorage.getItem(
      "g7-prep-edit." + state.key + "." + key + "." + box); }
    catch (e) { return null; }
  }
  function prepBox(lc) {
    var prep = el("section", "g8-prep g7-prep");
    prep.setAttribute("aria-label", "أدوات تحضير الدرس");
    var ph = el("h3", null, "أدوات تحضير الدرس (للأستاذ فقط)");
    ph.style.cssText = "margin:0 0 8px;font-size:17px;font-weight:800;color:#1a2b45";
    prep.appendChild(ph);
    var grid = el("div"); grid.style.cssText = "display:grid;gap:8px";
    var vals = prepVals(lc);
    var items = [["goals", "أهداف الدرس"], ["intro", "مقدمة / تمهيد"],
      ["show", "عرض الدرس"], ["eval", "التقويم"]];
    items.forEach(function (it, idx) {
      var wrap = el("div");
      var btn = el("button"); btn.type = "button";
      btn.style.cssText = "display:flex;width:100%;align-items:center;gap:8px;" +
        "background:#eef3fb;border:1px solid #cfd8e6;border-radius:10px;" +
        "padding:10px 12px;font:inherit;font-weight:800;color:#1a2b45;" +
        "cursor:pointer;text-align:right;touch-action:manipulation";
      var lab = el("span", null, it[1]); lab.style.flex = "1";
      var arrow = el("span", null, "▲"); /* الخانات الأربع مفتوحة ظاهرة (عبدالله: الأهداف والتمهيد ما لقاهمش مطويين) */
      btn.appendChild(lab); btn.appendChild(arrow);
      btn.setAttribute("aria-expanded", "true");
      var body = el("div", "g8-prep-body");
      body.style.cssText = "padding:10px 6px";
      var edited = prepEditGet(lessonKey(), it[0]);
      var lines = edited != null ? edited.split("\n").filter(Boolean) : vals[it[0]];
      if (edited != null) {
        var badge = el("p", null, "نسختك المعدَّلة — محفوظة في جهازك.");
        badge.style.cssText = "margin:0 0 6px;color:#8a5a00;font-size:13px;font-weight:700";
        body.appendChild(badge);
      }
      if (!lines.length) body.appendChild(el("p", null, "لم تُعد بعد."));
      else {
        var ul = el(it[0] === "eval" ? "ol" : "ul");
        ul.style.cssText = "margin:0;padding-inline-start:20px;line-height:1.95";
        lines.forEach(function (t) {
          if (t.indexOf("## ") === 0) {
            body.appendChild(ul); ul = el("ul");
            ul.style.cssText = "margin:0;padding-inline-start:20px;line-height:1.95";
            var hh = el("h4", null, t.slice(3));
            hh.style.cssText = "margin:10px 0 4px;color:#1a2b45;font-size:15px";
            body.appendChild(hh);
          } else ul.appendChild(el("li", null, t));
        });
        body.appendChild(ul);
      }
      var row = el("div");
      row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:10px";
      var editBtn = el("button", "lab-btn", "تعديل هذه الخانة"); editBtn.type = "button";
      var restoreBtn = el("button", "lab-btn", "استعادة الأصل"); restoreBtn.type = "button";
      restoreBtn.disabled = edited == null;
      if (edited == null) restoreBtn.style.opacity = ".55";
      row.appendChild(editBtn); row.appendChild(restoreBtn);
      body.appendChild(row);
      var editDiv = el("div"); editDiv.style.display = "none";
      var ta = document.createElement("textarea");
      ta.setAttribute("aria-label", "تعديل " + it[1]);
      ta.style.cssText = "width:100%;min-height:160px;font:inherit;padding:10px;" +
        "border-radius:10px;border:1px solid #cfd8e6;box-sizing:border-box;line-height:1.9;margin-top:10px";
      editDiv.appendChild(ta);
      var erow = el("div");
      erow.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:8px";
      var saveBtn = el("button", "lab-btn is-primary", "حفظ التعديل"); saveBtn.type = "button";
      var cancelBtn = el("button", "lab-btn", "إلغاء"); cancelBtn.type = "button";
      erow.appendChild(saveBtn); erow.appendChild(cancelBtn);
      editDiv.appendChild(erow); body.appendChild(editDiv);
      editBtn.addEventListener("click", function () {
        ta.value = (prepEditGet(lessonKey(), it[0]) != null ?
          prepEditGet(lessonKey(), it[0]) : vals[it[0]].join("\n"));
        editDiv.style.display = ""; editBtn.style.display = "none"; ta.focus();
      });
      cancelBtn.addEventListener("click", function () {
        editDiv.style.display = "none"; editBtn.style.display = "";
      });
      saveBtn.addEventListener("click", function () {
        var text = ta.value.trim(), orig = vals[it[0]].join("\n").trim();
        try {
          var k = "g7-prep-edit." + state.key + "." + lessonKey() + "." + it[0];
          if (!text || text === orig) localStorage.removeItem(k);
          else localStorage.setItem(k, text);
        } catch (e) {}
        toast("حُفظ تعديلك في جهازك"); render();
      });
      restoreBtn.addEventListener("click", function () {
        try { localStorage.removeItem(
          "g7-prep-edit." + state.key + "." + lessonKey() + "." + it[0]); }
        catch (e) {}
        toast("استُعيد أصل الخانة"); render();
      });
      btn.addEventListener("click", function () {
        /* طي/فتح هذه الخانة وحدها، لا إغلاق باقي الخانات */
        var open = body.style.display !== "none";
        body.style.display = open ? "none" : "";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
        arrow.textContent = open ? "▼" : "▲";
      });
      wrap.appendChild(btn); wrap.appendChild(body);
      grid.appendChild(wrap);
    });
    prep.appendChild(grid);
    var toolsBtn = el("button", "lab-btn", "فتح أدوات تحضير الدرس");
    toolsBtn.type = "button";
    toolsBtn.style.marginTop = "10px";
    toolsBtn.addEventListener("click", function () { openTools("plan"); });
    prep.appendChild(toolsBtn);
    return prep;
  }
  function canonType(t) {
    return ({ "صح/خطأ": "صح أو خطأ", "إكمال": "أكمل",
      "اختيار": "اختيار من متعدد", "صِل": "مطابقة", "عرّف": "تعريف",
      "علل": "علّل" })[t] || t;
  }
  var TYPE_ORDER7 = ["صح أو خطأ", "صح/خطأ", "إكمال", "أكمل", "أكمل معادلة",
    "اختيار من متعدد", "اختيار", "مطابقة", "صِل", "تعريف", "عرّف", "إعراب"];
  function orderedTypes(items) {
    var seen = [];
    items.forEach(function (b) {
      var t = canonType(b.type);
      if (seen.indexOf(t) < 0) seen.push(t); });
    return seen.sort(function (a, b) {
      var rank = (window.__QB8_UI && window.__QB8_UI.typeRank) ||
        function (t) { var i = TYPE_ORDER7.indexOf(t);
          return i < 0 ? 99 : i; };
      return rank(a) - rank(b); });
  }
  function bankBox(lc) {
    var box = el("section", "g7-bankbox");
    box.setAttribute("aria-label", "بنك أسئلة الدرس");
    box.appendChild(el("h3", null, "بنك أسئلة الدرس — " + (lc.bank || []).length + " سؤالًا"));
    var banner = doneBanner(lc); box.appendChild(banner);
    if (!(lc.bank || []).length) {
      box.appendChild(el("div", "g8-soon", "بنك أسئلة الدرس قيد الإعداد"));
      return box;
    }
    var types = orderedTypes(lc.bank || []);
    var chips = el("div", "g7-chips");
    var listWrap = el("div");
    function paint(filter) {
      listWrap.innerHTML = "";
      types.forEach(function (t) {
        if (filter && t !== filter) return;
        var group = [];
        (lc.bank || []).forEach(function (b, i) {
          if (canonType(b.type) === t)
            group.push([Object.assign({}, b, { type: t }), i]); });
        listWrap.appendChild(el("div", "qb8-group",
          t + " (" + group.length + ")"));
        var gItems7 = group.map(function (pr) { return pr[0]; });
        group.forEach(function (pair) {
          listWrap.appendChild(revealCard(pair[0], pair[1], "bank", banner, gItems7)); });
      });
      chips.querySelectorAll(".g7-chip").forEach(function (c) {
        c.classList.toggle("on", (c.dataset.t || "") === (filter || "")); });
    }
    var all = el("button", "g7-chip on", "كل الأنواع"); all.type = "button"; all.dataset.t = "";
    all.addEventListener("click", function () { paint(""); });
    chips.appendChild(all);
    types.forEach(function (t) {
      var c = el("button", "g7-chip", t); c.type = "button"; c.dataset.t = t;
      c.addEventListener("click", function () { paint(t); });
      chips.appendChild(c);
    });
    box.appendChild(chips); box.appendChild(listWrap);
    paint("");
    return box;
  }
  function renderLesson() {
    markStarted();
    var d = state.door, lc = lessonData(), isl = SUBJ[state.key].islamic;
    var sec = el("section", "lab-lesson");
    var lh = el("div", "lab-lh");
    lh.appendChild(el("span", "lab-chip-ch",
      "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t));
    var lt = el("div", "lab-lt");
    lt.appendChild(el("span", "lab-no", "الدرس (" + (state.lesson + 1) + ")"));
    lt.appendChild(el("h2", null, d.lessons[state.lesson]));
    lh.appendChild(lt); sec.appendChild(lh);
    var body = el("div", "lab-body");
    var lgrid = el("div", "lab-lgrid");
    var lmain = el("div", "lab-lmain");
    lgrid.appendChild(lmain); body.appendChild(lgrid);
    if (!state.view) {
      if (lc.img) { var qim = document.createElement("img"); qim.src = lc.img; qim.alt = lc.title || "";
        qim.style.cssText = "width:100%;border-radius:14px;display:block;margin:0 0 12px;aspect-ratio:16/9;object-fit:cover";
        lmain.appendChild(qim); }
      if (isTeacher()) lmain.appendChild(prepBox(lc)); /* عبدالله 2026-12-25: الأهداف والتمهيد للأستاذ فقط، لا تظهران في دخول الطالب */
      var secs = el("div", "lab-sections");
      if (isl) secs.setAttribute("data-ds-sec", "1"); /* إسلامية بلا أيقونات */
      (lc.sections || []).forEach(function (s, i) {
        var art = el("article", "lab-sec");
        var h4 = el("h4");
        h4.appendChild(el("span", null, String(i + 1)));
        h4.appendChild(document.createTextNode(s.h || ""));
        art.appendChild(h4);
        var ul = el("ul");
        (s.b || []).forEach(function (p) { ul.appendChild(el("li", null, p)); });
        art.appendChild(ul); secs.appendChild(art);
      });
      lmain.appendChild(secs);
    } else {
      var head = el("div", "lab-panel-head");
      var back = el("button", "lab-btn", "العودة للدرس"); back.type = "button";
      back.addEventListener("click", function () {
      state.view = null; state.tree = false; render();
      setTimeout(function () {
        var prep = document.querySelector(".g7-prep");
        if (prep) prep.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }, 60);
    });
      head.appendChild(back);
      head.appendChild(el("h3", null, VIEWS[state.view] || ""));
      lmain.appendChild(head);
      lmain.appendChild(renderView(lc));
    }
    sec.appendChild(body);
    var media = el("div", "lab-media");
    var mediaCards = [["act", "نشاط تفاعلي"], ["slides", "عرض تقديمي"], ["video", "فيديو تعليمي"]];
    if (lc.quran) mediaCards = [["talqeen", "تلقين القرآن"], ["tasmia", "تسميع القرآن"]].concat(mediaCards);
    mediaCards
    .forEach(function (df) {
      var t = el("button", "lab-mcard" + (state.view === df[0] ? " on" : "")); t.type = "button";
      t.appendChild(el("span", "lab-mlabel", df[1]));
      if (!isl) {
        var th = el("div", "lab-th " + (df[0] === "act" || df[0] === "tasmia" ? "exp" : df[0] === "talqeen" ? "video" : df[0]));
        th.innerHTML = thumb(df[0] === "talqeen" ? "video" : df[0] === "tasmia" ? "act" : df[0]);
        t.appendChild(th);
      }
      t.addEventListener("click", function () {
        state.view = df[0]; state.slide = 0; render(); });
      media.appendChild(t);
    });
    lmain.appendChild(media);
    var actions = el("div", "lab-actions");
    [["summary", "ملخص الدرس", "a-blue"], ["map", "خريطة مفاهيم", "a-pink"],
     ["ex", "مثال محلول", "a-green"], ["practical", "نشاط عملي", "a-orange"],
     ["game", "لعبة تعليمية", "a-purple"], ["review", "لعبة مراجعة", "a-orange"],
     ["bank", "أسئلة وتدريبات", "a-sky"], ["test", "اختبار الدرس", "a-purple"]]
    .forEach(function (df) {
      var t = el("button", "lab-act-btn " + df[2] + (state.view === df[0] ? " on" : ""));
      t.type = "button";
      if (!isl) t.innerHTML = ICONS[df[0]];
      t.appendChild(document.createTextNode(df[1]));
      t.addEventListener("click", function () { state.view = df[0]; render(); });
      actions.appendChild(t);
    });
    lmain.appendChild(actions);
    panel.appendChild(sec);
    var fab = el("button", "ui-treefab g8-fab",
      isl ? "قائمة الدروس" : "☰ قائمة الدروس");
    fab.type = "button";
    fab.addEventListener("click", function () { state.tree = true; render(); });
    panel.appendChild(fab);
  }

  function renderView(lc) {
    var st = el("div", "g8-view");
    var isl = SUBJ[state.key].islamic;
    if (state.view === "talqeen" || state.view === "tasmia") {
      if (window.QuranTalqeen && lc.quran) window.QuranTalqeen.mount(st, lc.quran, state.view);
      else st.appendChild(el("div", "g8-soon", "التلقين والتسميع قيد الإعداد"));
      return st;
    }
    if (state.view === "act") {
      var banner = doneBanner(lc); st.appendChild(banner);
      if (state.key === "computer" && window.Computer7Sim) {
        var simId = "c7-" + (state.term * 6 + state.lesson + 1);
        var simBox = el("div", "g8-sim-box");
        st.appendChild(simBox);
        window.Computer7Sim.mount(simBox, simId, {
          onBack: function () { state.view = null; render(); window.scrollTo(0, 0); },
          onComplete: function () {
            markItem("act", 0, true); banner._paint();
            toast("حُسب إتمام المحاكاة في تقدم الدرس");
          }
        });
        return st;
      }
      if (!isl && lc.sim) {
        var fr = document.createElement("iframe");
        fr.className = "g7-sim"; fr.src = lc.sim;
        fr.title = "محاكاة تجربة الدرس"; fr.loading = "lazy";
        st.appendChild(fr);
        var doneBtn = el("button", "lab-btn is-primary", "أنجزت المحاكاة");
        doneBtn.type = "button";
        doneBtn.addEventListener("click", function () {
          markItem("act", 0, true); banner._paint();
          toast("حُسب إتمام المحاكاة في تقدم الدرس");
        });
        st.appendChild(doneBtn);
        return st;
      }
      var pool = quizPool(lc).slice(0, 8);
      if (pool.length) {
        st.appendChild(el("h3", "g8-vtitle", "نشاط تفاعلي من درسك"));
        var score = scoreBox(pool.length); st.appendChild(score);
        pool.forEach(function (it, i) {
          st.appendChild(quizCard(it, i, function (ok) {
            score._hit(i, ok);
            if (ok) { markItem("act", i, true); banner._paint(); }
          }));
        });
        return st;
      }
      if (!(lc.bank || []).length) {
        st.appendChild(el("div", "g8-soon", "النشاط التفاعلي قيد الإعداد"));
        return st;
      }
      st.appendChild(el("h3", "g8-vtitle", "نشاط تفاعلي من بنك درسك: أجب ثم أظهر الإجابة وقارن"));
      (lc.bank || []).slice(0, 8).forEach(function (b, i) {
        st.appendChild(revealCard(b, i, "act", banner));
      });
      return st;
    }
    if (state.view === "slides") {
      var deck = (lc.deck || []).concat(lc.deck2 || []);
      if (!deck.length) {
        st.appendChild(el("div", "g8-soon", "العرض قيد الإعداد"));
        return st;
      }
      var viewer = el("div", "lab-viewer");
      var img = document.createElement("img");
      img.style.cssText = "width:100%;border-radius:12px;display:block;aspect-ratio:16/9;background:#fff";
      viewer.appendChild(img);
      var ctl = el("div", "lab-viewer-ctl");
      var counter = el("span", "g8-counter");
      function upd() {
        img.src = deck[state.slide];
        img.alt = "شريحة " + (state.slide + 1);
        counter.textContent = (state.slide + 1) + " / " + deck.length;
        prev.disabled = state.slide === 0;
        next.disabled = state.slide === deck.length - 1;
      }
      var prev = el("button", "lab-btn", "‹ السابق"); prev.type = "button";
      prev.addEventListener("click", function () { if (state.slide > 0) { state.slide--; upd(); } });
      var next = el("button", "lab-btn is-primary", "التالي ›"); next.type = "button";
      next.addEventListener("click", function () {
        if (state.slide < deck.length - 1) { state.slide++; upd(); } });
      ctl.appendChild(prev); ctl.appendChild(counter); ctl.appendChild(next);
      viewer.appendChild(ctl);
      upd();
      st.appendChild(viewer);
      return st;
    }
    if (state.view === "video") {
      if (!(lc.videos || []).length) {
        st.appendChild(el("div", "g8-soon", "الفيديو قيد الإعداد"));
        return st;
      }
      lc.videos.forEach(function (v) {
        st.appendChild(el("h3", "g8-vtitle", v.label));
        var viewer = el("div", "lab-viewer");
        var vid = document.createElement("video");
        vid.controls = true; vid.preload = "metadata"; vid.playsInline = true;
        vid.setAttribute("controlsList", "nodownload");
        vid.disablePictureInPicture = true;
        vid.addEventListener("contextmenu", function (e) { e.preventDefault(); });
        vid.style.cssText = "width:100%;border-radius:12px;background:#000;display:block";
        vid.src = v.src;
        viewer.appendChild(vid); st.appendChild(viewer);
      });
      return st;
    }
    if (state.view === "summary") {
      var ul = el("ul", "lab-summary");
      if (isl) ul.setAttribute("data-ds-sum", "1"); /* إسلامية بلا أيقونات */
      (lc.summary || []).forEach(function (s) { ul.appendChild(el("li", null, s)); });
      st.appendChild(ul);
      return st;
    }
    if (state.view === "map") {
      var map = lc.map || {};
      var box = el("div", "lab-map");
      if (map.root) box.appendChild(el("p", "g8-map-root", map.root));
      (map.branches || []).forEach(function (br) {
        var d = el("div", "lab-map-b");
        d.appendChild(el("b", null, br.t));
        var ul2 = el("ul");
        (br.kids || []).forEach(function (k) { ul2.appendChild(el("li", null, k)); });
        d.appendChild(ul2); box.appendChild(d);
      });
      st.appendChild(box);
      return st;
    }
    if (state.view === "ex") {
      var solved = (lc.bank || []).filter(function (b) { return b.a; })[0];
      if (!solved) { st.appendChild(el("div", "g8-soon", "المثال المحلول قيد الإعداد")); return st; }
      st.appendChild(el("p", "g8-qtext", solved.q));
      var step = el("div", "g8-step");
      step.innerHTML = "<b>الحل: </b>";
      step.appendChild(document.createTextNode(solved.a));
      st.appendChild(step);
      var btn = el("button", "lab-btn is-primary g8-reveal", "أظهر الحل"); btn.type = "button";
      btn.addEventListener("click", function () {
        step.classList.add("on");
        btn.textContent = "كمل المثال — أحسنت، ما شاء الله";
      });
      st.appendChild(btn);
      return st;
    }
    if (state.view === "practical") {
      if (!(lc.bank || []).length && !(lc.goals || []).length && !lc.sim) {
        st.appendChild(el("div", "g8-soon", "النشاط العملي قيد الإعداد"));
        return st;
      }
      var tasks = [];
      if (!isl && lc.sim) tasks.unshift("نفّذ محاكاة الدرس من خانة «نشاط تفاعلي» خطوة خطوة حتى إتمامها.");
      (lc.goals || []).forEach(function (g) {
        tasks.push("طبّق بنفسك: " + String(g).replace(/^أن\s+/, "")); });
      (lc.sections || []).slice(0, 4).forEach(function (s) {
        if (s.h) tasks.push("لخّص بلسانك قسم «" + s.h + "» في جملتين، واكتبهما في دفترك."); });
      var applyQ = (lc.bank || []).filter(function (b) { return b.a; })[0];
      if (applyQ) tasks.push("حلّ تطبيقًا من بنك درسك: " + applyQ.q);
      var actBox = el("div", "lab-act");
      actBox.appendChild(el("h4", null, "مهام عملية من درسك — أشر إتمام كل مهمة"));
      var ol = el("ol"), doneN = 0, total = Math.min(tasks.length, 8);
      var prog = el("div", "g8-done-banner", "أنجزت 0 من " + total + " مهام");
      tasks.slice(0, 8).forEach(function (t) {
        var li = el("li"), lab = el("label");
        var cb = document.createElement("input"); cb.type = "checkbox";
        cb.addEventListener("change", function () {
          lab.classList.toggle("done", cb.checked);
          doneN += cb.checked ? 1 : -1;
          prog.textContent = doneN === total ?
            "أحسنت، ما شاء الله — أنجزت مهام الدرس كلها" :
            "أنجزت " + doneN + " من " + total + " مهام";
          prog.classList.toggle("complete", doneN === total);
        });
        lab.appendChild(cb); lab.appendChild(el("span", null, t));
        li.appendChild(lab); ol.appendChild(li);
      });
      actBox.appendChild(ol);
      st.appendChild(prog); st.appendChild(actBox);
      return st;
    }
    if (state.view === "game" || state.view === "review" || state.view === "test") {
      var pool2 = shuffle(quizPool(lc)).slice(0, state.view === "test" ? 10 : 8);
      var open = state.view === "test" ?
        (lc.bank || []).filter(function (b) { return b.a; })
          .slice(0, Math.max(0, 10 - pool2.length)) : [];
      if (!pool2.length && !open.length) {
        if (!(lc.bank || []).length) {
          st.appendChild(el("div", "g8-soon",
            (state.view === "game" ? "اللعبة التعليمية" :
             state.view === "review" ? "لعبة المراجعة" : "اختبار الدرس") +
            " قيد الإعداد"));
          return st;
        }
        st.appendChild(el("h3", "g8-vtitle",
          state.view === "game" ? "لعبة أسئلة درسك: أجب ثم أظهر الإجابة وقارن" :
          state.view === "review" ? "راجع درسك: أجب ثم أظهر الإجابة وقارن" :
          "اختبار الدرس: أجب ثم أظهر الإجابة وقارن"));
        (lc.bank || []).slice(0, 8).forEach(function (b, i) {
          st.appendChild(revealCard(b, i, null, null)); });
        return st;
      }
      st.appendChild(el("h3", "g8-vtitle",
        state.view === "game" ? "لعبة أسئلة درسك — اجمع النقاط" :
        state.view === "review" ? "لعبة مراجعة درسك — كل إجابة صحيحة بنقطة" :
        "اختبار الدرس — " + (pool2.length + open.length) + " أسئلة من بنك درسك"));
      var score2 = scoreBox(pool2.length + open.length); st.appendChild(score2);
      pool2.forEach(function (it, i) {
        st.appendChild(quizCard(it, i, function (ok) { score2._hit(i, ok); })); });
      open.forEach(function (b, j) {
        var i = pool2.length + j;
        var q = revealCard(b, i, null, null);
        var sb = el("button", "lab-btn g8-selfcheck", "جاوبتها صح بنفسي؟"); sb.type = "button";
        sb.addEventListener("click", function () {
          sb.textContent = "✓ جاوبتها صح بنفسي"; sb.classList.add("on");
          score2._hit(i, true);
        });
        q.appendChild(sb); st.appendChild(q);
      });
      return st;
    }
    if (state.view === "bank") {
      st.appendChild(bankBox(lc));
      return st;
    }
    return st;
  }

  /* ---------- التدريب العام وأدوات التحضير وإنشاء اختبار ---------- */
  function checkLab(text, checked) {
    var lab = el("label");
    lab.style.cssText = "display:flex;gap:6px;align-items:center;margin:3px 0;line-height:1.7";
    var cb = document.createElement("input"); cb.type = "checkbox";
    cb.checked = !!checked;
    lab.appendChild(cb); lab.appendChild(el("span", null, text));
    return { lab: lab, cb: cb };
  }
  /* اختيار متدرج (عبدالله): فصلان فوق، اضغط الفصل تظهر أبوابه،
     اضغط الباب تظهر دروسه، واختيار الكل في كل مستوى ودرس واحد
     ممكن؛ لا كل الدروس مطروحة طويلة. */
  function lessonPicker(allChecked) {
    var wrap = el("div"), boxes = [], data = SUBJ[state.key].data();
    if (window.__QB8_UI && window.__QB8_UI.ixStyles) window.__QB8_UI.ixStyles();
    var sum = el("div", "qb8-pick-sum", "");
    wrap.appendChild(sum);
    function refreshSum() {
      var sel = boxes.filter(function (cb) { return cb.checked; }).length;
      sum.textContent = "المختار: " + sel + " درسًا. اضغط الفصل ثم الباب لاختيار دروس بعينها، أو حدّد الكل.";
    }
    [0, 1].forEach(function (term) {
      var doors = data.terms[term] || [];
      if (!doors.length) return;
      var card = el("div", "qb8-pick");
      var head = el("div", "qb8-pick-row");
      var termCb = document.createElement("input"); termCb.type = "checkbox";
      termCb.checked = !!allChecked;
      termCb.setAttribute("aria-label", "اختيار كل الفصل");
      var doorsBox = el("div"); doorsBox.style.display = "none";
      var toggle = el("button", "qb8-pick-toggle",
        (term === 0 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني") +
        " (" + doors.length + " أبواب) ▼");
      toggle.type = "button";
      toggle.addEventListener("click", function () {
        var open = doorsBox.style.display === "none";
        doorsBox.style.display = open ? "" : "none";
        toggle.textContent = toggle.textContent.replace(open ? "▼" : "▲",
          open ? "▲" : "▼");
      });
      head.appendChild(termCb); head.appendChild(toggle);
      card.appendChild(head); card.appendChild(doorsBox);
      var termBoxes = [], doorCbs = [];
      doors.forEach(function (d) {
        var dWrap = el("div", "qb8-pick-door");
        var dHead = el("div", "qb8-pick-row");
        var doorCb = document.createElement("input"); doorCb.type = "checkbox";
        doorCb.checked = !!allChecked;
        doorCb.setAttribute("aria-label", "اختيار كل الباب");
        doorCbs.push(doorCb);
        var lessonsBox = el("div"); lessonsBox.style.display = "none";
        var dToggle = el("button", "qb8-pick-toggle",
          "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t +
          " (" + d.lessons.length + " دروس) ▼");
        dToggle.type = "button";
        dToggle.addEventListener("click", function () {
          var open = lessonsBox.style.display === "none";
          lessonsBox.style.display = open ? "" : "none";
          dToggle.textContent = dToggle.textContent.replace(open ? "▼" : "▲",
            open ? "▲" : "▼");
        });
        dHead.appendChild(doorCb); dHead.appendChild(dToggle);
        dWrap.appendChild(dHead); dWrap.appendChild(lessonsBox);
        var mine = [];
        d.lessons.forEach(function (t, li) {
          var lab = el("label", "qb8-pick-lesson");
          var cb = document.createElement("input"); cb.type = "checkbox";
          cb.checked = !!allChecked || (state.door && state.term === term &&
            state.door.n === d.n && state.lesson === li);
          cb.dataset.term = term; cb.dataset.door = d.n;
          cb.dataset.lesson = li; cb.dataset.title = t;
          cb.dataset.doorTitle = d.t;
          lab.appendChild(cb);
          lab.appendChild(el("span", null, "الدرس (" + (li + 1) + "): " + t));
          lessonsBox.appendChild(lab); boxes.push(cb); mine.push(cb);
          termBoxes.push(cb);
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
        doorCbs.forEach(function (cb) { cb.checked = termCb.checked;
          cb.indeterminate = false; });
        termCb.indeterminate = false;
        refreshSum();
      });
      /* حالة ابتدائية صادقة لمربعي الفصل والباب */
      termCb.checked = termBoxes.every(function (x) { return x.checked; });
      termCb.indeterminate = !termCb.checked &&
        termBoxes.some(function (x) { return x.checked; });
      wrap.appendChild(card);
    });
    refreshSum();
    wrap.addEventListener("change", refreshSum);
    return { wrap: wrap, boxes: boxes };
  }
  function pickerTools(boxes, extra) {
    var row = el("div");
    row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0";
    [["تحديد الكل", true], ["إلغاء الكل", false]].forEach(function (pair) {
      var b = el("button", "lab-btn", pair[0]); b.type = "button";
      b.addEventListener("click", function () {
        boxes.forEach(function (cb) { cb.checked = pair[1]; });
        if (boxes[0]) boxes[0].dispatchEvent(
          new Event("change", { bubbles: true })); });
      row.appendChild(b);
    });
    (extra || []).forEach(function (x) { row.appendChild(x); });
    return row;
  }
  function escHtml(x) {
    return String(x == null ? "" : x).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function printHtml(title, body) {
    var w = window.open("", "_blank");
    if (!w) { toast("اسمح بالنوافذ المنبثقة للطباعة"); return; }
    w.document.write("<!doctype html><html lang=\"ar\" dir=\"rtl\"><head>" +
      "<meta charset=\"utf-8\"><title>" + escHtml(title) + "</title><style>" +
      "body{font-family:system-ui,sans-serif;line-height:1.95;margin:24px;color:#111}" +
      "h1{font-size:20px}h2{font-size:17px;margin:14px 0 4px}" +
      "@media print{button{display:none}}</style></head><body>" + body +
      "<button onclick=\"window.print()\">طباعة</button></body></html>");
    w.document.close();
  }
  function renderTraining() {
    var wrap = el("section", "lab-lesson");
    var head = el("div", "lab-panel-head");
    var back = el("button", "lab-btn", "العودة للمادة"); back.type = "button";
    back.addEventListener("click", function () { state.view = null; render(); });
    head.appendChild(back);
    head.appendChild(el("h3", null, "التدريب العام — " + SUBJ[state.key].label));
    wrap.appendChild(head);
    wrap.appendChild(el("p", null,
      "أنشئ أسئلة أو اختبارًا لنفسك: اضغط الفصل الدراسي فتظهر أبوابه، واضغط الباب فتظهر دروسه — أو حدّد الكل — واختر الأنواع والعدد، فتتولد متسلسلة بالنوع وتجيبها بنفسك فيظهر صح أو خطأ فورًا."));
    var gameBtn = el("button", "lab-btn tg-entry",
      "لعبة الفرق — مراجعة صفية بقيادة الأستاذ من بنك الأسئلة");
    gameBtn.type = "button";
    gameBtn.style.cssText = "display:block;width:100%;margin:12px 0 4px;" +
      "padding:15px 16px;font-size:16.5px;border-radius:18px;" +
      "background:linear-gradient(135deg,#ff7a45,#e85d2a);color:#fff;" +
      "border:1.5px solid #e85d2a;font-weight:900";
    gameBtn.addEventListener("click", function () {
      if (window.__QB8_UI && window.__QB8_UI.openTeamGame)
        window.__QB8_UI.openTeamGame(
          state.key === "islamic" ? "islamic7" : "science7");
    });
    /* لعبة الفرق من بنك المادة: لا زر لها وبنك المادة فارغ */
    if (allBankAll().length) wrap.appendChild(gameBtn);
    var picker = lessonPicker(true);
    wrap.appendChild(picker.wrap);
    var all = allBankAll(), types = orderedTypes(all), typeBoxes = [];
    wrap.appendChild(el("h4", null, "نوع السؤال"));
    types.forEach(function (t) {
      var row = checkLab(t + " (" + all.filter(function (b) {
        return b.type === t; }).length + ")", true);
      row.cb.dataset.type = t;
      wrap.appendChild(row.lab); typeBoxes.push(row.cb);
    });
    var numLab = el("label", null, "عدد الأسئلة: ");
    var num = document.createElement("input");
    num.type = "number"; num.min = "1"; num.value = "20";
    num.style.cssText = "width:80px;font:inherit;padding:6px;border-radius:8px";
    numLab.appendChild(num);
    var gen = el("button", "lab-btn is-primary", "توليد أسئلتي"); gen.type = "button";
    var count = el("span", null, "");
    wrap.appendChild(pickerTools(picker.boxes.concat(typeBoxes), [numLab, gen, count]));
    var list = el("div"); wrap.appendChild(list);
    function generate() {
      var lessons = picker.boxes.filter(function (cb) { return cb.checked; })
        .map(function (cb) {
          return cb.dataset.term + ":" + cb.dataset.door + "." +
            (+cb.dataset.lesson + 1); });
      var tys = typeBoxes.filter(function (cb) { return cb.checked; })
        .map(function (cb) { return cb.dataset.type; });
      var pool = all.filter(function (b) {
        return lessons.indexOf(b.term + ":" + b.door + "." + b.lesson) >= 0 &&
          tys.indexOf(b.type) >= 0;
      });
      var want = Math.max(1, parseInt(num.value, 10) || 20);
      var shown = (window.__QB8_UI && window.__QB8_UI.pickBalanced) ?
        window.__QB8_UI.pickBalanced(pool, want, orderedTypes(pool)) :
        shuffle(pool).slice(0, want);
      count.textContent = shown.length + " سؤالًا من " + pool.length + " متاحًا";
      list.innerHTML = "";
      if (!shown.length)
        list.appendChild(el("div", "g8-soon", "لا أسئلة بهذا الاختيار."));
      var gi = 0;
      orderedTypes(shown).forEach(function (t) {
        var group = shown.filter(function (b) { return b.type === t; });
        list.appendChild(el("div", "qb8-group",
          t + " (" + group.length + ")"));
        group.forEach(function (b) { var i = gi++;
        var card = revealCard(b, i, null, null, group);
        card.insertBefore(el("small", null,
          (b.term === 0 ? "الفصل الأول" : "الفصل الثاني") + " • " +
          b.doorTitle + " — الدرس (" + b.lesson + "): " + b.title),
          card.firstChild);
        list.appendChild(card);
        });
      });
    }
    gen.addEventListener("click", generate);
    panel.appendChild(wrap);
    generate();
  }
  /* عبدالله 2026-12-22: إعداد اختبارات سابع هو مكوّن علوم
     ثامن XBUILD نفسه حرفيًا، ببنك مادة سابع ودروسها فقط. */
  function examIntoScienceCopy(wrap) {
    if (!window.__LAB_XBUILD_MOUNT__) return false;
    var data = SUBJ[state.key].data();
    if (!data) return false;
    var lessons = [], doorTitles = {};
    [0, 1].forEach(function (ti) {
      ((data.terms[ti]) || []).forEach(function (d) {
        var ch = (ti + 1) * 100 + d.n;
        doorTitles[ch] = d.t;
        (d.lessons || []).forEach(function (lt, li) {
          lessons.push({ id: (ti + 1) + ":" + d.n + "." + (li + 1),
            ch: ch, no: li + 1, title: lt, ready: true, sem: ti + 1 });
        });
      });
    });
    var all = allBankAll();
    if (!all.length) return false;
    function kindOf(t) {
      t = String(t || "");
      if (/^صح/.test(t)) return "tf";
      if (/^اختيار/.test(t)) return "mcq";
      if (/مطابقة|^صِل|^صل/.test(t)) return "match";
      if (/تعريف|^عرّف|^عرف/.test(t)) return "define";
      if (/علّل|تعليل/.test(t)) return "why";
      return "text";
    }
    var SCI = {
      tf: { title: "صح وخطأ",
        sec: "ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام العبارة الخطأ:",
        defOn: 1, defN: 4 },
      mcq: { title: "اختر الإجابة الصحيحة",
        sec: "اختر الإجابة الصحيحة من بين الخيارات المتاحة لكل فقرة:",
        defOn: 1, defN: 4 },
      fill: { title: "أكمل",
        sec: "أكمل الفراغات التالية بالكلمات المناسبة:",
        defOn: 1, defN: 3 },
      match: { title: "صل",
        sec: "صل كل فقرة من العمود (أ) بما يناسبها من العمود (ب):",
        defOn: 1, defN: 5 },
      define: { title: "عرّف", sec: "عرّف المصطلحات التالية:",
        defOn: 1, defN: 2 },
      why: { title: "علّل", sec: "علل لما يأتي تعليلاً سليمًا:",
        defOn: 1, defN: 3 },
      prob: { title: "مسائل", sec: "حل المسائل الآتية:",
        defOn: 1, defN: 2 }
    };
    var typeNames = orderedTypes(all), types = [], idOfType = {};
    typeNames.forEach(function (t, i) {
      var k = kindOf(t), id = k;
      if (k === "text" && /أكمل|إكمال/.test(t)) id = "fill";
      else if (k === "text" && /مسألة|مسائل/.test(t)) id = "prob";
      else if (k === "text") id = "x" + i;
      idOfType[t] = id;
      if (types.some(function (x) { return x.id === id; })) return;
      var sci = SCI[id];
      types.push({ id: id, kind: k, title: sci ? sci.title : t,
        sec: sci ? sci.sec : t + ":",
        defOn: sci ? sci.defOn : 0, defN: sci ? sci.defN : 2 });
    });
    /* v177: عنصر مطابقة مركّب (تمرين صِل كامل) يُفكَّك لأزواج
       مصطلح/معنى لعمودي الامتحان، وما لا يُفكَّك يُستبعد من البنك */
    function splitMatch(q, a) {
      var lines = String(q || "").split("\n").slice(1), rows = [], defs = {};
      lines.forEach(function (ln) {
        var m = ln.match(/^\s*\d+\)\s*(.+?)\s{2,}\(([أبجدهوabcd])\)\s*(.+)$/);
        if (m) { rows.push(m[1].trim()); defs[m[2]] = m[3].trim(); }
      });
      if (rows.length < 2) return null;
      var ans = {}, re = /(\d+)\s*[–-]\s*([أبجدهوabcd])\s*\(/g, mm;
      while ((mm = re.exec(String(a || "")))) ans[+mm[1]] = mm[2];
      var pairs = [];
      for (var i = 0; i < rows.length; i++) {
        var d = defs[ans[i + 1]];
        if (!d) return null;
        pairs.push({ a: rows[i], b: d });
      }
      return pairs;
    }
    var bankItems = [];
    all.forEach(function (b) {
      var id = idOfType[b.type] || "x0";
      var out = { typeId: id,
        lessonId: (b.term + 1) + ":" + b.door + "." + b.lesson,
        lesson: b.title || "", q: String(b.q || ""),
        k: b.a == null ? "" : String(b.a) };
      if (id === "tf") out.a = !/خاطئة|خطأ/.test(String(b.a || ""));
      else if (id === "mcq") {
        out.o = b.opts || [];
        var ai = out.o.indexOf(String(b.a || "").trim());
        out.a = ai >= 0 ? ai : 0;
        if (!out.o.length) { out.o = [String(b.a || "")]; out.a = 0; }
      } else if (id === "match") {
        var prs = splitMatch(b.q, b.a);
        if (prs) {
          prs.forEach(function (pr) {
            bankItems.push(Object.assign({}, out,
              { q: pr.a, a: pr.a, b: pr.b, k: pr.b }));
          });
          return;
        }
        if (String(b.q || "").length > 80 ||
            /\n|صِل كل|صل كل/.test(String(b.q || ""))) return;
        out.a = String(b.q || ""); out.b = String(b.a || "");
      }
      bankItems.push(out);
    });
    var host = el("div");
    wrap.appendChild(host);
    setTimeout(function () {
      try {
        window.__LAB_XBUILD_MOUNT__(host, { grade: 7,
          subjectKey: "g7" + state.key,
          subjectLabel: SUBJ[state.key].label,
          lessons: lessons, doorTitles: doorTitles,
          types: types, bankItems: bankItems });
      } catch (e) { wrap.innerHTML = ""; examIntoLegacy(wrap); }
    }, 0);
    return true;
  }
  function examInto(wrap) {
    if (!isTeacher()) {
      wrap.appendChild(el("div", "g8-soon", "إنشاء الاختبار للأستاذ فقط."));
      return;
    }
    if (!allBankAll().length) {
      wrap.appendChild(el("div", "g8-soon",
        "إنشاء الاختبار قيد الإعداد: بنك أسئلة المادة فارغ حتى تُخدم دروسها."));
      return;
    }
    if (examIntoScienceCopy(wrap)) return;
    examIntoLegacy(wrap);
  }
  function examIntoLegacy(wrap) {
    if (!isTeacher()) {
      wrap.appendChild(el("div", "g8-soon", "إنشاء الاختبار للأستاذ فقط."));
      return;
    }
    wrap.appendChild(el("p", null,
      "اختر الأبواب والدروس أو حدّد الكل، ونوع الأسئلة وعددها ودرجة كل سؤال، ثم أنشئ الاختبار بنموذجه واطبعه مع إجاباته."));
    var picker = lessonPicker(true);
    wrap.appendChild(picker.wrap);
    var all = allBankAll(), types = orderedTypes(all), typeBoxes = [];
    wrap.appendChild(el("h4", null, "نوع السؤال"));
    types.forEach(function (t) {
      var row = checkLab(t, true); row.cb.dataset.type = t;
      wrap.appendChild(row.lab); typeBoxes.push(row.cb);
    });
    var titleLab = el("label", null, "عنوان الاختبار: ");
    var titleIn = document.createElement("input");
    titleIn.value = "اختبار " + SUBJ[state.key].label + " — الصف السابع";
    titleIn.style.cssText = "font:inherit;padding:6px;border-radius:8px;max-width:100%";
    titleLab.appendChild(titleIn);
    var countLab = el("label", null, "عدد الأسئلة: ");
    var countIn = document.createElement("input");
    countIn.type = "number"; countIn.value = "10"; countIn.min = "1";
    countIn.style.cssText = "width:80px;font:inherit;padding:6px;border-radius:8px";
    countLab.appendChild(countIn);
    var marksLab = el("label", null, "درجة كل سؤال: ");
    var marksIn = document.createElement("input");
    marksIn.type = "number"; marksIn.value = "2"; marksIn.min = "1";
    marksIn.style.cssText = "width:80px;font:inherit;padding:6px;border-radius:8px";
    marksLab.appendChild(marksIn);
    var gen = el("button", "lab-btn is-primary", "إنشاء الاختبار"); gen.type = "button";
    wrap.appendChild(pickerTools(picker.boxes.concat(typeBoxes),
      [titleLab, countLab, marksLab, gen]));
    var sheetWrap = el("div"); wrap.appendChild(sheetWrap);
    gen.addEventListener("click", function () {
      var lessons = picker.boxes.filter(function (cb) { return cb.checked; })
        .map(function (cb) {
          return cb.dataset.term + ":" + cb.dataset.door + "." +
            (+cb.dataset.lesson + 1); });
      var tys = typeBoxes.filter(function (cb) { return cb.checked; })
        .map(function (cb) { return cb.dataset.type; });
      var pool = all.filter(function (b) {
        return lessons.indexOf(b.term + ":" + b.door + "." + b.lesson) >= 0 &&
          tys.indexOf(b.type) >= 0;
      });
      var n = Math.max(1, parseInt(countIn.value, 10) || 10);
      var marks = Math.max(1, parseInt(marksIn.value, 10) || 1);
      var qs = (window.__QB8_UI && window.__QB8_UI.pickBalanced) ?
        window.__QB8_UI.pickBalanced(pool, n, orderedTypes(pool)) :
        shuffle(pool).slice(0, n);
      sheetWrap.innerHTML = "";
      if (!qs.length) {
        sheetWrap.appendChild(el("div", "g8-soon", "لا أسئلة مطابقة لاختيارك."));
        return;
      }
      function sheetHtml(withAns) {
        return "<h1>" + escHtml(titleIn.value) + "</h1><p>" + qs.length +
          " أسئلة • درجة كل سؤال " + marks + " • المجموع " +
          (qs.length * marks) + " درجة</p><ol>" + qs.map(function (b) {
            return "<li>" + escHtml(b.q) + " (" + marks + ")" +
              (withAns ? "<br><b>الإجابة:</b> " + escHtml(b.a || "قيد الإعداد") : "") +
              "</li>"; }).join("") + "</ol>";
      }
      var sheet = el("div", "g7-exam-sheet");
      sheet.innerHTML = sheetHtml(false);
      sheetWrap.appendChild(sheet);
      var row = el("div");
      row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:10px";
      [["طباعة الاختبار", false], ["طباعة الإجابات", true]].forEach(function (pair) {
        var b = el("button", "lab-btn is-primary", pair[0]); b.type = "button";
        b.addEventListener("click", function () {
          printHtml(titleIn.value, sheetHtml(pair[1])); });
        row.appendChild(b);
      });
      sheetWrap.appendChild(row);
      sheet.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  function openTools(tab) {
    if (!isTeacher()) { toast("أدوات تحضير الدرس للأستاذ فقط"); return; }
    state.tools = { tab: tab || "plan" };
    state.view = "tools"; state.tree = false;
    render(); window.scrollTo(0, 0);
  }
  function divisionEl(full) {
    var wrap = el("div"), data = SUBJ[state.key].data();
    [0, 1].forEach(function (term) {
      var hh = el("h4", null, term === 0 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني");
      hh.style.cssText = "color:#1a2b45;margin:14px 0 6px";
      wrap.appendChild(hh);
      (data.terms[term] || []).forEach(function (d) {
        var dh = el("p", null, "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t +
          " — " + d.lessons.length + " دروس");
        dh.style.cssText = "font-weight:800;color:#1a2b45;margin:10px 0 4px";
        wrap.appendChild(dh);
        if (full) {
          var ol = el("ol");
          ol.style.cssText = "margin:0;padding-inline-start:22px;line-height:1.95";
          d.lessons.forEach(function (t) { ol.appendChild(el("li", null, t)); });
          wrap.appendChild(ol);
        }
      });
    });
    return wrap;
  }
  function renderTools() {
    var t = state.tools || { tab: "plan" };
    var sec = el("section", "g8-tools");
    sec.style.cssText = "max-width:900px;margin:0 auto;padding:8px";
    var back = el("button", "lab-btn", state.door ? "العودة للدرس" : "العودة للمادة");
    back.type = "button";
    back.addEventListener("click", function () { state.view = null; render(); });
    sec.appendChild(back);
    var h2 = el("h2", null, "أدوات تحضير الدرس — " + SUBJ[state.key].label);
    h2.style.cssText = "font-size:24px;color:#1a2b45;margin:10px 0";
    sec.appendChild(h2);
    var tabs = [["plan", "الخطة الدراسية"], ["split", "تقسيم الدروس"],
      ["grades", "الدرجات"], ["exams", "الاختبارات"]];
    var tabRow = el("div");
    tabRow.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px";
    tabs.forEach(function (tb) {
      var b = el("button", "lab-btn" + (t.tab === tb[0] ? " is-primary" : ""), tb[1]);
      b.type = "button";
      b.addEventListener("click", function () {
        t.tab = tb[0]; render();
        setTimeout(function () {
          var h = document.querySelector(".g8-tools h2");
          if (h) h.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
      tabRow.appendChild(b);
    });
    sec.appendChild(tabRow);
    var card = el("div");
    card.style.cssText = "background:#fff;border:1px solid #dbe4f0;border-radius:14px;padding:16px";
    var cur = tabs.filter(function (tb) { return tb[0] === t.tab; })[0];
    card.appendChild(el("h3", null, cur[1]));
    if (t.tab === "plan") {
      card.appendChild(el("p", null,
        "الجدول الزمني الدراسي وطباعة التحضير باختيار الأبواب والدروس أو تحديد الكل. الأهداف والتمهيد داخل التحضير المطبوع."));
      var picker = lessonPicker(false);
      card.appendChild(picker.wrap);
      var printBtn = el("button", "lab-btn is-primary", "طباعة التحضير المختار");
      printBtn.type = "button";
      card.appendChild(pickerTools(picker.boxes, [printBtn]));
      printBtn.addEventListener("click", function () {
        var picked = picker.boxes.filter(function (cb) { return cb.checked; });
        if (!picked.length) { toast("اختر درسًا واحدًا على الأقل"); return; }
        /* الطباعة في نموذج تحضير المدرسة نفسه (المرفوع أو
           المدمج كما العلوم)، لا ورقة عامة */
        if (window.__LAB_PREP_HTML__) {
          Promise.all(picked.map(function (cb) {
            var key = (+cb.dataset.term + 1) + ":" + cb.dataset.door +
              "." + (+cb.dataset.lesson + 1);
            var vals0 = prepVals(null, key);
            function box(k) {
              var ed = prepEditGet(key, k);
              return ed != null ? ed : (vals0[k] || []).join("\n");
            }
            var goals = box("goals");
            var vals = {
              "الأهداف": goals, "أهداف الدرس": goals,
              "التمهيد": box("intro"), "المقدمة": box("intro"),
              "المحتوى": box("show"), "محتوى الدرس": box("show"),
              "العرض": box("show"), "التقويم": box("eval"),
              "المادة": SUBJ[state.key].label, "الصف": "السابع",
              "الفصل": "السابع", "العنوان": cb.dataset.title,
              "التاريخ": new Date().toISOString().slice(0, 10),
              "المدرسة": ""
            };
            goals.split("\n").filter(Boolean).forEach(function (g, i) {
              vals["الهدف" + (i + 1)] = g;
            });
            return window.__LAB_PREP_HTML__(vals).then(function (h) {
              return h ? "<div style=\"page-break-after:always\">" + h +
                "</div>" : null;
            });
          })).then(function (parts) {
            if (parts.every(Boolean)) {
              printHtml("تحضير " + SUBJ[state.key].label,
                parts.join(""));
            } else toast("تعذر تجهيز طباعة النموذج");
          }).catch(function (e) {
            toast("تعذر تجهيز الطباعة: " + e.message);
          });
          return;
        }
        var html = picked.map(function (cb) {
          var key = (+cb.dataset.term + 1) + ":" + cb.dataset.door + "." +
            (+cb.dataset.lesson + 1);
          var vals = prepVals(null, key);
          function lines(box) {
            var ed = prepEditGet(key, box);
            var arr = ed != null ? ed.split("\n").filter(Boolean) : vals[box];
            return "<ul>" + arr.map(function (x) {
              return "<li>" + escHtml(x) + "</li>"; }).join("") + "</ul>";
          }
          return "<div style=\"page-break-after:always\"><h1>تحضير درس: " +
            escHtml(cb.dataset.title) + "</h1><p>" +
            (cb.dataset.term === "0" ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني") +
            " • الباب " + (ORD[cb.dataset.door - 1] || cb.dataset.door) + ": " +
            escHtml(cb.dataset.doorTitle) + "</p><h2>الأهداف</h2>" + lines("goals") +
            "<h2>التمهيد</h2>" + lines("intro") +
            "<h2>العرض</h2>" + lines("show") +
            "<h2>التقويم</h2>" + lines("eval") + "</div>";
        }).join("");
        printHtml("تحضير " + SUBJ[state.key].label, html);
      });
      card.appendChild(el("h4", null, "الجدول الزمني الدراسي — الأبواب والدروس"));
      card.appendChild(divisionEl(false));
    } else if (t.tab === "split") {
      card.appendChild(divisionEl(true));
    } else if (t.tab === "grades") {
      card.appendChild(el("p", null,
        "توزيع الدرجات ومعايير التقييم لمادة " + SUBJ[state.key].label +
        ": أبواب المادة ودروسها بالفصلين تحت، واكتب توزيعك وملاحظات " +
        "الدرجات في المربع فيُحفظ في جهازك تلقائيًا."));
      card.appendChild(divisionEl(false));
      var gk = "g7-tools-grades." + state.key;
      var ta = document.createElement("textarea");
      ta.style.cssText = "width:100%;min-height:220px;font:inherit;padding:10px;" +
        "border-radius:10px;border:1px solid #cfd8e6;box-sizing:border-box";
      ta.placeholder = "اكتب توزيع الدرجات هنا، مثال: أعمال فصلية …، اختبار …، امتحان نهائي …";
      ta.setAttribute("aria-label", "الدرجات");
      try { ta.value = localStorage.getItem(gk) || ""; } catch (e) {}
      ta.addEventListener("input", function () {
        try { localStorage.setItem(gk, ta.value); } catch (e) {} });
      card.appendChild(ta);
      card.appendChild(el("p", null, "يُحفظ ما تكتبه هنا في جهازك تلقائيًا."));
    } else if (t.tab === "exams") {
      examInto(card);
    }
    sec.appendChild(card);
    panel.appendChild(sec);
  }
  function renderTree() {
    var old = document.querySelector(".g7-tree-wrap"); if (old) old.remove();
    if (!state.tree || SUBJ[state.key].soon) return;
    var wrap = el("div", "g7-tree-wrap g8-tree-wrap");
    var tree = el("div", "g7-tree");
    var close = el("button", "lab-btn g8-tree-close", "إغلاق قائمة الدروس"); close.type = "button";
    close.addEventListener("click", function () { state.tree = false; render(); });
    tree.appendChild(close);
    SUBJ[state.key].data().terms[state.term].forEach(function (d) {
      tree.appendChild(el("div", "g7-tree-door",
        "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t));
      d.lessons.forEach(function (t, li) {
        var b = el("button", "g7-tree-lesson" +
          (state.door && state.door.n === d.n && state.lesson === li ? " on" : ""),
          "الدرس (" + (li + 1) + "): " + t);
        b.type = "button";
        b.addEventListener("click", function () {
          state.door = d; state.lesson = li; state.view = null; state.tree = false; state.tools = null;
          render(); window.scrollTo(0, 0);
        });
        tree.appendChild(b);
      });
    });
    wrap.appendChild(tree);
    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { state.tree = false; render(); } });
    document.body.appendChild(wrap);
  }
  /* مدخل «قيد الإعداد» فقط (القرآن: كتاب ناقص ولا تقسيم وزاريًا) */
  function renderSoon() {
    panel.innerHTML = "";
    var h = el("section", "hd-hero g8-hero");
    var t = el("div");
    t.appendChild(el("small", null, "مرحبًا بك في"));
    t.appendChild(el("h1", null, SUBJ[state.key].label));
    var chips = el("div", "hd-chips");
    chips.appendChild(el("button", "hd-chip on", "الصف السابع"));
    t.appendChild(chips);
    h.appendChild(t);
    panel.appendChild(h);
    panel.appendChild(el("div", "g8-soon",
      "المادة قيد الإعداد: كتاب القرآن الكريم للصف السابع ناقص عندنا " +
      "(سورة نوح فقط، وسورتا المعارج والحاقة غائبتان) ولا يوجد تقسيم " +
      "وزاري لدروسه، فلا تُفتح دروسه حتى تكتمل صفحات الكتاب."));
  }
  function render() {
    if (!panel || !state) return;
    document.documentElement.classList.toggle("g8-tool", !!state.view);
    if (SUBJ[state.key].soon) { renderSoon(); renderTree(); return; }
    panel.innerHTML = "";
    panel.appendChild(hero());
    if (!state.door && !state.view) panel.appendChild(statsBar());
    if (state.view === "training") renderTraining();
    else if (state.view === "tools") renderTools();
    else if (!state.door) renderDoors();
    else renderLesson();
    renderTree();
  }

  /* ---------- التنقل: الشريط الأسفل ومواد الثامن ---------- */
  document.addEventListener("click", function (e) {
    var ds = e.target.closest && e.target.closest(".ds-subj");
    if (ds && panel) closeNative(); /* مادة ثامن أو علوم: أغلق سابع واترك آليتهما تعمل */
  }, true);
  document.addEventListener("click", function (e) {
    if (!panel || !state) return;
    var b = e.target.closest && e.target.closest("button");
    if (!b || b.closest(".g7-panel") || b.closest(".g7-strip") ||
        b.closest(".g7-tree-wrap")) return;
    var label = (b.innerText || "").trim().replace(/\s+/g, " ");
    if (label === "أدوات تحضير الدرس") {
      e.preventDefault(); e.stopPropagation();
      document.body.classList.remove("ui-sheet-open");
      openTools("plan");
      return;
    }
    var nav = e.target.closest(".lab-nav button");
    if (!nav || nav.classList.contains("ui-more")) return;
    if (["الرئيسية", "الدروس", "الأنشطة", "تدريب"].indexOf(label) < 0) return;
    if (SUBJ[state.key].soon) return; /* مدخل قيد الإعداد لا دروس له */
    e.preventDefault(); e.stopPropagation();
    document.body.classList.remove("ui-sheet-open");
    if (label === "الرئيسية") {
      state.door = null; state.lesson = null; state.view = null; state.tree = false;
      render(); window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (label === "الدروس") {
      if (state.view === "tools" || state.view === "training") state.view = null;
      state.tree = true; render();
    } else if (label === "الأنشطة") {
      if (!state.door) {
        var nx = progInfo().next;
        if (!nx) return;
        state.door = nx.door; state.lesson = nx.lesson;
      }
      state.view = "act"; state.tree = false; render(); window.scrollTo(0, 0);
    } else if (label === "تدريب") {
      state.view = "training"; state.tree = false;
      render(); window.scrollTo(0, 0);
    }
  }, true);

  /* ---------- v184: طريق الرئيسية لعلوم سابع فصل ثاني ----------
     عبدالله يدخل من الرئيسية: الصف السابع + الفصل الثاني، فتفتح
     علوم سابع القديمة في الحزمة الرئيسية (17 درسًا مدمجًا، فيديو
     قصير وعرض قديم وبلا أهداف/تمهيد)، بينما البناء الجديد كله
     (45 درسًا، أهداف وتمهيد وعروض Canva وفيديوات أطول) في لوحة
     مواد سابع. نحوّل طريقه نفسه إلى اللوحة الجديدة فصلًا ثانيًا. */
  function mainChipOn(text) {
    var chips = document.querySelectorAll(".hd-chip.on");
    for (var i = 0; i < chips.length; i++) {
      if (chips[i].closest(".g7-panel,.g8-panel,.g7-strip,.ds-strip")) continue;
      if (chips[i].textContent.trim() === text) return true;
    }
    return false;
  }
  function openScienceTerm2(doorIdx) {
    mount("science");
    state.term = 1; state.view = null; state.train = null; state.exam = null;
    if (doorIdx != null && SUBJ.science.data().terms[1][doorIdx]) {
      state.door = SUBJ.science.data().terms[1][doorIdx];
      state.lesson = 0;
    } else { state.door = null; state.lesson = null; }
    render(); window.scrollTo(0, 0);
  }
  document.addEventListener("click", function (e) {
    if (state) return; /* لوحة مواد مفتوحة: لا اعتراض */
    if (e.target.closest(".g7-strip,.ds-strip,.g8-panel")) return;
    var chip = e.target.closest(".hd-chip");
    if (chip) {
      var t = chip.textContent.trim();
      if ((t === "الفصل الثاني" && mainChipOn("الصف السابع")) ||
          (t === "الصف السابع" && mainChipOn("الفصل الثاني"))) {
        e.preventDefault(); e.stopPropagation();
        openScienceTerm2(null);
      }
      return;
    }
    if (mainChipOn("الصف السابع") && mainChipOn("الفصل الثاني")) {
      var door = e.target.closest(".hd-ch");
      if (door) {
        var doors = [...document.querySelectorAll(".hd-ch")].filter(function (b) {
          return !b.closest(".g7-panel,.g8-panel");
        });
        e.preventDefault(); e.stopPropagation();
        openScienceTerm2(doors.indexOf(door));
        return;
      }
      var go = e.target.closest(".hd-go");
      if (go) {
        e.preventDefault(); e.stopPropagation();
        openScienceTerm2(0);
      }
    }
  }, true);
  /* رابط مباشر: ?g7s2=1 يفتح علوم سابع فصل ثاني الجديدة بعد الدخول */
  if (/[?&]g7s2=1/.test(location.search)) {
    var g7s2Tries = 0;
    var g7s2Timer = setInterval(function () {
      g7s2Tries++;
      var role = "";
      try { role = sessionStorage.getItem("lab-role.v1") || ""; } catch (e) {}
      if (role && !document.querySelector(".lg")) {
        clearInterval(g7s2Timer);
        if (!state) openScienceTerm2(null);
      } else if (g7s2Tries > 120) clearInterval(g7s2Timer);
    }, 500);
  }
})();
