/* آلية «تلقين وتسميع القرآن» العامة داخل درس القرآن.
   مكون واحد يأخذ قائمة آيات أي درس:
   QuranTalqeen.mount(container, {name, from, to, audio, verses:[{n,t}]}, mode)
   mode: "talqeen" | "tasmia". إضافة سورة جديدة (القلم والملك مثلًا)
   تكون بإدخال آياتها في البيانات فقط، بلا إعادة بناء.
   الصوت تلاوة وليد النائحي قالون مقسمة آية آية في quran8-audio-67/68.js؛ لا يُستعمل نطق الجهاز للقرآن أبدًا.
   التلقين كل آيات الدرس مع بعضها: اختر أي آية واسمعها وردّدها وكرّرها وأخفِ تدريجيًا، مع أحكام كل آية.
   التسميع أساسه آلية قرآن صف أول في المنهل (تطبيع المصحف، بدائل
   التعرف، إعادة الجلسة تلقائيًا) مع تحسين: صرامة الترتيب فلا تُكشف
   كلمة لم تُنطق إلا بزر مساعدة، وتمييز الكلمة التالية، ورقم الآية
   يظهر عند إتمامها. */
(function () {
  "use strict";
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function btn(label, primary, fn) {
    var b = el("button", "lab-btn" + (primary ? " is-primary" : ""), label);
    b.type = "button"; b.addEventListener("click", fn); return b;
  }
  /* تطبيع متسامح للمقارنة: إزالة التشكيل وعلامات الوقف وتوحيد
     صور الحروف، حتى لا يتعثر الالتقاط من أول كلمة لاختلاف الرسم */
  function norm(w) {
    return (w || "")
      /* الهمزة على السطر في الرسم (تسـٔل، أفـٔدة) تُنطق همزة وتُكتب
         في التعرف على كرسيها الإملائي، فنردّها لكرسيها قبل المقارنة */
      .replace(/َٔ/g, "أ").replace(/ِٔ/g, "ئ").replace(/ُٔ/g, "ؤ")
      .replace(/ىٰ/g, "ى") /* علىٰ/إلىٰ تُنطق وتُكتب في التعرف على/إلى */
      .replace(/ٰ/g, "ا")
      .replace(/[ً-ٰٟۖ-ۭـ]/g, "")
      .replace(/[إأآٱ]/g, "ا")
      .replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[^ء-ي]/g, "");
  }
  function wordsOf(verses) {
    var out = [];
    verses.forEach(function (v) {
      var ayah = [], leading = [];
      v.t.split(/\s+/).filter(Boolean).forEach(function (w) {
        var expected = normFull(w);
        if (expected) {
          ayah.push({ w: leading.concat(w).join(" "), raw: w,
            expected: expected, alts: [], n: v.n });
          leading = [];
        } else if (ayah.length) {
          // Keep standalone stop marks in the displayed text, not in the speech comparison.
          ayah[ayah.length - 1].w += " " + w;
        } else {
          leading.push(w);
        }
      });
      if (ayah.length) ayah[ayah.length - 1].last = true;
      ayah.forEach(function (word) { out.push(word); });
    });
    /* وجه الوصل يتوقف على الكلمة التالية (نون ساكنة وتنوين قبل
       حرف الإدغام أو الإقلاب مثلًا)، فنحسب البدائل بعد جمع
       الكلمات كلها، وبين الآيتين أيضًا لمن وصل ولم يقف. */
    out.forEach(function (word, i) {
      word.alts = altsFor(word.raw, word.expected,
        i + 1 < out.length ? out[i + 1].raw : null, !!word.last);
    });
    return out;
  }
  function style() {
    if (document.getElementById("qr-talqeen-css")) return;
    var s = el("style"); s.id = "qr-talqeen-css";
    s.textContent =
      ".qr-box{background:rgba(255,255,255,.92);border:1.5px solid #0f766e33;border-radius:16px;padding:16px;margin:8px 0}" +
      ".qr-verse{font-size:1.55rem;line-height:2.3;text-align:center;font-weight:600;color:#123}" +
      ".qr-verse .qr-hidden{color:transparent;border-bottom:2px dotted #0f766e88;border-radius:4px}" +
      ".qr-meta{text-align:center;color:#456;margin:4px 0 10px;font-size:.95rem}" +
      ".qr-ctl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}" +
      ".qr-ctl .lab-btn{min-height:44px;padding:8px 14px}" +
      ".qr-note{text-align:center;color:#7a5b12;background:#fff7e0;border-radius:10px;padding:8px 10px;margin-top:10px;font-size:.95rem}" +
      ".qr-tasmia{font-size:1.4rem;line-height:2.4;text-align:center}" +
      ".qr-tasmia .qr-w{color:transparent;border-bottom:2px dotted #999;border-radius:4px;padding:0 2px}" +
      ".qr-tasmia .qr-w.on{color:#0b6e4f;border-bottom-color:transparent}" +
      ".qr-tasmia .qr-w.prov{color:#0b6e4f;opacity:.55;border-bottom-color:transparent}" +
      ".qr-tasmia .qr-w.hint{color:#b7791f;border-bottom-color:transparent}" +
      ".qr-tasmia .qr-w.next{border-bottom:3px solid #0f766e;background:#0f766e14}" +
      ".qr-tasmia .qr-w.err{border-bottom:3px solid #c0392b;background:#c0392b1f}" +
      ".qr-status.qr-err{color:#a93226;font-weight:700}" +
      ".qr-tasmia .qr-num{color:#0f766e;font-size:1rem;vertical-align:super}" +
      ".qr-status{text-align:center;margin-top:10px;color:#345;min-height:1.4em}" +
      ".qr-rep{display:flex;gap:6px;align-items:center;justify-content:center;margin-top:10px;flex-wrap:wrap}" +
      ".qr-rep button{min-height:40px;min-width:44px;border-radius:10px;border:1.5px solid #0f766e66;background:#fff;font-size:1rem}" +
      ".qr-rep button.on{background:#0f766e;color:#fff}" +
      ".qr-vcard{border:1.5px solid #0f766e2e;border-radius:14px;padding:10px 12px;margin:10px 0;background:#ffffffb8}" +
      ".qr-vcard.playing{border-color:#0f766e;background:#0f766e14}" +
      ".qr-vhead{display:flex;justify-content:space-between;align-items:center;gap:8px}" +
      ".qr-vnum{font-weight:700;color:#0f766e}" +
      ".qr-vhead .lab-btn{min-height:44px;padding:8px 16px}" +
      ".qr-mark{background:#f59e0b33;border-bottom:3px solid #d97706;border-radius:6px;padding:0 3px;cursor:pointer}" +
      ".qr-mark-n{color:#b45309;font-size:.72rem;font-weight:700;margin-inline-start:2px}" +
      ".qr-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}" +
      ".qr-chips .lab-btn{min-height:40px;padding:6px 12px}" +
      ".qr-panel{border:2px solid #d9770666;background:#fffbeb;border-radius:14px;padding:14px;margin:12px 0;line-height:1.9}" +
      ".qr-panel-h{font-weight:700;color:#92400e;margin-bottom:8px;font-size:1.05rem}" +
      ".qr-theory{margin:8px 0;color:#333}" +
      "";
    document.head.appendChild(s);
  }

  /* تلقين صوتي آية آية بصوت وليد النائحي برواية قالون عن نافع
     (ملفات صوت مضمنة تُحمّل عند فتح التلقين فقط)، وأحكام التلاوة
     المرقمة من الكتاب مميزة على مواضعها في الآية: الضغط عليها أو
     على زر الآية يسمع الآية وحدها ويظهر الحكم وشرحه النظري. */
  var audioLoading = {};
  function loadSurahAudio(surah, cb) {
    if ((window.__QR8_AUDIO || {})[surah]) return cb(true);
    if (audioLoading[surah]) { audioLoading[surah].push(cb); return; }
    audioLoading[surah] = [cb];
    var s = document.createElement("script");
    s.src = "grade8/quran8-audio-" + surah + ".js?v=1";
    s.onload = function () {
      var q = audioLoading[surah]; delete audioLoading[surah];
      q.forEach(function (f) { f(!!(window.__QR8_AUDIO || {})[surah]); });
    };
    s.onerror = function () {
      var q = audioLoading[surah]; delete audioLoading[surah];
      q.forEach(function (f) { f(false); });
    };
    document.head.appendChild(s);
  }
  function ahkamFor(data) {
    var verses = window.__QR8_VERSES || {}, ahkam = window.__QR8_AHKAM || {};
    for (var k in verses) {
      var v = verses[k];
      if (v.surah === data.surah && v.from === data.from && v.to === data.to)
        return ahkam[k] || [];
    }
    return [];
  }

  /* التلقين كما صحّحه عبدالله: كل آيات الدرس تطلع مع بعضها
     (الدرس الأول خمس آيات مع بعض)، والطالب يختار أي آية فيسمعها
     وحدها بصوت وليد النائحي (قالون) ويردّدها، مع تكرار 1/3/5/10
     وإخفاء تدريجي، والمواضع الملونة المرقمة أحكام تلاوة كل آية:
     اضغطها أو زر الحكم ليظهر الشرح النظري كاملًا. */
  function mountTalqeen(box, data) {
    var verses = data.verses || [];
    var ahkam = ahkamFor(data);
    var theory = window.__QR8_THEORY || {};
    var hideLevel = 0, repeats = 1;
    var meta = el("div", "qr-meta",
      "سورة " + data.name + " — الآيات " + data.from + "–" + data.to +
      " • اضغط أي آية لتسمعها وحدها بصوت وليد النائحي (قالون)، " +
      "والمواضع الملونة المرقمة أحكام تلاوة: اضغطها ليظهر شرحها");
    var ctl = el("div", "qr-ctl");
    var rep = el("div", "qr-rep");
    rep.appendChild(el("span", null, "تكرار الآية:"));
    [1, 3, 5, 10].forEach(function (r) {
      var b = btn(String(r), false, function () {
        repeats = r;
        rep.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
      });
      if (r === 1) b.classList.add("on");
      rep.appendChild(b);
    });
    var status = el("div", "qr-status");
    var listEl = el("div");
    var panel = el("div", "qr-panel");
    panel.style.display = "none";
    box.appendChild(meta); box.appendChild(rep); box.appendChild(ctl);
    box.appendChild(status); box.appendChild(listEl); box.appendChild(panel);
    if (!ahkam.length)
      box.appendChild(el("div", "qr-note",
        "أحكام التلاوة المرقمة لهذا الجزء تُضاف عند توفر صفحات الكتاب؛ " +
        "التلقين الصوتي آية آية يعمل الآن."));

    var player = document.createElement("audio");
    player.preload = "auto";
    var playingVerse = null, playedCount = 0, verseEls = {};
    player.addEventListener("ended", function () {
      playedCount++;
      if (playingVerse != null && playedCount < repeats) {
        player.currentTime = 0; player.play();
      } else {
        if (verseEls[playingVerse]) verseEls[playingVerse].classList.remove("playing");
        playingVerse = null; playedCount = 0;
        status.textContent = "";
      }
    });
    function playVerse(n) {
      status.textContent = "نجهّز صوت الآية " + n + "…";
      loadSurahAudio(data.surah, function (ok) {
        var src = ok && window.__QR8_AUDIO[data.surah][n];
        if (!src) {
          status.textContent = "تعذر تحميل صوت الآية؛ تأكد من الاتصال ثم اضغط مرة ثانية";
          return;
        }
        if (verseEls[playingVerse]) verseEls[playingVerse].classList.remove("playing");
        playingVerse = n; playedCount = 0;
        player.src = src;
        player.currentTime = 0;
        var p = player.play();
        if (p && p.catch) p.catch(function () {
          status.textContent = "اضغط زر الآية مرة ثانية لتشغيل الصوت";
        });
        if (verseEls[n]) verseEls[n].classList.add("playing");
        status.textContent = "تسمع الآية " + n + " بصوت وليد النائحي — ردّد معها";
      });
    }
    function showAhkam(a) {
      panel.innerHTML = "";
      panel.style.display = "";
      panel.appendChild(el("div", "qr-panel-h",
        "الحكم " + a.n + " — الآية " + a.verse + ": " + a.text));
      a.rules.forEach(function (key) {
        var t = theory[key]; if (!t) return;
        var d = el("div", "qr-theory");
        d.appendChild(el("b", null, t.t + ": "));
        d.appendChild(document.createTextNode(t.d + " "));
        d.appendChild(el("b", null, "حروفه وموضعه: "));
        d.appendChild(document.createTextNode(t.letters + " "));
        d.appendChild(el("b", null, "كيف تنطقه: "));
        d.appendChild(document.createTextNode(t.how + " "));
        d.appendChild(el("b", null, "مثاله من الآية: "));
        d.appendChild(document.createTextNode("«" + a.phrase + "»"));
        panel.appendChild(d);
      });
      panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    function paint() {
      listEl.innerHTML = ""; verseEls = {};
      verses.forEach(function (v) {
        var card = el("div", "qr-vcard");
        verseEls[v.n] = card;
        var head = el("div", "qr-vhead");
        head.appendChild(el("span", "qr-vnum", "الآية " + v.n));
        head.appendChild(btn("▶ اسمع الآية", true, function () { playVerse(v.n); }));
        card.appendChild(head);
        var verseEl = el("div", "qr-verse");
        var ws = v.t.split(/\s+/).filter(Boolean);
        var hideCount = Math.round(ws.length * hideLevel / 4);
        var marks = {};
        ahkam.filter(function (a) { return a.verse === v.n; }).forEach(function (a) {
          for (var i = a.span[0]; i <= a.span[1]; i++)
            (marks[i] = marks[i] || []).push(a);
        });
        ws.forEach(function (w, i) {
          var hidden = hideCount && i >= ws.length - hideCount;
          var sp = el("span", hidden ? "qr-hidden" : "", w);
          if (marks[i] && !hidden) {
            sp.className = "qr-mark";
            sp.title = marks[i].map(function (a) { return "الحكم " + a.n; }).join("، ");
            sp.addEventListener("click", function () {
              showAhkam(marks[i][0]); playVerse(v.n);
            });
            var sup = el("sup", "qr-mark-n",
              marks[i].map(function (a) { return a.n; }).join("،"));
            sp.appendChild(sup);
          }
          verseEl.appendChild(sp);
          verseEl.appendChild(document.createTextNode(" "));
        });
        var num = el("span", null, "﴿" + v.n + "﴾");
        num.style.color = "#0f766e"; num.style.fontSize = "1.05rem";
        verseEl.appendChild(num);
        card.appendChild(verseEl);
        card.style.cursor="pointer";
        card.title="اضغط لسماع الآية "+v.n;
        card.addEventListener("click",function(e){if(e.target.closest("button,.qr-mark"))return;playVerse(v.n);});
        var chips = ahkam.filter(function (a) { return a.verse === v.n; });
        if (chips.length) {
          var chipRow = el("div", "qr-chips");
          chips.forEach(function (a) {
            chipRow.appendChild(btn("الحكم " + a.n, false, function () {
              showAhkam(a); playVerse(v.n);
            }));
          });
          card.appendChild(chipRow);
        }
        listEl.appendChild(card);
      });
    }
    ctl.appendChild(btn("اسمع الدرس آية آية", true, function () {
      var i = 0;
      (function next() {
        if (i >= verses.length) return;
        var n = verses[i++].n, saved = repeats;
        repeats = 1; playVerse(n);
        var iv = setInterval(function () {
          if (playingVerse === null) {
            clearInterval(iv); repeats = saved; next();
          }
        }, 400);
      })();
    }));
    ctl.appendChild(btn("أخفِ تدريجيًا", false, function () {
      hideLevel = Math.min(4, hideLevel + 1); paint();
    }));
    ctl.appendChild(btn("أظهر الكل", false, function () { hideLevel = 0; paint(); }));
    paint();
  }
  /* أساس الصح والخطأ هو نطق التلاوة والتلقين (وليد النائحي قالون)
     لا رسم المصحف: الكلمة تُقارن كما تُنطق وكما يكتبها التعرف
     إملائيًا. فـ«ٱلْحَيَوٰةَ» واوها فوقها ألف لا تُنطق، تُنطق
     «الحياة» كما يقولها الشيخ، و«نٓ» تُنطق «نون»، و«بِأَييِّكُمُ»
     تُنطق «بأيِّكم». ما خالف النطق (كقول «الحيوات») خطأ يوقف. */
  function normFull(w) {
    var x = norm(w)
      .replace(/الرحمان/g, "الرحمن").replace(/هاذا/g, "هذا")
      .replace(/ذالك/g, "ذلك").replace(/الالاه/g, "الله")
      .replace(/ادريك/g, "ادراك").replace(/اولايك/g, "اوليك")
      .replace(/لاكن/g, "لكن")
      /* الواو التي فوقها ألف صغيرة لا تُنطق في هذه الكلمات */
      .replace(/حيواه/g, "حياه").replace(/صلواه/g, "صلاه")
      .replace(/زكواه/g, "زكاه").replace(/مشكواه/g, "مشكاه")
      .replace(/منواه/g, "مناه").replace(/غدواه/g, "غداه")
      .replace(/ربوا/g, "ربا")
      /* همزة المد وهمزتا أأمنتم تُكتبان في التعرف ألفًا واحدة */
      .replace(/ءا/g, "ا")
      /* المد المتصل والمنفصل (السماء 4 أو 6 حركات كما يقرؤها الشيخ)
         قد يكتبه التعرف حرف مد مكررًا: السمااء، جااءنا، يقوول،
         نذييير، فنرد التكرار لحرف واحد؛ يطبق على الطرفين بالتساوي */
      .replace(/ا{2,}/g, "ا").replace(/و{2,}/g, "و")
      .replace(/ي{2,}/g, "ي")
      .replace(/رءي/g, "راي") /* أرءيتم تُنطق وتُكتب أرأيتم */
      .replace(/باييكم/g, "بايكم").replace(/اييكم/g, "ايكم")
      .replace(/سيات/g, "سييت"); /* سيئت: همزتها على نبرة */
    if (x === "ن") return "نون"; /* نٓ تُنطق نون كما في التلقين */
    if (x === "ص") return "صاد";
    if (x === "ق") return "قاف";
    return x;
  }
  /* صور إملائية أخرى يكتب بها التعرف النطق الصحيح نفسه، بوجهي
     الوصل والوقف في كل موضع كما يقرؤها الشيخ في التلقين:
     وصلًا تُنطق حركة آخر الكلمة (البصرَ هل ترى) فيكتبها التعرف
     أحيانًا حرفًا (البصره)، وتُنطق التاء المربوطة تاءً (الحياةَ)
     والنون الساكنة والتنوين مدغمين أو مقلوبين، وتسقط همزة الوصل
     واللام الشمسية، وتوصل هاء الضمير وميم الجمع. ووقفًا تسكن
     الحركة وتعود التاء هاءً ويبدل تنوين الفتح ألفًا وتسقط الهمزة.
     كل وجه من الوجهين مقبول، وما عداهما خطأ يوقف التسميع. */
  function bareOf(raw) {
    return (raw || "").replace(/[ً-ٰٟۖ-ۭـ]/g, "");
  }
  function initialOf(raw) {
    var b = bareOf(raw);
    /* حرف الحكم بعد همزة الوصل ولام التعريف هو الحرف الذي بعدهما */
    if (/^ٱل/.test(b) || /^ال/.test(b)) return b.charAt(2) || "";
    return b.charAt(0) || "";
  }
  function altsFor(raw, exp, nextRaw, isLast) {
    var alts = [];
    function add(x) { if (x && x !== exp && alts.indexOf(x) < 0) alts.push(x); }
    var bare = bareOf(raw);
    var tail = (raw || "").replace(/[ۖ-ۭـ\s]+$/g, "");
    var nextInit = nextRaw ? initialOf(nextRaw) : "";
    /* آخر الكلمة ألف مقصورة تُنطق ألفًا وقد يكتبها التعرف ألفًا:
       على/علا، بلى/بلا، أهدى/اهدا، متى/متا، نادى/نادا. أما ى
       رسم المصحف للياء المدية (الذي، في، يمشي، كيدي) فتنطق ياء */
    if (/ى$/.test(bare) &&
        /^(لعلي|تتلي|علي|عسي|نادي|تري|القي|بلي|اهدي|متي)$/.test(exp))
      add(exp.slice(0, -1) + "ا");
    if (exp === "انا" && raw.indexOf("إِنَّا") === 0) add("اننا");
    if (exp === "ياتكم") add("ياتيكم"); /* ألم يأتكم نذير */
    if (exp === "ماوكم") add("ماءكم"); /* ماؤكم */
    if (exp === "شيء") { add("شيي"); add("شي"); }
    /* همزة آخر الكلمة عند الوقف قد يكتبها التعرف بلا همزة:
       السماء/السما، بماء/بما، شركاء/شركا، وبمدها الطويل قبل الهمزة
       قد يكتب ألفًا بعدها: السماءا، شركاءا */
    if (/ء$/.test(exp)) add(exp.slice(0, -1));
    /* حركة آخر الكلمة وصلًا يكتبها التعرف حرفًا أحيانًا:
       البصرَ/البصره، الملكُ/الملكو، القلمِ/القلمي، بيدهِ/بيدهي */
    if (/َ$/.test(tail) && !/[هاى]$/.test(exp)) add(exp + "ه");
    if (/ُ$/.test(tail) && !/و$/.test(exp)) add(exp + "و");
    if (/ِ$/.test(tail) && !/ي$/.test(exp)) add(exp + "ي");
    /* التاء المربوطة: وصلًا تاء (الحياةَ/الحيات، بنعمةِ/بنعمت،
       مغفرةٌ/مغفرت، خاشعةً/خاشعتا) ووقفًا هاء كما هي في exp */
    if (/ة$/.test(bare)) {
      var taForm = exp.slice(0, -1) + "ت";
      add(taForm);
      if (/َ$/.test(tail)) add(taForm + "ه"); /* الحياةَ/الحياته */
      if (/ُ$/.test(tail) || /ٌ$/.test(tail)) add(taForm + "و");
      if (/ِ$/.test(tail) || /ٍ$/.test(tail)) add(taForm + "ي");
      if (/ًا$/.test(tail) || /ً$/.test(tail)) add(exp.slice(0, -1) + "تا");
    }
    /* التنوين وصلًا نون منطوقة يكتبها التعرف نونًا (أجرن، قديرن،
       عملن)، ووقفًا: تنوين الفتح ألف كما في exp والباقي يسقط */
    var tanween = /[ًٌٍ]$/.test(tail) || /ًا$/.test(tail);
    if (tanween) {
      add(exp.replace(/ء$/, "ي") + "ن");
      if (/ا$/.test(exp)) add(exp.slice(0, -1) + "ن");
      /* إقلاب التنوين قبل الباء ميمًا: عليمٌ بذات/عليمم، شيءٍ بصير */
      if (nextInit === "ب") { add(exp + "م"); add(exp.replace(/ء$/, "ي") + "م"); }
      /* إدغام التنوين في يرملون: صورته المدمجة في pairForms */
    }
    /* النون الساكنة آخر الكلمة قبل حرف الحكم */
    var nunSakin = /نْ$/.test(tail) || /نۢ$/.test(tail) ||
      bare === "من" || bare === "عن" ||
      /^(فمن|ومن|أفمن)$/.test(bare) ||
      ((bare === "إن" || bare === "أن") && raw.indexOf("نّ") < 0);
    if (nunSakin && nextInit) {
      if (nextInit === "ب") add(exp.slice(0, -1) + "م"); /* من بعد/مم */
      if ("يرملون".indexOf(nextInit) >= 0)
        add(exp.slice(0, -1)); /* من يقول/م، أن لا/ا، فمن يجير/فم */
    }
    /* همزة الوصل تسقط وصلًا واللام الشمسية تدغم:
       البصر/لبصر، الشمس/اشمس، الذي/لذي أو ذي، للشياطين/لشياطين،
       والحياة/ولحياه، كالمجرمين/كلمجرمين، فارجعِ البصر مدمجة بعد */
    var SHAMSI = "تثدذرزسشصضطظلن";
    var m = bare.match(/^([وفبكل])?(ٱل|ال)(.+)$/);
    if (m && bare !== "الله" && !/^الله/.test(bare)) {
      var pre = m[1] || "";
      /* بقية الكلمة من رسمها المشكول حتى لا تسقط الألف الخنجرية:
         الشياطين لا الشيطين، الصالحين، والحياة لا ولحيوه */
      var rawRest = raw.replace(/^([وفبكل][ً-ٟ]*)?(ٱلْ?|ٱل|الْ?|ال)/, "");
      var rest = normFull(rawRest);
      var waslForms = [pre + "ل" + rest];
      if (SHAMSI.indexOf(m[3].charAt(0)) >= 0) {
        waslForms.push(pre + "ا" + rest);
        waslForms.push(pre + rest);
        /* اللام الشمسية تُنطق حرفًا مشددًا كما يقرؤها الشيخ
           (السماء = اسسماء، الدنيا = اددنيا) وقد يكتب التعرف
           الشدة حرفًا مكررًا، مع اللام أو بلا لام */
        var sh = m[3].charAt(0);
        waslForms.push(pre + "ا" + sh + rest);
        waslForms.push(pre + "ال" + sh + rest);
        waslForms.push(pre + sh + rest);
      }
      waslForms.forEach(function (f) {
        add(f);
        /* همزة آخر الكلمة قد يسقطها النموذج/التعرف في صور الوصل
           أيضًا: السماء تُسمع اسما أو لسما أو سما بلا همزة */
        if (/ء$/.test(f)) { add(f.slice(0, -1)); add(f.slice(0, -1) + "ه"); }
        /* مع حركة آخر الكلمة وصلًا: لبصرَ/لبصره، لملكُ/لملكو */
        if (/َ$/.test(tail) && !/[هاى]$/.test(f)) add(f + "ه");
        if (/ُ$/.test(tail) && !/و$/.test(f)) add(f + "و");
        if (/ِ$/.test(tail) && !/ي$/.test(f)) add(f + "ي");
      });
    }
    if (/^لل/.test(bare) && SHAMSI.indexOf(bare.charAt(2)) >= 0)
      add("ل" + normFull(raw.replace(/^[ً-ٟ]*ل[ً-ٟ]*ل[ً-ٟ]*/, "")));
    /* صلة هاء الضمير كما في قراءة الشيخ: بهۦ/بهي، إنهۥ/انهو،
       رزقهۥ/رزقهو، وجههۦ/وجههي، وبلا صلة وقفًا كما هي */
    if (raw.indexOf("ۦ") >= 0) add(exp + "ي");
    if (raw.indexOf("ۥ") >= 0) add(exp + "و");
    /* صلة ميم الجمع بواو: لهمْ/لهمو، عليكمْ/عليكمو، كنتمْ/كنتمو،
       وبلا صلة وقفًا كما هي (أم حرف لا صلة فيه) */
    if (/(هم|كم|تم)$/.test(bare) && bare !== "أم") add(exp + "و");
    /* ألف أنا۠ تسقط وصلًا قبل غير الهمزة: أنا نذير/أن نذير */
    if (raw.indexOf("۠") >= 0 && exp === "انا") add("ان");
    /* الألف الفارقة بعد واو الجماعة لا تنطق: كفروا/كفرو، قالوا/قالو */
    if (/وا$/.test(bare) && bare.length > 3) add(exp.slice(0, -1));
    /* ياء زائدة محذوفة رسمًا تنطق وصلًا ووقفًا: نذيرِ/نذيري، نكيرِ */
    if ((exp === "نذير" || exp === "نكير") && /رِ$/.test(tail))
      add(exp + "ي");
    return alts;
  }
  /* صورة كلمتين متتاليتين كما تنطقان وصلًا مدمجتين في كلمة
     واحدة عند التعرف: فارجعلبصر، فيلأرض، ميقول، ممبعد،
     نذيرمبين، مغفرتواجر، بلجوا، جعلكم، لهمغفرة، قجاءنا */
  function pairForms(a, b) {
    var forms = [];
    function add(x) {
      if (!x) return;
      if (forms.indexOf(x) < 0) forms.push(x);
      /* صورة الدمج تمر بتطبيع التعرف نفسه: السماءالدنيا تُكتب
         اسسمالدنيا بعد رد ءا لألف وتخفيف الشدة في pairMatch */
      var t = x.replace(/ءا/g, "ا").replace(/ا{2,}/g, "ا")
        .replace(/و{2,}/g, "و").replace(/ي{2,}/g, "ي");
      if (forms.indexOf(t) < 0) forms.push(t);
    }
    var aForms = [expNorm(a)].concat(a.alts || []);
    var bForms = [expNorm(b)].concat(b.alts || []);
    aForms.forEach(function (x) {
      bForms.forEach(function (y) { add(x + y); });
    });
    var ea = expNorm(a), eb = expNorm(b);
    var aBare = a.raw ? bareOf(a.raw) : "", bInit = b.raw ? initialOf(b.raw) : "";
    /* إدغام المتماثلين والمتقاربين عند الحد: بل لجوا، جعل لكم،
       لهم مغفرة، ألم أقل لكم */
    if (ea.slice(-1) === eb.charAt(0)) add(ea.slice(0, -1) + eb);
    /* دال قد وذال إذ تدغمان في حروفهما: قد جاءنا، لقد زينا، لقد كذب */
    if (/(قد|إذ|اذ)$/.test(aBare) && "تثجدذزسشصضطظ".indexOf(bInit) >= 0)
      add(ea.slice(0, -1) + eb);
    /* لام هل وبل تدغم في الراء واللام */
    if (/(هل|بل)$/.test(aBare) && "رل".indexOf(bInit) >= 0)
      add(ea.slice(0, -1) + eb);
    /* حرف المد يسقط قبل همزة الوصل والهمزة: في الأرض/فلأرض بصورها،
       قالوا إنا/قالونا، ما أنت/مانت */
    if (/[اوي]$/.test(ea) && (/^ال/.test(eb) || /^[اأإآء]/.test(bBareFirst(b))))
      add(ea.slice(0, -1) + eb);
    return forms;
  }
  function bBareFirst(b) { return b.raw ? bareOf(b.raw) : expNorm(b); }
  /* الشدة قد يكتبها التعرف حرفًا مكررًا (اسسماء، اددنيا، أمّن):
     نخفف التكرار في كلام التعرف وحده قبل المقارنة، فلا يمر إلا
     ما طابق النطق المطلوب بعد التخفيف */
  function degem(s) { return (s || "").replace(/(.)\1+/g, "$1"); }
  function pairMatch(rec, a, b) {
    if (!a || !b) return false;
    var forms = pairForms(a, b);
    return forms.indexOf(rec) >= 0 || forms.indexOf(degem(rec)) >= 0;
  }
  function expNorm(e) { return typeof e === "string" ? e : e.expected; }
  /* مطابقة صارمة على النطق: لا تقارب حرفي ولا حذف «ال» ولا تجاوز.
     أي كلمة غير مطابقة خطأ يوقف التسميع عند موضعها. */
  function wordMatch(rec, exp) {
    if (!rec || !exp) return false;
    if (rec === expNorm(exp)) return true;
    var alts = (typeof exp === "string" ? [] : exp.alts) || [];
    if (alts.indexOf(rec) >= 0) return true;
    var d = degem(rec);
    return d !== rec && (d === expNorm(exp) || alts.indexOf(d) >= 0);
  }
  var FILLER = { "يعني": 1, "اه": 1, "امم": 1, "طيب": 1, "باهي": 1 };
  function advance(exp, start, rec) {
    var pos = start, i = 0;
    /* البسملة قبل التسميع ليست خطأ: مقطع الشيخ يبدأ بها والطالب
       قد يقولها، فنتجاوزها إن لم تكن من آيات الدرس */
    if (start === 0 && rec.length >= 4 &&
        rec[0] === "بسم" && rec[1] === "الله" &&
        rec[2] === "الرحمن" && rec[3] === "الرحيم" &&
        expNorm(exp[0]) !== "بسم") i = 4;
    /* مقطع التعرف النهائي الجديد قد يبدأ بإعادة آخر كلمات قيلت
       صحيحة (تداخل المقاطع، مثل «وهو» ثم «وهو على…»): نتجاوز في
       أول المقطع فقط ما يطابق تمامًا ما قبل موضعنا ويتبعه المطلوب. */
    if (start > 0 && rec.length) {
      var maxK = Math.min(6, start, rec.length), k, j, ok;
      for (k = maxK; k >= 1; k--) {
        ok = true;
        for (j = 0; j < k; j++)
          if (!wordMatch(rec[j], exp[start - k + j])) { ok = false; break; }
        if (!ok) continue;
        if (k === rec.length || wordMatch(rec[k], exp[start]) ||
            (k + 1 < rec.length && wordMatch(rec[k] + rec[k + 1], exp[start])) ||
            (start + 1 < exp.length &&
             pairMatch(rec[k], exp[start], exp[start + 1]))) {
          i = k; break;
        }
      }
    }
    for (; i < rec.length && pos < exp.length; i++) {
      var r = rec[i];
      if (!r || FILLER[r]) continue;
      if (pos > start && r === expNorm(exp[pos - 1])) continue;
      /* التعرف قد يقسم كلمة أو يدمج كلمتين؛ اختلاف تقطيع لا خطأ.
         والدمج مع شدة (أم من = أمّن) يُردّ بتخفيف الحرف المكرر. */
      if (i + 1 < rec.length && wordMatch(r + rec[i + 1], exp[pos])) { pos++; i++; continue; }
      if (i + 1 < rec.length &&
          wordMatch((r + rec[i + 1]).replace(/(.)\1/g, "$1"), exp[pos])) { pos++; i++; continue; }
      /* الكلمة الواحدة قبل الدمج: صورة مدمجة مختصرة (السماء أن =
         السما) لا يجوز أن تتجاوز كلمة لم تُنطق */
      if (wordMatch(r, exp[pos])) { pos++; continue; }
      if (pos + 1 < exp.length && pairMatch(r, exp[pos], exp[pos + 1])) { pos += 2; continue; }
      return { pos: pos, error: { at: pos, heard: r } };
    }
    return { pos: pos, error: null };
  }

  function mountTasmia(box, data) {
    var words = wordsOf(data.verses || []);
    var exp = words; /* كل عنصر: expected على النطق + alts إملائية */
    var pos = 0, prov = 0, hintSet = {}, rec = null, listening = false, want = false;
    var langIdx = 0, fails = 0, timer = null, watch = null, errAt = -1;
    var langs = ["ar-SA", "ar", "ar-EG"];
    var meta = el("div", "qr-meta",
      "سورة " + data.name + " — الآيات " + data.from + "–" + data.to +
      ": سمّع من حفظك كلمة كلمة، وكل كلمة تقولها صح تظهر في مكانها");
    var textEl = el("div", "qr-tasmia");
    var heard = el("div", "qr-status");
    var status = el("div", "qr-status");
    var ctl = el("div", "qr-ctl");
    box.appendChild(meta); box.appendChild(textEl);
    box.appendChild(heard); box.appendChild(status); box.appendChild(ctl);
    var spans = [], nums = [];
    words.forEach(function (it, i) {
      var sp = el("span", "qr-w", it.w);
      textEl.appendChild(sp);
      textEl.appendChild(document.createTextNode(" "));
      spans.push(sp);
      if (it.last) {
        var num = el("span", "qr-num", "﴿" + it.n + "﴾");
        num.style.visibility = "hidden";
        textEl.appendChild(num);
        textEl.appendChild(document.createTextNode(" "));
        nums.push({ el: num, upto: i });
      }
    });
    function paint(note) {
      var shown = Math.max(pos, prov);
      spans.forEach(function (s, i) {
        s.classList.toggle("on", i < pos);
        s.classList.toggle("prov", i >= pos && i < prov);
        s.classList.toggle("hint", !!hintSet[i] && i >= shown);
        s.classList.toggle("next", i === shown && i !== errAt);
        s.classList.toggle("err", i === errAt);
      });
      nums.forEach(function (n) {
        n.el.style.visibility = shown > n.upto ? "visible" : "hidden";
      });
      if (spans[shown]) spans[shown].scrollIntoView({ block: "nearest", behavior: "smooth" });
      status.textContent = note || (pos >= words.length
        ? "أحسنت، ما شاء الله — أكملت التسميع، وظهرت الآيات كاملة في مواضعها"
        : "ظهرت " + pos + " من " + words.length + " كلمة — أكمل على مهلك");
    }
    /* كل مقطع نهائي يُعالج مرة واحدة ضد الموضع الحالي. من بدائل
       التعرف نأخذ أطول تقدم بلا خطأ؛ فإن أخطأت كلها وقفنا عند
       أبعد موضع وصلته وأوقفنا الاستماع فورًا فلا استمرار على خطأ. */
    function applyFinal(alts) {
      var best = null;
      alts.forEach(function (alt) {
        var recWords = alt.split(/\s+/).map(normFull).filter(Boolean);
        var r = advance(exp, pos, recWords);
        if (!best || r.pos > best.pos ||
            (r.pos === best.pos && best.error && !r.error)) best = r;
      });
      if (!best) return;
      pos = best.pos; prov = pos;
      if (best.error && pos < words.length) {
        errAt = best.error.at;
        want = false; clearTimers(); unwatchExit();
        try { rec && rec.stop(); } catch (e) {}
        listening = false;
        if (micBtn) micBtn.textContent = "كمّل من نفس الموضع";
        status.classList.add("qr-err");
        paint("وقف التسميع: سمعنا «" + best.error.heard +
          "» وهي مش الكلمة المطلوبة في هذا الموضع. راجع موضعك، ثم اضغط «كمّل من نفس الموضع» وعاود الكلمة صح، أو «أظهر الكلمة التالية» للمساعدة");
        return;
      }
      errAt = -1; status.classList.remove("qr-err");
      paint();
      if (pos >= words.length && want) stopAll();
    }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var unsupported = !SR || window.isSecureContext === false;
    var micBtn = null;
    function clearTimers() {
      if (timer) clearTimeout(timer);
      if (watch) clearTimeout(watch);
      timer = watch = null;
    }
    var exitObserver = null;
    function unwatchExit() {
      if (exitObserver) exitObserver.disconnect();
      exitObserver = null;
      window.removeEventListener("pagehide", stopOnExit);
    }
    function stopOnExit() {
      want = false; listening = false; clearTimers(); unwatchExit();
      if (rec) {
        rec.onstart = rec.onresult = rec.onerror = rec.onend = null;
        try { rec.abort(); } catch (e) {}
        rec = null;
      }
      if (box.isConnected && micBtn) {
        micBtn.textContent = pos > 0 ? "كمّل التسميع بالمايك" : "ابدأ التسميع بالمايك";
        paint();
      }
    }
    function watchExit() {
      if (exitObserver) return;
      exitObserver = new MutationObserver(function () {
        if (!box.isConnected) stopOnExit();
      });
      exitObserver.observe(document.documentElement, { childList: true, subtree: true });
      window.addEventListener("pagehide", stopOnExit);
    }
    function stopAll() {
      want = false; clearTimers(); unwatchExit();
      try { rec && rec.stop(); } catch (e) {}
      listening = false;
      if (micBtn) micBtn.textContent = pos > 0 ? "كمّل التسميع بالمايك" : "ابدأ التسميع بالمايك";
      paint();
    }
    function startSession() {
      if (!want) return;
      if (!box.isConnected) { stopOnExit(); return; }
      try { rec = new SR(); } catch (e) {
        status.textContent = "المايك ما اشتغلش في هذا المتصفح؛ جرّب الإظهار اليدوي أو متصفح Chrome";
        want = false; unwatchExit(); return;
      }
      rec.lang = langs[langIdx];
      /* جلسة قصيرة لا مستمرة: كروم أندرويد في الوضع المستمر يحبس
         النتائج المؤقتة حتى يسكت الطالب، فتظهر الآيات دفعة بعد
         الوقفة. بالجلسة القصيرة تتدفق المؤقتة كلمة كلمة أثناء
         النطق، وعند الوقفة تأتي النهائية ونعاود الجلسة فورًا. */
      rec.continuous = false; rec.interimResults = true;
      try { rec.maxAlternatives = 3; } catch (e) {}
      var started = false;
      rec.onstart = function () {
        started = true; listening = true;
        if (watch) clearTimeout(watch);
        if (micBtn) micBtn.textContent = "أوقف الاستماع";
        status.textContent = "المايك يسمع فيك توا… سمّع الآية آية";
      };
      rec.onresult = function (e) {
        fails = 0;
        var shown = [];
        for (var c = 0; c < e.results.length; c++)
          shown.push(e.results[c][0].transcript);
        heard.textContent = "سمعناك تقول: " + shown.join(" ").trim();
        for (var i = e.resultIndex; i < e.results.length; i++) {
          if (!e.results[i].isFinal) continue;
          var alts = [];
          for (var k = 0; k < e.results[i].length; k++)
            alts.push(e.results[i][k].transcript);
          applyFinal(alts);
          if (!want) break;
        }
        /* المتابعة الفورية: الكلمات المطابقة تمامًا في النتيجة
           المؤقتة تظهر في مواضعها مباشرة بلا انتظار نهاية المقطع،
           لكنها مؤقتة: إن تغيّرت المؤقتة تراجعت، والحكم والوقف
           عند الخطأ يبقيان على النتيجة النهائية وحدها كما كانا. */
        if (want) {
          var bestProv = pos, sawInterim = false;
          for (var j = e.results.length - 1; j >= 0; j--) {
            if (e.results[j].isFinal) continue;
            sawInterim = true;
            for (var a = 0; a < e.results[j].length; a++) {
              var iw = e.results[j][a].transcript.split(/\s+/)
                .map(normFull).filter(Boolean);
              var r = advance(exp, pos, iw);
              var p = r.pos;
              /* الكلمة التي ما زالت تُنطق تأتي مؤقتًا ناقصة الحروف
                 (تبا… تبارك): إن كانت بداية الكلمة المطلوبة بعينها
                 أظهرناها في موضعها طول، وهي مؤقتة تتراجع إن تغيّرت
                 المؤقتة، والحكم يبقى للنهائية وحدها. */
              if (r.error && r.error.at < exp.length) {
                var wantW = expNorm(exp[r.error.at]), gotW = r.error.heard;
                if (gotW.length >= 3 && wantW.indexOf(gotW) === 0 &&
                    gotW.length * 2 >= wantW.length) p = r.error.at + 1;
              }
              if (p > bestProv) bestProv = p;
            }
            break;
          }
          if (sawInterim && bestProv !== prov) { prov = bestProv; paint(); }
          else if (!sawInterim && prov !== pos) { prov = pos; paint(); }
        }
      };
      rec.onerror = function (e) {
        var err = e && e.error || "";
        if (err === "no-speech" || err === "aborted") {
          if (want) status.textContent = "ما سمعناش صوت توا… قرّب من المايك وكمّل، المايك قاعد يسمع";
          return;
        }
        if (err === "language-not-supported" && langIdx < langs.length - 1) { langIdx++; return; }
        if (err === "not-allowed" || err === "service-not-allowed") {
          want = false;
          status.textContent = "المايك مرفوض؛ اسمح للمتصفح باستعماله من إعدادات الموقع ثم اضغط الزر مرة ثانية، أو استعمل الإظهار اليدوي";
          return;
        }
        if (err === "audio-capture") {
          want = false;
          status.textContent = "ما لقيناش مايك شغّال؛ تأكد أن مايك الجهاز مفعّل ومش مستعمل في تطبيق ثاني";
          return;
        }
        fails++;
        if (err === "network" && fails >= 3) {
          want = false;
          status.textContent = "التعرف على الصوت وقف بسبب الاتصال؛ تأكد من الإنترنت ثم اضغط الزر مرة ثانية";
          return;
        }
        if (fails >= 4) {
          want = false;
          status.textContent = "المايك وقف أكثر من مرة؛ اضغط الزر وجرّب مرة ثانية أو استعمل الإظهار اليدوي";
          return;
        }
        if (want) status.textContent = "المايك تعثّر لحظة وقاعد يعاود يسمع… كمّل التسميع";
      };
      rec.onend = function () {
        if (watch) clearTimeout(watch);
        listening = false;
        if (want && pos < words.length)
          timer = setTimeout(startSession, 40);
        else {
          unwatchExit();
          if (micBtn) micBtn.textContent = pos > 0 ? "كمّل التسميع بالمايك" : "ابدأ التسميع بالمايك";
        }
      };
      try { rec.start(); } catch (e) {
        fails++;
        if (want && fails < 4) timer = setTimeout(startSession, 600);
        else { want = false; unwatchExit(); status.textContent = "المايك ما اشتغلش؛ اضغط الزر وجرّب مرة ثانية"; }
        return;
      }
      watch = setTimeout(function () {
        if (want && !started) {
          want = false;
          status.textContent = "المايك ما ردّش؛ تأكد أنك سمحت باستعماله، أو استعمل الإظهار اليدوي";
          try { rec.abort(); } catch (e) {}
        }
      }, 6000);
    }
    if (!unsupported) {
      micBtn = btn("ابدأ التسميع بالمايك", true, function () {
        if (want) { stopAll(); return; }
        langIdx = 0; fails = 0; want = true; errAt = -1;
        status.classList.remove("qr-err");
        watchExit();
        heard.textContent = "";
        status.textContent = "نجهّز المايك… لو طلب الإذن اضغط «سماح»";
        startSession();
      });
      ctl.appendChild(micBtn);
    } else {
      box.insertBefore(el("div", "qr-note",
        "هذا المتصفح لا يدعم التعرف الصوتي، فالتسميع بالمايك لا يعمل هنا؛ " +
        "استعمل الإظهار التدريجي اليدوي: سمّع الكلمة من حفظك ثم أظهرها لتتحقق، أو افتح من متصفح Chrome."),
        heard);
    }
    ctl.appendChild(btn("أظهر الكلمة التالية", false, function () {
      if (pos < words.length) {
        hintSet[pos] = true; pos++; prov = pos; errAt = -1;
        status.classList.remove("qr-err");
        paint();
      }
    }));
    ctl.appendChild(btn("إعادة من الأول", false, function () {
      stopAll(); pos = 0; prov = 0; hintSet = {}; errAt = -1;
      status.classList.remove("qr-err"); heard.textContent = "";
      paint();
    }));

    /* النموذج القرآني المتخصص داخل التطبيق: Whisper مضبوط على
       التلاوة (tarteel-ai/whisper-base-ar-quran، نسخة ONNX مكممة)
       يشتغل على جهاز الطالب نفسه بمكتبة Transformers.js، فالصوت
       ما يطلعش من الجهاز. الطالب يسجل الآية، النموذج يرد النص،
       والمقارنة هنا داخل التطبيق بنفس مطابقة الوصل والوقف،
       والوقف عند أول خطأ باقٍ. أول استعمال ينزّل النموذج نحو
       76MB مرة واحدة ويُحفظ في متصفح الجهاز. */
    var asrPipe = null, asrLoading = null;
    function loadModel(onProg) {
      if (asrPipe) return Promise.resolve(asrPipe);
      if (asrLoading) return asrLoading;
      asrLoading = import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.2")
        .then(function (T) {
          T.env.allowLocalModels = false; T.env.useBrowserCache = true;
          try { T.env.backends.onnx.wasm.numThreads = 1; } catch (e) {}
          return T.pipeline("automatic-speech-recognition",
            "yaltaieh/whisper-base-ar-quran-onnx",
            { dtype: "q8", device: "wasm", progress_callback: onProg });
        }).then(function (p) { asrPipe = p; return p; })
        .catch(function (e) { asrLoading = null; throw e; });
      return asrLoading;
    }
    /* النموذج يشتغل في عامل خلفي (Worker) لا في واجهة التطبيق،
       فلا يجمّد التطبيق ولا يبطّئه أثناء التنزيل أو السماع؛
       والواجهة تبقى تتحرك وتُظهر نسبة التنزيل. */
    var asrWorker = null, asrSeq = 0, asrPending = {};
    function modelWorker() {
      if (asrWorker) return asrWorker;
      var code = [
        "let pipe=null,loading=null;",
        "async function load(onProg){if(pipe)return pipe;if(loading)return loading;",
        "loading=import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.2').then(async T=>{",
        "T.env.allowLocalModels=false;T.env.useBrowserCache=true;",
        "try{T.env.backends.onnx.wasm.numThreads=1;}catch(e){}",
        "pipe=await T.pipeline('automatic-speech-recognition','yaltaieh/whisper-base-ar-quran-onnx',{dtype:'q8',device:'wasm',progress_callback:onProg});",
        "return pipe;}).catch(e=>{loading=null;throw e;});return loading;}",
        "self.onmessage=async e=>{const{id,audio}=e.data;",
        "try{const asr=await load(p=>{if(p&&p.status==='progress'&&p.file&&/\\.onnx$/.test(p.file))self.postMessage({id:id,type:'progress',progress:p.progress||0});});",
        "self.postMessage({id:id,type:'listening'});",
        "const out=await asr(audio,{chunk_length_s:30,stride_length_s:5});",
        "self.postMessage({id:id,type:'done',text:(out&&out.text||'').trim()});",
        "}catch(err){self.postMessage({id:id,type:'error',message:String(err&&err.message||err)});}};"
      ].join("\n");
      asrWorker = new Worker(
        URL.createObjectURL(new Blob([code], { type: "text/javascript" })),
        { type: "module" });
      asrWorker.onmessage = function (e) {
        var d = e.data, p = asrPending[d.id]; if (!p) return;
        if (d.type === "progress") p.onProg(d.progress);
        else if (d.type === "listening") p.onListen();
        else {
          delete asrPending[d.id];
          if (d.type === "done") p.resolve(d.text);
          else p.reject(new Error(d.message));
        }
      };
      asrWorker.onerror = function () {
        Object.keys(asrPending).forEach(function (k) {
          asrPending[k].reject(new Error("worker")); delete asrPending[k];
        });
        asrWorker = null;
      };
      return asrWorker;
    }
    function runModelWorker(audio, onProg, onListen) {
      return new Promise(function (resolve, reject) {
        var id = ++asrSeq;
        asrPending[id] = { resolve: resolve, reject: reject,
          onProg: onProg, onListen: onListen };
        var copy = new Float32Array(audio);
        modelWorker().postMessage({ id: id, audio: copy }, [copy.buffer]);
      });
    }
    function decode16k(buf) {
      var AC = window.AudioContext || window.webkitAudioContext;
      var ctx = new AC();
      return ctx.decodeAudioData(buf).then(function (ab) {
        var off = new OfflineAudioContext(1, Math.ceil(ab.duration * 16000), 16000);
        var src = off.createBufferSource(); src.buffer = ab;
        src.connect(off.destination); src.start();
        return off.startRendering();
      }).then(function (r) { try { ctx.close(); } catch (e) {}
        return r.getChannelData(0); });
    }
    var modelBusy = false;
    function runModel(audio, label) {
      if (modelBusy) return;
      modelBusy = true;
      var t0 = Date.now();
      status.textContent = "النموذج القرآني يجهّز في الخلفية… أول مرة فقط ينزّل نحو 73MB ويُحفظ على الجهاز، والتطبيق يبقى يتحرك";
      var onProg = function (pct) {
        status.textContent = "ينزّل النموذج القرآني أول مرة: " +
          Math.round(pct || 0) + "% — يُحفظ على الجهاز فلا يتكرر التنزيل";
      };
      var onListen = function () {
        status.textContent = "النموذج يسمع " + label +
          " في الخلفية ويقارن بالآية… التطبيق ما وقفش";
      };
      /* التسجيل فوق 30 ثانية يُقسّم مقاطع متداخلة ويُسمع كله،
         فلا تُقص الكلمات الأخيرة (زي السماء في الآية الخامسة) */
      var work = (window.Worker && window.Blob && window.URL)
        ? runModelWorker(audio, onProg, onListen).catch(function (e) {
            if (e && /worker/i.test(e.message || ""))
              return loadModel(function (p) {
                if (p && p.status === "progress" && p.file && /\.onnx$/.test(p.file))
                  onProg(p.progress);
              }).then(function (asr) {
                onListen();
                return asr(audio, { chunk_length_s: 30, stride_length_s: 5 });
              }).then(function (out) { return (out && out.text || "").trim(); });
            throw e;
          })
        : loadModel(function (p) {
            if (p && p.status === "progress" && p.file && /\.onnx$/.test(p.file))
              onProg(p.progress);
          }).then(function (asr) {
            onListen();
            return asr(audio, { chunk_length_s: 30, stride_length_s: 5 });
          }).then(function (out) { return (out && out.text || "").trim(); });
      return work.then(function (text) {
        var secs = Math.round((Date.now() - t0) / 100) / 10;
        heard.textContent = "النموذج سمع: " + text;
        var before = pos;
        applyFinal([text]);
        if (!status.classList.contains("qr-err"))
          status.textContent = "النموذج القرآني: ظهرت " + (pos - before) +
            " كلمة صح في مواضعها (" + secs + " ثانية على هذا الجهاز) — " +
            (pos >= words.length ? "أكملت التسميع، أحسنت ما شاء الله"
             : "أكمل من الكلمة التالية بنفس الزر");
      }).catch(function (e) {
        status.textContent = "النموذج ما اشتغلش على هذا الجهاز (" +
          (e && e.message || e) + ")؛ تأكد من الإنترنت أول مرة، أو كمّل بالمايك العادي";
      }).then(function () { modelBusy = false; });
    }
    var modelRec = null, modelChunks = [], modelStream = null;
    var modelBtn = btn("سمّع بالنموذج القرآني", true, function () {
      if (modelRec && modelRec.state === "recording") { modelRec.stop(); return; }
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        status.textContent = "هذا المتصفح ما يدعمش التسجيل؛ جرّب Chrome";
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
        modelStream = st; modelChunks = [];
        modelRec = new MediaRecorder(st);
        modelRec.ondataavailable = function (e) { if (e.data.size) modelChunks.push(e.data); };
        modelRec.onstop = function () {
          modelBtn.textContent = "سمّع بالنموذج القرآني";
          st.getTracks().forEach(function (t) { t.stop(); });
          var blob = new Blob(modelChunks, { type: modelRec.mimeType });
          blob.arrayBuffer().then(decode16k).then(function (a) {
            runModel(a, "تسميعك");
          }).catch(function () {
            status.textContent = "ما قدرناش نقرأ التسجيل؛ عاود مرة ثانية";
          });
        };
        modelRec.start();
        modelBtn.textContent = "أوقف التسجيل وقارن";
        status.textContent = "يسجل توا… سمّع الآية ثم اضغط «أوقف التسجيل وقارن»";
      }).catch(function () {
        status.textContent = "المايك مرفوض؛ اسمح للمتصفح باستعماله ثم عاود";
      });
    });
    var modelNote = el("div", "qr-note",
      "شن هو النموذج القرآني؟ محرك يسمع تلاوتك نفسها ويقارنها بالآية. " +
      "أول ضغطة فقط ينزّل نحو 73MB ويُحفظ على جهازك، وبعدها يشتغل بلا تنزيل وبلا إنترنت. " +
      "يشتغل في الخلفية فالتطبيق ما يوقفش، وسجّل الآية كاملة ولو طالت يقسمها ويكملها كلها.");
    box.appendChild(modelNote);
    ctl.appendChild(modelBtn);
    /* مقارنة فورية داخل التطبيق على صوت الشيخ نفسه: يمرر مقطع
       الآية التالية من تلقين وليد النائحي على النموذج ويقارنه
       بمواضعها، حتى يشوف الطالب والأستاذ نتيجة النموذج بعينهم. */
    ctl.appendChild(btn("جرّب النموذج على صوت الشيخ", false, function () {
      var verse = null;
      (data.verses || []).forEach(function (v) {
        var upto = 0;
        words.forEach(function (w, i) { if (w.n === v.n) upto = i; });
        if (!verse && pos <= upto) verse = v;
      });
      if (!verse) { status.textContent = "أكملت الدرس؛ عاود من الأول للتجربة"; return; }
      loadSurahAudio(data.surah, function (ok) {
        var clip = ok && (window.__QR8_AUDIO || {})[data.surah][verse.n];
        if (!clip) { status.textContent = "صوت الشيخ لهذه الآية قيد الإعداد"; return; }
        fetch(clip).then(function (r) { return r.arrayBuffer(); })
          .then(decode16k)
          .then(function (a) { runModel(a, "صوت الشيخ في الآية " + verse.n); })
          .catch(function () { status.textContent = "ما قدرناش نقرأ مقطع الشيخ"; });
      });
    }));
    paint();
  }


  window.QuranTalqeen = {
    mount: function (container, data, mode) {
      style();
      var box = el("div", "qr-box");
      container.appendChild(box);
      if (!data || !(data.verses || []).length) {
        box.appendChild(el("div", "qr-note", "آيات هذا الدرس قيد الإعداد"));
        return box;
      }
      if (mode === "tasmia") mountTasmia(box, data);
      else mountTalqeen(box, data);
      return box;
    },
    _norm: normFull, _advance: advance, _wordMatch: wordMatch, _wordsOf: wordsOf,
    _pairForms: pairForms
  };
})();
