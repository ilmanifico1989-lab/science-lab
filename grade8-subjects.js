/* مختبر العلوم — خانة مواد الصف الثامن (حقن، 2026-12-16 بأمر عبدالله)
   الطالب يخش برمز الثامن فتظهر له خانة «مواد الصف الثامن»:
   العلوم تبقى داخل المختبر، والرياضيات (أولًا) والعربي تُفتحان من
   محتوى تطبيق المنهج بمدخل مقيد بالثامن فقط، دون إعطاء الطلبة
   التطبيق الجديد. حدود الحماية: الرابط داخل الكود، والإخفاء واجهة
   لا قفل حقيقي حتى الحسابات/التسكير وقت نشر المنهل. */
(function () {
  "use strict";
  var ALMANHAL = "https://ilmanifico1989-lab.github.io/almanhal/";
  var SUBJECTS = [
    { label: "العلوم", hint: "داخل المختبر", href: null },
    { label: "الرياضيات", hint: "47 درسًا", href: ALMANHAL + "?grade8=1&subject=math" },
    { label: "اللغة العربية", hint: "39 درسًا", href: ALMANHAL + "?grade8=1&subject=arabic" },
    { label: "اللغة الإنجليزية", hint: "قيد التجهيز", href: null, soon: true },
    { label: "التربية الإسلامية", hint: "قيد التجهيز", href: null, soon: true },
    { label: "التاريخ", hint: "قيد التجهيز", href: null, soon: true },
    { label: "الجغرافيا", hint: "قيد التجهيز", href: null, soon: true },
    { label: "الحاسوب", hint: "قيد التجهيز", href: null, soon: true },
    { label: "التربية الوطنية", hint: "قيد التجهيز", href: null, soon: true },
    { label: "القرآن الكريم", hint: "قيد التجهيز", href: null, soon: true }
  ];
  var css = [
    ".g8s-fab{position:fixed;inset-inline-end:14px;bottom:92px;z-index:80;height:48px;padding:0 18px;border:0;border-radius:99px;font:inherit;font-weight:800;font-size:14.5px;color:#fff;background:linear-gradient(135deg,#1d9e6c,#14663f);box-shadow:0 10px 26px rgba(0,0,0,.3);cursor:pointer}",
    ".g8s-sheet{position:fixed;z-index:81;inset-inline:0;bottom:0;margin:0 auto;max-width:640px;background:#fff;border-radius:28px 28px 0 0;padding:16px 18px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -14px 40px rgba(0,0,0,.32);transform:translateY(105%);transition:transform .32s ease;font-family:inherit}",
    ".g8s-sheet.open{transform:none}",
    ".g8s-sheet h3{margin:2px 4px 12px;font-size:18px;font-weight:900;color:#14532d}",
    ".g8s-item{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:start;border:2px solid #cfe3d2;background:#f7faf7;border-radius:16px;padding:15px 16px;margin:0 0 10px;font:inherit;cursor:pointer}",
    ".g8s-item b{font-size:16.5px;font-weight:900;color:#173d31}",
    ".g8s-item small{font-size:13px;font-weight:700;color:#5b7263}",
    ".g8s-item.soon{opacity:.55;cursor:default}",
    ".g8s-bg{position:fixed;inset:0;z-index:80;background:rgba(10,30,20,.45);display:none}",
    ".g8s-bg.open{display:block}"
  ].join("\n");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var fab = document.createElement("button");
  fab.className = "g8s-fab";
  fab.textContent = "مواد الصف الثامن";
  fab.style.display = "none";
  var bg = document.createElement("div");
  bg.className = "g8s-bg";
  var sheet = document.createElement("div");
  sheet.className = "g8s-sheet";
  sheet.innerHTML = "<h3>مواد الصف الثامن</h3>";
  SUBJECTS.forEach(function (s) {
    var b = document.createElement("button");
    b.className = "g8s-item" + (s.soon ? " soon" : "");
    b.innerHTML = "<b>" + s.label + "</b><small>" + s.hint + "</small>";
    b.addEventListener("click", function () {
      if (!s.href) { close(); return; } /* العلوم: تبقى في المختبر */
      location.href = s.href;
    });
    sheet.appendChild(b);
  });
  function close() { sheet.classList.remove("open"); bg.classList.remove("open"); }
  fab.addEventListener("click", function () {
    sheet.classList.add("open"); bg.classList.add("open");
  });
  bg.addEventListener("click", close);
  document.body.appendChild(bg);
  document.body.appendChild(sheet);
  document.body.appendChild(fab);

  function refresh() {
    var grades = "", role = "";
    try {
      grades = sessionStorage.getItem("lab-grades") || "";
      role = sessionStorage.getItem("lab-role.v1") || "";
    } catch (e) {}
    var onEntry = !!document.querySelector(".lg");
    var show = !onEntry && role && grades.indexOf("8") >= 0;
    fab.style.display = show ? "" : "none";
    if (!show) close();
  }
  new MutationObserver(refresh).observe(document.documentElement,
    { subtree: true, childList: true });
  refresh();
})();
