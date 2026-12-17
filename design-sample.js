/* عينة تصميم مختبر العلوم (2026-12-16) — شكل فقط + شريط مواد ثامن مفرد.
   لا منطق جديد: نفس المواد والروابط والحالات كما في grade8-subjects.js،
   لكن مفردة في شريط واضح تحت الترويسة بدل زر عائم وورقة مخفية.
   العلوم تبقى داخل المختبر، الرياضيات والعربي يفتحان بمدخل الثامن
   المقيد، والباقي «قيد التجهيز». */
(function () {
  "use strict";
  var ALMANHAL = "https://ilmanifico1989-lab.github.io/almanhal/";
  function ico(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + "</svg>";
  }
  var SUBJECTS = [
    { label: "العلوم", hint: "داخل المختبر", href: null, cur: true, c: "#0e7c86", bg: "#d9f2f0",
      icon: ico('<path d="M9 3h6M10 3v6l-5 9.2A2 2 0 0 0 6.8 21h10.4a2 2 0 0 0 1.8-2.8L14 9V3"/><path d="M7.5 15h9"/>' ) },
    { label: "الرياضيات", hint: "47 درسًا", embed: ALMANHAL + "?grade8=1&subject=math", c: "#12808a", bg: "#dff3f1",
      icon: ico('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>' ) },
    { label: "اللغة العربية", hint: "39 درسًا", embed: ALMANHAL + "?grade8=1&subject=arabic", c: "#177f7a", bg: "#e0f3ec",
      icon: ico('<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>' ) },
    { label: "اللغة الإنجليزية", hint: "قيد التجهيز", soon: true, c: "#d84f7e", bg: "#fde3ec",
      icon: ico('<path d="M4 5h9M8.5 3v2c0 4-2.5 7.5-5.5 9.5M5.5 8.5c1.8 3 4.8 5.5 8 6.5M13 21l4.5-10L22 21M14.8 17h5.4"/>' ) },
    { label: "التربية الإسلامية", hint: "قيد التجهيز", soon: true, c: "#1d9e6c", bg: "#dcf5e7",
      icon: ico('<path d="M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V4z"/><path d="M4 18a2 2 0 0 1 2-2h13"/>' ) },
    { label: "التاريخ", hint: "قيد التجهيز", soon: true, c: "#a86a2c", bg: "#f6e8d5",
      icon: ico('<path d="M4 21h16M5 21v-9M9.5 21v-9M14.5 21v-9M19 21v-9M3 12l9-7 9 7z"/>' ) },
    { label: "الجغرافيا", hint: "قيد التجهيز", soon: true, c: "#3d8b37", bg: "#e2f3dc",
      icon: ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/>' ) },
    { label: "الحاسوب", hint: "قيد التجهيز", soon: true, c: "#2f6bf0", bg: "#ddeafd",
      icon: ico('<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2.5 20h19"/>' ) },
    { label: "التربية الوطنية", hint: "قيد التجهيز", soon: true, c: "#c2452d", bg: "#fbe4dc",
      icon: ico('<path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/>' ) },
    { label: "القرآن الكريم", hint: "قيد التجهيز", soon: true, c: "#0f766e", bg: "#d7f0ec",
      icon: ico('<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13M8 9.5h1.5M14.5 9.5H16"/>' ) }
  ];


  /* مواد ثامن داخل المختبر نفسه وبنفس تقسيم وآلية العلوم
     (طلب عبدالله 2026-12-16 22:07 و22:09 و23:18): المادة تفتح في
     لوحة داخل صفحة المختبر تحت ترويسته وشريط المواد، لا غطاء
     بملء الشاشة ولا انتقال لتطبيق ثانٍ. داخل اللوحة تظهر المادة
     بأبوابها ودروسها وبلاطاتها كما في العلوم، وزر «رجوع للمختبر»
     أو ضغط «العلوم» يعيد محتوى المختبر كما كان. */
  var embedPanel = null, hiddenCols = null;
  function closeEmbed() {
    if (embedPanel) { embedPanel.remove(); embedPanel = null; }
    if (hiddenCols) { hiddenCols.style.display = ""; hiddenCols = null; }
    document.querySelectorAll(".ds-subj").forEach(function (b) {
      b.classList.remove("ds-active");
    });
    var sci = document.querySelector(".ds-subj.cur");
    if (sci) sci.classList.add("ds-active");
  }
  function openEmbed(s, btn) {
    closeEmbed();
    var panel = document.createElement("section");
    panel.className = "ds-embed";
    panel.setAttribute("aria-label", s.label + " — الصف الثامن");
    panel.style.cssText = "display:flex;flex-direction:column;background:#fff8f1;" +
      "height:calc(100dvh - 212px);min-height:420px";
    var bar = document.createElement("div");
    bar.style.cssText = "display:flex;align-items:center;gap:10px;padding:9px 12px;" +
      "background:linear-gradient(135deg," + s.c + "," + s.c + "cc);color:#fff;" +
      "box-shadow:0 4px 14px rgba(0,0,0,.18)";
    var back = document.createElement("button");
    back.type = "button";
    back.textContent = "رجوع للمختبر";
    back.style.cssText = "font:inherit;font-weight:900;font-size:15px;color:" + s.c +
      ";background:#fff;border:0;border-radius:99px;padding:8px 18px;cursor:pointer;" +
      "box-shadow:0 3px 8px rgba(0,0,0,.18)";
    var title = document.createElement("b");
    title.textContent = s.label + " — الصف الثامن";
    title.style.cssText = "font-size:17px";
    bar.appendChild(back); bar.appendChild(title);
    var load = document.createElement("div");
    load.textContent = "قاعد يفتح داخل المختبر…";
    load.style.cssText = "padding:18px;text-align:center;font-weight:700;color:" + s.c;
    var fr = document.createElement("iframe");
    fr.src = s.embed;
    fr.title = s.label + " — الصف الثامن";
    fr.setAttribute("allow", "autoplay; fullscreen; microphone");
    fr.style.cssText = "flex:1;width:100%;border:0;display:none;background:#fff";
    fr.addEventListener("load", function () {
      load.remove(); fr.style.display = "block";
    });
    panel.appendChild(bar); panel.appendChild(load); panel.appendChild(fr);
    strip.insertAdjacentElement("afterend", panel);
    embedPanel = panel;
    var cols = panel.parentElement.querySelector(".lab-cols");
    if (cols) { cols.style.display = "none"; hiddenCols = cols; }
    if (btn) btn.classList.add("ds-active");
    back.addEventListener("click", closeEmbed);
    window.scrollTo(0, 0);
  }

  var strip = document.createElement("nav");
  strip.className = "ds-strip";
  strip.setAttribute("aria-label", "مواد الصف الثامن");
  strip.style.display = "none";
  var head = document.createElement("div");
  head.className = "ds-strip-head";
  head.textContent = "مواد الصف الثامن";
  strip.appendChild(head);
  var row = document.createElement("div");
  row.className = "ds-strip-row";
  SUBJECTS.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "ds-subj" + (s.cur ? " cur" : "") + (s.soon ? " soon" : "");
    b.style.setProperty("--sc", s.c);
    b.style.setProperty("--sbg", s.bg);
    if (s.soon) b.setAttribute("aria-disabled", "true");
    b.innerHTML = '<span class="ds-subj-ic">' + s.icon + "</span><b>" + s.label + "</b><small>" + s.hint + "</small>";
    b.addEventListener("click", function () {
      if (s.embed) openEmbed(s, b);
      else if (s.cur) closeEmbed();
      else if (s.href) location.href = s.href;
      /* العلوم: تبقى في المختبر وتغلق أي مادة مفتوحة.
         قيد التجهيز: لا شيء، كما كان. */
    });
    row.appendChild(b);
  });
  strip.appendChild(row);
  document.body.appendChild(strip);

  function refresh() {
    var grades = "", role = "";
    try {
      grades = sessionStorage.getItem("lab-grades") || "";
      role = sessionStorage.getItem("lab-role.v1") || "";
    } catch (e) {}
    if (role) document.documentElement.setAttribute("data-ds-role", role);
    else document.documentElement.removeAttribute("data-ds-role");
    var onEntry = !!document.querySelector(".lg");
    var show = !onEntry && role && grades.indexOf("8") >= 0;
    var top = document.querySelector(".lab-top");
    if (show && top && strip.previousElementSibling !== top) {
      top.insertAdjacentElement("afterend", strip);
    }
    strip.style.display = show ? "" : "none";
  }
  new MutationObserver(refresh).observe(document.documentElement,
    { subtree: true, childList: true });
  refresh();
})();

