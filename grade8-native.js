/* مواد الصف الثامن أصلية داخل مختبر العلوم (قرار عبدالله ليل 2026-12-16):
   الرياضيات والعربي بآلية العلوم داخل المختبر، لا انتقال ولا إطار
   ولا جلب من رابط المنهل. البيانات في grade8/، والوسائط الثقيلة
   (شرائح وفيديوهات الرياضيات) في مستودع Pages منفصل بحسابه
   (قراره 2026-12-17) حتى لا يتجاوز المختبر حد الحجم. */
(function () {
  "use strict";
  var MEDIA_BASE = (window.GRADE8_MEDIA_BASE ||
    "https://ilmanifico1989-lab.github.io/science-lab-grade8-media/").replace(/\/?$/, "/");
  var SLIDES = {"1-1":10,"1-2":15,"1-3":15,"1-4":15,"1-5":14,"2-1":11,"2-2":10,"2-3":15,"2-4":14,"2-5":11,"2-6":13,"2-7":14,"2-8":10,"2-9":12,"2-10":12,"2-11":12,"2-12":14,"2-13":13,"2-14":12,"3-1":11,"3-2":13,"4-1":14,"4-2":11,"4-3":10,"4-4":14,"4-5":12,"4-6":15,"4-7":15,"4-8":12,"5-1":11,"5-2":14,"5-3":15,"5-4":14,"5-5":11,"6-1":14,"6-2":15,"6-3":15,"6-4":13,"6-5":14,"7-1":15,"7-2":15,"7-3":14,"7-4":14,"7-5":14,"7-6":14,"7-7":15,"7-8":14};
  var ORD = ["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن"];
  var SUBJ = {
    "الرياضيات": { c: "#12808a", terms: function () { return [window.__MATH8_TERM1, window.__MATH8_TERM2]; },
      lc: function () { return window.__MATH8_LC; }, x: function () { return window.__MATH8_X; },
      lcKey: function (k) { return "m8|math|" + k; }, media: true, videoDir: "math8-videos" },
    "اللغة العربية": { c: "#177f7a", terms: function () { return [window.__AR8_TERM1, window.__AR8_TERM2]; },
      lc: function () { return window.__AR8_LC; }, x: function () { return window.__AR8_X; },
      lcKey: function (k) { return "m8|ar|" + k; }, media: false, videoDir: "arabic8-videos",
      /* فيديوهات عبدالله للعربي: 33 درسًا مسندًا (الأبواب 1،2،3،5،6،7)؛
         دروس الكتابة الستة في البابين 4 و8 بلا فيديو بعد */
      hasVideo: function (door, lesson) { return [1, 2, 3, 5, 6, 7].indexOf(door) >= 0; } }
  };
  var panel = null, hiddenCols = null, state = null;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function ico(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; }
  var ICONS = {
    slides: ico('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v3M8 21h8M7 13l3-3 2.5 2L16 8"/>'),
    video: ico('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>'),
    act: ico('<path d="M9 3h6M10 3v6l-5 9.2A2 2 0 0 0 6.8 21h10.4a2 2 0 0 0 1.8-2.8L14 9V3"/><path d="M7.5 15h9"/>'),
    ex: ico('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>')
  };

  function closeNative() {
    document.documentElement.classList.remove("g8-open");
    if (panel) { panel.remove(); panel = null; }
    if (hiddenCols) { hiddenCols.style.display = ""; hiddenCols = null; }
    state = null;
    document.querySelectorAll(".ds-subj").forEach(function (b) { b.classList.remove("ds-active"); });
    var sci = document.querySelector(".ds-subj.cur");
    if (sci) sci.classList.add("ds-active");
  }

  function openSubject(label, btn) {
    var s = SUBJ[label]; if (!s) return;
    closeNative();
    document.documentElement.classList.add("g8-open");
    state = { label: label, s: s, term: 0, door: null, lesson: null, tile: null, box: null };
    panel = el("section", "g8-panel");
    panel.setAttribute("aria-label", label + " — الصف الثامن");
    panel.style.setProperty("--g8c", s.c);
    var bar = el("div", "g8-bar");
    var back = el("button", "g8-back", "رجوع للمختبر"); back.type = "button";
    back.addEventListener("click", closeNative);
    bar.appendChild(back); bar.appendChild(el("b", null, label + " — الصف الثامن"));
    panel.appendChild(bar);
    panel.appendChild(el("div", "g8-body"));
    var strip = document.querySelector(".ds-strip");
    if (strip) strip.insertAdjacentElement("afterend", panel);
    else document.body.appendChild(panel);
    var cols = panel.parentElement.querySelector(".lab-cols");
    if (cols) { cols.style.display = "none"; hiddenCols = cols; }
    document.querySelectorAll(".ds-subj").forEach(function (b) { b.classList.remove("ds-active"); });
    if (btn) btn.classList.add("ds-active");
    render();
    window.scrollTo(0, 0);
  }

  /* باقي مواد الثامن (أمر عبدالله 2026-12-17 ليلًا: «باقي المواد حتى
     هما مش هما زوز بس»): تفتح داخل المختبر نفسه بشاشة «قيد التجهيز»
     بنفس تقسيم الفصلين وزر الرجوع، بلا أي انتقال خارجي وبلا محتوى
     مخترع، حتى تُحضّر كل مادة وتدخل أصلية مثل الرياضيات والعربي. */
  function openSoon(label, btn) {
    closeNative();
    document.documentElement.classList.add("g8-open");
    state = { label: label, s: null, term: 0, door: null, lesson: null, tile: null, box: null, soon: true };
    panel = el("section", "g8-panel");
    panel.setAttribute("aria-label", label + " — الصف الثامن");
    var c = btn ? getComputedStyle(btn).getPropertyValue("--sc").trim() : "";
    panel.style.setProperty("--g8c", c || "#0e7c86");
    var bar = el("div", "g8-bar");
    var back = el("button", "g8-back", "رجوع للمختبر"); back.type = "button";
    back.addEventListener("click", closeNative);
    bar.appendChild(back); bar.appendChild(el("b", null, label + " — الصف الثامن"));
    panel.appendChild(bar);
    panel.appendChild(el("div", "g8-body"));
    var strip = document.querySelector(".ds-strip");
    if (strip) strip.insertAdjacentElement("afterend", panel);
    else document.body.appendChild(panel);
    var cols = panel.parentElement.querySelector(".lab-cols");
    if (cols) { cols.style.display = "none"; hiddenCols = cols; }
    document.querySelectorAll(".ds-subj").forEach(function (b) { b.classList.remove("ds-active"); });
    if (btn) btn.classList.add("ds-active");
    renderSoon();
    window.scrollTo(0, 0);
  }

  function renderSoon() {
    var b = body(); b.innerHTML = "";
    var terms = el("div", "g8-terms");
    ["الفصل الأول", "الفصل الثاني"].forEach(function (t, i) {
      var btn = el("button", i === state.term ? "on" : "", t); btn.type = "button";
      btn.addEventListener("click", function () { state.term = i; renderSoon(); });
      terms.appendChild(btn);
    });
    b.appendChild(terms);
    /* هيكل الدرس نفسه جاهز في الإطار: بلاطات تتبدل في مكان واحد
       وخانات أسفل الدرس، معطلة بحالة «قيد الإعداد» حتى تدخل المادة
       بمحتواها فتنفتح للطلبة مباشرة دون تغيير الآلية. */
    var tiles = el("div", "g8-tiles");
    [["slides", "عرض الدرس"], ["video", "فيديو تعليمي"],
     ["act", "نشاط تفاعلي"], ["ex", "مثال محلول"]].forEach(function (df) {
      var t = el("button", "g8-tile"); t.type = "button"; t.disabled = true;
      t.innerHTML = ICONS[df[0]];
      t.appendChild(el("span", null, df[1]));
      t.appendChild(el("small", null, "قيد الإعداد"));
      tiles.appendChild(t);
    });
    b.appendChild(tiles);
    var box = el("div", "g8-soon");
    box.appendChild(el("h3", null, state.label + " قيد التجهيز"));
    box.appendChild(el("p", null, "دروس " + (state.term === 0 ? "الفصل الأول" : "الفصل الثاني") +
      " تُحضّر وتدخل هنا داخل المختبر نفسه بنفس آلية العلوم: أبواب زقزاق مرقمة وقائمة دروس وعرض وفيديو ونشاط وملخص وخريطة وأسئلة، وتنفتح للطلبة مباشرة عند اكتمال تجهيزها."));
    b.appendChild(box);
    var boxes = el("div", "g8-boxes");
    ["ملخص الدرس", "خريطة المفاهيم", "أسئلة وبنك"].forEach(function (t) {
      var btn = el("button", "g8-box", t); btn.type = "button"; btn.disabled = true;
      boxes.appendChild(btn);
    });
    b.appendChild(boxes);
  }

  function body() { return panel.querySelector(".g8-body"); }

  function render() {
    var b = body(); b.innerHTML = "";
    var terms = el("div", "g8-terms");
    ["الفصل الأول", "الفصل الثاني"].forEach(function (t, i) {
      var btn = el("button", i === state.term ? "on" : "", t); btn.type = "button";
      btn.addEventListener("click", function () { state.term = i; state.door = null; state.lesson = null; render(); });
      terms.appendChild(btn);
    });
    b.appendChild(terms);
    if (!state.door) renderDoors(b);
    else renderLesson(b);
  }

  function renderDoors(b) {
    var wrap = el("div", "g8-doors");
    state.s.terms()[state.term].forEach(function (d) {
      var btn = el("button", "g8-door"); btn.type = "button";
      btn.appendChild(el("span", "g8-circle", String(d.n)));
      var t = el("span", "g8-door-t");
      t.appendChild(el("small", null, "الباب " + (ORD[d.n - 1] || d.n)));
      t.appendChild(el("b", null, d.t));
      t.appendChild(el("span", null, d.lessons.length + " دروس"));
      btn.appendChild(t);
      btn.addEventListener("click", function () {
        state.door = d; state.lesson = 0; state.tile = null; state.box = null; render();
        window.scrollTo(0, 0);
      });
      wrap.appendChild(btn);
    });
    b.appendChild(wrap);
  }

  function lessonKey() { return (state.term + 1) + ":" + state.door.n + "." + (state.lesson + 1); }

  function renderLesson(b) {
    var d = state.door, key = lessonKey();
    var lc = state.s.lc()[state.s.lcKey(key)] || {};
    var x = state.s.x()[key] || {};
    var backD = el("button", "g8-reveal", "‹ أبواب " + state.label); backD.type = "button";
    backD.addEventListener("click", function () { state.door = null; state.lesson = null; render(); });
    b.appendChild(backD);
    var list = el("div", "g8-lessons");
    d.lessons.forEach(function (l, i) {
      var btn = el("button", i === state.lesson ? "on" : "", (i + 1) + ". " + l); btn.type = "button";
      btn.title = l;
      btn.addEventListener("click", function () { state.lesson = i; state.tile = null; state.box = null; render(); });
      list.appendChild(btn);
    });
    b.appendChild(list);
    b.appendChild(el("h2", "g8-ltitle", d.lessons[state.lesson]));
    b.appendChild(el("div", "g8-lsub", "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t + " — الدرس " + (state.lesson + 1) + " من " + d.lessons.length));

    /* بلاطات العرض والفيديو والنشاط والمثال: تتبدل في مكان واحد */
    var tiles = el("div", "g8-tiles");
    var hasVid = state.s.media || (state.s.hasVideo && state.s.hasVideo(d.n, state.lesson + 1));
    var defs = [
      ["slides", "عرض الدرس", state.s.media ? (SLIDES[x.id] || 0) + " شريحة" : "قيد الإعداد"],
      ["video", "فيديو تعليمي", hasVid ? "جاهز" : "قيد الإعداد"],
      ["act", "نشاط تفاعلي", x.activity ? (x.activity.title || x.activity.kind || "") : ""],
      ["ex", "مثال محلول", "خطوة خطوة"]
    ];
    defs.forEach(function (df) {
      var t = el("button", "g8-tile" + (state.tile === df[0] ? " on" : "")); t.type = "button";
      t.innerHTML = ICONS[df[0]];
      t.appendChild(el("span", null, df[1]));
      if (df[2]) t.appendChild(el("small", null, df[2]));
      t.addEventListener("click", function () { state.tile = state.tile === df[0] ? null : df[0]; render(); });
      tiles.appendChild(t);
    });
    b.appendChild(tiles);
    if (state.tile) b.appendChild(renderStage(x));

    /* شرح الدرس ببطاقات مفاهيم */
    (lc.sections || []).forEach(function (sec, i) {
      var card = el("div", "g8-sec");
      var h = el("h4"); h.appendChild(el("span", "g8-num", String(i + 1)));
      h.appendChild(el("span", null, sec.h || ""));
      card.appendChild(h);
      (sec.b || []).forEach(function (p) { card.appendChild(el("p", null, p)); });
      b.appendChild(card);
    });

    /* خانات أسفل الدرس */
    var boxes = el("div", "g8-boxes");
    [["summary", "ملخص الدرس"], ["map", "خريطة المفاهيم"], ["bank", "أسئلة وبنك"]].forEach(function (df) {
      var btn = el("button", "g8-box" + (state.box === df[0] ? " on" : ""), df[1]); btn.type = "button";
      btn.addEventListener("click", function () { state.box = state.box === df[0] ? null : df[0]; render(); });
      boxes.appendChild(btn);
    });
    b.appendChild(boxes);
    if (state.box) b.appendChild(renderBox(lc));
  }

  function renderStage(x) {
    var st = el("div", "g8-stage");
    if (state.tile === "slides") {
      st.appendChild(el("h3", null, "عرض الدرس"));
      var n = state.s.media ? (SLIDES[x.id] || 0) : 0;
      if (!n) { st.appendChild(el("div", "g8-soon", "العرض قيد الإعداد")); return st; }
      var wrap = el("div", "g8-slides");
      for (var i = 1; i <= n; i++) {
        var fig = el("figure");
        var img = document.createElement("img");
        img.loading = "lazy"; img.alt = "شريحة " + i;
        img.src = MEDIA_BASE + "grade8/math8-slides/" + x.id + "/" + (i < 10 ? "0" : "") + i + ".jpg";
        fig.appendChild(img);
        fig.appendChild(el("figcaption", null, "شريحة " + i + " من " + n));
        wrap.appendChild(fig);
      }
      st.appendChild(wrap);
    } else if (state.tile === "video") {
      st.appendChild(el("h3", null, "فيديو تعليمي"));
      var vid = state.s.media ? x.id :
        (state.s.hasVideo && state.s.hasVideo(state.door.n, state.lesson + 1) ?
          state.door.n + "-" + (state.lesson + 1) : null);
      if (!vid) { st.appendChild(el("div", "g8-soon", "الفيديو قيد الإعداد")); return st; }
      var v = document.createElement("video");
      v.controls = true; v.preload = "metadata"; v.playsInline = true;
      v.src = MEDIA_BASE + "grade8/" + state.s.videoDir + "/" + vid + ".mp4";
      st.appendChild(v);
    } else if (state.tile === "ex") {
      st.appendChild(el("h3", null, "مثال محلول خطوة خطوة"));
      var ex = x.example || {};
      st.appendChild(el("p", null, ex.q || ""));
      var steps = (ex.steps || []).map(function (s, i) {
        var d = el("div", "g8-step");
        d.innerHTML = "<b>الخطوة " + (i + 1) + ":</b> ";
        d.appendChild(document.createTextNode(s));
        st.appendChild(d); return d;
      });
      var shown = 0;
      var btn = el("button", "g8-reveal", "أظهر الخطوة التالية"); btn.type = "button";
      btn.addEventListener("click", function () {
        if (shown < steps.length) steps[shown++].classList.add("on");
        if (shown >= steps.length) btn.textContent = "كمل المثال — أحسنت، ما شاء الله";
      });
      st.appendChild(btn);
    } else if (state.tile === "act") {
      var a = x.activity || {};
      st.appendChild(el("h3", null, a.title || a.kind || "نشاط تفاعلي"));
      if (a.desc) st.appendChild(el("p", null, a.desc));
      (a.items || []).forEach(function (it, i) {
        var q = el("div", "g8-q");
        q.appendChild(el("div", null, (i + 1) + ". " + it.q));
        if (it.opts) {
          it.opts.forEach(function (o, oi) {
            var ob = el("button", "g8-opt", o); ob.type = "button";
            ob.addEventListener("click", function () {
              ob.classList.add(oi === it.ans ? "right" : "wrong");
              if (oi === it.ans) {
                q.querySelectorAll(".g8-opt").forEach(function (e, ei) { if (ei === it.ans) e.classList.add("right"); });
                var w = q.querySelector(".g8-ans"); if (w) w.classList.add("on");
              }
            });
            q.appendChild(ob);
          });
          if (it.why) q.appendChild(el("div", "g8-ans", "أحسنت، ما شاء الله — " + it.why));
        } else {
          var rb = el("button", "g8-reveal", "أظهر الإجابة"); rb.type = "button";
          var ans = el("div", "g8-ans", it.a || "");
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
          q.appendChild(rb); q.appendChild(ans);
        }
        st.appendChild(q);
      });
    }
    return st;
  }

  function renderBox(lc) {
    var st = el("div", "g8-stage");
    if (state.box === "summary") {
      st.appendChild(el("h3", null, "ملخص الدرس"));
      var ul = el("ul", "g8-sum");
      (lc.summary || []).forEach(function (s) { ul.appendChild(el("li", null, s)); });
      st.appendChild(ul);
    } else if (state.box === "map") {
      st.appendChild(el("h3", null, "خريطة المفاهيم"));
      var map = lc.map || {};
      if (map.root) st.appendChild(el("p", null, map.root));
      (map.branches || []).forEach(function (br) {
        var d = el("div", "g8-map-b");
        d.appendChild(el("b", null, br.t));
        var ul = el("ul");
        (br.kids || []).forEach(function (k) { ul.appendChild(el("li", null, k)); });
        d.appendChild(ul); st.appendChild(d);
      });
    } else if (state.box === "bank") {
      st.appendChild(el("h3", null, "أسئلة وبنك الأسئلة"));
      var open = lc.open || {};
      Object.keys(open).forEach(function (g) {
        (open[g] || []).forEach(function (it) {
          var q = el("div", "g8-q");
          var m = /^\(([^)]+)\)\s*/.exec(it.q || "");
          if (m) q.appendChild(el("span", "lvl", m[1]));
          q.appendChild(document.createTextNode(m ? it.q.slice(m[0].length) : it.q));
          var rb = el("button", "g8-reveal", "أظهر الإجابة النموذجية"); rb.type = "button";
          var ans = el("div", "g8-ans", it.a || "");
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
          q.appendChild(document.createElement("br")); q.appendChild(rb); q.appendChild(ans);
          st.appendChild(q);
        });
      });
    }
    return st;
  }

  /* اعتراض ضغط الشريط قبل معالج الإطار القديم: المادة تفتح أصلية هنا،
     والعلوم تغلقها وترجع محتوى المختبر. */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".ds-subj");
    if (!btn) return;
    var label = (btn.querySelector("b") || {}).textContent || "";
    if (SUBJ[label]) { e.preventDefault(); e.stopPropagation(); openSubject(label, btn); }
    else if (label === "العلوم") { if (panel) closeNative(); }
    else if (label) { e.preventDefault(); e.stopPropagation(); openSoon(label, btn); }
  }, true);
})();
