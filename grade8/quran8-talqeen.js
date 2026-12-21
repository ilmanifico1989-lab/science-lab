/* آلية «تلقين وتسميع القرآن» العامة داخل درس القرآن.
   مكون واحد يأخذ قائمة آيات أي درس:
   QuranTalqeen.mount(container, {name, from, to, audio, verses:[{n,t}]}, mode)
   mode: "talqeen" | "tasmia". إضافة سورة جديدة (القلم والملك مثلًا)
   تكون بإدخال آياتها في البيانات فقط، بلا إعادة بناء.
   audio: رابط تلاوة موثقة للدرس أو null؛ لا يُستعمل نطق الجهاز للقرآن.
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
      v.t.split(/\s+/).filter(Boolean).forEach(function (w, i, arr) {
        out.push({ w: w, n: v.n, last: i === arr.length - 1 });
      });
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
      ".qr-tasmia .qr-w.err{border-bottom:3px solid #c0392b;background:#c0392b1f}" +
      ".qr-status.qr-err{color:#a93226;font-weight:700}" +
      ".qr-tasmia .qr-num{color:#0f766e;font-size:1rem;vertical-align:super}" +
      ".qr-status{text-align:center;margin-top:10px;color:#345;min-height:1.4em}" +
      ".qr-rep{display:flex;gap:6px;align-items:center;justify-content:center;margin-top:10px;flex-wrap:wrap}" +
      ".qr-rep button{min-height:40px;min-width:44px;border-radius:10px;border:1.5px solid #0f766e66;background:#fff;font-size:1rem}" +
      ".qr-rep button.on{background:#0f766e;color:#fff}";
    document.head.appendChild(s);
  }

  function mountTalqeen(box, data) {
    var verses = data.verses || [];
    var idx = 0, hideLevel = 0; /* 0 إظهار كامل، ثم إخفاء تدريجي من الآخر */
    var meta = el("div", "qr-meta");
    var verseEl = el("div", "qr-verse");
    var ctl = el("div", "qr-ctl");
    var audioBox = el("div");
    box.appendChild(meta); box.appendChild(verseEl);
    box.appendChild(audioBox); box.appendChild(ctl);
    function paint() {
      var v = verses[idx];
      meta.textContent = "سورة " + data.name + " — الآية " + v.n +
        " (" + (idx + 1) + " من " + verses.length + ")";
      verseEl.innerHTML = "";
      var ws = v.t.split(/\s+/).filter(Boolean);
      var hideCount = Math.round(ws.length * hideLevel / 4);
      ws.forEach(function (w, i) {
        var sp = el("span", i >= ws.length - hideCount && hideCount ? "qr-hidden" : "", w);
        verseEl.appendChild(sp);
        verseEl.appendChild(document.createTextNode(" "));
      });
      var num = el("span", null, "﴿" + v.n + "﴾");
      num.style.color = "#0f766e"; num.style.fontSize = "1.05rem";
      verseEl.appendChild(num);
    }
    if (data.audio) {
      var repeats = 1, played = 0;
      var audio = document.createElement("audio");
      audio.controls = true; audio.preload = "metadata"; audio.src = data.audio;
      audio.style.cssText = "width:100%;margin-top:8px";
      audio.addEventListener("ended", function () {
        played++;
        if (played < repeats) { audio.currentTime = 0; audio.play(); }
        else played = 0;
      });
      var rep = el("div", "qr-rep");
      rep.appendChild(el("span", null, "عدد التكرار:"));
      [1, 3, 5, 10].forEach(function (r) {
        var b = btn(String(r), false, function () {
          repeats = r;
          rep.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on");
        });
        if (r === 1) b.classList.add("on");
        rep.appendChild(b);
      });
      audioBox.appendChild(audio); audioBox.appendChild(rep);
      ctl.appendChild(btn("استمع وأعد", true, function () {
        played = 0; audio.currentTime = 0; audio.play();
      }));
    } else {
      audioBox.appendChild(el("div", "qr-note",
        "التلقين الصوتي متوقف على إدخال تلاوة موثقة لهذه السورة؛ " +
        "التلقين البصري بالتدرج يعمل الآن: اقرأ الآية ثم أخفِ كلماتها تدريجيًا وردّدها من حفظك."));
    }
    ctl.appendChild(btn("الآية السابقة", false, function () {
      if (idx > 0) { idx--; hideLevel = 0; paint(); }
    }));
    ctl.appendChild(btn("أخفِ تدريجيًا", true, function () {
      hideLevel = Math.min(4, hideLevel + 1); paint();
    }));
    ctl.appendChild(btn("أظهر الكل", false, function () { hideLevel = 0; paint(); }));
    ctl.appendChild(btn("الآية التالية", false, function () {
      if (idx < verses.length - 1) { idx++; hideLevel = 0; paint(); }
    }));
    paint();
  }

  /* تطبيع المصحف كما في تسميع صف أول بالمنهل، مع استثناءات الرسم */
  function normFull(w) {
    return norm(w)
      .replace(/الرحمان/g, "الرحمن").replace(/هاذا/g, "هذا")
      .replace(/ذالك/g, "ذلك").replace(/الالاه/g, "الله")
      .replace(/ادريك/g, "ادراك").replace(/اولايك/g, "اوليك").replace(/لاكن/g, "لكن");
  }
  /* مطابقة صارمة: الكلمة المنطوقة يجب أن تطابق المطلوبة بعد تطبيع
     الرسم فقط (تشكيل وهمزات وصور حروف). لا تقارب حرفي ولا حذف «ال»
     ولا تجاوز: أي كلمة غير مطابقة خطأ يوقف التسميع عند موضعها،
     فلا يستمر الطالب على خطأ ولا تُكشف كلمة لم ينطقها صح. */
  function wordMatch(rec, exp) {
    if (!rec || !exp) return false;
    if (rec === exp) return true;
    /* التعرف قد يكتب «علىٰ» المنطوقة «علا»؛ نطقها واحد، فهي
       اختلاف رسم في مخرجات التعرف لا خطأ تلاوة. لا تُقبل إلا
       حيث المطلوب «على» بعينها، فلا تتسع المطابقة لغيرها. */
    return exp === "علي" && rec === "علا";
  }
  var FILLER = { "يعني": 1, "اه": 1, "امم": 1, "طيب": 1, "باهي": 1 };
  function advance(exp, start, rec) {
    var pos = start, i = 0;
    /* مقطع التعرف النهائي الجديد قد يبدأ بإعادة آخر كلمات قيلت
       صحيحة (تداخل المقاطع أو إعادة الطالب آخر عبارة قبل أن
       يكمل، مثل «وهو» ثم «وهو على…»). هذه الإعادة ليست خطأ:
       نتجاوز في أول المقطع فقط ما يطابق تمامًا الكلمات السابقة
       لموضعنا، بشرط أن يتبعه المطلوب التالي أو ينتهي المقطع.
       أي كلمة أخرى غير المطلوبة تبقى خطأ يوقف التسميع. */
    if (start > 0 && rec.length) {
      var maxK = Math.min(6, start, rec.length), k, j, ok;
      for (k = maxK; k >= 1; k--) {
        ok = true;
        for (j = 0; j < k; j++)
          if (!wordMatch(rec[j], exp[start - k + j])) { ok = false; break; }
        if (!ok) continue;
        if (k === rec.length || wordMatch(rec[k], exp[start]) ||
            (k + 1 < rec.length && wordMatch(rec[k] + rec[k + 1], exp[start])) ||
            (start + 1 < exp.length && rec[k] === exp[start] + exp[start + 1])) {
          i = k; break;
        }
      }
    }
    for (; i < rec.length && pos < exp.length; i++) {
      var r = rec[i];
      if (!r || FILLER[r]) continue;
      /* تكرار الكلمة الصحيحة السابقة (تردد) لا يُحسب خطأ */
      if (pos > start && r === exp[pos - 1]) continue;
      /* التعرف قد يقسم كلمة أو يدمج كلمتين؛ هذا اختلاف تقطيع لا خطأ */
      if (i + 1 < rec.length && wordMatch(r + rec[i + 1], exp[pos])) { pos++; i++; continue; }
      if (pos + 1 < exp.length && r === exp[pos] + exp[pos + 1]) { pos += 2; continue; }
      if (wordMatch(r, exp[pos])) { pos++; continue; }
      return { pos: pos, error: { at: pos, heard: r } };
    }
    return { pos: pos, error: null };
  }

  function mountTasmia(box, data) {
    var words = wordsOf(data.verses || []);
    var exp = words.map(function (it) { return normFull(it.w); });
    var pos = 0, hintSet = {}, rec = null, listening = false, want = false;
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
      spans.forEach(function (s, i) {
        s.classList.toggle("on", i < pos);
        s.classList.toggle("hint", !!hintSet[i]);
        s.classList.toggle("next", i === pos && i !== errAt);
        s.classList.toggle("err", i === errAt);
      });
      nums.forEach(function (n) {
        n.el.style.visibility = pos > n.upto ? "visible" : "hidden";
      });
      if (spans[pos]) spans[pos].scrollIntoView({ block: "nearest", behavior: "smooth" });
      status.textContent = note || (pos >= words.length
        ? "أحسنت، ما شاء الله — أكملت التسميع، وظهرت الآيات كاملة في مواضعها"
        : "ظهرت " + pos + " من " + words.length + " كلمة — أكمل على مهلك");
    }
    /* كل مقطع نهائي يُعالج مرة واحدة ضد الموضع الحالي. من بدائل
       التعرف نأخذ أطول تقدم بلا خطأ؛ فإن أخطأت كلها وقفنا عند
       أبعد موضع وصلته، وأوقفنا الاستماع فورًا فلا استمرار على خطأ. */
    function applyFinal(alts) {
      var best = null;
      alts.forEach(function (alt) {
        var recWords = alt.split(/\s+/).map(normFull).filter(Boolean);
        var r = advance(exp, pos, recWords);
        if (!best || r.pos > best.pos ||
            (r.pos === best.pos && best.error && !r.error)) best = r;
      });
      if (!best) return;
      pos = best.pos;
      if (best.error && pos < words.length) {
        errAt = best.error.at;
        want = false; clearTimers();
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
    function stopAll() {
      want = false; clearTimers();
      try { rec && rec.stop(); } catch (e) {}
      listening = false;
      if (micBtn) micBtn.textContent = pos > 0 ? "كمّل التسميع بالمايك" : "ابدأ التسميع بالمايك";
      paint();
    }
    function startSession() {
      if (!want) return;
      try { rec = new SR(); } catch (e) {
        status.textContent = "المايك ما اشتغلش في هذا المتصفح؛ جرّب الإظهار اليدوي أو متصفح Chrome";
        want = false; return;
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
        /* المؤقت يُعرض للطالب فقط ولا يُحكم به: كلماته تتغير أثناء
           النطق، والحكم والوقف عند الخطأ على النتيجة النهائية وحدها */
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
        else if (micBtn)
          micBtn.textContent = pos > 0 ? "كمّل التسميع بالمايك" : "ابدأ التسميع بالمايك";
      };
      try { rec.start(); } catch (e) {
        fails++;
        if (want && fails < 4) timer = setTimeout(startSession, 600);
        else { want = false; status.textContent = "المايك ما اشتغلش؛ اضغط الزر وجرّب مرة ثانية"; }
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
        hintSet[pos] = true; pos++; errAt = -1;
        status.classList.remove("qr-err");
        paint();
      }
    }));
    ctl.appendChild(btn("إعادة من الأول", false, function () {
      stopAll(); pos = 0; hintSet = {}; errAt = -1;
      status.classList.remove("qr-err"); heard.textContent = "";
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