/* ===== ملخص تفاعلي: بطاقات مفاهيم (ملاحظة عبدالله 2026-12-16 ليلًا) =====
   «الصفحة كأنها ورقة مكتوب فيها كلام، مش تطبيق فيه تفاعل».
   نفس محتوى الملخص حرفيًا، لكن كل نقطة بطاقة مفهوم قابلة للضغط:
   الطالب يضغطها لما يفهمها فتتعلّم ويتقدم شريط الإنجاز، والقوانين
   والتعريفات مميزة بشارة. لا محتوى جديد ولا وظائف مخترعة. */
(function () {
  "use strict";
  var busy = false;
  function iconFor(t) {
    var P = {
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.5 4.5l1.5 1.5M18 18l1.5 1.5M19.5 4.5L18 6M6 18l-1.5 1.5"/>',
      bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
      drop: '<path d="M12 3c3 4 6 7.2 6 11a6 6 0 1 1-12 0c0-3.8 3-7 6-11z"/>',
      thermo: '<path d="M10 4a2 2 0 0 1 4 0v9.3a4.5 4.5 0 1 1-4 0z"/><circle cx="12" cy="18" r="1.6"/>',
      bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/>',
      wave: '<path d="M3 10v4M7.5 7v10M12 4v16M16.5 7v10M21 10v4"/>',
      scale: '<path d="M12 3v18M6 21h12M12 6H5m7 0h7M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6zM19 6l-2.5 6a3.5 3.5 0 0 0 5 0L19 6z"/>',
      book: '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>',
      star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>'
    };
    var k = /شمس|شمسي/.test(t) ? "sun" : /كهرب/.test(t) ? "bolt" :
      /ماء|مياه|سائل/.test(t) ? "drop" : /حرار|درجة الحرارة/.test(t) ? "thermo" :
      /ضوء|ضوئي/.test(t) ? "bulb" : /صوت/.test(t) ? "wave" :
      /=|×/.test(t) ? "scale" : /(^|\s)(هي|هو)(\s|:)/.test(t) ? "book" : "star";
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[k] + "</svg>";
  }
  function badgeFor(text) {
    if (/=|×|÷/.test(text) && /[0-9٠-٩]/.test(text)) return "قانون";
    if (/(^|\s)(هي|هو|تُعرَّف|يُعرَّف|تعريف)(\s|:)/.test(text)) return "تعريف";
    return "";
  }
  function makeCard(el, idx, onToggle) {
    var txt = document.createElement("span");
    txt.className = "ds-sum-txt";
    Array.prototype.slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType === 1 && n.tagName.toLowerCase() === "svg") n.remove();
      else txt.appendChild(n);
    });
    var num = document.createElement("span");
    num.className = "ds-sum-num"; num.textContent = idx + 1;
    var state = document.createElement("span");
    state.className = "ds-sum-state"; state.textContent = "فهمتها؟";
    el.appendChild(num);
    var ic = document.createElement("span");
    ic.className = "ds-sum-ic"; ic.innerHTML = iconFor(txt.textContent || "");
    el.appendChild(ic); el.appendChild(txt);
    var b = badgeFor(txt.textContent || "");
    if (b) {
      var badge = document.createElement("span");
      badge.className = "ds-sum-badge" + (b === "قانون" ? " law" : "");
      badge.textContent = b; el.appendChild(badge);
    }
    el.appendChild(state);
    el.classList.add("ds-sum-item");
    el.setAttribute("role", "button"); el.setAttribute("tabindex", "0");
    el.setAttribute("aria-pressed", "false");
    function toggle() {
      var done = el.classList.toggle("done");
      el.setAttribute("aria-pressed", done ? "true" : "false");
      state.textContent = done ? "✓ فهمتها" : "فهمتها؟";
      onToggle();
    }
    el.addEventListener("click", toggle);
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  }
  function enhanceList(container, items) {
    if (!items.length) return;
    var head = document.createElement("div");
    head.className = "ds-sum-head";
    head.innerHTML = '<div class="ds-sum-head-t"><b>بطاقات الملخص</b><small>اضغط البطاقة لما تفهمها</small></div>' +
      '<div class="ds-sum-prog"><i></i></div><span class="ds-sum-count"></span>';
    document.querySelectorAll(".ds-sum-head").forEach(function (h) { h.remove(); });
    container.parentNode.insertBefore(head, container);
    var bar = head.querySelector(".ds-sum-prog i");
    var count = head.querySelector(".ds-sum-count");
    var hint = head.querySelector("small");
    function update() {
      var done = items.filter(function (i) { return i.classList.contains("done"); }).length;
      bar.style.width = Math.round(done / items.length * 100) + "%";
      count.textContent = done + " من " + items.length;
      var all = done === items.length;
      head.classList.toggle("all", all);
      hint.textContent = all ? "أحسنت، ما شاء الله — كملت الملخص" : "اضغط البطاقة لما تفهمها";
    }
    items.forEach(function (el, i) { makeCard(el, i, update); });
    update();
  }
  function enhanceAll() {
    if (busy) return; busy = true;
    try {
      document.querySelectorAll("ul.lab-summary:not([data-ds-sum])").forEach(function (ul) {
        ul.setAttribute("data-ds-sum", "1");
        enhanceList(ul, Array.prototype.slice.call(ul.querySelectorAll(":scope > li")));
      });
      document.querySelectorAll(".lab-sum-card:not([data-ds-sum])").forEach(function (card) {
        var ps = Array.prototype.slice.call(card.querySelectorAll(":scope > p"));
        if (ps.length < 2) return;
        card.setAttribute("data-ds-sum", "1");
        card.classList.add("ds-sum-list");
        enhanceList(card, ps);
      });
      document.querySelectorAll(".lab-map:not([data-ds-map])").forEach(function (map) {
        map.setAttribute("data-ds-map", "1");
        map.querySelectorAll(".lab-map-b").forEach(function (br) {
          br.setAttribute("role", "button"); br.setAttribute("tabindex", "0");
          function sel() {
            var was = br.classList.contains("ds-sel");
            map.querySelectorAll(".lab-map-b").forEach(function (x) { x.classList.remove("ds-sel"); });
            map.classList.toggle("ds-has-sel", !was);
            if (!was) br.classList.add("ds-sel");
          }
          br.addEventListener("click", sel);
          br.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sel(); }
          });
        });
      });
    } finally { busy = false; }
  }
  new MutationObserver(enhanceAll).observe(document.documentElement,
    { subtree: true, childList: true });
  enhanceAll();
})();

