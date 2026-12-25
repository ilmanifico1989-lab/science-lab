/* محاكاة حاسوب سابع الحية زي ثامن: نفس محرك Computer8Live
   (سطح مكتب/نوافذ/قوائم/سحب/زر أيمن/نقرتان) و12 سيناريو
   لدرس حاسوب سابع: وسائط متعددة ثم PowerPoint عمليًا داخل
   شرائح حية يكتب فيها الطالب وينسق ويدرج ويحفظ. الخطأ له
   أثر ظاهر يصلحه الطالب بنفسه. بلا روابط خارجية/ذوات أرواح/موسيقى. */
(function () {
  'use strict';
  if (!window.Computer8Live) return;
  var cssDone = false;
  function css() {
    if (cssDone) return; cssDone = true;
    var s = document.createElement('style');
    s.textContent = [
      '.c7{font:inherit;color:#17324f}',
      '.c7-card{background:#fff;border:1.5px solid #d7e5ef;border-radius:14px;padding:12px;margin:8px 0}',
      '.c7-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
      '.c7-btn{border:1.5px solid #bcd4e4;background:#eef6fc;border-radius:11px;padding:9px 13px;cursor:pointer;font:inherit;font-weight:700;color:#17324f}',
      '.c7-btn:active{transform:scale(.97)}',
      '.c7-btn.pri{background:#d84f2a;border-color:#d84f2a;color:#fff}',
      '.c7-btn.ok{background:#1d9e6c;border-color:#1d9e6c;color:#fff}',
      '.c7-btn.sel{outline:3px solid #ffb020}',
      '.c7-btn:disabled{opacity:.45}',
      '.c7-ppt{background:#f3f2f1;border-radius:12px;overflow:hidden;border:1.5px solid #d0d0d0}',
      '.c7-titlebar{background:#d84f2a;color:#fff;padding:7px 12px;font-weight:800;display:flex;justify-content:space-between}',
      '.c7-ribbon{background:#fff;border-bottom:1.5px solid #e0e0e0;padding:6px 8px}',
      '.c7-tabs{display:flex;gap:4px;flex-wrap:wrap}',
      '.c7-tab{border:0;background:transparent;padding:6px 10px;border-radius:8px 8px 0 0;cursor:pointer;font:inherit;font-weight:700}',
      '.c7-tab.act{background:#fdeee9;color:#b23a1d;box-shadow:inset 0 -3px #d84f2a}',
      '.c7-tools{display:flex;gap:6px;flex-wrap:wrap;padding:7px 2px 2px;min-height:44px}',
      '.c7-tool{border:1.5px solid #e2e2e2;background:#fafafa;border-radius:9px;padding:7px 9px;cursor:pointer;font:inherit;font-size:.86em;font-weight:700;display:inline-flex;gap:5px;align-items:center}',
      '.c7-tool svg{width:17px;height:17px}',
      '.c7-main{display:flex;gap:8px;padding:8px}',
      '.c7-pane{width:74px;flex:none;display:flex;flex-direction:column;gap:7px}',
      '.c7-thumb{background:#fff;border:2px solid #d8d8d8;border-radius:8px;aspect-ratio:16/10;display:flex;align-items:center;justify-content:center;font-size:.68em;font-weight:800;cursor:pointer;padding:3px;text-align:center;position:relative}',
      '.c7-thumb.act{border-color:#d84f2a}',
      '.c7-thumb .n{position:absolute;top:2px;inset-inline-start:5px;color:#888}',
      '.c7-canvas{flex:1;min-width:0}',
      '.c7-slide{background:#fff;border:1.5px solid #cfcfcf;border-radius:8px;aspect-ratio:16/10;position:relative;overflow:hidden;padding:14px;box-shadow:0 3px 10px rgba(0,0,0,.12)}',
      '.c7-slide.design1{background:linear-gradient(135deg,#e8f4ff,#fff)}',
      '.c7-slide.design2{background:linear-gradient(135deg,#fff3d6,#ffe3ec)}',
      '.c7-slide.design3{background:linear-gradient(135deg,#e2f7e9,#e8f4ff)}',
      '.c7-ph{border:1.8px dashed #b9c6d2;border-radius:8px;padding:10px;margin:8px 4px;text-align:center;cursor:text;background:rgba(255,255,255,.75)}',
      '.c7-ph input{border:0;outline:0;background:transparent;width:100%;text-align:center;font:inherit;font-weight:800;color:#17324f}',
      '.c7-ph.big input{font-size:1.35em}',
      '.c7-box{position:absolute;border:2px solid #2f6bf0;border-radius:8px;background:#eef4ff;padding:8px;font-weight:800;cursor:grab;touch-action:none;user-select:none}',
      '.c7-box .rz{position:absolute;bottom:-8px;inset-inline-end:-8px;width:18px;height:18px;background:#2f6bf0;border-radius:50%;cursor:nwse-resize;touch-action:none}',
      '.c7-notes{background:#fff;border-top:1.5px solid #e0e0e0;padding:7px 12px;color:#777;font-size:.85em}',
      '.c7-status{background:#f3f2f1;border-top:1.5px solid #e0e0e0;padding:5px 12px;font-size:.8em;display:flex;justify-content:space-between}',
      '.c7-media{display:flex;gap:8px;flex-wrap:wrap;margin:8px 4px}',
      '.c7-media .m{flex:1;min-width:70px;border-radius:10px;padding:12px 6px;text-align:center;font-weight:800;color:#fff}',
      '.c7-media svg{width:26px;height:26px}',
      '.c7-zone{border:2px dashed #9fc3dd;border-radius:12px;padding:10px;margin:7px 0;background:#f7fbfe;min-height:52px}',
      '.c7-zone b{display:block;margin-bottom:6px}',
      '.c7-chip{display:inline-flex;gap:6px;align-items:center;background:#fff;border:1.8px solid #2f6bf0;border-radius:999px;padding:8px 12px;margin:4px;cursor:grab;font-weight:800;touch-action:none;user-select:none}',
      '.c7-chip svg{width:18px;height:18px}',
      '.c7-chip.done{border-color:#1d9e6c;background:#e7f8ef;cursor:default}',
      '.c7-inp{border:1.8px solid #bcd4e4;border-radius:11px;padding:10px 12px;font:inherit;width:100%;box-sizing:border-box}',
      '.c7-banner{border-radius:12px;padding:11px 13px;font-weight:800;margin:8px 0}',
      '.c7-banner.warn{background:#fff3d6;border:1.5px solid #ffb020}',
      '.c7-banner.err{background:#ffe3e3;border:1.5px solid #e05252}',
      '.c7-banner.ok{background:#e2f7e9;border:1.5px solid #1d9e6c}',
      '.c7-dlg{background:#fff;border:1.5px solid #cfd8e0;border-radius:14px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.2);margin:8px 0}',
      '.c7-dlg h4{margin:0 0 10px}',
      '.c7-sw{width:38px;height:38px;border-radius:10px;border:2.5px solid #ddd;cursor:pointer}',
      '.c7-sw.sel{border-color:#17324f;transform:scale(1.12)}',
      '.c7-prog{height:12px;background:#e6eef5;border-radius:99px;overflow:hidden}',
      '.c7-prog i{display:block;height:100%;background:#1d9e6c;width:0;transition:width .5s}',
      '@keyframes c7pop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}',
      '.c7-pop{animation:c7pop .35s ease}',
      '@keyframes c7slidein{from{transform:translateX(-40px);opacity:0}to{transform:none;opacity:1}}',
      '.c7-anim{animation:c7slidein .7s ease}',
      '.c7-crowd{font-size:.78em;line-height:1.5;color:#555}'
    ].join('\n');
    document.head.appendChild(s);
  }
  function h(os, html) { return os.el('<div class="c7" dir="rtl">' + html + '</div>'); }
  function on(el, ev, fn) { el.addEventListener(ev, fn); return el; }
  function q(root, sel) { return root.querySelector(sel); }
  function qa(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }

  /* هيكل PowerPoint حي: شريط عنوان/تبويبات/أدوات/مخطط/شريحة/ملاحظات/حالة */
  function ppt(os, opts) {
    opts = opts || {};
    var root = h(os,
      '<div class="c7-ppt">' +
      '<div class="c7-titlebar"><span class="c7-file">' + (opts.file || 'عرض تقديمي1') + '</span><span>P</span></div>' +
      '<div class="c7-ribbon"><div class="c7-tabs"></div><div class="c7-tools"></div></div>' +
      '<div class="c7-main"><div class="c7-pane"></div><div class="c7-canvas"><div class="c7-slide"></div></div></div>' +
      '<div class="c7-notes">انقر لإضافة ملاحظات</div>' +
      '<div class="c7-status"><span class="c7-st">شريحة 1 من 1</span><span>العربية</span></div></div>');
    var tabsEl = q(root, '.c7-tabs'), toolsEl = q(root, '.c7-tools');
    var api = { root: root, slide: q(root, '.c7-slide'), pane: q(root, '.c7-pane'),
      tools: toolsEl, status: q(root, '.c7-st'), notes: q(root, '.c7-notes'),
      fileEl: q(root, '.c7-file'), ribbon: q(root, '.c7-ribbon') };
    api.setTabs = function (tabs, active, onTab) {
      tabsEl.innerHTML = '';
      tabs.forEach(function (t) {
        var b = os.el('<button type="button" class="c7-tab' + (t === active ? ' act' : '') + '">' + t + '</button>');
        on(b, 'click', function () { api.setTabs(tabs, t, onTab); if (onTab) onTab(t); });
        tabsEl.appendChild(b);
      });
    };
    api.setTools = function (tools) {
      toolsEl.innerHTML = '';
      (tools || []).forEach(function (t) {
        var b = os.el('<button type="button" class="c7-tool">' +
          (t.icon ? os.icon(t.icon) : '') + '<span>' + t.label + '</span></button>');
        if (t.id) b.dataset.tool = t.id;
        on(b, 'click', function () { if (t.fn) t.fn(b); });
        toolsEl.appendChild(b);
      });
    };
    api.setThumbs = function (labels, active, onPick) {
      api.pane.innerHTML = '';
      labels.forEach(function (lb, i) {
        var d = os.el('<div class="c7-thumb' + (i === active ? ' act' : '') + '"><span class="n">' + (i + 1) + '</span>' + lb + '</div>');
        d.dataset.idx = i;
        on(d, 'click', function () { if (onPick) onPick(i, d); });
        api.pane.appendChild(d);
      });
      api.status.textContent = 'شريحة ' + (active + 1) + ' من ' + labels.length;
    };
    return api;
  }
  function openPpt(os, title, opts) {
    var body = os.window('ppt', title || 'PowerPoint', 'doc', '#d84f2a');
    body.innerHTML = '';
    var p = ppt(os, opts);
    body.appendChild(p.root);
    return p;
  }
  function banner(os, kind, text) {
    return os.el('<div class="c7-banner ' + kind + ' c7-pop">' + text + '</div>');
  }
  function reg(id, title, term, goal, start) {
    window.Computer8Live.register(id, { title: title, term: term, goal: goal,
      start: function (os) { css(); start(os); } });
  }

  /* 1) مقدمة الوسائط: درس نصي ممل يحوّله الطالب لوسائط متعددة */
  reg('c7-1', 'مقدمة عن الوسائط المتعددة', 1,
    'حوّل الدرس النصي الممل إلى درس وسائط متعددة تفاعلي', function (os) {
    os.goal('افتح «درس العلوم» من سطح المكتب');
    var added = {}, played = false;
    os.app('lesson', 'درس العلوم', 'book', '#0e7c86', function () {
      var body = os.window('lesson', 'درس العلوم — دورة الماء', 'book', '#0e7c86');
      body.innerHTML = '';
      var root = h(os,
        '<div class="c7-card"><h3 style="margin:4px 0">دورة الماء في الطبيعة</h3>' +
        '<p>يتبخر الماء من البحار والأنهار بفعل حرارة الشمس، ثم يتكاثف في طبقات الجو العليا مكوّنًا السحاب، ثم يهطل مطرًا فيعود إلى الأرض، وتتكرر الدورة باستمرار دون توقف.</p>' +
        '<div class="c7-media"></div><div class="c7-msg"></div>' +
        '<div class="c7-row c7-add"></div>' +
        '<div class="c7-row" style="margin-top:8px"><button type="button" class="c7-btn pri c7-play">تشغيل الدرس</button>' +
        '<span class="c7-count"></span></div></div>');
      body.appendChild(root);
      var media = q(root, '.c7-media'), msg = q(root, '.c7-msg'),
          addRow = q(root, '.c7-add'), count = q(root, '.c7-count');
      function paint() {
        var n = Object.keys(added).length;
        count.textContent = 'وسائط في الدرس: نص' + (n ? ' + ' + n : ' فقط');
      }
      paint();
      os.goal('الدرس نص فقط والطالب ملّ! أضف صورة وصوتًا وفيديو من الأزرار');
      [['image', 'صورة', 'image', '#2f6bf0', 'صورة السحاب والمطر'],
       ['sound', 'صوت', 'headphones', '#7b5cff', 'شرح صوتي للدورة'],
       ['video', 'فيديو', 'camera', '#d84f2a', 'مقطع متحرك للدورة'],
       ['quiz', 'سؤال تفاعلي', 'target', '#1d9e6c', 'أين يتكاثف بخار الماء؟']]
      .forEach(function (m) {
        var b = os.el('<button type="button" class="c7-btn">+ ' + m[1] + '</button>');
        on(b, 'click', function () {
          if (added[m[0]]) { os.toast('موجودة', m[1] + ' أضفتها قبل قليل', 'info'); return; }
          added[m[0]] = 1;
          var d = os.el('<div class="m c7-pop" style="background:' + m[3] + '">' +
            os.icon(m[2]) + '<div>' + m[4] + '</div></div>');
          media.appendChild(d); paint();
          var n = Object.keys(added).length;
          if (n === 1) os.goal('أحسنت، أضف وسيطًا آخر — التنوع يعني أكثر من وسيط متكامل');
          if (n >= 3) os.goal('صار الدرس وسائط متعددة! اضغط «تشغيل الدرس» وتفاعل معه');
        });
        addRow.appendChild(b);
      });
      on(q(root, '.c7-play'), 'click', function () {
        var n = Object.keys(added).length;
        msg.innerHTML = '';
        if (n < 3) {
          os.mistake();
          msg.appendChild(banner(os, 'warn',
            'الدرس ما زال ناقصًا: الوسائط المتعددة دمج عدة وسائط مختلفة، لا نص وحده. أضف حتى تكتمل ثلاثة على الأقل ثم شغّل.'));
          return;
        }
        if (played) return; played = true;
        msg.appendChild(banner(os, 'ok',
          'يعمل الدرس: نص وصورة وصوت وفيديو معًا، والطالب يجيب ويتفاعل — هذا التنوع والتفاعل والتناسب والتوافر.'));
        os.after(900, function () {
          os.done(null, 'عرّفت الوسائط المتعددة بيدك: دمج وسائط مختلفة في محتوى تفاعلي لهدف محدد.');
        });
      });
    });
    os.app('files', 'ملفاتي', 'folder', '#ffb020', function () {
      os.toast('ملفاتي', 'الدرس المطلوب أيقونته «درس العلوم»', 'info');
    });
  });

  /* 2) عناصر الوسائط: سحب كل بطاقة لصندوق عنصرها */
  reg('c7-2', 'عناصر الوسائط المتعددة', 1,
    'صنّف البطاقات الست في صناديق عناصرها بالسحب', function (os) {
    os.goal('اسحب كل بطاقة إلى صندوق عنصرها الصحيح (أو انقر البطاقة ثم الصندوق)');
    var body = os.window('sort', 'تصنيف العناصر', 'folder', '#2f6bf0');
    body.innerHTML = '';
    var items = [
      ['فقرة مكتوبة', 'text', 'doc'], ['رسم ثابت لجبال', 'image', 'mountain'],
      ['رسوم تتحرك بسرعة', 'anim', 'refresh'], ['أعمدة بيانية', 'chart', 'target'],
      ['صوت المطر', 'sound', 'headphones'], ['مقطع مصور متحرك', 'video', 'camera']];
    var zones = [['text', 'النصوص'], ['image', 'الصور الثابتة'], ['anim', 'الصور المتحركة'],
      ['chart', 'الرسوم البيانية'], ['sound', 'المؤثرات الصوتية'], ['video', 'الفيديو']];
    var root = h(os, '<div class="c7-card"><div class="c7-chips"></div><div class="c7-zones"></div>' +
      '<div class="c7-msg"></div></div>');
    body.appendChild(root);
    var chipsEl = q(root, '.c7-chips'), zonesEl = q(root, '.c7-zones'), msg = q(root, '.c7-msg');
    var zoneEls = zones.map(function (z) {
      var d = os.el('<div class="c7-zone" data-zone="' + z[0] + '"><b>' + z[1] + '</b><div class="c7-in"></div></div>');
      zonesEl.appendChild(d); return d;
    });
    var left = items.length;
    items.forEach(function (it) {
      var chip = os.el('<span class="c7-chip">' + os.icon(it[2]) + it[0] + '</span>');
      chipsEl.appendChild(chip);
      os.drag(chip, zoneEls, function (elm, zone) {
        var z = zone && zone.dataset ? zone.dataset.zone : '';
        if (z === it[1]) {
          chip.classList.add('done');
          q(zone, '.c7-in').appendChild(chip);
          chip.style.transform = '';
          left--;
          msg.innerHTML = '';
          msg.appendChild(banner(os, 'ok', 'صح: «' + it[0] + '» في مكانها. باقي ' + left));
          if (!left) os.after(700, function () {
            os.done(null, 'صنّفت العناصر الستة: نصوص، صور ثابتة ومتحركة، رسوم بيانية، مؤثرات صوتية، فيديو.');
          });
        } else {
          os.mistake(); os.shake(chip); chip.style.transform = '';
          msg.innerHTML = '';
          msg.appendChild(banner(os, 'err', '«' + it[0] + '» ليست من هذا العنصر. فكّر في طبيعتها وحاول من جديد.'));
        }
      });
    });
  });

  /* 3) مجالات الاستخدام: سحب الأمثلة لمجالاتها */
  reg('c7-3', 'مجالات استخدام الوسائط المتعددة', 1,
    'صِل كل مثال بمجاله: تعليم، تدريب، تسلية، تجارة، صحافة', function (os) {
    os.goal('اسحب كل مثال إلى مجاله الصحيح');
    var body = os.window('fields', 'مجالات الاستخدام', 'globe', '#3d8b37');
    body.innerHTML = '';
    var items = [
      ['درس تفاعلي بروابط', 'edu', 'book'], ['محاكاة عمل خطِر', 'train', 'shield'],
      ['لعبة وفيلم', 'fun', 'star'], ['متجر يعرض بضاعته', 'shop', 'cart'],
      ['نشرة أخبار مصورة', 'press', 'bell']];
    var zones = [['edu', 'التعليم'], ['train', 'التدريب'], ['fun', 'التسلية'],
      ['shop', 'التجارة'], ['press', 'الصحافة والإعلام']];
    var root = h(os, '<div class="c7-card"><div class="c7-chips"></div><div class="c7-zones"></div><div class="c7-msg"></div></div>');
    body.appendChild(root);
    var chipsEl = q(root, '.c7-chips'), zonesEl = q(root, '.c7-zones'), msg = q(root, '.c7-msg');
    var zoneEls = zones.map(function (z) {
      var d = os.el('<div class="c7-zone" data-zone="' + z[0] + '"><b>' + z[1] + '</b><div class="c7-in"></div></div>');
      zonesEl.appendChild(d); return d;
    });
    var left = items.length;
    items.forEach(function (it) {
      var chip = os.el('<span class="c7-chip">' + os.icon(it[2]) + it[0] + '</span>');
      chipsEl.appendChild(chip);
      os.drag(chip, zoneEls, function (elm, zone) {
        var z = zone && zone.dataset ? zone.dataset.zone : '';
        if (z === it[1]) {
          chip.classList.add('done'); q(zone, '.c7-in').appendChild(chip);
          chip.style.transform = ''; left--;
          if (!left) os.after(700, function () {
            os.done(null, 'المجالات الخمسة: التعليم والتدريب والتسلية والتجارة والصحافة والإعلام.');
          });
          else { msg.innerHTML = ''; msg.appendChild(banner(os, 'ok', 'صح. باقي ' + left)); }
        } else {
          os.mistake(); os.shake(chip); chip.style.transform = '';
          msg.innerHTML = '';
          msg.appendChild(banner(os, 'err', 'ليس هذا مجاله. أين يُستعمل «' + it[0] + '»؟'));
        }
      });
    });
  });

  /* 4) مقدمة العروض: إصلاح شريحة فاشلة */
  reg('c7-4', 'مقدمة عن العروض التقديمية', 1,
    'أصلح الشريحة الفاشلة: اختصر، كبّر العنوان، أضف صورة', function (os) {
    os.goal('افتح العرض من سطح المكتب وانظر الشريحة');
    os.app('ppt', 'العرض التقديمي', 'doc', '#d84f2a', function () {
      var p = openPpt(os, 'PowerPoint — عرض الماء');
      var fixed = { short: false, title: false, image: false };
      p.setTabs(['ملف', 'الصفحة الرئيسية', 'إدراج', 'تصميم'], 'الصفحة الرئيسية', function () {});
      function paint() {
        p.slide.innerHTML =
          '<div class="c7-title" style="text-align:center;font-weight:900;font-size:' +
          (fixed.title ? '1.7em' : '.95em') + ';color:#17324f">دورة الماء في الطبيعة</div>' +
          (fixed.image ? '<div class="c7-media"><div class="m" style="background:#2f6bf0">' +
            os.icon('mountain') + '<div>سحاب ومطر وجبال</div></div></div>' : '') +
          '<div class="c7-crowd">' + (fixed.short
            ? '• يتبخر الماء &nbsp;• يتكاثف سحابًا &nbsp;• يهطل مطرًا'
            : 'يتبخر الماء من البحار والأنهار والبحيرات بفعل حرارة الشمس الساطعة فيتحول إلى بخار يصعد إلى طبقات الجو العليا حيث تنخفض درجة الحرارة فيتكاثف على ذرات الغبار مكوّنًا قطرات صغيرة تتجمع في السحاب ثم تثقل فتهطل مطرًا أو ثلجًا فيعود الماء إلى الأرض وتتكرر الدورة باستمرار دون توقف أبدًا في كل الفصول.') +
          '</div><div class="c7-msg"></div>';
        p.setThumbs(['دورة الماء'], 0, function () {});
      }
      paint();
      os.goal('الشريحة مزدحمة والجمهور تائه! من الأدوات: اختصر النص أولًا');
      p.setTools([
        { id: 'short', label: 'اختصار النص لنقاط', icon: 'doc', fn: function () {
            if (fixed.short) return; fixed.short = true; paint();
            os.toast('اختصرته', 'نقاط قصيرة بدل فقرة طويلة', 'ok');
            os.goal('الآن كبّر العنوان من الأدوات'); } },
        { id: 'title', label: 'تكبير العنوان', icon: 'target', fn: function () {
            if (!fixed.short) { os.mistake(); os.toast('بالترتيب', 'اختصر النص المزدحم أولًا', 'warn'); return; }
            if (fixed.title) return; fixed.title = true; paint();
            os.goal('وأخيرًا أدرج صورة توضح الفكرة'); } },
        { id: 'image', label: 'إدراج صورة', icon: 'image', fn: function () {
            if (!fixed.title) { os.mistake(); os.toast('بالترتيب', 'كبّر العنوان قبل الصورة', 'warn'); return; }
            if (fixed.image) return; fixed.image = true; paint();
            var msg = q(p.slide, '.c7-msg');
            msg.appendChild(banner(os, 'ok',
              'صارت شريحة ناجحة: محتوى منظم، يناسب الجمهور، ومتحدث يعرف هدفه.'));
            os.after(1000, function () {
              os.done(null, 'عناصر نجاح العرض: المحتوى وسرده، الجمهور واهتماماته، المتحدث وأهدافه.');
            }); } }
      ]);
    });
  });

  /* 5) العروض التقديمية: اختيار البرنامج الصحيح وفتح عرض فارغ */
  reg('c7-5', 'العروض التقديمية', 1,
    'شغّل برنامج العروض التقديمية الصحيح وافتح عرضًا فارغًا', function (os) {
    os.goal('انقر نقرتين على برنامج العروض التقديمية في سطح المكتب');
    [['word', 'Word', 'doc', '#2f6bf0', 'هذا معالج نصوص، ليس للعروض'],
     ['excel', 'Excel', 'target', '#1d9e6c', 'هذا جداول حسابية، ليس للعروض'],
     ['ppt', 'PowerPoint', 'doc', '#d84f2a', null]]
    .forEach(function (a) {
      var btn = os.app(a[0], a[1], a[2], a[3], function () {
        os.toast(a[1], 'نقرتان لفتح البرنامج', 'info');
      });
      os.dbl(btn, function () {
        if (a[4]) { os.mistake(); os.shake(btn); os.toast('ليس هذا', a[4], 'warn'); return; }
        var body = os.window('start', 'PowerPoint', 'doc', '#d84f2a');
        body.innerHTML = '';
        var root = h(os, '<div class="c7-card"><h3 style="margin:4px 0">ابدأ عرضًا جديدًا</h3>' +
          '<div class="c7-row"><button type="button" class="c7-btn pri c7-blank">عرض تقديمي فارغ</button>' +
          '<button type="button" class="c7-btn c7-tpl">قالب جاهز</button></div><div class="c7-msg"></div></div>');
        body.appendChild(root);
        os.goal('اختر «عرض تقديمي فارغ» لتبدأ من الصفر');
        on(q(root, '.c7-tpl'), 'click', function () {
          os.mistake();
          q(root, '.c7-msg').innerHTML = '';
          q(root, '.c7-msg').appendChild(banner(os, 'warn',
            'القالب جاهز بتصميم غيرك؛ درسنا يبدأ بعرض فارغ نصممه بأنفسنا.'));
        });
        on(q(root, '.c7-blank'), 'click', function () {
          var p = openPpt(os, 'PowerPoint — عرض فارغ');
          p.setTabs(['ملف', 'الصفحة الرئيسية', 'إدراج', 'تصميم'], 'الصفحة الرئيسية', function () {});
          p.setTools([{ label: 'شريحة جديدة', icon: 'plus', fn: function () {} },
                      { label: 'تخطيط', icon: 'folder', fn: function () {} }]);
          p.slide.innerHTML = '<div class="c7-ph big"><input value="" placeholder="انقر لإضافة عنوان" readonly></div>' +
            '<div class="c7-ph"><input value="" placeholder="انقر لإضافة عنوان فرعي" readonly></div>';
          p.setThumbs(['شريحة العنوان'], 0, function () {});
          os.goal('فتحت عرضًا فارغًا: شريحة عنوان تنتظر كتابتك في الدرس القادم');
          os.after(1100, function () {
            os.done(null, 'برنامجنا MS PowerPoint، والعرض ملف شرائح متتابعة فيها نصوص وصور وصوت وفيديو.');
          });
        });
      });
    });
  });

  /* 6) ابدأ مع البرنامج: التعرف على أجزاء الشاشة بالنقر */
  reg('c7-6', 'ابدأ مع برنامج العروض التقديمية', 1,
    'شغّل البرنامج وتعرّف أجزاء شاشته بالنقر عليها', function (os) {
    os.goal('انقر أيقونة PowerPoint لتشغيل البرنامج');
    os.app('ppt', 'PowerPoint', 'doc', '#d84f2a', function () {
      var p = openPpt(os, 'PowerPoint');
      var parts = [
        ['ribbon', 'شريط القوائم والأدوات', 'فيه التبويبات والأدوات'],
        ['pane', 'حيز المخطط', 'فيه مصغرات الشرائح'],
        ['work', 'حيز العمل', 'فيه نصمم الشريحة وندخل البيانات والصور'],
        ['notes', 'حيز الملاحظات', 'فيه ملاحظات المتحدث'],
        ['status', 'شريط الحالة', 'يبيّن رقم الشريحة الحالية']];
      var idx = 0;
      p.setTabs(['ملف', 'الصفحة الرئيسية', 'إدراج', 'تصميم', 'حركات'], 'الصفحة الرئيسية', function () {});
      p.setTools([{ label: 'لصق', icon: 'copy', fn: function () {} },
                  { label: 'شريحة جديدة', icon: 'plus', fn: function () {} },
                  { label: 'خط', icon: 'doc', fn: function () {} }]);
      p.slide.innerHTML = '<div class="c7-ph big"><input placeholder="انقر لإضافة عنوان" readonly></div>' +
        '<div class="c7-ph"><input placeholder="انقر لإضافة عنوان فرعي" readonly></div>';
      p.setThumbs(['شريحة العنوان'], 0, function () {});
      var targets = { ribbon: p.ribbon, pane: p.pane, work: p.slide,
                      notes: p.notes, status: q(p.root, '.c7-status') };
      function ask() {
        if (idx >= parts.length) {
          os.after(600, function () {
            os.done(null, 'تعرّفت شاشة البرنامج: قوائم وأدوات، مخطط، حيز عمل، ملاحظات، شريط حالة.');
          });
          return;
        }
        os.goal('انقر على: ' + parts[idx][1]);
      }
      Object.keys(targets).forEach(function (k) {
        targets[k].style.cursor = 'pointer';
        on(targets[k], 'click', function (e) {
          e.stopPropagation();
          if (k === parts[idx][0]) {
            targets[k].style.outline = '3px solid #1d9e6c';
            os.toast(parts[idx][1], parts[idx][2], 'ok');
            idx++; ask();
          } else {
            os.mistake(); os.shake(targets[k]);
            os.toast('ليس هذا', 'المطلوب: ' + parts[idx][1], 'warn');
          }
        });
      });
      ask();
    });
  });

  /* 7) إدخال البيانات: كتابة حقيقية داخل مستطيلي الشريحة */
  reg('c7-7', 'إدخال البيانات إلى الشرائح', 2,
    'اكتب العنوان الرئيسي والفرعي داخل مستطيلي شريحة العنوان', function (os) {
    os.goal('افتح PowerPoint واكتب داخل مستطيل العنوان');
    os.app('ppt', 'PowerPoint', 'doc', '#d84f2a', function () {
      var p = openPpt(os, 'PowerPoint — حوسبة التعليم');
      p.setTabs(['ملف', 'الصفحة الرئيسية', 'إدراج', 'تصميم'], 'الصفحة الرئيسية', function () {});
      p.setTools([{ label: 'شريحة جديدة', icon: 'plus', fn: function () {} }]);
      p.slide.innerHTML =
        '<div class="c7-ph big"><input class="c7-t1" placeholder="انقر لإضافة عنوان"></div>' +
        '<div class="c7-ph"><input class="c7-t2" placeholder="انقر لإضافة عنوان فرعي"></div>' +
        '<div class="c7-msg"></div>' +
        '<div class="c7-row"><button type="button" class="c7-btn pri c7-check">تحقق</button>' +
        '<span>المثال: الرئيسي «حوسبة التعليم في ليبيا» والفرعي «استخدام الحاسوب في الرياضيات»</span></div>';
      p.setThumbs(['شريحة العنوان'], 0, function () {});
      var t1 = q(p.slide, '.c7-t1'), t2 = q(p.slide, '.c7-t2'), msg = q(p.slide, '.c7-msg');
      on(t1, 'focus', function () { os.goal('اكتب العنوان الرئيسي ثم انقر مستطيل العنوان الفرعي'); });
      on(t2, 'focus', function () { os.goal('اكتب العنوان الفرعي ثم اضغط «تحقق»'); });
      on(q(p.slide, '.c7-check'), 'click', function () {
        msg.innerHTML = '';
        if (!t1.value.trim()) {
          os.mistake(); os.shake(t1.parentNode);
          msg.appendChild(banner(os, 'err', 'مستطيل العنوان الرئيسي فارغ! انقر داخله واطبع العنوان.'));
          return;
        }
        if (!t2.value.trim()) {
          os.mistake(); os.shake(t2.parentNode);
          msg.appendChild(banner(os, 'err', 'العنوان الرئيسي تمام، لكن الفرعي فارغ. اكتبه في المستطيل الأصغر أسفله.'));
          return;
        }
        msg.appendChild(banner(os, 'ok', 'أدخلت البيانات بنفسك: «' + t1.value.trim() + '» — «' + t2.value.trim() + '»'));
        os.after(1000, function () {
          os.done(null, 'إدخال البيانات: نضغط داخل المستطيل ثم نطبع النص فيظهر في مكانه.');
        });
      });
    });
  });

  /* 8) تنسيق بيانات الشرائح: تحديد ثم شاشة الخط */
  reg('c7-8', 'تنسيق بيانات الشرائح', 2,
    'حدّد العنوان ونسّقه من شاشة الخط: حجم ولون وعريض', function (os) {
    os.goal('افتح العرض وحدّد نص العنوان بالنقر عليه');
    os.app('ppt', 'PowerPoint', 'doc', '#d84f2a', function () {
      var p = openPpt(os, 'PowerPoint — تنسيق');
      var selected = false, fmt = { size: false, color: false, bold: false };
      p.setTabs(['ملف', 'الصفحة الرئيسية', 'إدراج', 'تصميم'], 'الصفحة الرئيسية', function () {});
      p.slide.innerHTML =
        '<div class="c7-ph big c7-titlebox" style="cursor:pointer"><span class="c7-title" style="font-weight:400">حوسبة التعليم في ليبيا</span></div>' +
        '<div class="c7-dlgbox"></div><div class="c7-msg"></div>';
      p.setThumbs(['شريحة العنوان'], 0, function () {});
      var title = q(p.slide, '.c7-title'), box = q(p.slide, '.c7-titlebox'),
          dlgBox = q(p.slide, '.c7-dlgbox'), msg = q(p.slide, '.c7-msg');
      on(box, 'click', function () {
        if (selected) return; selected = true;
        title.style.background = '#bcd9ff';
        box.style.borderColor = '#2f6bf0';
        os.toast('حددت النص', 'الآن افتح شاشة الخط من سهم مجموعة خط', 'ok');
        os.goal('افتح «شاشة الخط» من الأدوات');
      });
      p.setTools([
        { id: 'font', label: 'شاشة الخط ↙', icon: 'doc', fn: function () {
            if (!selected) {
              os.mistake(); os.shake(box);
              msg.innerHTML = '';
              msg.appendChild(banner(os, 'err', 'فتحت التنسيق دون تحديد! أول خطوة: تحديد النص المراد تنسيقه.'));
              return;
            }
            dlgBox.innerHTML = '';
            var dlg = h(os,
              '<div class="c7-dlg"><h4>شاشة الخط Font</h4>' +
              '<div class="c7-row"><span>الحجم:</span>' +
              '<button type="button" class="c7-btn c7-sz" data-v="18">18</button>' +
              '<button type="button" class="c7-btn c7-sz" data-v="32">32</button>' +
              '<button type="button" class="c7-btn c7-sz" data-v="44">44</button></div>' +
              '<div class="c7-row" style="margin-top:8px"><span>اللون:</span>' +
              '<button type="button" class="c7-sw c7-col" data-v="#d84f2a" style="background:#d84f2a" aria-label="أحمر"></button>' +
              '<button type="button" class="c7-sw c7-col" data-v="#1d9e6c" style="background:#1d9e6c" aria-label="أخضر"></button>' +
              '<button type="button" class="c7-sw c7-col" data-v="#2f6bf0" style="background:#2f6bf0" aria-label="أزرق"></button>' +
              '<button type="button" class="c7-btn c7-bold"><b>B عريض</b></button></div>' +
              '<div class="c7-row" style="margin-top:10px"><button type="button" class="c7-btn pri c7-ok">موافق</button></div></div>');
            dlgBox.appendChild(dlg);
            os.goal('اختر حجمًا كبيرًا ولونًا وعريضًا ثم «موافق»');
            qa(dlg, '.c7-sz').forEach(function (b) {
              on(b, 'click', function () {
                qa(dlg, '.c7-sz').forEach(function (x) { x.classList.remove('sel'); });
                b.classList.add('sel');
                title.style.fontSize = b.dataset.v + 'px';
                fmt.size = +b.dataset.v >= 32;
                if (!fmt.size) os.toast('صغير', 'عنوان رئيسي يحتاج حجمًا أكبر', 'warn');
              });
            });
            qa(dlg, '.c7-col').forEach(function (b) {
              on(b, 'click', function () {
                qa(dlg, '.c7-col').forEach(function (x) { x.classList.remove('sel'); });
                b.classList.add('sel'); title.style.color = b.dataset.v; fmt.color = true;
              });
            });
            on(q(dlg, '.c7-bold'), 'click', function (e) {
              fmt.bold = !fmt.bold;
              title.style.fontWeight = fmt.bold ? '900' : '400';
              e.currentTarget.classList.toggle('sel', fmt.bold);
            });
            on(q(dlg, '.c7-ok'), 'click', function () {
              msg.innerHTML = '';
              if (!fmt.size || !fmt.color || !fmt.bold) {
                os.mistake();
                msg.appendChild(banner(os, 'warn',
                  'التنسيق ناقص: تحتاج حجمًا كبيرًا ولونًا ونمطًا عريضًا معًا قبل موافق.'));
                return;
              }
              dlgBox.innerHTML = '';
              title.style.background = '';
              msg.appendChild(banner(os, 'ok', 'طُبّق التنسيق على العنوان المحدد.'));
              os.after(1000, function () {
                os.done(null, 'خطوات التنسيق: تحديد النص، شاشة الخط، اختيار النوع والحجم واللون والنمط، ثم موافق.');
              });
            });
          } }
      ]);
    });
  });

  /* 9) التعامل مع الشرائح: سحب مستطيل/تحجيم/شريحة جديدة/إدراج */
  reg('c7-9', 'التعامل مع الشرائح', 2,
    'حرّك المستطيل وكبّره، أضف شريحة، وأدرج صورة ومخططًا', function (os) {
    os.goal('افتح العرض واسحب مستطيل العنوان من إطاره لمكان آخر');
    os.app('ppt', 'PowerPoint', 'doc', '#d84f2a', function () {
      var p = openPpt(os, 'PowerPoint — شرائح');
      var step = 0, slides = ['شريحة العنوان'];
      p.setTabs(['ملف', 'الصفحة الرئيسية', 'إدراج', 'تصميم'], 'إدراج', function () {});
      p.slide.innerHTML =
        '<div class="c7-box" style="top:26px;inset-inline-start:26px;width:150px">دورة الماء<span class="rz"></span></div>' +
        '<div class="c7-media" style="margin-top:96px"></div><div class="c7-msg"></div>';
      p.setThumbs(slides, 0, function () {});
      var box = q(p.slide, '.c7-box'), rz = q(box, '.rz'),
          media = q(p.slide, '.c7-media'), msg = q(p.slide, '.c7-msg');
      var startPos = null;
      function dragEl(elm, move) {
        on(elm, 'pointerdown', function (e) {
          e.preventDefault(); elm.setPointerCapture(e.pointerId);
          var sx = e.clientX, sy = e.clientY,
              ox = box.offsetLeft, oy = box.offsetTop, ow = box.offsetWidth;
          function mv(ev) { move(ev.clientX - sx, ev.clientY - sy, ox, oy, ow); }
          function up() {
            elm.removeEventListener('pointermove', mv);
            elm.removeEventListener('pointerup', up);
          }
          elm.addEventListener('pointermove', mv);
          elm.addEventListener('pointerup', up);
        });
      }
      dragEl(box, function (dx, dy, ox, oy) {
        box.style.insetInlineStart = 'auto';
        box.style.left = Math.max(0, ox + dx) + 'px';
        box.style.top = Math.max(0, oy + dy) + 'px';
        if (step === 0 && (Math.abs(dx) > 24 || Math.abs(dy) > 24)) {
          step = 1; os.toast('نقلته', 'سحب الإطار يغيّر الموضع', 'ok');
          os.goal('الآن كبّر المستطيل بسحب المربع الصغير في زاويته');
        }
      });
      dragEl(rz, function (dx, dy, ox, oy, ow) {
        box.style.width = Math.max(90, ow + Math.abs(dx)) + 'px';
        if (step === 1 && ow + Math.abs(dx) > 190) {
          step = 2; os.toast('كبّرته', 'سحب مربعات الإطار يغيّر الحجم', 'ok');
          os.goal('أضف شريحة جديدة من أدوات «إدراج»');
        }
      });
      p.setTools([
        { label: 'شريحة جديدة', icon: 'plus', fn: function () {
            if (step < 2) { os.mistake(); os.toast('بالترتيب', 'حرّك المستطيل وكبّره أولًا', 'warn'); return; }
            if (step > 2) return;
            slides.push('شريحة جديدة'); step = 3;
            p.setThumbs(slides, 1, function () {});
            os.goal('أدرج صورة في الشريحة الجديدة'); } },
        { label: 'صورة', icon: 'image', fn: function () {
            if (step < 3) { os.mistake(); os.toast('بالترتيب', 'أضف الشريحة الجديدة أولًا', 'warn'); return; }
            if (step > 3) return; step = 4;
            media.appendChild(os.el('<div class="m c7-pop" style="background:#2f6bf0">' +
              os.icon('mountain') + '<div>صورة مدرجة</div></div>'));
            os.goal('وأدرج مخطط SmartArt هيكليًا'); } },
        { label: 'SmartArt', icon: 'target', fn: function () {
            if (step < 4) { os.mistake(); os.toast('بالترتيب', 'أدرج الصورة أولًا', 'warn'); return; }
            if (step > 4) return; step = 5;
            media.appendChild(os.el('<div class="m c7-pop" style="background:#1d9e6c">' +
              os.icon('target') + '<div>تبخر ← تكاثف ← مطر</div></div>'));
            msg.innerHTML = '';
            msg.appendChild(banner(os, 'ok', 'حرّكت وكبّرت وأضفت شريحة وأدرجت صورة ومخططًا.'));
            os.after(1000, function () {
              os.done(null, 'التعامل مع الشرائح بيدك: موضع وحجم، شريحة جديدة، إدراج صورة وSmartArt وفيديو.');
            }); } }
      ]);
    });
  });

  /* 10) التعامل مع الملفات: حفظ باسم/CTRL+S/إغلاق/طباعة */
  reg('c7-10', 'التعامل مع الملفات', 2,
    'احفظ العرض باسم، عدّل واحفظ بـCTRL+S، أغلق واطبع', function (os) {
    os.goal('افتح العرض غير المحفوظ واحفظه أول مرة من قائمة ملف');
    os.app('ppt', 'PowerPoint', 'doc', '#d84f2a', function () {
      var p = openPpt(os, 'PowerPoint', { file: 'عرض تقديمي1 — غير محفوظ' });
      var step = 0, savedName = '';
      p.slide.innerHTML = '<div class="c7-ph big"><input value="دورة الماء" readonly></div>' +
        '<div class="c7-dlgbox"></div><div class="c7-msg"></div>';
      p.setThumbs(['شريحة العنوان'], 0, function () {});
      var dlgBox = q(p.slide, '.c7-dlgbox'), msg = q(p.slide, '.c7-msg');
      function dlg(html) { dlgBox.innerHTML = ''; var d = h(os, html); dlgBox.appendChild(d); return d; }
      p.setTabs(['ملف', 'الصفحة الرئيسية', 'إدراج'], 'ملف', function (t) {
        if (t !== 'ملف') return;
      });
      p.setTools([
        { label: 'حفظ باسم', icon: 'download', fn: function () {
            if (step !== 0) { os.toast('حُفظ', 'الملف محفوظ باسم «' + savedName + '»', 'info'); return; }
            var d = dlg('<div class="c7-dlg"><h4>حفظ باسم</h4>' +
              '<label>موقع التخزين</label><div class="c7-row" style="margin:6px 0">' +
              '<button type="button" class="c7-btn c7-loc" data-v="المستندات">المستندات</button>' +
              '<button type="button" class="c7-btn c7-loc" data-v="سطح المكتب">سطح المكتب</button></div>' +
              '<label>اسم الملف</label><input class="c7-inp c7-name" placeholder="اكتب اسم الملف">' +
              '<div class="c7-row" style="margin-top:10px"><button type="button" class="c7-btn pri c7-save">حفظ</button></div></div>');
            var loc = '';
            qa(d, '.c7-loc').forEach(function (b) {
              on(b, 'click', function () {
                qa(d, '.c7-loc').forEach(function (x) { x.classList.remove('sel'); });
                b.classList.add('sel'); loc = b.dataset.v;
              });
            });
            on(q(d, '.c7-save'), 'click', function () {
              var name = q(d, '.c7-name').value.trim();
              msg.innerHTML = '';
              if (!loc || !name) {
                os.mistake();
                msg.appendChild(banner(os, 'err', 'الحفظ أول مرة يحتاج موقع تخزين واسم ملف معًا.'));
                return;
              }
              savedName = name; step = 1; dlgBox.innerHTML = '';
              p.fileEl.textContent = name + ' — ' + loc;
              msg.appendChild(banner(os, 'ok', 'حُفظ «' + name + '» في ' + loc + '.'));
              os.goal('عدّلت الشريحة الآن: احفظ التعديل بزر CTRL+S');
              p.setTools([
                { label: 'CTRL+S حفظ', icon: 'check', fn: function () {
                    if (step !== 1) return; step = 2;
                    os.toast('حُفظ', 'تعديلات ملف محفوظ تُحفظ بـCTRL+S', 'ok');
                    os.goal('أغلق الملف من الأدوات واختر في الرسالة');
                    p.setTools([
                      { label: 'إغلاق الملف', icon: 'x', fn: function () {
                          if (step !== 2) return;
                          var d2 = dlg('<div class="c7-dlg"><h4>هل تريد حفظ التغييرات؟</h4>' +
                            '<div class="c7-row"><button type="button" class="c7-btn pri c7-y">حفظ</button>' +
                            '<button type="button" class="c7-btn c7-n">عدم الحفظ</button>' +
                            '<button type="button" class="c7-btn c7-c">إلغاء الأمر</button></div></div>');
                          on(q(d2, '.c7-n'), 'click', function () {
                            os.mistake();
                            msg.innerHTML = '';
                            msg.appendChild(banner(os, 'err', '«عدم الحفظ» يضيّع تعديلاتك! اختر «حفظ».'));
                          });
                          on(q(d2, '.c7-c'), 'click', function () {
                            dlgBox.innerHTML = '';
                            os.toast('أُلغي الإغلاق', 'بقي الملف مفتوحًا', 'info');
                          });
                          on(q(d2, '.c7-y'), 'click', function () {
                            step = 3; dlgBox.innerHTML = '';
                            os.goal('أخيرًا اطبع العرض من الأدوات');
                            p.setTools([
                              { label: 'طباعة', icon: 'printer', fn: function () {
                                  if (step !== 3) return; step = 4;
                                  var d3 = dlg('<div class="c7-dlg"><h4>طباعة</h4>' +
                                    '<div class="c7-row"><span>الطابعة: طابعة المدرسة</span>' +
                                    '<span>النطاق: الكل</span><span>التخطيط: شريحة كاملة</span></div>' +
                                    '<div class="c7-row" style="margin-top:10px">' +
                                    '<button type="button" class="c7-btn pri c7-print">اطبع</button></div></div>');
                                  on(q(d3, '.c7-print'), 'click', function () {
                                    dlgBox.innerHTML = '';
                                    msg.innerHTML = '';
                                    msg.appendChild(banner(os, 'ok', 'تطبع الطابعة العرض شريحة شريحة.'));
                                    os.after(1000, function () {
                                      os.done(null, 'تعاملت مع الملف: حفظ باسم، CTRL+S، رسالة الإغلاق، والطباعة بإعداداتها.');
                                    });
                                  });
                                } }
                            ]);
                          });
                        } }
                    ]);
                  } }
              ]);
            });
          } }
      ]);
    });
  });

  /* 11) تنسيق الشرائح: زر أيمن نسخ/حذف/تخطيط + تصميم وانتقال */
  reg('c7-11', 'تنسيق الشرائح', 2,
    'بالزر الأيمن انسخ شريحة واحذف أخرى، طبّق تصميمًا وانتقالًا', function (os) {
    os.goal('افتح العرض، ثم اضغط مطولًا/بالأيمن على الشريحة 1 وانسخها');
    os.app('ppt', 'PowerPoint', 'doc', '#d84f2a', function () {
      var p = openPpt(os, 'PowerPoint — تنسيق الشرائح');
      var slides = ['العنوان', 'التبخر', 'المطر'], step = 0, active = 0;
      p.setTabs(['ملف', 'الصفحة الرئيسية', 'إدراج', 'تصميم', 'انتقالات', 'حركات'],
        'تصميم', function () {});
      function paint() {
        p.slide.innerHTML = '<div style="text-align:center;font-weight:900;font-size:1.5em;padding-top:26px">' +
          slides[active] + '</div><div class="c7-msg"></div>';
        p.setThumbs(slides, active, function (i) { active = i; paint(); });
        qa(p.pane, '.c7-thumb').forEach(function (th, i) {
          os.context(th, [
            { label: 'نسخ الشريحة', icon: 'copy', fn: function () {
                if (step !== 0 || i !== 0) {
                  os.mistake(); os.toast('بالترتيب', 'انسخ الشريحة 1 أولًا', 'warn'); return;
                }
                slides.splice(1, 0, slides[0] + ' (نسخة)'); step = 1; paint();
                os.toast('نُسخت', 'صارت عندك شريحة مكررة', 'ok');
                os.goal('احذف الشريحة المكررة بالزر الأيمن عليها'); } },
            { label: 'حذف الشريحة', icon: 'trash', danger: true, fn: function () {
                if (step !== 1 || slides[i].indexOf('نسخة') < 0) {
                  os.mistake(); os.toast('انتبه', 'احذف الشريحة المكررة فقط', 'warn'); return;
                }
                slides.splice(i, 1); active = 0; step = 2; paint();
                os.toast('حُذفت', 'رجع العرض ثلاث شرائح', 'ok');
                os.goal('طبّق قالب تصميم من الأدوات على الكل'); } },
            { label: 'تغيير التخطيط', icon: 'folder', fn: function () {
                os.toast('تخطيط', 'يغيّر توزيع العنوان والمحتوى', 'info'); } }
          ]);
        });
      }
      paint();
      p.setTools([
        { label: 'قالب تصميم', icon: 'image', fn: function () {
            if (step < 2) { os.mistake(); os.toast('بالترتيب', 'انسخ واحذف بالزر الأيمن أولًا', 'warn'); return; }
            if (step > 2) return; step = 3;
            p.slide.classList.add('design2');
            os.toast('طُبّق على الكل', 'التصميم عمّ جميع الشرائح', 'ok');
            os.goal('أضف انتقالًا بين الشرائح من الأدوات'); } },
        { label: 'انتقال: تلاشي', icon: 'refresh', fn: function () {
            if (step < 3) { os.mistake(); os.toast('بالترتيب', 'طبّق التصميم أولًا', 'warn'); return; }
            if (step > 3) return; step = 4;
            active = 1; paint(); p.slide.classList.add('design2', 'c7-anim');
            var msg = q(p.slide, '.c7-msg');
            msg.appendChild(banner(os, 'ok', 'انتقلت الشريحة بتلاشي ناعم.'));
            os.after(1100, function () {
              os.done(null, 'نسخ وحذف وتخطيط بالزر الأيمن، تصميم يعمم على الكل، وانتقالات وحركات.');
            }); } }
      ]);
    });
  });

  /* 12) الأدوات الذكية: Canva AI من فكرة لتصميم مع مراجعة */
  reg('c7-12', 'الأدوات الذكية في تصميم العروض', 2,
    'صمّم عرضًا بمساعدة ذكية ثم راجعه وصحّح خطأه قبل العرض', function (os) {
    os.goal('افتح Canva AI من سطح المكتب');
    os.app('canva', 'Canva AI', 'star', '#7b5cff', function () {
      var body = os.window('canva', 'Canva AI — Magic Design', 'star', '#7b5cff');
      body.innerHTML = '';
      var root = h(os,
        '<div class="c7-card"><h3 style="margin:4px 0">Magic Design: صمّم من فكرة</h3>' +
        '<input class="c7-inp c7-idea" placeholder="اكتب فكرة عرضك، مثال: الفضاء الخارجي">' +
        '<div class="c7-row" style="margin-top:8px"><button type="button" class="c7-btn pri c7-gen">ولّد التصاميم</button></div>' +
        '<div class="c7-designs"></div><div class="c7-msg"></div></div>');
      body.appendChild(root);
      var designs = q(root, '.c7-designs'), msg = q(root, '.c7-msg');
      on(q(root, '.c7-gen'), 'click', function () {
        var idea = q(root, '.c7-idea').value.trim();
        msg.innerHTML = '';
        if (!idea) {
          os.mistake();
          msg.appendChild(banner(os, 'err', 'الأداة الذكية تحتاج فكرتك أولًا: اكتب موضوع العرض.'));
          return;
        }
        designs.innerHTML = '<div class="c7-prog"><i></i></div><p>يقترح الذكاء الاصطناعي تصاميم وألوانًا وصورًا…</p>';
        var bar = q(designs, '.c7-prog i');
        os.after(60, function () { bar.style.width = '100%'; });
        os.after(1100, function () {
          designs.innerHTML = '';
          os.goal('اختر تصميمًا من المقترحات');
          [['design1', '#2f6bf0', 'أزرق هادئ'], ['design2', '#d84f2a', 'دافئ مرح'],
           ['design3', '#1d9e6c', 'أخضر طبيعي']].forEach(function (d) {
            var card = os.el('<div class="c7-slide ' + d[0] + '" style="margin:8px 0;cursor:pointer">' +
              '<div style="text-align:center;font-weight:900;font-size:1.3em;color:' + d[1] + '">' +
              idea + '</div><div style="text-align:center">تصميم ' + d[2] + ' — انقر لاختياره</div></div>');
            on(card, 'click', function () {
              designs.innerHTML = '';
              var slide = os.el('<div class="c7-slide ' + d[0] + '">' +
                '<div class="c7-ph big"><input class="c7-t" value="' + idea + ' والكواكب التسعة"></div>' +
                '<div class="c7-media"><div class="m" style="background:' + d[1] + '">' +
                os.icon('globe') + '<div>صورة مقترحة ذكيًا</div></div></div></div>');
              designs.appendChild(slide);
              msg.innerHTML = '';
              msg.appendChild(banner(os, 'warn',
                'راجع قبل العرض: العنوان يقول «الكواكب التسعة» — هل هذا صحيح؟ صحّحه بنفسك.'));
              os.goal('صحّح خطأ العنوان ثم اضغط «جاهز للعرض»');
              var btn = os.el('<button type="button" class="c7-btn pri" style="margin-top:8px">جاهز للعرض</button>');
              designs.appendChild(btn);
              on(btn, 'click', function () {
                var v = q(slide, '.c7-t').value;
                msg.innerHTML = '';
                if (/تسعة|٩|9/.test(v)) {
                  os.mistake(); os.shake(slide);
                  msg.appendChild(banner(os, 'err',
                    'ما زال الخطأ: الكواكب ثمانية. الذكاء الاصطناعي يقترح وأنت تراجع وتصحح.'));
                  return;
                }
                msg.appendChild(banner(os, 'ok', 'راجعت وصحّحت. العرض جاهز.'));
                os.after(1000, function () {
                  os.done(null, 'Canva AI يصمم من فكرة، وVisme ينسق تلقائيًا، وGoogle Slides على الإنترنت للعمل الجماعي — والمراجعة عليك.');
                });
              });
            });
            designs.appendChild(card);
          });
        });
      });
    });
    os.app('ppt', 'PowerPoint', 'doc', '#d84f2a', function () {
      os.toast('PowerPoint', 'درس اليوم أدوات ذكية: افتح Canva AI', 'info');
    });
  });

  window.Computer7Sim = {
    ids: ['c7-1', 'c7-2', 'c7-3', 'c7-4', 'c7-5', 'c7-6',
          'c7-7', 'c7-8', 'c7-9', 'c7-10', 'c7-11', 'c7-12'],
    mount: function (el, id, opts) { return window.Computer8Live.mount(el, id, opts || {}); }
  };
})();
