/* تنقل المختبر وزر الرجوع (ملاحظة عبدالله 2026-12-21):
   زر رجوع الهاتف كان يخرج من التطبيق كليًا لأن التنقل داخلي بلا
   History. هذه الطبقة تدفع حالة عند كل انتقال داخلي أعمق
   (رئيسية ← مواد/أبواب ← درس ← عرض/فيديو/نشاط ← قائمة/ورقة)،
   وعند popstate ترجع خطوة واحدة في التسلسل نفسه بدل الخروج.
   ومعها زر «رجوع» ظاهر واضح في كل شاشة داخلية بنفس السلوك.
   لا تغيّر أي آلية قائمة: الرجوع يضغط أزرار التطبيق نفسها
   (العودة للدرس، الرئيسية في الشريط الأسفل، مادة العلوم). */
(function () {
  "use strict";
  var histDepth = 0;      /* عدد حالاتنا المدفوعة في تاريخ المتصفح */
  var exitOpen = false;   /* رسالة «هل تريد الخروج؟» ظاهرة */
  /* حالة حارسة أسفل حالات التنقل: عند الرئيسية يلتقط سهم رجوع
     الجهاز بدل أن يضيع بلا خروج (ملاحظة عبدالله 2026-12-22).
     الضغطة الأولى عند الرئيسية تفتح رسالة الخروج، والثانية
     وراءها أو «نعم» تخرج، و«لا» تبقى في التطبيق. */
  history.pushState({ labGuard: 1 }, "", location.href);
  var suppressUntil = 0;  /* كتم المطابقة أثناء تنفيذ رجوع */
  var lastDepth = 0;

  var css = document.createElement("style");
  css.textContent =
    ".lab-backbtn{position:fixed;z-index:65;inset-inline-end:14px;" +
    "bottom:calc(92px + env(safe-area-inset-bottom));height:46px;padding:0 18px;" +
    "border-radius:99px;display:none;align-items:center;gap:7px;border:0;" +
    "font:inherit;font-weight:800;font-size:15px;color:#fff;cursor:pointer;" +
    "background:linear-gradient(135deg,#0e7c86,#0a5a63);" +
    "box-shadow:0 10px 26px rgba(10,60,70,.35);transition:transform .15s,opacity .15s}" +
    ".lab-backbtn.show{display:flex}" +
    ".lab-backbtn:active{transform:scale(.95)}" +
    ".lab-backbtn svg{flex:none}" +
    /* بلا حركة دخول: كانت تبدأ بشفافية صفر على كل شاشة معاد رسمها
       فتظهر رمشة عند التنقل (ملاحظة عبدالله 2026-12-21) */
    ".g8-panel,.lab-lesson,.hd{animation:none!important}" +
    ".lab-exitbg{position:fixed;inset:0;z-index:90;display:none;align-items:center;" +
    "justify-content:center;background:rgba(8,30,34,.55);padding:22px}" +
    ".lab-exitbg.show{display:flex}" +
    ".lab-exitbox{background:#fff;border-radius:20px;padding:24px 22px;max-width:340px;" +
    "width:100%;text-align:center;box-shadow:0 18px 44px rgba(0,0,0,.3)}" +
    ".lab-exitbox p{margin:0 0 20px;font-size:19px;font-weight:800;color:#123}" +
    ".lab-exitrow{display:flex;gap:12px}" +
    ".lab-exitrow button{flex:1;height:50px;border:0;border-radius:14px;font:inherit;" +
    "font-weight:800;font-size:17px;cursor:pointer}" +
    ".lab-exityes{background:linear-gradient(135deg,#0e7c86,#0a5a63);color:#fff}" +
    ".lab-exitno{background:#e8e2d2;color:#123}" +
    "html{background:#e9dfc9}";
  document.head.appendChild(css);

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "lab-backbtn";
  btn.setAttribute("aria-label", "رجوع خطوة");
  /* سهم لليمين: اتجاه الرجوع في واجهة عربية RTL */
  btn.innerHTML =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 12h15M13 5l7 7-7 7"/></svg><span>رجوع</span>';
  btn.addEventListener("click", function () {
    if (histDepth > 0) history.back();
    else stepBack();
  });
  function mountBtn() { if (!btn.isConnected) document.body.appendChild(btn); }

  var exitBg = document.createElement("div");
  exitBg.className = "lab-exitbg";
  exitBg.setAttribute("role", "alertdialog");
  exitBg.setAttribute("aria-label", "هل تريد الخروج؟");
  exitBg.innerHTML =
    '<div class="lab-exitbox"><p>هل تريد الخروج؟</p>' +
    '<div class="lab-exitrow">' +
    '<button type="button" class="lab-exityes">نعم</button>' +
    '<button type="button" class="lab-exitno">لا</button>' +
    "</div></div>";
  function exitApp(extra) {
    suppressUntil = Date.now() + 3000;
    try { window.close(); } catch (e) {}
    history.go(-(histDepth + extra));
  }
  exitBg.querySelector(".lab-exityes").addEventListener("click", function () {
    exitOpen = false; exitBg.classList.remove("show");
    exitApp(2); /* الحارسة + صفحة الدخول: خروج من التطبيق */
  });
  exitBg.querySelector(".lab-exitno").addEventListener("click", function () {
    exitOpen = false; exitBg.classList.remove("show");
  });
  function showExit() {
    if (!exitBg.isConnected) document.body.appendChild(exitBg);
    exitOpen = true; exitBg.classList.add("show");
    /* أعد الحالة الحارسة حتى تلتقط الضغطة الثانية و«لا» تبقى */
    history.pushState({ labGuard: 1 }, "", location.href);
  }

  function vis(e) {
    if (!e) return false;
    var r = e.getBoundingClientRect(), s = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && s.display !== "none" && s.visibility !== "hidden";
  }
  function navBtn(label) {
    var found = null;
    document.querySelectorAll(".lab-nav button").forEach(function (b) {
      if ((b.innerText || "").trim().replace(/\s+/g, " ") === label) found = b;
    });
    return found;
  }

  /* عمق الشاشة الحالية في التسلسل: 0 رئيسية/دخول، 1 أبواب مادة أو
     شاشة جانبية، 2 درس، 3 عرض/فيديو/نشاط داخل الدرس، +1 لقائمة
     الدروس أو ورقة المزيد أو شاشة الترحيب فوق أيٍّ منها. */
  function depth() {
    if (document.querySelector(".lg")) return 0;
    var d;
    var panel = document.querySelector(".g8-panel");
    if (panel) {
      d = panel.querySelector(".lab-lesson") ? 2 : 1;
      if (panel.querySelector(".lab-panel-head")) d = 3;
    } else if (document.querySelector(".lab-lesson")) {
      d = document.querySelector(".lab-panel-head") ? 3 : 2;
    } else if (vis(document.querySelector(".hd"))) {
      d = 0;
    } else {
      d = document.querySelector(".lab-nav") ? 1 : 0;
    }
    if (document.body.classList.contains("ui-sheet-open") ||
        document.body.classList.contains("ui-tree-open") ||
        document.querySelector(".g8-tree-wrap") ||
        vis(document.querySelector(".ui-wel-bg"))) d += 1;
    /* أدوات التحضير أعمق من الدرس حتى يرجع منها إليه لا للرئيسية */
    if (document.querySelector(".g8-tools")) d = Math.max(d, 3);
    return d;
  }

  /* خطوة رجوع واحدة بأزرار التطبيق نفسها */
  function stepBack() {
    if (document.fullscreenElement) { document.exitFullscreen(); return true; }
    if (document.body.classList.contains("ui-sheet-open")) {
      document.body.classList.remove("ui-sheet-open"); return true;
    }
    var wel = document.querySelector(".ui-wel-bg");
    if (vis(wel)) {
      var skip = wel.querySelector("button.skip") || document.querySelector("button.skip");
      if (skip) { skip.click(); return true; }
    }
    var treeClose = document.querySelector(".g8-tree-close");
    if (treeClose) { treeClose.click(); return true; }
    if (document.body.classList.contains("ui-tree-open")) {
      document.body.classList.remove("ui-tree-open"); return true;
    }
    var viewBack = document.querySelector(".lab-panel-head .lab-btn");
    if (vis(viewBack)) { viewBack.click(); return true; }
    /* من أدوات تحضير الدرس: زر عودتها نفسه يرجع للدرس/المادة */
    var toolsBack = null;
    document.querySelectorAll(".g8-tools > button").forEach(function (b) {
      var t = (b.innerText || "").trim();
      if (t === "العودة للدرس" || t === "العودة للمادة") toolsBack = b;
    });
    if (vis(toolsBack)) { toolsBack.click(); return true; }
    var panel = document.querySelector(".g8-panel");
    if (panel && panel.querySelector(".lab-lesson")) {
      var home = navBtn("الرئيسية"); if (home) { home.click(); return true; }
    }
    if (panel) {
      /* أبواب المادة ← مواد/رئيسية العلوم */
      var sci = null;
      document.querySelectorAll(".ds-subj").forEach(function (b) {
        if (((b.querySelector("b") || {}).textContent || "") === "العلوم") sci = b;
      });
      if (sci) {
        sci.click();
        /* لو كانت العلوم واقفة على درس قبل فتح المادة، أكمل للرئيسية
           حتى تكون الخطوة واحدة: أبواب المادة ← الرئيسية */
        setTimeout(function () {
          if (!document.querySelector(".g8-panel") && !vis(document.querySelector(".hd"))) {
            var h = navBtn("الرئيسية"); if (h) h.click();
          }
          sync(true);
        }, 380);
        return true;
      }
    }
    if (depth() > 0) {
      var h2 = navBtn("الرئيسية"); if (h2) { h2.click(); return true; }
    }
    return false;
  }

  function sync(force) {
    mountBtn();
    var d = depth();
    btn.classList.toggle("show", d > 0);
    if (!force && Date.now() < suppressUntil) { lastDepth = d; return; }
    if (d > histDepth) {
      for (var i = histDepth; i < d; i++)
        history.pushState({ labNav: i + 1 }, "", location.href);
      histDepth = d;
    } else if (d < histDepth) {
      /* رجوع بأزرار التطبيق نفسها: اسحب الحالات الزائدة بصمت */
      var diff = histDepth - d;
      histDepth = d;
      suppressUntil = Date.now() + 700;
      history.go(-diff);
    }
    lastDepth = d;
  }

  window.addEventListener("popstate", function () {
    if (Date.now() < suppressUntil) return; /* سحبنا الصامت أعلاه */
    if (histDepth <= 0) {
      /* عند الرئيسية: ضغطة أولى رسالة، وثانية وراءها خروج */
      if (exitOpen) {
        exitOpen = false; exitBg.classList.remove("show");
        exitApp(1);
      } else showExit();
      return;
    }
    histDepth -= 1;
    suppressUntil = Date.now() + 700;
    stepBack();
    setTimeout(function () { sync(true); }, 450);
  });

  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; sync(false); }, 60);
  }).observe(document.documentElement, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ["class"]
  });
  if (document.readyState !== "loading") sync(false);
  else document.addEventListener("DOMContentLoaded", function () { sync(false); });
})();
