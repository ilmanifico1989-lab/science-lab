/* مواد الصف السابع داخل مختبر العلوم بنفس آلية مواد الصف الثامن:
   شريط مواد تحت الترويسة، لوحة داخل المختبر نفسه بنفس أصناف
   العلوم (lab-lesson/lab-media/lab-actions/hd-ch)، فصلان وأبواب
   ودروس، خانة تحضير داخل الدرس بأربع خانات للأستاذ، ملخص وخريطة
   وبنك أسئلة تحت الدرس، تدريب عام وإنشاء اختبار للأستاذ.
   علوم سابع 79 درسًا بمحاكاتها وفيديو/عروض الدروس القديمة المطابقة،
   وإسلامية سابع 25 موضوعًا بلا صور إطلاقًا وبلا محاكاة.
   لا يمس علوم/مواد الثامن ولا علوم سابع القديمة في الرئيسية. */
(function () {
  "use strict";
  var ORD = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس",
    "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر"];
  var SUBJ = {
    science: { label: "العلوم", hint: "79 درسًا — فصلان", c: "#0e7c86", bg: "#d9f2f0",
      data: function () { return window.__SC7; }, islamic: false },
    islamic: { label: "التربية الإسلامية", hint: "25 موضوعًا — فصلان", c: "#1d9e6c", bg: "#dcf5e7",
      data: function () { return window.__IS7; }, islamic: true }
  };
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
    var b = el("button", "g7-subj");
    b.type = "button"; b.dataset.g7 = key;
    b.style.setProperty("--sc", s.c); b.style.setProperty("--sbg", s.bg);
    /* الإسلامية بلا صور إطلاقًا: زرها نص فقط */
    if (!s.islamic) {
      var ic = el("span", "g7-subj-ic"); ic.innerHTML = ICONS.act; b.appendChild(ic);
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
      box.textContent = c.complete ?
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
    panel.setAttribute("aria-label", key === "science" ? "علوم الصف السابع" : "إسلامية الصف السابع");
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
      [[String(lessons), "درسًا في هذا الفصل"], [String(doors.length), "أبواب"],
       [String(sims), "تجربة محاكاة"], [String(bank), "سؤالًا في البنك"]];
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
    panel.appendChild(entryBar());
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
            type: b.type, q: b.q, a: b.a, opts: b.opts });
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
  function revealCard(it, i, selfKind, banner) {
    var q = el("div", "g8-q");
    if (it.type) q.appendChild(el("span", "lvl", it.type));
    q.appendChild(el("span", "g8-qtext", (i + 1) + ". " + it.q));
    var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة النموذجية"); rb.type = "button";
    var ans = el("div", "g8-ans", it.a || "إجابتها النموذجية قيد الإعداد.");
    rb.addEventListener("click", function () { ans.classList.toggle("on"); });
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
  var VIEWS = { act: "نشاط تفاعلي", slides: "عرض تقديمي", video: "فيديو تعليمي",
    summary: "ملخص الدرس", map: "خريطة مفاهيم", ex: "مثال محلول",
    bank: "أسئلة وتدريبات", practical: "نشاط عملي", game: "لعبة تعليمية",
    review: "لعبة مراجعة", test: "اختبار الدرس",
    training: "التدريب العام", exam: "إنشاء اختبار من البنك" };
  function prepBox(lc) {
    var prep = el("section", "g8-prep g7-prep");
    prep.setAttribute("aria-label", "أدوات تحضير الدرس");
    var ph = el("button", null, "أدوات تحضير الدرس (للأستاذ فقط) ◀"); ph.type = "button";
    ph.style.cssText = "display:block;width:100%;text-align:right;background:none;border:0;" +
      "margin:0 0 8px;padding:6px 0;font:inherit;font-size:17px;font-weight:800;color:#1a2b45;" +
      "cursor:pointer;touch-action:manipulation;position:relative;z-index:2";
    prep.appendChild(ph);
    var grid = el("div"); grid.style.cssText = "display:none;gap:8px";
    ph.addEventListener("click", function () {
      var hidden = grid.style.display === "none";
      grid.style.display = hidden ? "grid" : "none";
      ph.textContent = "أدوات تحضير الدرس (للأستاذ فقط) " + (hidden ? "▼" : "◀");
    });
    function list(items, ordered) {
      if (!items.length) return el("p", null, "لم تُعد بعد.");
      var ul = el(ordered ? "ol" : "ul");
      ul.style.cssText = "margin:0;padding-inline-start:20px;line-height:1.9";
      items.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      return ul;
    }
    var items = [
      ["أهداف الدرس", list(lc.goals || [])],
      ["مقدمة / تمهيد", lc.intro ? el("p", null, lc.intro) : el("p", null, "لم تُعد بعد.")],
      ["عرض الدرس", list((lc.sections || []).map(function (s) {
        return (s.h || "") + ((s.b || []).length ? " — " + s.b.join(" ") : ""); }))],
      ["التقويم", list((lc.evalQs || []).map(function (q) {
        return q.q + (q.a ? " — الإجابة: " + q.a : ""); }), true)]
    ];
    items.forEach(function (it) {
      var wrap = el("div");
      var btn = el("button"); btn.type = "button";
      btn.setAttribute("aria-expanded", "false");
      btn.style.cssText = "display:flex;width:100%;align-items:center;gap:8px;" +
        "background:#eef3fb;border:1px solid #cfd8e6;border-radius:10px;" +
        "padding:10px 12px;font:inherit;font-weight:800;color:#1a2b45;" +
        "cursor:pointer;text-align:right;touch-action:manipulation;position:relative;z-index:2";
      var lab = el("span", null, it[0]); lab.style.flex = "1";
      var arrow = el("span", null, "▼");
      btn.appendChild(lab); btn.appendChild(arrow);
      var body = el("div", "g8-prep-body"); body.style.cssText = "padding:10px 6px;display:none";
      body.appendChild(it[1]);
      btn.addEventListener("click", function () {
        var open = body.style.display !== "none";
        grid.querySelectorAll(".g8-prep-body").forEach(function (b) { b.style.display = "none"; });
        grid.querySelectorAll("button").forEach(function (b) {
          b.setAttribute("aria-expanded", "false"); b.lastChild.textContent = "▼"; });
        if (!open) {
          body.style.display = "";
          btn.setAttribute("aria-expanded", "true"); arrow.textContent = "▲";
        }
      });
      wrap.appendChild(btn); wrap.appendChild(body);
      grid.appendChild(wrap);
    });
    prep.appendChild(grid);
    var first = grid.querySelector("button"); if (first) first.click();
    return prep;
  }
  function bankBox(lc) {
    var box = el("section", "g7-bankbox");
    box.setAttribute("aria-label", "بنك أسئلة الدرس");
    box.appendChild(el("h3", null, "بنك أسئلة الدرس — " + (lc.bank || []).length + " سؤالًا"));
    var banner = doneBanner(lc); box.appendChild(banner);
    var types = [];
    (lc.bank || []).forEach(function (b) { if (types.indexOf(b.type) < 0) types.push(b.type); });
    var chips = el("div", "g7-chips");
    var listWrap = el("div");
    function paint(filter) {
      listWrap.innerHTML = "";
      (lc.bank || []).forEach(function (b, i) {
        if (filter && b.type !== filter) return;
        listWrap.appendChild(revealCard(b, i, "bank", banner));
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
      if (isTeacher()) lmain.appendChild(prepBox(lc));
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
      back.addEventListener("click", function () { state.view = null; render(); });
      head.appendChild(back);
      head.appendChild(el("h3", null, VIEWS[state.view] || ""));
      lmain.appendChild(head);
      lmain.appendChild(renderView(lc));
    }
    sec.appendChild(body);
    var media = el("div", "lab-media");
    [["act", "نشاط تفاعلي"], ["slides", "عرض تقديمي"], ["video", "فيديو تعليمي"]]
    .forEach(function (df) {
      var t = el("button", "lab-mcard" + (state.view === df[0] ? " on" : "")); t.type = "button";
      t.appendChild(el("span", "lab-mlabel", df[1]));
      if (!isl) {
        var th = el("div", "lab-th " + (df[0] === "act" ? "exp" : df[0]));
        th.innerHTML = thumb(df[0]);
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
    if (!state.view) lmain.appendChild(bankBox(lc));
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
    if (state.view === "act") {
      var banner = doneBanner(lc); st.appendChild(banner);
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
      var bannerB = doneBanner(lc); st.appendChild(bannerB);
      (lc.bank || []).forEach(function (b, i) {
        st.appendChild(revealCard(b, i, "bank", bannerB)); });
      return st;
    }
    return st;
  }

  /* ---------- التدريب العام وإنشاء اختبار ---------- */
  function renderTraining() {
    var wrap = el("section", "lab-lesson");
    var head = el("div", "lab-panel-head");
    var back = el("button", "lab-btn", "العودة للأبواب"); back.type = "button";
    back.addEventListener("click", function () { state.view = null; render(); });
    head.appendChild(back);
    head.appendChild(el("h3", null, "التدريب العام — " + SUBJ[state.key].label));
    wrap.appendChild(head);
    if (!state.train) state.train = { door: 0, type: "", seed: 0 };
    var all = allBank();
    var doors = SUBJ[state.key].data().terms[state.term] || [];
    var types = [];
    all.forEach(function (b) { if (types.indexOf(b.type) < 0) types.push(b.type); });
    var chips = el("div", "g7-chips");
    function chip(label, on, fn) {
      var c = el("button", "g7-chip" + (on ? " on" : ""), label); c.type = "button";
      c.addEventListener("click", fn); chips.appendChild(c);
    }
    chip("كل الأبواب", !state.train.door, function () { state.train.door = 0; render(); });
    doors.forEach(function (d) {
      chip("الباب " + (ORD[d.n - 1] || d.n), state.train.door === d.n,
        function () { state.train.door = d.n; render(); });
    });
    wrap.appendChild(chips);
    var chips2 = el("div", "g7-chips");
    var oldChips = chips; chips = chips2;
    chip("كل الأنواع", !state.train.type, function () { state.train.type = ""; render(); });
    types.forEach(function (t) {
      chip(t, state.train.type === t, function () { state.train.type = t; render(); });
    });
    chips = oldChips;
    wrap.appendChild(chips2);
    var filtered = all.filter(function (b) {
      return (!state.train.door || b.door === state.train.door) &&
        (!state.train.type || b.type === state.train.type);
    });
    var shown = shuffle(filtered).slice(0, 20);
    wrap.appendChild(el("p", null,
      filtered.length + " سؤالًا — يظهر " + shown.length + " منها"));
    var sh = el("button", "lab-btn", "خلط الأسئلة"); sh.type = "button";
    sh.addEventListener("click", function () { state.train.seed++; render(); });
    wrap.appendChild(sh);
    shown.forEach(function (b, i) {
      var card = revealCard(b, i, null, null);
      card.insertBefore(el("small", null,
        b.doorTitle + " — الدرس (" + b.lesson + "): " + b.title), card.firstChild);
      wrap.appendChild(card);
    });
    panel.appendChild(wrap);
  }
  function renderExam() {
    var wrap = el("section", "lab-lesson");
    var head = el("div", "lab-panel-head");
    var back = el("button", "lab-btn", "العودة للأبواب"); back.type = "button";
    back.addEventListener("click", function () { state.view = null; render(); });
    head.appendChild(back);
    head.appendChild(el("h3", null, "إنشاء اختبار من البنك — " + SUBJ[state.key].label));
    wrap.appendChild(head);
    if (!isTeacher()) {
      wrap.appendChild(el("div", "g8-soon", "إنشاء الاختبار للأستاذ فقط."));
      panel.appendChild(wrap); return;
    }
    var doors = SUBJ[state.key].data().terms[state.term] || [];
    var form = el("div", "g7-form");
    form.appendChild(el("b", null, "اختر الأبواب"));
    var checks = el("div", "g7-checks");
    doors.forEach(function (d) {
      var lab = el("label");
      var cb = document.createElement("input");
      cb.type = "checkbox"; cb.value = d.n; cb.checked = true; cb.className = "g7-exam-door";
      lab.appendChild(cb);
      lab.appendChild(el("span", null, "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t));
      checks.appendChild(lab);
    });
    form.appendChild(checks);
    var types = [];
    allBank().forEach(function (b) { if (types.indexOf(b.type) < 0) types.push(b.type); });
    var typeLab = el("label", null, "نوع الأسئلة");
    var typeSel = el("select");
    typeSel.appendChild(el("option", null, "كل الأنواع")).value = "";
    types.forEach(function (t) {
      var o = el("option", null, t); o.value = t; typeSel.appendChild(o); });
    typeLab.appendChild(typeSel); form.appendChild(typeLab);
    var countLab = el("label", null, "عدد الأسئلة");
    var countIn = el("input"); countIn.type = "number"; countIn.value = 10;
    countIn.min = 1; countIn.max = 50;
    countLab.appendChild(countIn); form.appendChild(countLab);
    var marksLab = el("label", null, "درجة كل سؤال");
    var marksIn = el("input"); marksIn.type = "number"; marksIn.value = 2;
    marksIn.min = 1; marksIn.max = 20;
    marksLab.appendChild(marksIn); form.appendChild(marksLab);
    var gen = el("button", "lab-btn is-primary", "أنشئ الاختبار"); gen.type = "button";
    form.appendChild(gen);
    wrap.appendChild(form);
    var sheetWrap = el("div");
    wrap.appendChild(sheetWrap);
    gen.addEventListener("click", function () {
      var chosen = [];
      checks.querySelectorAll(".g7-exam-door").forEach(function (cb) {
        if (cb.checked) chosen.push(+cb.value); });
      var pool = allBank().filter(function (b) {
        return chosen.indexOf(b.door) >= 0 && (!typeSel.value || b.type === typeSel.value);
      });
      var n = Math.max(1, Math.min(50, +countIn.value || 10));
      var marks = Math.max(1, +marksIn.value || 1);
      var qs = shuffle(pool).slice(0, n);
      sheetWrap.innerHTML = "";
      if (!qs.length) {
        sheetWrap.appendChild(el("div", "g8-soon", "لا أسئلة مطابقة لاختيارك."));
        return;
      }
      var sheet = el("div", "g7-exam-sheet");
      sheet.appendChild(el("h3", null,
        "اختبار " + SUBJ[state.key].label + " — الصف السابع — " +
        (state.term === 0 ? "الفصل الأول" : "الفصل الثاني")));
      sheet.appendChild(el("p", null,
        qs.length + " أسئلة • درجة كل سؤال " + marks +
        " • المجموع " + (qs.length * marks) + " درجة"));
      var ol = el("ol");
      qs.forEach(function (b) {
        var li = el("li", null, b.q + " (" + marks + ")");
        ol.appendChild(li);
      });
      sheet.appendChild(ol);
      var ans = el("div", "g7-answers");
      ans.appendChild(el("h4", null, "الإجابات النموذجية"));
      var aol = el("ol");
      qs.forEach(function (b) { aol.appendChild(el("li", null, b.a)); });
      ans.appendChild(aol);
      sheet.appendChild(ans);
      sheetWrap.appendChild(sheet);
      var tog = el("button", "lab-btn", "إظهار الإجابات"); tog.type = "button";
      tog.addEventListener("click", function () {
        var on = ans.classList.toggle("on");
        tog.textContent = on ? "إخفاء الإجابات" : "إظهار الإجابات";
      });
      sheetWrap.appendChild(tog);
      var pr = el("button", "lab-btn is-primary", "طباعة الاختبار"); pr.type = "button";
      pr.addEventListener("click", function () {
        var root = el("div", "g7-print-root");
        root.appendChild(sheet.cloneNode(true));
        document.body.appendChild(root);
        document.documentElement.classList.add("g7-printing");
        window.print();
        setTimeout(function () {
          document.documentElement.classList.remove("g7-printing");
          root.remove();
        }, 500);
      });
      sheetWrap.appendChild(pr);
      sheet.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    panel.appendChild(wrap);
  }
  function renderTree() {
    var old = document.querySelector(".g7-tree-wrap"); if (old) old.remove();
    if (!state.tree) return;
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
          state.door = d; state.lesson = li; state.view = null; state.tree = false;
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
  function render() {
    if (!panel || !state) return;
    document.documentElement.classList.toggle("g8-tool", !!state.view);
    panel.innerHTML = "";
    panel.appendChild(hero());
    if (!state.door && !state.view) panel.appendChild(statsBar());
    if (state.view === "training") renderTraining();
    else if (state.view === "exam") renderExam();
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
      if (!state.door) { toast("افتح درسًا أولًا، خانة التحضير داخل الدرس"); return; }
      state.view = null; render();
      var prep = panel.querySelector(".g7-prep");
      if (prep) prep.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    var nav = e.target.closest(".lab-nav button");
    if (!nav || nav.classList.contains("ui-more")) return;
    if (["الرئيسية", "الدروس", "الأنشطة", "تدريب"].indexOf(label) < 0) return;
    e.preventDefault(); e.stopPropagation();
    document.body.classList.remove("ui-sheet-open");
    if (label === "الرئيسية") {
      state.door = null; state.lesson = null; state.view = null; state.tree = false;
      render(); window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (label === "الدروس") {
      state.tree = true; render();
    } else if (label === "الأنشطة") {
      if (!state.door) {
        var nx = progInfo().next;
        if (!nx) return;
        state.door = nx.door; state.lesson = nx.lesson;
      }
      state.view = "act"; state.tree = false; render(); window.scrollTo(0, 0);
    } else if (label === "تدريب") {
      state.view = "training"; state.door = null; state.lesson = null; state.tree = false;
      render(); window.scrollTo(0, 0);
    }
  }, true);
})();
