/* آلية «تلقين وتسميع القرآن» العامة داخل درس القرآن.
   مكون واحد يأخذ قائمة آيات أي درس:
   QuranTalqeen.mount(container, {name, from, to, audio, verses:[{n,t}]}, mode)
   mode: "talqeen" | "tasmia". إضافة سورة جديدة (القلم والملك مثلًا)
   تكون بإدخال آياتها في البيانات فقط، بلا إعادة بناء.
   الصوت تلاوة وليد النائحي قالون مقسمة آية آية في quran8-audio-67/68.js؛ لا يُستعمل نطق الجهاز للقرآن أبدًا.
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
          ayah.push({ w: leading.concat(w).join(" "), expected: expected, n: v.n });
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
      ".qr-tasmia .qr-w.hint{color:#b7791f;border-bottom-color:transparent}" +
      ".qr-tasmia .qr-w.next{border-bottom:3px solid #0f766e;background:#0f766e14}" +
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
  /* تطبيع المصحف كما في تسميع صف أول بالمنهل، مع استثناءات الرسم */
  function normFull(w) {
    return norm(w)
      .replace(/الرحمان/g, "الرحمن").replace(/هاذا/g, "هذا")
      .replace(/ذالك/g, "ذلك").replace(/الالاه/g, "الله")
      .replace(/ادريك/g, "ادراك").replace(/لاكن/g, "لكن");
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++)
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  function variants(w) {
    var s = [w];
    if (w.length > 3 && w.indexOf("وال") === 0) s.push(w.slice(3));
    if (w.length > 2 && w.indexOf("ال") === 0) s.push(w.slice(2));
    if (w.length > 1 && w[0] === "و") s.push(w.slice(1));
    return s;
  }
  function wordMatch(rec, exp) {
    if (!rec || !exp) return false;
    if (rec === exp) return true;
    var rv = variants(rec), ev = variants(exp), i, j;
    for (i = 0; i < rv.length; i++)
      for (j = 0; j < ev.length; j++)
        if (rv[i].length >= 2 && rv[i] === ev[j]) return true;
    if (rec.length >= 4 && exp.length >= 4 && lev(rec, exp) <= 1) return true;
    if (rec.length === 3 && exp.length === 3 && rec[0] === exp[0] && lev(rec, exp) <= 1) return true;
    return false;
  }
  /* تقدم صارم في الترتيب والمواضع: لا تُكشف كلمة لم ينطقها الطالب.
     إن نطق كلمة لاحقة قبل التي قبلها لا نتقدم ونرشده بلطف،
     والإظهار بلا نطق لا يكون إلا بزر المساعدة الصريح. */
  function advance(exp, start, rec) {
    var pos = start, skipped = false, i;
    for (i = 0; i < rec.length && pos < exp.length; i++) {
      var r = rec[i];
      if (!r) continue;
      if (i + 1 < rec.length && wordMatch(r + rec[i + 1], exp[pos])) { pos++; i++; continue; }
      if (pos + 1 < exp.length && r === exp[pos] + exp[pos + 1]) { pos += 2; continue; }
      if (wordMatch(r, exp[pos])) { pos++; continue; }
      if ((pos + 1 < exp.length && wordMatch(r, exp[pos + 1])) ||
          (pos + 2 < exp.length && wordMatch(r, exp[pos + 2]))) skipped = true;
    }
    return { pos: pos, skipped: skipped };
  }

  function mountTasmia(box, data) {
    var words = wordsOf(data.verses || []);
    var exp = words.map(function (it) { return it.expected; });
    var pos = 0, hintSet = {}, rec = null, listening = false, want = false;
    var sessStart = 0, segs = [], langIdx = 0, fails = 0, timer = null, watch = null;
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
      spans.forEach(function (s, i) {
        s.classList.toggle("on", i < pos);
        s.classList.toggle("hint", !!hintSet[i]);
        s.classList.toggle("next", i === pos);
      });
      nums.forEach(function (n) {
        n.el.style.visibility = pos > n.upto ? "visible" : "hidden";
      });
      if (spans[pos]) spans[pos].scrollIntoView({ block: "nearest", behavior: "smooth" });
      status.textContent = note || (pos >= words.length
        ? "أحسنت، ما شاء الله — أكملت التسميع، وظهرت الآيات كاملة في مواضعها"
        : "ظهرت " + pos + " من " + words.length + " كلمة — أكمل على مهلك");
    }
    function applySegs() {
      var u = sessStart, skipped = false;
      segs.forEach(function (seg) {
        var best = u;
        seg.forEach(function (alt) {
          var recWords = alt.split(/\s+/).map(normFull).filter(Boolean);
          var r = advance(exp, u, recWords);
          if (r.pos > best) best = r.pos;
          if (r.skipped) skipped = true;
        });
        u = best;
      });
      if (u !== pos) { pos = u; }
      paint(skipped && pos < words.length
        ? "في كلمة قبلها لم تظهر بعد — ارجع لها وأكمل بالترتيب، أو اضغط «أظهر الكلمة التالية» للمساعدة"
        : null);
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
      sessStart = pos; segs = [];
      try { rec = new SR(); } catch (e) {
        status.textContent = "المايك ما اشتغلش في هذا المتصفح؛ جرّب الإظهار اليدوي أو متصفح Chrome";
        want = false; unwatchExit(); return;
      }
      rec.lang = langs[langIdx];
      rec.continuous = true; rec.interimResults = true;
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
        var all = [];
        for (var c = 0; c < e.results.length; c++) {
          var alts = [];
          for (var k = 0; k < e.results[c].length; k++)
            alts.push(e.results[c][k].transcript);
          all.push(alts);
        }
        segs = all;
        heard.textContent = "سمعناك تقول: " +
          all.map(function (x) { return x[0]; }).join(" ").trim();
        applySegs();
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
          timer = setTimeout(startSession, 350);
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
        langIdx = 0; fails = 0; want = true;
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
        hintSet[pos] = true; pos++;
        sessStart = pos; segs = [];
        paint();
      }
    }));
    ctl.appendChild(btn("إعادة من الأول", false, function () {
      stopAll(); pos = 0; hintSet = {}; heard.textContent = "";
      paint();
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
    _norm: normFull, _advance: advance, _wordMatch: wordMatch
  };
})();
