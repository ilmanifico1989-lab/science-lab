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
  var HISTORY_REVISED = {"1-1":1,"1-2":1,"1-3":1,"1-4":1,"2-1":1,"2-2":1,"2-3":1,"2-4":1,"2-5":1,"2-6":1,"3-1":1,"3-2":1,"3-3":1,"3-4":1,"3-5":1,"4-1":1,"4-1b":1,"4-2":1,"4-2b":1,"4-3":1,"4-3b":1,"5-1":1,"5-2":1,"5-3":1,"5-4":1,"6-1":1,"6-2":1,"answers-door1-a":1,"answers-door1-b":1,"answers-door2-a":1,"answers-door2-b":1,"answers-door3-a":1,"answers-door3-b":1,"answers-door4":1,"6-3":1,"7-1":1,"7-2":1,"answers-door6":1,"answers-door7":1};
  var SLIDES = {"1-1":10,"1-2":15,"1-3":15,"1-4":15,"1-5":14,"2-1":11,"2-2":10,"2-3":15,"2-4":14,"2-5":11,"2-6":13,"2-7":14,"2-8":10,"2-9":12,"2-10":12,"2-11":12,"2-12":14,"2-13":13,"2-14":12,"3-1":11,"3-2":13,"4-1":14,"4-2":11,"4-3":10,"4-4":14,"4-5":12,"4-6":15,"4-7":15,"4-8":12,"5-1":11,"5-2":14,"5-3":15,"5-4":14,"5-5":11,"6-1":14,"6-2":15,"6-3":15,"6-4":13,"6-5":14,"7-1":15,"7-2":15,"7-3":14,"7-4":14,"7-5":14,"7-6":14,"7-7":15,"7-8":14};
  /* شرائح عربي ثامن: تُملأ عند دمج عروض NotebookLM (باب-درس: عدد الشرائح)،
     والملفات في grade8/arabic8-slides/باب-درس/NN.jpg بمستودع الوسائط.
     يمكن حقنها أيضًا من ملف بيانات عبر window.__AR8_SLIDES. */
  var AR_SLIDES = {"1-1":18,"1-2":9,"1-3":10,"1-4":16,"1-5":15,"1-6":12,"1-7":10,"1-8":15,"2-1":14,"2-2":13,"2-3":12,"2-4":14,"3-1":16,"3-2":13,"3-3":13,"3-4":14,"3-5":15,"5-1":15,"5-2":13,"5-3":13,"5-4":14,"5-5":16,"5-6":15,"5-7":15,"6-1":17,"6-2":14,"6-3":15,"6-4":13,"7-1":14,"7-2":15,"7-3":13,"7-4":14,"7-5":12};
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
        return { id: id, n: 0 }; },
      hasVideo: function () { return true; },
      videoId: function (door, lesson) { return (door + 1 + (door > 5 ? 1 : 0)) + "-" + lesson; } },
    "القرآن الكريم": { c: "#0f766e", terms: function () { return [window.__QR8_TERM1, window.__QR8_TERM2]; },
      lc: function () { return window.__QR8_LC; }, x: function () { return window.__QR8_X || {}; },
      lcKey: function (k) { return k; }, media: false, videoDir: "quran8-videos",
      slidesDir: "quran8-slides",
      slides: function (x, door, lesson) { var id = door + "-" + lesson;
        return { id: id, n: 0 }; },
      hasVideo: function () { return false; } },
    /* الحاسوب: 16 درسًا بقرار عبدالله (15 درس التقسيم + الأمن
       السيبراني): 7 فصلًا أول و9 ثانيًا، والأمن السيبراني باب خامس
       تنظيمي. لا فيديوهات معروفة بعد وشرائح صفر حتى تصل العروض،
       فيظهر «قيد الإعداد» بصدق. نشاط كل درس محاكاته العملية في act. */
    "الحاسوب": { c: "#2f6bf0", terms: function () { return [window.__C8_TERM1, window.__C8_TERM2]; },
      lc: function () { return window.__C8_LC; }, x: function () { return window.__C8_X || {}; },
      lcKey: function (k) { return k; }, media: false, videoDir: "computer8-videos",
      slidesDir: "computer8-slides",
      slides: function (x, door, lesson) { var id = door + "-" + lesson;
        return { id: id, n: (window.__C8_SLIDES || {})[id] || 0 }; },
      hasVideo: function () { return false; } },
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
    var bankN = bankCount(lc);
    var rec = ((progStore()[state.label] || {})[state.term]) || {};
    var k = lessonKey();
    var actDone = ((rec.act || {})[k] || []).length;
    var bankDone = ((rec.bank || {})[k] || []).length;
    var measurable = actN > 0 && bankN > 0;
    /* معيار عبدالله: 80% صحيحة من نشاطات الدرس وأسئلته معًا،
       وبشرط خوض النوعين، فيُؤشَّر مكتملًا ومؤهلًا للدرس التالي. */
    var total = actN + bankN, correct = actDone + bankDone;
    var pct = total ? Math.round(correct / total * 100) : 0;
    var complete = measurable && actDone > 0 && bankDone > 0 && correct / total >= 0.8;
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
        state.term = i; state.door = null; state.lesson = null; state.view = null; render();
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
  var TOOL_TABS = [
    ["goals", "الأهداف", "أهداف كل درس."],
    ["intro", "التمهيد", "أفكار التمهيد لكل درس."],
    ["plan", "الخطة الدراسية", "الخطة الدراسية والتوزيع الزمني."],
    ["split", "تقسيم الدروس", "تقسيم الدروس على الحصص والأسابيع."],
    ["grades", "الدرجات", "توزيع الدرجات ومعايير التقييم."],
    ["qa", "الأسئلة والأجوبة", "الأسئلة الرسمية وأجوبتها (للأستاذ فقط)."],
    ["exams", "الاختبارات", "تحضير الاختبارات وطباعتها."]
  ];

  /* خانة تحضير المعلم داخل كل درس (قرار عبدالله 2026-12-21):
     أربع خانات منفصلة — أهداف / تمهيد / عرض (ما يكتبه الطالب في
     الكراسة) / تقويم — كل خانة تُعدَّل وحدها ويُحفظ تعديلها في
     جهاز المعلم (localStorage) مع زر استعادة الأصل، والأصل نفسه
     من بيانات الدرس لا يُمس. نفس الآلية لعلوم ثامن أسفل الملف. */
  var PREP_BOXES = [["goals", "أهداف الدرس"], ["intro", "مقدمة / تمهيد"],
    ["show", "عرض الدرس (ما يكتبه الطالب في الكراسة)"], ["eval", "التقويم"]];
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
    var qs = (lc.evalQs || []).slice();
    Object.keys(lc.open || {}).forEach(function (g) {
      (lc.open[g] || []).forEach(function (it) { if (it && it.q) qs.push(it.q); });
    });
    if (!qs.length) {
      try {
        if (window.__QB8_UI && QBKEY[label])
          qs = window.__QB8_UI.bank(QBKEY[label]).filter(function (it) {
            return it._term === term + 1 && it._doorNum === door &&
              it._lessonNum === lesson + 1;
          }).slice(0, 8).map(function (it) { return it.q; });
      } catch (e) {}
    }
    return qs;
  }
  function prepOrig(lc, box, evalQs) {
    if (box === "goals") return (lc.goals || []).join("\n");
    if (box === "intro")
      return Array.isArray(lc.intro) ? lc.intro.join("\n") : (lc.intro || "");
    if (box === "show")
      return prepSections(lc).map(function (sec) {
        return (sec.h || "") + ((sec.b || []).length ?
          "\n" + sec.b.map(function (b) { return "- " + b; }).join("\n") : "");
      }).join("\n\n");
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
    /* عبدالله 2026-12-21: التحضير داخل الدرس فقط، مش في الرئيسية */
    if (!state.door || state.lesson == null) {
      toast("افتح درسًا أولًا، خانة التحضير داخل الدرس"); return; }
    var cur = (state.door && state.lesson != null) ?
      (state.term + 1) + ":" + state.door.n + "." + (state.lesson + 1) : null;
    state.tools = { tab: tab || "goals",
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
      boxHtml("show", "عرض الدرس (ما يكتبه الطالب في الكراسة)") +
      boxHtml("eval", "التقويم") +
      "<h2>ملخص الدرس</h2><ul>" +
      (lc.summary || []).map(function (g) { return "<li>" + escHtml(g) + "</li>"; }).join("") +
      "</ul></body></html>";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + h],
      { type: "application/msword" }));
    a.download = "تحضير-" + state.label + "-" + les.title + ".doc";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function renderTools() {
    var t = state.tools;
    var sec = el("section", "g8-tools");
    sec.style.cssText = "max-width:900px;margin:0 auto;padding:8px";
    var back = el("button", "lab-btn", "العودة للدرس"); back.type = "button";
    back.addEventListener("click", function () { state.tools = null; render(); });
    sec.appendChild(back);
    var h2 = el("h2", null, "أدوات تحضير الدرس — " + state.label);
    h2.style.cssText = "font-size:24px;color:#1a2b45;margin:10px 0";
    sec.appendChild(h2);
    var tabs = el("div");
    tabs.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px";
    TOOL_TABS.forEach(function (tb) {
      var b = el("button", "lab-btn" + (t.tab === tb[0] ? " is-primary" : ""), tb[1]);
      b.type = "button";
      b.addEventListener("click", function () { t.tab = tb[0]; render(); });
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
    if (t.tab === "goals" || t.tab === "intro") {
      card.appendChild(lessonPicker());
      var lc = les ? toolLc(les.key) : {};
      var editedTab = les ? prepGet(state.label, les.key, t.tab) : null;
      card.appendChild(list(editedTab != null ? prepLines(editedTab) :
        t.tab === "goals" ? (lc.goals || []) :
        (Array.isArray(lc.intro) ? lc.intro :
          (lc.intro ? [lc.intro] : []))));
      if (editedTab != null) {
        var en2 = el("p", null, "هذه نسختك المعدَّلة المحفوظة في جهازك؛ الأصل يرجع من خانة التحضير داخل الدرس.");
        en2.style.cssText = "color:#8a5a00";
        card.appendChild(en2);
      }
      var dl = el("button", "lab-btn is-primary", "تنزيل تحضير الدرس (Word)");
      dl.type = "button"; dl.style.marginTop = "14px";
      dl.addEventListener("click", function () { if (les) downloadPlan(les, lc); });
      card.appendChild(dl);
      var note = el("p", null,
        "يتضمن الملف الخانات الأربع: الأهداف والتمهيد والعرض (ما يكتبه الطالب في الكراسة) والتقويم، بتعديلاتك المحفوظة إن وُجدت، ثم الملخص.");
      note.style.cssText = "color:#4a5b73";
      card.appendChild(note);
    } else if (t.tab === "plan" || t.tab === "split") {
      [0, 1].forEach(function (ti) {
        var hh = el("h4", null, ti === 0 ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني");
        hh.style.cssText = "color:#1a2b45;margin:12px 0 6px";
        card.appendChild(hh);
        var ul = el("ul");
        ul.style.cssText = "margin:0;padding-inline-start:20px;line-height:1.95";
        (state.s.terms()[ti] || []).forEach(function (d) {
          ul.appendChild(el("li", null, "الباب " + (ORD[d.n - 1] || d.n) + ": " +
            d.t + " — " + d.lessons.length + " دروس" +
            (t.tab === "plan" ? " (" + d.lessons.join("، ") + ")" : "")));
        });
        card.appendChild(ul);
      });
      var nk = "g8-tools-note." + state.label + "." + t.tab;
      var nta = document.createElement("textarea");
      nta.style.cssText = "width:100%;min-height:120px;font:inherit;padding:10px;" +
        "border-radius:10px;border:1px solid #cfd8e6;box-sizing:border-box;margin-top:12px";
      nta.placeholder = "ملاحظاتك على " + cur[1] + " (تُحفظ في جهازك تلقائيًا)";
      nta.setAttribute("aria-label", "ملاحظات " + cur[1]);
      try { nta.value = localStorage.getItem(nk) || ""; } catch (e) {}
      nta.addEventListener("input", function () {
        try { localStorage.setItem(nk, nta.value); } catch (e) {}
      });
      card.appendChild(nta);
    } else if (t.tab === "grades") {
      var gk = "g8-tools-grades." + state.label;
      var ta = document.createElement("textarea");
      ta.style.cssText = "width:100%;min-height:220px;font:inherit;padding:10px;" +
        "border-radius:10px;border:1px solid #cfd8e6;box-sizing:border-box";
      ta.placeholder = "لا يوجد محتوى بعد. سيُضاف هنا.";
      ta.setAttribute("aria-label", "الدرجات");
      try { ta.value = localStorage.getItem(gk) || ""; } catch (e) {}
      ta.addEventListener("input", function () {
        try { localStorage.setItem(gk, ta.value); } catch (e) {}
      });
      card.appendChild(ta);
      var gn = el("p", null, "يُحفظ ما تكتبه هنا في جهازك تلقائيًا.");
      gn.style.cssText = "color:#4a5b73";
      card.appendChild(gn);
    } else if (t.tab === "qa") {
      card.appendChild(lessonPicker());
      var items = [];
      try {
        if (window.__QB8_UI && QBKEY[state.label])
          items = window.__QB8_UI.bank(QBKEY[state.label]).filter(function (it) {
            return les && it._term === t.term + 1 &&
              it._doorNum === les.door.n && it._lessonNum === les.lesson + 1;
          });
      } catch (e) {}
      if (!items.length) {
        var lc2 = les ? toolLc(les.key) : {};
        var qs = (lc2.evalQs || []).slice();
        Object.keys(lc2.open || {}).forEach(function (g) {
          (lc2.open[g] || []).forEach(function (it) {
            if (it && it.q) qs.push(it.q + (it.a ? " — الإجابة: " + it.a : ""));
          });
        });
        card.appendChild(list(qs));
      } else {
        var ol = el("ol");
        ol.style.cssText = "margin:0;padding-inline-start:20px;line-height:1.95";
        items.forEach(function (it) {
          ol.appendChild(el("li", null, (it.type ? "(" + it.type + ") " : "") +
            it.q + (it.a ? " — الإجابة: " + it.a : " — الإجابة قيد الإعداد")));
        });
        card.appendChild(ol);
      }
    } else if (t.tab === "exams") {
      var ex = el("button", "lab-btn is-primary", "إنشاء اختبار من البنك");
      ex.type = "button";
      ex.addEventListener("click", function () {
        if (window.__QB8_UI && QBKEY[state.label])
          window.__QB8_UI.openExamBuilder(QBKEY[state.label]);
        else toast("بنك أسئلة هذه المادة قيد الإعداد");
      });
      card.appendChild(ex);
      var en = el("p", null,
        "اختر الأبواب والدروس والأنواع والعدد والدرجات، واطبع الاختبار ونسخة الإجابات منفصلتين.");
      en.style.cssText = "color:#4a5b73";
      card.appendChild(en);
    }
    sec.appendChild(card);
    panel.appendChild(sec);
  }
  function syncPrepTile() {
    document.querySelectorAll(".tiles button").forEach(function (b) {
      if (b.textContent.trim() === "أدوات تحضير الدرس")
        b.style.display = panel ? "none" : "";
    });
  }
  function render() {
    if (state.tools && (!state.door || state.lesson == null)) state.tools = null;
    document.documentElement.classList.toggle("g8-tool", !!state.view);
    panel.innerHTML = "";
    panel.appendChild(hero());
    if (!state.door) panel.appendChild(statsBar());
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
          var ul = el(ordered ? "ol" : "ul");
          ul.style.cssText = "margin:0;padding-inline-start:20px;line-height:1.9";
          items.forEach(function (t) { ul.appendChild(el("li", null, t)); });
          return ul;
        }
        function prepOrigEl(box) {
          if (box === "goals") return prepList(lc.goals || []);
          if (box === "intro") return lc.intro ?
            (Array.isArray(lc.intro) ? prepList(lc.intro) : el("p", null, lc.intro)) :
            el("p", null, "لم يُعدّ بعد.");
          if (box === "show") {
            var secs2 = prepSections(lc);
            if (!secs2.length) return el("p", null, "لم يُعدّ بعد.");
            var wrap2 = el("div");
            secs2.forEach(function (sec) {
              var h4 = el("h4", null, sec.h || "");
              h4.style.cssText = "margin:10px 0 4px;color:#1a2b45;font-size:15px";
              wrap2.appendChild(h4);
              wrap2.appendChild(prepList(sec.b || []));
            });
            return wrap2;
          }
          return evalQs.length ? prepList(evalQs, true) :
            el("p", null, "لا أسئلة تقويم لهذا الدرس بعد.");
        }
        var prepId = state.label + "|" + key;
        if (state.prepFor !== prepId) {
          state.prepFor = prepId; state.prepOpen = false; state.prepBox = "goals";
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
        toolsBtn.addEventListener("click", function () { openTools("goals"); });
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
            "عدّل ما يكتبه الطالب في الكراسة: عنوان القسم في سطر، وكل نقطة في سطر يبدأ بـ«- »." :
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
          });
          paintBox();
          wrap.appendChild(btn); wrap.appendChild(body);
          pgrid.appendChild(wrap);
        });
        prep.appendChild(pgrid);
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
      /* التربية الإسلامية بلا صور إطلاقًا حتى في التحضير (قرار
         عبدالله 2026-12-21): بطاقاتها نص فقط بلا صورة مصغرة،
         والوظيفة كما هي. مادة القرآن الكريم لا تُمس. */
      if (state.label !== "التربية الإسلامية") {
        var th = el("div", "lab-th " + (df[0] === "act" ? "exp" : df[0].indexOf("video") === 0 || df[0].indexOf("answers") === 0 ? "video" : df[0]));
        th.innerHTML = thumb(df[0].indexOf("video") === 0 || df[0].indexOf("answers") === 0 ? "video" :
          df[0] === "talqeen" ? "video" : df[0] === "tasmia" ? "act" : df[0]);
        t.appendChild(th);
      }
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
      if (state.label !== "التربية الإسلامية") t.innerHTML = ICONS[df[0]];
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
            state.door = d; state.lesson = i; state.view = null; state.tree = false; render();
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
    var arr = (window.__QB8 || {})[QB_KEY[state.label]] || [];
    return arr.filter(function (it) {
      var m = /^(?:m8\|(?:math|ar)\|)?(\d+):(\d+)\.(\d+)$/.exec(String(it.lesson || ""));
      return m && +m[1] === state.term + 1 && +m[2] === state.door.n &&
        +m[3] === state.lesson + 1 && cleanTxt(it.q);
    }).map(function (it) {
      return { type: it.type || "أسئلة", q: cleanTxt(it.q),
        a: it.a == null ? null : cleanTxt(it.a) };
    });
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
  function renderView(lc, x) {
    var st = el("div", "g8-view");
    if (state.view === "talqeen" || state.view === "tasmia") {
      var qdata = (window.__QR8_VERSES || {})[lessonKey()];
      if (window.QuranTalqeen && qdata) window.QuranTalqeen.mount(st, qdata, state.view);
      else st.appendChild(el("div", "g8-soon", "التلقين والتسميع قيد الإعداد"));
      return st;
    }
    if (state.view === "slides") {
      var sl = state.s.slides(x, state.door.n, state.lesson + 1);
      var n = sl.n;
      if (!n) { st.appendChild(el("div", "g8-soon", "العرض قيد الإعداد")); return st; }
      var viewer = el("div", "lab-viewer");
      var stage = el("div", "lab-zoom-stage");
      var inner = el("div"); inner.style.width = Math.round(state.zoom * 100) + "%";
      var img = document.createElement("img");
      img.alt = "شريحة " + (state.slide + 1);
      img.style.cssText = "width:100%;border-radius:12px;display:block;aspect-ratio:16/9;background:#fff";
      img.src = MEDIA_BASE + "grade8/" + state.s.slidesDir + "/" + sl.id + "/" +
        (state.slide + 1 < 10 ? "0" : "") + (state.slide + 1) + ".jpg";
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
      v.src = (state.s.videoDir === "history8-videos" && HISTORY_REVISED[vid]) ?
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
      sumItems.forEach(function (s) { ul.appendChild(el("li", null, s)); });
      st.appendChild(ul);
    } else if (state.view === "map") {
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
      if (map.root) mapBox.appendChild(el("p", "g8-map-root", map.root));
      (map.branches || []).forEach(function (br) {
        var d = el("div", "lab-map-b");
        d.appendChild(el("b", null, br.t));
        var ul2 = el("ul");
        (br.kids || []).forEach(function (k) { ul2.appendChild(el("li", null, k)); });
        d.appendChild(ul2); mapBox.appendChild(d);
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
      var open = lc.open || {};
      var bannerB = doneBanner(lc, x); st.appendChild(bannerB);
      if (lc.sourceNote) st.appendChild(el("div", "g8-soon", lc.sourceNote));
      if (!bankCount(lc)) {
        /* أسئلة بنك الدرس نفسه مصنفة بأنواعها */
        var qb = qbItems();
        if (!qb.length) {
          st.appendChild(el("div", "g8-soon", "أسئلة تدريب هذا الدرس قيد الإعداد"));
          return st;
        }
        qb.forEach(function (it, i) {
          var q = el("div", "g8-q");
          q.appendChild(el("span", "lvl", it.type));
          q.appendChild(el("span", "g8-qtext", it.q));
          var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة النموذجية"); rb.type = "button";
          var ans = el("div", "g8-ans", it.a || "إجابتها النموذجية قيد الإعداد.");
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
          q.appendChild(document.createElement("br")); q.appendChild(rb);
          q.appendChild(ans);
          st.appendChild(q);
        });
        return st;
      }
      var bi = 0;
      Object.keys(open).forEach(function (g) {
        (open[g] || []).forEach(function (it) {
          var myIdx = bi++;
          var q = el("div", "g8-q");
          var m = /^\(([^)]+)\)\s*/.exec(it.q || "");
          if (m) q.appendChild(el("span", "lvl", m[1]));
          q.appendChild(el("span", "g8-qtext", m ? it.q.slice(m[0].length) : it.q));
          var rb = el("button", "lab-btn g8-reveal", "أظهر الإجابة النموذجية"); rb.type = "button";
          var ans = el("div", "g8-ans", it.a || "");
          rb.addEventListener("click", function () { ans.classList.toggle("on"); });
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
      /* لعبة تعليمية: مطابقة مصطلحات الدرس بمعانيها، أو أسئلة
         اختيار من بنكه ونشاطه عند غياب المصطلحات */
      var pairs = shuffleArr(termPairs(lc)).slice(0, 6);
      if (pairs.length >= 3) {
        st.appendChild(el("h3", "g8-vtitle", "طابق كل مصطلح بمعناه"));
        var scoreG = scoreBox(pairs.length); st.appendChild(scoreG);
        var cols = el("div", "lab-match-cols");
        var colA = el("div"), colB = el("div");
        var sel = null;
        pairs.forEach(function (pr, i) {
          var b = el("button", "lab-pill", pr[0]); b.type = "button";
          b.addEventListener("click", function () {
            if (b.classList.contains("ok")) return;
            colA.querySelectorAll(".lab-pill").forEach(function (e) { e.classList.remove("sel"); });
            b.classList.add("sel"); sel = { i: i, btn: b };
          });
          colA.appendChild(b);
        });
        shuffleArr(pairs.map(function (pr, i) { return i; })).forEach(function (i) {
          var b = el("button", "lab-pill", pairs[i][1]); b.type = "button";
          b.addEventListener("click", function () {
            if (!sel || b.classList.contains("ok")) return;
            if (sel.i === i) {
              b.classList.add("ok"); sel.btn.classList.add("ok");
              sel.btn.classList.remove("sel");
              scoreG._hit(i, true); sel = null;
            } else {
              b.classList.add("bad");
              setTimeout(function () { b.classList.remove("bad"); }, 600);
            }
          });
          colB.appendChild(b);
        });
        cols.appendChild(colA); cols.appendChild(colB);
        st.appendChild(cols);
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
    var toolTab = pbLabel === "أدوات تحضير الدرس" ? "goals" :
      pbLabel === "الاختبارات" ? "exams" :
      pbLabel === "التقارير والدرجات" ? "grades" : null;
    if (toolTab && panel && state && !pb.closest(".g8-panel")) {
      e.preventDefault(); e.stopPropagation();
      document.body.classList.remove("ui-sheet-open");
      if (toolTab === "goals" && (!state.door || state.lesson == null)) {
        toast("افتح درسًا أولًا، خانة التحضير داخل الدرس"); return;
      }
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
      if (state.door || state.view || state.tree) { state.door=null; state.lesson=null; state.view=null; state.tree=false; state.tools=null; render(); }
      window.scrollTo({top:0,behavior:"smooth"});
    } else if (label === "الدروس") {
      if (state.soon) { toast("دروس هذه المادة قيد التجهيز"); return; }
      /* تفتح قائمة الدروس فعليًا من أي مكان، لا تمرير فقط */
      state.tree=true;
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
      state.view = label === "الأنشطة" ? "act" : "bank";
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
  new MutationObserver(function () { enhanceSciencePrep(); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