/* ===== تعميم إخراج بطاقات الملخص على كل الطبقات (طلب عبدالله 2026-12-16 21:52)
   نفس الروح في كل شاشة: بطاقات باستيل بأيقونة ورقم وشارة وتقدم،
   بلا تغيير محتوى أو منطق أو روابط، وبلا وظائف مخترعة. */
(function () {
  "use strict";
  var P = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.5 4.5l1.5 1.5M18 18l1.5 1.5M19.5 4.5L18 6M6 18l-1.5 1.5"/>',
    bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    drop: '<path d="M12 3c3 4 6 7.2 6 11a6 6 0 1 1-12 0c0-3.8 3-7 6-11z"/>',
    thermo: '<path d="M10 4a2 2 0 0 1 4 0v9.3a4.5 4.5 0 1 1-4 0z"/><circle cx="12" cy="18" r="1.6"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/>',
    wave: '<path d="M3 10v4M7.5 7v10M12 4v16M16.5 7v10M21 10v4"/>',
    scale: '<path d="M12 3v18M6 21h12M12 6H5m7 0h7M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6zM19 6l-2.5 6a3.5 3.5 0 0 0 5 0L19 6z"/>',
    book: '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9.2A2 2 0 0 0 6.8 21h10.4a2 2 0 0 0 1.8-2.8L14 9V3"/><path d="M7.5 15h9"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>'
  };
  function icon(t) {
    var k = /شمس|شمسي/.test(t) ? "sun" : /كهرب|قدرة/.test(t) ? "bolt" :
      /ماء|مياه|سائل|ضغط/.test(t) ? "drop" : /حرار|تمدد|انكماش/.test(t) ? "thermo" :
      /ضوء|ضوئي/.test(t) ? "bulb" : /صوت|موج/.test(t) ? "wave" :
      /قوة|عزم|رافعة|روافع|شغل/.test(t) ? "scale" : /تجربة|مختبر/.test(t) ? "flask" :
      /فيديو/.test(t) ? "play" : /تقدم|درجة/.test(t) ? "target" : "book";
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[k] + "</svg>";
  }
  function badge(text) {
    if (/=|×|÷/.test(text) && /[0-9٠-٩]/.test(text)) return ["قانون", "law"];
    if (/(^|\s)(هي|هو|تعريف|يُعرَّف|تُعرَّف)(\s|:)/.test(text)) return ["تعريف", ""];
    if (/مثال/.test(text)) return ["مثال", "ex"];
    return null;
  }
  function head(title, hint) {
    var h = document.createElement("div");
    h.className = "ds-head";
    h.innerHTML = '<div class="ds-head-t"><b></b><small></small></div>' +
      '<div class="ds-head-prog"><i></i></div><span class="ds-head-count"></span>';
    h.querySelector("b").textContent = title;
    h.querySelector("small").textContent = hint;
    return h;
  }
  function setProg(h, done, total, doneMsg, hint) {
    h.querySelector(".ds-head-prog i").style.width = (total ? Math.round(done / total * 100) : 0) + "%";
    h.querySelector(".ds-head-count").textContent = done + " من " + total;
    var all = total > 0 && done === total;
    h.classList.toggle("all", all);
    h.querySelector("small").textContent = all ? doneMsg : hint;
  }

  /* رأس الملخص لا يبقى عالقًا عند الانتقال لبلاطة أخرى */
  function cleanOrphans() {
    document.querySelectorAll(".ds-sum-head").forEach(function (h) {
      var n = h.nextElementSibling;
      if (!n || !(n.matches("ul.lab-summary") || n.matches(".lab-sum-card"))) h.remove();
    });
    document.querySelectorAll(".ds-head").forEach(function (h) {
      if (!h.nextElementSibling) h.remove();
    });
  }

  /* نص الدرس: كل قسم بطاقة بأيقونة وشارة وزر «قرأتها» وتقدم */
  function sections() {
    document.querySelectorAll(".lab-sections:not([data-ds-sec])").forEach(function (box) {
      var secs = Array.prototype.slice.call(box.querySelectorAll(":scope > .lab-sec"));
      if (secs.length < 2) return;
      box.setAttribute("data-ds-sec", "1");
      var h = head("بطاقات الدرس", "اضغط «قرأتها» بعد كل قسم");
      box.parentNode.insertBefore(h, box);
      function update() {
        var done = secs.filter(function (s) { return s.classList.contains("ds-done"); }).length;
        setProg(h, done, secs.length, "أحسنت، ما شاء الله — كملت الدرس", "اضغط «قرأتها» بعد كل قسم");
      }
      secs.forEach(function (sec) {
        var h4 = sec.querySelector("h4");
        if (h4 && !h4.querySelector(".ds-ic")) {
          var ic = document.createElement("span");
          ic.className = "ds-ic"; ic.innerHTML = icon(sec.textContent || "");
          h4.insertBefore(ic, h4.children[1] || null);
        }
        var b = badge(sec.textContent || "");
        if (b && !sec.querySelector(".ds-badge")) {
          var bd = document.createElement("span");
          bd.className = "ds-badge " + b[1]; bd.textContent = b[0];
          sec.appendChild(bd);
        }
        var btn = document.createElement("button");
        btn.type = "button"; btn.className = "ds-state"; btn.textContent = "قرأتها؟";
        btn.setAttribute("aria-pressed", "false");
        btn.addEventListener("click", function () {
          var done = sec.classList.toggle("ds-done");
          btn.textContent = done ? "✓ قرأتها" : "قرأتها؟";
          btn.setAttribute("aria-pressed", done ? "true" : "false");
          update();
        });
        sec.appendChild(btn);
      });
      update();
    });
  }

  /* الأسئلة والتقويم: رقم وشارة نوع وعدّاد المجاب */
  function qType(t) {
    if (/صحيح|خطأ|صح أم خطأ/.test(t)) return "صح أم خطأ";
    if (/أكمل|الفراغ/.test(t)) return "أكمل";
    if (/علّل|علل/.test(t)) return "علّل";
    if (/عرّف|عرف/.test(t)) return "عرّف";
    if (/احسب|مسألة|ما مقدار/.test(t)) return "مسألة";
    if (/صل|طابق/.test(t)) return "مطابقة";
    return "سؤال";
  }
  function questions() {
    document.querySelectorAll(".lab-oq:not([data-ds-q])").forEach(function (box) {
      var items = Array.prototype.slice.call(box.querySelectorAll(".lab-oq-item"));
      if (!items.length) items = Array.prototype.slice.call(
        box.querySelectorAll('div[style*="border-radius: 12px"]'));
      items.forEach(function (it) { it.classList.add("ds-qitem"); });
      if (!items.length) return;
      box.setAttribute("data-ds-q", "1");
      var h = head("بطاقات الأسئلة", "كل سؤال يتلوّن لما تجاوبه");
      box.parentNode.insertBefore(h, box);
      function answered(it) {
        if (it.querySelector(".lab-opt.sel,.lab-opt.on,.lab-opt.ok,.lab-opt.bad")) return true;
        var f = it.querySelector("input[type=text],textarea,select");
        return !!(f && f.value && f.value.trim());
      }
      function update() {
        var done = 0;
        items.forEach(function (it) {
          var a = answered(it);
          it.classList.toggle("ds-answered", a);
          if (a) done++;
        });
        setProg(h, done, items.length, "أحسنت، ما شاء الله — جاوبت الكل", "كل سؤال يتلوّن لما تجاوبه");
      }
      items.forEach(function (it, i) {
        var n = document.createElement("span");
        n.className = "ds-qnum"; n.textContent = i + 1;
        it.appendChild(n);
        var bd = document.createElement("span");
        bd.className = "ds-badge"; bd.textContent = qType(it.textContent || "");
        it.appendChild(bd);
        it.addEventListener("click", function () { setTimeout(update, 60); });
        it.addEventListener("input", update);
        it.addEventListener("change", update);
      });
      update();
    });
  }

  /* قوائم المحاور وإحصاءات الرئيسية: أيقونات وترقيم */
  function hubs() {
    document.querySelectorAll(".lab-hub-list:not([data-ds-hub])").forEach(function (ul) {
      ul.setAttribute("data-ds-hub", "1");
      Array.prototype.slice.call(ul.querySelectorAll(":scope > li")).forEach(function (li, i) {
        var n = document.createElement("span");
        n.className = "ds-qnum"; n.textContent = i + 1;
        li.appendChild(n);
      });
    });
    document.querySelectorAll(".hd-stat:not([data-ds-stat])").forEach(function (st) {
      st.setAttribute("data-ds-stat", "1");
      var ic = document.createElement("span");
      ic.className = "ds-ic"; ic.innerHTML = icon(st.textContent || "");
      st.insertBefore(ic, st.firstChild);
    });
  }

  /* التدريب: عدّاد الدروس المختارة بنفس رأس التقدم */
  function training() {
    document.querySelectorAll('.lab-center section[style*="max-width: 900px"]:not([data-ds-tr])').forEach(function (sec) {
      var btns = sec.querySelectorAll("button[aria-pressed]");
      if (btns.length < 3) return;
      sec.setAttribute("data-ds-tr", "1");
      var h = head("اختيارك للتدريب", "اختر دروسًا وابدأ");
      var p = sec.querySelector(":scope > p");
      if (p) p.insertAdjacentElement("afterend", h); else sec.insertBefore(h, sec.children[1] || null);
      function update() {
        var done = sec.querySelectorAll('button[aria-pressed="true"]').length;
        setProg(h, done, btns.length, "اخترت الكل — جاهز للتدريب", "اختر دروسًا وابدأ");
      }
      sec.addEventListener("click", function () { setTimeout(update, 60); });
      update();
    });
  }

  /* الأبواب الدائرية المرقمة (اعتماد عبدالله 2026-12-17): دائرة برقم
     الباب الفعلي من عنوانه «الباب الأول» كما في المنهل، شكل فقط. */
  var ORD = { "الأول": 1, "الثاني": 2, "الثالث": 3, "الرابع": 4, "الخامس": 5,
    "السادس": 6, "السابع": 7, "الثامن": 8, "التاسع": 9, "العاشر": 10,
    "الحادي عشر": 11, "الثاني عشر": 12 };
  function doors() {
    document.querySelectorAll(".hd-ch").forEach(function (u, i) {
      if (u.querySelector(".ds-door-num")) return;
      var em = u.querySelector(".top em");
      var text = em ? em.textContent : "";
      var n = null;
      Object.keys(ORD).sort(function (a, b) { return b.length - a.length; })
        .forEach(function (k) { if (n === null && text.indexOf(k) >= 0) n = ORD[k]; });
      if (n === null) { var m = text.match(/\d+/); n = m ? parseInt(m[0], 10) : i + 1; }
      var num = document.createElement("span");
      num.className = "ds-door-num"; num.textContent = n;
      num.setAttribute("aria-hidden", "true");
      u.insertBefore(num, u.firstChild);
    });
  }

  var busy = false;
  function all() {
    if (busy) return; busy = true;
    try { cleanOrphans(); sections(); questions(); hubs(); training(); doors(); }
    finally { busy = false; }
  }
  new MutationObserver(all).observe(document.documentElement, { subtree: true, childList: true });
  all();
})();
