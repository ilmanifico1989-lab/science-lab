/* مواد الصف الثامن داخل مختبر العلوم بنفس هيكلة دروس العلوم حرفيًا:
   نفس الأصناف (lab-hero/lab-lesson/lab-mcard/lab-act-btn/lab-viewer/
   lab-summary/lab-tree) حتى يرثها تنسيق المختبر نفسه، بلا شريط منفصل
   ولا «رجوع للمختبر» ولا انتقال ولا رابط خارجي. البيانات في grade8/،
   والوسائط الثقيلة في مستودع Pages المنفصل بحساب عبدالله (قراره
   2026-12-17) حتى لا يتجاوز المختبر حد الحجم. */
(function () {
  "use strict";
  /* إغلاق تنزيل الفيديو الظاهر للطالب في مشغلات المختبر كلها
     (علوم ومواد ثامن): بلا زر تنزيل، بلا صورة داخل صورة،
     وبلا قائمة زر أيمن/ضغط مطول على الفيديو */
  function lockVideo(v) {
    if (!v || v.dataset.g8Locked) return;
    v.dataset.g8Locked = "1";
    try { v.setAttribute("controlsList", "nodownload"); } catch (e) {}
    try { v.disablePictureInPicture = true; } catch (e) {}
    v.setAttribute("disablepictureinpicture", "");
    v.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  }
  function lockAllVideos(root) {
    (root || document).querySelectorAll("video").forEach(lockVideo);
  }
  if (document.readyState !== "loading") lockAllVideos();
  document.addEventListener("DOMContentLoaded", function () { lockAllVideos(); });
  new MutationObserver(function () { lockAllVideos(); })
    .observe(document.documentElement, { childList: true, subtree: true });
  var MEDIA_BASE = (window.GRADE8_MEDIA_BASE ||
    "https://ilmanifico1989-lab.github.io/science-lab-grade8-media/").replace(/\/?$/, "/");
  /* فيديوهات التاريخ المعدلة 2026-12-20 في حزمة ثانية خاصة بها
     (الحزمة العامة ممتلئة)؛ غير المعدلة تبقى من الحزمة العامة. */
  var HISTORY_MEDIA_BASE = "https://ilmanifico1989-lab.github.io/science-lab-history8-media/history8/";
  /* فيديوات حاسوب ثامن 15 درسًا في حزمة وسائط العلوم (الحزمة العامة ممتلئة) */
  var COMPUTER_MEDIA_BASE = "https://ilmanifico1989-lab.github.io/science-lab-science8-media/grade8/computer8-videos/";
  var HISTORY_REVISED = {"1-1":1,"1-2":1,"1-3":1,"1-4":1,"2-1":1,"2-2":1,"2-3":1,"2-4":1,"2-5":1,"2-6":1,"3-1":1,"3-2":1,"3-3":1,"3-4":1,"3-5":1,"4-1":1,"4-1b":1,"4-2":1,"4-2b":1,"4-3":1,"4-3b":1,"5-1":1,"5-2":1,"5-3":1,"5-4":1,"6-1":1,"6-2":1,"answers-door1-a":1,"answers-door1-b":1,"answers-door2-a":1,"answers-door2-b":1,"answers-door3-a":1,"answers-door3-b":1,"answers-door4":1,"6-3":1,"7-1":1,"7-2":1,"answers-door6":1,"answers-door7":1};
  var SLIDES = {"1-1":10,"1-2":15,"1-3":15,"1-4":15,"1-5":14,"2-1":11,"2-2":10,"2-3":15,"2-4":14,"2-5":11,"2-6":13,"2-7":14,"2-8":10,"2-9":12,"2-10":12,"2-11":12,"2-12":14,"2-13":13,"2-14":12,"3-1":11,"3-2":13,"4-1":14,"4-2":11,"4-3":10,"4-4":14,"4-5":12,"4-6":15,"4-7":15,"4-8":12,"5-1":11,"5-2":14,"5-3":15,"5-4":14,"5-5":11,"6-1":14,"6-2":15,"6-3":15,"6-4":13,"6-5":14,"7-1":15,"7-2":15,"7-3":14,"7-4":14,"7-5":14,"7-6":14,"7-7":15,"7-8":14};
  /* شرائح عربي ثامن: تُملأ عند دمج عروض NotebookLM (باب-درس: عدد الشرائح)،
     والملفات في grade8/arabic8-slides/باب-درس/NN.jpg بمستودع الوسائط.
     يمكن حقنها أيضًا من ملف بيانات عبر window.__AR8_SLIDES. */
  var AR_SLIDES = {"1-1":18,"1-2":9,"1-3":10,"1-4":16,"1-5":15,"1-6":12,"1-7":10,"1-8":15,"2-1":14,"2-2":13,"2-3":12,"2-4":14,"3-1":16,"3-2":13,"3-3":13,"3-4":14,"3-5":15,"5-1":16,"5-2":13,"5-3":13,"5-4":14,"5-5":16,"5-6":15,"5-7":15,"6-1":17,"6-2":14,"6-3":15,"6-4":13,"7-1":14,"7-2":15,"7-3":13,"7-4":14,"7-5":12};
  /* شرائح إسلامية ثامن 22/22 (184 شريحة؛ درس الصلاة 3-1 بعرضيه متتابعين 16) */
  var IS_SLIDES = {"1-1": 8, "2-1": 8, "2-2": 8, "2-3": 8, "3-1": 16, "3-2": 8, "3-3": 8, "4-1": 8, "4-2": 8, "4-3": 8, "5-1": 8, "5-2": 8, "6-1": 8, "7-1": 8, "7-2": 8, "8-1": 8, "8-2": 8, "9-1": 8, "9-2": 8, "9-3": 8, "10-1": 8, "10-2": 8};
  var ORD = ["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن"];
  var SUBJ = {
    "الرياضيات": { c: "#12808a", terms: function () { return [window.__MATH8_TERM1, window.__MATH8_TERM2]; },
      lc: function () { return window.__MATH8_LC; }, x: function () { return window.__MATH8_X; },
      lcKey: function (k) { return "m8|math|" + k; }, media: true, videoDir: "math8-videos", videoDir2: "math8-videos-book",
      slidesDir: "math8-slides", slides: function (x) { return { id: x.id, n: SLIDES[x.id] || 0 }; } },
    "اللغة العربية": { c: "#177f7a", terms: function () { return [window.__AR8_TERM1, window.__AR8_TERM2]; },
      lc: function () { return window.__AR8_LC; }, x: function () { return window.__AR8_X; },
      lcKey: function (k) { return "m8|ar|" + k; }, media: false, videoDir: "arabic8-videos",
      slidesDir: "arabic8-slides",
      slides: function (x, door, lesson) { var id = door + "-" + lesson;
        var counts = window.__AR8_SLIDES || AR_SLIDES; return { id: id, n: counts[id] || 0 }; },
      hasVideo: function () { return true; } },
    "اللغة الإنجليزية": { c: "#1d8a80", terms: function () { return [window.__EN8_TERM1, window.__EN8_TERM2]; },
      lc: function () { return window.__EN8_LC; }, x: function () { return window.__EN8_X; },
      lcKey: function (k) { return k; }, media: false, videoDir: "english8-videos",
      slidesDir: "english8-slides",
      slides: function (x, door, lesson) { var id = door + "-" + lesson;
        return { id: id, n: (window.__EN8_SLIDES || {})[id] || 0 }; },
      hasVideo: function () { return true; } },
    "التربية الإسلامية": { c: "#1d9e6c", terms: function () { return [window.__IS8_TERM1, window.__IS8_TERM2]; },
      lc: function () { return window.__IS8_LC; }, x: function () { return window.__IS8_X || {}; },
      lcKey: function (k) { return k; }, media: false, videoDir: "islamic8-videos",
      slidesDir: "islamic8-slides",
      slides: function (x, door, lesson) { var id = door + "-" + lesson;
        return { id: id, n: (window.__IS8_SLIDES || IS_SLIDES)[id] || 0 }; },
      hasVideo: function () { return true; },
      videoId: function (door, lesson) { return (door + 1 + (door > 5 ? 1 : 0)) + "-" + lesson; } },
    "القرآن الكريم": { c: "#0f766e", terms: function () { return [window.__QR8_TERM1, window.__QR8_TERM2]; },
      lc: function () { return window.__QR8_LC; }, x: function () { return window.__QR8_X || {}; },
      lcKey: function (k) { return k; }, media: false, videoDir: "quran8-videos",
      slidesDir: "quran8-slides",
      slides: function (x, door, lesson) { var id = door + "-" + lesson;
        return { id: id, n: 8 }; },
      hasVideo: function () { return false; } },
    /* الحاسوب: 16 درسًا بقرار عبدالله (15 درس التقسيم + الأمن
       السيبراني): 7 فصلًا أول و9 ثانيًا، والأمن السيبراني باب خامس
       تنظيمي. فيديوات الدروس 1-15 من Drive، والأمن السيبراني بلا فيديو،
       فيظهر «قيد الإعداد» بصدق. نشاط كل درس محاكاته العملية في act. */
    "الحاسوب": { c: "#2f6bf0", terms: function () { return [window.__C8_TERM1, window.__C8_TERM2]; },
      lc: function () { return window.__C8_LC; }, x: function () { return window.__C8_X || {}; },
      lcKey: function (k) { return k; }, media: false, videoDir: "computer8-videos",
      slidesDir: "computer8-slides",
      slides: function (x, door, lesson) { var id = door + "-" + lesson;
        return { id: id, n: (window.__C8_SLIDES || {})[id] || 0 }; },
      hasVideo: function () { return true; } },
    /* الجغرافيا: 26 درسًا في 8 أبواب، فيديو لكل درس وبطاقة إجابات
       أسئلة الباب تحت آخر درس فيه (lc.answers)، شرح التحضير تحت
       كل درس، وشرائح صفر حتى تصل العروض فيظهر «قيد الإعداد». */
    "الجغرافيا": { c: "#3d8b37", terms: function () { return [window.__GE8_TERM1, window.__GE8_TERM2]; },
      lc: function () { return window.__GE8_LC; }, x: function () { return window.__GE8_X || {}; },
      lcKey: function (k) { return k; }, media: false, videoDir: "geography8-videos",
      slidesDir: "geography8-slides",
      slides: function (x, door, lesson) { var id = door + "-" + lesson; return { id: id, n: (window.__GE8_SLIDES || {})[id] || 0 }; },
      hasVideo: function () { return true; } },
    /* التاريخ: 27 درسًا في 7 أبواب شاملًا الباب الخامس «أهم الدول
       الإسلامية» في موضعه بين الرابع والسادس بقرار عبدالله، يُخفى
       لو ثبت إلغاؤه. فيديو لكل درس وبطاقة إجابات الباب تحت آخر درس. */
    "التاريخ": { c: "#a86a2c", terms: function () { return [window.__HI8_TERM1, window.__HI8_TERM2]; },
      lc: function () { return window.__HI8_LC; }, x: function () { return window.__HI8_X || {}; },
      lcKey: function (k) { return k; }, media: false, videoDir: "history8-videos",
      slidesDir: "history8-slides",
      slides: function (x, door, lesson) { var id = door + "-" + lesson;
        return { id: id, n: (window.__HI8_SLIDES || {})[id] || 0 }; },
      hasVideo: function () { return true; },
      /* دروس الباب الرابع 16-18 المعدلة جزآن لكل درس: بطاقة لكل جزء
         تحت الدرس نفسه (كبطاقات العلوم المتعددة وبطاقات إجابات
         الباب)، والجزء الأول في مسار الدرس الأصلي 4-N.mp4 والثاني
         إضافة 4-Nb.mp4. باقي الدروس بطاقة فيديو واحدة كما هي. */
      videoParts: {
        "4-1": [{ file: "4-1", label: "فيديو تعليمي (الجزء الأول)" },
                { file: "4-1b", label: "فيديو تعليمي (الجزء الثاني)" }],
        "4-2": [{ file: "4-2", label: "فيديو تعليمي (الجزء الأول)" },
                { file: "4-2b", label: "فيديو تعليمي (الجزء الثاني)" }],
        "4-3": [{ file: "4-3", label: "فيديو تعليمي (الجزء الأول)" },
                { file: "4-3b", label: "فيديو تعليمي (الجزء الثاني)" }]
      } }
  };
  var panel = null, hiddenCols = null, state = null;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function ico(p) { return '<svg class="ui-ic mono" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; }
  var ICONS = {
    slides: ico('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v3M8 21h8M7 13l3-3 2.5 2L16 8"/>'),
    video: ico('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>'),
    act: ico('<path d="M9 3h6M10 3v6l-5 9.2A2 2 0 0 0 6.8 21h10.4a2 2 0 0 0 1.8-2.8L14 9V3"/><path d="M7.5 15h9"/>'),
    ex: ico('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    summary: ico('<path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h5"/>'),
    map: ico('<circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8.5 7.5 10.5 15M15.5 7.5 13.5 15M9 6h6"/>'),
    sol: ico('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M8 7h8M8 11h5"/>'),
    bank: ico('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5A2.5 2.5 0 1 1 12 12v1.5M12 17h.01"/>'),
    practical: ico('<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z"/>'),
    game: ico('<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 12v3M6.5 13.5h3M16 12h.01M18 15h.01"/>'),
    review: ico('<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/>'),
    test: ico('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
    target: ico('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>'),
    book: ico('<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>')
  };
  function thumb(kind) {
    var g = { act: ["#10b8a6", "#2f6bf0"], slides: ["#ff6a5b", "#ffb020"], video: ["#7b5cff", "#2f6bf0"] }[kind];
    var inner = {
      act: '<path d="M52 12h16M55 12v16L44 52a5 5 0 0 0 4.4 7.4h23.2A5 5 0 0 0 76 52L65 28V12" fill="#fff" fill-opacity=".92" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M47.5 46h25l4 7a4 4 0 0 1-3.5 6H47a4 4 0 0 1-3.5-6z" fill="#7b5cff"/>',
      slides: '<rect x="28" y="14" width="64" height="42" rx="6" fill="#fff" fill-opacity=".94"/><path d="M36 46l14-14 10 9 12-13 12 18z" fill="#ff8a5b"/><circle cx="80" cy="24" r="5" fill="#ffb020"/><path d="M60 56v6M46 64h28" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
      video: '<circle cx="60" cy="35" r="21" fill="#fff" fill-opacity=".94"/><path d="M53 25l16 10-16 10z" fill="#7b5cff"/>'
    }[kind];
    return '<svg class="ui-th" viewBox="0 0 120 70" aria-hidden="true"><defs><linearGradient id="g8' + kind +
      '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + g[0] + '"/><stop offset="1" stop-color="' + g[1] +
      '"/></linearGradient></defs><rect width="120" height="70" fill="url(#g8' + kind + ')"/>' +
      '<circle cx="104" cy="10" r="22" fill="#fff" opacity=".12"/><circle cx="14" cy="64" r="20" fill="#fff" opacity=".1"/>' +
      inner + "</svg>";
  }
  function closeNative() {
    document.documentElement.classList.remove("g8-open","g8-tool");
    if (panel) { panel.remove(); panel = null; }
    if (hiddenCols) { hiddenCols.style.display = ""; hiddenCols = null; }
    state = null;
    document.querySelectorAll(".tiles button").forEach(function (b) {
      if (b.textContent.trim() === "أدوات تحضير الدرس") b.style.display = "";
    });
    document.querySelectorAll(".ds-subj").forEach(function (b) { b.classList.remove("cur"); });
    var sci = document.querySelector(".ds-subj b");
    document.querySelectorAll(".ds-subj").forEach(function (b) { if (b.querySelector("b").textContent === "العلوم") b.classList.add("cur"); });
  }
  function mount(label, btn, soon) {
    closeNative();
    document.documentElement.classList.add("g8-open");
    state = { label: label, s: SUBJ[label] || null, soon: !!soon, term: 0,
      door: null, lesson: null, view: null, slide: 0, zoom: 1, tree: false, openDoor: null, tools: null };
    panel = el("section", "g8-panel");
    panel.setAttribute("aria-label", label + " — الصف الثامن");
    var c = btn ? getComputedStyle(btn).getPropertyValue("--sc").trim() : "";
    panel.style.setProperty("--g8c", c || "#0e7c86");
    var strip = document.querySelector(".ds-strip");
    if (strip) strip.insertAdjacentElement("afterend", panel);
    else document.body.appendChild(panel);
    var cols = panel.parentElement.querySelector(".lab-cols");
    if (cols) { cols.style.display = "none"; hiddenCols = cols; }
    document.querySelectorAll(".ds-subj").forEach(function (b) { b.classList.remove("cur"); });
    if (btn) btn.classList.add("cur");
    render(); window.scrollTo(0, 0);
    if (btn && btn.scrollIntoView) setTimeout(function(){
      btn.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}); }, 60);
  }
  /* توحيد واجهة المواد على واجهة العلوم (ملاحظة عبدالله 2026-12-18):
     خاناتا الفصلين فوق في البطل نفسه زي رقائق العلوم، وملخص أعداد
     حقيقي تحت البطل: دروس وأبواب وفيديوهات وعروض هذا الفصل. */
  /* تقدم الطالب الفعلي في مواد الثامن (ملاحظة عبدالله 2026-12-18):
     يُحفظ عند الطالب آخر درس بدأه والدروس التي بدأها، زي بطاقة
     «الدرس التالي لك» في العلوم، بلا أعداد مخترعة. */
  function progStore() {
    try { return JSON.parse(localStorage.getItem("g8-progress.v1") || "{}") || {}; }
    catch (e) { return {}; }
  }
  function termLessons() {
    var out = [];
    if (state.soon || !state.s) return out;
    (state.s.terms()[state.term] || []).forEach(function (d) {
      d.lessons.forEach(function (l, li) {
        out.push({ door: d, lesson: li, title: l,
          key: (state.term + 1) + ":" + d.n + "." + (li + 1) });
      });
    });
    return out;
  }
  function progInfo() {
    var lessons = termLessons();
    var rec = ((progStore()[state.label] || {})[state.term]) || {};
    var started = (rec.started || []).filter(function (k) {
      return lessons.some(function (l) { return l.key === k; });
    });
    var last = lessons.filter(function (l) { return l.key === rec.last; })[0] || null;
    var done = (rec.done || []).filter(function (k) {
      return lessons.some(function (l) { return l.key === k; });
    });
    var pct = lessons.length ? Math.round(done.length / lessons.length * 100) : 0;
    var firstUndone = lessons.filter(function (l) { return done.indexOf(l.key) < 0; })[0] || null;
    var resume = last && done.indexOf(last.key) < 0 ? last : firstUndone;
    return { lessons: lessons, started: started, done: done, last: last, pct: pct,
      next: resume || lessons[0] || null };
  }
  function markStarted() {
    if (!state.s || !state.door) return;
    try {
      var all = progStore();
      var subj = all[state.label] || (all[state.label] = {});
      var rec = subj[state.term] || (subj[state.term] = { started: [], last: null });
      var k = lessonKey();
      if (rec.started.indexOf(k) < 0) rec.started.push(k);
      rec.last = k;
      localStorage.setItem("g8-progress.v1", JSON.stringify(all));
    } catch (e) {}
  }

  /* إكمال الدرس بمعيار عبدالله 2026-12-18: يجاوب أسئلة/اختبار الدرس
     ويدير نشاطاته. العربية نشاطاتها اختيار من متعدد تُقاس صحتها
     فعليًا، والرياضيات وبنك الأسئلة إجابات مفتوحة فيقيسها تأكيد
     الطالب «جاوبتها صح بنفسي» بعد إظهار الإجابة، والإنجليزية بلا
     نشاطات ولا بنك بعد فلا إكمال يُقاس فيها حتى الآن. */
  function recMutate(fn) {
    try {
      var all = progStore();
      var subj = all[state.label] || (all[state.label] = {});
      var rec = subj[state.term] || (subj[state.term] = { started: [], last: null });
      fn(rec);
      localStorage.setItem("g8-progress.v1", JSON.stringify(all));
      return rec;
    } catch (e) { return {}; }
  }
  function bankCount(lc) {
    var n = 0, open = (lc && lc.open) || {};
    Object.keys(open).forEach(function (g) { n += (open[g] || []).length; });
    return n;
  }
  function lessonDoneCheck(lc, x) {
    var actN = ((x && x.activity && x.activity.items) || []).length;
    var bankN = 0; try { bankN = qbItems().length; } catch (e) {} if (!bankN) bankN = bankCount(lc);
    var rec = ((progStore()[state.label] || {})[state.term]) || {};
    var k = lessonKey();
    var actDone = ((rec.act || {})[k] || []).length;
    var bankDone = ((rec.bank || {})[k] || []).length;
    var measurable = bankN > 0;
    /* معيار عبدالله: 80% صحيحة من نشاطات الدرس وأسئلته معًا،
       وبشرط خوض النوعين، فيُؤشَّر مكتملًا ومؤهلًا للدرس التالي. */
    var total = actN + bankN, correct = actDone + bankDone;
    var pct = total ? Math.round(correct / total * 100) : 0;
    var complete = measurable && bankDone > 0 && (actN === 0 || actDone > 0) && correct / total >= 0.8;
    recMutate(function (r) {
      r.done = r.done || [];
      var at = r.done.indexOf(k);
      if (complete && at < 0) r.done.push(k);
      if (!complete && at >= 0) r.done.splice(at, 1);
    });
    return { actN: actN, bankN: bankN, actDone: actDone, bankDone: bankDone,
      measurable: measurable, complete: complete, pct: pct };
  }
  function markItem(kind, idx, on) {
    recMutate(function (r) {
      r[kind] = r[kind] || {};
      var arr = r[kind][lessonKey()] || (r[kind][lessonKey()] = []);
      var at = arr.indexOf(idx);
      if (on && at < 0) arr.push(idx);
      if (!on && at >= 0) arr.splice(at, 1);
    });
  }
  function itemDone(kind, idx) {
    var rec = ((progStore()[state.label] || {})[state.term]) || {};
    return (((rec[kind] || {})[lessonKey()]) || []).indexOf(idx) >= 0;
  }
  function selfCheckBtn(kind, idx, lc, x, banner) {
    var b = el("button", "lab-btn g8-selfcheck", ""); b.type = "button";
    function paint() {
      var on = itemDone(kind, idx);
      b.textContent = on ? "✓ جاوبتها صح بنفسي" : "جاوبتها صح بنفسي؟";
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("on", on);
    }
    b.addEventListener("click", function () {
      markItem(kind, idx, !itemDone(kind, idx)); paint();
      if (banner) banner();
    });
    paint();
    return b;
  }
  function doneBanner(lc, x) {
    var box = el("div", "g8-done-banner");
    function paint() {
      var c = lessonDoneCheck(lc, x);
      box.textContent = !c.measurable ?
        (c.actN > 0 ? "إكمال هذا الدرس لا يُقاس بعد: لا أسئلة تقويم فيه حتى الآن." :
          c.bankN > 0 ? "إكمال هذا الدرس لا يُقاس بعد: لا نشاطات فيه حتى الآن." :
          "إكمال هذا الدرس لا يُقاس بعد: لا نشاطات ولا أسئلة تقويم فيه حتى الآن.") :
        c.complete ? "أحسنت، ما شاء الله — أكملت الدرس بنسبة " + c.pct + "%، أنت مؤهل للانتقال إلى الدرس التالي." :
        "لإكمال الدرس يلزم 80% صحيحة: نشاطات " + c.actDone + " من " + c.actN +
        " • أسئلة " + c.bankDone + " من " + c.bankN + " • نسبتك الآن " + c.pct + "%.";
      box.classList.toggle("complete", c.complete);
    }
    paint();
    box._paint = paint;
    return box;
  }
  function hero() {
    /* نفس بنية بطل العلوم حرفيًا (ملاحظة عبدالله 2026-12-18:
       الإضافة مش نفس العلوم، غيرت الشكل): section.hd-hero فيه
       div(ترحيب واسم ورقائق) وبطاقة div.hd-resume، بلا أيقونات
       ولا نصوص زائدة. */
    var h = el("section", "hd-hero g8-hero");
    var info0 = progInfo();
    var t = el("div");
    t.appendChild(el("small", null, "مرحبًا بك في"));
    t.appendChild(el("h1", null, state.label));
    var chips = el("div", "hd-chips");
    var grade = el("button", "hd-chip on", "الصف الثامن"); grade.type = "button";
    chips.appendChild(grade);
    var bar = el("div", "g8-sem");
    bar.setAttribute("role", "tablist"); bar.setAttribute("aria-label", "الفصل الدراسي");
    ["الفصل الأول", "الفصل الثاني"].forEach(function (t2, i) {
      var b = el("button", "hd-chip" + (i === state.term ? " on" : ""), t2); b.type = "button";
      b.setAttribute("role", "tab"); b.setAttribute("aria-selected", i === state.term ? "true" : "false");
      b.setAttribute("aria-label", i === 0 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني");
      b.addEventListener("click", function () {
        state.term = i; state.door = null; state.lesson = null; state.view = null; state.tools = null; render();
      });
      bar.appendChild(b);
    });
    chips.appendChild(bar);
    t.appendChild(chips);
    h.appendChild(t);
    if (!state.soon && state.s && !state.door && info0.next) {
      var nx = el("div", "hd-resume");
      nx.appendChild(el("small", null, "الدرس التالي لك"));
      nx.appendChild(el("b", null, "الدرس (" + (info0.next.lesson + 1) + "): " + info0.next.title));
      var track = el("div", "hd-bar");
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-valuenow", String(info0.pct));
      track.setAttribute("aria-valuemin", "0"); track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-label", "تقدمك في الفصل " + info0.pct + " بالمئة");
      var fill = el("i"); fill.style.width = info0.pct + "%";
      track.appendChild(fill); nx.appendChild(track);
      nx.appendChild(el("small", null,
        "أنجزت " + info0.done.length + " من " + info0.lessons.length + " دروس"));
      var fresh = !info0.started.length && !info0.done.length;
      var go = el("button", "hd-go", fresh ? "ابدأ الدرس الأول" : "ابدأ الدرس"); go.type = "button";
      go.addEventListener("click", function () {
        state.door = info0.next.door; state.lesson = info0.next.lesson;
        state.view = null; state.openDoor = info0.next.door.n; render(); window.scrollTo(0, 0);
      });
      nx.appendChild(go); h.appendChild(nx);
    }
    return h;
  }
  function statsBar() {
    var wrap = el("div", "hd-stats g8-stats");
    var items;
    if (state.soon || !state.s) {
      items = [["قيد التجهيز", "دروس " + (state.term === 0 ? "الفصل الأول" : "الفصل الثاني")],
        ["داخل المختبر", "بنفس هيكلة العلوم"]];
    } else {
      var doors = state.s.terms()[state.term] || [];
      var lessons = 0, videos = 0, slides = 0, acts = 0;
      doors.forEach(function (d) {
        d.lessons.forEach(function (l, li) {
          lessons++;
          var x = state.s.x()[((state.term + 1) + ":" + d.n + "." + (li + 1))] || {};
          if (state.s.media ? x.id : (state.s.hasVideo && state.s.hasVideo(d.n, li + 1))) videos++;
          if (state.s.slides(x, d.n, li + 1).n > 0) slides++;
          if (x.activity && (x.activity.items || []).length) acts++;
        });
      });
      items = [[lessons, "درسًا في هذا الفصل", "book"], [videos, "فيديو تعليمي", "video"],
        [acts, "نشاط تفاعلي", "act"], [progInfo().pct + "%", "تقدمك في الفصل", "bank"],
        [doors.length, "أبواب في هذا الفصل", "map"], [slides, "عرض تقديمي", "slides"]];
    }
    items.forEach(function (it) {
      var st = el("div", "hd-stat");
      if (it[2] && ICONS[it[2]]) { var ic = el("span", "g8-stat-ic"); ic.innerHTML = ICONS[it[2]]; st.appendChild(ic); }
      st.appendChild(el("b", null, String(it[0])));
      st.appendChild(el("span", null, it[1]));
      if (it[1] === "تقدمك في الفصل") {
        st.classList.add("g8-stat-progress");
        var inf = progInfo();
        var tr = el("div", "g8-bar g8-bar-light"); var fl = el("i");
        fl.style.width = inf.pct + "%";
        tr.appendChild(fl); st.appendChild(tr);
        st.appendChild(el("small", "g8-stat-note",
          "أنجزت " + inf.done.length + " من " + inf.lessons.length + " دروس"));
      }
      wrap.appendChild(st);
    });
    return wrap;
  }
  /* أدوات تحضير الدرس لباقي مواد ثامن بآلية العلوم نفسها
     (ملاحظة عبدالله 2026-12-21): صفحة كاملة بتبويبات العلوم
     السبعة — الأهداف، التمهيد، الخطة الدراسية، تقسيم الدروس،
     الدرجات، الأسئلة والأجوبة، الاختبارات — من بيانات المادة
     الفعلية وبنك أسئلتها، لا زرًا ميتًا ولا صفحة علوم. */
  var QBKEY = { "الرياضيات": "math", "اللغة العربية": "arabic",
    "اللغة الإنجليزية": "english", "التربية الإسلامية": "islamic",
    "القرآن الكريم": "quran", "الحاسوب": "computer",
    "الجغرافيا": "geography", "التاريخ": "history" };
  /* عبدالله 2026-12-21: الأدوات بلا أهداف/تمهيد/أسئلة وأجوبة —
     الأهداف والتمهيد داخل الدرس فقط ويبقيان في طباعة التحضير */
  var TOOL_TABS = [
    ["plan", "الخطة الدراسية", "الخطة الدراسية والتوزيع الزمني وطباعة التحضير."],
    ["split", "تقسيم الدروس", "تقسيم الدروس كاملًا على الأبواب والفصلين."],
    ["grades", "الدرجات", "توزيع الدرجات ومعايير التقييم."],
    ["exams", "الاختبارات", "تحضير الاختبارات وطباعتها بالنموذج."]
  ];

  /* خانة تحضير المعلم داخل كل درس (قرار عبدالله 2026-12-21):
     أربع خانات منفصلة — أهداف / تمهيد / عرض (ما يكتبه الطالب في
     الكراسة) / تقويم — كل خانة تُعدَّل وحدها ويُحفظ تعديلها في
     جهاز المعلم (localStorage) مع زر استعادة الأصل، والأصل نفسه
     من بيانات الدرس لا يُمس. نفس الآلية لعلوم ثامن أسفل الملف. */
  var PREP_BOXES = [["goals", "أهداف الدرس"], ["intro", "مقدمة / تمهيد"],
    ["show", "عرض الدرس"], ["eval", "التقويم"]];
  function prepEdits() {
    try { return JSON.parse(localStorage.getItem("g8-prep-edit.v1") || "{}") || {}; }
    catch (e) { return {}; }
  }
  function prepGet(label, key, box) {
    var v = prepEdits()[label + "|" + key + "|" + box];
    return typeof v === "string" ? v : null;
  }
  function prepSet(label, key, box, text) {
    try {
      var all = prepEdits(), k = label + "|" + key + "|" + box;
      if (text == null) delete all[k]; else all[k] = text;
      localStorage.setItem("g8-prep-edit.v1", JSON.stringify(all));
    } catch (e) {}
  }
  function prepSections(lc) {
    return (lc.prep && (lc.prep.sections || []).length) ?
      lc.prep.sections : (lc.sections || []);
  }
  function prepEvalQs(lc, label, term, door, lesson) {
    /* التقويم لا يتجاوز ثلاثة أسئلة (عبدالله 2026-12-21) */
    var qs = (lc.evalQs || []).slice(0, 3);
    if (!qs.length) Object.keys(lc.open || {}).forEach(function (g) {
      var it = (lc.open[g] || [])[0];
      if (it && it.q && qs.length < 3) qs.push(it.q);
    });
    if (!qs.length) {
      try {
        if (window.__QB8_UI && QBKEY[label])
          qs = window.__QB8_UI.bank(QBKEY[label]).filter(function (it) {
            return it._term === term + 1 && it._doorNum === door &&
              it._lessonNum === lesson + 1;
          }).slice(0, 3).map(function (it) { return it.q; });
      } catch (e) {}
    }
    return qs.slice(0, 3);
  }
  function prepOrig(lc, box, evalQs) {
    if (box === "goals") return (lc.goals || []).slice(0, 3).join("\n");
    if (box === "intro")
      return Array.isArray(lc.intro) ? lc.intro.slice(0, 2).join("\n") : (lc.intro || "");
    if (box === "show") {
      /* العرض معتدل (عبدالله 2026-12-21): أهم ما يكتبه الطالب،
         لا عناوين فقط ولا كل كلام الكتاب */
      var lines = window.__prepShowLines ?
        window.__prepShowLines(lc.summary, prepSections(lc)) :
        (lc.summary || []).slice(0, 6);
      return lines.map(function (x) { return x.indexOf("## ") === 0 ? x.slice(3) : "- " + x; }).join("\n");
    }
    return (evalQs || []).map(function (q, i) { return (i + 1) + ". " + q; }).join("\n");
  }
  function prepLines(text) {
    return String(text || "").split("\n").map(function (x) { return x.trim(); })
      .filter(function (x) { return x; });
  }
  /* نص معدَّل يُعرض كما كتبه المعلم: سطر يبدأ بـ«- » نقطة، وغيره فقرة
     (وفي العرض عنوان قسم) */
  function prepTextEl(text, box) {
    var wrap = el("div"), ul = null;
    prepLines(text).forEach(function (line) {
      if (line.indexOf("- ") === 0) {
        if (!ul) {
          ul = el("ul");
          ul.style.cssText = "margin:0;padding-inline-start:20px;line-height:1.9";
          wrap.appendChild(ul);
        }
        ul.appendChild(el("li", null, line.slice(2)));
      } else {
        ul = null;
        var t = el(box === "show" ? "h4" : "p", null, line);
        t.style.cssText = box === "show" ?
          "margin:10px 0 4px;color:#1a2b45;font-size:15px" :
          "margin:4px 0;line-height:1.9";
        wrap.appendChild(t);
      }
    });
    if (!wrap.childNodes.length) wrap.appendChild(el("p", null, "فارغة."));
    return wrap;
  }
  function allLessons(termIdx) {
    var out = [];
    (state.s.terms()[termIdx] || []).forEach(function (d) {
      d.lessons.forEach(function (l, li) {
        out.push({ door: d, lesson: li, title: l,
          key: (termIdx + 1) + ":" + d.n + "." + (li + 1) });
      });
    });
    return out;
  }
  function toolLc(key) {
    return (state.s.lc() || {})[state.s.lcKey(key)] || {};
  }
  function openTools(tab) {
    if (state.soon || !state.s) { toast("هذه المادة قيد التجهيز"); return; }
    /* عبدالله 2026-12-21: أدوات التحضير من «المزيد» في كل المواد
       كما العلوم، من واجهة المادة أو من داخل الدرس */
    var cur = (state.door && state.lesson != null) ?
      (state.term + 1) + ":" + state.door.n + "." + (state.lesson + 1) : null;
    state.tools = { tab: tab || "plan",
      term: state.term, key: cur || (allLessons(state.term)[0] || {}).key };
    state.tree = false;
    render(); window.scrollTo(0, 0);
  }
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function downloadPlan(les, lc) {
    /* ملف التحضير من الخانات الأربع كما هي عند المعلم: تعديله
       المحفوظ إن وُجد، وإلا أصل الدرس — زي علوم ثامن */
    var term = state.tools ? state.tools.term : state.term;
    var key = (term + 1) + ":" + les.door.n + "." + (les.lesson + 1);
    var evalQs = prepEvalQs(lc, state.label, term, les.door.n, les.lesson);
    function boxHtml(box, title) {
      var text = prepGet(state.label, key, box);
      if (text == null) text = prepOrig(lc, box, evalQs);
      var out = "<h2>" + escHtml(title) + "</h2>", inUl = false;
      prepLines(text).forEach(function (line) {
        if (line.indexOf("- ") === 0) {
          if (!inUl) { out += "<ul>"; inUl = true; }
          out += "<li>" + escHtml(line.slice(2)) + "</li>";
        } else {
          if (inUl) { out += "</ul>"; inUl = false; }
          out += (box === "show" ? "<h3>" + escHtml(line) + "</h3>"
            : "<p>" + escHtml(line) + "</p>");
        }
      });
      if (inUl) out += "</ul>";
      if (!prepLines(text).length) out += "<p>لم تُعد بعد.</p>";
      return out;
    }
    var h = "<html dir=\"rtl\" lang=\"ar\"><head><meta charset=\"utf-8\">" +
      "<title>تحضير درس</title></head><body style=\"font-family:sans-serif\">" +
      "<h1>تحضير درس: " + escHtml(les.title) + "</h1>" +
      "<p>" + escHtml(state.label) + " — الصف الثامن — الباب " +
      escHtml(ORD[les.door.n - 1] || les.door.n) + ": " + escHtml(les.door.t) + "</p>" +
      boxHtml("goals", "أهداف الدرس") +
      boxHtml("intro", "مقدمة / تمهيد") +
      boxHtml("show", "عرض الدرس") +
      boxHtml("eval", "التقويم") +
      "</body></html>";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + h],
      { type: "application/msword" }));
    a.download = "تحضير-" + state.label + "-" + les.title + ".doc";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  /* أدوات العلوم لباقي المواد كما هي (مراجعة 2026-12-21): نموذج
     تحضير Word للمدرسة يُرفع مرة ويُحفظ في الجهاز بنفس مفاتيح
     العلوم (lab-plan.tpl/fields/ticks) فيعمل في العلوم وباقي
     المواد، معاينة وطباعة وتنزيل؛ منشئ اختبار بنموذج المدرسة
     (lab-xb2.tpl) وأسئلة المعلم الخاصة؛ خطة حصة 40 دقيقة ومؤقتها.
     الخانات الأربع المعدَّلة هي ما يدخل النموذج والطباعة. */
  function storeGet(k, def) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; }
    catch (e) { return def; }
  }
  function storeSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function b64OfBuf(buf) {
    var u8 = new Uint8Array(buf), out = "";
    for (var i = 0; i < u8.length; i += 0x8000)
      out += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(out);
  }
  function bufOfB64(b64) {
    var bin = atob(b64), u8 = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8.buffer;
  }
  function idbKv(mode, fn) {
    return new Promise(function (res) {
      try {
        var rq = indexedDB.open("lab-plan-db", 1);
        rq.onupgradeneeded = function () {
          try { rq.result.createObjectStore("kv"); } catch (e) {}
        };
        rq.onsuccess = function () {
          try { fn(rq.result.transaction("kv", mode).objectStore("kv"), res); }
          catch (e) { res(null); }
        };
        rq.onerror = function () { res(null); };
      } catch (e) { res(null); }
    });
  }
  function tplB64(kind) {
    if (kind === "exam") {
      try { return Promise.resolve(localStorage.getItem("lab-xb2.tpl")); }
      catch (e) { return Promise.resolve(null); }
    }
    var b = null;
    try { b = localStorage.getItem("lab-plan.tpl"); } catch (e) {}
    if (b) return Promise.resolve(b);
    return idbKv("readonly", function (st, res) {
      var g = st.get("tpl");
      g.onsuccess = function () { res(g.result || null); };
      g.onerror = function () { res(null); };
    });
  }
  /* نموذج تحضير المدرسة المدمج نفسه الذي تستعمله العلوم
     تلقائيًا بلا رفع (PLANBASE64)؛ المرفوع يقدَّم عليه */
  function prepB64() { return tplB64("prep"); }
  /* تعبئة نموذج تحضير المدرسة (المرفوع أو المدمج) بقيم جاهزة،
     لسابع أيضًا بنفس آلية ثامن */
  try {
    window.__LAB_PREP_HTML__ = function (vals) {
      return prepB64().then(function (b64) {
        if (b64)
          return fillDocxXml(bufOfB64(b64), vals, {}).then(docxHtml);
        var LE = window.__LAB_EXAM__;
        if (!LE || !LE.genLessonDocx) return null;
        function ls(v) {
          return String(v || "").split("\n").filter(Boolean);
        }
        var lesson = { title: vals["العنوان"] || "",
          subject: vals["المادة"] || "",
          chapterTitle: vals["الباب"] || "",
          summary: ls(vals["العرض"]), sections: [],
          openQs: ls(vals["التقويم"]), quiz: [] };
        var teacher = { goals: ls(vals["الأهداف"]),
          intro: ls(vals["التمهيد"]) };
        return LE.genLessonDocx(LE.unb64(LE.planBase64), lesson,
          teacher, vals["الصف"] || "الثامن").then(blobHtml);
      });
    };
  } catch (e) {}
  var CRC_T = null;
  function crc32(u8) {
    if (!CRC_T) {
      CRC_T = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
        CRC_T[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++)
      crc = CRC_T[(crc ^ u8[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function readZip(buf) {
    var u8 = new Uint8Array(buf), dv = new DataView(buf), out = [], off = 0;
    while (off + 30 <= u8.length && dv.getUint32(off, true) === 0x04034b50) {
      var method = dv.getUint16(off + 8, true);
      var csize = dv.getUint32(off + 18, true);
      var nlen = dv.getUint16(off + 26, true);
      var elen = dv.getUint16(off + 28, true);
      var name = new TextDecoder().decode(u8.subarray(off + 30, off + 30 + nlen));
      var start = off + 30 + nlen + elen;
      out.push({ name: name, method: method,
        data: u8.subarray(start, start + csize) });
      off = start + csize;
    }
    if (!out.length) throw new Error("ملف Word غير صالح");
    return out;
  }
  function inflateEntry(e) {
    if (e.method === 0) return Promise.resolve(e.data);
    if (e.method !== 8 || typeof DecompressionStream === "undefined")
      return Promise.reject(new Error("ضغط الملف غير مدعوم في هذا المتصفح"));
    var ds = new DecompressionStream("deflate-raw");
    return new Response(new Blob([e.data]).stream().pipeThrough(ds))
      .arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }
  function writeZip(entries) {
    var chunks = [], central = [], off = 0;
    entries.forEach(function (e) {
      var nameU8 = new TextEncoder().encode(e.name);
      var crc = crc32(e.data), size = e.data.length;
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true);
      lh.setUint16(6, 0x0800, true); lh.setUint32(14, crc, true);
      lh.setUint32(18, size, true); lh.setUint32(22, size, true);
      lh.setUint16(26, nameU8.length, true);
      chunks.push(new Uint8Array(lh.buffer), nameU8, e.data);
      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true);
      ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, size, true);
      ch.setUint32(24, size, true); ch.setUint16(28, nameU8.length, true);
      ch.setUint32(42, off, true);
      central.push(new Uint8Array(ch.buffer), nameU8);
      off += 30 + nameU8.length + size;
    });
    var csize = central.reduce(function (a, c) { return a + c.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, entries.length, true);
    end.setUint16(10, entries.length, true);
    end.setUint32(12, csize, true); end.setUint32(16, off, true);
    return new Blob(chunks.concat(central, [new Uint8Array(end.buffer)]),
      { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }
  var WNS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  function wAll(root, name) {
    return Array.prototype.slice.call(root.getElementsByTagNameNS(WNS, name));
  }
  function wText(node) {
    return wAll(node, "t").map(function (t) { return t.textContent; }).join("");
  }
  function docxParse(xml) {
    var doc = new DOMParser().parseFromString(xml, "application/xml");
    if (doc.getElementsByTagName("parsererror").length)
      throw new Error("ملف Word غير صالح");
    /* عنصر نائب مقسوم على عدة مقاطع يُدمج في أول مقطع */
    wAll(doc, "p").forEach(function (p) {
      var ts = wAll(p, "t");
      if (ts.length < 2) return;
      var full = ts.map(function (t) { return t.textContent; }).join("");
      if (full.indexOf("{{") < 0 && full.indexOf("}}") < 0) return;
      ts[0].textContent = full;
      ts[0].setAttribute("xml:space", "preserve");
      for (var i = 1; i < ts.length; i++) ts[i].textContent = "";
    });
    return doc;
  }
  function docxInfo(doc) {
    var names = [], seen = {};
    wAll(doc, "t").forEach(function (t) {
      var m, re = /\{\{([^{}]+)\}\}/g;
      while ((m = re.exec(t.textContent))) {
        var n = m[1].trim();
        if (!seen[n]) { seen[n] = 1; names.push(n); }
      }
    });
    var groups = [];
    wAll(doc, "tbl").forEach(function (tb) {
      var rows = wAll(tb, "tr").filter(function (r) {
        return r.parentNode === tb;
      });
      if (rows.length < 2) return;
      var first = wAll(rows[0], "tc").filter(function (c) {
        return c.parentNode === rows[0];
      });
      if (first.length !== 1) return;
      var labels = [];
      rows.slice(1).forEach(function (r) {
        var cells = wAll(r, "tc").filter(function (c) {
          return c.parentNode === r;
        });
        if (cells.length !== 2) return;
        var a = wText(cells[0]).trim(), b = wText(cells[1]).trim();
        var isBox = function (x) {
          return x === "☐" || x === "☑" || x === "☒" || x === "□";
        };
        if (isBox(b) && a && !isBox(a)) labels.push(a);
        else if (isBox(a) && b && !isBox(b)) labels.push(b);
      });
      if (labels.length)
        groups.push({ title: wText(first[0]).trim(), labels: labels });
    });
    return { names: names, groups: groups };
  }

  /* نموذج مدرسة بعناوين فقط بلا عناصر {{...}} (كنموذج الدرر
     البهية الفارغ): تُحقن العناصر في مواضعها من العناوين حتى
     يُعبَّأ النموذج نفسه بدل تنزيل ورقة فارغة */
  function docxLabelize(doc, values) {
    var ps = wAll(doc, "p");
    function txt(p) { return wText(p).replace(/[\u200e\u200f]/g, "").trim(); }
    function setP(p, text) {
      var ts = wAll(p, "t");
      if (!ts.length) {
        var r = doc.createElementNS(WNS, "w:r");
        var t = doc.createElementNS(WNS, "w:t");
        r.appendChild(t); p.appendChild(r); ts = [t];
      }
      ts[0].textContent = text;
      ts[0].setAttribute("xml:space", "preserve");
      for (var i = 1; i < ts.length; i++) ts[i].textContent = "";
    }
    function has(name) {
      return ps.some(function (p) { return txt(p).indexOf("{{" + name + "}}") >= 0; });
    }
    function afterLabel(re, name) {
      if (has(name)) return;
      for (var i = 0; i < ps.length; i++) {
        var m = re.exec(txt(ps[i]));
        if (m) { setP(ps[i], m[1] + " {{" + name + "}}"); return; }
      }
    }
    function underHeading(re, name) {
      if (has(name)) return;
      for (var i = 0; i < ps.length; i++) {
        if (!re.test(txt(ps[i]))) continue;
        for (var j = i + 1; j < Math.min(i + 4, ps.length); j++) {
          var t = txt(ps[j]);
          if (!t || t === "•") { setP(ps[j], "{{" + name + "}}"); return; }
          if (/^(محتوى الدرس|التقويم|التمهيد)/.test(t)) break;
        }
        var c = ps[i].cloneNode(true);
        setP(c, "{{" + name + "}}");
        ps[i].parentNode.insertBefore(c, ps[i].nextSibling);
        ps = wAll(doc, "p");
        return;
      }
    }
    if (values && values["المدرسة"] && !has("المدرسة")) {
      for (var i = 0; i < ps.length; i++) {
        if (/^مدرسة\s/.test(txt(ps[i]))) { setP(ps[i], "{{المدرسة}}"); break; }
      }
    }
    afterLabel(/^(التاريخ\s*:)/, "التاريخ");
    afterLabel(/^(الفصل\s*:)/, "الفصل");
    afterLabel(/^(عنوان الدرس\s*:)/, "العنوان");
    ps.forEach(function (p) {
      var m = /^(\d+)\s*-\s*$/.exec(txt(p));
      if (m && !has("الهدف" + m[1])) setP(p, m[1] + "- {{الهدف" + m[1] + "}}");
    });
    underHeading(/^التمهيد\s*:?\s*$/, "التمهيد");
    underHeading(/^محتوى الدرس/, "المحتوى");
    underHeading(/^التقويم\s*:?\s*$/, "التقويم");
    /* فقرات نقاط فارغة باقية تحت التقويم تُحذف حتى لا تبقى ورقة فارغة */
    var seenEval = false;
    wAll(doc, "p").forEach(function (p) {
      var t = txt(p);
      if (t.indexOf("{{التقويم}}") >= 0) { seenEval = true; return; }
      if (seenEval && (t === "•" || t === "")) {
        if (p.parentNode) p.parentNode.removeChild(p);
      }
    });
  }
  function docxFillXml(xml, values, ticks, appendLines) {
    var doc = docxParse(xml);
    docxLabelize(doc, values);
    var used = {};
    wAll(doc, "t").forEach(function (t) {
      if (t.textContent.indexOf("{{") < 0) return;
      var text = t.textContent.replace(/\{\{([^{}]+)\}\}/g, function (m, n) {
        n = n.trim(); used[n] = 1;
        return values[n] != null ? String(values[n]) : "";
      });
      var lines = text.split("\n");
      t.textContent = lines[0];
      t.setAttribute("xml:space", "preserve");
      var anchor = t;
      lines.slice(1).forEach(function (line) {
        var br = doc.createElementNS(WNS, "w:br");
        var nt = doc.createElementNS(WNS, "w:t");
        nt.setAttribute("xml:space", "preserve");
        nt.textContent = line;
        anchor.parentNode.insertBefore(br, anchor.nextSibling);
        anchor.parentNode.insertBefore(nt, br.nextSibling);
        anchor = nt;
      });
    });
    if (ticks) {
      wAll(doc, "tbl").forEach(function (tb) {
        var rows = wAll(tb, "tr").filter(function (r) {
          return r.parentNode === tb;
        });
        if (rows.length < 2) return;
        var first = wAll(rows[0], "tc").filter(function (c) {
          return c.parentNode === rows[0];
        });
        if (first.length !== 1) return;
        var title = wText(first[0]).trim();
        rows.slice(1).forEach(function (r) {
          var cells = wAll(r, "tc").filter(function (c) {
            return c.parentNode === r;
          });
          if (cells.length !== 2) return;
          var a = wText(cells[0]).trim(), b = wText(cells[1]).trim();
          var isBox = function (x) {
            return x === "☐" || x === "☑" || x === "☒" || x === "□";
          };
          var label = null, boxCell = null;
          if (isBox(b) && a) { label = a; boxCell = cells[1]; }
          else if (isBox(a) && b) { label = b; boxCell = cells[0]; }
          if (!label) return;
          var ts = wAll(boxCell, "t");
          if (ts.length) ts[0].textContent = ticks[title + "|" + label] ? "☑" : "☐";
        });
      });
    }
    if (appendLines && appendLines.length && !used["الأسئلة"] && !used["المحتوى"]) {
      var body = wAll(doc, "body")[0];
      var sect = wAll(body, "sectPr").filter(function (x) {
        return x.parentNode === body;
      })[0] || null;
      appendLines.forEach(function (line) {
        var p = doc.createElementNS(WNS, "w:p");
        var r = doc.createElementNS(WNS, "w:r");
        var t = doc.createElementNS(WNS, "w:t");
        t.setAttribute("xml:space", "preserve");
        t.textContent = line;
        r.appendChild(t); p.appendChild(r);
        body.insertBefore(p, sect);
      });
    }
    return new XMLSerializer().serializeToString(doc);
  }
  function fillDocx(buf, values, ticks, appendLines) {
    var entries = readZip(buf);
    return Promise.all(entries.map(function (e) {
      var isXml = /^word\/(document|header\d*|footer\d*)\.xml$/.test(e.name);
      if (!isXml) return inflateEntry(e).then(function (d) {
        return { name: e.name, data: d };
      });
      return inflateEntry(e).then(function (d) {
        var xml = new TextDecoder().decode(d);
        var out = docxFillXml(xml, values, ticks,
          e.name === "word/document.xml" ? appendLines : null);
        /* serializeToString يضيف إعلان XML أصلًا؛ إعلان ثانٍ
           يفسد الملف فيفتح ورقة فارغة في Word */
        var xmlOut = out.indexOf("<?xml") === 0 ? out :
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' + out;
        return { name: e.name, data: new TextEncoder().encode(xmlOut) };
      });
    })).then(writeZip);
  }
  function tplInfoOf(buf) {
    var entries = readZip(buf);
    var docE = entries.filter(function (e) {
      return e.name === "word/document.xml";
    })[0];
    if (!docE) throw new Error("الملف لا يحتوي على مستند Word صالح");
    return inflateEntry(docE).then(function (d) {
      return docxInfo(docxParse(new TextDecoder().decode(d)));
    });
  }
  function saveTemplate(kind, file, msg) {
    return file.arrayBuffer().then(function (buf) {
      return tplInfoOf(buf).then(function (info) {
        var b64 = b64OfBuf(buf);
        if (kind === "exam") {
          try { localStorage.setItem("lab-xb2.tpl", b64); }
          catch (e) { throw new Error("تعذر الحفظ على هذا الجهاز (التخزين ممتلئ)"); }
          storeSet("lab-xb2.tplinfo", { name: file.name, found: [] });
        } else {
          var okLS = true;
          try { localStorage.setItem("lab-plan.tpl", b64); }
          catch (e) {
            okLS = false;
            try { localStorage.removeItem("lab-plan.tpl"); } catch (e2) {}
          }
          return idbKv("readwrite", function (st, res) {
            var rq = st.put(b64, "tpl");
            rq.onsuccess = function () { res(true); };
            rq.onerror = function () { res(false); };
          }).then(function (okIDB) {
            if (!okLS && !okIDB)
              throw new Error("تعذر الحفظ على هذا الجهاز (التخزين ممتلئ أو غير متاح)");
            storeSet("lab-plan.tplmeta", { name: file.name, ts: Date.now() });
            return info;
          });
        }
        return info;
      });
    });
  }
  function removeTemplate(kind) {
    if (kind === "exam") {
      try { localStorage.removeItem("lab-xb2.tpl"); } catch (e) {}
      try { localStorage.removeItem("lab-xb2.tplinfo"); } catch (e) {}
    } else {
      try { localStorage.removeItem("lab-plan.tpl"); } catch (e) {}
      try { localStorage.removeItem("lab-plan.tplmeta"); } catch (e) {}
      idbKv("readwrite", function (st, res) {
        var rq = st.delete("tpl");
        rq.onsuccess = function () { res(true); };
        rq.onerror = function () { res(false); };
      });
    }
  }
  function printHtml(title, bodyHtml) {
    var old = document.getElementById("g8-print-frame");
    if (old) old.remove();
    var f = document.createElement("iframe");
    f.id = "g8-print-frame";
    f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
    document.body.appendChild(f);
    var d = f.contentWindow.document;
    d.open();
    d.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">' +
      "<title>" + escHtml(title) + "</title><style>" +
      "@page{size:A4;margin:14mm}body{font-family:sans-serif;line-height:1.9;color:#111}" +
      "h1{font-size:20px}h2{font-size:16px;margin:14px 0 4px}h3{font-size:15px;margin:10px 0 2px}" +
      "ul,ol{margin:0;padding-inline-start:22px}.meta{color:#444}" +
      "</style></head><body>" + bodyHtml + "</body></html>");
    d.close();
    setTimeout(function () {
      try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) {}
    }, 400);
  }
  function downloadBlob(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function todayStr() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); };
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear();
  }
  function boxText(les, lc, box, term) {
    var edited = prepGet(state.label, les.key, box);
    if (edited != null) return edited;
    return prepOrig(lc, box,
      prepEvalQs(lc, state.label, term, les.door.n, les.lesson));
  }
  var PREP_AUTO = ["الأهداف", "أهداف الدرس", "أهداف التعلم",
    "الأهداف التعليمية", "التمهيد", "مقدمة", "المقدمة", "المحتوى",
    "محتوى الدرس", "عناصر الدرس", "العرض", "التقويم", "المادة", "الصف"];
  function prepValues(les, lc, term) {
    var fv = storeGet("lab-plan.fields", {});
    var goals = boxText(les, lc, "goals", term);
    var intro = boxText(les, lc, "intro", term);
    var show = boxText(les, lc, "show", term);
    var evalT = boxText(les, lc, "eval", term);
    var cls = fv.sec === "free" && fv.clsFree ? fv.clsFree :
      (fv.gr || "الثامن") + (fv.sec && fv.sec !== "free" ? " شعبة " + fv.sec : "");
    var vals = {
      "الأهداف": goals, "أهداف الدرس": goals, "أهداف التعلم": goals,
      "الأهداف التعليمية": goals,
      "التمهيد": intro, "مقدمة": intro, "المقدمة": intro,
      "المحتوى": show, "محتوى الدرس": show, "عناصر الدرس": show,
      "العرض": show, "التقويم": evalT,
      "المادة": state.label, "الصف": "الثامن", "الفصل": cls,
      "العنوان": fv["t:" + state.label + "|" + les.key] != null ?
        fv["t:" + state.label + "|" + les.key] : les.title,
      "التاريخ": fv["التاريخ"] != null ? fv["التاريخ"] : todayStr(),
      "المدرسة": fv["المدرسة"] || ""
    };
    prepLines(goals).forEach(function (g, i) { vals["الهدف" + (i + 1)] = g; });
    Object.keys(fv).forEach(function (k) {
      if (vals[k] == null && k.indexOf("t:") !== 0 &&
          ["gr", "sec", "clsFree"].indexOf(k) < 0) vals[k] = fv[k];
    });
    return vals;
  }
  function prepHtml(les, lc, term) {
    var vals = prepValues(les, lc, term);
    function sec(title, text) {
      var out = "<h2>" + escHtml(title) + "</h2>", inUl = false;
      prepLines(text).forEach(function (line) {
        if (line.indexOf("- ") === 0) {
          if (!inUl) { out += "<ul>"; inUl = true; }
          out += "<li>" + escHtml(line.slice(2)) + "</li>";
        } else {
          if (inUl) { out += "</ul>"; inUl = false; }
          out += "<p>" + escHtml(line) + "</p>";
        }
      });
      if (inUl) out += "</ul>";
      return out;
    }
    return (vals["المدرسة"] ? "<p class=\"meta\">" + escHtml(vals["المدرسة"]) + "</p>" : "") +
      "<h1>تحضير درس: " + escHtml(vals["العنوان"]) + "</h1>" +
      "<p class=\"meta\">" + escHtml(state.label) + " — الصف الثامن — الفصل: " +
      escHtml(vals["الفصل"]) + " — التاريخ: " + escHtml(vals["التاريخ"]) + "</p>" +
      sec("أهداف الدرس", vals["الأهداف"]) +
      sec("مقدمة / تمهيد", vals["التمهيد"]) +
      sec("عرض الدرس", vals["المحتوى"]) +
      sec("التقويم", vals["التقويم"]);
  }
  function fieldRow(label, input) {
    var row = el("label");
    row.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px";
    var b = el("b", null, label);
    row.appendChild(b); row.appendChild(input);
    return row;
  }
  function textInput(value, placeholder) {
    var inp = document.createElement("input");
    inp.type = "text"; inp.value = value || "";
    if (placeholder) inp.placeholder = placeholder;
    inp.style.cssText = "font:inherit;padding:6px;border-radius:8px;" +
      "border:1px solid #cfd8e6;flex:1;min-width:180px";
    return inp;
  }

  /* طباعة/معاينة من بنية نموذج المدرسة نفسه بعد تعبئته،
     لا ورقة عامة فارغة */
  function fillDocxXml(buf, values, ticks) {
    var entries = readZip(buf);
    var docE = entries.filter(function (e) {
      return e.name === "word/document.xml";
    })[0];
    if (!docE) return Promise.reject(new Error("ملف Word غير صالح"));
    return inflateEntry(docE).then(function (d) {
      return docxFillXml(new TextDecoder().decode(d), values, ticks, null);
    });
  }
  function docxHtml(xml) {
    var doc = docxParse(xml);
    function kids(node, name) {
      var out = [];
      for (var c = node.firstChild; c; c = c.nextSibling)
        if (c.nodeType === 1 && c.localName === name) out.push(c);
      return out;
    }
    function para(p) {
      var out = "";
      (function walk(n) {
        for (var c = n.firstChild; c; c = c.nextSibling) {
          if (c.nodeType !== 1) continue;
          if (c.localName === "t") out += escHtml(c.textContent);
          else if (c.localName === "br") out += "<br>";
          else if (c.localName === "tab") out += " ";
          else if (c.localName !== "pPr" && c.localName !== "rPr") walk(c);
        }
      })(p);
      return "<p style=\"margin:2px 0\">" + (out || "&nbsp;") + "</p>";
    }
    function block(node) {
      var out = "";
      for (var c = node.firstChild; c; c = c.nextSibling) {
        if (c.nodeType !== 1) continue;
        if (c.localName === "p") out += para(c);
        else if (c.localName === "tbl") {
          out += "<table style=\"border-collapse:collapse;width:100%;margin:4px 0\">";
          kids(c, "tr").forEach(function (tr) {
            out += "<tr>";
            kids(tr, "tc").forEach(function (tc) {
              out += "<td style=\"border:1px solid #888;padding:4px 6px;vertical-align:top\">" +
                block(tc) + "</td>";
            });
            out += "</tr>";
          });
          out += "</table>";
        }
      }
      return out;
    }
    var body = wAll(doc, "body")[0];
    return body ? block(body) : "";
  }
  /* بلا نموذج مرفوع: تحضير باقي المواد يُولَّد بمولّد العلوم
     نفسه (xgenLessonDocx) في نموذج المدرسة المدمج، لا ورقة
     عامة — كما تنزّل العلوم تحضيرها تمامًا */
  function prepGenBlob(les, lc, term) {
    var LE = window.__LAB_EXAM__;
    if (!LE || !LE.genLessonDocx || !LE.planBase64)
      return Promise.reject(new Error("مولّد التحضير غير متاح"));
    function lines(box) {
      return prepLines(boxText(les, lc, box, term));
    }
    var lesson = {
      title: les.title, subject: state.label,
      chapterTitle: les.door ? les.door.t : "",
      summary: lines("show"), sections: [],
      openQs: lines("eval"), quiz: []
    };
    var teacher = { goals: lines("goals"), intro: lines("intro") };
    return LE.genLessonDocx(LE.unb64(LE.planBase64), lesson, teacher,
      "الثامن");
  }
  function blobHtml(blob) {
    return blob.arrayBuffer().then(function (buf) {
      var LE = window.__LAB_EXAM__;
      if (LE && LE.readZip) {
        var entries = LE.readZip(new Uint8Array(buf));
        var docE = entries.filter(function (e) {
          return e.name === "word/document.xml";
        })[0];
        if (!docE) throw new Error("ملف Word غير صالح");
        var done = function (d) {
          return docxHtml(LE.str(d).replace('encoding="UTF-8s',
            'encoding="UTF-8"'));
        };
        return docE.method === 8 ?
          LE.inflate(docE.data).then(done) : done(docE.data);
      }
      var entries2 = readZip(buf);
      var docE2 = entries2.filter(function (e) {
        return e.name === "word/document.xml";
      })[0];
      if (!docE2) throw new Error("ملف Word غير صالح");
      return inflateEntry(docE2).then(function (d) {
        return docxHtml(new TextDecoder().decode(d));
      });
    });
  }
  function prepGenHtml(les, lc, term) {
    return prepGenBlob(les, lc, term).then(blobHtml);
  }
  function templateHtml(b64, les, lc, term) {
    var ticksAll = storeGet("lab-plan.ticks", {});
    return fillDocxXml(bufOfB64(b64), prepValues(les, lc, term),
      ticksAll[state.label + "|" + les.key] || {}).then(docxHtml);
  }
  function prepTemplatePanel(les, lc, term) {
    var panelEl = el("div");
    panelEl.style.cssText = "background:#f4f8fc;border:1px solid #dbe4f0;" +
      "border-radius:10px;padding:12px;margin-top:14px";
    panelEl.appendChild(el("b", null, "نموذج تحضير المدرسة (Word)"));
    var msg = el("p", null, "");
    msg.style.cssText = "color:#4a5b73;margin:6px 0";
    var body = el("div");
    panelEl.appendChild(msg); panelEl.appendChild(body);
    function renderPanel() {
      body.innerHTML = "";
      tplB64("prep").then(function (upB64) {
        var b64 = upB64;
        body.innerHTML = "";
        var meta = storeGet("lab-plan.tplmeta", null);
        var up = el("div");
        var p1 = el("p", null, upB64 ?
          "المحفوظ: " + ((meta && meta.name) || "نموذج محفوظ") +
            " — يُستخدم في العلوم وباقي المواد، ولكل مستخدم نموذجه." :
          "نموذج تحضير المدرسة الافتراضي مدمج في التطبيق ويُستخدم " +
            "تلقائيًا في المعاينة والطباعة وتنزيل Word كما في العلوم. " +
            "ويمكنك رفع نموذج آخر بصيغة Word (.docx) فيه عناصر مثل " +
            "{{المدرسة}} و{{الأهداف}} و{{التمهيد}} و{{المحتوى}} و{{التقويم}}، " +
            "فيُملأ من خانات الدرس الأربع بتعديلاتك. النموذج مستقل عن نموذج الاختبارات.");
        p1.style.cssText = "margin:5px 0;color:#4a5b73;font-size:13px;line-height:1.8";
        up.appendChild(p1);
        var file = document.createElement("input");
        file.type = "file"; file.accept = ".docx";
        file.setAttribute("aria-label", "إدراج نموذج تحضير Word");
        file.addEventListener("change", function () {
          var f = file.files && file.files[0];
          if (!f) return;
          msg.textContent = "جارٍ حفظ نموذج التحضير...";
          saveTemplate("prep", f).then(function () {
            msg.textContent = "تم حفظ نموذج التحضير الخاص بك على هذا الجهاز.";
            renderPanel();
          }).catch(function (e) {
            msg.textContent = "تعذر حفظ النموذج: " + e.message;
          });
          file.value = "";
        });
        up.appendChild(file);
        if (upB64) {
          var rm = el("button", "lab-btn", "إزالة النموذج");
          rm.type = "button"; rm.style.marginInlineStart = "8px";
          rm.addEventListener("click", function () {
            removeTemplate("prep");
            msg.textContent = "تمت إزالة نموذج التحضير، وسيُستخدم نموذج المدرسة المدمج.";
            renderPanel();
          });
          up.appendChild(rm);
        }
        body.appendChild(up);
        var btns = el("div");
        btns.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:12px";
        var previewDiv = el("div");
        function addBtn(label, cls, fn) {
          var b = el("button", "lab-btn" + (cls ? " " + cls : ""), label);
          b.type = "button";
          b.addEventListener("click", fn);
          btns.appendChild(b);
          return b;
        }
        addBtn("معاينة", "", function () {
          previewDiv.innerHTML = "";
          var page = el("div");
          page.style.cssText = "background:#fff;border:1px solid #cfd8e6;" +
            "border-radius:8px;padding:18px;margin-top:12px;line-height:1.9";
          previewDiv.appendChild(page);
          var n = el("p", null,
            "معاينة نموذج المدرسة نفسه معبّأً بالبيانات والمحتوى.");
          n.style.cssText = "color:#4a5b73;font-size:13px";
          previewDiv.appendChild(n);
          page.textContent = "جارٍ تجهيز المعاينة...";
          (b64 ? templateHtml(b64, les, lc, term) :
            prepGenHtml(les, lc, term)).then(function (h) {
            page.innerHTML = h;
          }).catch(function (e) {
            page.textContent = "تعذر تجهيز المعاينة: " + e.message;
          });
        });
        addBtn("طباعة", "is-primary", function () {
          msg.textContent = "جارٍ تجهيز طباعة النموذج معبّأً...";
          (b64 ? templateHtml(b64, les, lc, term) :
            prepGenHtml(les, lc, term)).then(function (h) {
            printHtml("تحضير درس: " + les.title, h);
            msg.textContent = "";
          }).catch(function (e) {
            msg.textContent = "تعذر تجهيز الطباعة: " + e.message;
          });
        });
        addBtn("تنزيل Word", "", function () {
          msg.textContent = "جارٍ إنشاء ملف تحضير الدرس...";
          var ticksAll = storeGet("lab-plan.ticks", {});
          (b64 ? fillDocx(bufOfB64(b64), prepValues(les, lc, term),
            ticksAll[state.label + "|" + les.key] || {}, null) :
            prepGenBlob(les, lc, term))
            .then(function (blob) {
              downloadBlob(blob, "تحضير درس - " + les.title + " - " +
                new Date().toISOString().slice(0, 10) + ".docx");
              msg.textContent = b64 ?
                "تم تنزيل التحضير باستخدام نموذجك الخاص." :
                "تم تنزيل التحضير في نموذج المدرسة المدمج.";
            }).catch(function (e) {
              msg.textContent = "تعذر إنشاء الملف: " + e.message;
            });
        });
        body.appendChild(btns);
        body.appendChild(previewDiv);
        /* حقول اختيار بيانات التحضير ظاهرة دائمًا كما كانت:
           اسم المدرسة والتاريخ والفصل والعنوان، بلا رهنها بوجود
           نموذج مرفوع أو بعناصر داخل النموذج */
        var fv0 = storeGet("lab-plan.fields", {});
        var fieldsDiv = el("div");
        fieldsDiv.style.cssText = "background:#fff;border:1px solid #dbe4f0;" +
          "border-radius:10px;padding:12px;margin-top:12px";
        fieldsDiv.appendChild(el("b", null, "طباعة التحضير على نموذج المدرسة"));
        var hint0 = el("p", null,
          "اختر اسم المدرسة والتاريخ والفصل والتفاصيل، ثم عاين أو اطبع أو نزّل Word. " +
          "الأهداف والتمهيد من بيانات الدرس، ومحتوى الدرس والتقويم يملآن باقي الورقة.");
        hint0.style.cssText = "margin:5px 0 10px;color:#4a5b73;font-size:13px;line-height:1.8";
        fieldsDiv.appendChild(hint0);
        function setF0(k, v) {
          var all = storeGet("lab-plan.fields", {});
          all[k] = v; storeSet("lab-plan.fields", all);
        }
        var sch0 = textInput(fv0["المدرسة"],
          "اكتب اسم المدرسة مرة واحدة، يبقى محفوظًا");
        sch0.addEventListener("input", function () { setF0("المدرسة", sch0.value); });
        fieldsDiv.appendChild(fieldRow("اسم المدرسة:", sch0));
        var date0 = textInput(fv0["التاريخ"] != null ? fv0["التاريخ"] : todayStr(), "");
        date0.addEventListener("input", function () { setF0("التاريخ", date0.value); });
        fieldsDiv.appendChild(fieldRow("التاريخ:", date0));
        var clsWrap = el("div");
        clsWrap.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px";
        clsWrap.appendChild(el("b", null, "الفصل:"));
        var gr0 = document.createElement("select");
        gr0.style.cssText = "font:inherit;padding:6px;border-radius:8px;border:1px solid #cfd8e6";
        ["السابع", "الثامن", "التاسع"].forEach(function (x) {
          var o = document.createElement("option");
          o.value = x; o.textContent = x;
          if ((fv0.gr || "الثامن") === x) o.selected = true;
          gr0.appendChild(o);
        });
        gr0.addEventListener("change", function () { setF0("gr", gr0.value); });
        var sec0 = document.createElement("select");
        sec0.style.cssText = gr0.style.cssText;
        [["", "بدون شعبة"], ["أ", "شعبة أ"], ["ب", "شعبة ب"],
         ["ج", "شعبة ج"], ["د", "شعبة د"], ["free", "نص حر..."]]
          .forEach(function (x) {
            var o = document.createElement("option");
            o.value = x[0]; o.textContent = x[1];
            if ((fv0.sec || "") === x[0]) o.selected = true;
            sec0.appendChild(o);
          });
        sec0.addEventListener("change", function () {
          setF0("sec", sec0.value); renderPanel();
        });
        clsWrap.appendChild(gr0); clsWrap.appendChild(sec0);
        if (fv0.sec === "free") {
          var free0 = textInput(fv0.clsFree, "اكتب الفصل كما تريد");
          free0.addEventListener("input", function () { setF0("clsFree", free0.value); });
          clsWrap.appendChild(free0);
        }
        fieldsDiv.appendChild(clsWrap);
        var titleKey0 = "t:" + state.label + "|" + les.key;
        var title0 = textInput(fv0[titleKey0] != null ? fv0[titleKey0] : les.title, "");
        title0.addEventListener("input", function () { setF0(titleKey0, title0.value); });
        fieldsDiv.appendChild(fieldRow("العنوان:", title0));
        body.insertBefore(fieldsDiv, btns);
        if (!b64) return;
        tplInfoOf(bufOfB64(b64)).then(function (info) {
          var fv = storeGet("lab-plan.fields", {});
          function setF(k, v) {
            var all = storeGet("lab-plan.fields", {});
            all[k] = v; storeSet("lab-plan.fields", all);
          }
          info.names.forEach(function (n) {
            if (PREP_AUTO.indexOf(n) >= 0 || /^الهدف\d+$/.test(n) ||
                ["المدرسة", "التاريخ", "الفصل", "العنوان"].indexOf(n) >= 0) return;
            if (n === "الفصل") {
              var wrap = el("div");
              wrap.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px";
              wrap.appendChild(el("b", null, "الفصل:"));
              var gr = document.createElement("select");
              gr.style.cssText = "font:inherit;padding:6px;border-radius:8px;border:1px solid #cfd8e6";
              ["السابع", "الثامن", "التاسع"].forEach(function (x) {
                var o = document.createElement("option");
                o.value = x; o.textContent = x;
                if ((fv.gr || "الثامن") === x) o.selected = true;
                gr.appendChild(o);
              });
              gr.addEventListener("change", function () { setF("gr", gr.value); });
              var secSel = document.createElement("select");
              secSel.style.cssText = gr.style.cssText;
              [["", "بدون شعبة"], ["أ", "شعبة أ"], ["ب", "شعبة ب"],
               ["ج", "شعبة ج"], ["د", "شعبة د"], ["free", "نص حر..."]]
                .forEach(function (x) {
                  var o = document.createElement("option");
                  o.value = x[0]; o.textContent = x[1];
                  if ((fv.sec || "") === x[0]) o.selected = true;
                  secSel.appendChild(o);
                });
              secSel.addEventListener("change", function () {
                setF("sec", secSel.value); renderPanel();
              });
              wrap.appendChild(gr); wrap.appendChild(secSel);
              if (fv.sec === "free") {
                var free = textInput(fv.clsFree, "اكتب الفصل كما تريد");
                free.addEventListener("input", function () {
                  setF("clsFree", free.value);
                });
                wrap.appendChild(free);
              }
              fieldsDiv.appendChild(wrap);
              return;
            }
            var key = n === "العنوان" ? "t:" + state.label + "|" + les.key : n;
            var val = n === "العنوان" ?
              (fv[key] != null ? fv[key] : les.title) :
              n === "التاريخ" ?
              (fv[n] != null ? fv[n] : todayStr()) : (fv[n] || "");
            var inp = textInput(val, "");
            inp.addEventListener("input", function () { setF(key, inp.value); });
            fieldsDiv.appendChild(fieldRow(n + ":", inp));
          });
          var ticksAll = storeGet("lab-plan.ticks", {});
          var myTicks = ticksAll[state.label + "|" + les.key] || {};
          info.groups.forEach(function (g) {
            var gd = el("div");
            gd.style.margin = "8px 0";
            gd.appendChild(el("b", null, g.title));
            var row = el("div");
            row.style.cssText = "display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:4px";
            g.labels.forEach(function (l) {
              var lab = el("label");
              lab.style.cssText = "display:inline-flex;gap:4px;align-items:center;font-size:14px";
              var cb = document.createElement("input");
              cb.type = "checkbox";
              cb.checked = !!myTicks[g.title + "|" + l];
              cb.addEventListener("change", function () {
                var all = storeGet("lab-plan.ticks", {});
                var mine = all[state.label + "|" + les.key] || {};
                if (cb.checked) mine[g.title + "|" + l] = 1;
                else delete mine[g.title + "|" + l];
                all[state.label + "|" + les.key] = mine;
                storeSet("lab-plan.ticks", all);
              });
              lab.appendChild(cb);
              lab.appendChild(document.createTextNode(l));
              row.appendChild(lab);
            });
            gd.appendChild(row);
            fieldsDiv.appendChild(gd);
          });
}).catch(function (e) {
          msg.textContent = "تعذر قراءة النموذج المحفوظ: " + e.message;
        });
      });
    }
    renderPanel();
    return panelEl;
  }
  /* خطة الحصة (40 دقيقة) ومؤقتها زي العلوم: نفس المراحل والدقائق */
  var PLAN_PHASES = [["التمهيد والاستكشاف", 5], ["شرح المفهوم", 10],
    ["الأنشطة والتطبيق العملي", 15], ["التدريب والأسئلة", 5],
    ["التقويم والختام", 5]];
  var timerLeft = 2400, timerOn = false, timerInt = null;
  function paintTimer() {
    var mm = String(Math.floor(timerLeft / 60)).padStart(2, "0");
    var ss = String(timerLeft % 60).padStart(2, "0");
    document.querySelectorAll(".g8-clock").forEach(function (c) {
      c.textContent = mm + " : " + ss;
    });
    document.querySelectorAll(".g8-timer-toggle").forEach(function (b) {
      b.textContent = timerOn ? "إيقاف المؤقت" : "تشغيل المؤقت";
    });
    var elapsed = 2400 - timerLeft, acc = 0, now = -1;
    if (elapsed > 0) {
      for (var i = 0; i < PLAN_PHASES.length; i++) {
        acc += PLAN_PHASES[i][1] * 60;
        if (elapsed < acc) { now = i; break; }
      }
      if (now < 0) now = PLAN_PHASES.length - 1;
    }
    document.querySelectorAll(".g8-plan-list li").forEach(function (li, i) {
      li.classList.toggle("now", i === now);
      li.style.background = i === now ? "#fff3d1" : "";
      li.style.fontWeight = i === now ? "800" : "";
    });
  }
  function planTimerEl() {
    var wrap = el("div", "g8-plan-timer");
    wrap.style.cssText = "background:#fff;border:1px solid #dbe4f0;" +
      "border-radius:12px;padding:12px;margin-top:10px";
    var h = el("h3", null, "خطة الحصة (40 دقيقة)");
    h.style.cssText = "margin:0 0 8px;font-size:16px;color:#1a2b45";
    wrap.appendChild(h);
    var ul = el("ul", "g8-plan-list");
    ul.style.cssText = "list-style:none;margin:0;padding:0;line-height:1.9";
    PLAN_PHASES.forEach(function (ph) {
      var li = el("li");
      li.style.cssText = "display:flex;justify-content:space-between;gap:8px;" +
        "padding:4px 8px;border-radius:8px";
      li.appendChild(el("span", null, ph[0]));
      li.appendChild(el("small", null,
        ph[1] + (ph[1] === 5 ? " دقائق" : " دقيقة")));
      ul.appendChild(li);
    });
    wrap.appendChild(ul);
    var th = el("h3", null, "مؤقت الحصة");
    th.style.cssText = "margin:12px 0 6px;font-size:16px;color:#1a2b45";
    wrap.appendChild(th);
    var row = el("div");
    row.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap";
    var clock = el("div", "g8-clock", "40 : 00");
    clock.setAttribute("dir", "ltr");
    clock.setAttribute("role", "timer");
    clock.style.cssText = "font-size:28px;font-weight:900;color:#1a2b45;" +
      "font-variant-numeric:tabular-nums";
    row.appendChild(clock);
    var toggle = el("button", "lab-btn is-primary g8-timer-toggle",
      timerOn ? "إيقاف المؤقت" : "تشغيل المؤقت");
    toggle.type = "button";
    toggle.addEventListener("click", function () {
      timerOn = !timerOn;
      if (timerOn && !timerInt) {
        timerInt = setInterval(function () {
          if (!timerOn) return;
          if (timerLeft <= 1) {
            timerLeft = 0; timerOn = false;
            clearInterval(timerInt); timerInt = null;
            toast("انتهت الحصة (40 دقيقة)");
          } else timerLeft--;
          paintTimer();
        }, 1000);
      }
      paintTimer();
    });
    row.appendChild(toggle);
    var reset = el("button", "lab-btn", "إعادة ضبط المؤقت");
    reset.type = "button";
    reset.addEventListener("click", function () {
      timerOn = false; timerLeft = 2400;
      if (timerInt) { clearInterval(timerInt); timerInt = null; }
      paintTimer();
    });
    row.appendChild(reset);
    wrap.appendChild(row);
    setTimeout(paintTimer, 0);
    return wrap;
  }
  /* عبدالله 2026-12-22: «ما تقدرش تنسخ الكود اللي قدامك
     وتحطه في هذا في هذا؟» — نعم: شاشة إعداد الاختبارات في
     باقي المواد هي مكوّن العلوم XBUILD نفسه حرفيًا (نفس
     المكونات والدوال والترتيب والمعاينة والطباعة في النموذج
     وتضليل/استبدال السؤال)، ولا يُبدَّل إلا بنك المادة
     ودروسها وأنواعها. هذا الغلاف يحوّل بنك المادة لشكل
     عناصر العلوم ثم يركّب المكوّن نفسه. */
  function examPanelScienceCopy(les, term) {
    var wrap = el("div");
    var label = state.label;
    var key = QBKEY[label];
    var items = [];
    try {
      if (window.__QB8_UI && key) items = window.__QB8_UI.bank(key);
    } catch (e) {}
    if (!window.__LAB_XBUILD_MOUNT__ || !items.length || !state.s)
      return null;
    var lessons = [], doorTitles = {};
    [0, 1].forEach(function (ti) {
      ((state.s.terms()[ti]) || []).forEach(function (d) {
        var ch = (ti + 1) * 100 + d.n;
        doorTitles[ch] = d.t;
        (d.lessons || []).forEach(function (lt, li) {
          lessons.push({ id: (ti + 1) + ":" + d.n + "." + (li + 1),
            ch: ch, no: li + 1, title: lt, ready: true, sem: ti + 1 });
        });
      });
    });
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
    var DEF_ON = ["صح أو خطأ", "أكمل", "اختيار من متعدد", "مطابقة",
      "تعريف", "إعراب", "تعليل", "مسألة", "Grammar in use"];
    var typeNames = [];
    try { typeNames = window.__QB8_UI.typesOf(items); } catch (e) {}
    var types = [], idOfType = {};
    typeNames.forEach(function (t, i) {
      var k = kindOf(t), id = k;
      if (k === "text" && /أكمل|إكمال/.test(t)) id = "fill";
      else if (k === "text" && /مسألة|مسائل/.test(t)) id = "prob";
      else if (k === "text") id = "x" + i;
      if (idOfType[t]) return;
      /* نوعان يرجعان لنفس معرف العلوم: يدمجان في صف واحد */
      var prev = types.filter(function (x) { return x.id === id; })[0];
      idOfType[t] = id;
      if (prev) return;
      var sci = SCI[id];
      types.push({ id: id, kind: k,
        title: sci ? sci.title : t,
        sec: sci ? sci.sec :
          (/إعراب/.test(t) ? "أعرب ما يأتي:" : t + ":"),
        defOn: sci ? sci.defOn : (DEF_ON.indexOf(t) >= 0 ? 1 : 0),
        defN: sci ? sci.defN : 2 });
    });
    function parseMcq(it) {
      var q = String(it.q || ""), parts = q.split("\n");
      if (parts.length < 2) return { q: q, o: it.o || null };
      var rest = parts.slice(1).join(" "), opts = [], m;
      var re = /\(([أبجدهو])\)\s*([^-—]+?)(?=\s*[-—]\s*\([أبجدهو]\)|$)/g;
      while ((m = re.exec(rest))) opts.push(m[2].trim());
      if (opts.length < 2) return { q: q, o: it.o || null };
      return { q: parts[0].trim(), o: opts };
    }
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
    items.forEach(function (it) {
      var t = String(it.type || "أسئلة");
      var id = idOfType[t] || "x0";
      var out = { typeId: id,
        lessonId: it._term + ":" + it._doorNum + "." + it._lessonNum,
        lesson: it._lessonTitle || it.title || "",
        q: String(it.q || ""), k: it.a == null ? "" : String(it.a) };
      if (id === "tf")
        out.a = !/خاطئة|خطأ/.test(String(it.a || ""));
      else if (id === "mcq") {
        var p = parseMcq(it);
        out.q = p.q; out.o = p.o || [];
        var ai = out.o.indexOf(String(it.a || "").trim());
        out.a = ai >= 0 ? ai : 0;
        if (!out.o.length) { out.o = [String(it.a || "")]; out.a = 0; }
      } else if (id === "match") {
        var prs = splitMatch(it.q, it.a);
        if (prs) {
          prs.forEach(function (pr) {
            bankItems.push(Object.assign({}, out,
              { q: pr.a, a: pr.a, b: pr.b, k: pr.b }));
          });
          return;
        }
        if (String(it.q || "").length > 80 ||
            /\n|صِل كل|صل كل/.test(String(it.q || ""))) return;
        out.a = String(it.q || "");
        out.b = String(it.a || "");
      }
      bankItems.push(out);
    });
    /* ترحيل اختيار الدروس والترويسة من الشاشة السابقة مرة واحدة */
    try {
      var pfx = "lab-xb2." + key + ".";
      if (!localStorage.getItem(pfx + "sel")) {
        var oldSel = localStorage.getItem("g8-exam-sel." + label);
        if (oldSel) localStorage.setItem(pfx + "sel", oldSel);
      }
      if (!localStorage.getItem(pfx + "meta")) {
        var oldMeta = JSON.parse(
          localStorage.getItem("g8-exam-meta." + label) || "null");
        if (oldMeta) localStorage.setItem(pfx + "meta", JSON.stringify({
          total: oldMeta.total || 20, level: oldMeta.level || "أساسي",
          time: oldMeta.time || 60, gradeText: oldMeta.gradeText,
          subject: oldMeta.subject || label,
          examType: oldMeta.examType === "نصفي" ?
            "نصف الفصل الدراسي" : oldMeta.examType }));
      }
    } catch (e) {}
    setTimeout(function () {
      try {
        window.__LAB_XBUILD_MOUNT__(wrap, { grade: 8,
          subjectKey: key, subjectLabel: label,
          lessons: lessons, doorTitles: doorTitles,
          types: types, bankItems: bankItems });
      } catch (e) {
        wrap.innerHTML = "";
        wrap.appendChild(examPanelLegacy(les, term));
      }
    }, 0);
    return wrap;
  }
  function examPanel(les, term) {
    return examPanelScienceCopy(les, term) ||
      examPanelLegacy(les, term);
  }
  /* إعداد الاختبارات لباقي المواد نسخة حرفية من شاشة العلوم
     (عبدالله 2026-12-22): ١) نموذج المدرسة Word، ٢) اختيار
     الدروس بالفصل والباب والدرس، ٣) أنواع الأسئلة من بنك المادة
     وخصوصيتها وعدد الفقرات، ٤) المستوى والدرجة الكلية وبيانات
     الترويسة (الصف والمادة ونوع الامتحان والمدرسة والزمن)، ثم
     أزرار التنزيل والنسخ والقالب والخلط ونموذج الإجابة، ومصدر
     الأسئلة وأسئلة الأستاذ، ومعاينة الأسئلة المختارة. */
  function examPanelLegacy(les, term) {
    var wrap = el("div");
    var label = state.label;
    var items = [];
    try {
      if (window.__QB8_UI && QBKEY[label]) items = window.__QB8_UI.bank(QBKEY[label]);
    } catch (e) {}
    var msg = el("p", null, "");
    msg.style.cssText = "color:#4a5b73;margin:8px 0;line-height:1.8";
    function card() {
      var c = el("div");
      c.style.cssText = "background:#fff;border:1px solid #dbe4f0;" +
        "border-radius:14px;padding:14px;margin-bottom:12px";
      return c;
    }
    function head(txt) {
      var h = el("h4", null, txt);
      h.style.cssText = "margin:0 0 10px;color:#1a2b45;font-size:17px";
      return h;
    }
    function note(txt) {
      var p = el("p", null, txt);
      p.style.cssText = "color:#4a5b73;margin:0 0 8px;line-height:1.8";
      return p;
    }

    /* ١) نموذج المدرسة (ملف Word) — نفس مفتاح العلوم ونفس
       عناصر بطاقة العلوم بالضبط: محفوظ (اسم + أقسام + إزالة)
       أو افتراضي مدمج + رفع اختياري. */
    var c1 = card();
    c1.appendChild(head("١) نموذج المدرسة (ملف Word)"));
    var tplBody = el("div");
    c1.appendChild(tplBody);
    function paintTpl() {
      tplB64("exam").then(function (b64) {
        var info = storeGet("lab-xb2.tplinfo", null);
        tplBody.innerHTML = "";
        if (b64 && info && info.name) {
          var p = el("p", null, "");
          p.style.cssText = "color:#1a2b45;margin:0 0 8px";
          p.appendChild(document.createTextNode("النموذج المحفوظ: "));
          p.appendChild(el("b", null, info.name));
          if (info.found && info.found.length)
            p.appendChild(document.createTextNode(
              " — الأقسام: " + info.found.join("، ")));
          tplBody.appendChild(p);
          var rm = el("button", "lab-btn", "إزالة النموذج");
          rm.type = "button";
          rm.addEventListener("click", function () {
            removeTemplate("exam");
            msg.textContent = "أُزيل النموذج المحفوظ.";
            paintTpl();
          });
          tplBody.appendChild(rm);
          return;
        }
        var noteP = note("نموذج المدرسة الافتراضي مدمج في التطبيق ويُستخدم " +
          "تلقائيًا (الترويسة، رؤوس الأسئلة الخضراء، جدول صل). يمكنك " +
          "اختياريًا رفع نموذج آخر (docx).");
        tplBody.appendChild(noteP);
        var fileInp = document.createElement("input");
        fileInp.type = "file"; fileInp.accept = ".docx";
        fileInp.setAttribute("aria-label", "رفع نموذج اختبار المدرسة Word");
        fileInp.addEventListener("change", function () {
          var f = fileInp.files && fileInp.files[0];
          if (!f) return;
          msg.textContent = "جارٍ قراءة النموذج...";
          saveTemplate("exam", f).then(function () {
            /* الأقسام المتعرف عليها كما في العلوم */
            var done = function (found) {
              storeSet("lab-xb2.tplinfo", { name: f.name, found: found });
              msg.textContent = found.length ?
                "تم حفظ النموذج. الأقسام المتعرف عليها: " +
                  found.join("، ") :
                "تم حفظ النموذج (لم يُتعرف على أقسام أسئلة جاهزة؛ " +
                  "ستُبنى الأقسام بتنسيق عام من نفس الملف).";
              paintTpl();
            };
            var LE = window.__LAB_EXAM__;
            if (!LE) { done([]); return; }
            f.arrayBuffer().then(function (buf) {
              var entries = readZip(new Uint8Array(buf));
              var docE = entries.filter(function (e) {
                return e.name === "word/document.xml";
              })[0];
              if (!docE) throw new Error("لا يحتوي document.xml");
              return inflateEntry(docE).then(function (d) {
                var tpl = LE.splitTpl(new TextDecoder().decode(d));
                var names = { tf: "صح وخطأ", mcq: "اختيار من متعدد",
                  fill: "أكمل", match: "صل", define: "عرّف",
                  why: "علّل", prob: "مسائل" };
                done(tpl.found.map(function (t) {
                  return names[t] || t;
                }));
              });
            }).catch(function () { done([]); });
          }).catch(function (e) {
            msg.textContent = "تعذر قراءة الملف: " + e.message +
              " — تأكد أنه ملف Word بصيغة docx.";
          });
          fileInp.value = "";
        });
        tplBody.appendChild(fileInp);
      }).catch(function () {});
    }
    paintTpl();
    wrap.appendChild(c1);

    /* ٢) اختيار الدروس */
    var selKey = "g8-exam-sel." + label;
    var selected = {};
    try { selected = JSON.parse(localStorage.getItem(selKey) || "{}") || {}; }
    catch (e) { selected = {}; }
    function saveSel() {
      try { localStorage.setItem(selKey, JSON.stringify(selected)); } catch (e) {}
    }
    var curTerm = term || 0;
    var c2 = card();
    c2.appendChild(head("٢) اختيار الدروس"));
    var termRow = el("div");
    termRow.style.cssText = "display:flex;gap:8px;margin-bottom:10px";
    var termBtns = [0, 1].map(function (ti) {
      var b = el("button", "lab-btn" + (ti === curTerm ? " is-primary" : ""),
        ti === 0 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني");
      b.type = "button";
      b.addEventListener("click", function () {
        curTerm = ti;
        termBtns.forEach(function (x, xi) {
          x.className = "lab-btn" + (xi === curTerm ? " is-primary" : "");
        });
        paintLessons();
      });
      termRow.appendChild(b);
      return b;
    });
    c2.appendChild(termRow);
    var lessonsBox = el("div");
    c2.appendChild(lessonsBox);
    var totalSel = el("p", null, "");
    totalSel.style.cssText = "color:#4a5b73;font-size:13px;margin:6px 0 0";
    c2.appendChild(totalSel);
    function paintLessons() {
      lessonsBox.innerHTML = "";
      ((state.s && state.s.terms()[curTerm]) || []).forEach(function (d) {
        var doorBox = el("div");
        doorBox.style.cssText = "margin-bottom:8px";
        var dh = el("div", null, d.t);
        dh.style.cssText = "font-weight:700;color:#1a2b45;margin-bottom:4px";
        doorBox.appendChild(dh);
        var row = el("div");
        row.style.cssText = "display:flex;flex-wrap:wrap;gap:8px";
        d.lessons.forEach(function (lt, li) {
          var key = (curTerm + 1) + ":" + d.n + "." + (li + 1);
          var lab = el("label");
          lab.style.cssText = "display:inline-flex;gap:4px;align-items:center;" +
            "background:" + (selected[key] ? "#e7f0ff" : "#f4f7fb") +
            ";border:1px solid #c6d2e3;border-radius:8px;" +
            "padding:4px 8px;cursor:pointer";
          var cb = document.createElement("input");
          cb.type = "checkbox"; cb.checked = !!selected[key];
          cb.dataset.lesson = key;
          cb.addEventListener("change", function () {
            if (cb.checked) selected[key] = 1; else delete selected[key];
            lab.style.background = cb.checked ? "#e7f0ff" : "#f4f7fb";
            saveSel(); refresh();
          });
          lab.appendChild(cb);
          lab.appendChild(el("span", null, "الدرس (" + (li + 1) + "): " + lt));
          row.appendChild(lab);
        });
        doorBox.appendChild(row);
        lessonsBox.appendChild(doorBox);
      });
    }
    wrap.appendChild(c2);

    /* ٣) أنواع الأسئلة من بنك المادة وعدد الفقرات */
    var types = [];
    try { types = window.__QB8_UI.typesOf(items); } catch (e) {}
    var DEF_ON = ["صح أو خطأ", "أكمل", "اختيار من متعدد", "مطابقة",
      "تعريف", "إعراب", "تعليل", "مسألة", "Grammar in use"];
    var DEF_N = { "صح أو خطأ": 4, "اختيار من متعدد": 4, "أكمل": 3,
      "مطابقة": 5, "تعريف": 2, "تعليل": 3 };
    var c3 = card();
    c3.appendChild(head("٣) اختر أنواع الأسئلة (يُبنى الامتحان من " +
      "الأنواع المختارة فقط) وعدد الفقرات"));
    if (!items.length)
      c3.appendChild(note("أسئلة بنك هذه المادة قيد الإعداد."));
    var typeRows = types.map(function (t) {
      var row = el("div");
      row.style.cssText = "display:flex;align-items:center;gap:8px;" +
        "flex-wrap:wrap;margin-bottom:6px";
      var lab = el("label");
      lab.style.cssText = "min-width:150px;display:inline-flex;gap:6px;align-items:center";
      var cb = document.createElement("input");
      cb.type = "checkbox"; cb.checked = DEF_ON.indexOf(t) >= 0;
      cb.dataset.type = t;
      lab.appendChild(cb);
      lab.appendChild(el("span", null, t));
      row.appendChild(lab);
      row.appendChild(el("span", null, "عدد الفقرات:"));
      var num = document.createElement("input");
      num.type = "number"; num.min = "1"; num.step = "1";
      num.value = String(DEF_N[t] || 2); num.inputMode = "numeric";
      num.style.cssText = "font:inherit;padding:6px;border-radius:8px;" +
        "border:1px solid #c6d2e3;width:70px";
      num.disabled = !cb.checked;
      row.appendChild(num);
      var avail = el("span");
      avail.style.cssText = "color:#b04a4a;font-size:13px";
      row.appendChild(avail);
      cb.addEventListener("change", function () {
        num.disabled = !cb.checked; refresh();
      });
      num.addEventListener("input", refresh);
      num.addEventListener("blur", function () {
        var v = parseInt(num.value, 10);
        if (!v || v < 1) { num.value = "1"; refresh(); }
      });
      c3.appendChild(row);
      return { type: t, cb: cb, num: num, avail: avail };
    });
    wrap.appendChild(c3);

    /* ٤) المستوى والدرجة الكلية وبيانات الترويسة */
    var metaKey = "g8-exam-meta." + label;
    var meta = storeGet(metaKey, { total: 20, level: "أساسي", time: 60 });
    var hdr = storeGet("lab-xb2.hdr", {});
    var c4 = card();
    c4.appendChild(head("٤) المستوى والدرجة الكلية"));
    function inpStyle(w) {
      return "font:inherit;padding:6px;border-radius:8px;" +
        "border:1px solid #c6d2e3;width:" + w + "px";
    }
    function saveMeta() { storeSet(metaKey, meta); }
    var perSpan = el("span", null, "");
    var totalLab = el("label");
    totalLab.style.cssText = "display:block;margin-bottom:8px;color:#1a2b45";
    totalLab.appendChild(el("span", null, "الدرجة الكلية: "));
    var totalInp = document.createElement("input");
    totalInp.type = "number"; totalInp.min = "1"; totalInp.max = "200";
    totalInp.value = String(meta.total || 20); totalInp.inputMode = "numeric";
    totalInp.style.cssText = inpStyle(70);
    totalLab.appendChild(totalInp);
    totalLab.appendChild(el("span", null,
      " — تُوزّع بالتساوي على الفقرات (نصيب كل فقرة: "));
    totalLab.appendChild(perSpan);
    totalLab.appendChild(el("span", null, ")"));
    c4.appendChild(totalLab);
    totalInp.addEventListener("input", function () {
      meta.total = totalInp.value; saveMeta(); refresh();
    });
    totalInp.addEventListener("blur", function () {
      var v = Math.floor(+meta.total);
      if (!v || v < 1) { meta.total = 20; totalInp.value = "20"; }
      saveMeta(); refresh();
    });
    var levelLab = el("label");
    levelLab.style.cssText = "display:block;margin-bottom:8px;color:#1a2b45";
    levelLab.appendChild(el("span", null, "المستوى: "));
    var levelSel = document.createElement("select");
    levelSel.style.cssText = "font:inherit;padding:6px;border-radius:8px";
    ["أساسي", "متوسط", "متقدم"].forEach(function (v) {
      var o = document.createElement("option");
      o.value = v; o.textContent = v;
      if (meta.level === v) o.selected = true;
      levelSel.appendChild(o);
    });
    levelLab.appendChild(levelSel);
    c4.appendChild(levelLab);
    levelSel.addEventListener("change", function () {
      meta.level = levelSel.value; saveMeta(); refresh();
    });
    var hh = head("بيانات سطر الترويسة (قابلة للتعديل، تظهر في الامتحان كما تكتبها)");
    hh.style.cssText = "margin:12px 0 10px;color:#1a2b45;font-size:17px";
    c4.appendChild(hh);
    var hdrVals = {
      grade: meta.gradeText != null ? meta.gradeText :
        (hdr["الصف"] || "الصف الثامن"),
      subject: meta.subject != null ? meta.subject : label,
      kind: ["نصف الفصل الدراسي", "اختبار", "نهائي"].indexOf(meta.examType) >= 0 ?
        meta.examType :
        (hdr["نوع الامتحان"] === "نصفي" ? "نصف الفصل الدراسي" :
          hdr["نوع الامتحان"] || "نصف الفصل الدراسي"),
      school: hdr.schoolName != null ? hdr.schoolName :
        (hdr["المدرسة"] ||
          storeGet("lab-plan.fields", {})["المدرسة"] || "مدرسة الدرر البهية")
    };
    function hdrField(name, value, width, oninput) {
      var lab = el("label");
      lab.style.cssText = "display:block;margin-bottom:8px;color:#1a2b45";
      lab.appendChild(el("span", null, name + ": "));
      var inp = document.createElement("input");
      inp.type = "text"; inp.value = value;
      inp.style.cssText = inpStyle(width);
      inp.addEventListener("input", function () { oninput(inp.value); });
      lab.appendChild(inp);
      c4.appendChild(lab);
      return inp;
    }
    function saveHdr() {
      /* نفس مفاتيح العلوم: المدرسة في lab-xb2.hdr.schoolName،
         والصف/المادة/نوع الامتحان في meta */
      var all = storeGet("lab-xb2.hdr", {});
      all.schoolName = hdrVals.school;
      storeSet("lab-xb2.hdr", all);
      meta.gradeText = hdrVals.grade;
      meta.subject = hdrVals.subject;
      meta.examType = hdrVals.kind;
      saveMeta();
    }
    hdrField("الصف", hdrVals.grade, 150, function (v) {
      hdrVals.grade = v; saveHdr(); refresh();
    });
    hdrField("المادة", hdrVals.subject, 150, function (v) {
      hdrVals.subject = v; saveHdr(); refresh();
    });
    var kindLab = el("label");
    kindLab.style.cssText = "display:block;margin-bottom:8px;color:#1a2b45";
    kindLab.appendChild(el("span", null, "نوع الامتحان: "));
    var kindSel = document.createElement("select");
    kindSel.style.cssText = "font:inherit;padding:6px;border-radius:8px";
    [["نصف الفصل الدراسي", "نصفي"], ["اختبار", "اختبار"],
      ["نهائي", "نهائي"]].forEach(function (v) {
      var o = document.createElement("option");
      o.value = v[0]; o.textContent = v[1];
      if (hdrVals.kind === v[0]) o.selected = true;
      kindSel.appendChild(o);
    });
    kindLab.appendChild(kindSel);
    c4.appendChild(kindLab);
    kindSel.addEventListener("change", function () {
      hdrVals.kind = kindSel.value; saveHdr(); refresh();
    });
    hdrField("اسم المدرسة", hdrVals.school, 240, function (v) {
      hdrVals.school = v; saveHdr(); refresh();
    });
    var timeLab = el("label");
    timeLab.style.cssText = "display:block;margin-bottom:8px;color:#1a2b45";
    timeLab.appendChild(el("span", null, "الزمن (دقيقة): "));
    var timeInp = document.createElement("input");
    timeInp.type = "number"; timeInp.min = "10"; timeInp.max = "180";
    timeInp.value = String(meta.time || 60); timeInp.inputMode = "numeric";
    timeInp.style.cssText = inpStyle(70);
    timeLab.appendChild(timeInp);
    c4.appendChild(timeLab);
    timeInp.addEventListener("input", function () {
      meta.time = timeInp.value; saveMeta(); refresh();
    });
    timeInp.addEventListener("blur", function () {
      var v = Math.floor(+meta.time);
      if (!v || v < 10) { meta.time = 60; timeInp.value = "60"; }
      saveMeta(); refresh();
    });
    wrap.appendChild(c4);

    /* أزرار العلوم بنفس الترتيب والنصوص */
    var seed = 1, showAns = false, busy = false;
    var subOff = {}, nextOff = {};
    var btnRow = el("div");
    btnRow.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px";
    function addBtn(txt, primary, fn) {
      var b = el("button", "lab-btn" + (primary ? " is-primary" : ""), txt);
      b.type = "button";
      b.addEventListener("click", fn);
      btnRow.appendChild(b);
      return b;
    }
    var dlBtn = addBtn("تنزيل الامتحان في نموذج المدرسة (Word)", true,
      function () { downloadExam(false); });
    addBtn("نسخ الأسئلة", false, function () { copyQ(); });
    var blankBtn = addBtn("تنزيل القالب الفارغ (الترويسة فقط)", false,
      function () { downloadExam(true); });
    addBtn("خلط الأسئلة من جديد", false, function () {
      seed++; subOff = {}; nextOff = {}; refresh();
    });
    var ansBtn = addBtn("عرض نموذج الإجابة (يُضاف في صفحة أخيرة بالملف)",
      false, function () {
        showAns = !showAns;
        ansBtn.textContent = showAns ?
          "إخفاء نموذج الإجابة (لن يُضاف للملف)" :
          "عرض نموذج الإجابة (يُضاف في صفحة أخيرة بالملف)";
        refresh();
      });
    wrap.appendChild(btnRow);
    wrap.appendChild(msg);

    /* مصدر أسئلة الامتحان وأسئلة الأستاذ */
    var srcKey = "g8-exam-src." + label;
    var customKey = "g8-exam-custom." + label;
    var src = "app";
    try { src = localStorage.getItem(srcKey) || "app"; } catch (e) {}
    var c5 = card();
    c5.appendChild(head("مصدر أسئلة الامتحان"));
    var srcRow = el("div");
    srcRow.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px";
    var srcBtns = [["app", "أسئلة التطبيق فقط"],
      ["own", "أسئلتي أنا فقط (بدون أسئلة التطبيق)"],
      ["both", "أسئلة التطبيق + أسئلتي"]].map(function (pair) {
      var b = el("button", "lab-btn" + (src === pair[0] ? " is-primary" : ""),
        pair[1]);
      b.type = "button";
      b.setAttribute("aria-pressed", src === pair[0] ? "true" : "false");
      b.addEventListener("click", function () {
        src = pair[0];
        try { localStorage.setItem(srcKey, src); } catch (e) {}
        srcBtns.forEach(function (x, xi) {
          var on = src === ["app", "own", "both"][xi];
          x.className = "lab-btn" + (on ? " is-primary" : "");
          x.setAttribute("aria-pressed", on ? "true" : "false");
        });
        refresh();
      });
      srcRow.appendChild(b);
      return b;
    });
    c5.appendChild(srcRow);
    c5.appendChild(head("أسئلتي من الخارج (الصق أو اكتب)"));
    var srcNote = el("p", null, "");
    srcNote.style.cssText = "color:#4a5b73;font-size:13px;margin:0 0 6px;line-height:1.8";
    c5.appendChild(srcNote);
    var customTa = document.createElement("textarea");
    customTa.setAttribute("aria-label", "أسئلتي من الخارج");
    customTa.placeholder = "مثال: ما وحدة قياس الطول في النظام الدولي؟ || المتر";
    customTa.rows = 3;
    customTa.style.cssText = "width:100%;font:inherit;padding:8px;" +
      "border-radius:8px;border:1px solid #c6d2e3;box-sizing:border-box;line-height:1.9";
    try { customTa.value = localStorage.getItem(customKey) || ""; } catch (e) {}
    customTa.addEventListener("input", function () {
      try { localStorage.setItem(customKey, customTa.value); } catch (e) {}
      refresh();
    });
    c5.appendChild(customTa);
    wrap.appendChild(c5);

    /* معاينة الأسئلة المختارة — نفس بطاقة العلوم */
    var c6 = card();
    c6.style.cssText = "background:#fdfdf8;border:2px solid #1a2b45;" +
      "border-radius:14px;padding:14px;margin-bottom:12px";
    var ph = head("معاينة الأسئلة المختارة");
    ph.style.textAlign = "center";
    c6.appendChild(ph);
    var previewMeta = el("p", null, "");
    previewMeta.style.cssText = "text-align:center;color:#4a5b73;margin:0 0 10px;line-height:1.8";
    c6.appendChild(previewMeta);
    var preview = el("div");
    c6.appendChild(preview);
    wrap.appendChild(c6);
    var ansCard = card();
    ansCard.style.display = "none";
    ansCard.appendChild(head(
      "نموذج الإجابة (للأستاذ فقط — يُطبع في صفحة مستقلة)"));
    var ansList = el("ol");
    ansList.style.cssText = "margin:0;padding-inline-start:22px;line-height:1.9";
    ansCard.appendChild(ansList);
    wrap.appendChild(ansCard);

    function customQs() {
      return customTa.value.split("\n").map(function (l) {
        var p = l.split("||");
        return { q: (p[0] || "").trim(),
          a: p.slice(1).join("||").trim(), type: "أسئلتي", custom: true };
      }).filter(function (x) { return x.q; });
    }
    function seededShuffle(arr, salt) {
      var a = arr.slice(), s = (seed * 2654435761 + (salt || 0)) >>> 0;
      function rnd() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(rnd() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    function poolOf(t) {
      return items.filter(function (it) {
        return selected[it._term + ":" + it._doorNum + "." + it._lessonNum] &&
          String(it.type || "أسئلة") === t;
      });
    }
    function kindOf(t) {
      t = String(t || "");
      if (/^صح/.test(t)) return "tf";
      if (/^اختيار/.test(t)) return "mcq";
      if (/مطابقة|^صِل|^صل/.test(t)) return "match";
      if (/تعريف|^عرّف|^عرف/.test(t)) return "define";
      if (/علّل|تعليل/.test(t)) return "why";
      return "text";
    }
    function typeIdOf(t) {
      var k = kindOf(t);
      if (k !== "text") return k;
      if (/أكمل|إكمال/.test(t)) return "fill";
      if (/مسألة|مسائل/.test(t)) return "prob";
      return "fill";
    }
    /* عناوين الأقسام كما في العلوم حرفيًا للأنواع المشتركة،
       ومنها «ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗)
       أمام العبارة الخطأ:» */
    function secTitleOf(t) {
      var k = kindOf(t);
      if (k === "tf")
        return "ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام العبارة الخطأ:";
      if (k === "mcq")
        return "اختر الإجابة الصحيحة من بين الخيارات المتاحة لكل فقرة:";
      if (/أكمل|إكمال/.test(t))
        return "أكمل الفراغات التالية بالكلمات المناسبة:";
      if (k === "match")
        return "صل كل فقرة من العمود (أ) بما يناسبها من العمود (ب):";
      if (k === "define") return "عرّف المصطلحات التالية:";
      if (k === "why") return "علل لما يأتي تعليلاً سليمًا:";
      if (/مسألة|مسائل/.test(t)) return "حل المسائل الآتية:";
      if (/إعراب/.test(t)) return "أعرب ما يأتي:";
      return String(t || "أسئلة") + ":";
    }
    function ansLabelOf(t) {
      var k = kindOf(t);
      if (k === "tf") return "صح وخطأ";
      if (k === "mcq") return "اختر";
      if (/أكمل|إكمال/.test(t)) return "أكمل";
      if (k === "define") return "عرّف";
      if (k === "why") return "علّل";
      if (/مسألة|مسائل/.test(t)) return "مسائل";
      return String(t || "أسئلة");
    }
    function parseMcq(it) {
      var q = String(it.q || "");
      var parts = q.split("\n");
      if (parts.length < 2) return { q: q, o: it.o || null };
      var rest = parts.slice(1).join(" ");
      var opts = [];
      var re = /\(([أبجدهو])\)\s*([^-—]+?)(?=\s*[-—]\s*\([أبجدهو]\)|$)/g, m;
      while ((m = re.exec(rest))) opts.push(m[2].trim());
      if (opts.length < 2) return { q: q, o: it.o || null };
      return { q: parts[0].trim(), o: opts };
    }
    function markWords(n) {
      var LE = window.__LAB_EXAM__;
      if (LE && LE.markWords) return LE.markWords(n);
      return n + " درجة";
    }
    /* بناء الامتحان بنفس بنية العلوم: أقسام برؤوس خضراء،
       توزيع درجات بنصف درجة، استبدال، نموذج إجابة */
    function buildExam() {
      var groups = [];
      if (src !== "own") {
        typeRows.forEach(function (r) {
          if (!r.cb.checked) return;
          var want = Math.max(0, parseInt(r.num.value, 10) || 0);
          var pool = seededShuffle(poolOf(r.type),
            r.type.length * 13);
          var base = pool.slice(0, want);
          if (!base.length) return;
          var seen = {};
          base.forEach(function (b) { seen[b.q] = 1; });
          var extra = pool.filter(function (b) { return !seen[b.q]; });
          var qs = base.map(function (it, i) {
            var key = r.type + "#" + i;
            var off = subOff[key];
            return (off != null && extra[off]) ? extra[off] : it;
          });
          groups.push({ type: r.type, qs: qs, extra: extra });
        });
      }
      if (src !== "app") {
        var cq = customQs();
        if (cq.length) groups.push({ type: "أسئلتي", qs: cq, custom: true });
      }
      var totalItems = groups.reduce(function (a, g) {
        return a + g.qs.length;
      }, 0);
      var total = +meta.total || 20;
      var per = totalItems > 0 ? Math.round((total / totalItems) * 2) / 2 : 0;
      var half = (total % 1 !== 0) ? 2 : 1;
      var units = Math.round(total * half);
      var per2 = totalItems > 0 ? units / totalItems : 0;
      var marks = groups.map(function (g) {
        var exact = g.qs.length * per2;
        return { exact: exact, mark: Math.floor(exact) };
      });
      var left = units - marks.reduce(function (a, m) {
        return a + m.mark;
      }, 0);
      marks.map(function (m, i) { return i; })
        .sort(function (a, b) {
          return (marks[b].exact - marks[b].mark) -
            (marks[a].exact - marks[a].mark);
        }).forEach(function (i) {
          if (left > 0) { marks[i].mark++; left--; }
        });
      var answers = [];
      var sections = groups.map(function (g, gi) {
        var mark = marks[gi].mark / half;
        var kind = g.custom ? "text" : kindOf(g.type);
        var sc = { kind: kind,
          typeId: g.custom ? "custom" : typeIdOf(g.type),
          title: g.custom ? "أجب عن الأسئلة الآتية:" : secTitleOf(g.type),
          markText: markWords(mark),
          note: "عدد الفقرات: " + g.qs.length + " — الدرجة: " +
            markWords(mark) };
        if (kind === "match") {
          var defs = seededShuffle(g.qs.map(function (p, i) {
            return { b: ansOf(p), orig: i };
          }), 7);
          sc.pairs = g.qs.map(function (p, i) {
            return { a: p.q, b: ansOf(p), bShown: defs[i].b };
          });
          var am = g.qs.map(function (p, i) {
            for (var j = 0; j < defs.length; j++)
              if (defs[j].orig === i) return (i + 1) + " ← " + ansOf(p);
            return "";
          });
          answers.push("صل: " + am.join(" ؛ "));
        } else {
          sc.items = g.qs.map(function (it, i) {
            var parsed = kind === "mcq" ? parseMcq(it) :
              { q: it.q, o: it.o || null };
            var key = g.type + "#" + i;
            var canRep = !g.custom && g.extra &&
              g.extra.length > (nextOff[key] || 0);
            if (!g.custom)
              answers.push(ansLabelOf(g.type) + " — " + (i + 1) + ": " +
                ansOf(it));
            else if (it.a)
              answers.push("أسئلة إضافية — " + (i + 1) + ": " + it.a);
            return { q: parsed.q, o: parsed.o,
              lines: (kind === "text" || kind === "define" ||
                kind === "why") ? 2 : 0,
              repKey: g.custom ? null : key, canRep: !!canRep };
          });
        }
        return sc;
      });
      return { sections: sections, answers: answers, seed: seed,
        items: totalItems, per: per,
        meta: { time: meta.time, total: total, level: meta.level,
          examType: hdrVals.kind, subject: hdrVals.subject,
          gradeText: hdrVals.grade, schoolName: hdrVals.school } };
    }
    function ansOf(it) {
      return it.a != null && String(it.a).trim() !== "" ? String(it.a) :
        "تُرك للمعلم";
    }
    function examText() {
      var exam = buildExam();
      if (!exam.sections.length) return "";
      var XORD = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس",
        "السادس", "السابع", "الثامن", "التاسع", "العاشر",
        "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر",
        "الخامس عشر", "السادس عشر"];
      var L = [hdrVals.grade + " — الزمن: " + meta.time +
        " دقيقة — الدرجة الكلية: " + markWords(exam.meta.total) +
        " — المستوى: " + meta.level, ""];
      exam.sections.forEach(function (sc, si) {
        L.push("السؤال " + (XORD[si] || si + 1) + ": " + sc.title +
          " (" + sc.markText + ")");
        if (sc.note) L.push(sc.note);
        if (sc.kind === "match") {
          L.push("العمود (أ): " + sc.pairs.map(function (p, i) {
            return "(" + (i + 1) + ") " + p.a;
          }).join("    "));
          L.push("العمود (ب): " + sc.pairs.map(function (p) {
            return "(      ) " + p.bShown;
          }).join("    "));
        } else {
          sc.items.forEach(function (it, ii) {
            L.push((ii + 1) + ". " + it.q +
              (sc.kind === "tf" ? "  (      )" : ""));
            if (it.o && it.o.length)
              L.push("   " + it.o.map(function (op, oi) {
                return "(" + "أبجد"[oi] + ") " + op;
              }).join("    "));
            for (var lk = 0; lk < (it.lines || 0); lk++)
              L.push("   " + ".".repeat(80));
          });
        }
        L.push("");
      });
      return L.join("\n").trim();
    }
    function copyQ() {
      var txt = examText();
      if (!txt) {
        msg.textContent = "اختر الدروس ونوعًا واحدًا على الأقل أولاً";
        return;
      }
      function done(ok) {
        msg.textContent = ok ? "تم نسخ الأسئلة. الصقها حيث تشاء." :
          "تعذر النسخ تلقائيًا، حدّد الأسئلة من المعاينة وانسخها يدويًا.";
      }
      var ok = false;
      try {
        var ta = document.createElement("textarea");
        ta.value = txt; ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.top = "0";
        ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        ta.setSelectionRange(0, txt.length);
        ok = document.execCommand("copy"); ta.remove();
      } catch (e) {}
      if (ok) { done(true); return; }
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(txt).then(function () {
          done(true);
        }).catch(function () { done(false); });
      else done(false);
    }
    /* التنزيل في نموذج المدرسة نفسه بمحرك العلوم: النموذج
       المرفوع إن وُجد، وإلا الافتراضي المدمج — لا ورقة عامة */
    function downloadExam(blank) {
      if (busy) return;
      var exam = buildExam();
      if (!blank && !exam.sections.length) {
        msg.textContent = "اختر الدروس ونوعًا واحدًا على الأقل أولاً";
        return;
      }
      var LE = window.__LAB_EXAM__;
      if (!LE) {
        msg.textContent = "تعذر إنشاء الملف: محرك النموذج غير متاح";
        return;
      }
      busy = true;
      dlBtn.disabled = true; blankBtn.disabled = true;
      if (!blank) dlBtn.textContent = "جارٍ الإنشاء...";
      msg.textContent = blank ? "جارٍ تجهيز القالب الفارغ..." :
        "جارٍ إنشاء ملف Word...";
      tplB64("exam").then(function (b64) {
        var tplU8 = LE.unb64(b64 || LE.base64);
        var metaObj = Object.assign({}, meta, {
          gradeText: hdrVals.grade, subject: hdrVals.subject,
          examType: hdrVals.kind, schoolName: hdrVals.school });
        return blank ? LE.genBlank(tplU8, metaObj, "الثامن") :
          LE.genDocx(tplU8, Object.assign({}, exam, {
            meta: Object.assign({}, exam.meta, metaObj),
            answers: showAns ? exam.answers : [] }), "الثامن");
      }).then(function (blob) {
        var d0 = new Date(), p2 = function (n) {
          return String(n).padStart(2, "0");
        };
        var stamp = d0.getFullYear() + "-" + p2(d0.getMonth() + 1) +
          "-" + p2(d0.getDate()) + " " + p2(d0.getHours()) +
          p2(d0.getMinutes()) + p2(d0.getSeconds());
        var fname = blank ? "قالب المدرسة - فارغ.docx" :
          "امتحان " + (String(hdrVals.subject || "").trim() || label) +
            " - " + hdrVals.grade + " - " + stamp + ".docx";
        downloadBlob(blob, fname);
        msg.textContent = blank ?
          "تم تنزيل القالب الفارغ (ترويسة المدرسة فقط بلا أسئلة): " +
            fname :
          "تم تنزيل ملف جديد باسم: " + fname +
            " — افتح هذا الملف الأحدث، وليس ملفًا قديمًا في التنزيلات.";
      }).catch(function (e) {
        msg.textContent = (blank ? "تعذر تجهيز القالب: " :
          "تعذر إنشاء الملف: ") + e.message;
      }).then(function () {
        busy = false;
        dlBtn.disabled = false; blankBtn.disabled = false;
        dlBtn.textContent = "تنزيل الامتحان في نموذج المدرسة (Word)";
      });
    }
    var bankTotals = {};
    items.forEach(function (it) {
      var bt = String(it.type || "أسئلة");
      bankTotals[bt] = (bankTotals[bt] || 0) + 1;
    });
    function refresh() {
      var nSel = Object.keys(selected).length;
      totalSel.textContent = "إجمالي الدروس المختارة (من الفصلين): " + nSel;
      typeRows.forEach(function (r) {
        var av = poolOf(r.type).length;
        var bt = bankTotals[r.type] || 0;
        r.avail.textContent = av ? "المتاح: " + av :
          !nSel ? "في بنك المادة: " + bt + " — اختر دروسًا أولًا" :
          "لا توجد أسئلة من هذا النوع في الدروس المختارة" +
            (bt ? " (في بنك المادة: " + bt + ")" : "");
        r.avail.style.color = av || !nSel ? "#4a5b73" : "#b04a4a";
        r.num.max = String(Math.max(1, av));
      });
      var exam = buildExam();
      perSpan.textContent = exam.items ? markWords(exam.per) : "";
      srcNote.textContent = (src === "app" ?
        "(الخيار الحالي: أسئلة التطبيق فقط، فهذه الخانة غير مستعملة.) " : "") +
        "اكتب كل سؤال في سطر مستقل. عند اختيار \"أسئلتي فقط\" تُبنى " +
        "المعاينة وملف الوورد ونموذج الإجابة منها وحدها، وعند " +
        "\"التطبيق + أسئلتي\" تُضاف كقسم أخير. لإظهار الإجابة في " +
        "نموذج الإجابة اكتب بعد السؤال || ثم الإجابة.";
      previewMeta.textContent = hdrVals.grade + " — الزمن: " + meta.time +
        " دقيقة — الدرجة الكلية: " + markWords(exam.meta.total) +
        " — المستوى: " + meta.level +
        " — الترويسة ورؤوس الأسئلة من نموذج المدرسة";
      preview.innerHTML = "";
      if (!exam.sections.length) {
        var p = el("p", null,
          "اختر الدروس والأنواع لترى معاينة الأسئلة هنا.");
        p.style.cssText = "color:#4a5b73";
        preview.appendChild(p);
      } else {
        exam.sections.forEach(function (sc, si) {
          var sec = el("div");
          sec.style.cssText = "margin-bottom:12px";
          var gh = el("div", null,
            "س" + (si + 1) + ") " + sc.title + " (" + sc.markText + ")");
          gh.style.cssText = "font-weight:800;font-size:17px;color:#10203a;" +
            "background:#e4eedf;border-radius:6px;padding:4px 8px;" +
            "margin-bottom:4px";
          sec.appendChild(gh);
          var noteEl = el("div", null, sc.note);
          noteEl.style.cssText = "color:#4a5b73;font-size:13px;margin-bottom:4px";
          sec.appendChild(noteEl);
          if (sc.kind === "match") {
            var md = el("div");
            md.style.cssText = "line-height:1.9";
            md.appendChild(el("div", null, "العمود (أ): " +
              sc.pairs.map(function (p, i) {
                return "(" + (i + 1) + ") " + p.a;
              }).join("    ")));
            md.appendChild(el("div", null, "العمود (ب): " +
              sc.pairs.map(function (p) {
                return "(      ) " + p.bShown;
              }).join("    ")));
            sec.appendChild(md);
          } else {
            var ol = el("ol");
            ol.style.cssText = "margin:0;padding-inline-start:22px;line-height:1.9";
            sc.items.forEach(function (it) {
              var li = el("li");
              if (it.repKey) {
                var rb = el("button", null,
                  it.canRep ? "استبدال" : "لا يوجد بديل");
                rb.type = "button"; rb.disabled = !it.canRep;
                rb.title = it.canRep ?
                  "استبدال هذا السؤال بسؤال آخر من نفس النوع من الدروس المختارة" :
                  "لا يوجد سؤال بديل متاح";
                rb.style.cssText = "font:inherit;font-size:11px;padding:0 5px;" +
                  "border-radius:6px;border:1px solid #c6d2e3;background:#fff;" +
                  "cursor:pointer;color:#1a2b45;display:inline-flex;" +
                  "margin-inline-end:6px" +
                  (it.canRep ? "" : ";opacity:0.5;cursor:not-allowed");
                rb.addEventListener("click", function () {
                  if (!it.canRep) return;
                  subOff[it.repKey] = nextOff[it.repKey] || 0;
                  nextOff[it.repKey] = (nextOff[it.repKey] || 0) + 1;
                  refresh();
                });
                li.appendChild(rb);
              }
              li.appendChild(document.createTextNode(it.q));
              if (it.o && it.o.length) {
                var od = el("div", null, it.o.map(function (op, oi) {
                  return "(" + "أبجد"[oi] + ") " + op;
                }).join("    "));
                od.style.cssText = "color:#4a5b73";
                li.appendChild(od);
              }
              for (var lk = 0; lk < (it.lines || 0); lk++) {
                var ld = el("div", null, ".".repeat(80));
                ld.style.cssText = "color:#8a97a8;overflow:hidden;white-space:nowrap";
                li.appendChild(ld);
              }
              if (sc.kind === "tf") {
                var tf = el("span", null, "  (      )");
                tf.style.cssText = "color:#4a5b73";
                li.appendChild(tf);
              }
              ol.appendChild(li);
            });
            sec.appendChild(ol);
          }
          preview.appendChild(sec);
        });
      }
      if (showAns && exam.answers.length) {
        ansCard.style.display = "";
        ansList.innerHTML = "";
        exam.answers.forEach(function (a) {
          ansList.appendChild(el("li", null, a));
        });
      } else {
        ansCard.style.display = "none";
      }
    }
    paintLessons();
    refresh();
    return wrap;
  }
  function renderTools() {
    var t = state.tools;
    var sec = el("section", "g8-tools");
    sec.style.cssText = "max-width:900px;margin:0 auto;padding:8px";
    var back = el("button", "lab-btn", state.door ? "العودة للدرس" : "العودة للمادة"); back.type = "button";
    back.addEventListener("click", function () {
      state.tools = null; state.tree = false; render();
      setTimeout(function () {
        var prep = document.querySelector(".g8-panel .g8-prep");
        if (prep) prep.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }, 60);
    });
    sec.appendChild(back);
    var h2 = el("h2", null, "أدوات تحضير الدرس — " + state.label);
    h2.style.cssText = "font-size:24px;color:#1a2b45;margin:10px 0";
    sec.appendChild(h2);
    var tabs = el("div");
    tabs.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px";
    TOOL_TABS.forEach(function (tb) {
      var b = el("button", "lab-btn" + (t.tab === tb[0] ? " is-primary" : ""), tb[1]);
      b.type = "button";
      b.addEventListener("click", function () {
        t.tab = tb[0]; render();
        setTimeout(function () {
          var h = document.querySelector(".g8-tools h2");
          if (h) h.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
      tabs.appendChild(b);
    });
    sec.appendChild(tabs);
    var cur = TOOL_TABS.filter(function (tb) { return tb[0] === t.tab; })[0];
    var card = el("div");
    card.style.cssText = "background:#fff;border:1px solid #dbe4f0;border-radius:14px;padding:16px";
    var h3 = el("h3", null, cur[1]);
    h3.style.cssText = "margin:0 0 6px;color:#1a2b45";
    card.appendChild(h3);
    var hint = el("p", null, cur[2]);
    hint.style.cssText = "color:#4a5b73;margin:0 0 10px";
    card.appendChild(hint);
    var lessons = allLessons(t.term);
    var les = lessons.filter(function (l) { return l.key === t.key; })[0] ||
      lessons[0] || null;
    if (les) t.key = les.key;
    function lessonPicker() {
      var wrap = el("div");
      var row = el("div");
      row.style.cssText = "display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap";
      [0, 1].forEach(function (ti) {
        var b = el("button", "lab-btn" + (t.term === ti ? " is-primary" : ""),
          ti === 0 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني");
        b.type = "button";
        b.addEventListener("click", function () {
          t.term = ti; t.key = (allLessons(ti)[0] || {}).key; render();
        });
        row.appendChild(b);
      });
      wrap.appendChild(row);
      var lab = el("label", null, "الدرس: ");
      lab.style.cssText = "display:block;margin-bottom:10px";
      var sel = document.createElement("select");
      sel.style.cssText = "font:inherit;padding:6px;border-radius:8px;max-width:100%";
      lessons.forEach(function (l) {
        var o = document.createElement("option");
        o.value = l.key;
        o.textContent = "الباب " + (ORD[l.door.n - 1] || l.door.n) + ": " +
          l.door.t + " / الدرس (" + (l.lesson + 1) + "): " + l.title;
        if (les && l.key === les.key) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener("change", function () { t.key = sel.value; render(); });
      lab.appendChild(sel); wrap.appendChild(lab);
      return wrap;
    }
    function list(items) {
      if (!items || !items.length) return el("p", null, "لم تُعد بعد.");
      var ul = el("ul");
      ul.style.cssText = "margin:0;padding-inline-start:20px;line-height:1.95";
      items.forEach(function (x) { ul.appendChild(el("li", null, x)); });
      return ul;
    }
    function divisionEl(full) {
      var wrap = el("div");
      [0, 1].forEach(function (ti) {
        var hh = el("h4", null, ti === 0 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني");
        hh.style.cssText = "color:#1a2b45;margin:14px 0 6px";
        wrap.appendChild(hh);
        (state.s.terms()[ti] || []).forEach(function (d) {
          var dh = el("p", null, "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t +
            " — " + d.lessons.length + " دروس");
          dh.style.cssText = "font-weight:800;color:#1a2b45;margin:10px 0 4px";
          wrap.appendChild(dh);
          if (full) {
            var ol = el("ol");
            ol.style.cssText = "margin:0;padding-inline-start:22px;line-height:1.95";
            d.lessons.forEach(function (lt) { ol.appendChild(el("li", null, lt)); });
            wrap.appendChild(ol);
          }
        });
      });
      return wrap;
    }
    function noteEl() {
      var nk = "g8-tools-note." + state.label + "." + t.tab;
      var nta = document.createElement("textarea");
      nta.style.cssText = "width:100%;min-height:110px;font:inherit;padding:10px;" +
        "border-radius:10px;border:1px solid #cfd8e6;box-sizing:border-box;margin-top:12px";
      nta.placeholder = "ملاحظاتك على " + cur[1] + " (تُحفظ في جهازك تلقائيًا)";
      nta.setAttribute("aria-label", "ملاحظات " + cur[1]);
      try { nta.value = localStorage.getItem(nk) || ""; } catch (e) {}
      nta.addEventListener("input", function () {
        try { localStorage.setItem(nk, nta.value); } catch (e) {}
      });
      return nta;
    }
    /* طباعة التحضير باختيار الأبواب والدروس وتحديد الكل كما العلوم:
       الأهداف والتمهيد داخل المطبوع رغم إلغاء تبويبيهما */
    function printPicker() {
      var wrap = el("div");
      wrap.style.cssText = "background:#f4f8fc;border:1px solid #dbe4f0;" +
        "border-radius:10px;padding:12px;margin-top:14px";
      wrap.appendChild(el("b", null, "طباعة تحضير الدروس المختارة"));
      var note = el("p", null,
        "اختر أبوابًا ودروسًا أو حدّد الكل، ثم اطبع تحضيرها (أهداف وتمهيد وعرض زبدة الكراسة وتقويم).");
      note.style.cssText = "color:#4a5b73;font-size:13px;margin:6px 0";
      wrap.appendChild(note);
      var boxes = [];
      [0, 1].forEach(function (ti) {
        var hh = el("h4", null, ti === 0 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني");
        hh.style.cssText = "color:#1a2b45;margin:12px 0 6px";
        wrap.appendChild(hh);
        (state.s.terms()[ti] || []).forEach(function (d) {
          var dh = el("label");
          dh.style.cssText = "display:flex;gap:6px;align-items:center;font-weight:800;color:#1a2b45;margin:8px 0 4px";
          var dc = document.createElement("input"); dc.type = "checkbox";
          dh.appendChild(dc);
          dh.appendChild(el("span", null, "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t));
          wrap.appendChild(dh);
          var mine = [];
          d.lessons.forEach(function (lt, li) {
            var lab = el("label");
            lab.style.cssText = "display:flex;gap:6px;align-items:center;margin:3px 18px 3px 0;line-height:1.7";
            var cb = document.createElement("input"); cb.type = "checkbox";
            cb.dataset.term = ti; cb.dataset.door = d.n; cb.dataset.lesson = li;
            cb.checked = !!(les && t.term === ti && les.door.n === d.n && les.lesson === li);
            lab.appendChild(cb);
            lab.appendChild(el("span", null, "الدرس (" + (li + 1) + "): " + lt));
            wrap.appendChild(lab);
            boxes.push(cb); mine.push(cb);
          });
          dc.addEventListener("change", function () {
            mine.forEach(function (cb) { cb.checked = dc.checked; });
          });
        });
      });
      var row = el("div");
      row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:12px";
      function addBtn(label, cls, fn) {
        var b = el("button", "lab-btn" + (cls ? " " + cls : ""), label);
        b.type = "button"; b.addEventListener("click", fn); row.appendChild(b);
      }
      addBtn("تحديد الكل", "", function () {
        boxes.forEach(function (cb) { cb.checked = true; }); });
      addBtn("إلغاء الكل", "", function () {
        boxes.forEach(function (cb) { cb.checked = false; }); });
      addBtn("طباعة التحضير المختار", "is-primary", function () {
        var picked = boxes.filter(function (cb) { return cb.checked; });
        if (!picked.length) { toast("اختر درسًا واحدًا على الأقل"); return; }
        var pickedItems = picked.map(function (cb) {
          var ti = +cb.dataset.term, dn = +cb.dataset.door, li = +cb.dataset.lesson;
          var door = (state.s.terms()[ti] || []).filter(function (d) {
            return d.n === dn; })[0];
          return { ti: ti, item: { door: door, lesson: li,
            title: door.lessons[li],
            key: (ti + 1) + ":" + dn + "." + (li + 1) } };
        });
        /* النموذج المختار يُطبع فيه فعلًا لكل درس مختار،
           لا ورقة عامة — وبلا مرفوع يُستخدم المدمج كما العلوم */
        prepB64().then(function (b64) {
          return Promise.all(pickedItems.map(function (x) {
            return (b64 ? templateHtml(b64, x.item,
              toolLc(x.item.key), x.ti) :
              prepGenHtml(x.item, toolLc(x.item.key), x.ti))
              .then(function (h) {
                return "<div style=\"page-break-after:always\">" + h +
                  "</div>";
              });
          })).then(function (parts) {
            printHtml("تحضير " + state.label, parts.join(""));
          });
        }).catch(function (e) {
          toast("تعذر تجهيز الطباعة: " + e.message);
        });
      });
      wrap.appendChild(row);
      return wrap;
    }
    if (t.tab === "plan") {
      card.appendChild(lessonPicker());
      var lc = les ? toolLc(les.key) : {};
      if (les) card.appendChild(prepTemplatePanel(les, lc, t.term));
      card.appendChild(printPicker());
      var th = el("h4", "g8-sci-planhead", "الجدول الزمني الدراسي — الأبواب والدروس");
      th.style.cssText = "color:#1a2b45;margin:16px 0 6px";
      card.appendChild(th);
      card.appendChild(divisionEl(false));
      card.appendChild(noteEl());
    } else if (t.tab === "split") {
      card.appendChild(divisionEl(true));
      card.appendChild(noteEl());
    } else if (t.tab === "grades") {
      var gp = el("p", null,
        "توزيع الدرجات ومعايير التقييم لمادة " + state.label +
        ": أبواب المادة ودروسها بالفصلين تحت، واكتب توزيعك وملاحظات " +
        "الدرجات في المربع فيُحفظ في جهازك تلقائيًا.");
      gp.style.cssText = "color:#4a5b73;margin:0 0 10px";
      card.appendChild(gp);
      card.appendChild(divisionEl(false));
      var gk = "g8-tools-grades." + state.label;
      var ta = document.createElement("textarea");
      ta.style.cssText = "width:100%;min-height:220px;font:inherit;padding:10px;" +
        "border-radius:10px;border:1px solid #cfd8e6;box-sizing:border-box";
      ta.placeholder = "اكتب توزيع الدرجات هنا، مثال: أعمال فصلية …، اختبار …، امتحان نهائي …";
      ta.setAttribute("aria-label", "الدرجات");
      try { ta.value = localStorage.getItem(gk) || ""; } catch (e) {}
      ta.addEventListener("input", function () {
        try { localStorage.setItem(gk, ta.value); } catch (e) {}
      });
      card.appendChild(ta);
      var gn = el("p", null, "يُحفظ ما تكتبه هنا في جهازك تلقائيًا.");
      gn.style.cssText = "color:#4a5b73";
      card.appendChild(gn);
    } else if (t.tab === "exams") {
      card.appendChild(examPanel(les, t.term));
    }
    sec.appendChild(card);
    panel.appendChild(sec);
  }
  function syncPrepTile() {
    /* خانة أدوات تحضير الدرس في «المزيد» ظاهرة في كل المواد */
    document.querySelectorAll(".tiles button").forEach(function (b) {
      if (b.textContent.trim() === "أدوات تحضير الدرس")
        b.style.display = "";
    });
  }
  function render() {
    document.documentElement.classList.toggle("g8-tool", !!state.view);
    panel.innerHTML = "";
    panel.appendChild(hero());
    if (!state.door && !state.tools) panel.appendChild(statsBar());
    if (state.soon) renderSoon();
    else if (state.tools) renderTools();
    else if (!state.door) renderDoors();
    else renderLesson();
    document.querySelectorAll(".g8-tree-wrap").forEach(function (w) { w.remove(); });
    document.body.classList.toggle("g8-tree-open", !!(state.tree && !state.soon));
    if (state.tree && !state.soon) document.body.appendChild(renderTree());
    syncPrepTile();
    syncNav();
  }
  function renderDoors() {
    panel.appendChild(el("h2", "hd-h", "أبواب " + (state.term === 0 ? "الفصل الأول" : "الفصل الثاني")));
    var wrap = el("div", "hd-chs g8-doors");
    state.s.terms()[state.term].forEach(function (d) {
      var btn = el("button", "hd-ch"); btn.type = "button";
      var num = el("span", "ds-door-num", String(d.n)); num.setAttribute("aria-hidden", "true");
      btn.appendChild(num);
      var top = el("div", "top");
      top.innerHTML = ICONS.book;
      top.appendChild(el("em", null, "الباب " + (ORD[d.n - 1] || d.n)));
      btn.appendChild(top);
      var bd = el("div", "bd");
      bd.appendChild(el("b", null, d.t));
      bd.appendChild(el("small", null, d.lessons.length + " دروس"));
      btn.appendChild(bd);
      btn.addEventListener("click", function () {
        state.door = d; state.lesson = 0; state.view = null; state.openDoor = d.n; render();
        window.scrollTo(0, 0);
      });
      wrap.appendChild(btn);
    });
    panel.appendChild(wrap);
  }
  function lessonKey() { return (state.term + 1) + ":" + state.door.n + "." + (state.lesson + 1); }
  function isTeacher() { try { return sessionStorage.getItem("lab-role.v1") === "teacher"; } catch (e) { return false; } }
  function navLabel(b){return (b.innerText||"").trim().replace(/\s+/g," ");}
  function syncNav(){
    if(!state) return;
    var want = state.view==="act" ? "الأنشطة" : state.view==="bank" ? "تدريب" :
      state.door ? "الدروس" : "الرئيسية";
    document.querySelectorAll(".lab-nav button:not(.ui-more)").forEach(function(b){
      b.classList.toggle("on", navLabel(b)===want);});
    var more=document.querySelector(".lab-nav .ui-more");
    if(more && !document.body.classList.contains("ui-sheet-open")) more.classList.remove("on");
  }
  function toast(msg){
    var t=document.querySelector(".g8-toast"); if(t)t.remove();
    t=el("div","g8-toast",msg); t.setAttribute("role","status");
    document.body.appendChild(t);
    setTimeout(function(){t.classList.add("show");},10);
    setTimeout(function(){t.remove();},3200);
  }
  var VIEWS = { act: "نشاط تفاعلي", slides: "عرض تقديمي", video: "فيديو المفهوم العام", video2: "شرح الكتاب خطوة خطوة",
    summary: "ملخص الدرس", map: "خريطة مفاهيم", ex: "مثال محلول", bank: "أسئلة وتدريبات", sol: "حلول التمارين",
    practical: "نشاط عملي", game: "لعبة تعليمية", review: "لعبة مراجعة", test: "اختبار الدرس",
    talqeen: "تلقين القرآن", tasmia: "تسميع القرآن" };
  function renderLesson() {
    markStarted();
    var d = state.door, key = lessonKey();
    var lc = state.s.lc()[state.s.lcKey(key)] || {};
    var x = state.s.x()[key] || {};
    var sec = el("section", "lab-lesson");
    var lh = el("div", "lab-lh");
    lh.appendChild(el("span", "lab-chip-ch", "الباب " + (ORD[d.n - 1] || d.n) + ": " + d.t));
    var lt = el("div", "lab-lt");
    lt.appendChild(el("span", "lab-no", "الدرس (" + (state.lesson + 1) + ")"));
    lt.appendChild(el("h2", null, d.lessons[state.lesson]));
    lh.appendChild(lt); sec.appendChild(lh);
    var body = el("div", "lab-body");
    var lgrid = el("div", "lab-lgrid");
    var lmain = el("div", "lab-lmain");
    lgrid.appendChild(lmain); body.appendChild(lgrid);
    if (!state.view) {
      /* خانة تحضير الدرس بخصائصها كما في العلوم حرفيًا (قرار
         عبدالله 2026-12-21): للأستاذ فقط، أكورديون أهداف الدرس /
         مقدمة وتمهيد / عرض الدرس / التقويم، من بيانات الدرس
         الفعلية دون اختراع؛ ما لا بيانات له يظهر «لم تُعد بعد». */
      if (isTeacher()) {
        var evalQs = prepEvalQs(lc, state.label, state.term, d.n, state.lesson);
        function prepList(items, ordered) {
          if (!items.length) return el("p", null, "لم تُعد بعد.");
          var wrap = el("div"), ul = null;
          function newUl() { ul = el(ordered ? "ol" : "ul");
            ul.style.cssText = "margin:0;padding-inline-start:20px;line-height:1.9";
            wrap.appendChild(ul); }
          newUl();
          items.forEach(function (t) {
            if (String(t).indexOf("## ") === 0) {
              var hh = el("h4", null, String(t).slice(3));
              hh.style.cssText = "margin:10px 0 4px;color:#1a2b45;font-size:15px";
              wrap.appendChild(hh); newUl();
            } else ul.appendChild(el("li", null, t));
          });
          return wrap;
        }
        function prepOrigEl(box) {
          if (box === "goals") return prepList((lc.goals || []).slice(0, 3));
          if (box === "intro") return lc.intro ?
            (Array.isArray(lc.intro) ? prepList(lc.intro.slice(0, 2)) : el("p", null, lc.intro)) :
            el("p", null, "لم يُعدّ بعد.");
          if (box === "show") {
            var lines2 = window.__prepShowLines ?
              window.__prepShowLines(lc.summary, prepSections(lc)) :
              (lc.summary || []).slice(0, 6);
            return lines2.length ? prepList(lines2) :
              el("p", null, "لم يُعدّ بعد.");
          }
          return evalQs.length ? prepList(evalQs, true) :
            el("p", null, "لا أسئلة تقويم لهذا الدرس بعد.");
        }
        var prepId = state.label + "|" + key;
        if (state.prepFor !== prepId) {
          state.prepFor = prepId; state.prepOpen = true; state.prepBox = "goals";
        }
        var prep = el("section", "g8-prep");
        prep.setAttribute("aria-label", "أدوات تحضير الدرس");
        var ph = el("button", null, "");
        ph.type = "button";
        ph.style.cssText = "display:block;width:100%;text-align:right;background:none;border:0;" +
          "margin:0 0 8px;padding:6px 0;font:inherit;font-size:17px;font-weight:800;color:#1a2b45;" +
          "cursor:pointer;touch-action:manipulation;position:relative;z-index:2";
        prep.appendChild(ph);
        var toolsBtn = el("button", "lab-btn is-primary",
          "فتح أدوات تحضير الدرس");
        toolsBtn.type = "button";
        toolsBtn.style.cssText = "display:block;margin:0 0 10px";
        toolsBtn.addEventListener("click", function () { openTools("plan"); });
        prep.appendChild(toolsBtn);
        var pgrid = el("div");
        pgrid.style.cssText = "display:" + (state.prepOpen ? "grid" : "none") + ";gap:8px";
        function paintPh() {
          ph.textContent = "أدوات تحضير الدرس (للأستاذ فقط) " +
            (state.prepOpen ? "▼" : "◀");
        }
        paintPh();
        ph.addEventListener("click", function () {
          state.prepOpen = !state.prepOpen;
          pgrid.style.display = state.prepOpen ? "grid" : "none";
          paintPh();
        });
        var boxPainters = [];
        PREP_BOXES.forEach(function (pb) {
          var box = pb[0], orig = prepOrig(lc, box, evalQs);
          var edited = prepGet(state.label, key, box);
          var wrap = el("div");
          var btn = el("button"); btn.type = "button";
          btn.style.cssText = "display:flex;width:100%;align-items:center;gap:8px;" +
            "background:#eef3fb;border:1px solid #cfd8e6;border-radius:10px;" +
            "padding:10px 12px;font:inherit;font-weight:800;color:#1a2b45;" +
            "cursor:pointer;text-align:right;touch-action:manipulation;position:relative;z-index:2";
          var lab = el("span", null, pb[1] + (edited != null ? " (معدَّلة)" : ""));
          lab.style.flex = "1";
          var arrow = el("span", null, "▼");
          btn.appendChild(lab); btn.appendChild(arrow);
          var body = el("div", "g8-prep-body");
          body.style.cssText = "padding:10px 6px";
          if (edited != null) {
            var badge = el("p", null, "نسختك المعدَّلة — محفوظة في جهازك.");
            badge.style.cssText = "margin:0 0 6px;color:#8a5a00;font-size:13px;font-weight:700";
            body.appendChild(badge);
            body.appendChild(prepTextEl(edited, box));
          } else {
            body.appendChild(prepOrigEl(box));
          }
          var row = el("div");
          row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:10px";
          var editBtn = el("button", "lab-btn", "تعديل هذه الخانة");
          editBtn.type = "button";
          var restoreBtn = el("button", "lab-btn", "استعادة الأصل");
          restoreBtn.type = "button";
          restoreBtn.disabled = edited == null;
          if (edited == null) restoreBtn.style.opacity = ".55";
          row.appendChild(editBtn); row.appendChild(restoreBtn);
          body.appendChild(row);
          var editDiv = el("div");
          editDiv.style.display = "none";
          var hint = el("p", null, box === "show" ?
            "عدّل ملخص ما يكتبه الطالب في الكراسة: كل نقطة في سطر يبدأ بـ«- »." :
            "كل نقطة أو سؤال في سطر وحده. الحفظ في جهازك فقط، والأصل يرجع بزر استعادة الأصل.");
          hint.style.cssText = "color:#4a5b73;font-size:13px;margin:10px 0 6px";
          editDiv.appendChild(hint);
          var ta = document.createElement("textarea");
          ta.setAttribute("aria-label", "تعديل " + pb[1]);
          ta.style.cssText = "width:100%;min-height:180px;font:inherit;padding:10px;" +
            "border-radius:10px;border:1px solid #cfd8e6;box-sizing:border-box;line-height:1.9";
          editDiv.appendChild(ta);
          var erow = el("div");
          erow.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:8px";
          var saveBtn = el("button", "lab-btn is-primary", "حفظ التعديل");
          saveBtn.type = "button";
          var cancelBtn = el("button", "lab-btn", "إلغاء");
          cancelBtn.type = "button";
          erow.appendChild(saveBtn); erow.appendChild(cancelBtn);
          editDiv.appendChild(erow);
          body.appendChild(editDiv);
          editBtn.addEventListener("click", function () {
            ta.value = edited != null ? edited : orig;
            editDiv.style.display = "";
            editBtn.style.display = "none";
            ta.focus();
          });
          cancelBtn.addEventListener("click", function () {
            editDiv.style.display = "none";
            editBtn.style.display = "";
          });
          saveBtn.addEventListener("click", function () {
            var text = ta.value.trim();
            if (!text || text === orig.trim()) {
              prepSet(state.label, key, box, null);
              toast("رجعت الخانة إلى الأصل");
            } else {
              prepSet(state.label, key, box, text);
              toast("حُفظ تعديلك في جهازك");
            }
            state.prepOpen = true; state.prepBox = box;
            render();
          });
          restoreBtn.addEventListener("click", function () {
            prepSet(state.label, key, box, null);
            toast("استُعيد أصل الخانة");
            state.prepOpen = true; state.prepBox = box;
            render();
          });
          function paintBox() {
            var open = state.prepBox === box;
            body.style.display = open ? "" : "none";
            btn.setAttribute("aria-expanded", open ? "true" : "false");
            arrow.textContent = open ? "▲" : "▼";
          }
          boxPainters.push(paintBox);
          btn.addEventListener("click", function () {
            state.prepBox = state.prepBox === box ? "" : box;
            boxPainters.forEach(function (f) { f(); });
            if (state.prepBox === box) setTimeout(function () {
              btn.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 60);
          });
          paintBox();
          wrap.appendChild(btn); wrap.appendChild(body);
          pgrid.appendChild(wrap);
        });
        prep.appendChild(pgrid);
        prep.appendChild(planTimerEl());
        lmain.appendChild(prep);
      }
      var secs = el("div", "lab-sections");
      /* شرح التحضير يُحقن لاحقًا في lc.prep.sections بلا إعادة بناء؛
         قبل وصوله يظهر تنبيه صادق ولا يُخترع شرح. */
      var lessonSections = (lc.prep && (lc.prep.sections || []).length) ?
        lc.prep.sections : (lc.sections || []);
      if (!lessonSections.length) {
        var prepSoon = el("div", "g8-soon",
          lc.sourceNote || "شرح تحضير هذا الدرس قيد الإعداد.");
        secs.appendChild(prepSoon);
      }
      lessonSections.forEach(function (s, i) {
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
      head.appendChild(el("h3", null, state.view.indexOf("answers") === 0 ?
        ((lc.answers || [])[+state.view.slice(7)] || {}).label || "إجابات أسئلة الباب" :
        state.s.videoDir2 ? VIEWS[state.view] :
        (/^video\d+$/.test(state.view) ?
          (((state.s.videoParts || {})[state.door.n + "-" + (state.lesson + 1)] || [])
            [+state.view.slice(5)] || {}).label || "فيديو تعليمي" :
        (state.view === "video" ? "فيديو تعليمي" : VIEWS[state.view]))));
      lmain.appendChild(head);
      lmain.appendChild(renderView(lc, x));
    }
    sec.appendChild(body);
    var media = el("div", "lab-media");
    var parts = (state.s.videoParts || {})[state.door.n + "-" + (state.lesson + 1)];
    var cards = state.s.videoDir2 ?
      [["act", "نشاط تفاعلي"], ["slides", "عرض تقديمي"], ["video", "فيديو المفهوم العام"], ["video2", "شرح الكتاب خطوة خطوة"]] :
      parts ?
      [["act", "نشاط تفاعلي"], ["slides", "عرض تقديمي"]].concat(
        parts.map(function (p, pi) { return ["video" + pi, p.label]; })) :
      [["act", "نشاط تفاعلي"], ["slides", "عرض تقديمي"], ["video", "فيديو تعليمي"]];
    (lc.answers || []).forEach(function (a, ai) { cards.push(["answers" + ai, a.label]); });
    /* مادة القرآن: تلقين وتسميع داخل الدرس نفسه بآلية عامة
       (grade8/quran8-talqeen.js) تعمل على آيات أي درس تُدخل لاحقًا */
    if (state.label === "القرآن الكريم" && (window.__QR8_VERSES || {})[key])
      cards = [["talqeen", "تلقين القرآن"], ["tasmia", "تسميع القرآن"]].concat(cards);
    cards.forEach(function (df) {
      var t = el("button", "lab-mcard" + (state.view === df[0] ? " on" : "")); t.type = "button";
      t.appendChild(el("span", "lab-mlabel", df[1]));
      /* أيقونات تحت الدرس موحدة على العلوم وباقي المواد في كل
         المواد بما فيها التربية الإسلامية (قرار عبدالله
         2026-12-22): نفس البطاقات المصغرة ونفس خانات الأيقونات. */
      var th = el("div", "lab-th " + (df[0] === "act" ? "exp" : df[0].indexOf("video") === 0 || df[0].indexOf("answers") === 0 ? "video" : df[0]));
      th.innerHTML = thumb(df[0].indexOf("video") === 0 || df[0].indexOf("answers") === 0 ? "video" :
        df[0] === "talqeen" ? "video" : df[0] === "tasmia" ? "act" : df[0]);
      t.appendChild(th);
      t.addEventListener("click", function () { state.view = df[0]; state.slide = 0; state.zoom = 1; render(); });
      media.appendChild(t);
    });
    lmain.appendChild(media);
    var actions = el("div", "lab-actions");
    [["summary", "ملخص الدرس", "a-blue"], ["map", "خريطة مفاهيم", "a-pink"],
     ["ex", "مثال محلول", "a-green"], ["practical", "نشاط عملي", "a-orange"],
     ["game", "لعبة تعليمية", "a-purple"], ["review", "لعبة مراجعة", "a-orange"],
     ["bank", "أسئلة وتدريبات", "a-sky"], ["test", "اختبار الدرس", "a-purple"]]
     .concat(state.label === "الرياضيات" ? [["sol", "حلول التمارين", "a-green"]] : [])
     .forEach(function (df) {
      var t = el("button", "lab-act-btn " + df[2] + (state.view === df[0] ? " on" : "")); t.type = "button";
      t.innerHTML = ICONS[df[0]];
      t.appendChild(document.createTextNode(df[1]));
      t.addEventListener("click", function () { state.view = df[0]; render(); });
      actions.appendChild(t);
    });
    lmain.appendChild(actions);
    panel.appendChild(sec);
    var fab = el("button", "ui-treefab g8-fab", "☰ قائمة الدروس"); fab.type = "button";
    fab.addEventListener("click", function () { state.tree = true; state.openDoor = d.n; render(); });
    panel.appendChild(fab);
  }
  /* خاناتا الفصلين داخل قائمة الدروس (كانت مستدعاة بلا تعريف
     فتنهار القائمة عند فتحها — سبب من أسباب موت الشريط الأسفل) */
  function termsBar() {
    var bar = el("div", "g8-sem g8-tree-terms");
    bar.setAttribute("role", "tablist"); bar.setAttribute("aria-label", "الفصل الدراسي");
    ["الفصل الأول", "الفصل الثاني"].forEach(function (t2, i) {
      var b = el("button", "hd-chip" + (i === state.term ? " on" : ""), t2); b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === state.term ? "true" : "false");
      b.addEventListener("click", function () {
        state.term = i; state.door = null; state.lesson = null; state.view = null;
        state.openDoor = ((progInfo().next || {}).door || {}).n || null;
        render();
      });
      bar.appendChild(b);
    });
    return bar;
  }
  function renderTree() {
    var wrap = el("div", "g8-tree-wrap");
    wrap.addEventListener("click", function (e) { if (e.target === wrap) { state.tree = false; render(); } });
    var tree = el("aside", "lab-tree g8-tree");
    tree.setAttribute("aria-label", "محتوى المنهج");
    var h2 = el("h2"); h2.innerHTML = ICONS.book;
    h2.appendChild(document.createTextNode(state.label + " — محتوى المنهج"));
    tree.appendChild(h2);
    tree.appendChild(termsBar());
    var part = el("button", "lab-part"); part.type = "button";
    part.appendChild(el("span", null, "الصف الثامن"));
    tree.appendChild(part);
    state.s.terms()[state.term].forEach(function (d) {
      var ch = el("div", "lab-ch" + (state.door && state.door.n === d.n ? " cur" : ""));
      var btn = el("button", "lab-ch-btn"); btn.type = "button";
      btn.setAttribute("aria-expanded", state.openDoor === d.n ? "true" : "false");
      var icoSpan = el("span", "lab-ch-ico ico-8" + d.n); icoSpan.innerHTML = ICONS.book;
      btn.appendChild(icoSpan);
      var t = el("span", "lab-ch-t");
      t.appendChild(el("small", null, "الباب " + (ORD[d.n - 1] || d.n) + ":"));
      t.appendChild(el("b", null, d.t));
      btn.appendChild(t);
      btn.appendChild(el("span", "lab-ch-n", d.lessons.length + " دروس"));
      btn.addEventListener("click", function () {
        state.openDoor = state.openDoor === d.n ? null : d.n; render();
      });
      ch.appendChild(btn);
      if (state.openDoor === d.n) {
        var ul = el("ul", "lab-ls");
        d.lessons.forEach(function (l, i) {
          var li = el("li");
          var lb = el("button", state.door && state.door.n === d.n && state.lesson === i ? "on" : "");
          lb.type = "button";
          lb.appendChild(el("span", "lab-radio"));
          lb.appendChild(el("span", null, "الدرس (" + (i + 1) + "): " + l));
          lb.appendChild(el("em", "lab-live", "متاح"));
          lb.addEventListener("click", function () {
            state.door = d; state.lesson = i; state.view = null; state.tree = false; state.tools = null; render();
            window.scrollTo(0, 0);
          });
          li.appendChild(lb); ul.appendChild(li);
        });
        ch.appendChild(ul);
      }
      tree.appendChild(ch);
    });
    var close = el("button", "lab-btn g8-tree-close", "إغلاق القائمة"); close.type = "button";
    close.addEventListener("click", function () { state.tree = false; render(); });
    tree.appendChild(close);
    wrap.appendChild(tree);
    return wrap;
  }

  /* أيقونات العلوم كلها في باقي المواد (قرار عبدالله 2026-12-21):
     نشاط عملي ولعبة تعليمية ولعبة مراجعة واختبار الدرس، محتواها
     من بيانات الدرس نفسه: أقسامه وبنك أسئلته ونشاطه، بلا اختراع
     سؤال أو إجابة؛ وغياب المصدر يظهر «قيد الإعداد» بصدق. */
  var QB_KEY = { "الرياضيات": "math", "اللغة العربية": "arabic",
    "اللغة الإنجليزية": "english", "التربية الإسلامية": "islamic",
    "القرآن الكريم": "quran", "الحاسوب": "computer",
    "الجغرافيا": "geography", "التاريخ": "history" };
  function lessonSections(lc) {
    return (lc.prep && (lc.prep.sections || []).length) ?
      lc.prep.sections : (lc.sections || []);
  }
  function cleanTxt(t) { return String(t == null ? "" : t).replace(/\*\*/g, "").trim(); }
  function qbItems() {
    /* بنك الدرس هو بنك خانة التدريب نفسه (عبدالله 2026-12-21):
       أسئلة الدرس تحته، وتجمع كلها في التدريب العام */
    try {
      if (window.__QB8_UI && QB_KEY[state.label])
        return window.__QB8_UI.bank(QB_KEY[state.label]).filter(function (it) {
          return it._term === state.term + 1 && it._doorNum === state.door.n &&
            it._lessonNum === state.lesson + 1 && cleanTxt(it.q);
        }).map(function (it) {
          return { type: it.type || "أسئلة", q: cleanTxt(it.q),
            a: it.a == null ? null : cleanTxt(it.a), src: it.src || "" };
        });
    } catch (e) {}
    return [];
  }
  function shuffleArr(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  /* أزواج مصطلح/معنى من أقسام الدرس (مفردات الإنجليزية والقرآن
     وأشباهها: «كلمة — معنى» أو «كلمة: معنى») */
  function termPairs(lc) {
    var out = [], seen = {};
    lessonSections(lc).forEach(function (sec) {
      (sec.b || []).forEach(function (b) {
        var m = /^([^—:：]{2,60}?)\s*(?:—|:|：)\s*(.{3,160})$/.exec(cleanTxt(b));
        var term = m ? m[1].trim() : "";
        if (m && !seen[term] && term.split(/\s+/).length <= 4 &&
            !/^(أولا|ثانيا|ثالثا|رابعا|خامسا|سادسا|سابعا|ثامنا|الإجابة|أكمل|أ-|ب-|ج-|السؤال|شرح الدرس|العرض|مثال|ملاحظة)/.test(term) &&
            term.indexOf("؟") < 0 && m[2].trim().length <= 90 &&
            !/^(شمالا|جنوبا|شرقا|غربا|أيضا|لذلك|لكن|حيث|عندما|بينما)$/.test(term)) {
          seen[term] = 1; out.push([term, m[2].trim()]);
        }
      });
    });
    return out;
  }
  /* مجموعة أسئلة اختيار قابلة للتصحيح الفوري من مصادر الدرس:
     نشاطه الاختياري، صح/خطأ بنكه بإجابته، ومطابقة مصطلحاته */
  function quizPool(lc, x) {
    var pool = [];
    ((x.activity && x.activity.items) || []).forEach(function (it) {
      if (it.opts && it.opts[it.ans] != null)
        pool.push({ q: it.q, opts: it.opts.slice(), ans: it.ans, why: it.why || "" });
    });
    qbItems().forEach(function (it) {
      if (it.type === "صح أو خطأ" && it.a) {
        var t = /صحيح|✓/.test(it.a) && !/✗/.test(it.a),
            f = /خاطئ|خطأ|✗/.test(it.a) && !/✓/.test(it.a);
        if (t !== f) pool.push({ q: it.q, opts: ["صحيحة ✓", "خاطئة ✗"],
          ans: t ? 0 : 1, why: it.a });
      }
    });
    var pairs = termPairs(lc);
    if (pairs.length >= 3) pairs.slice(0, 8).forEach(function (pr, i) {
      var others = shuffleArr(pairs.filter(function (_, j) { return j !== i; }))
        .slice(0, 3).map(function (o) { return o[1]; });
      var opts = shuffleArr([pr[1]].concat(others));
      pool.push({ q: "ما معنى: " + pr[0] + "؟", opts: opts,
        ans: opts.indexOf(pr[1]), why: pr[0] + " — " + pr[1] });
    });
    /* مطابقة نقطة شرح بعنوان قسمها من أقسام الدرس نفسه */
    var secs = lessonSections(lc).filter(function (sec) {
      return sec.h && (sec.b || []).length && cleanTxt(sec.b[0]).length > 25;
    });
    if (secs.length >= 3) secs.slice(0, 6).forEach(function (sec, i) {
      var heads = shuffleArr(secs.map(function (o) { return o.h; }));
      pool.push({ q: "إلى أي قسم من الدرس تنتمي هذه النقطة؟ «" +
          cleanTxt(sec.b[0]).slice(0, 180) + "»",
        opts: heads, ans: heads.indexOf(sec.h), why: "قسم: " + sec.h });
    });
    return pool;
  }
  function quizCard(it, i, onDone) {
    var q = el("div", "g8-q");
    q.appendChild(el("div", "g8-qtext", (i + 1) + ". " + it.q));
    var done = false;
    it.opts.forEach(function (o, oi) {
      var ob = el("button", "g8-opt", o); ob.type = "button";
      ob.addEventListener("click", function () {
        if (done) return;
        ob.classList.add(oi === it.ans ? "right" : "wrong");
        if (oi === it.ans) {
          done = true;
          q.querySelectorAll(".g8-opt").forEach(function (e, ei) {
            if (ei === it.ans) e.classList.add("right"); });
          var w = q.querySelector(".g8-ans"); if (w) w.classList.add("on");
          if (onDone) onDone(true);
        } else if (onDone) onDone(false);
      });
      q.appendChild(ob);
    });
    if (it.why) q.appendChild(el("div", "g8-ans", "أحسنت، ما شاء الله — " + it.why));
    return q;
  }
  function scoreBox(total) {
    var box = el("div", "g8-done-banner");
    box.textContent = "نتيجتك: 0 من " + total;
    var right = 0, answered = {};
    box._hit = function (i, ok) {
      if (!ok || answered[i]) return;
      answered[i] = 1; right++;
      box.textContent = right === total ?
        "أحسنت، ما شاء الله — أكملتها كلها: " + right + " من " + total + " 🎉" :
        "نتيجتك: " + right + " من " + total;
      box.classList.toggle("complete", right === total);
    };
    return box;
  }

  /* عروض القرآن الكريم ثامن (القلم والملك) 2026-12-21 بقرار عبدالله:
     8 شرائح لكل درس من أقسام درسه نفسه، بصور قرآنية مرسومة
     (مصحف وقوس وقبة وفانوس ونجوم وقلم) بلا ذوات أرواح إطلاقًا،
     خلفية فاتحة، مقدمة وشرح وتقويم عام بلا إجابات وخاتمة. */
  function quranArt(kind) {
    var arts = {
      mushaf: '<path d="M60 92c-14-8-30-10-44-6V30c14-4 30-2 44 6 14-8 30-10 44-6v56c-14-4-30-2-44 6z" fill="#fff8e7" stroke="#b8860b" stroke-width="3"/><path d="M60 36v56" stroke="#b8860b" stroke-width="3"/><path d="M28 44c8-2 16-1 24 3M28 56c8-2 16-1 24 3M28 68c8-2 16-1 24 3M68 47c8-4 16-5 24-3M68 59c8-4 16-5 24-3M68 71c8-4 16-5 24-3" stroke="#0f766e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 96h36l-6 10H48z" fill="#0f766e"/>',
      arch: '<path d="M28 104V52c0-22 14-38 32-44 18 6 32 22 32 44v52" fill="none" stroke="#0f766e" stroke-width="6"/><path d="M40 104V56c0-16 9-28 20-33 11 5 20 17 20 33v48" fill="#e6f4f1" stroke="#b8860b" stroke-width="3"/><circle cx="60" cy="52" r="10" fill="#f2c14e"/><path d="M60 30v-8M42 38l-6-6M78 38l6-6" stroke="#b8860b" stroke-width="3" stroke-linecap="round"/>',
      dome: '<path d="M60 14c4 10 22 16 22 34H38c0-18 18-24 22-34z" fill="#0f766e"/><rect x="30" y="48" width="60" height="8" rx="3" fill="#b8860b"/><rect x="36" y="56" width="48" height="42" fill="#fff8e7" stroke="#b8860b" stroke-width="3"/><path d="M52 98V76c0-6 4-10 8-10s8 4 8 10v22" fill="#0f766e"/><rect x="18" y="34" width="8" height="64" fill="#0f766e"/><path d="M22 22l6 12H16z" fill="#b8860b"/><rect x="94" y="34" width="8" height="64" fill="#0f766e"/><path d="M98 22l6 12H92z" fill="#b8860b"/>',
      lantern: '<path d="M60 8v12" stroke="#b8860b" stroke-width="4"/><path d="M42 34c6-8 12-12 18-14 6 2 12 6 18 14" fill="none" stroke="#b8860b" stroke-width="4"/><path d="M40 34h40l6 52c-16 8-36 8-52 0z" fill="#fff3cf" stroke="#b8860b" stroke-width="3"/><circle cx="60" cy="60" r="13" fill="#f2c14e"/><path d="M60 40v40M42 50h36M42 72h36" stroke="#b8860b" stroke-width="2"/><path d="M48 94h24l-4 12H52z" fill="#0f766e"/>',
      stars: '<path d="M78 18a34 34 0 1 0 22 52A40 40 0 0 1 78 18z" fill="#f2c14e"/><path d="M34 26l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM96 66l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM48 82l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#0f766e"/>',
      pen: '<path d="M84 14l22 22-52 52-24 8 8-24z" fill="#fff8e7" stroke="#b8860b" stroke-width="3"/><path d="M74 24l22 22M38 68L24 96l28-14" stroke="#0f766e" stroke-width="4" fill="none"/><path d="M18 108h84" stroke="#0f766e" stroke-width="4" stroke-linecap="round"/>',
      beads: '<circle cx="60" cy="58" r="38" fill="none" stroke="#b8860b" stroke-width="3" stroke-dasharray="1 10" stroke-linecap="round"/><circle cx="60" cy="20" r="6" fill="#0f766e"/><circle cx="98" cy="58" r="6" fill="#0f766e"/><circle cx="22" cy="58" r="6" fill="#0f766e"/><path d="M60 96v14M52 110h16" stroke="#b8860b" stroke-width="4" stroke-linecap="round"/>',
      kaaba: '<path d="M28 42l32-16 32 16v52l-32 14-32-14z" fill="#243447"/><path d="M28 42l32 14 32-14M60 56v52" fill="none" stroke="#111827" stroke-width="3"/><path d="M28 56l32 14 32-14v12L60 82 28 68z" fill="#b8860b"/><rect x="54" y="84" width="12" height="20" fill="#b8860b"/>'
    };
    return '<svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">' + (arts[kind] || arts.mushaf) + '</svg>';
  }
  function quranSlides(lc) {
    var secs = (lc.prep && (lc.prep.sections || []).length) ? lc.prep.sections : (lc.sections || []);
    function sec(word) {
      for (var i = 0; i < secs.length; i++)
        if ((secs[i].h || "").indexOf(word) >= 0) return secs[i].b || [];
      return [];
    }
    var title = state.door.lessons[state.lesson] || state.door.t;
    var goals = (lc.goals || []).slice(0, 3);
    var intro = Array.isArray(lc.intro) ? lc.intro.slice(0, 2) : (lc.intro ? [lc.intro] : []);
    var verses = sec("الآيات"), ahkam = sec("أحكام"), vocab = sec("المفردات"),
        meaning = sec("المعنى"), guide = sec("ترشد"), evals = sec("التقويم");
    var qd = (window.__QR8_VERSES || {})[lessonKey()];
    var verseText = (qd && qd.verses && qd.verses.length) ?
      qd.verses.map(function (v) { return v.t + " ﴿" + v.n + "﴾"; }).join(" ") : "";
    var half = Math.ceil(ahkam.length / 2);
    return [
      { h: title, sub: "القرآن الكريم — الصف الثامن — " + state.door.t, art: "mushaf",
        items: goals.length ? goals : intro },
      { h: "الآيات", art: "arch", verse: verseText,
        items: verses.concat(intro).slice(0, 3) },
      { h: "أحكام التلاوة (1)", art: "lantern", items: ahkam.slice(0, half) },
      { h: "أحكام التلاوة (2)", art: "beads", items: ahkam.slice(half) },
      { h: "معاني المفردات", art: "pen", items: vocab },
      { h: "المعنى الإجمالي", art: "dome", items: meaning },
      { h: "ما ترشد إليه الآيات", art: "stars", items: guide },
      { h: "التقويم والخاتمة", art: "kaaba",
        items: evals.slice(0, 3).concat(["خاتمة: تلاوة الآيات بتدبر، وتطبيق أحكامها، والعمل بما ترشد إليه."]) }
    ];
  }
  function renderQuranSlides(lc) {
    var slides = quranSlides(lc), n = slides.length;
    if (state.slide >= n) state.slide = 0;
    var viewer = el("div", "lab-viewer");
    var stage = el("div");
    stage.style.cssText = "position:relative;border-radius:16px;overflow:hidden;border:2px solid #d9b45b;" +
      "background:linear-gradient(160deg,#fffdf4,#e9f5f1);min-height:400px;max-height:620px;overflow:auto;padding:22px;box-sizing:border-box";
    var art = el("div");
    art.style.cssText = "position:absolute;inset-inline-end:6px;top:44px;width:150px;height:150px;opacity:.20;pointer-events:none";
    var head = el("div");
    head.style.cssText = "color:#0f766e;font-weight:800;font-size:14px;margin-bottom:6px";
    var h = el("h3");
    h.style.cssText = "margin:0 0 14px;color:#123b36;font-size:26px;line-height:1.5";
    var sub = el("p");
    sub.style.cssText = "margin:-8px 0 12px;color:#6b5a2a;font-weight:700";
    var verse = el("p");
    verse.style.cssText = "font-size:21px;line-height:2.1;color:#123b36;background:#ffffffb8;border:1px solid #d9b45b;" +
      "border-radius:12px;padding:12px 14px;margin:0 0 14px;max-height:190px;overflow:auto";
    var ul = el("ul");
    ul.style.cssText = "margin:0;padding-inline-start:22px;line-height:2;font-size:17px;color:#1f2937;position:relative";
    stage.appendChild(art); stage.appendChild(head); stage.appendChild(h);
    stage.appendChild(sub); stage.appendChild(verse); stage.appendChild(ul);
    viewer.appendChild(stage);
    var ctl = el("div", "lab-viewer-ctl");
    var prev = el("button", "lab-btn", "‹ السابق"); prev.type = "button";
    var counter = el("span", "g8-counter");
    var next = el("button", "lab-btn is-primary", "التالي ›"); next.type = "button";
    var fs = el("button", "lab-btn", "ملء الشاشة"); fs.type = "button";
    ctl.appendChild(prev); ctl.appendChild(counter); ctl.appendChild(next); ctl.appendChild(fs);
    viewer.appendChild(ctl);
    function paint() {
      var sl = slides[state.slide];
      art.innerHTML = quranArt(sl.art);
      head.textContent = "عرض تقديمي — شريحة " + (state.slide + 1) + " من " + n;
      h.textContent = sl.h;
      sub.textContent = sl.sub || "";
      sub.style.display = sl.sub ? "" : "none";
      verse.textContent = sl.verse || "";
      verse.style.display = sl.verse ? "" : "none";
      ul.innerHTML = "";
      ul.style.fontSize = (sl.items || []).length > 8 ? "15px" : "17px";
      (sl.items || []).forEach(function (t) { ul.appendChild(el("li", null, String(t).replace(/\*\*/g, ""))); });
      if (!(sl.items || []).length) ul.appendChild(el("li", null, "تُستكمل من كتاب القرآن الكريم."));
      counter.textContent = (state.slide + 1) + " / " + n;
      prev.disabled = state.slide === 0;
      next.disabled = state.slide === n - 1;
    }
    prev.addEventListener("click", function () { if (state.slide > 0) { state.slide--; paint(); } });
    next.addEventListener("click", function () { if (state.slide < n - 1) { state.slide++; paint(); } });
    fs.addEventListener("click", function () {
      if (viewer.requestFullscreen) viewer.requestFullscreen().catch(function () {});
    });
    paint();
    return viewer;
  }
  function renderView(lc, x) {
    var st = el("div", "g8-view");
    if (state.view === "talqeen" || state.view === "tasmia") {
      var qdata = (window.__QR8_VERSES || {})[lessonKey()];
      if (window.QuranTalqeen && qdata) window.QuranTalqeen.mount(st, qdata, state.view);
      else st.appendChild(el("div", "g8-soon", "التلقين والتسميع قيد الإعداد"));
      return st;
    }
    if (state.view === "slides") {
      if (state.label === "القرآن الكريم") { st.appendChild(renderQuranSlides(lc)); return st; }
      var sl = state.s.slides(x, state.door.n, state.lesson + 1);
      var n = sl.n;
      if (!n) { st.appendChild(el("div", "g8-soon", "العرض قيد الإعداد")); return st; }
      var viewer = el("div", "lab-viewer");
      var stage = el("div", "lab-zoom-stage");
      var inner = el("div"); inner.style.width = Math.round(state.zoom * 100) + "%";
      var img = document.createElement("img");
      img.alt = "شريحة " + (state.slide + 1);
      img.style.cssText = "width:100%;border-radius:12px;display:block;aspect-ratio:16/9;background:#fff";
      img.src = slideSrc();
      inner.appendChild(img); stage.appendChild(inner); viewer.appendChild(stage);
      var ctl = el("div", "lab-viewer-ctl");
      function ctlBtn(label, primary, disabled, fn) {
        var b = el("button", "lab-btn" + (primary ? " is-primary" : ""), label); b.type = "button";
        b.disabled = !!disabled; b.addEventListener("click", fn); ctl.appendChild(b); return b;
      }
      /* تحديث الشريحة في مكانها دون إعادة رسم العارض، حتى لا يُستبدل
         عنصر ملء الشاشة فيخرج المتصفح منها عند التنقل */
      var prevBtn, nextBtn, minusBtn, plusBtn, prog, fill, counter;
      function slideSrc() {
        /* شريحة المميَّز المضافة لدرس التمييز (عربي 5-1) في موضعها التاسع */
        if (state.s.slidesDir === "arabic8-slides" && sl.id === "5-1") {
          if (state.slide === 8) return "grade8/arabic8-slides/5-1/mumayyaz.svg?v=171";
          var m = state.slide > 8 ? state.slide : state.slide + 1;
          return MEDIA_BASE + "grade8/arabic8-slides/5-1/" + (m < 10 ? "0" : "") + m + ".jpg";
        }
        if (state.s.slidesDir === "computer8-slides" && sl.id === "5-1")
          return "grade8/computer8-slides/5-1/" + (state.slide + 1 < 10 ? "0" : "") + (state.slide + 1) + ".svg";
        return MEDIA_BASE + "grade8/" + state.s.slidesDir + "/" + sl.id + "/" +
          (state.slide + 1 < 10 ? "0" : "") + (state.slide + 1) + ".jpg";
      }
      function update() {
        img.src = slideSrc();
        img.alt = "شريحة " + (state.slide + 1);
        inner.style.width = Math.round(state.zoom * 100) + "%";
        counter.textContent = (state.slide + 1) + " / " + n;
        counter.setAttribute("aria-label", "الشريحة " + (state.slide + 1) + " من " + n);
        prevBtn.disabled = state.slide === 0;
        nextBtn.disabled = state.slide === n - 1;
        minusBtn.disabled = state.zoom <= 1;
        plusBtn.disabled = state.zoom >= 3;
        fill.style.width = Math.round((state.slide + 1) / n * 100) + "%";
        prog.setAttribute("aria-valuenow", String(state.slide + 1));
      }
      prevBtn = ctlBtn("‹ السابق", false, state.slide === 0, function () {
        if (state.slide > 0) { state.slide--; state.zoom = 1; update(); } });
      counter = el("span", "g8-counter", (state.slide + 1) + " / " + n);
      ctl.appendChild(counter);
      nextBtn = ctlBtn("التالي ›", true, state.slide === n - 1, function () {
        if (state.slide < n - 1) { state.slide++; state.zoom = 1; update(); } });
      minusBtn = ctlBtn("−", false, state.zoom <= 1, function () {
        state.zoom = Math.max(1, state.zoom - 0.5); update(); });
      plusBtn = ctlBtn("+", false, state.zoom >= 3, function () {
        state.zoom = Math.min(3, state.zoom + 0.5); update(); });
      var closeFs = el("button", "g8-fs-close", "✕"); closeFs.type = "button";
      closeFs.setAttribute("aria-label", "إغلاق ملء الشاشة");
      closeFs.addEventListener("click", function () { exitFs(); });
      viewer.appendChild(closeFs);
      function exitFs() {
        if (document.fullscreenElement === viewer && document.exitFullscreen)
          document.exitFullscreen();
        viewer.classList.remove("g8-fs");
        fsBtn.textContent = "⛶ ملء الشاشة";
      }
      var fsBtn = ctlBtn("⛶ ملء الشاشة", false, false, function () {
        if (viewer.classList.contains("g8-fs") || document.fullscreenElement === viewer) {
          exitFs(); return; }
        var done = false;
        function fallback() { if (done) return; done = true;
          viewer.classList.add("g8-fs"); fsBtn.textContent = "إغلاق ملء الشاشة";
          toast("ملء الشاشة داخل الصفحة — اضغط ✕ للإغلاق"); }
        try {
          var r = viewer.requestFullscreen ? viewer.requestFullscreen() : null;
          if (r && r.catch) r.catch(fallback);
          else if (!viewer.requestFullscreen) fallback();
          setTimeout(function () { if (!document.fullscreenElement) fallback(); }, 600);
        } catch (e) { fallback(); }
      });
      document.addEventListener("fullscreenchange", function () {
        if (document.fullscreenElement === viewer)
          fsBtn.textContent = "إغلاق ملء الشاشة";
        else if (!viewer.classList.contains("g8-fs"))
          fsBtn.textContent = "⛶ ملء الشاشة";
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && viewer.classList.contains("g8-fs")) exitFs();
      });
      prog = el("div", "g8-prog");
      prog.setAttribute("role","slider"); prog.setAttribute("aria-label","تقدم الشرائح");
      prog.setAttribute("aria-valuemin","1"); prog.setAttribute("aria-valuemax",String(n));
      prog.setAttribute("aria-valuenow",String(state.slide+1));
      fill = el("i"); fill.style.width = Math.round((state.slide+1)/n*100) + "%";
      prog.appendChild(fill);
      prog.addEventListener("click", function(e){
        var r=prog.getBoundingClientRect();
        var ratio=(r.right-e.clientX)/r.width; /* RTL: البداية يمين */
        state.slide=Math.max(0,Math.min(n-1,Math.floor(ratio*n))); state.zoom=1; update();
      });
      update();
      viewer.appendChild(prog);
      /* سحب للإزاحة عند التكبير */
      var drag=null;
      stage.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,l:stage.scrollLeft,t:stage.scrollTop};});
      stage.addEventListener("pointermove",function(e){if(!drag)return;
        stage.scrollLeft=drag.l-(e.clientX-drag.x); stage.scrollTop=drag.t-(e.clientY-drag.y);});
      ["pointerup","pointercancel","pointerleave"].forEach(function(ev){
        stage.addEventListener(ev,function(){drag=null;});});
      viewer.appendChild(ctl); st.appendChild(viewer);
    } else if (state.view === "video" || state.view === "video2" ||
               /^video\d+$/.test(state.view) || state.view.indexOf("answers") === 0) {
      var vid = state.view.indexOf("answers") === 0 ?
        (((lc.answers || [])[+state.view.slice(7)] || {}).file || null) :
        state.view === "video2" ? (state.s.media ? x.id : null) :
        /^video\d+$/.test(state.view) ?
        ((((state.s.videoParts || {})[state.door.n + "-" + (state.lesson + 1)] || [])
          [+state.view.slice(5)] || {}).file || null) :
        state.s.media ? x.id :
        (state.s.hasVideo && state.s.hasVideo(state.door.n, state.lesson + 1) ?
          (state.s.videoId ? state.s.videoId(state.door.n, state.lesson + 1)
            : state.door.n + "-" + (state.lesson + 1)) : null);
      if (!vid) { st.appendChild(el("div", "g8-soon", "الفيديو قيد الإعداد")); return st; }
      var viewer2 = el("div", "lab-viewer");
      var v = document.createElement("video");
      v.controls = true; v.preload = "metadata"; v.playsInline = true;
      lockVideo(v);
      v.style.cssText = "width:100%;border-radius:12px;background:#000;display:block";
      v.src = (state.s.videoDir === "computer8-videos" && vid === "5-1") ?
        "https://drive.google.com/uc?export=download&id=1GKfXpTpvPxRtYt_WA1x2NbPeXfOWEWUz" :
        state.s.videoDir === "computer8-videos" ?
        COMPUTER_MEDIA_BASE + vid + ".mp4" :
        (state.s.videoDir === "history8-videos" && HISTORY_REVISED[vid]) ?
        HISTORY_MEDIA_BASE + vid + ".mp4" :
        MEDIA_BASE + "grade8/" + (state.view === "video2" ? state.s.videoDir2 : state.s.videoDir) + "/" + vid + ".mp4";
      viewer2.appendChild(v); st.appendChild(viewer2);
    } else if (state.view === "ex") {
      var ex = x.example || {};
      if (!ex.q && !(ex.steps || []).length) {
        /* تطبيق محلول من بنك أسئلة الدرس نفسه بإجابته النموذجية */
        var solved = qbItems().filter(function (it) { return it.a; })[0];
        if (!solved) {
          st.appendChild(el("div", "g8-soon", "المثال المحلول لهذا الدرس قيد الإعداد"));
          return st;
        }
        ex = { q: solved.q, steps: [solved.a] };
      }
      st.appendChild(el("p", "g8-qtext", ex.q || ""));
      var steps = (ex.steps || []).map(function (s, i) {
        var d = el("div", "g8-step");
        d.innerHTML = "<b>الخطوة " + (i + 1) + ":</b> ";
        d.appendChild(document.createTextNode(s));
        st.appendChild(d); return d;
      });
      var shown = 0;
      var btn = el("button", "lab-btn is-primary g8-reveal", "أظهر الخطوة التالية"); btn.type = "button";
      btn.addEventListener("click", function () {
        if (shown < steps.length) steps[shown++].classList.add("on");
        if (shown >= steps.length) btn.textContent = "كمل المثال — أحسنت، ما شاء الله";
      });
      st.appendChild(btn);
    } else if (state.view === "act") {
      var a = x.activity || {};
      var bannerA = doneBanner(lc, x); st.appendChild(bannerA);
      if (!(a.items || []).length && !a.simId) {
        /* نشاط تفاعلي من بنك الدرس ومصطلحاته وأقسامه */
        var poolA = quizPool(lc, x).slice(0, 8);
        if (!poolA.length) {
          var qbA = qbItems().slice(0, 8);
          if (!qbA.length) {
            st.appendChild(el("div", "g8-soon", "نشاط هذا الدرس قيد الإعداد"));
            return st;
          }
          st.appendChild(el("h3", "g8-vtitle", "نشاط تفاعلي من بنك درسك: أجب ثم أظهر الإجابة وقارن"));
          qbA.forEach(function (it, i) {
            var q = el("div", "g8-q");
            q.appendChild(el("div", "g8-qtext", (i + 1) + ". " + it.q));
            var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة"); rb.type = "button";
            var ans = el("div", "g8-ans", it.a || "إجابتها النموذجية قيد الإعداد.");
            rb.addEventListener("click", function () { ans.classList.toggle("on"); });
            q.appendChild(rb); q.appendChild(ans);
            st.appendChild(q);
          });
          return st;
        }
        st.appendChild(el("h3", "g8-vtitle", "نشاط تفاعلي من درسك"));
        var scoreA = scoreBox(poolA.length); st.appendChild(scoreA);
        poolA.forEach(function (it, i) {
          st.appendChild(quizCard(it, i, function (ok) { scoreA._hit(i, ok); }));
        });
        return st;
      }
      if (a.title || a.kind) st.appendChild(el("h3", "g8-vtitle", a.title || a.kind));
      if (a.desc) st.appendChild(el("p", "g8-qtext", a.desc));
      if (a.simId) {
        /* نشاط الحاسوب محاكاة عملية لا اختيار من متعدد. إتمامها
           بند نشاط واحد في حساب 80% القائم، فلا يكمل الدرس وحده
           دون أسئلة البنك. */
        var simBox = el("div", "g8-sim-box");
        st.appendChild(simBox);
        if (window.Computer8Sim && window.Computer8Sim.mount) {
          window.Computer8Sim.mount(simBox, a.simId, {
            backLabel: "الدرس",
            listLabel: "عودة للدرس",
            onBack: function () { state.view = null; render(); window.scrollTo(0, 0); },
            onComplete: function () {
              markItem("act", 0, true);
              bannerA._paint();
              toast("حُسب إتمام المحاكاة في تقدم الدرس");
            }
          });
        } else {
          simBox.appendChild(el("div", "g8-soon", "محاكاة هذا الدرس قيد الإعداد"));
        }
        return st;
      }
      (a.items || []).forEach(function (it, i) {
        var q = el("div", "g8-q");
        q.appendChild(el("div", "g8-qtext", (i + 1) + ". " + it.q));
        if (it.opts) {
          it.opts.forEach(function (o, oi) {
            var ob = el("button", "g8-opt", o); ob.type = "button";
            ob.addEventListener("click", function () {
              ob.classList.add(oi === it.ans ? "right" : "wrong");
              if (oi === it.ans) {
                q.querySelectorAll(".g8-opt").forEach(function (e, ei) { if (ei === it.ans) e.classList.add("right"); });
                var w = q.querySelector(".g8-ans"); if (w) w.classList.add("on");
                markItem("act", i, true); bannerA._paint();
              }
            });
            q.appendChild(ob);
          });
          if (it.why) q.appendChild(el("div", "g8-ans", "أحسنت، ما شاء الله — " + it.why));
        } else {
          var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة"); rb.type = "button";
          var ans = el("div", "g8-ans", it.a || "");
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
          q.appendChild(rb);
          q.appendChild(selfCheckBtn("act", i, lc, x, bannerA._paint));
          q.appendChild(ans);
        }
        st.appendChild(q);
      });
    } else if (state.view === "summary") {
      st.appendChild(el("h3", "g8-vtitle", "ملخص الدرس: " + state.door.lessons[state.lesson]));
      if (lc.sourceNote) st.appendChild(el("div", "g8-soon", lc.sourceNote));
      var sumItems = (lc.summary || []).slice();
      if (!sumItems.length) {
        /* ملخص من أقسام شرح الدرس نفسه: عنوان كل قسم وأولى نقاطه */
        lessonSections(lc).forEach(function (sec) {
          var first = cleanTxt((sec.b || [])[0] || "");
          if (sec.h && first && first.indexOf("شاهد فيديو") !== 0)
            sumItems.push(sec.h + ": " + first.slice(0, 220));
        });
      }
      if (!sumItems.length) {
        st.appendChild(el("div", "g8-soon", "ملخص هذا الدرس قيد الإعداد"));
        return st;
      }
      var ul = el("ul", "lab-summary");
      sumItems.forEach(function (s) { var li = el("li"); li.appendChild(el("span", "g8-sum-check", "✓ ")); li.appendChild(document.createTextNode(s)); ul.appendChild(li); });
      st.appendChild(ul);
    } else if (state.view === "map") {
      st.appendChild(el("h3", "g8-vtitle", "خريطة مفاهيم الدرس: " + state.door.lessons[state.lesson]));
      var map = lc.map || {};
      if (lc.sourceNote) st.appendChild(el("div", "g8-soon", lc.sourceNote));
      if (!(map.branches || []).length) {
        /* خريطة من أقسام شرح الدرس نفسه: الدرس جذرًا وأقسامه فروعًا */
        var branches = lessonSections(lc).filter(function (sec) {
          return sec.h && cleanTxt((sec.b || [])[0] || "").indexOf("شاهد فيديو") !== 0;
        }).map(function (sec) {
          return { t: sec.h, kids: (sec.b || []).slice(0, 4).map(function (b) {
            return cleanTxt(b).slice(0, 90); }) };
        });
        if (branches.length)
          map = { root: state.door.lessons[state.lesson], branches: branches };
      }
      if (!(map.branches || []).length) {
        st.appendChild(el("div", "g8-soon", "خريطة مفاهيم هذا الدرس قيد الإعداد"));
        return st;
      }
      var mapBox = el("div", "lab-map");
      if (map.root) mapBox.appendChild(el("p", "lab-map-root", map.root));
      mapBox.appendChild(el("div", "lab-map-lines"));
      (map.branches || []).forEach(function (br, bi) {
        var d = el("div", "lab-map-b c" + (bi % 3));
        d.appendChild(el("div", "lab-map-t", br.t));
        (br.kids || []).forEach(function (k) {
          d.appendChild(el("div", "lab-map-k", k)); });
        mapBox.appendChild(d);
      });
      st.appendChild(mapBox);
    } else if (state.view === "sol") {
      var exs = (window.__MATH8_EXERCISES || {})[lessonKey()] || [];
      if (!exs.length) {
        st.appendChild(el("div", "g8-soon", "لا تمرين كتاب تحت هذا الدرس؛ تمارين الباب تحت دروسها في الكتاب"));
        return st;
      }
      exs.forEach(function (ex) {
        st.appendChild(el("h3", "g8-vtitle", "تمرين " + ex.id + (ex.page ? " — صفحة " + ex.page : "")));
        (ex.items || []).forEach(function (it, i) {
          var q = el("div", "g8-q");
          q.appendChild(el("div", "g8-qtext", (i + 1) + ". " + it.q));
          var rb = el("button", "lab-btn g8-reveal", "أظهر الحل"); rb.type = "button";
          var ans = el("div", "g8-ans");
          (it.steps || []).forEach(function (st2) { ans.appendChild(el("div", null, st2)); });
          if (it.a) { var fin = el("div", null); fin.innerHTML = "<b>الإجابة: </b>"; fin.appendChild(document.createTextNode(it.a)); ans.appendChild(fin); }
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
          q.appendChild(rb); q.appendChild(ans); st.appendChild(q);
        });
      });
    } else if (state.view === "bank") {
      st.appendChild(el("h3", "g8-vtitle", "أسئلة وتدريبات الدرس: " + state.door.lessons[state.lesson]));
      var open = lc.open || {};
      var bannerB = doneBanner(lc, x); st.appendChild(bannerB);
      if (lc.sourceNote) st.appendChild(el("div", "g8-soon", lc.sourceNote));
      if (true) {
        /* أسئلة بنك الدرس نفسه مصنفة بأنواعها */
        var qb = qbItems();
        if (!qb.length && !bankCount(lc)) {
          st.appendChild(el("div", "g8-soon", "أسئلة تدريب هذا الدرس قيد الإعداد"));
          return st;
        }
        if (qb.length) {
        /* مصنفة ومتسلسلة بالنوع: صح وخطأ ورا بعضهم، ثم أكمل،
           اختر، صل، عرّف، أعرب/خصوصية المادة (عبدالله 2026-12-21) */
        var ORDER8 = ["صح أو خطأ", "صح/خطأ", "إكمال", "أكمل", "أكمل معادلة",
          "اختيار من متعدد", "اختيار", "مطابقة", "صِل", "تعريف", "عرّف", "إعراب"];
        var rank8 = function (t) {
          if (window.__QB8_UI && window.__QB8_UI.typeRank)
            return window.__QB8_UI.typeRank(t);
          var i = ORDER8.indexOf(t);
          return i < 0 ? ORDER8.length : i; };
        var types8 = [];
        qb.forEach(function (it) {
          if (types8.indexOf(it.type) < 0) types8.push(it.type); });
        types8.sort(function (a, b) { return rank8(a) - rank8(b); });
        var chips8 = el("div", "g7-chips");
        var list8 = el("div");
        st.appendChild(chips8); st.appendChild(list8);
        var paint8 = function (filter) {
          list8.innerHTML = "";
          types8.forEach(function (t) {
            if (filter && t !== filter) return;
            var group = [];
            qb.forEach(function (it, i) {
              if (it.type === t) group.push([it, i]); });
            list8.appendChild(el("div", "qb8-group",
              t + " (" + group.length + ")"));
            var gItems = group.map(function (pr) { return pr[0]; });
            group.forEach(function (pair) { paintQ8(pair[0], pair[1], gItems); });
          });
          chips8.querySelectorAll(".g7-chip").forEach(function (c) {
            c.classList.toggle("on", (c.dataset.t || "") === (filter || "")); });
        };
        var paintQ8 = function (it, i, group) {
          var q = el("div", "g8-q");
          q.appendChild(el("span", "lvl", it.type));
          var qt8 = el("span", "g8-qtext", it.q);
          q.appendChild(qt8);
          var ans = el("div", "g8-ans", it.a || "إجابتها النموذجية قيد الإعداد.");
          if (it.src) ans.appendChild(el("div", "qb8-src", "المصدر: " + it.src));
          var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة النموذجية"); rb.type = "button";
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
          /* تفاعل: اختر/صِل/اكتب ويظهر صح أو خطأ فورًا، والصح
             يؤشّر السؤال منجزًا في نسبة إكمال الدرس */
          if (window.__QB8_UI && window.__QB8_UI.interactive) {
            var ix = window.__QB8_UI.interactive(it, group || qb,
              function (ok) {
                if (ok) { markItem("bank", i, true); ans.classList.add("on");
                  if (bannerB._paint) bannerB._paint(); }
              }, qt8);
            ix._ixReveal = function () { ans.classList.add("on"); };
            q.appendChild(ix);
          }
          q.appendChild(document.createElement("br")); q.appendChild(rb);
          q.appendChild(selfCheckBtn("bank", i, lc, x, bannerB._paint));
          q.appendChild(ans);
          list8.appendChild(q);
        };
        var all8 = el("button", "g7-chip on", "كل الأنواع");
        all8.type = "button"; all8.dataset.t = "";
        all8.addEventListener("click", function () { paint8(""); });
        chips8.appendChild(all8);
        types8.forEach(function (t) {
          var c = el("button", "g7-chip", t);
          c.type = "button"; c.dataset.t = t;
          c.addEventListener("click", function () { paint8(t); });
          chips8.appendChild(c);
        });
        paint8("");
        return st;
        }
      }
      var bi = 0;
      Object.keys(open).forEach(function (g) {
        (open[g] || []).forEach(function (it) {
          var myIdx = bi++;
          var q = el("div", "g8-q");
          var m = /^\(([^)]+)\)\s*/.exec(it.q || "");
          if (m) q.appendChild(el("span", "lvl", m[1]));
          var qtO = el("span", "g8-qtext", m ? it.q.slice(m[0].length) : it.q);
          q.appendChild(qtO);
          var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة النموذجية"); rb.type = "button";
          var ans = el("div", "g8-ans", it.a || "");
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
          if (window.__QB8_UI && window.__QB8_UI.interactive) {
            var ixO = window.__QB8_UI.interactive(
              { type: m ? m[1] : g, q: qtO.textContent, a: it.a }, null,
              function (ok) { if (ok) { markItem("bank", myIdx, true);
                ans.classList.add("on"); if (bannerB._paint) bannerB._paint(); } },
              qtO);
            ixO._ixReveal = function () { ans.classList.add("on"); };
            q.appendChild(ixO);
          }
          q.appendChild(document.createElement("br")); q.appendChild(rb);
          q.appendChild(selfCheckBtn("bank", myIdx, lc, x, bannerB._paint));
          q.appendChild(ans);
          st.appendChild(q);
        });
      });
    } else if (state.view === "practical") {
      /* نشاط عملي: مهام تطبيقية من أهداف الدرس وأقسامه وبنكه،
         يؤشر الطالب إتمام كل مهمة بنفسه */
      var tasks = [];
      (lc.goals || []).forEach(function (g) {
        tasks.push("طبّق بنفسك: " + cleanTxt(g).replace(/^أن\s+/, ""));
      });
      lessonSections(lc).slice(0, 4).forEach(function (sec) {
        if (sec.h && cleanTxt((sec.b || [])[0] || "").indexOf("شاهد فيديو") !== 0)
          tasks.push("لخّص بلسانك قسم «" + sec.h + "» في جملتين، واكتبهما في دفترك.");
      });
      var applyQ = qbItems().filter(function (it) { return it.a; })[0];
      if (applyQ) tasks.push("حلّ تطبيقًا من بنك درسك: " + applyQ.q);
      if (x.activity && x.activity.simId)
        tasks.unshift("نفّذ محاكاة الدرس من خانة «نشاط تفاعلي» خطوة خطوة حتى إتمامها.");
      if (state.label === "القرآن الكريم") {
        tasks.unshift("اقرأ آيات الدرس من خانة «تلقين القرآن» آية آية، ثم سمّعها من خانة «تسميع القرآن».");
        tasks.push("استخرج من آيات الدرس حكمين من أحكام التلاوة وطبّقهما عند القراءة.");
      }
      if (!tasks.length) {
        st.appendChild(el("div", "g8-soon", "النشاط العملي لهذا الدرس قيد الإعداد"));
        return st;
      }
      var actBox = el("div", "lab-act");
      actBox.appendChild(el("h4", null, "مهام عملية من درسك — أشر إتمام كل مهمة"));
      var ol = el("ol");
      var doneN = 0;
      var progP = el("div", "g8-done-banner", "أنجزت 0 من " + tasks.length + " مهام");
      tasks.slice(0, 8).forEach(function (t) {
        var li = el("li");
        var lab = el("label");
        var cb = document.createElement("input"); cb.type = "checkbox";
        cb.addEventListener("change", function () {
          lab.classList.toggle("done", cb.checked);
          doneN += cb.checked ? 1 : -1;
          progP.textContent = doneN === Math.min(tasks.length, 8) ?
            "أحسنت، ما شاء الله — أنجزت مهام الدرس كلها 🎉" :
            "أنجزت " + doneN + " من " + Math.min(tasks.length, 8) + " مهام";
          progP.classList.toggle("complete", doneN === Math.min(tasks.length, 8));
        });
        lab.appendChild(cb);
        lab.appendChild(el("span", null, t));
        li.appendChild(lab); ol.appendChild(li);
      });
      actBox.appendChild(ol);
      st.appendChild(progP);
      st.appendChild(actBox);
    } else if (state.view === "game") {
      st.appendChild(el("h3", "g8-vtitle", "لعبة تعليمية من درسك: " + state.door.lessons[state.lesson]));
      /* لعبة تعليمية: مطابقة مصطلحات الدرس بمعانيها، أو أسئلة
         اختيار من بنكه ونشاطه عند غياب المصطلحات */
      var pairs = shuffleArr(termPairs(lc)).slice(0, 6);
      if (pairs.length >= 3) {
        /* لعبة ذاكرة مقلوبة كما العلوم: قلب بطاقتين ومطابقة
           المصطلح بمعناه، عدّ محاولات وأزواج ولعبة جديدة */
        st.appendChild(el("h3", "g8-vtitle", "لعبة الذاكرة: طابق كل مصطلح بمعناه"));
        var scoreG = scoreBox(pairs.length); st.appendChild(scoreG);
        var tries = el("div", "g8-done-banner", "المحاولات: 0 — الأزواج: 0 من " + pairs.length);
        st.appendChild(tries);
        var grid = el("div", "lab-match-cols");
        grid.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:8px";
        var cards = [];
        pairs.forEach(function (pr, i) {
          cards.push({ i: i, text: pr[0] }); cards.push({ i: i, text: pr[1] });
        });
        var open = [], matched = 0, triesN = 0, lock = false;
        shuffleArr(cards).forEach(function (c) {
          var b = el("button", "lab-pill", "؟"); b.type = "button";
          b.style.cssText = "min-height:64px;line-height:1.6";
          b.addEventListener("click", function () {
            if (lock || b.classList.contains("ok") || open.indexOf(b) >= 0) return;
            b.textContent = c.text; b.classList.add("sel"); open.push(b);
            if (open.length < 2) return;
            triesN++;
            var a = open[0], bb = open[1]; open = [];
            if (a._pair === bb._pair) {
              a.classList.add("ok"); bb.classList.add("ok");
              a.classList.remove("sel"); bb.classList.remove("sel");
              matched++; scoreG._hit(c.i, true);
            } else {
              lock = true;
              setTimeout(function () {
                a.textContent = "؟"; bb.textContent = "؟";
                a.classList.remove("sel"); bb.classList.remove("sel");
                lock = false;
              }, 800);
            }
            tries.textContent = "المحاولات: " + triesN + " — الأزواج: " +
              matched + " من " + pairs.length +
              (matched === pairs.length ? " — أحسنت، ما شاء الله 🎉" : "");
          });
          b._pair = c.i;
          grid.appendChild(b);
        });
        st.appendChild(grid);
        var again = el("button", "lab-btn", "لعبة جديدة"); again.type = "button";
        again.addEventListener("click", function () { render(); });
        st.appendChild(again);
        return st;
      }
      var poolG = shuffleArr(quizPool(lc, x)).slice(0, 6);
      if (!poolG.length) {
        var qbG = qbItems().slice(0, 6);
        if (!qbG.length) {
          st.appendChild(el("div", "g8-soon", "لعبة هذا الدرس قيد الإعداد"));
          return st;
        }
        st.appendChild(el("h3", "g8-vtitle", "لعبة أسئلة درسك: أجب ثم أظهر الإجابة وقارن"));
        qbG.forEach(function (it, i) {
          var q = el("div", "g8-q");
          q.appendChild(el("div", "g8-qtext", (i + 1) + ". " + it.q));
          var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة"); rb.type = "button";
          var ans = el("div", "g8-ans", it.a || "إجابتها النموذجية قيد الإعداد.");
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
          q.appendChild(rb); q.appendChild(ans);
          st.appendChild(q);
        });
        return st;
      }
      st.appendChild(el("h3", "g8-vtitle", "لعبة أسئلة درسك — اجمع النقاط"));
      var scoreG2 = scoreBox(poolG.length); st.appendChild(scoreG2);
      poolG.forEach(function (it, i) {
        st.appendChild(quizCard(it, i, function (ok) { scoreG2._hit(i, ok); }));
      });
    } else if (state.view === "review") {
      /* لعبة مراجعة: أسئلة الدرس مخلوطة بنقاط، كل صحيحة نقطة */
      var poolR = shuffleArr(quizPool(lc, x)).slice(0, 8);
      if (!poolR.length) {
        var qbR = qbItems().slice(0, 8);
        if (!qbR.length) {
          st.appendChild(el("div", "g8-soon", "لعبة مراجعة هذا الدرس قيد الإعداد"));
          return st;
        }
        st.appendChild(el("h3", "g8-vtitle", "راجع درسك: أجب ثم أظهر الإجابة وقارن"));
        qbR.forEach(function (it, i) {
          var q = el("div", "g8-q");
          q.appendChild(el("div", "g8-qtext", (i + 1) + ". " + it.q));
          var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة"); rb.type = "button";
          var ans = el("div", "g8-ans", it.a || "إجابتها النموذجية قيد الإعداد.");
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
          q.appendChild(rb); q.appendChild(ans);
          st.appendChild(q);
        });
        return st;
      }
      st.appendChild(el("h3", "g8-vtitle", "لعبة مراجعة درسك — كل إجابة صحيحة بنقطة"));
      var scoreR = scoreBox(poolR.length); st.appendChild(scoreR);
      poolR.forEach(function (it, i) {
        st.appendChild(quizCard(it, i, function (ok) { scoreR._hit(i, ok); }));
      });
    } else if (state.view === "test") {
      /* اختبار الدرس: أسئلة من بنكه ونشاطه، تصحيح فوري ونتيجة */
      var poolT = shuffleArr(quizPool(lc, x)).slice(0, 10);
      var openT = qbItems().filter(function (it) {
        return it.type !== "صح أو خطأ";
      }).slice(0, Math.max(0, 10 - poolT.length));
      if (!poolT.length && !openT.length) {
        st.appendChild(el("div", "g8-soon", "اختبار هذا الدرس قيد الإعداد"));
        return st;
      }
      var totalT = poolT.length + openT.length;
      st.appendChild(el("h3", "g8-vtitle",
        "اختبار الدرس — " + totalT + " أسئلة من بنك درسك"));
      var scoreT = scoreBox(totalT); st.appendChild(scoreT);
      poolT.forEach(function (it, i) {
        st.appendChild(quizCard(it, i, function (ok) { scoreT._hit(i, ok); }));
      });
      openT.forEach(function (it, j) {
        var i = poolT.length + j;
        var q = el("div", "g8-q");
        q.appendChild(el("div", "g8-qtext", (i + 1) + ". " + it.q));
        var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة النموذجية"); rb.type = "button";
        var ans = el("div", "g8-ans", it.a || "إجابتها النموذجية قيد الإعداد.");
        rb.addEventListener("click", function () { ans.classList.toggle("on"); });
        var selfB = el("button", "lab-btn g8-selfcheck", "جاوبتها صح بنفسي؟");
        selfB.type = "button";
        selfB.addEventListener("click", function () {
          selfB.textContent = "✓ جاوبتها صح بنفسي";
          selfB.classList.add("on");
          scoreT._hit(i, true);
        });
        q.appendChild(rb); q.appendChild(selfB); q.appendChild(ans);
        st.appendChild(q);
      });
    }
    return st;
  }
  function renderSoon() {
    var media = el("div", "lab-media");
    [["act", "نشاط تفاعلي"], ["slides", "عرض تقديمي"], ["video", "فيديو تعليمي"]].forEach(function (df) {
      var t = el("button", "lab-mcard"); t.type = "button"; t.disabled = true;
      t.appendChild(el("span", "lab-mlabel", df[1] + " — قيد الإعداد"));
      var th = el("div", "lab-th " + (df[0] === "act" ? "exp" : df[0]));
      th.innerHTML = thumb(df[0]);
      t.appendChild(th); media.appendChild(t);
    });
    panel.appendChild(media);
    var body = el("div", "lab-body");
    var box = el("div", "g8-soon");
    box.appendChild(el("h3", null, state.label + " قيد التجهيز"));
    box.appendChild(el("p", null, "دروس " + (state.term === 0 ? "الفصل الأول" : "الفصل الثاني") +
      " تُحضّر وتدخل هنا داخل المختبر نفسه بنفس هيكلة العلوم: أبواب ودروس وعرض وفيديو ونشاط وملخص وخريطة وأسئلة، وتنفتح للطلبة مباشرة عند اكتمال تجهيزها."));
    body.appendChild(box); panel.appendChild(body);
    var actions = el("div", "lab-actions");
    [["summary", "ملخص الدرس", "a-blue"], ["map", "خريطة مفاهيم", "a-pink"],
     ["ex", "مثال محلول", "a-green"], ["bank", "أسئلة وتدريبات", "a-sky"]].forEach(function (df) {
      var t = el("button", "lab-act-btn " + df[2]); t.type = "button"; t.disabled = true;
      t.innerHTML = ICONS[df[0]];
      t.appendChild(document.createTextNode(df[1]));
      actions.appendChild(t);
    });
    panel.appendChild(actions);
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".ds-subj");
    if (!btn) return;
    var label = (btn.querySelector("b") || {}).textContent || "";
    if (SUBJ[label]) { e.preventDefault(); e.stopPropagation(); mount(label, btn, false); }
    else if (label === "العلوم") { if (panel) closeNative(); }
    else if (label) { e.preventDefault(); e.stopPropagation(); mount(label, btn, true); }
  }, true);
  /* لمس أي زر في الشريط الأسفل يغلق ورقة «المزيد» أولًا حتى لا
     تحجب الشريط فيبان ميتًا (ملاحظة عبدالله 2026-12-18) */
  document.addEventListener("click", function (e) {
    var pb = e.target.closest && e.target.closest("button");
    var pbLabel = pb ? pb.textContent.trim() : "";
    var toolTab = pbLabel === "أدوات تحضير الدرس" ? "plan" :
      pbLabel === "الاختبارات" ? "exams" :
      pbLabel === "التقارير والدرجات" ? "grades" : null;
    if (toolTab && panel && state && !pb.closest(".g8-panel")) {
      e.preventDefault(); e.stopPropagation();
      document.body.classList.remove("ui-sheet-open");
      openTools(toolTab);
      return;
    }
    var nb = e.target.closest && e.target.closest(".lab-nav button");
    if (nb && !nb.classList.contains("ui-more"))
      document.body.classList.remove("ui-sheet-open");
  }, true);
  /* الشريط السفلي داخل مواد ثامن: أفعال حقيقية في سياق المادة */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lab-nav button");
    if (!b || !panel || !state) return;
    var label = navLabel(b);
    if (b.classList.contains("ui-more")) {
      setTimeout(syncNav, 50);
      var iv = setInterval(function(){
        if(!document.body.classList.contains("ui-sheet-open")){ clearInterval(iv); syncNav(); }
      }, 300);
      setTimeout(function(){clearInterval(iv);}, 30000);
      return;
    }
    if (["الرئيسية","الدروس","الأنشطة","تدريب"].indexOf(label) < 0) return;
    e.preventDefault(); e.stopPropagation();
    if (label === "الرئيسية") {
      state.door=null; state.lesson=null; state.view=null; state.tree=false; state.tools=null; render();
      window.scrollTo({top:0,behavior:"smooth"});
    } else if (label === "الدروس") {
      if (state.soon) { toast("دروس هذه المادة قيد التجهيز"); return; }
      /* تفتح قائمة الدروس فعليًا من أي مكان، وتخرج من الأدوات أولًا */
      state.tools=null; state.view=null; state.tree=true;
      state.openDoor = state.door ? state.door.n :
        ((progInfo().next || {}).door || {}).n || null;
      render();
    } else if (label === "الأنشطة" || label === "تدريب") {
      if (state.soon) { toast("هذه المادة قيد التجهيز"); return; }
      /* من الرئيسية تفتح نشاط/تدريب درس الطالب التالي مباشرة */
      if (!state.door) {
        var nx = progInfo().next;
        if (!nx) { toast("لا دروس في هذا الفصل بعد"); return; }
        state.door = nx.door; state.lesson = nx.lesson; state.openDoor = nx.door.n;
      }
      if (label === "تدريب") {
        /* التدريب العام داخل خانة التدريب: أبواب ودروس والكل وعدد */
        if (window.__QB8_UI && QBKEY[state.label])
          window.__QB8_UI.openTraining(QBKEY[state.label]);
        else toast("بنك أسئلة هذه المادة قيد الإعداد");
        syncNav(); return;
      }
      state.view = "act"; state.tools = null;
      state.tree = false; render(); window.scrollTo({top:0,behavior:"smooth"});
    }
    syncNav();
  }, true);

  /* علوم ثامن نفسها: خانات تحضيرها الأربع داخل الدرس (أهداف/تمهيد/
     عرض/تقويم من تطبيق العلوم) تأخذ نفس خاصية التعديل والحفظ
     المحلي واستعادة الأصل، دون لمس كود العلوم نفسه. */
  var sciOrig = {};
  function sciTitle(sec) {
    var root = sec.closest(".lab-lesson") || sec.parentElement, hops = 0;
    while (root && hops < 6) {
      var h = root.querySelector(".lab-lt h2, .lab-lesson h2");
      if (h && h.textContent.trim()) return h.textContent.trim();
      root = root.parentElement; hops++;
    }
    return "علوم";
  }
  function enhanceSciencePrep() {
    if (panel) return;
    document.querySelectorAll(
      'section[aria-label="أدوات تحضير الدرس"]:not(.g8-prep)'
    ).forEach(function (sec) {
      var title = sciTitle(sec);
      var grid = sec.querySelector(":scope > div");
      if (!grid) return;
      Array.prototype.forEach.call(grid.children, function (wrap, idx) {
        var pb = PREP_BOXES[idx];
        if (!pb || !wrap.querySelector) return;
        var headBtn = wrap.querySelector(":scope > button");
        if (!headBtn) return;
        var box = pb[0];
        var body = null;
        Array.prototype.forEach.call(wrap.children, function (c) {
          if (c !== headBtn && !c.classList.contains("g8-sci-edit")) body = c;
        });
        if (body && !sciOrig[title + "|" + box])
          sciOrig[title + "|" + box] = (body.innerText || "").trim();
        var edited = prepGet("العلوم", title, box);
        var panelEl = wrap.querySelector(":scope > .g8-sci-edit");
        if (!panelEl) {
          panelEl = el("div", "g8-sci-edit");
          panelEl.style.cssText = "padding:0 6px 10px";
          var badge = el("p", "g8-sci-badge", "نسختك المعدَّلة — محفوظة في جهازك.");
          badge.style.cssText = "margin:0 0 6px;color:#8a5a00;font-size:13px;font-weight:700";
          panelEl.appendChild(badge);
          var view = el("div", "g8-sci-view");
          view.style.cssText = "white-space:pre-line;line-height:1.9";
          panelEl.appendChild(view);
          var row = el("div");
          row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:10px";
          var editBtn = el("button", "lab-btn g8-sci-editbtn", "تعديل هذه الخانة");
          editBtn.type = "button";
          var restoreBtn = el("button", "lab-btn g8-sci-restore", "استعادة الأصل");
          restoreBtn.type = "button";
          row.appendChild(editBtn); row.appendChild(restoreBtn);
          panelEl.appendChild(row);
          var editDiv = el("div", "g8-sci-editdiv");
          editDiv.style.display = "none";
          var hint = el("p", null,
            "كل نقطة أو سؤال في سطر وحده. الحفظ في جهازك فقط، والأصل يرجع بزر استعادة الأصل.");
          hint.style.cssText = "color:#4a5b73;font-size:13px;margin:10px 0 6px";
          editDiv.appendChild(hint);
          var ta = document.createElement("textarea");
          ta.setAttribute("aria-label", "تعديل " + pb[1]);
          ta.style.cssText = "width:100%;min-height:180px;font:inherit;padding:10px;" +
            "border-radius:10px;border:1px solid #cfd8e6;box-sizing:border-box;line-height:1.9";
          editDiv.appendChild(ta);
          var erow = el("div");
          erow.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:8px";
          var saveBtn = el("button", "lab-btn is-primary", "حفظ التعديل");
          saveBtn.type = "button";
          var cancelBtn = el("button", "lab-btn", "إلغاء");
          cancelBtn.type = "button";
          erow.appendChild(saveBtn); erow.appendChild(cancelBtn);
          editDiv.appendChild(erow);
          panelEl.appendChild(editDiv);
          editBtn.addEventListener("click", function () {
            var t2 = panelEl.dataset.title, b2 = panelEl.dataset.box;
            ta.value = prepGet("العلوم", t2, b2) != null ?
              prepGet("العلوم", t2, b2) : (sciOrig[t2 + "|" + b2] || "");
            editDiv.style.display = "";
            editBtn.style.display = "none";
            ta.focus();
          });
          cancelBtn.addEventListener("click", function () {
            editDiv.style.display = "none";
            editBtn.style.display = "";
          });
          saveBtn.addEventListener("click", function () {
            var t2 = panelEl.dataset.title, b2 = panelEl.dataset.box;
            var text = ta.value.trim();
            var orig = (sciOrig[t2 + "|" + b2] || "").trim();
            if (!text || text === orig) {
              prepSet("العلوم", t2, b2, null);
              toast("رجعت الخانة إلى الأصل");
            } else {
              prepSet("العلوم", t2, b2, text);
              toast("حُفظ تعديلك في جهازك");
            }
            editDiv.style.display = "none";
            editBtn.style.display = "";
            enhanceSciencePrep();
          });
          restoreBtn.addEventListener("click", function () {
            prepSet("العلوم", panelEl.dataset.title, panelEl.dataset.box, null);
            toast("استُعيد أصل الخانة");
            enhanceSciencePrep();
          });
          wrap.appendChild(panelEl);
        }
        panelEl.dataset.title = title;
        panelEl.dataset.box = box;
        if (!headBtn.dataset.prepScroll) {
          headBtn.dataset.prepScroll = "1";
          headBtn.addEventListener("click", function () {
            setTimeout(function () {
              headBtn.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 80);
          });
        }
        var open = !!body;
        var wantDisplay = open ? "" : "none";
        if (panelEl.style.display !== wantDisplay)
          panelEl.style.display = wantDisplay;
        if (body) {
          var wantBody = edited != null ? "none" : "";
          if (body.style.display !== wantBody) body.style.display = wantBody;
        }
        var badgeEl = panelEl.querySelector(".g8-sci-badge");
        var wantBadge = edited != null ? "" : "none";
        if (badgeEl.style.display !== wantBadge) badgeEl.style.display = wantBadge;
        var viewEl = panelEl.querySelector(".g8-sci-view");
        var wantView = edited != null ? edited : "";
        if (viewEl.textContent !== wantView) viewEl.textContent = wantView;
        if (viewEl.style.display !== wantBadge) viewEl.style.display = wantBadge;
        var restoreEl = panelEl.querySelector(".g8-sci-restore");
        if (restoreEl.disabled !== (edited == null)) {
          restoreEl.disabled = edited == null;
          restoreEl.style.opacity = edited == null ? ".55" : "";
        }
        var labEl = headBtn.querySelector("span");
        /* عنوان الخانة يبقى كما في العلوم؛ علامة التعديل في الشارة */
        void labEl;
      });
    });
  }

  /* أدوات علوم ثامن: تقسيم كامل وجدول واختيار دروس للطباعة */
  function scienceDivision(full) {
    var wrap = el("div", "g8-sci-division");
    var items = [];
    try { items = window.__QB8_UI.bank("science"); } catch (e) {}
    [1, 2].forEach(function (term) {
      var hh = el("h4", null, term === 1 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني");
      hh.style.cssText = "color:#1a2b45;margin:14px 0 6px";
      wrap.appendChild(hh);
      var doors = {};
      items.filter(function (it) { return it._term === term; }).forEach(function (it) {
        doors[it._doorNum] = doors[it._doorNum] || { t: String(it._doorLabel || it._door || "").replace(/^الباب\s+[^:]+:\s*/, ""), lessons: {} };
        doors[it._doorNum].lessons[it._lessonNum] = it._lessonTitle;
      });
      Object.keys(doors).sort(function (a, b) { return a - b; }).forEach(function (dn) {
        var d = doors[dn], nums = Object.keys(d.lessons).sort(function (a, b) { return a - b; });
        var dh = el("p", null, "الباب " + (ORD[dn - 1] || dn) + ": " + d.t +
          " — " + nums.length + " دروس");
        dh.style.cssText = "font-weight:800;color:#1a2b45;margin:10px 0 4px";
        wrap.appendChild(dh);
        if (full) {
          var ol = el("ol");
          ol.style.cssText = "margin:0;padding-inline-start:22px;line-height:1.95";
          nums.forEach(function (ln) { ol.appendChild(el("li", null, d.lessons[ln])); });
          wrap.appendChild(ol);
        }
      });
    });
    return wrap;
  }
  function enhanceScienceTools() {
    if (panel) return;
    document.querySelectorAll("section").forEach(function (sec) {
      var h2 = sec.querySelector(":scope > h2");
      if (!h2 || h2.textContent.indexOf("أدوات تحضير الدرس") < 0) return;
      var card = sec.querySelector(":scope > div:last-child");
      if (!card) return;
      var h3 = card.querySelector("h3");
      if (!h3) return;
      var tab = h3.textContent.trim();
      if (tab === "الاختبارات") {
        card.querySelectorAll(".g8-sci-division,.g8-sci-printpicker,.g8-sci-planhead")
          .forEach(function (x) { x.remove(); });
        /* عبدالله 2026-12-21: إعداد الاختبار في تحضير الأستاذ يستعمل
           نفس بنك أسئلة الدرس والتدريب، لا مجمّعًا منفصلًا */
        if (!card.querySelector(".g8-sci-exambank")) {
          var eb = el("div", "g8-sci-exambank");
          eb.style.cssText = "background:#f4f8fc;border:1px solid #dbe4f0;" +
            "border-radius:10px;padding:12px;margin:0 0 14px";
          var bb = el("button", "lab-btn is-primary",
            "إنشاء اختبار من البنك");
          bb.type = "button";
          bb.addEventListener("click", function () {
            if (window.__QB8_UI) window.__QB8_UI.openExamBuilder("science");
          });
          eb.appendChild(bb);
          var bn = el("p", null,
            "نفس بنك أسئلة الدرس وخانة التدريب: اختر الأبواب والدروس " +
            "والأنواع والعدد والدرجات، واطبع الاختبار ونسخة الإجابات النموذجية منفصلتين.");
          bn.style.cssText = "color:#4a5b73;margin:8px 0 0;line-height:1.8";
          eb.appendChild(bn);
          card.insertBefore(eb, h3.nextSibling);
        }
        return;
      }
      card.querySelectorAll(".g8-sci-exambank")
        .forEach(function (x) { x.remove(); });
      if (tab !== "الخطة الدراسية" && tab !== "تقسيم الدروس") {
        card.querySelectorAll(".g8-sci-division,.g8-sci-printpicker,.g8-sci-planhead")
          .forEach(function (x) { x.remove(); });
        return;
      }
      if (tab === "تقسيم الدروس") {
        card.querySelectorAll(".g8-sci-printpicker,.g8-sci-planhead")
          .forEach(function (x) { x.remove(); });
        var dv = card.querySelector(".g8-sci-division");
        if (dv && !dv.querySelector("ol")) dv.remove();
        if (!card.querySelector(".g8-sci-division"))
          card.insertBefore(scienceDivision(true), card.querySelector("textarea"));
      }
      if (tab === "الخطة الدراسية") {
        var dv2 = card.querySelector(".g8-sci-division");
        if (dv2 && dv2.querySelector("ol")) dv2.remove();
        if (!card.querySelector(".g8-sci-division")) {
          var th = el("h4", "g8-sci-planhead", "الجدول الزمني الدراسي — الأبواب والدروس");
          th.style.cssText = "color:#1a2b45;margin:16px 0 6px";
          card.appendChild(th);
          card.appendChild(scienceDivision(false));
        }
        var sel = card.querySelector("select");
        var sig = sel ? Array.prototype.map.call(sel.options, function (o) {
          return o.value; }).join(",") : "";
        var picker = card.querySelector(".g8-sci-printpicker");
        if (sel && (!picker || picker.dataset.sig !== sig)) {
          if (picker) picker.remove();
          picker = el("div", "g8-sci-printpicker");
          picker.dataset.sig = sig;
          picker.style.cssText = "background:#f4f8fc;border:1px solid #dbe4f0;" +
            "border-radius:10px;padding:12px;margin-top:14px";
          picker.appendChild(el("b", null, "تنزيل تحضير دروس مختارة من هذا الفصل"));
          var note = el("p", null,
            "اختر أبوابًا ودروسًا أو حدّد الكل؛ يُنزَّل تحضير كل درس (أهداف وتمهيد وعرض زبدة الكراسة وتقويم) بنموذج المدرسة أعلاه.");
          note.style.cssText = "color:#4a5b73;font-size:13px;margin:6px 0";
          picker.appendChild(note);
          var boxes = [], doorBoxes = {}, lastDoor = "";
          Array.prototype.forEach.call(sel.options, function (o) {
            var doorTitle = String(o.textContent).split(" / الدرس")[0];
            if (doorTitle !== lastDoor) {
              lastDoor = doorTitle;
              var dh = el("label");
              dh.style.cssText = "display:flex;gap:6px;align-items:center;" +
                "font-weight:800;color:#1a2b45;margin:10px 0 4px;line-height:1.7";
              var dc = document.createElement("input"); dc.type = "checkbox";
              dh.appendChild(dc);
              dh.appendChild(el("span", null, doorTitle));
              picker.appendChild(dh);
              doorBoxes[doorTitle] = [];
              dc.addEventListener("change", function () {
                doorBoxes[doorTitle].forEach(function (cb) {
                  cb.checked = dc.checked;
                });
              });
            }
            var lab = el("label");
            lab.style.cssText = "display:flex;gap:6px;align-items:center;margin:3px 18px 3px 0;line-height:1.7";
            var cb = document.createElement("input"); cb.type = "checkbox";
            cb.value = o.value; cb.checked = o.value === sel.value;
            lab.appendChild(cb);
            lab.appendChild(el("span", null, o.textContent));
            picker.appendChild(lab); boxes.push(cb);
            doorBoxes[doorTitle].push(cb);
          });
          var row = el("div");
          row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:12px";
          function mk(label, cls, fn) {
            var b = el("button", "lab-btn" + (cls ? " " + cls : ""), label);
            b.type = "button"; b.addEventListener("click", fn); row.appendChild(b); return b;
          }
          mk("تحديد الكل", "", function () {
            boxes.forEach(function (cb) { cb.checked = true; }); });
          mk("إلغاء الكل", "", function () {
            boxes.forEach(function (cb) { cb.checked = false; }); });
          var go = mk("تنزيل تحضير المختار", "is-primary", function () {
            var picked = boxes.filter(function (cb) { return cb.checked; })
              .map(function (cb) { return cb.value; });
            if (!picked.length) { toast("اختر درسًا واحدًا على الأقل"); return; }
            var orig = sel.value, i = 0;
            go.disabled = true;
            (function next() {
              if (i >= picked.length) {
                setSel(orig); go.disabled = false;
                toast("نُزّل تحضير " + picked.length + " درسًا");
                return;
              }
              setSel(picked[i++]);
              setTimeout(function () {
                var dl = Array.prototype.filter.call(
                  card.querySelectorAll("button"), function (b) {
                    return b.textContent.indexOf("تنزيل تحضير الدرس") >= 0; })[0];
                if (dl) dl.click();
                setTimeout(next, 900);
              }, 450);
            })();
            function setSel(v) {
              var setter = Object.getOwnPropertyDescriptor(
                window.HTMLSelectElement.prototype, "value").set;
              setter.call(sel, v);
              sel.dispatchEvent(new Event("change", { bubbles: true }));
            }
          });
          picker.appendChild(row);
          card.insertBefore(picker, card.querySelector(".g8-sci-division") &&
            card.querySelector(".g8-sci-division").previousSibling);
        }
      }
    });
  }
  new MutationObserver(function () { enhanceSciencePrep(); enhanceScienceTools(); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
