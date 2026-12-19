/* محاكاة حاسوب ثامن الحية: بيئة كمبيوتر حية داخل الدرس، لا شرائح.
   Computer8Sim.mount(el, simId, {onBack,onComplete}) — إتمامها بند
   نشاط واحد في حساب إكمال 80% في grade8-native.js.
   16 سيناريو: 15 درس التقسيم + الأمن السيبراني (cyber).
   بلا روابط خارجية وبلا ذوات أرواح وبلا موسيقى. */
/* ============================================================
   Computer8Live — محرك «بيئة كمبيوتر حية» لحاسوب الصف الثامن
   ------------------------------------------------------------
   الفكرة: لا شرائح ولا زر «التالي». الطالب داخل كمبيوتر حي:
   سطح مكتب، أيقونات، نوافذ تطبيقات، شريط مهام بساعة وشبكة،
   إشعارات تصل تباعًا، وكل فعل له نتيجة مرئية فورية، والخطأ
   له أثر ظاهر يصلحه الطالب بنفسه داخل البيئة نفسها.

   الاستعمال:
     Computer8Live.register('cyber', {
       title: 'الأمن السيبراني', term: 2,
       goal: 'هدف الدرس بجملة واحدة',
       start(os) { ... سيناريو الدرس ... }
     });
     Computer8Live.mount(el, 'cyber', {
       onComplete(mistakes) {},   // عند إتمام الدرس
       onBack() {}                // زر الرجوع (اختياري)
     });
     Computer8Live.unmount(el);   // تنظيف المؤقتات والساعة

   واجهة os التي يستعملها كاتب السيناريو:
     os.el(html)                     عنصر من نص HTML
     os.icon(name, size?)            SVG (أشياء غير حية فقط):
        mail browser settings shield folder file doc image lock unlock
        alert check x minus trash flag wifi wifiOff globe bell key eye
        eyeOff download search home clock target star gift bug cpu
        phone camera printer cable monitor refresh back send report
     os.goal(text)                   مهمة واحدة صغيرة أعلى الشاشة
     os.app(id, label, icon, color, openFn)   أيقونة سطح مكتب (نقرة تفتح)
     os.fileIcon(id, label, icon, color, openFn)  ملف على سطح المكتب
     os.setIcon(id, {label, icon, locked, badge}) تحديث أيقونة (قفل/شارة…)
     os.window(id, title, icon, color) -> body   فتح/إظهار نافذة تطبيق
     os.closeWindow(id) / os.minimizeWindow(id) / os.focusWindow(id)
     os.popup(title, html) -> el     نافذة صغيرة عائمة (إعلان مثلًا)
     os.toast(title, body, kind, onclick)  إشعار يطلع ويختفي
        kind: 'info' | 'ok' | 'warn' | 'danger'
     os.notify(...)                  مرادف toast
     os.setNet(state)                'on' متصل | 'off' منقطع | 'danger' خطر
     os.netState() -> state
     os.onNetClick(fn)               عند ضغط أيقونة الشبكة (يفتح لوحة
                                     الشبكة؛ fn(panelBody) يملؤها، وإن لم
                                     تُسجَّل ظهرت لوحة افتراضية بمفتاح قطع)
     os.setSlow(bool)                بطء ظاهر (فيروس): نوافذ ثقيلة الحركة
     os.setStatus(text|null)         شارة حالة في شريط المهام (CPU 98% مثلًا)
     os.mistake()                    تسجيل خطأ (اهتزاز + وميض أحمر خفيف)
     os.done(mistakes?, subText?)    «أحسنت، ما شاء الله» + كونفيتي + onComplete
     os.after(ms, fn)                مؤقت ينظَّف عند الخروج/إعادة التركيب
     os.every(ms, fn)                مؤقت متكرر ينظَّف كذلك
     os.drag(el, zones, onDrop)      سحب باللمس/الفأرة + بديل نقر-ثم-نقر
                                     zones: عناصر أو محدّد CSS؛
                                     onDrop(el, zone) وzone.dataset.zone
     os.context(el, items)           زر أيمن/ضغط مطول:
                                     items = [{label, icon, danger, fn}]
     os.dbl(el, fn)                  نقرتان (فأرة أو لمس)
     os.shake(el)
     os.root                         عنصر الجذر

   قواعد ثابتة: RTL عربي، مقاس هاتف أولًا، صفر روابط خارجية،
   صفر ذوات أرواح، صفر موسيقى.
   ============================================================ */
(function (global) {
  'use strict';

  /* ---------- أيقونات SVG: أشياء غير حية فقط ---------- */
  var P = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    browser: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/>',
    settings: '<path d="M4 7h9M17.5 7H20M4 12h3.5M12 12h8M4 17h11M19.5 17H20"/><circle cx="15.2" cy="7" r="2.3"/><circle cx="9.7" cy="12" r="2.3"/><circle cx="17.2" cy="17" r="2.3"/>',
    shield: '<path d="M12 3l7 2.6v5.6c0 4.6-3 7.7-7 9.3-4-1.6-7-4.7-7-9.3V5.6Z"/><path d="m9 11.6 2.2 2.2L15.4 9.6"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.4h8A2 2 0 0 1 21 9.4V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    file: '<path d="M6 2.8h8L19 8v13.2H6Z"/><path d="M14 2.8V8h5"/>',
    doc: '<path d="M6 2.8h8L19 8v13.2H6Z"/><path d="M14 2.8V8h5M9 13h6M9 16.5h6"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5.5-5.5 3.5 3.5L17.5 12 21 15.5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.2" r="1.6"/>',
    unlock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 7.8-1.2"/><circle cx="12" cy="15.2" r="1.6"/>',
    alert: '<path d="M12 3.5 22 20H2Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>',
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M9.5 7V4h5v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4.5c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',
    wifi: '<path d="M2.5 9.5a15 15 0 0 1 19 0M5.5 13a10.5 10.5 0 0 1 13 0M8.6 16.4a6 6 0 0 1 6.8 0"/><circle cx="12" cy="19.4" r="1.1" fill="currentColor"/>',
    wifiOff: '<path d="m3 3 18 18M8.6 16.4a6 6 0 0 1 6.8 0M5.5 13a10.5 10.5 0 0 1 3.2-2M12 5.2c3.4 0 6.7 1.5 9.5 4.3"/><circle cx="12" cy="19.4" r="1.1" fill="currentColor"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/>',
    bell: '<path d="M6 16.5v-5a6 6 0 0 1 12 0v5l1.6 3H4.4Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
    key: '<circle cx="8" cy="15" r="4.5"/><path d="m11.3 11.7 8.2-8.2M16.5 6.5l3 3M13.8 9.2l2.4 2.4"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="m3 3 18 18M10 5.8A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3.2 3.7M6.6 8A16.4 16.4 0 0 0 2.5 12S6 18.5 12 18.5c1.5 0 2.9-.4 4.1-1"/>',
    download: '<path d="M12 3.5v11M7 10l5 5 5-5M4 20h16"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20.5 20.5-4.8-4.8"/>',
    home: '<path d="m3.5 11 8.5-7.5L20.5 11M5.5 9.5V20h13V9.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.8-4.4 4.2 1 6-5.4-2.9-5.4 2.9 1-6L3.2 9.4l6.1-.8Z"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4"/><path d="M5.5 12v8.5h13V12M12 8v12.5M12 8a2.6 2.6 0 1 1 2.6-2.6C14.6 7 12 8 12 8Zm0 0a2.6 2.6 0 1 0-2.6-2.6C9.4 7 12 8 12 8Z"/>',
    bug: '<path d="M8 10a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0Z"/><path d="M12 6V3.5M8.5 5.5 6 3M15.5 5.5 18 3M4 12H8M16 12h4M4.5 18 8 16M19.5 18 16 16M12 10v9"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3"/>',
    phone: '<rect x="7" y="2.8" width="10" height="18.4" rx="2.4"/><path d="M10.8 18.6h2.4"/>',
    camera: '<path d="M4 8h3l1.8-2.6h6.4L17 8h3v11H4Z"/><circle cx="12" cy="13.2" r="3.4"/>',
    printer: '<path d="M7 8V3.5h10V8M5 8h14a2 2 0 0 1 2 2v6h-4M3 16v-6a2 2 0 0 1 2-2"/><rect x="7" y="14" width="10" height="7"/>',
    cable: '<path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0Z"/><path d="M12 16.5V21"/>',
    monitor: '<rect x="3" y="4.5" width="18" height="12.5" rx="2"/><path d="M9 21h6M12 17v4"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3.5V8h-4.5"/>',
    back: '<path d="M4 12h15M13.5 6 19.5 12l-6 6"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8Z"/>',
    report: '<path d="M5 21V4"/><path d="M5 4.5c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 5.5H4a3 3 0 0 0 3.2 4M17 5.5h3a3 3 0 0 1-3.2 4M12 14v3.5M8.5 20.5h7M10 17.5h4l.6 3H9.4Z"/>',
    pin: '<path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.3" r="2.4"/>',
    bag: '<path d="M6 8h12l-1 12.5H7z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    book: '<path d="M5 3.5h13v17H5z"/><path d="M5 3.5A1.5 1.5 0 0 0 3.5 5v14A1.5 1.5 0 0 0 5 20.5M8.5 8h6M8.5 12h6"/>',
    building: '<path d="M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17"/><path d="M15 9h3a1 1 0 0 1 1 1v11M3 21h18M8.5 7h3M8.5 11h3M8.5 15h3"/>',
    cart: '<path d="M3 4h2.5l2.2 11h10.6l2-8H7"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
    cloud: '<path d="M7 18.5h10a4.5 4.5 0 0 0 .8-8.9A6 6 0 0 0 6.2 11 4 4 0 0 0 7 18.5z"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    factory: '<path d="M3.5 21V10l5.5 3.5V10l5.5 3.5V5h6v16z"/><path d="M7 17.5h.01M12 17.5h.01M17 17.5h.01"/>',
    fwd: '<path d="M9 5l7 7-7 7"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    headphones: '<path d="M4.5 15v-3a7.5 7.5 0 0 1 15 0v3"/><rect x="3.5" y="14" width="4" height="7" rx="1.8"/><rect x="16.5" y="14" width="4" height="7" rx="1.8"/>',
    laptop: '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18l-1.5-3h-15z"/>',
    modem: '<rect x="4" y="7" width="16" height="11" rx="2"/><path d="M8 14h.01M12 14h.01M16 14h.01M12 7V3"/>',
    mountain: '<path d="M3 19l6-9 4 5 3-3.5L21 19z"/><circle cx="17.5" cy="6" r="2"/>',
    nic: '<rect x="3" y="6" width="18" height="9" rx="1.5"/><path d="M7 15v4M11 15v4M15 15v4M7 10h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    router: '<rect x="3" y="13" width="18" height="6" rx="2"/><path d="M7 13V6M17 13V6"/><circle cx="7" cy="4.5" r="1.3"/><circle cx="17" cy="4.5" r="1.3"/><path d="M7 16h.01M11 16h.01"/>',
    school: '<path d="M12 4L2.5 9 12 14l9.5-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M21.5 9v5"/>',
    server: '<rect x="4" y="3.5" width="16" height="7" rx="2"/><rect x="4" y="13.5" width="16" height="7" rx="2"/><path d="M7.5 7h.01M7.5 17h.01"/>',
    shop: '<path d="M4.5 9.5L6 4h12l1.5 5.5a3.2 3.2 0 0 1-6 1.2 3.2 3.2 0 0 1-6 0 3.2 3.2 0 0 1-3-1.2z"/><path d="M5.5 13v7.5h13V13M9.5 20.5v-4.5h5v4.5"/>',
    stop: '<path d="M6 6l12 12M18 6L6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
    switchDev: '<rect x="2.5" y="9" width="19" height="8" rx="2"/><path d="M6 13h.01M10 13h.01M14 13h.01M18 13h.01M6 9V5M12 9V5M18 9V5"/>',
    truck: '<path d="M3 7h11v10H3zM14 10.5h4l3 3.5v3h-7"/><circle cx="7" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/>',
    upload: '<path d="M12 15V4M6.5 9.5L12 4l5.5 5.5"/><path d="M4.5 20h15"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M6.5 15h4"/>'
  };
  function icon(name, size) {
    var d = P[name] || P.file;
    size = size || 24;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true">' + d + '</svg>';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var registry = {};
  var instances = new WeakMap();

  function register(id, def) { registry[id] = def; }

  function mount(el, lessonId, opts) {
    opts = opts || {};
    var def = registry[lessonId];
    if (!def) throw new Error('Computer8Live: درس غير مسجل: ' + lessonId);
    unmount(el);

    var timers = [], intervals = [], mistakes = 0, finished = false, zTop = 10;
    var windows = {};   // id -> {win, body, taskbtn, title, icon, color}
    var icons = {};     // id -> {btn, tile, label, badgeEl, lockEl}
    var netState = 'on', netClickFn = null, netPanel = null;

    el.innerHTML = '';
    var root = document.createElement('div');
    root.className = 'c8l-root';
    root.dir = 'rtl'; root.lang = 'ar';
    root.innerHTML =
      '<div class="c8l-desktop"><div class="c8l-icons"></div><div class="c8l-files"></div>' +
      '<div class="c8l-danger-veil"></div></div>' +
      '<div class="c8l-goal"><span class="c8l-goal-ic">' + icon('target', 18) + '</span>' +
      '<span class="c8l-goal-tx"></span>' +
      (opts.onBack ? '<button type="button" class="c8l-back">رجوع</button>' : '') + '</div>' +
      '<div class="c8l-windows"></div>' +
      '<div class="c8l-toasts"></div>' +
      '<div class="c8l-taskbar">' +
        '<button type="button" class="c8l-start" aria-label="سطح المكتب">' + icon('monitor', 23) + '</button>' +
        '<div class="c8l-taskbtns"></div>' +
        '<span class="c8l-status-chip"></span>' +
        '<button type="button" class="c8l-netbtn" aria-label="الشبكة">' +
          '<span class="c8l-net-ic">' + icon('wifi', 24) + '</span><span class="c8l-netdot"></span></button>' +
        '<div class="c8l-clock"><div class="c8l-time">--:--</div><div class="c8l-date"></div></div>' +
      '</div>';
    el.appendChild(root);

    var iconsEl = root.querySelector('.c8l-icons');
    var filesEl = root.querySelector('.c8l-files');
    var winsEl = root.querySelector('.c8l-windows');
    var toastsEl = root.querySelector('.c8l-toasts');
    var goalTx = root.querySelector('.c8l-goal-tx');
    var goalEl = root.querySelector('.c8l-goal');
    var taskBtns = root.querySelector('.c8l-taskbtns');
    var netBtn = root.querySelector('.c8l-netbtn');
    var statusChip = root.querySelector('.c8l-status-chip');

    /* ساعة حية */
    function tickClock() {
      var d = new Date();
      var h = d.getHours(), m = ('0' + d.getMinutes()).slice(-2);
      var ap = h >= 12 ? 'م' : 'ص'; h = h % 12 || 12;
      root.querySelector('.c8l-time').textContent = h + ':' + m + ' ' + ap;
      try {
        root.querySelector('.c8l-date').textContent =
          d.toLocaleDateString('ar', { weekday: 'long', day: 'numeric', month: 'long' });
      } catch (e) { /* تجاهل */ }
    }
    tickClock();
    intervals.push(setInterval(tickClock, 10000));

    var backBtn = root.querySelector('.c8l-back');
    if (backBtn) backBtn.addEventListener('click', function () { if (opts.onBack) opts.onBack(); });
    root.querySelector('.c8l-start').addEventListener('click', function () {
      Object.keys(windows).forEach(function (id) { minimizeWindow(id); });
      closeNetPanel();
    });

    /* ---------- أدوات داخلية ---------- */
    function after(ms, fn) {
      var t = setTimeout(function () { if (root.isConnected) fn(); }, ms);
      timers.push(t); return t;
    }
    function shake(elm) {
      if (!elm) return;
      elm.classList.remove('c8l-shake'); void elm.offsetWidth; elm.classList.add('c8l-shake');
    }
    function elFrom(html) {
      var t = document.createElement('template');
      t.innerHTML = String(html).trim();
      return t.content.firstElementChild;
    }

    /* ---------- الهدف ---------- */
    var lastGoal = '';
    function goal(text) {
      if (text === lastGoal) return;
      lastGoal = text;
      goalTx.textContent = text;
      goalEl.classList.remove('c8l-goal-pop'); void goalEl.offsetWidth;
      goalEl.classList.add('c8l-goal-pop');
    }

    /* ---------- أيقونات سطح المكتب ---------- */
    function addIcon(id, label, ic, color, openFn, container) {
      if (icons[id]) { icons[id].btn.remove(); }
      var btn = elFrom(
        '<button type="button" class="c8l-dicon" data-icon="' + esc(id) + '">' +
        '<span class="c8l-tile" style="background:' + esc(color || '#1f7ae0') + '">' + icon(ic, 29) + '</span>' +
        '<span class="c8l-dlabel">' + esc(label) + '</span></button>');
      btn.addEventListener('click', function () { if (openFn) openFn(); });
      (container || iconsEl).appendChild(btn);
      icons[id] = { btn: btn, tile: btn.querySelector('.c8l-tile'),
                    label: btn.querySelector('.c8l-dlabel'), badgeEl: null, lockEl: null };
      return btn;
    }
    function setIcon(id, patch) {
      var rec = icons[id]; if (!rec) return;
      if (patch.label != null) rec.label.textContent = patch.label;
      if (patch.icon) {
        var keep = rec.tile.querySelectorAll('.c8l-badge,.c8l-lockchip');
        rec.tile.innerHTML = icon(patch.icon, 29);
        keep.forEach(function (k) { rec.tile.appendChild(k); });
      }
      if (patch.badge != null) {
        if (!patch.badge) { if (rec.badgeEl) { rec.badgeEl.remove(); rec.badgeEl = null; } }
        else {
          if (!rec.badgeEl) {
            rec.badgeEl = elFrom('<span class="c8l-badge"></span>');
            rec.tile.appendChild(rec.badgeEl);
          }
          rec.badgeEl.textContent = patch.badge;
          rec.badgeEl.classList.remove('c8l-badge-pop'); void rec.badgeEl.offsetWidth;
          rec.badgeEl.classList.add('c8l-badge-pop');
        }
      }
      if (patch.locked != null) {
        var was = rec.btn.classList.contains('c8l-locked');
        rec.btn.classList.toggle('c8l-locked', !!patch.locked);
        if (patch.locked && !rec.lockEl) {
          rec.lockEl = elFrom('<span class="c8l-lockchip">' + icon('lock', 14) + '</span>');
          rec.tile.appendChild(rec.lockEl);
        }
        if (!patch.locked && rec.lockEl) { rec.lockEl.remove(); rec.lockEl = null; }
        if (patch.locked && !was) shake(rec.btn);
        if (!patch.locked && was) {
          rec.btn.classList.remove('c8l-unlocked'); void rec.btn.offsetWidth;
          rec.btn.classList.add('c8l-unlocked');
        }
      }
    }

    /* ---------- النوافذ ---------- */
    function focusWindow(id) {
      var w = windows[id]; if (!w) return;
      w.win.classList.remove('c8l-win-min');
      w.win.style.zIndex = ++zTop;
      Object.keys(windows).forEach(function (k) {
        windows[k].taskbtn.classList.toggle('c8l-task-active', k === id);
      });
    }
    function minimizeWindow(id) {
      var w = windows[id]; if (!w) return;
      w.win.classList.add('c8l-win-min');
      w.taskbtn.classList.remove('c8l-task-active');
    }
    function closeWindow(id) {
      var w = windows[id]; if (!w) return;
      w.win.classList.add('c8l-win-closing');
      var win = w.win, tb = w.taskbtn;
      delete windows[id];
      after(190, function () { win.remove(); tb.remove(); });
    }
    function openWindow(id, title, ic, color) {
      var w = windows[id];
      if (w) {
        w.win.querySelector('.c8l-wtitle').textContent = title;
        focusWindow(id);
        return w.body;
      }
      var win = elFrom(
        '<section class="c8l-win" data-win="' + esc(id) + '">' +
        '<header class="c8l-winhead">' +
          '<span class="c8l-wtile" style="background:' + esc(color || '#1f7ae0') + '">' + icon(ic || 'monitor', 19) + '</span>' +
          '<span class="c8l-wtitle">' + esc(title) + '</span>' +
          '<button type="button" class="c8l-wbtn c8l-wmin" aria-label="تصغير">' + icon('minus', 18) + '</button>' +
          '<button type="button" class="c8l-wbtn c8l-wclose" aria-label="إغلاق">' + icon('x', 18) + '</button>' +
        '</header><div class="c8l-winbody"></div></section>');
      winsEl.appendChild(win);
      var tb = elFrom('<button type="button" class="c8l-taskbtn" data-task="' + esc(id) +
        '" aria-label="' + esc(title) + '">' + icon(ic || 'monitor', 23) + '</button>');
      taskBtns.appendChild(tb);
      windows[id] = { win: win, body: win.querySelector('.c8l-winbody'), taskbtn: tb };
      win.querySelector('.c8l-wmin').addEventListener('click', function () { minimizeWindow(id); });
      win.querySelector('.c8l-wclose').addEventListener('click', function () { closeWindow(id); });
      win.addEventListener('pointerdown', function () { focusWindow(id); });
      tb.addEventListener('click', function () {
        var rec = windows[id]; if (!rec) return;
        if (rec.win.classList.contains('c8l-win-min') ||
            !rec.taskbtn.classList.contains('c8l-task-active')) focusWindow(id);
        else minimizeWindow(id);
      });
      focusWindow(id);
      return windows[id].body;
    }
    function popup(title, html) {
      var pop = elFrom(
        '<div class="c8l-popup"><div class="c8l-pophead">' + icon('gift', 18) +
        '<span>' + esc(title) + '</span>' +
        '<button type="button" class="c8l-wbtn c8l-wclose" aria-label="إغلاق">' + icon('x', 16) + '</button></div>' +
        '<div class="c8l-popbody"></div></div>');
      var body = pop.querySelector('.c8l-popbody');
      if (typeof html === 'string') body.innerHTML = html; else if (html) body.appendChild(html);
      pop.style.top = (90 + Math.random() * 300) + 'px';
      pop.style.insetInlineStart = (8 + Math.random() * 90) + 'px';
      pop.style.zIndex = ++zTop;
      pop.querySelector('.c8l-wclose').addEventListener('click', function () { pop.remove(); });
      winsEl.appendChild(pop);
      return pop;
    }

    /* ---------- الإشعارات ---------- */
    var KIND_ICON = { info: 'bell', ok: 'check', warn: 'alert', danger: 'alert' };
    function toast(title, body, kind, onclick) {
      kind = kind || 'info';
      var t = elFrom(
        '<button type="button" class="c8l-toast c8l-kind-' + esc(kind) + '">' +
        '<span class="c8l-toast-ic">' + icon(KIND_ICON[kind] || 'bell', 20) + '</span>' +
        '<span class="c8l-toast-tx"><span class="c8l-toast-title">' + esc(title) + '</span>' +
        (body ? '<span class="c8l-toast-body" style="display:block">' + esc(body) + '</span>' : '') +
        '</span></button>');
      toastsEl.appendChild(t);
      while (toastsEl.children.length > 3) toastsEl.firstElementChild.remove();
      var gone = false;
      function dismiss() {
        if (gone) return; gone = true;
        t.classList.add('c8l-toast-out');
        after(360, function () { t.remove(); });
      }
      t.addEventListener('click', function () { dismiss(); if (onclick) onclick(); });
      after(kind === 'danger' ? 7000 : 5200, dismiss);
      return t;
    }

    /* ---------- الشبكة ---------- */
    function setNet(state) {
      if (state === 'متصل') state = 'on';
      if (state === 'منقطع') state = 'off';
      if (state === 'خطر') state = 'danger';
      netState = state;
      netBtn.classList.toggle('c8l-net-off', state === 'off');
      netBtn.classList.toggle('c8l-net-danger', state === 'danger');
      netBtn.querySelector('.c8l-net-ic').innerHTML = icon(state === 'off' ? 'wifiOff' : 'wifi', 24);
      root.classList.toggle('c8l-attacked', state === 'danger');
    }
    function closeNetPanel() { if (netPanel) { netPanel.remove(); netPanel = null; } }
    netBtn.addEventListener('click', function () {
      if (netPanel) { closeNetPanel(); return; }
      netPanel = elFrom('<div class="c8l-netpanel"></div>');
      root.appendChild(netPanel);
      if (netClickFn) netClickFn(netPanel);
      else {
        netPanel.innerHTML = '<h4>الشبكة</h4><p>' +
          (netState === 'off' ? 'الاتصال مقطوع.' : 'متصل بشبكة المدرسة.') + '</p>' +
          '<div class="c8l-switchrow"><div class="c8l-sw-tx"><div class="c8l-sw-title">الاتصال بالشبكة</div></div>' +
          '<button type="button" class="c8l-switch' + (netState !== 'off' ? ' c8l-on' : '') +
          '" aria-label="الاتصال بالشبكة"></button></div>';
        netPanel.querySelector('.c8l-switch').addEventListener('click', function () {
          setNet(netState === 'off' ? 'on' : 'off');
          closeNetPanel();
        });
      }
    });
    root.addEventListener('pointerdown', function (e) {
      if (netPanel && !netPanel.contains(e.target) && !netBtn.contains(e.target)) closeNetPanel();
    }, true);

    /* ---------- قائمة الزر الأيمن / الضغط المطول ---------- */
    var ctxEl = null;
    function closeCtx() { if (ctxEl) { ctxEl.remove(); ctxEl = null; } }
    function context(elm, items) {
      function show(x, y) {
        closeCtx();
        ctxEl = elFrom('<div class="c8l-ctx"></div>');
        items.forEach(function (it) {
          var b = elFrom('<button type="button" class="' + (it.danger ? 'c8l-ctx-danger' : '') + '">' +
            (it.icon ? icon(it.icon, 18) : '') + '<span>' + esc(it.label) + '</span></button>');
          b.addEventListener('click', function () { closeCtx(); if (it.fn) it.fn(); });
          ctxEl.appendChild(b);
        });
        root.appendChild(ctxEl);
        var r = root.getBoundingClientRect();
        ctxEl.style.top = Math.min(y - r.top, r.height - ctxEl.offsetHeight - 66) + 'px';
        ctxEl.style.left = Math.max(8, Math.min(x - r.left, r.width - ctxEl.offsetWidth - 8)) + 'px';
      }
      elm.addEventListener('contextmenu', function (e) {
        e.preventDefault(); show(e.clientX, e.clientY);
      });
      var pressT = null;
      elm.addEventListener('pointerdown', function (e) {
        pressT = setTimeout(function () { show(e.clientX, e.clientY); }, 550);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
        elm.addEventListener(ev, function () { clearTimeout(pressT); });
      });
    }
    root.addEventListener('pointerdown', function (e) {
      if (ctxEl && !ctxEl.contains(e.target)) closeCtx();
    }, true);

    /* ---------- نقرتان ---------- */
    function dbl(elm, fn) {
      var last = 0;
      elm.addEventListener('click', function (e) {
        var now = Date.now();
        if (now - last < 380) { last = 0; fn(e); } else last = now;
      });
    }

    /* ---------- السحب (لمس/فأرة) + بديل نقر ثم نقر ---------- */
    function drag(elm, zones, onDrop) {
      elm.classList.add('c8l-draggable');
      function zoneList() {
        var list = typeof zones === 'string'
          ? Array.prototype.slice.call(root.querySelectorAll(zones))
          : zones.slice();
        list.forEach(function (z) { z.classList.add('c8l-dropzone'); });
        return list;
      }
      var startX = 0, startY = 0, dragging = false, picked = false, moved = false;
      elm.addEventListener('pointerdown', function (e) {
        startX = e.clientX; startY = e.clientY; dragging = true; moved = false;
        elm.setPointerCapture && e.pointerId != null && elm.setPointerCapture(e.pointerId);
      });
      elm.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX, dy = e.clientY - startY;
        if (Math.abs(dx) + Math.abs(dy) > 9) {
          moved = true;
          elm.classList.add('c8l-dragging');
          elm.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.06)';
          zoneList().forEach(function (z) {
            var r = z.getBoundingClientRect();
            z.classList.toggle('c8l-zone-hot',
              e.clientX >= r.left && e.clientX <= r.right &&
              e.clientY >= r.top && e.clientY <= r.bottom);
          });
        }
      });
      elm.addEventListener('pointerup', function (e) {
        if (!dragging) return;
        dragging = false;
        var list = zoneList();
        list.forEach(function (z) { z.classList.remove('c8l-zone-hot'); });
        elm.classList.remove('c8l-dragging');
        elm.style.transform = '';
        if (moved) {
          picked = false; elm.classList.remove('c8l-picked');
          for (var i = 0; i < list.length; i++) {
            var r = list[i].getBoundingClientRect();
            if (e.clientX >= r.left && e.clientX <= r.right &&
                e.clientY >= r.top && e.clientY <= r.bottom) {
              if (onDrop) onDrop(elm, list[i]);
              return;
            }
          }
        } else {
          /* نقرة: التقط العنصر، ثم نقرة على منطقة تُفلته */
          picked = !picked;
          elm.classList.toggle('c8l-picked', picked);
          list.forEach(function (z) {
            if (z.__c8lPickBound) return;
            z.__c8lPickBound = true;
            z.addEventListener('click', function () {
              var sel = root.querySelector('.c8l-picked');
              if (sel) {
                sel.classList.remove('c8l-picked');
                if (sel.__c8lOnDrop) sel.__c8lOnDrop(sel, z);
              }
            });
          });
        }
      });
      elm.__c8lOnDrop = onDrop;
    }

    /* ---------- الخطأ والإتمام ---------- */
    function mistake() {
      mistakes++;
      root.classList.remove('c8l-flash-red'); void root.offsetWidth;
      root.classList.add('c8l-flash-red');
      return mistakes;
    }
    function done(m, subText) {
      if (finished) return;
      finished = true;
      if (typeof m === 'number') mistakes = m;
      closeNetPanel(); closeCtx();
      var colors = ['#f2b705', '#0ea5a4', '#1f7ae0', '#1d9d63', '#e8930c', '#ffffff'];
      var scr = elFrom(
        '<div class="c8l-done"><div class="c8l-done-badge">' + icon('trophy', 54) + '</div>' +
        '<div class="c8l-done-big">أحسنت، ما شاء الله</div>' +
        '<div class="c8l-done-sub">' + esc(subText || 'أتممت محاكاة الدرس بنفسك.') +
        (mistakes ? '<br>وقعت في ' + mistakes + (mistakes === 1 ? ' خطأ' : ' أخطاء') +
          ' وأصلحته بنفسك، وهذا هو التعلم الحقيقي.' : '<br>بلا أي خطأ، تصرفت كالمحترفين.') +
        '</div><div class="c8l-done-btns">' +
        '<button type="button" class="c8l-btn c8l-btn-ghost c8l-again">العب من جديد</button>' +
        (opts.onBack ? '<button type="button" class="c8l-btn c8l-btn-green c8l-done-back">رجوع للدرس</button>' : '') +
        '</div></div>');
      for (var i = 0; i < 70; i++) {
        var c = document.createElement('span');
        c.className = 'c8l-confetti';
        c.style.left = (Math.random() * 100) + '%';
        c.style.background = colors[i % colors.length];
        c.style.animationDuration = (2.2 + Math.random() * 2.2) + 's';
        c.style.animationDelay = (Math.random() * 0.9) + 's';
        scr.appendChild(c);
      }
      root.appendChild(scr);
      scr.querySelector('.c8l-again').addEventListener('click', function () {
        mount(el, lessonId, opts);
      });
      var db = scr.querySelector('.c8l-done-back');
      if (db) db.addEventListener('click', function () { if (opts.onBack) opts.onBack(); });
      if (opts.onComplete) opts.onComplete(mistakes);
    }

    /* ---------- واجهة os ---------- */
    var os = {
      root: root,
      el: elFrom,
      icon: icon,
      goal: goal,
      app: function (id, label, ic, color, fn) { return addIcon(id, label, ic, color, fn, iconsEl); },
      fileIcon: function (id, label, ic, color, fn) { return addIcon(id, label, ic, color, fn, filesEl); },
      setIcon: setIcon,
      window: openWindow,
      closeWindow: closeWindow,
      minimizeWindow: minimizeWindow,
      focusWindow: focusWindow,
      popup: popup,
      toast: toast,
      notify: toast,
      /* تغذية راجعة فورية لفعل الطالب (سيناريوهات 1-15 تناديها) */
      feed: function (msg, kind) {
        var k = { ok: 'ok', warn: 'warn', err: 'danger', danger: 'danger' }[kind] || 'info';
        return toast(msg, '', k);
      },
      desktopIcon: function (id, label, ic, fn) { return addIcon(id, label, ic, null, fn, iconsEl); },
      setNet: setNet,
      netState: function () { return netState; },
      onNetClick: function (fn) { netClickFn = fn; },
      setSlow: function (on) { root.classList.toggle('c8l-slow', !!on); },
      setStatus: function (text) {
        statusChip.textContent = text || '';
        statusChip.classList.toggle('c8l-on', !!text);
      },
      mistake: mistake,
      mistakes: function () { return mistakes; },
      done: done,
      after: after,
      every: function (ms, fn) {
        var t = setInterval(function () { if (root.isConnected) fn(); }, ms);
        intervals.push(t); return t;
      },
      drag: drag,
      context: context,
      dbl: dbl,
      shake: shake
    };

    instances.set(el, {
      cleanup: function () {
        timers.forEach(clearTimeout);
        intervals.forEach(clearInterval);
      }
    });

    goal(def.goal || def.title || '');
    def.start(os);
    return os;
  }

  function unmount(el) {
    var inst = instances.get(el);
    if (inst) { inst.cleanup(); instances.delete(el); }
  }

  global.Computer8Live = {
    register: register,
    mount: mount,
    unmount: unmount,
    lessons: registry,
    lessonIds: function () { return Object.keys(registry); },
    icon: icon
  };
})(typeof window !== 'undefined' ? window : this);

/* ===== سيناريوهات الدروس 1-8 ===== */
/* محاكاة حية — حاسوب الصف الثامن، الدروس 1-8
   بيئات حية يتفاعل فيها الطالب بنفسه: نقر، نقرتان، زر أيمن، سحب، كتابة.
   لا شرائح ولا زر «التالي»: أحداث تقع، والخطأ له أثر ظاهر يصلحه الطالب بنفسه.
   يعتمد فقط على API المحرك: Computer8Live.register + os.* */
(function () {
  'use strict';

  /* ---------- أدوات مشتركة ---------- */
  function injectCss() {
    if (document.getElementById('c8s-css')) return;
    var s = document.createElement('style');
    s.id = 'c8s-css';
    s.textContent = [
      '.c8l{direction:rtl;font-family:inherit;color:#16324a;font-size:15px;line-height:1.55}',
      '.c8l *{box-sizing:border-box}',
      '.c8s-card{background:#fff;border:1.5px solid #d7e5ef;border-radius:14px;padding:12px;margin:8px 0;box-shadow:0 2px 8px rgba(22,50,74,.06)}',
      '.c8s-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
      '.c8s-grow{flex:1;min-width:0}',
      '.c8s-btn{border:0;border-radius:10px;padding:9px 14px;font:inherit;font-weight:700;cursor:pointer;background:#0e7c86;color:#fff;min-height:42px}',
      '.c8s-btn:active{transform:scale(.97)}',
      '.c8s-btn.alt{background:#e8f2f8;color:#16324a;border:1.5px solid #bcd4e4}',
      '.c8s-btn.warn{background:#c0392b}',
      '.c8s-btn:disabled{opacity:.45;cursor:default}',
      '.c8s-input{width:100%;border:1.5px solid #bcd4e4;border-radius:10px;padding:10px 12px;font:inherit;background:#fbfdff;color:#16324a;min-height:44px}',
      '.c8s-input:focus{outline:2px solid #0e7c86}',
      '.c8s-ic{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}',
      '.c8s-ic svg{width:26px;height:26px}',
      '.c8s-big svg{width:44px;height:44px}',
      '.c8s-light{width:12px;height:12px;border-radius:50%;background:#c9d4dc;display:inline-block;border:1px solid #9fb4c2;flex:none}',
      '.c8s-light.on{background:#27ae60;box-shadow:0 0 8px #27ae60}',
      '.c8s-light.bad{background:#e74c3c;box-shadow:0 0 8px #e74c3c}',
      '.c8s-light.wait{background:#f39c12;box-shadow:0 0 8px #f39c12}',
      '.c8s-chip{display:inline-flex;align-items:center;gap:6px;background:#eef6fb;border:1.5px dashed #7fb3cc;border-radius:12px;padding:8px 10px;font-weight:700;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}',
      '.c8s-chip:active{cursor:grabbing}',
      '.c8s-chip.used{opacity:.35;pointer-events:none}',
      '.c8s-zone{border:2px dashed #bcd4e4;border-radius:12px;padding:8px;text-align:center;background:#f7fbfe;min-height:52px}',
      '.c8s-zone.filled{border-style:solid;border-color:#27ae60;background:#eafaf1}',
      '.c8s-zone.badflash{border-color:#e74c3c;background:#fdecea}',
      '.c8s-note{background:#fff8dc;border:1.5px solid #ecd27a;border-radius:4px 4px 14px 4px;padding:10px 12px;transform:rotate(-1deg);box-shadow:0 3px 8px rgba(0,0,0,.08)}',
      '.c8s-mut{color:#5b7488;font-size:13px}',
      '.c8s-bad{color:#c0392b;font-weight:700}',
      '.c8s-good{color:#1e8449;font-weight:700}',
      '@keyframes c8s-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(6px)}40%{transform:translateX(-6px)}60%{transform:translateX(4px)}80%{transform:translateX(-4px)}}',
      '.c8s-shake{animation:c8s-shake .45s}',
      '@keyframes c8s-pop{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}',
      '.c8s-pop{animation:c8s-pop .25s}',
      '@keyframes c8s-blink{0%,100%{opacity:1}50%{opacity:.25}}',
      '.c8s-blink{animation:c8s-blink 1s infinite}',
      '.c8s-bubble{max-width:82%;padding:9px 12px;border-radius:16px;margin:6px 0;word-break:break-word}',
      '.c8s-me{background:#d9f2e3;margin-inline-start:auto;border-bottom-left-radius:4px}',
      '.c8s-them{background:#eef3f7;margin-inline-end:auto;border-bottom-right-radius:4px}',
      '.c8s-failed{background:#fdecea;border:1.5px solid #e74c3c}',
      '.c8s-bar{height:10px;border-radius:6px;background:#e3edf4;overflow:hidden}',
      '.c8s-bar>i{display:block;height:100%;background:#0e7c86;width:0;transition:width .3s}',
      '.c8s-screen{background:#10222f;color:#d6f0e8;border-radius:12px;padding:14px;min-height:110px}',
      '.c8s-page{background:#fff;border:1.5px solid #d7e5ef;border-radius:12px;padding:14px;min-height:170px}',
      '.c8s-link{color:#0b6fa4;text-decoration:underline;cursor:pointer;font-weight:700}',
      '.c8s-tab{border:1.5px solid #bcd4e4;background:#e8f2f8;border-radius:10px 10px 0 0;padding:7px 10px;cursor:pointer;font-weight:700;display:inline-flex;gap:6px;align-items:center}',
      '.c8s-tab.act{background:#fff;border-bottom-color:#fff}',
      '.c8s-navbtn{width:42px;height:42px;border-radius:10px;border:1.5px solid #bcd4e4;background:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0}',
      '.c8s-navbtn:disabled{opacity:.35}',
      '.c8s-navbtn svg{width:20px;height:20px}',
      '.c8s-net{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:#fff;border:1.5px solid #d7e5ef;border-radius:12px;padding:11px 12px;cursor:pointer;font:inherit;margin:6px 0}',
      '.c8s-dev{text-align:center;background:#f7fbfe;border:1.5px solid #d7e5ef;border-radius:14px;padding:10px 6px;cursor:pointer}',
      '.c8s-dev.sel{border-color:#0e7c86;background:#e6f5f6}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function zoneOf(z) {
    if (!z) return '';
    if (typeof z === 'string') return z;
    if (z.dataset && z.dataset.zone) return z.dataset.zone;
    if (z.getAttribute) return z.getAttribute('data-zone') || '';
    return '';
  }
  /* المحرك ينادي onDrop(العنصر، المنطقة) — نقبل الترتيبين احتياطًا */
  function dropZone(a, b) { return zoneOf(b) || zoneOf(a); }
  /* توافق احتياطي إن غاب feed/desktopIcon في نسخة محرك أقدم */
  function adapt(os) {
    if (!os.feed) os.feed = function () {};
    if (!os.desktopIcon && os.app) {
      os.desktopIcon = function (id, label, icon, fn) { os.app(id, label, icon, null, fn); };
    }
  }
  function resetDrag(el) {
    try { el.style.transform = ''; el.style.left = ''; el.style.top = ''; el.style.position = ''; } catch (e) {}
  }
  function shake(el) {
    if (!el) return;
    el.classList.remove('c8s-shake'); void el.offsetWidth; el.classList.add('c8s-shake');
  }
  function ic(os, name, big) {
    return '<span class="c8s-ic' + (big ? ' c8s-big' : '') + '">' + os.icon(name) + '</span>';
  }
  function wrap(os, html) {
    var d = os.el('<div class="c8l" dir="rtl">' + html + '</div>');
    return d;
  }

  /* ================================================================
     1) comm — الاتصالات: مراسلة حية، قناة مقطوعة يصلحها بنفسه
     ================================================================ */
  Computer8Live.register('comm', {
    title: 'الاتصالات',
    term: 1,
    goal: 'أرسل رسالة إلى زميلك وانتظر رده — وإن انقطعت القناة أصلحها بنفسك',
    start: function (os) {
      adapt(os);
      injectCss();
      var wifiOn = false, cableIn = false, sentOk = false, replied = false;
      os.setNet('off');
      os.goal('اكتب رسالة لزميلك وأرسلها، وانتظر أن يصلك رده');

      var body = os.window('comm-chat', 'المراسلة', 'mail');
      var root = wrap(os,
        '<div class="c8s-card">' +
          '<div class="c8s-row">' + ic(os, 'phone') +
            '<div class="c8s-grow"><b>زميلك في الصف</b><div class="c8s-mut" data-r="presence">غير متصل الآن</div></div>' +
            '<span class="c8s-light bad" data-r="netlight"></span>' +
          '</div>' +
          '<div data-r="msgs" style="min-height:170px;padding:6px 2px">' +
            '<div class="c8s-bubble c8s-them">السلام عليكم، هل وصلتك أسئلة المراجعة؟</div>' +
          '</div>' +
          '<div class="c8s-row">' +
            '<input class="c8s-input c8s-grow" data-r="inp" placeholder="اكتب رسالتك هنا...">' +
            '<button class="c8s-btn" data-r="send">' + ic(os, 'send') + ' إرسال</button>' +
          '</div>' +
          '<div class="c8s-mut" data-r="hint">جرّب أن ترسل — ولاحظ ماذا يحدث للرسالة.</div>' +
        '</div>');
      body.appendChild(root);
      var msgs = root.querySelector('[data-r=msgs]');
      var inp = root.querySelector('[data-r=inp]');
      var hint = root.querySelector('[data-r=hint]');
      var presence = root.querySelector('[data-r=presence]');
      var netlight = root.querySelector('[data-r=netlight]');

      function channelOk() { return wifiOn && cableIn; }
      function refreshNet() {
        if (channelOk()) {
          os.setNet('on');
          netlight.className = 'c8s-light on';
          presence.textContent = 'متصل الآن';
          hint.innerHTML = '<span class="c8s-good">القناة تعمل.</span> إن كانت عندك رسالة فاشلة، اضغط «إعادة الإرسال» عليها.';
        } else {
          os.setNet('off');
          netlight.className = 'c8s-light bad';
          presence.textContent = 'غير متصل الآن';
        }
      }

      function addBubble(text, cls, extra) {
        var b = os.el('<div class="c8s-bubble ' + cls + ' c8s-pop"></div>');
        b.textContent = text;
        if (extra) b.appendChild(extra);
        msgs.appendChild(b);
        b.scrollIntoView({ block: 'nearest' });
        return b;
      }

      function deliver(bubble, statusEl) {
        statusEl.innerHTML = 'جارٍ الإرسال...';
        os.after(900, function () {
          if (!channelOk()) { fail(bubble, statusEl); return; }
          bubble.classList.remove('c8s-failed');
          statusEl.innerHTML = '<span class="c8s-good">تم التسليم ✓✓</span>';
          sentOk = true;
          os.feed('وصلت رسالتك إلى زميلك', 'ok');
          if (!replied) {
            os.after(1600, function () {
              replied = true;
              addBubble('وعليكم السلام، وصلتني الآن! شكرًا لك، نراجعها معًا غدًا إن شاء الله.', 'c8s-them');
              os.toast('رسالة جديدة', 'ردّ عليك زميلك في تطبيق المراسلة', 'ok', function () {});
              os.feed('الاتصال نجح: أرسلت واستقبلت عبر القناة', 'ok');
              os.done();
            });
          }
        });
      }
      function fail(bubble, statusEl) {
        bubble.classList.add('c8s-failed');
        statusEl.innerHTML = '';
        var line = os.el('<div class="c8s-bad" style="margin-top:6px">لم تُرسل — لا يوجد اتصال</div>');
        var retry = os.el('<button class="c8s-btn alt" style="margin-top:6px">إعادة الإرسال</button>');
        retry.addEventListener('click', function () {
          if (!channelOk()) {
            shake(bubble); os.mistake();
            os.feed('ما زالت القناة مقطوعة — أصلح الاتصال أولًا ثم أعد الإرسال', 'bad');
            hint.textContent = 'الرسالة لا تصل لأن قناة الاتصال مقطوعة. افتح «إعدادات الاتصال» من سطح المكتب وابحث عن العطل.';
            return;
          }
          line.remove(); retry.remove();
          deliver(bubble, statusEl);
        });
        statusEl.appendChild(line); statusEl.appendChild(retry);
        shake(bubble);
        hint.textContent = 'فشلت الرسالة. القناة بينك وبين زميلك مقطوعة — افتح «إعدادات الاتصال» من سطح المكتب وشخّص العطل بنفسك.';
      }

      root.querySelector('[data-r=send]').addEventListener('click', function () {
        var text = inp.value.trim();
        if (!text) { shake(inp); inp.focus(); return; }
        inp.value = '';
        var status = os.el('<div class="c8s-mut" style="margin-top:4px">جارٍ الإرسال...</div>');
        var bubble = addBubble(text, 'c8s-me', status);
        if (channelOk()) { deliver(bubble, status); }
        else {
          os.after(800, function () {
            os.mistake();
            os.feed('فشل إرسال الرسالة: لا اتصال', 'bad');
            fail(bubble, status);
          });
        }
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') root.querySelector('[data-r=send]').click();
      });

      /* نافذة إعدادات الاتصال: العطلان الحقيقيان */
      var settingsOpened = false;
      os.desktopIcon('comm-settings', 'إعدادات الاتصال', 'gear', function () {
        if (settingsOpened) return;
        settingsOpened = true;
        var sb = os.window('comm-net', 'إعدادات الاتصال', 'wifi');
        var sroot = wrap(os,
          '<div class="c8s-card">' +
            '<div class="c8s-row">' + ic(os, 'wifi') +
              '<div class="c8s-grow"><b>الواي فاي</b><div class="c8s-mut" data-r="wstate">مطفأ</div></div>' +
              '<button class="c8s-btn alt" data-r="wtoggle">تشغيل</button>' +
            '</div>' +
          '</div>' +
          '<div class="c8s-card">' +
            '<div class="c8s-row">' + ic(os, 'router', true) +
              '<div class="c8s-grow"><b>الموجّه (الراوتر)</b><div class="c8s-mut" data-r="rstate">لا ضوء فيه — كابل الخط غير موصّل</div></div>' +
              '<span class="c8s-light bad" data-r="rlight"></span>' +
            '</div>' +
            '<div class="c8s-zone" data-zone="router-port" data-r="port" style="margin-top:10px">' +
              ic(os, 'cable') + ' منفذ خط الإنترنت في الموجّه — اسحب الكابل وأفلته هنا' +
            '</div>' +
            '<div style="margin-top:10px"><span class="c8s-chip" data-r="plug">' + ic(os, 'cable') + ' كابل الخط (مفصول على الأرض)</span></div>' +
            '<div class="c8s-mut">يمكنك أيضًا الضغط على الكابل ضغطة مزدوجة لتوصيله.</div>' +
          '</div>');
        sb.appendChild(sroot);
        var wstate = sroot.querySelector('[data-r=wstate]');
        var rstate = sroot.querySelector('[data-r=rstate]');
        var rlight = sroot.querySelector('[data-r=rlight]');
        var port = sroot.querySelector('[data-r=port]');
        var plug = sroot.querySelector('[data-r=plug]');

        sroot.querySelector('[data-r=wtoggle]').addEventListener('click', function () {
          wifiOn = !wifiOn;
          this.textContent = wifiOn ? 'إطفاء' : 'تشغيل';
          wstate.textContent = wifiOn ? 'يعمل — يبحث عن شبكة...' : 'مطفأ';
          if (wifiOn && !cableIn) {
            os.after(700, function () {
              if (wifiOn && !cableIn) {
                wstate.innerHTML = '<span class="c8s-bad">متصل بالموجّه لكن بلا إنترنت</span>';
                os.feed('الواي فاي يعمل، لكن الموجّه نفسه لا يصله خط — ابحث عن عطل آخر', 'warn');
              }
            });
          }
          if (wifiOn && cableIn) os.feed('اتصل الجهاز بالشبكة', 'ok');
          refreshNet();
        });

        function plugIn() {
          if (cableIn) return;
          cableIn = true;
          plug.classList.add('used');
          plug.innerHTML = ic(os, 'check') + ' الكابل موصّل';
          port.classList.add('filled');
          port.innerHTML = ic(os, 'check') + ' الكابل في المنفذ';
          rlight.className = 'c8s-light on';
          rstate.innerHTML = '<span class="c8s-good">ضوء الخط أخضر — يصله الإنترنت</span>';
          os.feed('وصل خط الإنترنت إلى الموجّه', 'ok');
          if (!wifiOn) os.feed('لكن واي فاي جهازك ما زال مطفأً', 'warn');
          refreshNet();
        }
        os.drag(plug, [port], function (a, b) {
          if (dropZone(a, b) === 'router-port') plugIn();
          else { resetDrag(plug); }
        });
        os.dbl(plug, plugIn);
        os.context(plug, [
          { label: 'توصيل الكابل', icon: 'cable', fn: plugIn },
          { label: 'فحص الكابل', icon: 'search', fn: function () {
              os.toast('فحص الكابل', cableIn ? 'الكابل موصّل وسليم.' : 'الكابل سليم لكنه مفصول من منفذ الموجّه.', 'info', function () {});
            } }
        ]);
      });

      os.feed('وصلك سؤال من زميلك — ردّ عليه برسالة', 'info');
    }
  });

  /* ================================================================
     2) devices — أنواع أجهزة الاتصالات: توصيل بالكابلات لمنافذها
     ================================================================ */
  Computer8Live.register('devices', {
    title: 'أنواع أجهزة الاتصالات',
    term: 1,
    goal: 'وصّل كل جهاز بمنفذه الصحيح حتى تضيء أضواء الربط ويعمل الاتصال',
    start: function (os) {
      adapt(os);
      injectCss();
      os.setNet('off');
      os.goal('وصّل الأجهزة على المكتب بالكابلات إلى منافذها الصحيحة، ثم اختبر الاتصال من الحاسوب');

      var body = os.window('dev-desk', 'مكتب الأجهزة', 'router');
      var links = { isp: false, mr: false, rs: false, sp: false };
      var info = {
        modem: 'المودم: يحوّل إشارة خط المزود القادمة من خارج المبنى إلى إشارة تفهمها شبكتك. منفذه الأول لخط المزود.',
        router: 'الموجّه (الراوتر): يوزّع الاتصال على أجهزتك سلكيًا ولاسلكيًا، ويأخذ الإنترنت من المودم في منفذ WAN.',
        switchDev: 'المحوّل (السويتش): يربط أجهزة الشبكة المحلية ببعضها بالكابلات، وكل جهاز في منفذ منه.',
        pc: 'بطاقة الشبكة (NIC) داخل الحاسوب: هي منفذه الذي يستقبل كابل الشبكة ويرسله.'
      };

      var root = wrap(os,
        '<div class="c8s-card"><div class="c8s-row" style="justify-content:space-around" data-r="devs"></div>' +
        '<div class="c8s-mut" data-r="info" style="margin-top:8px">اضغط أي جهاز لتتعرف عليه، ثم اسحب كل كابل إلى منفذه.</div></div>' +
        '<div class="c8s-card"><b>المنافذ</b><div data-r="ports" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"></div></div>' +
        '<div class="c8s-card"><b>الكابلات على المكتب</b><div class="c8s-row" data-r="cables" style="margin-top:8px"></div></div>' +
        '<div class="c8s-card"><div class="c8s-row">' + ic(os, 'monitor') +
          '<div class="c8s-grow"><b>شاشة الحاسوب</b><div class="c8s-mut" data-r="screen">لا اتصال بالشبكة</div></div>' +
          '<button class="c8s-btn" data-r="test">اختبار الاتصال</button></div></div>');
      body.appendChild(root);

      var devsEl = root.querySelector('[data-r=devs]');
      var portsEl = root.querySelector('[data-r=ports]');
      var cablesEl = root.querySelector('[data-r=cables]');
      var infoEl = root.querySelector('[data-r=info]');
      var screenEl = root.querySelector('[data-r=screen]');

      var devices = [
        { key: 'modem', name: 'المودم', icon: 'modem', light: 'isp' },
        { key: 'router', name: 'الموجّه', icon: 'router', light: 'mr' },
        { key: 'switchDev', name: 'المحوّل', icon: 'switchDev', light: 'rs' },
        { key: 'pc', name: 'الحاسوب', icon: 'monitor', light: 'sp' }
      ];
      var lightEls = {};
      devices.forEach(function (d) {
        var el = os.el('<div class="c8s-dev" style="flex:1;min-width:70px">' + ic(os, d.icon, true) +
          '<div><b>' + d.name + '</b></div><span class="c8s-light"></span></div>');
        el.addEventListener('click', function () {
          devsEl.querySelectorAll('.c8s-dev').forEach(function (x) { x.classList.remove('sel'); });
          el.classList.add('sel');
          infoEl.textContent = info[d.key];
        });
        os.context(el, [{ label: 'ما وظيفة ' + d.name + '؟', icon: 'search', fn: function () { infoEl.textContent = info[d.key]; } }]);
        lightEls[d.light] = el.querySelector('.c8s-light');
        devsEl.appendChild(el);
      });

      var portDefs = [
        { zone: 'modem-line', label: 'منفذ خط المزود — في المودم', icon: 'modem' },
        { zone: 'router-wan', label: 'منفذ WAN — في الموجّه', icon: 'router' },
        { zone: 'switch-in', label: 'منفذ الدخول — في المحوّل', icon: 'switchDev' },
        { zone: 'pc-nic', label: 'بطاقة الشبكة — في الحاسوب', icon: 'nic' }
      ];
      var portEls = {};
      portDefs.forEach(function (p) {
        var z = os.el('<div class="c8s-zone" data-zone="' + p.zone + '">' + ic(os, p.icon) + '<div>' + p.label + '</div><span class="c8s-light"></span></div>');
        portEls[p.zone] = z;
        portsEl.appendChild(z);
      });

      var cableDefs = [
        { key: 'isp', label: 'كابل خط المزود', zone: 'modem-line', okMsg: 'وصل خط المزود إلى المودم — أضاء ضوؤه' },
        { key: 'mr', label: 'كابل: مودم ← موجّه', zone: 'router-wan', okMsg: 'أخذ الموجّه الإنترنت من المودم' },
        { key: 'rs', label: 'كابل: موجّه ← محوّل', zone: 'switch-in', okMsg: 'وصل الاتصال إلى المحوّل' },
        { key: 'sp', label: 'كابل: محوّل ← حاسوب', zone: 'pc-nic', okMsg: 'وصل الكابل إلى بطاقة شبكة الحاسوب' }
      ];
      var zones = portDefs.map(function (p) { return portEls[p.zone]; });

      cableDefs.forEach(function (c) {
        var chip = os.el('<span class="c8s-chip">' + ic(os, 'cable') + ' ' + c.label + '</span>');
        cablesEl.appendChild(chip);
        os.drag(chip, zones, function (a, b) {
          var zone = dropZone(a, b);
          if (links[c.key]) return;
          if (zone === c.zone) {
            links[c.key] = true;
            chip.classList.add('used');
            chip.innerHTML = ic(os, 'check') + ' ' + c.label;
            var port = portEls[c.zone];
            port.classList.add('filled');
            port.querySelector('.c8s-light').className = 'c8s-light on';
            lightEls[c.key].className = 'c8s-light on';
            os.feed(c.okMsg, 'ok');
            var doneCount = Object.keys(links).filter(function (k) { return links[k]; }).length;
            if (doneCount === 4) {
              screenEl.innerHTML = '<span class="c8s-good">كل أضواء الربط خضراء</span> — اضغط «اختبار الاتصال»';
              os.setNet('on');
            }
          } else if (zone) {
            resetDrag(chip);
            os.mistake();
            var badPort = portEls[zone];
            if (badPort) {
              badPort.classList.add('badflash');
              shake(badPort);
              os.after(900, function () { badPort.classList.remove('badflash'); });
            }
            os.feed('لا ضوء ربط: «' + c.label + '» لا ينتمي إلى هذا المنفذ — شخّص: من أين يأتي هذا الكابل وإلى أين يذهب؟', 'bad');
            infoEl.textContent = 'التوصيل الخاطئ لا يضيء ضوء الربط. تتبّع مسار الاتصال: خط المزود يدخل المودم أولًا، ثم الموجّه، ثم المحوّل، ثم الحاسوب.';
          } else {
            resetDrag(chip);
          }
        });
      });

      root.querySelector('[data-r=test]').addEventListener('click', function () {
        var missing = cableDefs.filter(function (c) { return !links[c.key]; });
        if (missing.length) {
          os.mistake();
          shake(screenEl);
          screenEl.innerHTML = '<span class="c8s-bad">الاختبار فشل</span> — ما زال ' + missing.length + ' كابل غير موصّل بمنفذه الصحيح';
          os.feed('الاتصال لا يكتمل ما دام حلقة من السلسلة مقطوعة', 'bad');
          return;
        }
        screenEl.textContent = 'جارٍ الاختبار...';
        os.after(900, function () {
          screenEl.innerHTML = '<span class="c8s-good">الاتصال يعمل</span> — الحاسوب يصل إلى الإنترنت عبر: مودم ← موجّه ← محوّل ← بطاقة الشبكة';
          os.toast('نجح الاتصال', 'كل جهاز في مكانه، وكل ضوء ربط أخضر.', 'ok', function () {});
          os.done();
        });
      });
      os.feed('على المكتب: مودم وموجّه ومحوّل وحاسوب، وكابلاتها مفصولة', 'info');
    }
  });

  /* ================================================================
     3) lan-build — الشبكات: بناء شبكة صف، مشاركة ملف، طباعة، عطل ورق
     ================================================================ */
  Computer8Live.register('lan-build', {
    title: 'الشبكات',
    term: 1,
    goal: 'ابنِ شبكة الصف، شارك ملفًا، واطبعه من حاسوب آخر',
    start: function (os) {
      adapt(os);
      injectCss();
      os.setNet('off');
      os.goal('وصّل حواسيب الصف والطابعة بالمحوّل، ثم شارك ملف الدرس واطبعه من الحاسوب الثاني');

      var body = os.window('lan-room', 'شبكة الصف', 'switchDev');
      var linked = { pc1: false, pc2: false, pc3: false, prn: false };
      var shared = false, paper = true, printed = false, paperFaultSeen = false;

      var root = wrap(os,
        '<div class="c8s-card"><div class="c8s-row" style="justify-content:center">' + ic(os, 'switchDev', true) +
          '<div><b>المحوّل</b><div class="c8s-mut">قلب شبكة الصف — كل جهاز يتصل به</div></div>' +
          '<span class="c8s-light" data-r="swlight"></span></div>' +
          '<div class="c8s-row" data-r="devs" style="margin-top:10px"></div></div>' +
        '<div class="c8s-card"><b>منافذ المحوّل</b><div data-r="ports" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"></div>' +
          '<div class="c8s-row" data-r="cables" style="margin-top:10px"></div></div>' +
        '<div class="c8s-card"><div class="c8s-row">' +
          '<span class="c8s-chip" data-r="file">' + ic(os, 'file') + ' ملف الدرس (على الحاسوب 1)</span>' +
          '<div class="c8s-zone c8s-grow" data-zone="shared" data-r="shared">' + ic(os, 'folder') + '<div>المجلد المشترك على الشبكة — اسحب الملف إليه</div></div>' +
        '</div><div class="c8s-mut" data-r="sharemsg">المشاركة لا تعمل إلا بعد اكتمال الشبكة.</div></div>' +
        '<div class="c8s-card"><div class="c8s-row">' + ic(os, 'monitor') +
          '<div class="c8s-grow"><b>الحاسوب 2</b><div class="c8s-mut" data-r="pc2msg">لم يصله شيء بعد</div></div>' +
          '<button class="c8s-btn alt" data-r="openfile">فتح المجلد المشترك</button>' +
          '<button class="c8s-btn" data-r="print">طباعة ملف الدرس</button></div>' +
          '<div data-r="paperzone" style="margin-top:8px"></div>' +
          '<div data-r="out"></div></div>');
      body.appendChild(root);

      var devDefs = [
        { key: 'pc1', name: 'الحاسوب 1', icon: 'monitor' },
        { key: 'pc2', name: 'الحاسوب 2', icon: 'monitor' },
        { key: 'pc3', name: 'الحاسوب 3', icon: 'laptop' },
        { key: 'prn', name: 'الطابعة', icon: 'printer' }
      ];
      var devLights = {}, devEls = {};
      var devsEl = root.querySelector('[data-r=devs]');
      devDefs.forEach(function (d) {
        var el = os.el('<div class="c8s-dev" style="flex:1;min-width:68px">' + ic(os, d.icon, true) +
          '<div><b>' + d.name + '</b></div><span class="c8s-light"></span></div>');
        devLights[d.key] = el.querySelector('.c8s-light');
        devEls[d.key] = el;
        devsEl.appendChild(el);
      });
      var swlight = root.querySelector('[data-r=swlight]');
      var pc2msg = root.querySelector('[data-r=pc2msg]');
      var sharemsg = root.querySelector('[data-r=sharemsg]');
      var outEl = root.querySelector('[data-r=out]');

      var portsEl = root.querySelector('[data-r=ports]');
      var portEls = {};
      devDefs.forEach(function (d, i) {
        var z = os.el('<div class="c8s-zone" data-zone="port-' + d.key + '">' + ic(os, 'cable') +
          '<div>منفذ ' + (i + 1) + ' — مخصص لـ' + d.name + '</div><span class="c8s-light"></span></div>');
        portEls[d.key] = z;
        portsEl.appendChild(z);
      });

      function netComplete() { return linked.pc1 && linked.pc2 && linked.pc3 && linked.prn; }
      function refresh() {
        var n = devDefs.filter(function (d) { return linked[d.key]; }).length;
        swlight.className = 'c8s-light' + (n === 4 ? ' on' : n > 0 ? ' wait' : '');
        if (netComplete()) {
          os.setNet('on');
          sharemsg.textContent = 'الشبكة كاملة — اسحب «ملف الدرس» إلى المجلد المشترك.';
          os.feed('شبكة الصف المحلية تعمل: 3 حواسيب وطابعة على محوّل واحد', 'ok');
        }
      }

      var cablesEl = root.querySelector('[data-r=cables]');
      var zones = devDefs.map(function (d) { return portEls[d.key]; });
      devDefs.forEach(function (d) {
        var chip = os.el('<span class="c8s-chip">' + ic(os, 'cable') + ' كابل ' + d.name + '</span>');
        cablesEl.appendChild(chip);
        os.drag(chip, zones, function (a, b) {
          var zone = dropZone(a, b);
          if (linked[d.key]) return;
          if (zone === 'port-' + d.key) {
            linked[d.key] = true;
            chip.classList.add('used');
            chip.innerHTML = ic(os, 'check') + ' كابل ' + d.name;
            portEls[d.key].classList.add('filled');
            portEls[d.key].querySelector('.c8s-light').className = 'c8s-light on';
            devLights[d.key].className = 'c8s-light on';
            os.feed('اتصل ' + d.name + ' بالمحول', 'ok');
            refresh();
          } else if (zone) {
            resetDrag(chip);
            os.mistake();
            var bad = portEls[zone.replace('port-', '')];
            if (bad) { bad.classList.add('badflash'); shake(bad); os.after(900, function () { bad.classList.remove('badflash'); }); }
            os.feed('هذا المنفذ مخصص لجهاز آخر — لا ضوء ربط. طابق كل كابل مع منفذ جهازه', 'bad');
          } else resetDrag(chip);
        });
      });

      /* مشاركة الملف */
      var fileChip = root.querySelector('[data-r=file]');
      var sharedZone = root.querySelector('[data-r=shared]');
      os.drag(fileChip, [sharedZone], function (a, b) {
        if (dropZone(a, b) !== 'shared') { resetDrag(fileChip); return; }
        if (!linked.pc1 || !linked.pc2) {
          resetDrag(fileChip);
          os.mistake();
          shake(sharedZone);
          sharemsg.innerHTML = '<span class="c8s-bad">تعذّرت المشاركة:</span> الحاسوب 1 والحاسوب 2 غير متصلين بالشبكة بعد، فلا طريق للملف.';
          os.feed('الملف لا يسافر بلا شبكة تربط الجهازين', 'bad');
          return;
        }
        shared = true;
        fileChip.classList.add('used');
        fileChip.innerHTML = ic(os, 'check') + ' ملف الدرس — مشترك';
        sharedZone.classList.add('filled');
        sharedZone.innerHTML = ic(os, 'folder') + '<div><b>المجلد المشترك</b> — فيه: ملف الدرس</div>';
        sharemsg.innerHTML = '<span class="c8s-good">صار الملف متاحًا لكل أجهزة الشبكة.</span> افتحه الآن من الحاسوب 2.';
        os.feed('شُورك ملف الدرس على الشبكة', 'ok');
      });
      os.dbl(fileChip, function () {
        os.toast('ملف الدرس', shared ? 'هذا الملف مشترك على شبكة الصف.' : 'ملف على الحاسوب 1 فقط — اسحبه إلى المجلد المشترك ليراه الجميع.', 'info', function () {});
      });

      root.querySelector('[data-r=openfile]').addEventListener('click', function () {
        if (!linked.pc2) {
          os.mistake(); shake(devEls.pc2);
          pc2msg.innerHTML = '<span class="c8s-bad">الحاسوب 2 غير متصل بالشبكة</span> — وصّل كابله أولًا.';
          return;
        }
        if (!shared) {
          pc2msg.innerHTML = 'المجلد المشترك فارغ — لم يُشارك الملف بعد من الحاسوب 1.';
          os.feed('الحاسوب 2 يرى المجلد، لكنه فارغ', 'warn');
          return;
        }
        pc2msg.innerHTML = '<span class="c8s-good">يرى «ملف الدرس»</span> في المجلد المشترك — جاهز للطباعة من هنا.';
        os.feed('فتح الحاسوب 2 ملفًا لم يكن على قرصه — هذه فائدة الشبكة', 'ok');
      });

      /* الطباعة + حدث نفاد الورق */
      function showPaperTray() {
        var pz = root.querySelector('[data-r=paperzone]');
        pz.innerHTML = '';
        var row = os.el('<div class="c8s-row"></div>');
        var stack = os.el('<span class="c8s-chip">' + ic(os, 'file') + ' رزمة ورق جديدة</span>');
        var tray = os.el('<div class="c8s-zone c8s-grow" data-zone="tray">' + ic(os, 'printer') + '<div>درج ورق الطابعة — فارغ، اسحب الرزمة إليه</div></div>');
        row.appendChild(stack); row.appendChild(tray);
        pz.appendChild(row);
        os.drag(stack, [tray], function (a, b) {
          if (dropZone(a, b) !== 'tray') { resetDrag(stack); return; }
          paper = true;
          stack.classList.add('used');
          tray.classList.add('filled');
          tray.innerHTML = ic(os, 'check') + '<div>الدرج ممتلئ بالورق</div>';
          devLights.prn.className = 'c8s-light on';
          os.feed('زوّدت الطابعة بالورق — أعد أمر الطباعة من الحاسوب 2', 'ok');
          os.toast('الطابعة جاهزة', 'امتلأ درج الورق. أعد الطباعة الآن.', 'ok', function () {});
        });
        os.dbl(stack, function () {
          paper = true;
          stack.classList.add('used');
          tray.classList.add('filled');
          tray.innerHTML = ic(os, 'check') + '<div>الدرج ممتلئ بالورق</div>';
          devLights.prn.className = 'c8s-light on';
          os.feed('زوّدت الطابعة بالورق — أعد أمر الطباعة', 'ok');
        });
      }

      root.querySelector('[data-r=print]').addEventListener('click', function () {
        if (printed) { os.feed('طُبع الملف من قبل — الشبكة أدت مهمتها', 'info'); return; }
        if (!linked.pc2 || !linked.prn) {
          os.mistake();
          pc2msg.innerHTML = '<span class="c8s-bad">لا طريق إلى الطابعة:</span> ' +
            (!linked.pc2 ? 'الحاسوب 2 غير متصل بالمحول. ' : '') + (!linked.prn ? 'الطابعة غير متصلة بالمحول.' : '');
          return;
        }
        if (!shared) {
          os.mistake();
          pc2msg.innerHTML = '<span class="c8s-bad">لا ملف للطباعة هنا:</span> شارك «ملف الدرس» أولًا ليصل إلى هذا الحاسوب.';
          return;
        }
        if (!paperFaultSeen) {
          /* الحدث: ينفد الورق أثناء أول طباعة */
          paperFaultSeen = true;
          paper = false;
          pc2msg.textContent = 'أُرسل أمر الطباعة إلى الطابعة عبر الشبكة...';
          os.after(1100, function () {
            devLights.prn.className = 'c8s-light bad';
            shake(devEls.prn);
            os.toast('الطابعة توقفت', 'نفد الورق من الدرج أثناء الطباعة. زوّدها بالورق ثم أعد الأمر.', 'warn', function () {});
            os.feed('حدث: نفد ورق الطابعة — الشبكة سليمة، العطل في الطابعة نفسها', 'warn');
            pc2msg.innerHTML = '<span class="c8s-bad">الطابعة تنتظر الورق.</span> اسحب رزمة الورق إلى درجها.';
            showPaperTray();
          });
          return;
        }
        if (!paper) {
          os.mistake(); shake(devEls.prn);
          pc2msg.innerHTML = '<span class="c8s-bad">ما زال الدرج فارغًا</span> — ضع الورق أولًا.';
          return;
        }
        pc2msg.textContent = 'جارٍ الطباعة عبر الشبكة...';
        os.after(1300, function () {
          printed = true;
          var page = os.el('<div class="c8s-page c8s-pop" style="margin-top:8px">' + ic(os, 'file') +
            ' <b>ملف الدرس — مطبوع</b><div class="c8s-mut">خرجت الورقة من طابعة الشبكة، وأمرها جاء من الحاسوب 2، والملف أصله من الحاسوب 1.</div></div>');
          outEl.appendChild(page);
          pc2msg.innerHTML = '<span class="c8s-good">تمت الطباعة.</span>';
          os.toast('اكتملت شبكة الصف', 'وصّلت، وشاركت، وطبعت، وأصلحت عطل الورق.', 'ok', function () {});
          os.done();
        });
      });
      os.feed('صف فيه 3 حواسيب وطابعة ومحوّل — لكن لا شيء موصّل بعد', 'info');
    }
  });

  /* ================================================================
     4) net-types — أنواع الشبكات: نطاق LAN/MAN/WAN وبنيات، وحدث قطع كابل
     ================================================================ */
  Computer8Live.register('net-types', {
    title: 'أنواع الشبكات',
    term: 1,
    goal: 'بدّل نطاق الشبكة وبنيتها، وواجه قطع كابل لترى من ينقطع ومن يستمر',
    start: function (os) {
      adapt(os);
      injectCss();
      os.goal('جرّب نطاقات الشبكة وبنياتها، وعندما ينقطع كابل لاحظ أثره في كل بنية ثم أصلحه');

      var body = os.window('nt-map', 'خريطة الشبكة', 'globe');
      var scope = 'LAN', topo = 'star', cut = false, repaired = false;
      var scopesSeen = { LAN: true }, toposSeenCut = {};

      var scopeInfo = {
        LAN: { name: 'محلية LAN', desc: 'داخل مبنى واحد: صف أو مدرسة. مسافة قصيرة وسرعة عالية.', nodes: ['حاسوب 1', 'حاسوب 2', 'حاسوب 3', 'الطابعة', 'الخادم'], center: 'المحوّل' },
        MAN: { name: 'مدينة MAN', desc: 'تربط مباني مدينة واحدة: مدارس وجامعات ومكاتب في المدينة نفسها.', nodes: ['مدرسة أ', 'مدرسة ب', 'الجامعة', 'المكتبة', 'البلدية'], center: 'مركز المدينة' },
        WAN: { name: 'واسعة WAN', desc: 'تربط مدنًا ودولًا عبر مسافات بعيدة — والإنترنت أكبر مثال عليها.', nodes: ['طرابلس', 'بنغازي', 'مصراتة', 'سبها', 'الزاوية'], center: 'مزود الخدمة' }
      };

      var root = wrap(os,
        '<div class="c8s-card"><b>نطاق الشبكة</b><div class="c8s-row" data-r="scopes" style="margin-top:8px"></div>' +
          '<div class="c8s-mut" data-r="scopedesc" style="margin-top:6px"></div></div>' +
        '<div class="c8s-card"><b>بنية الشبكة (الطوبولوجيا)</b><div class="c8s-row" data-r="topos" style="margin-top:8px"></div>' +
          '<div data-r="map" style="margin-top:6px"></div>' +
          '<div class="c8s-row"><span class="c8s-light on" data-r="statuslight"></span>' +
          '<div class="c8s-grow" data-r="status">الشبكة تعمل وكل الأجهزة متصلة</div>' +
          '<button class="c8s-btn warn" data-r="repair" style="display:none">إصلاح الكابل المقطوع</button></div></div>');
      body.appendChild(root);

      var mapEl = root.querySelector('[data-r=map]');
      var statusEl = root.querySelector('[data-r=status]');
      var statusLight = root.querySelector('[data-r=statuslight]');
      var repairBtn = root.querySelector('[data-r=repair]');
      var scopeDesc = root.querySelector('[data-r=scopedesc]');

      var scopeBtns = {}, topoBtns = {};
      [['LAN', 'محلية LAN', 'school'], ['MAN', 'مدينة MAN', 'building'], ['WAN', 'واسعة WAN', 'globe']].forEach(function (s) {
        var b = os.el('<button class="c8s-btn alt">' + ic(os, s[2]) + ' ' + s[1] + '</button>');
        b.addEventListener('click', function () {
          scope = s[0]; scopesSeen[scope] = true;
          draw();
          os.feed('نطاق ' + scopeInfo[scope].name + ': ' + scopeInfo[scope].desc, 'info');
        });
        scopeBtns[s[0]] = b;
        root.querySelector('[data-r=scopes]').appendChild(b);
      });
      [['star', 'نجمة', 'star'], ['ring', 'حلقة', 'refresh'], ['bus', 'ناقل', 'cable']].forEach(function (t) {
        var b = os.el('<button class="c8s-btn alt">' + ic(os, t[2]) + ' ' + t[1] + '</button>');
        b.addEventListener('click', function () {
          topo = t[0];
          if (cut) toposSeenCut[topo] = true;
          draw();
          reportEffect();
        });
        topoBtns[t[0]] = b;
        root.querySelector('[data-r=topos]').appendChild(b);
      });

      function offlineSet() {
        if (!cut) return {};
        if (topo === 'star') return { 2: true };                 /* جهاز واحد فقط */
        return { 0: true, 1: true, 2: true, 3: true, 4: true }; /* حلقة/ناقل: الكل */
      }
      function reportEffect() {
        if (!cut) {
          statusEl.textContent = 'الشبكة تعمل وكل الأجهزة متصلة';
          statusLight.className = 'c8s-light on';
          return;
        }
        var names = scopeInfo[scope].nodes;
        if (topo === 'star') {
          statusEl.innerHTML = '<span class="c8s-bad">انقطع «' + names[2] + '» وحده</span> — باقي الأجهزة مستمرة لأن لكل جهاز كابله الخاص إلى المركز.';
        } else if (topo === 'ring') {
          statusEl.innerHTML = '<span class="c8s-bad">توقفت الشبكة كلها</span> — الحلقة انكسرت، فلا تكتمل دورة الإشارة بين الأجهزة.';
        } else {
          statusEl.innerHTML = '<span class="c8s-bad">توقفت الشبكة كلها</span> — الكابل الرئيسي (الناقل) مقطوع، وهو طريق الجميع الوحيد.';
        }
        statusLight.className = 'c8s-light bad';
        var seen = Object.keys(toposSeenCut).length;
        if (seen < 3) os.feed('لاحظ الأثر هنا، ثم بدّل البنية أثناء القطع لترى الفرق (' + seen + ' من 3 بنيات)', 'warn');
        else os.feed('رأيت أثر القطع في البنيات الثلاث — الآن أصلح الكابل', 'ok');
      }

      function draw() {
        Object.keys(scopeBtns).forEach(function (k) { scopeBtns[k].className = 'c8s-btn' + (k === scope ? '' : ' alt'); });
        Object.keys(topoBtns).forEach(function (k) { topoBtns[k].className = 'c8s-btn' + (k === topo ? '' : ' alt'); });
        scopeDesc.textContent = scopeInfo[scope].desc;
        var names = scopeInfo[scope].nodes;
        var off = offlineSet();
        var W = 340, H = 230, cx = W / 2, cy = H / 2, R = 82;
        var pts = names.map(function (_, i) {
          var a = -Math.PI / 2 + i * 2 * Math.PI / names.length;
          return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
        });
        var lines = '';
        function line(x1, y1, x2, y2, broken) {
          return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' +
            (broken ? '#e74c3c' : '#0e7c86') + '" stroke-width="' + (broken ? 3.5 : 2.5) + '"' +
            (broken ? ' stroke-dasharray="6 5"' : '') + '/>';
        }
        function cross(x, y) {
          return '<g stroke="#e74c3c" stroke-width="4" stroke-linecap="round">' +
            '<line x1="' + (x - 9) + '" y1="' + (y - 9) + '" x2="' + (x + 9) + '" y2="' + (y + 9) + '"/>' +
            '<line x1="' + (x + 9) + '" y1="' + (y - 9) + '" x2="' + (x - 9) + '" y2="' + (y + 9) + '"/></g>';
        }
        if (topo === 'star') {
          pts.forEach(function (p, i) { lines += line(cx, cy, p[0], p[1], cut && i === 2); });
          if (cut) lines += cross((cx + pts[2][0]) / 2, (cy + pts[2][1]) / 2);
          lines += '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#0e7c86"/>' +
            '<text x="' + cx + '" y="' + (cy + 34) + '" text-anchor="middle" font-size="11" fill="#16324a">' + scopeInfo[scope].center + '</text>';
        } else if (topo === 'ring') {
          pts.forEach(function (p, i) {
            var q = pts[(i + 1) % pts.length];
            lines += line(p[0], p[1], q[0], q[1], cut && i === 1);
          });
          if (cut) lines += cross((pts[1][0] + pts[2][0]) / 2, (pts[1][1] + pts[2][1]) / 2);
        } else {
          var y = cy, x0 = 34, x1 = W - 34;
          lines += line(x0, y, x1, y, cut);
          if (cut) lines += cross(cx, y);
          pts = names.map(function (_, i) { return [x0 + i * (x1 - x0) / (names.length - 1), i % 2 ? y + 62 : y - 62]; });
          pts.forEach(function (p) { lines += line(p[0], p[1], p[0], y, cut); });
        }
        var nodes = pts.map(function (p, i) {
          var dead = !!off[i];
          return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="16" fill="' + (dead ? '#f5b7b1' : '#d9f2e3') +
            '" stroke="' + (dead ? '#e74c3c' : '#27ae60') + '" stroke-width="2.5"/>' +
            '<text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" font-size="13" font-weight="bold" fill="#16324a">' + (i + 1) + '</text>' +
            '<text x="' + p[0] + '" y="' + (p[1] + 32) + '" text-anchor="middle" font-size="11.5" fill="' + (dead ? '#c0392b' : '#16324a') + '">' + names[i] + (dead ? ' ✕' : '') + '</text>';
        }).join('');
        mapEl.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block" role="img">' + lines + nodes + '</svg>';
        repairBtn.style.display = cut ? '' : 'none';
      }

      repairBtn.addEventListener('click', function () {
        var seenTopo = Object.keys(toposSeenCut).length;
        var seenScope = Object.keys(scopesSeen).length;
        if (seenTopo < 3) {
          os.mistake(); shake(repairBtn);
          os.feed('قبل الإصلاح: بدّل البنيات الثلاث والكابل مقطوع لترى أثره في كل واحدة (' + seenTopo + ' من 3)', 'warn');
          return;
        }
        if (seenScope < 2) {
          os.feed('جرّب أيضًا نطاقًا آخر غير المحلية (مدينة أو واسعة) لترى اتساع الشبكة', 'warn');
          return;
        }
        cut = false; repaired = true;
        draw(); reportEffect();
        os.setNet('on');
        os.toast('أُصلح الكابل', 'عادت كل الأجهزة إلى الاتصال. لاحظت: في النجمة ينقطع جهاز واحد، وفي الحلقة والناقل تتوقف الشبكة كلها.', 'ok', function () {});
        os.feed('أُصلح القطع وعادت الشبكة كاملة', 'ok');
        os.done();
      });

      draw();
      os.setNet('on');
      os.feed('شبكة محلية ببنية نجمة تعمل أمامك — بدّل النطاق والبنية ولاحظ الخريطة', 'info');
      /* الحدث: قطع كابل بعد لحظات */
      os.after(3500, function () {
        if (repaired) return;
        cut = true;
        toposSeenCut[topo] = true;
        draw(); reportEffect();
        os.setNet('off');
        os.toast('انقطع كابل!', 'سقط كابل في الشبكة الآن. انظر من انقطع ومن استمر، وبدّل البنية والقطع قائم لترى الفرق.', 'warn', function () {});
      });
    }
  });

  /* ================================================================
     5) internet — الإنترنت: رحلة الطلب، توقف خادم، إكسترانت بدخول
     ================================================================ */
  Computer8Live.register('internet', {
    title: 'الإنترنت',
    term: 1,
    goal: 'اطلب صفحة وتتبّع رحلة طلبك، وواجه توقف خادم، ثم ادخل الإكسترانت',
    start: function (os) {
      adapt(os);
      injectCss();
      os.setNet('on');
      os.goal('اكتب عنوان موقع واضغط «اذهب»، وتتبّع رحلة الطلب حتى تعود الصفحة');

      var body = os.window('inet-browser', 'المتصفح', 'globe');
      var visitedOk = false, serverDownSeen = false, extranetDone = false, libraryDown = true, busy = false;

      var root = wrap(os,
        '<div class="c8s-card"><div class="c8s-row">' +
          '<input class="c8s-input c8s-grow" data-r="addr" dir="ltr" style="text-align:left" placeholder="www.example.com">' +
          '<button class="c8s-btn" data-r="go">اذهب</button></div>' +
          '<div class="c8s-row" style="margin-top:8px">' +
            '<span class="c8s-mut">عناوين على مكتبك:</span>' +
            '<button class="c8s-btn alt" data-addr="www.school.edu.ly" dir="ltr">www.school.edu.ly</button>' +
            '<button class="c8s-btn alt" data-addr="www.library.org" dir="ltr">www.library.org</button>' +
            '<button class="c8s-btn alt" data-addr="extranet.school.edu.ly" dir="ltr">extranet.school.edu.ly</button>' +
          '</div></div>' +
        '<div class="c8s-card"><b>رحلة طلبك</b><div class="c8s-row" data-r="journey" style="justify-content:space-between;margin-top:8px"></div>' +
          '<div class="c8s-mut" data-r="jmsg">عند طلب صفحة يسافر طلبك: جهازك ← المزود ← DNS (دليل العناوين) ← خادم الموقع، ثم تعود الصفحة.</div></div>' +
        '<div class="c8s-page" data-r="page"><div class="c8s-mut">صفحة فارغة — اكتب عنوانًا في الأعلى.</div></div>' +
        '<div class="c8s-note" style="margin-top:10px">' + ic(os, 'pin') +
          ' <b>ورقة على مكتبك:</b> دخول إكسترانت المدرسة — اسم المستخدم: <b dir="ltr">student8</b> ، كلمة المرور: <b dir="ltr">school123</b></div>');
      body.appendChild(root);

      var addr = root.querySelector('[data-r=addr]');
      var page = root.querySelector('[data-r=page]');
      var jmsg = root.querySelector('[data-r=jmsg]');
      var stages = [
        { key: 'pc', label: 'جهازك', icon: 'monitor' },
        { key: 'isp', label: 'المزود', icon: 'building' },
        { key: 'dns', label: 'DNS', icon: 'book' },
        { key: 'server', label: 'خادم الموقع', icon: 'server' }
      ];
      var stageEls = {};
      var journeyEl = root.querySelector('[data-r=journey]');
      stages.forEach(function (s, i) {
        var el = os.el('<div style="text-align:center;opacity:.4">' + ic(os, s.icon, true) +
          '<div><b>' + s.label + '</b></div><span class="c8s-light"></span></div>');
        stageEls[s.key] = el;
        journeyEl.appendChild(el);
        if (i < stages.length - 1) journeyEl.appendChild(os.el('<div style="font-size:20px;color:#7fb3cc">⇄</div>'));
      });
      function lightStage(key, cls) {
        var el = stageEls[key];
        el.style.opacity = '1';
        el.querySelector('.c8s-light').className = 'c8s-light ' + cls;
      }
      function resetJourney() {
        stages.forEach(function (s) {
          stageEls[s.key].style.opacity = '.4';
          stageEls[s.key].querySelector('.c8s-light').className = 'c8s-light';
        });
      }
      function checkDone() {
        if (visitedOk && serverDownSeen && extranetDone) {
          os.toast('أتقنت رحلة الطلب', 'طلبت صفحة، وواجهت خادمًا متوقفًا وتصرفت، ودخلت الإكسترانت ببياناتك.', 'ok', function () {});
          os.done();
        }
      }

      function showPage(html) { page.innerHTML = html; page.classList.remove('c8s-pop'); void page.offsetWidth; page.classList.add('c8s-pop'); }

      function extranetLogin() {
        showPage(
          '<div class="c8s-row">' + ic(os, 'lock', true) + '<div><b>إكسترانت المدرسة</b>' +
          '<div class="c8s-mut">شبكة خاصة مفتوحة للمخوّلين من خارج المدرسة فقط — الدخول ببياناتك.</div></div></div>' +
          '<div style="margin-top:10px"><input class="c8s-input" data-r="user" dir="ltr" style="text-align:left" placeholder="اسم المستخدم"></div>' +
          '<div style="margin-top:8px"><input class="c8s-input" data-r="pass" type="password" dir="ltr" style="text-align:left" placeholder="كلمة المرور"></div>' +
          '<div class="c8s-bad" data-r="loginerr" style="margin-top:6px"></div>' +
          '<button class="c8s-btn" data-r="login" style="margin-top:8px">' + ic(os, 'key') + ' تسجيل الدخول</button>');
        page.querySelector('[data-r=login]').addEventListener('click', function () {
          var u = page.querySelector('[data-r=user]').value.trim();
          var p = page.querySelector('[data-r=pass]').value.trim();
          if (u === 'student8' && p === 'school123') {
            extranetDone = true;
            showPage('<div class="c8s-row">' + ic(os, 'unlock', true) +
              '<div><b>مرحبًا بك في إكسترانت المدرسة</b><div class="c8s-mut">درجاتك وجدولك وواجباتك — لا يراها إلا أنت والمخوّلون.</div></div></div>' +
              '<div class="c8s-card">علوم: 45/48 &nbsp;•&nbsp; حاسوب: 47/48 &nbsp;•&nbsp; واجب الغد: مراجعة درس الشبكات</div>');
            os.feed('دخلت الإكسترانت ببيانات صحيحة', 'ok');
            checkDone();
          } else {
            os.mistake();
            shake(page);
            page.querySelector('[data-r=loginerr]').textContent = 'بيانات غير صحيحة — راجع الورقة على مكتبك وحاول مجددًا.';
            os.feed('رفض الإكسترانت الدخول: بيانات خاطئة', 'bad');
          }
        });
      }

      function navigate(raw) {
        if (busy) return;
        var a = (raw || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
        if (!a) { shake(addr); addr.focus(); return; }
        addr.value = a;
        busy = true;
        resetJourney();
        showPage('<div class="c8s-mut c8s-blink">جارٍ طلب الصفحة من <span dir="ltr">' + a + '</span> ...</div>');
        var seq = [
          ['pc', 'خرج الطلب من جهازك'],
          ['isp', 'مرّ الطلب عبر مزود خدمة الإنترنت'],
          ['dns', 'سأل DNS: ما رقم خادم «' + a + '»؟']
        ];
        seq.forEach(function (st, i) {
          os.after(450 * (i + 1), function () { lightStage(st[0], 'wait'); jmsg.textContent = st[1]; });
        });
        os.after(450 * 4, function () {
          busy = false;
          if (a.indexOf('.') === -1 || a.indexOf(' ') !== -1) {
            lightStage('dns', 'bad');
            os.mistake();
            jmsg.innerHTML = '<span class="c8s-bad">توقفت الرحلة عند DNS</span> — لا يعرف هذا العنوان.';
            showPage('<div class="c8s-row">' + ic(os, 'alert', true) + '<div><b>تعذّر العثور على الموقع</b>' +
              '<div class="c8s-mut">العنوان «<span dir="ltr">' + a + '</span>» غير صحيح أو غير موجود. تحقق من كتابته (مثل www.school.edu.ly).</div></div></div>');
            os.feed('خطأ DNS: عنوان لا يعرفه الدليل', 'bad');
            return;
          }
          if (a === 'www.library.org' && libraryDown) {
            lightStage('server', 'bad');
            serverDownSeen = true;
            jmsg.innerHTML = '<span class="c8s-bad">وصل الطلب إلى الخادم لكنه متوقف</span> — لم تعد أي صفحة.';
            showPage('<div class="c8s-row">' + ic(os, 'server', true) + '<div><b>الخادم لا يستجيب</b>' +
              '<div class="c8s-mut">موقع المكتبة متوقف مؤقتًا للصيانة. جرّب عنوانًا آخر الآن، وعد إليه لاحقًا.</div></div></div>' +
              '<button class="c8s-btn alt" data-r="retry" style="margin-top:10px">' + ic(os, 'refresh') + ' إعادة المحاولة</button>');
            os.toast('توقف خادم المكتبة', 'الطلب سافر ووصل، لكن الخادم متوقف. تصرّف: جرّب موقعًا آخر.', 'warn', function () {});
            os.feed('حدث: خادم المكتبة متوقف', 'warn');
            page.querySelector('[data-r=retry]').addEventListener('click', function () { navigate(a); });
            checkDone();
            return;
          }
          lightStage('server', 'on');
          ['pc', 'isp', 'dns'].forEach(function (k) { lightStage(k, 'on'); });
          jmsg.innerHTML = '<span class="c8s-good">عادت الصفحة من الخادم إلى جهازك</span> عبر الطريق نفسه.';
          if (a === 'extranet.school.edu.ly') {
            os.feed('وصلت إلى بوابة الإكسترانت — تطلب تسجيل دخول', 'info');
            extranetLogin();
          } else if (a === 'www.library.org') {
            visitedOk = true;
            showPage('<div class="c8s-row">' + ic(os, 'book', true) + '<div><b>مكتبة المدينة</b>' +
              '<div class="c8s-mut">عاد الخادم إلى العمل — كتب ومراجع للطلبة.</div></div></div>');
            os.feed('عاد خادم المكتبة وعمل الموقع', 'ok');
          } else {
            visitedOk = true;
            if (libraryDown) {
              libraryDown = false;
              os.after(2500, function () {
                os.toast('عاد خادم المكتبة', 'انتهت الصيانة — يمكنك زيارة www.library.org الآن إن أردت.', 'info', function () {});
              });
            }
            showPage('<div class="c8s-row">' + ic(os, 'school', true) + '<div><b>' +
              (a === 'www.school.edu.ly' ? 'موقع مدرستك' : 'صفحة من ' + a) + '</b>' +
              '<div class="c8s-mut">أخبار المدرسة وجدول الحصص والإعلانات — وصلتك من خادم بعيد عبر الإنترنت.</div></div></div>');
            os.feed('فتحت صفحة حقيقية عبر رحلة الطلب كاملة', 'ok');
          }
          checkDone();
        });
      }

      root.querySelector('[data-r=go]').addEventListener('click', function () { navigate(addr.value); });
      addr.addEventListener('keydown', function (e) { if (e.key === 'Enter') navigate(addr.value); });
      root.querySelectorAll('[data-addr]').forEach(function (b) {
        b.addEventListener('click', function () { navigate(b.getAttribute('data-addr')); });
      });
      os.feed('متصفح جاهز واتصال يعمل — اطلب أول صفحة', 'info');
    }
  });

  /* ================================================================
     6) requirements — متطلبات الربط: يجهّز مكتبه ويكتشف كل نقص بأثره
     ================================================================ */
  Computer8Live.register('requirements', {
    title: 'متطلبات الربط بالإنترنت',
    term: 1,
    goal: 'جهّز مكتبك للاتصال بالإنترنت واكتشف أثر كل متطلب ناقص',
    start: function (os) {
      adapt(os);
      injectCss();
      os.setNet('off');
      os.goal('حاول الاتصال، وكلما ظهر نقص في مكتبك أكمله بنفسك حتى تفتح صفحة');

      var body = os.window('req-desk', 'مكتبي', 'monitor');
      var has = { power: false, router: false, sub: false, browser: false };
      var tried = {};

      var root = wrap(os,
        '<div class="c8s-card"><div class="c8s-screen" data-r="screen">' +
          '<div style="text-align:center;opacity:.75">' + ic(os, 'monitor', true) + '<div>شاشة سوداء — الحاسوب مطفأ</div></div></div>' +
          '<div class="c8s-row" style="margin-top:10px">' +
            '<div class="c8s-grow" data-r="status">جرّب الاتصال لترى ما ينقص مكتبك.</div>' +
            '<button class="c8s-btn" data-r="connect">' + ic(os, 'globe') + ' محاولة الاتصال</button></div></div>' +
        '<div class="c8s-card"><b>أغراض على الأرض بجانب المكتب</b>' +
          '<div class="c8s-row" data-r="items" style="margin-top:8px"></div>' +
          '<div data-r="zones" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px"></div>' +
          '<div class="c8s-mut" style="margin-top:6px">اسحب كل غرض إلى مكانه، أو اضغطه ضغطة مزدوجة. والزر الأيمن يخبرك عنه.</div></div>');
      body.appendChild(root);

      var screen = root.querySelector('[data-r=screen]');
      var status = root.querySelector('[data-r=status]');

      var defs = [
        { key: 'power', label: 'قابس الكهرباء', icon: 'cable', zone: 'socket', zoneLabel: 'مقبس الكهرباء في الحائط',
          about: 'الكهرباء: بلا طاقة لا يعمل الحاسوب ولا الموجّه أصلًا.',
          doneMsg: 'وصلت الكهرباء — أضاء الحاسوب' },
        { key: 'router', label: 'المودم / الموجّه', icon: 'router', zone: 'desk', zoneLabel: 'مكان الموجّه على المكتب',
          about: 'المودم/الموجّه: بوابة جهازك إلى خط الإنترنت، يوزّع الاتصال في المكان.',
          doneMsg: 'وُضع الموجّه على المكتب وأضاء' },
        { key: 'sub', label: 'بطاقة اشتراك المزود', icon: 'card', zone: 'router-slot', zoneLabel: 'تفعيل الاشتراك في الموجّه',
          about: 'الاشتراك عند مزود خدمة: بدونه يرفض المزود تمرير اتصالك ولو كان كل شيء موصّلًا.',
          doneMsg: 'فُعّل اشتراكك عند المزود' },
        { key: 'browser', label: 'قرص تثبيت المتصفح', icon: 'download', zone: 'pc', zoneLabel: 'تثبيت على الحاسوب',
          about: 'المتصفح: البرنامج الذي تطلب به الصفحات وتعرضها — الاتصال وحده لا يعرض شيئًا.',
          doneMsg: 'ثُبّت المتصفح على الحاسوب' }
      ];

      var zonesEl = root.querySelector('[data-r=zones]');
      var zoneEls = {};
      defs.forEach(function (d) {
        var z = os.el('<div class="c8s-zone" data-zone="' + d.zone + '">' + ic(os, d.icon) + '<div>' + d.zoneLabel + '</div></div>');
        zoneEls[d.zone] = z;
        zonesEl.appendChild(z);
      });
      var zones = defs.map(function (d) { return zoneEls[d.zone]; });

      function refreshScreen() {
        if (!has.power) {
          screen.innerHTML = '<div style="text-align:center;opacity:.75">' + ic(os, 'monitor', true) + '<div>شاشة سوداء — الحاسوب مطفأ</div></div>';
        } else if (!has.browser) {
          screen.innerHTML = '<div>' + ic(os, 'monitor') + ' سطح المكتب يعمل</div><div class="c8s-mut" style="color:#9fc6d8">لا يوجد متصفح مثبّت لفتح الصفحات.</div>';
        } else {
          screen.innerHTML = '<div>' + ic(os, 'globe') + ' المتصفح جاهز</div><div class="c8s-mut" style="color:#9fc6d8">اضغط «محاولة الاتصال» لفتح صفحة.</div>';
        }
      }

      var itemsEl = root.querySelector('[data-r=items]');
      defs.forEach(function (d) {
        var chip = os.el('<span class="c8s-chip">' + ic(os, d.icon) + ' ' + d.label + '</span>');
        itemsEl.appendChild(chip);
        function place() {
          if (has[d.key]) return;
          if (d.key === 'sub' && !has.router) {
            os.mistake(); shake(chip);
            status.innerHTML = '<span class="c8s-bad">لا موجّه لتفعيل الاشتراك فيه بعد</span> — ضع المودم/الموجّه على المكتب أولًا.';
            return;
          }
          if (d.key === 'browser' && !has.power) {
            os.mistake(); shake(chip);
            status.innerHTML = '<span class="c8s-bad">الحاسوب مطفأ</span> — لا تثبيت بلا كهرباء.';
            return;
          }
          has[d.key] = true;
          chip.classList.add('used');
          chip.innerHTML = ic(os, 'check') + ' ' + d.label;
          var z = zoneEls[d.zone];
          z.classList.add('filled');
          z.innerHTML = ic(os, 'check') + '<div>' + d.zoneLabel + ' — تم</div>';
          os.feed(d.doneMsg, 'ok');
          status.textContent = 'أكملت متطلبًا. جرّب الاتصال لترى إن بقي نقص.';
          refreshScreen();
          if (has.power && has.router && has.sub) os.setNet('on');
        }
        os.drag(chip, zones, function (a, b) {
          var zone = dropZone(a, b);
          if (zone === d.zone) place();
          else if (zone) {
            resetDrag(chip);
            os.mistake(); shake(chip);
            os.feed('«' + d.label + '» لا يوضع هناك — فكّر في وظيفته ومكانه', 'bad');
          } else resetDrag(chip);
        });
        os.dbl(chip, place);
        os.context(chip, [
          { label: 'ما هذا؟', icon: 'search', fn: function () { os.toast(d.label, d.about, 'info', function () {}); } },
          { label: 'وضعه في مكانه', icon: 'check', fn: place }
        ]);
      });

      root.querySelector('[data-r=connect]').addEventListener('click', function () {
        if (!has.power) {
          tried.power = true; os.mistake(); shake(screen);
          status.innerHTML = '<span class="c8s-bad">لا شيء يحدث:</span> الشاشة سوداء. أول متطلب: الكهرباء.';
          os.feed('أثر غياب الكهرباء: لا جهاز يعمل أصلًا', 'bad');
          return;
        }
        if (!has.router) {
          tried.router = true; os.mistake();
          status.innerHTML = '<span class="c8s-bad">الحاسوب يعمل لكن «لا توجد شبكة»:</span> لا مودم/موجّه يصله بالخط.';
          screen.innerHTML = '<div>' + ic(os, 'wifi') + ' لا توجد شبكات متاحة</div><div class="c8s-mut" style="color:#9fc6d8">لا موجّه في المكان ليبث شبكة.</div>';
          os.feed('أثر غياب الموجّه: لا شبكة يتصل بها الجهاز', 'bad');
          return;
        }
        if (!has.sub) {
          tried.sub = true; os.mistake();
          status.innerHTML = '<span class="c8s-bad">متصل بالموجّه لكن بلا إنترنت:</span> ضوء الخط أحمر — لا اشتراك مفعّل عند المزود.';
          screen.innerHTML = '<div>' + ic(os, 'alert') + ' متصل، بلا إنترنت</div><div class="c8s-mut" style="color:#9fc6d8">المزود يرفض الاتصال: الاشتراك غير مفعّل.</div>';
          os.feed('أثر غياب الاشتراك: أجهزة موصّلة وخط صامت', 'bad');
          return;
        }
        if (!has.browser) {
          tried.browser = true; os.mistake();
          status.innerHTML = '<span class="c8s-bad">الإنترنت واصل، لكن لا متصفح</span> تطلب به الصفحات وتعرضها.';
          os.feed('أثر غياب المتصفح: اتصال موجود ولا وسيلة لعرض الصفحات', 'bad');
          return;
        }
        status.textContent = 'جارٍ فتح صفحة...';
        screen.innerHTML = '<div class="c8s-blink">' + ic(os, 'globe') + ' جارٍ التحميل...</div>';
        os.after(1000, function () {
          screen.innerHTML = '<div>' + ic(os, 'school') + ' <b>موقع مدرستك</b></div>' +
            '<div style="color:#d6f0e8">فتحت الصفحة! اكتملت المتطلبات: كهرباء + مودم/موجّه + اشتراك + متصفح.</div>';
          status.innerHTML = '<span class="c8s-good">اتصال كامل يعمل.</span>';
          os.setNet('on');
          os.toast('مكتبك متصل', 'اكتشفت أثر كل نقص بنفسك وأكملته حتى فتحت الصفحة.', 'ok', function () {});
          os.done();
        });
      });
      refreshScreen();
      os.feed('مكتب جديد لم يُجهّز بعد — حاول الاتصال واكتشف النواقص', 'info');
    }
  });

  /* ================================================================
     7) connect — الاتصال بالإنترنت: شبكات واي فاي حية وخطر المفتوحة
     ================================================================ */
  Computer8Live.register('connect', {
    title: 'الاتصال بالإنترنت',
    term: 1,
    goal: 'اتصل بشبكة المدرسة الصحيحة واختبر الاتصال — واحذر الشبكات المغرية',
    start: function (os) {
      adapt(os);
      injectCss();
      os.setNet('off');
      os.goal('اختر شبكة المدرسة من القائمة، أدخل كلمة مرورها، ثم اختبر الاتصال');

      var body = os.window('wifi-list', 'شبكات الواي فاي', 'wifi');
      var connected = null, dangerSeen = false, doneFlag = false;

      var nets = [
        { id: 'school', name: 'SchoolNet', lock: true, signal: 'قوية', pass: 'school2026', note: 'شبكة مدرستك الرسمية' },
        { id: 'free', name: 'Free_WiFi_Open', lock: false, signal: 'قوية جدًا', pass: null, note: 'مفتوحة — بلا كلمة مرور!' },
        { id: 'home', name: 'Home-5G', lock: true, signal: 'متوسطة', pass: null, note: 'شبكة جيران — لا تعرف كلمتها' },
        { id: 'cafe', name: 'Cafe_Guest', lock: true, signal: 'ضعيفة', pass: null, note: 'مقهى بعيد' }
      ];

      var root = wrap(os,
        '<div class="c8s-card"><div class="c8s-row">' + ic(os, 'wifi') +
          '<div class="c8s-grow"><b>الشبكات المتاحة حولك</b><div class="c8s-mut" data-r="state">غير متصل بأي شبكة</div></div>' +
          '<span class="c8s-light bad" data-r="light"></span></div>' +
          '<div data-r="list"></div>' +
          '<div data-r="panel"></div></div>' +
        '<div class="c8s-note">' + ic(os, 'pin') + ' <b>ملاحظة من إدارة المدرسة:</b> كلمة مرور شبكة <b dir="ltr">SchoolNet</b> هي <b dir="ltr">school2026</b></div>');
      body.appendChild(root);

      var listEl = root.querySelector('[data-r=list]');
      var panel = root.querySelector('[data-r=panel]');
      var stateEl = root.querySelector('[data-r=state]');
      var lightEl = root.querySelector('[data-r=light]');

      function setState() {
        if (!connected) {
          stateEl.textContent = 'غير متصل بأي شبكة';
          lightEl.className = 'c8s-light bad';
          os.setNet('off');
        } else if (connected.id === 'free') {
          stateEl.innerHTML = '<span class="c8s-bad">متصل بـ Free_WiFi_Open — شبكة مجهولة!</span>';
          lightEl.className = 'c8s-light bad';
          os.setNet('danger');
        } else {
          stateEl.innerHTML = '<span class="c8s-good">متصل بـ ' + connected.name + '</span>';
          lightEl.className = 'c8s-light on';
          os.setNet('on');
        }
        drawList();
      }

      function drawList() {
        listEl.innerHTML = '';
        nets.forEach(function (n) {
          var isConn = connected && connected.id === n.id;
          var b = os.el('<button class="c8s-net">' + ic(os, 'wifi') +
            '<span class="c8s-grow"><b dir="ltr">' + n.name + '</b>' +
            '<span class="c8s-mut"> — إشارة ' + n.signal + ' • ' + n.note + (isConn ? ' • <b>متصل الآن</b>' : '') + '</span></span>' +
            ic(os, n.lock ? 'lock' : 'unlock') + '</button>');
          b.addEventListener('click', function () { choose(n); });
          os.context(b, [
            { label: 'تفاصيل الشبكة', icon: 'search', fn: function () {
                os.toast(n.name, (n.lock ? 'شبكة محمية بكلمة مرور. ' : 'شبكة مفتوحة بلا حماية — أي شخص قريب قد يتنصت أو ينتحلها. ') + n.note, n.lock ? 'info' : 'warn', function () {});
              } },
            { label: 'نسيان الشبكة', icon: 'trash', fn: function () {
                if (connected && connected.id === n.id) disconnect();
                os.feed('نسيت شبكة ' + n.name, 'info');
              } }
          ]);
          listEl.appendChild(b);
        });
      }

      function disconnect() {
        connected = null;
        panel.innerHTML = '';
        setState();
        os.feed('قطعت الاتصال', 'info');
      }

      function dangerPanel() {
        dangerSeen = true;
        panel.innerHTML = '';
        var card = os.el('<div class="c8s-card c8s-pop" style="border-color:#e74c3c;background:#fff5f5">' +
          '<div class="c8s-row">' + ic(os, 'alert', true) +
          '<div class="c8s-grow"><b class="c8s-bad">تحذير: شبكة مفتوحة مجهولة</b>' +
          '<div class="c8s-mut">اتصلت بشبكة لا تعرف صاحبها. وظهرت فورًا صفحة تطلب بيانات بطاقتك!</div></div></div>' +
          '<div class="c8s-page" style="margin-top:8px"><b>صفحة منبثقة مشبوهة:</b>' +
          '<div class="c8s-mut">«لإكمال الاتصال المجاني أدخل رقم بطاقتك المصرفية»</div>' +
          '<input class="c8s-input" data-r="card" dir="ltr" style="text-align:left;margin-top:8px" placeholder="رقم البطاقة">' +
          '<button class="c8s-btn warn" data-r="sendcard" style="margin-top:8px">إرسال</button></div>' +
          '<div class="c8s-row" style="margin-top:10px">' +
          '<button class="c8s-btn" data-r="escape">' + ic(os, 'shield') + ' قطع الاتصال فورًا</button></div></div>');
        panel.appendChild(card);
        card.querySelector('[data-r=sendcard]').addEventListener('click', function () {
          os.mistake();
          shake(card);
          os.toast('توقف! هذه سرقة', 'لا تدخل بيانات بطاقتك في صفحة ظهرت من شبكة مجهولة. اقطع الاتصال فورًا.', 'danger', function () {});
          os.feed('الشبكة المفتوحة حاولت سرقة بياناتك — التصرف الصحيح: القطع فورًا', 'bad');
        });
        card.querySelector('[data-r=escape]').addEventListener('click', function () {
          disconnect();
          os.toast('أحسنت التصرف', 'قطعت الشبكة الخطرة. الآن اتصل بشبكة المدرسة المحمية.', 'ok', function () {});
          os.feed('نجوت من الشبكة المفتوحة — اختر SchoolNet', 'ok');
        });
      }

      function connectedPanel(n) {
        panel.innerHTML = '';
        var card = os.el('<div class="c8s-card c8s-pop"><div class="c8s-row">' + ic(os, 'check') +
          '<div class="c8s-grow"><b>متصل بـ <span dir="ltr">' + n.name + '</span></b>' +
          '<div class="c8s-mut" data-r="testmsg">اختبر الاتصال بفتح صفحة.</div></div>' +
          '<button class="c8s-btn" data-r="test">اختبار الاتصال</button>' +
          '<button class="c8s-btn alt" data-r="disc">قطع الاتصال</button></div></div>');
        panel.appendChild(card);
        card.querySelector('[data-r=disc]').addEventListener('click', disconnect);
        card.querySelector('[data-r=test]').addEventListener('click', function () {
          var msg = card.querySelector('[data-r=testmsg]');
          msg.textContent = 'جارٍ فتح صفحة الاختبار...';
          os.after(1000, function () {
            msg.innerHTML = '<span class="c8s-good">الاتصال يعمل</span> — فتحت صفحة المدرسة بنجاح عبر شبكة محمية.';
            if (!doneFlag) {
              doneFlag = true;
              os.toast('اتصال آمن ناجح', dangerSeen
                ? 'واجهت خطر الشبكة المفتوحة وتصرفت، ثم اتصلت بالشبكة الصحيحة.'
                : 'اخترت الشبكة المحمية الصحيحة من أول مرة واختبرتها.', 'ok', function () {});
              os.done();
            }
          });
        });
      }

      function choose(n) {
        if (connected && connected.id === n.id) { os.feed('أنت متصل بهذه الشبكة أصلًا', 'info'); return; }
        if (!n.lock) {
          connected = n;
          setState();
          os.mistake();
          os.toast('اتصلت بشبكة مفتوحة!', 'بلا كلمة مرور وبلا حماية — انظر ماذا ظهر لك.', 'warn', function () {});
          dangerPanel();
          return;
        }
        panel.innerHTML = '';
        var card = os.el('<div class="c8s-card c8s-pop"><div class="c8s-row">' + ic(os, 'lock') +
          '<div class="c8s-grow"><b>الاتصال بـ <span dir="ltr">' + n.name + '</span></b>' +
          '<div class="c8s-mut">أدخل كلمة مرور الشبكة</div></div></div>' +
          '<div class="c8s-row" style="margin-top:8px">' +
          '<input class="c8s-input c8s-grow" data-r="pass" type="password" dir="ltr" style="text-align:left" placeholder="كلمة المرور">' +
          '<button class="c8s-btn" data-r="join">اتصال</button></div>' +
          '<div class="c8s-bad" data-r="err" style="margin-top:6px"></div></div>');
        panel.appendChild(card);
        var passInp = card.querySelector('[data-r=pass]');
        passInp.focus();
        function join() {
          var p = passInp.value.trim();
          if (n.pass && p === n.pass) {
            connected = n;
            setState();
            os.feed('قبلت الشبكة كلمة المرور واتصلت', 'ok');
            connectedPanel(n);
          } else {
            os.mistake();
            shake(card);
            card.querySelector('[data-r=err]').textContent = n.pass
              ? 'كلمة مرور خاطئة — رفضت الشبكة الاتصال. راجع ملاحظة الإدارة.'
              : 'كلمة مرور خاطئة — هذه ليست شبكتك ولا تعرف كلمتها. اختر شبكة المدرسة.';
            os.feed('رفض الاتصال: كلمة مرور غير صحيحة', 'bad');
          }
        }
        card.querySelector('[data-r=join]').addEventListener('click', join);
        passInp.addEventListener('keydown', function (e) { if (e.key === 'Enter') join(); });
      }

      setState();
      os.feed('أربع شبكات حولك — واحدة منها شبكة مدرستك، وواحدة مغرية وخطرة', 'info');
    }
  });

  /* ================================================================
     8) browser — الدخول للإنترنت: متصفح كامل بتبويبات وتنقل وإعلانات
     ================================================================ */
  Computer8Live.register('browser', {
    title: 'الدخول إلى الإنترنت',
    term: 1,
    goal: 'تصفّح كالمحترفين: روابط وتبويبات وأمام وخلف وإيقاف وإغلاق إعلان',
    start: function (os) {
      adapt(os);
      injectCss();
      os.setNet('on');
      os.goal('تصفّح المواقع بالروابط، وجرّب التبويبات والخلف والأمام والتحديث، وأوقف الصفحة البطيئة وأغلق الإعلان المنبثق');

      var body = os.window('br-main', 'المتصفح', 'globe');
      var did = { link: false, back: false, fwd: false, refresh: false, stop: false, popup: false, tab: false };
      var tabSeq = 0, tabs = [], activeId = null, slowTimer = null, popupShown = false;

      var PAGES = {
        home: { title: 'الصفحة الرئيسية', addr: 'www.school.edu.ly', html:
          '<h3 style="margin:4px 0">موقع مدرستك</h3><p class="c8s-mut">اختر وجهتك من الروابط:</p>' +
          '<p><span class="c8s-link" data-go="news">أخبار المدرسة</span></p>' +
          '<p><span class="c8s-link" data-go="library">المكتبة الإلكترونية</span></p>' +
          '<p><span class="c8s-link" data-go="weather">حالة الطقس</span></p>' +
          '<p><span class="c8s-link" data-go="slow">معرض الصور الكبير (صفحة ثقيلة)</span></p>' },
        news: { title: 'أخبار المدرسة', addr: 'www.school.edu.ly/news', html:
          '<h3 style="margin:4px 0">أخبار المدرسة</h3><p>تبدأ مراجعة مادة الحاسوب الأسبوع القادم، ويقام معرض العلوم يوم الخميس.</p>' +
          '<p><span class="c8s-link" data-go="library">إلى المكتبة الإلكترونية</span> • <span class="c8s-link" data-go="home">عودة للرئيسية</span></p>' },
        library: { title: 'المكتبة الإلكترونية', addr: 'www.library.org', html:
          '<h3 style="margin:4px 0">المكتبة الإلكترونية</h3><p>كتب ومراجع في العلوم والحاسوب والرياضيات، متاحة للطلبة.</p>' +
          '<p><span class="c8s-link" data-go="weather">حالة الطقس</span> • <span class="c8s-link" data-go="home">عودة للرئيسية</span></p>' },
        weather: { title: 'حالة الطقس', addr: 'www.weather.ly', html:
          '<h3 style="margin:4px 0">طقس اليوم</h3><p>' + 'مشمس، الحرارة 24 درجة، ورياح خفيفة.' + '</p>' +
          '<p><span class="c8s-link" data-go="home">عودة للرئيسية</span> • <span class="c8s-link" data-go="news">أخبار المدرسة</span></p>' },
        slow: { title: 'معرض الصور الكبير', addr: 'www.school.edu.ly/gallery', html: '' },
        prize: { title: 'صفحة مشبوهة', addr: 'www.free-prize.example', html:
          '<h3 style="margin:4px 0" class="c8s-bad">صفحة إعلان مشبوهة!</h3>' +
          '<p>ضغطت الإعلان فنقلك إلى هنا. لا تدخل أي بيانات — ارجع بزر «خلف».</p>' }
      };

      var root = wrap(os,
        '<div class="c8s-row" data-r="tabs" style="gap:4px;align-items:flex-end"></div>' +
        '<div class="c8s-card" style="margin-top:0;border-radius:0 12px 12px 12px">' +
          '<div class="c8s-row">' +
            '<button class="c8s-navbtn" data-r="back" title="خلف">' + os.icon('back') + '</button>' +
            '<button class="c8s-navbtn" data-r="fwd" title="أمام">' + os.icon('fwd') + '</button>' +
            '<button class="c8s-navbtn" data-r="refresh" title="تحديث">' + os.icon('refresh') + '</button>' +
            '<button class="c8s-navbtn" data-r="stop" title="إيقاف التحميل">' + os.icon('stop') + '</button>' +
            '<input class="c8s-input c8s-grow" data-r="addr" dir="ltr" style="text-align:left">' +
            '<button class="c8s-btn" data-r="go">اذهب</button>' +
          '</div>' +
          '<div class="c8s-bar" style="margin-top:8px"><i data-r="prog"></i></div>' +
          '<div class="c8s-page" data-r="page" style="margin-top:8px;position:relative"></div>' +
        '</div>');
      body.appendChild(root);

      var tabsEl = root.querySelector('[data-r=tabs]');
      var pageEl = root.querySelector('[data-r=page]');
      var addrEl = root.querySelector('[data-r=addr]');
      var progEl = root.querySelector('[data-r=prog]');
      var backBtn = root.querySelector('[data-r=back]');
      var fwdBtn = root.querySelector('[data-r=fwd]');
      var stopBtn = root.querySelector('[data-r=stop]');

      function activeTab() { return tabs.filter(function (t) { return t.id === activeId; })[0]; }
      function checkDone() {
        var missing = Object.keys(did).filter(function (k) { return !did[k]; });
        if (!missing.length) {
          os.toast('متصفح محترف', 'تنقلت بالروابط والتبويبات، ورجعت وتقدمت، وحدّثت، وأوقفت صفحة بطيئة، وأغلقت إعلانًا.', 'ok', function () {});
          os.done();
        }
      }
      function mark(key, msg) {
        if (!did[key]) { did[key] = true; if (msg) os.feed(msg, 'ok'); checkDone(); }
      }

      function drawTabs() {
        tabsEl.innerHTML = '';
        tabs.forEach(function (t) {
          var el = os.el('<span class="c8s-tab' + (t.id === activeId ? ' act' : '') + '">' +
            ic(os, 'globe') + '<span>' + PAGES[t.history[t.idx]].title + '</span>' +
            '<span data-close="' + t.id + '" title="إغلاق التبويب" style="cursor:pointer;padding:0 2px">✕</span></span>');
          el.addEventListener('click', function (e) {
            var closeId = e.target.getAttribute && e.target.getAttribute('data-close');
            if (closeId) {
              e.stopPropagation();
              if (tabs.length === 1) { os.feed('لا يمكنك إغلاق التبويب الوحيد', 'warn'); return; }
              tabs = tabs.filter(function (x) { return x.id !== Number(closeId); });
              if (activeId === Number(closeId)) activeId = tabs[tabs.length - 1].id;
              render();
              return;
            }
            activeId = t.id;
            render();
          });
          tabsEl.appendChild(el);
        });
        var plus = os.el('<button class="c8s-navbtn" title="تبويب جديد">' + os.icon('plus') + '</button>');
        plus.addEventListener('click', function () {
          newTab('home');
          mark('tab', 'فتحت تبويبًا جديدًا دون أن تفقد صفحتك');
        });
        tabsEl.appendChild(plus);
      }

      function newTab(pageKey) {
        tabSeq += 1;
        var t = { id: tabSeq, history: [pageKey], idx: 0 };
        tabs.push(t);
        activeId = t.id;
        render();
        return t;
      }

      function render() {
        drawTabs();
        var t = activeTab();
        if (!t) return;
        var key = t.history[t.idx];
        addrEl.value = PAGES[key].addr;
        backBtn.disabled = t.idx === 0;
        fwdBtn.disabled = t.idx >= t.history.length - 1;
        if (key === 'slow') { renderSlow(t); return; }
        stopBtn.disabled = true;
        progEl.style.width = '100%';
        os.after(350, function () { progEl.style.width = '0'; });
        pageEl.innerHTML = PAGES[key].html;
        bindLinks();
        if (key === 'news' && !popupShown) {
          popupShown = true;
          os.after(1200, showPopup);
        }
      }

      function bindLinks() {
        pageEl.querySelectorAll('[data-go]').forEach(function (l) {
          l.addEventListener('click', function () {
            mark('link', 'تنقلت برابط داخل الصفحة');
            navigate(l.getAttribute('data-go'));
          });
        });
      }

      function navigate(key) {
        var t = activeTab();
        t.history = t.history.slice(0, t.idx + 1);
        t.history.push(key);
        t.idx = t.history.length - 1;
        render();
      }

      function renderSlow(t) {
        stopBtn.disabled = false;
        pageEl.innerHTML = '<h3 style="margin:4px 0">معرض الصور الكبير</h3>' +
          '<p class="c8s-mut c8s-blink">جارٍ تحميل صور ضخمة... الصفحة بطيئة جدًا.</p>' +
          '<div class="c8s-bar"><i data-r="slowprog"></i></div>' +
          '<p class="c8s-mut">إن مللت الانتظار، زر «إيقاف» في شريط الأدوات يوقف التحميل.</p>';
        var bar = pageEl.querySelector('[data-r=slowprog]');
        var pct = 0;
        progEl.style.width = '15%';
        if (slowTimer) clearInterval(slowTimer);
        slowTimer = setInterval(function () {
          if (!activeTab() || activeTab().history[activeTab().idx] !== 'slow') { clearInterval(slowTimer); return; }
          pct = Math.min(92, pct + 2);
          if (bar) bar.style.width = pct + '%';
          progEl.style.width = pct + '%';
        }, 400);
        t.slowPct = function () { return pct; };
      }

      function showPopup() {
        if (pageEl.querySelector('[data-r=popup]')) return;
        var pop = os.el('<div data-r="popup" class="c8s-pop" style="position:absolute;inset:auto 12px 12px 12px;background:#fff8dc;border:2px solid #e67e22;border-radius:14px;padding:12px;box-shadow:0 8px 24px rgba(0,0,0,.18);z-index:5">' +
          '<div class="c8s-row">' + ic(os, 'star', true) +
          '<div class="c8s-grow"><b>إعلان منبثق: ربحت جائزة!</b><div class="c8s-mut">اضغط هنا فورًا لاستلامها...</div></div>' +
          '<button class="c8s-navbtn" data-r="closepop" title="إغلاق الإعلان">' + os.icon('x') + '</button></div></div>');
        pageEl.appendChild(pop);
        os.toast('ظهر إعلان منبثق', 'أغلقه من علامة ✕ — ولا تضغط جسم الإعلان.', 'warn', function () {});
        pop.querySelector('[data-r=closepop]').addEventListener('click', function (e) {
          e.stopPropagation();
          pop.remove();
          mark('popup', 'أغلقت الإعلان المنبثق بأمان');
        });
        pop.addEventListener('click', function () {
          os.mistake();
          pop.remove();
          popupShown = false; /* سيعود عند زيارة الأخبار مجددًا */
          os.feed('ضغطت جسم الإعلان فنقلك لصفحة مشبوهة — ارجع بزر «خلف» ثم أغلقه بـ✕', 'bad');
          navigate('prize');
        });
      }

      backBtn.addEventListener('click', function () {
        var t = activeTab();
        if (t.idx > 0) { t.idx -= 1; render(); mark('back', 'رجعت بزر «خلف» إلى الصفحة السابقة'); }
      });
      fwdBtn.addEventListener('click', function () {
        var t = activeTab();
        if (t.idx < t.history.length - 1) { t.idx += 1; render(); mark('fwd', 'تقدمت بزر «أمام»'); }
      });
      root.querySelector('[data-r=refresh]').addEventListener('click', function () {
        var t = activeTab();
        var key = t.history[t.idx];
        progEl.style.width = '40%';
        pageEl.innerHTML = '<div class="c8s-mut c8s-blink">جارٍ تحديث الصفحة...</div>';
        os.after(700, function () { render(); mark('refresh', 'حدّثت الصفحة فأعيد تحميلها من الخادم'); });
      });
      stopBtn.addEventListener('click', function () {
        var t = activeTab();
        if (t.history[t.idx] !== 'slow') { os.feed('لا تحميل جارٍ لإيقافه الآن', 'info'); return; }
        if (slowTimer) clearInterval(slowTimer);
        stopBtn.disabled = true;
        progEl.style.width = '0';
        pageEl.innerHTML = '<h3 style="margin:4px 0">أُوقف التحميل</h3>' +
          '<p>أوقفت تحميل الصفحة الثقيلة بنفسك قبل اكتمالها. ارجع بزر «خلف» أو اختر وجهة أخرى.</p>' +
          '<p><span class="c8s-link" data-go="home">عودة للرئيسية</span></p>';
        bindLinks();
        mark('stop', 'أوقفت تحميل الصفحة البطيئة بزر «إيقاف»');
      });
      root.querySelector('[data-r=go]').addEventListener('click', function () {
        var a = addrEl.value.trim().toLowerCase();
        var match = Object.keys(PAGES).filter(function (k) { return PAGES[k].addr === a; })[0];
        if (match) { navigate(match); }
        else if (a.indexOf('news') !== -1) navigate('news');
        else if (a.indexOf('library') !== -1) navigate('library');
        else if (a.indexOf('weather') !== -1) navigate('weather');
        else if (a.indexOf('gallery') !== -1) navigate('slow');
        else if (a.indexOf('school') !== -1) navigate('home');
        else {
          os.mistake(); shake(addrEl);
          pageEl.innerHTML = '<div class="c8s-row">' + ic(os, 'alert', true) +
            '<div><b>تعذّر العثور على الموقع</b><div class="c8s-mut">تحقق من العنوان، أو ارجع بزر «خلف».</div></div></div>';
          os.feed('عنوان غير معروف — جرّب الروابط في الصفحة الرئيسية', 'bad');
        }
      });
      addrEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') root.querySelector('[data-r=go]').click();
      });

      newTab('home');
      os.feed('متصفح مفتوح على موقع المدرسة — تنقّل بالروابط واستكشف أدواته', 'info');
    }
  });
})();

/* ===== سيناريوهات الدروس 9-15 ===== */
/* حاسوب ثامن — محاكاة حية، الدروس 9–15
   بيئات يتعامل معها الطالب بنفسه: نقر، نقرتان، زر أيمن، سحب، كتابة.
   يعتمد على API المحرك فقط: Computer8Live.register + os.*                        */
(function () {
  'use strict';

  /* ---------- أدوات مشتركة ---------- */
  var styled = false;
  function injectStyle() {
    if (styled) return; styled = true;
    var s = document.createElement('style');
    s.textContent = [
      '.c8l{direction:rtl;font-family:inherit;color:#1c2b3a;font-size:15px;line-height:1.55}',
      '.c8l *{box-sizing:border-box}',
      '.c8l svg{width:20px;height:20px;vertical-align:-4px;flex:none}',
      '.c8l .bar{display:flex;gap:6px;align-items:center;background:#eef3f7;border:1px solid #d4dee6;border-radius:12px;padding:7px 9px;margin-bottom:10px;flex-wrap:wrap}',
      '.c8l .addr{flex:1;min-width:150px;display:flex;align-items:center;gap:2px;background:#fff;border:2px solid #b9c9d6;border-radius:20px;padding:5px 12px;direction:ltr;text-align:left}',
      '.c8l .addr input{flex:1;border:0;outline:0;font-size:15px;direction:ltr;text-align:left;background:transparent;min-width:60px}',
      '.c8l .seg{cursor:pointer;border-radius:6px;padding:1px 3px;font-size:14px;white-space:nowrap}',
      '.c8l .seg:hover,.c8l .seg.on{background:#ffe9a8}',
      '.c8l button{cursor:pointer;border:1px solid #b9c9d6;background:#fff;border-radius:10px;padding:7px 13px;font-size:14px;font-family:inherit;color:#1c2b3a}',
      '.c8l button:hover{background:#eef6ff}',
      '.c8l button.pri{background:#1473c8;border-color:#1473c8;color:#fff;font-weight:700}',
      '.c8l button.pri:hover{background:#0f63ad}',
      '.c8l button.danger{background:#c0392b;border-color:#c0392b;color:#fff;font-weight:700}',
      '.c8l button.ghost{border-color:transparent;background:transparent;padding:5px 7px}',
      '.c8l button:disabled{opacity:.45;cursor:default}',
      '.c8l input[type=text],.c8l input[type=tel],.c8l textarea,.c8l select{border:2px solid #b9c9d6;border-radius:10px;padding:8px 11px;font-size:15px;font-family:inherit;background:#fff;width:100%}',
      '.c8l input.bad{border-color:#c0392b;background:#fdf0ef}',
      '.c8l .card{background:#fff;border:1px solid #d4dee6;border-radius:14px;padding:13px;margin-bottom:10px}',
      '.c8l .note{background:#fff8dc;border:1px dashed #d9b93a;border-radius:12px;padding:10px 13px;margin-bottom:10px}',
      '.c8l .hint{background:#eaf4ff;border:1px solid #bcd8f5;border-radius:12px;padding:10px 13px;margin-bottom:10px}',
      '.c8l .err{background:#fdf0ef;border:1px solid #efb3ad;border-radius:12px;padding:12px 14px;margin-bottom:10px}',
      '.c8l .ok{background:#eafaf0;border:1px solid #a9dfc0;border-radius:12px;padding:10px 13px;margin-bottom:10px}',
      '.c8l .muted{color:#61788c;font-size:13px}',
      '.c8l .ltr{direction:ltr;text-align:left;unicode-bidi:embed}',
      '.c8l .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
      '.c8l .grow{flex:1;min-width:0}',
      '.c8l .tasks{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}',
      '.c8l .task{font-size:12.5px;border:1px solid #d4dee6;background:#f4f8fb;border-radius:20px;padding:3px 10px;color:#61788c}',
      '.c8l .task.done{background:#eafaf0;border-color:#a9dfc0;color:#176b3a;font-weight:700}',
      '.c8l .prog{height:12px;background:#e3ebf1;border-radius:8px;overflow:hidden;margin:7px 0}',
      '.c8l .prog>i{display:block;height:100%;width:0;background:#2e9e5b;border-radius:8px;transition:width .35s}',
      '.c8l .grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}',
      '.c8l .price{font-weight:800;color:#1473c8}',
      '.c8l .shake{animation:c8lshake .45s}',
      '@keyframes c8lshake{0%,100%{transform:translateX(0)}25%{transform:translateX(6px)}75%{transform:translateX(-6px)}}',
      '.c8l .zone{border:2px dashed #9db8cc;border-radius:14px;padding:10px;min-height:92px;background:#f7fbfd}',
      '.c8l .zone.over{border-color:#1473c8;background:#eaf4ff}',
      '.c8l .draggable{cursor:grab;touch-action:none;user-select:none}',
      '.c8l .link{color:#1558a6;cursor:pointer;text-decoration:none;font-weight:700}',
      '.c8l .link:hover{text-decoration:underline}',
      '.c8l .url{color:#1e7d46;font-size:13px;direction:ltr;text-align:right}',
      '.c8l table{width:100%;border-collapse:collapse;font-size:14px}',
      '.c8l td,.c8l th{border:1px solid #d4dee6;padding:7px 9px;text-align:right}',
      '.c8l .sheet{background:#fff;border:1px solid #c8d4de;border-radius:6px;box-shadow:0 6px 22px rgba(20,40,60,.22);padding:20px 18px;margin:10px 4px}',
      '.c8l .badge{display:inline-block;font-size:11.5px;font-weight:800;border-radius:6px;padding:1px 7px;background:#f5c542;color:#5b4300}',
      '.c8l .badge.red{background:#c0392b;color:#fff}',
      '.c8l .badge.green{background:#2e9e5b;color:#fff}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function el(os, html) { return os.el(html); }
  function root(os, html) { injectStyle(); var d = el(os, '<div class="c8l">' + (html || '') + '</div>'); return d; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* قائمة مهام حية داخل البيئة (ليست خطوات: أي ترتيب يمشي) */
  function taskBar(os, items) {
    var box = el(os, '<div class="tasks"></div>');
    var chips = {};
    items.forEach(function (it) {
      var c = el(os, '<span class="task">○ ' + esc(it[1]) + '</span>');
      chips[it[0]] = { el: c, label: it[1], done: false };
      box.appendChild(c);
    });
    return {
      el: box,
      mark: function (id) {
        var c = chips[id]; if (!c || c.done) return false;
        c.done = true; c.el.className = 'task done'; c.el.textContent = '✓ ' + c.label;
        return true;
      },
      isDone: function (id) { return !!(chips[id] && chips[id].done); },
      all: function () { return Object.keys(chips).every(function (k) { return chips[k].done; }); },
      missing: function () {
        return Object.keys(chips).filter(function (k) { return !chips[k].done; })
          .map(function (k) { return chips[k].label; });
      }
    };
  }
  function goalFrom(os, tasks, prefix) {
    var m = tasks.missing();
    os.goal(m.length ? prefix + ' — باقي: ' + m.join('، ') : prefix + ' — اكتمل كل شيء ✓');
  }
  function progress(os, onTick, onEnd, stepMs, stepPct) {
    var pct = 0, stopped = false;
    (function tick() {
      if (stopped) return;
      pct = Math.min(100, pct + (stepPct || 9));
      onTick(pct);
      if (pct >= 100) { onEnd(); return; }
      os.after(stepMs || 260, tick);
    })();
    return { stop: function () { stopped = true; }, pct: function () { return pct; },
             resume: function () { if (stopped) { stopped = false; (function t() {
               if (stopped) return; pct = Math.min(100, pct + (stepPct || 9)); onTick(pct);
               if (pct >= 100) { onEnd(); return; } os.after(stepMs || 260, t); })(); } } };
  }

  /* ================================================================
     9 — عناوين الإنترنت (url)
     يكتب العنوان بنفسه، يغلط في النطاق فيرى خطأ DNS حيًا ويصححه،
     يضغط أجزاء العنوان في شريط العنوان، ويصل برقم IP أيضًا.
     ================================================================ */
  Computer8Live.register('url', {
    title: 'عناوين الإنترنت', term: 2,
    goal: 'اكتب عنوان موقع المدرسة بنفسك ووصل إليه، وافهم أجزاء العنوان، وجرّب الوصول برقم IP',
    start: function (os) {
      os.setNet('on');
      var body = os.window('browser9', 'المتصفح', 'globe');
      var wrap = root(os);
      body.appendChild(wrap);

      var tasks = taskBar(os, [
        ['visit', 'الوصول للموقع بكتابة عنوانه'],
        ['fix', 'إصلاح عنوان خاطئ بعد خطأ DNS'],
        ['parts', 'فحص أجزاء العنوان الثلاثة'],
        ['ip', 'الوصول للموقع برقم IP']
      ]);
      var note = el(os,
        '<div class="note"><b>ورقة على مكتبك</b> ' + os.icon('pin') +
        '<br>موقع المدرسة: <span class="ltr"><b>www.alnoor-school.ly/lessons/computer</b></span>' +
        '<br>زميلك كتبها في ورقته هكذا: <span class="ltr"><b>www.alnoor-schol.ly</b></span> وقال إنها لا تفتح.' +
        '<br>رقم IP لخادم المدرسة: <span class="ltr"><b>185.14.20.7</b></span></div>');
      wrap.appendChild(note); wrap.appendChild(tasks.el);

      var bar = el(os, '<div class="bar"></div>');
      var backB = el(os, '<button class="ghost" title="رجوع">' + os.icon('back') + '</button>');
      var refB = el(os, '<button class="ghost" title="تحديث">' + os.icon('refresh') + '</button>');
      var addr = el(os, '<div class="addr">' + os.icon('lock') + '</div>');
      var input = el(os, '<input type="text" placeholder="اكتب عنوان الموقع هنا ثم Enter" autocomplete="off">');
      addr.appendChild(input);
      var goB = el(os, '<button class="pri">اذهب</button>');
      bar.appendChild(backB); bar.appendChild(refB); bar.appendChild(addr); bar.appendChild(goB);
      wrap.appendChild(bar);

      var page = el(os, '<div></div>'); wrap.appendChild(page);
      var inspector = el(os, '<div></div>'); wrap.appendChild(inspector);

      var history = [], current = '', hadDnsError = false;
      var seenParts = { proto: false, domain: false, path: false };

      function showBlank() {
        page.innerHTML = '<div class="card" style="text-align:center;padding:34px 14px">' +
          os.icon('globe') + '<p class="muted">صفحة فارغة. اكتب عنوانًا في الشريط بالأعلى واضغط «اذهب» أو Enter.</p></div>';
        inspector.innerHTML = '';
      }
      function schoolPage(viaIp) {
        page.innerHTML =
          '<div class="card"><div class="row">' + os.icon('school') +
          '<b style="font-size:19px">مدرسة النور — دروس الحاسوب</b></div>' +
          '<p>أهلًا بك في صفحة دروس الحاسوب للصف الثامن. هنا تجد الدروس والواجبات ومواعيد الحصص.</p>' +
          (viaIp ? '<div class="ok">وصلت لنفس الموقع برقم <span class="ltr">IP</span> مباشرة، من غير ما تكتب اسمه. ' +
                   'الاسم أسهل على الإنسان، والرقم هو عنوان الخادم الحقيقي الذي يترجم الاسم إليه نظام <span class="ltr">DNS</span>.</div>' : '') +
          '<div class="row"><span class="badge green">درس اليوم: عناوين الإنترنت</span>' +
          '<span class="muted">آخر تحديث: اليوم صباحًا</span></div></div>';
      }
      function dnsPage(host) {
        page.innerHTML =
          '<div class="err"><div class="row">' + os.icon('alert') +
          '<b style="font-size:17px">لا يمكن الوصول إلى هذا الموقع</b></div>' +
          '<p>تعذّر العثور على عنوان <span class="ltr"><b>' + esc(host) + '</b></span> في نظام أسماء النطاقات ' +
          '<span class="ltr">(DNS)</span>.</p>' +
          '<p class="muted">جرّب: التأكد من إملاء العنوان حرفًا حرفًا، فحرف واحد ناقص في النطاق يعني موقعًا غير موجود.</p>' +
          '<span class="ltr muted">ERR_NAME_NOT_RESOLVED</span></div>';
      }
      function otherPage(host) {
        page.innerHTML = '<div class="card"><div class="row">' + os.icon('globe') +
          '<b style="font-size:18px">' + esc(host) + '</b></div>' +
          '<p>وصلت إلى هذا الموقع، لكنه ليس موقع المدرسة المطلوب. ارجع واكتب عنوان المدرسة من الورقة.</p></div>';
      }

      /* شريط عنوان بأجزاء قابلة للضغط بعد نجاح الوصول */
      function segmented(proto, domain, path) {
        addr.innerHTML = os.icon('lock');
        var parts = [
          ['proto', proto + '://', 'البروتوكول',
           '«' + proto + '» هو البروتوكول: لغة الاتفاق بين متصفحك والخادم. حرف s يعني اتصالًا مشفرًا وآمنًا، والقفل بجانبه علامته.'],
          ['domain', domain, 'اسم النطاق (الدومين)',
           '«' + domain + '» اسم النطاق: اسم الموقع الذي يترجمه نظام DNS إلى رقم IP للخادم. آخره ‎.ly‎ يعني أن النطاق مسجل في ليبيا.'],
          ['path', path || '/', 'المسار',
           '«' + (path || '/') + '» المسار: مكان الصفحة داخل الموقع نفسه، مثل اسم الغرفة داخل مبنى المدرسة.']
        ];
        parts.forEach(function (p) {
          var seg = el(os, '<span class="seg" title="اضغط لتعرف هذا الجزء">' + esc(p[1]) + '</span>');
          seg.onclick = function () {
            addr.querySelectorAll('.seg').forEach(function (x) { x.classList.remove('on'); });
            seg.classList.add('on');
            inspector.innerHTML = '<div class="hint"><b>' + p[2] + '</b><br>' + p[3] + '</div>';
            seenParts[p[0]] = true;
            if (seenParts.proto && seenParts.domain && seenParts.path && tasks.mark('parts'))
              os.feed('فحصت أجزاء العنوان الثلاثة: بروتوكول، نطاق، مسار', 'ok');
            goalFrom(os, tasks, 'عناوين الإنترنت');
            maybeDone();
          };
          addr.appendChild(seg);
        });
        var edit = el(os, '<button class="ghost" title="كتابة عنوان جديد">' + os.icon('search') + '</button>');
        edit.onclick = function () { showInput(current); };
        addr.appendChild(edit);
      }
      function showInput(value) {
        addr.innerHTML = os.icon('lock');
        input = el(os, '<input type="text" placeholder="اكتب عنوان الموقع هنا ثم Enter" autocomplete="off">');
        input.value = value || '';
        input.onkeydown = function (e) { if (e.key === 'Enter') navigate(input.value); };
        addr.appendChild(input); input.focus();
      }
      function maybeDone() {
        if (tasks.all()) {
          os.goal('وصلت للموقع بالاسم وبالرقم، وأصلحت خطأ DNS، وتعرف كل جزء في العنوان ✓');
          os.done();
        }
      }
      function navigate(raw) {
        var v = String(raw || '').trim().toLowerCase().replace(/\s+/g, '');
        if (!v) { os.feed('الشريط فارغ — اكتب عنوانًا أولًا', 'warn'); return; }
        var proto = 'https';
        if (v.indexOf('http://') === 0) { proto = 'http'; v = v.slice(7); }
        else if (v.indexOf('https://') === 0) v = v.slice(8);
        var slash = v.indexOf('/');
        var host = slash >= 0 ? v.slice(0, slash) : v;
        var path = slash >= 0 ? v.slice(slash) : '';
        if (current && current !== v) history.push(current);
        current = v;
        page.innerHTML = '<div class="card muted">' + os.icon('refresh') + ' جارٍ الاتصال بـ <span class="ltr">' + esc(host) + '</span> …</div>';
        inspector.innerHTML = '';
        os.after(650, function () {
          var isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
          if (isIp) {
            if (host === '185.14.20.7') {
              schoolPage(true); segmented(proto, host, path || '/');
              if (tasks.mark('ip')) os.toast('وصلت برقم IP', 'نفس موقع المدرسة، من غير اسم النطاق.', 'ok');
              os.feed('اتصال مباشر بالخادم 185.14.20.7', 'ok');
            } else {
              dnsPage(host); showInput(v); os.mistake();
              os.feed('لا يوجد خادم بهذا الرقم — راجع الرقم من الورقة', 'err');
            }
          } else if (host === 'www.alnoor-school.ly' || host === 'alnoor-school.ly') {
            schoolPage(false);
            segmented(proto, host, path || '/lessons/computer');
            if (tasks.mark('visit')) os.feed('وصلت لموقع المدرسة بكتابة عنوانه بنفسك', 'ok');
            if (hadDnsError && tasks.mark('fix')) {
              os.toast('أصلحت العنوان', 'كان حرف ناقص في النطاق، وDNS لا يعرف إلا الاسم الصحيح تمامًا.', 'ok');
            }
            if (!tasks.isDone('parts'))
              inspector.innerHTML = '<div class="hint">اضغط على كل جزء من العنوان في الشريط بالأعلى: ' +
                '<span class="ltr">https://</span> ثم النطاق ثم المسار، لترى معنى كل جزء.</div>';
          } else if (host.indexOf('.') < 0 || /schol\.ly$|alnoor/.test(host) || !/\.[a-z]{2,}$/.test(host)) {
            /* خطأ إملائي في النطاق: DNS حي */
            hadDnsError = true;
            dnsPage(host); showInput(v); os.mistake();
            os.toast('خطأ DNS', 'النطاق «' + host + '» غير موجود. قارنه بالورقة حرفًا حرفًا وصحّحه في الشريط.', 'err');
            os.feed('ERR_NAME_NOT_RESOLVED — ' + host, 'err');
          } else {
            otherPage(host); segmented(proto, host, path || '/');
            os.feed('هذا موقع آخر — المطلوب موقع المدرسة', 'warn');
          }
          goalFrom(os, tasks, 'عناوين الإنترنت');
          maybeDone();
        });
      }
      goB.onclick = function () {
        var inp = addr.querySelector('input');
        if (inp) navigate(inp.value);
        else os.feed('اضغط أيقونة البحث في الشريط لكتابة عنوان جديد', 'warn');
      };
      input.onkeydown = function (e) { if (e.key === 'Enter') navigate(input.value); };
      backB.onclick = function () {
        var prev = history.pop();
        if (prev) navigate(prev); else os.feed('لا توجد صفحة سابقة', 'warn');
      };
      refB.onclick = function () { if (current) navigate(current); };
      showBlank();
      goalFrom(os, tasks, 'عناوين الإنترنت');
      os.feed('المتصفح جاهز — العناوين على الورقة، والكتابة عليك', 'info');
    }
  });

  /* ================================================================
     10 — تصفح الإنترنت (surf)
     بحث بكلمات مفتاحية، إعلان مضلل يودّي لصفحة بيع فيرجع،
     يفتح النتيجة الصحيحة ويعيّنها رئيسية ويضيفها للمفضلة.
     ================================================================ */
  Computer8Live.register('surf', {
    title: 'تصفح الإنترنت', term: 2,
    goal: 'ابحث عن شرح «التمثيل الضوئي» لواجب العلوم، وافتح النتيجة الصحيحة، واجعلها صفحتك الرئيسية وفي المفضلة',
    start: function (os) {
      os.setNet('on');
      var body = os.window('browser10', 'المتصفح — محرك بحث', 'search');
      var wrap = root(os); body.appendChild(wrap);

      var tasks = taskBar(os, [
        ['search', 'بحث بكلمات مفتاحية دقيقة'],
        ['open', 'فتح النتيجة الصحيحة'],
        ['home', 'تعيينها صفحة رئيسية'],
        ['fav', 'إضافتها للمفضلة']
      ]);
      wrap.appendChild(el(os, '<div class="note">' + os.icon('book') +
        ' <b>واجب العلوم:</b> ابحث عن شرح لعملية <b>التمثيل الضوئي</b> في النبات، ' +
        'واحفظ الصفحة الجيدة لترجع لها بسرعة كل مرة.</div>'));
      wrap.appendChild(tasks.el);

      var bar = el(os, '<div class="bar"></div>');
      var backB = el(os, '<button class="ghost" title="رجوع">' + os.icon('back') + '</button>');
      var homeB = el(os, '<button class="ghost" title="الصفحة الرئيسية">' + os.icon('home') + '</button>');
      var addr = el(os, '<div class="addr">' + os.icon('lock') +
        '<span class="seg ltr" style="cursor:default">search.example.ly</span></div>');
      var favB = el(os, '<button class="ghost" title="إضافة للمفضلة">' + os.icon('star') + '</button>');
      bar.appendChild(backB); bar.appendChild(homeB); bar.appendChild(addr); bar.appendChild(favB);
      wrap.appendChild(bar);
      var page = el(os, '<div></div>'); wrap.appendChild(page);

      var state = { view: 'search', query: '', homepage: '', favorites: [], visitedAd: false };
      var ARTICLE_URL = 'encyclopedia.example.ly/photosynthesis';

      function setAddr(text, locked) {
        addr.innerHTML = os.icon(locked === false ? 'unlock' : 'lock') +
          '<span class="seg ltr" style="cursor:default">' + esc(text) + '</span>';
      }
      function maybeDone() {
        if (tasks.all()) {
          os.goal('بحثت بدقة، وتفاديت الإعلان، وحفظت الصفحة رئيسيةً وفي المفضلة ✓');
          os.done();
        }
      }
      function showSearch(prefill) {
        state.view = 'search'; setAddr('search.example.ly');
        page.innerHTML = '';
        var card = el(os, '<div class="card" style="text-align:center;padding:22px 14px">' +
          '<div style="font-size:26px;font-weight:800">محرك بحث <span style="color:#1473c8">نور</span></div>' +
          '<p class="muted">اكتب كلمات مفتاحية تصف ما تبحث عنه بالضبط</p></div>');
        var row = el(os, '<div class="row"></div>');
        var inp = el(os, '<input type="text" placeholder="مثال: شرح التمثيل الضوئي في النبات" style="flex:1">');
        inp.value = prefill || state.query || '';
        var btn = el(os, '<button class="pri">' + os.icon('search') + ' ابحث</button>');
        row.appendChild(inp); row.appendChild(btn); card.appendChild(row);
        page.appendChild(card);
        function go() { doSearch(inp.value); }
        btn.onclick = go;
        inp.onkeydown = function (e) { if (e.key === 'Enter') go(); };
        inp.focus();
      }
      function resultCard(o) {
        var c = el(os, '<div class="card" style="cursor:pointer"></div>');
        c.innerHTML = (o.ad ? '<span class="badge">إعلان</span> ' : '') +
          '<span class="link">' + esc(o.title) + '</span>' +
          '<div class="url">' + esc(o.url) + '</div><div class="muted">' + esc(o.snippet) + '</div>';
        c.onclick = o.fn;
        return c;
      }
      function doSearch(q) {
        q = String(q || '').trim();
        if (!q) { os.feed('اكتب كلمات البحث أولًا', 'warn'); return; }
        state.query = q; state.view = 'results';
        setAddr('search.example.ly/?q=' + q.replace(/\s+/g, '+'));
        page.innerHTML = '<div class="card muted">' + os.icon('refresh') + ' جارٍ البحث عن «' + esc(q) + '» …</div>';
        os.after(600, function () {
          var precise = /تمثيل|بناء ضوئي|ضوئي/.test(q);
          page.innerHTML = '';
          if (!precise) {
            page.appendChild(el(os, '<div class="err">' + os.icon('alert') +
              ' نتائج كثيرة جدًا ومختلطة (حوالي ٤٨ مليون نتيجة) لأن كلماتك عامة. ' +
              'جرّب كلمات أدق تصف الموضوع نفسه، مثل اسم العملية التي تبحث عنها.</div>'));
            os.mistake();
            os.feed('بحث عام جدًا — ضيّق الكلمات المفتاحية', 'warn');
            var again = el(os, '<button class="pri">عدّل كلمات البحث</button>');
            again.onclick = function () { showSearch(q); };
            page.appendChild(again);
            return;
          }
          if (tasks.mark('search')) os.feed('كلمات دقيقة = نتائج مفيدة في الأعلى', 'ok');
          page.appendChild(el(os, '<p class="muted">حوالي ١٢٬٤٠٠ نتيجة عن «' + esc(q) + '»</p>'));
          page.appendChild(resultCard({
            ad: true, title: 'مبروك! ربحت هاتفًا جديدًا — اضغط هنا قبل انتهاء العرض!!',
            url: 'win-prize-now.example.xyz/claim',
            snippet: 'أنت الزائر رقم مليون! ادفع رسوم الشحن فقط واستلم هاتفك اليوم…',
            fn: showAdPage
          }));
          page.appendChild(resultCard({
            title: 'التمثيل الضوئي في النبات — الموسوعة العلمية المدرسية',
            url: ARTICLE_URL,
            snippet: 'شرح مبسط: كيف يصنع النبات غذاءه من ضوء الشمس والماء وثاني أكسيد الكربون، مع معادلة العملية وأهميتها…',
            fn: showArticle
          }));
          page.appendChild(resultCard({
            title: 'منتدى الطلبة: حد يعرف التمثيل الضوئي؟؟',
            url: 'students-forum.example.ly/thread/881',
            snippet: 'سؤال من ٢٠١٩ بلا إجابة واضحة، وردود متضاربة…',
            fn: function () {
              state.view = 'forum'; setAddr('students-forum.example.ly/thread/881');
              page.innerHTML = '<div class="card"><b>منتدى الطلبة</b>' +
                '<p>«يا جماعة حد يشرح لي التمثيل الضوئي بسرعة؟»</p>' +
                '<p class="muted">رد: «مش متأكد، يمكن النبات يتنفس بس؟» — معلومة غير موثوقة.</p></div>';
              var b = el(os, '<button>رجوع للنتائج</button>');
              b.onclick = function () { doSearch(state.query); };
              page.appendChild(b);
              os.feed('منتدى بلا مصدر — لا تعتمد عليه في الواجب', 'warn');
            }
          }));
          goalFrom(os, tasks, 'تصفح الإنترنت'); maybeDone();
        });
      }
      function showAdPage() {
        state.view = 'ad'; state.visitedAd = true;
        setAddr('win-prize-now.example.xyz/claim', false);
        os.mistake();
        page.innerHTML =
          '<div class="err" style="text-align:center"><span class="badge red">صفحة بيع مضللة</span>' +
          '<h3 style="margin:8px 0">ادفع ٩٩ د.ل الآن واستلم هاتفك!</h3>' +
          '<p>لا توجد جائزة. هذا إعلان مدفوع ظهر أول النتائج ليجرّك للشراء، ' +
          'ولاحظ: لا قفل في شريط العنوان، والرابط غريب لا علاقة له ببحثك.</p></div>';
        var b = el(os, '<button class="pri">' + os.icon('back') + ' ارجع لنتائج البحث</button>');
        b.onclick = function () { doSearch(state.query); };
        page.appendChild(b);
        os.toast('وقعت في الإعلان', 'النتيجة الأولى ليست دائمًا الأفضل؛ كلمة «إعلان» تعني أنها مدفوعة. ارجع واختر النتيجة العلمية.', 'err');
        os.feed('صفحة بيع من إعلان مضلل — ارجع للنتائج', 'err');
      }
      function showArticle() {
        state.view = 'article'; setAddr(ARTICLE_URL);
        if (tasks.mark('open')) os.feed('فتحت النتيجة الصحيحة من مصدر علمي', 'ok');
        page.innerHTML =
          '<div class="card"><div class="row">' + os.icon('sun') +
          '<b style="font-size:19px">التمثيل الضوئي في النبات</b></div>' +
          '<p>يصنع النبات الأخضر غذاءه بنفسه: يأخذ ضوء الشمس والماء من التربة وثاني أكسيد الكربون من الهواء، ' +
          'فينتج السكر غذاءً له ويطلق الأكسجين الذي نتنفسه.</p>' +
          '<p class="muted">ماء + ثاني أكسيد الكربون + ضوء الشمس ← سكر + أكسجين</p></div>';
        var row = el(os, '<div class="row"></div>');
        var setHome = el(os, '<button>' + os.icon('home') + ' اجعلها صفحتي الرئيسية</button>');
        var addFav = el(os, '<button>' + os.icon('star') + ' أضف للمفضلة</button>');
        setHome.onclick = function () {
          state.homepage = ARTICLE_URL;
          if (tasks.mark('home')) os.toast('صارت صفحتك الرئيسية', 'كل ما تضغط زر البيت في المتصفح تفتح هذه الصفحة.', 'ok');
          os.feed('الصفحة الرئيسية الآن: ' + ARTICLE_URL, 'ok');
          goalFrom(os, tasks, 'تصفح الإنترنت'); maybeDone();
        };
        addFav.onclick = function () { addFavorite(); };
        row.appendChild(setHome); row.appendChild(addFav);
        page.appendChild(row);
        if (state.favorites.length)
          page.appendChild(el(os, '<p class="muted">' + os.icon('star') + ' في المفضلة: ' +
            state.favorites.map(esc).join('، ') + '</p>'));
        goalFrom(os, tasks, 'تصفح الإنترنت'); maybeDone();
      }
      function addFavorite() {
        if (state.view !== 'article') {
          os.feed('افتح الصفحة الصحيحة أولًا ثم أضفها للمفضلة', 'warn'); return;
        }
        if (state.favorites.indexOf(ARTICLE_URL) < 0) state.favorites.push(ARTICLE_URL);
        if (tasks.mark('fav')) os.toast('أُضيفت للمفضلة', 'النجمة تحفظ الصفحة لتصلها بضغطة واحدة دون بحث جديد.', 'ok');
        goalFrom(os, tasks, 'تصفح الإنترنت'); maybeDone();
      }
      favB.onclick = addFavorite;
      homeB.onclick = function () {
        if (state.homepage) { showArticle(); os.feed('زر البيت فتح صفحتك الرئيسية', 'ok'); }
        else { showSearch(); os.feed('لم تعيّن صفحة رئيسية بعد — يفتح زر البيت محرك البحث', 'info'); }
      };
      backB.onclick = function () {
        if (state.view === 'results' || state.view === 'search') showSearch(state.query);
        else doSearch(state.query || 'التمثيل الضوئي');
      };
      showSearch();
      goalFrom(os, tasks, 'تصفح الإنترنت');
    }
  });

  /* ================================================================
     11 — التعامل مع صفحات الإنترنت (pages)
     مقال حي: زر أيمن على صورة ونص، حفظ، نسخ، طباعة بمعاينة،
     مفضلة، تكبير/تصغير يغيّر الصفحة فعلًا، تنزيل بتقدم ظاهر.
     ================================================================ */
  Computer8Live.register('pages', {
    title: 'التعامل مع صفحات الإنترنت', term: 2,
    goal: 'تعامل مع صفحة المقال: احفظ صورتها، انسخ نصًا منها، اطبعها، كبّر خطها، نزّل ملفها، وأضفها للمفضلة',
    start: function (os) {
      os.setNet('on');
      var body = os.window('browser11', 'المتصفح — مقال', 'book');
      var wrap = root(os); body.appendChild(wrap);

      var tasks = taskBar(os, [
        ['saveImg', 'حفظ الصورة (زر أيمن)'],
        ['copy', 'نسخ نص (زر أيمن)'],
        ['print', 'طباعة بمعاينة'],
        ['zoom', 'تكبير أو تصغير الصفحة'],
        ['download', 'تنزيل ملف المقال'],
        ['fav', 'إضافة للمفضلة']
      ]);
      wrap.appendChild(tasks.el);

      var bar = el(os, '<div class="bar"></div>');
      bar.appendChild(el(os, '<div class="addr">' + os.icon('lock') +
        '<span class="seg ltr" style="cursor:default">encyclopedia.example.ly/libya-mountains</span></div>'));
      var zoomOut = el(os, '<button class="ghost" title="تصغير">' + os.icon('minus') + '</button>');
      var zoomLbl = el(os, '<span class="muted" style="min-width:44px;text-align:center">100٪</span>');
      var zoomIn = el(os, '<button class="ghost" title="تكبير">' + os.icon('plus') + '</button>');
      var favB = el(os, '<button class="ghost" title="المفضلة">' + os.icon('star') + '</button>');
      var printB = el(os, '<button class="ghost" title="طباعة">' + os.icon('printer') + '</button>');
      bar.appendChild(zoomOut); bar.appendChild(zoomLbl); bar.appendChild(zoomIn);
      bar.appendChild(favB); bar.appendChild(printB);
      wrap.appendChild(bar);

      var article = el(os, '<div class="card"></div>');
      var scale = 100;
      article.innerHTML =
        '<h2 style="margin:2px 0 8px">جبال ليبيا الخضراء</h2>' +
        '<p class="muted">مقال من الموسوعة المدرسية — اضغط بالزر الأيمن (أو ضغطة مطولة) على الصورة أو على أي فقرة.</p>';
      var fig = el(os,
        '<div style="border-radius:12px;overflow:hidden;border:1px solid #d4dee6;margin-bottom:10px;cursor:context-menu">' +
        '<div style="background:linear-gradient(#bfe3f7,#eaf7ff);padding:26px 10px;text-align:center">' +
        '<span style="color:#e8a812">' + os.icon('sun') + '</span>' +
        '<span style="color:#3d7a52;transform:scale(2.6);display:inline-block;margin:0 26px">' + os.icon('mountain') + '</span>' +
        '<span style="color:#3d7a52;transform:scale(1.8);display:inline-block">' + os.icon('mountain') + '</span></div>' +
        '<div class="muted" style="padding:7px 11px;background:#f7fbfd">الجبل الأخضر في شرق ليبيا — صورة المقال</div></div>');
      article.appendChild(fig);
      var p1 = el(os, '<p style="cursor:context-menu">يقع الجبل الأخضر في شمال شرق ليبيا، وهو من أكثر مناطق البلاد مطرًا وخضرة، ' +
        'وتكسوه غابات الصنوبر والعرعر، وفيه مدن تاريخية مثل شحات والبيضاء.</p>');
      var p2 = el(os, '<p style="cursor:context-menu">أما جبل نفوسة في الشمال الغربي فيشتهر بقراه القديمة وبيوتها المحفورة في الصخر، ' +
        'ويطل على سهل الجفارة وساحل البحر المتوسط.</p>');
      article.appendChild(p1); article.appendChild(p2);
      var dlRow = el(os, '<div class="row"></div>');
      var dlB = el(os, '<button class="pri">' + os.icon('download') + ' تنزيل المقال ملفًا (PDF)</button>');
      dlRow.appendChild(dlB); article.appendChild(dlRow);
      var dlBox = el(os, '<div></div>'); article.appendChild(dlBox);
      wrap.appendChild(article);
      var below = el(os, '<div></div>'); wrap.appendChild(below);

      function maybeDone() {
        if (tasks.all()) {
          os.goal('حفظت ونسخت وطبعت وكبّرت ونزّلت وأضفت للمفضلة — تتعامل مع الصفحة بثقة ✓');
          os.done();
        }
      }
      function refresh() { goalFrom(os, tasks, 'التعامل مع صفحات الإنترنت'); maybeDone(); }

      function doDownload(name, size, taskId, doneMsg) {
        dlBox.innerHTML = '<div class="hint">' + os.icon('download') + ' جارٍ تنزيل <b>' + esc(name) +
          '</b> (' + esc(size) + ')…<div class="prog"><i></i></div><span class="muted pct">0٪</span></div>';
        var fill = dlBox.querySelector('.prog>i'), pct = dlBox.querySelector('.pct');
        progress(os, function (p) {
          fill.style.width = p + '%'; pct.textContent = p + '٪';
        }, function () {
          dlBox.innerHTML = '<div class="ok">' + os.icon('check') + ' اكتمل تنزيل <b>' + esc(name) +
            '</b> وحُفظ في مجلد «التنزيلات». ' + esc(doneMsg || '') + '</div>';
          if (taskId) tasks.mark(taskId);
          os.feed('اكتمل التنزيل: ' + name, 'ok');
          refresh();
        }, 240, 11);
      }
      function copyText(text, what) {
        if (navigator.clipboard && navigator.clipboard.writeText)
          navigator.clipboard.writeText(text).catch(function () {});
        below.innerHTML = '<div class="ok">' + os.icon('copy') + ' نُسخ ' + what +
          ' إلى الحافظة. الصقه في دفترك بـ Ctrl+V:<br><span class="muted">«' +
          esc(text.slice(0, 90)) + '…»</span></div>';
        tasks.mark('copy'); os.feed('نُسخ النص إلى الحافظة', 'ok'); refresh();
      }
      function printPreview() {
        below.innerHTML = '';
        var box = el(os, '<div class="card"><div class="row"><b>معاينة قبل الطباعة</b>' +
          '<span class="grow"></span><span class="muted">طابعة: HP المدرسية — صفحة واحدة</span></div></div>');
        box.appendChild(el(os,
          '<div class="sheet"><h3 style="margin:0 0 6px">جبال ليبيا الخضراء</h3>' +
          '<p style="font-size:14px">يقع الجبل الأخضر في شمال شرق ليبيا، وهو من أكثر مناطق البلاد مطرًا وخضرة…</p>' +
          '<p style="font-size:14px">أما جبل نفوسة في الشمال الغربي فيشتهر بقراه القديمة…</p>' +
          '<p class="muted ltr" style="font-size:11px">encyclopedia.example.ly/libya-mountains</p></div>'));
        var row = el(os, '<div class="row"></div>');
        var go = el(os, '<button class="pri">' + os.icon('printer') + ' اطبع</button>');
        var cancel = el(os, '<button>إلغاء</button>');
        go.onclick = function () {
          below.innerHTML = '<div class="ok">' + os.icon('printer') +
            ' أُرسل المقال إلى الطابعة وخرجت الورقة. المعاينة قبل الطباعة توفّر الورق والحبر.</div>';
          tasks.mark('print'); os.feed('طُبع المقال بعد المعاينة', 'ok'); refresh();
        };
        cancel.onclick = function () { below.innerHTML = ''; os.feed('أُلغيت الطباعة — لم يخرج شيء', 'info'); };
        row.appendChild(go); row.appendChild(cancel); box.appendChild(row);
        below.appendChild(box);
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      os.context(fig, [
        { label: 'حفظ الصورة باسم…', icon: 'download', fn: function () {
            doDownload('الجبل-الأخضر.png', '٢٫٤ ميغابايت', 'saveImg', 'صارت الصورة عندك على الجهاز.');
            tasks.mark('saveImg'); refresh();
          } },
        { label: 'نسخ الصورة', icon: 'copy', fn: function () {
            below.innerHTML = '<div class="ok">' + os.icon('copy') + ' نُسخت الصورة إلى الحافظة، الصقها في عرضك.</div>';
            os.feed('نُسخت الصورة', 'ok');
          } },
        { label: 'فتح الصورة مكبرة', icon: 'eye', fn: function () {
            below.innerHTML = '<div class="card" style="text-align:center;background:linear-gradient(#bfe3f7,#eaf7ff);padding:44px 10px">' +
              '<span style="color:#3d7a52;transform:scale(4);display:inline-block">' + os.icon('mountain') + '</span>' +
              '<p class="muted">الصورة مكبرة — اضغط بالزر الأيمن عليها لحفظها بهذا الحجم</p></div>';
          } }
      ]);
      [p1, p2].forEach(function (p) {
        os.context(p, [
          { label: 'نسخ', icon: 'copy', fn: function () { copyText(p.textContent, 'النص'); } },
          { label: 'تحديد الكل', icon: 'check', fn: function () {
              p.style.background = '#cfe6ff';
              os.feed('حُدّدت الفقرة — الآن انسخها بالزر الأيمن', 'info');
            } },
          { label: 'طباعة…', icon: 'printer', fn: printPreview },
          { label: 'إضافة الصفحة للمفضلة', icon: 'star', fn: addFav }
        ]);
      });
      os.context(article, [
        { label: 'حفظ الصفحة', icon: 'download', fn: function () { doDownload('جبال-ليبيا.html', '١٨٠ كيلوبايت', null, ''); } },
        { label: 'طباعة…', icon: 'printer', fn: printPreview },
        { label: 'إضافة للمفضلة', icon: 'star', fn: addFav }
      ]);
      function addFav() {
        if (tasks.mark('fav')) os.toast('في المفضلة', 'صفحة «جبال ليبيا الخضراء» محفوظة عندك الآن.', 'ok');
        refresh();
      }
      favB.onclick = addFav;
      printB.onclick = printPreview;
      dlB.onclick = function () { doDownload('جبال-ليبيا-الخضراء.pdf', '١٫١ ميغابايت', 'download', ''); };
      function setZoom(d) {
        scale = Math.max(60, Math.min(200, scale + d));
        article.style.fontSize = (15 * scale / 100) + 'px';
        zoomLbl.textContent = scale + '٪';
        if (scale !== 100 && tasks.mark('zoom'))
          os.feed('تغيّر حجم الصفحة فعلًا إلى ' + scale + '٪ — كبّر للقراءة وصغّر لترى أكثر', 'ok');
        refresh();
      }
      zoomIn.onclick = function () { setZoom(25); };
      zoomOut.onclick = function () { setZoom(-25); };
      goalFrom(os, tasks, 'التعامل مع صفحات الإنترنت');
      os.feed('المقال مفتوح — جرّب الزر الأيمن على الصورة والنص', 'info');
    }
  });

  /* ================================================================
     12 — خدمات الإنترنت (services)
     سطح مكتب خدمات: بريد يرسل ويصله رد، بحث، خرائط، تعليم يسلّم
     واجبًا، سحابة يرفع ملفًا بالسحب وينقطع الاتصال فيستأنف.
     ================================================================ */
  Computer8Live.register('services', {
    title: 'خدمات الإنترنت', term: 2,
    goal: 'استعمل خدمات الإنترنت الخمس من سطح المكتب: بريد، بحث، خرائط، تعليم، وسحابة',
    start: function (os) {
      os.setNet('on');
      var tasks = taskBar(os, [
        ['mail', 'إرسال بريد واستلام الرد'],
        ['search', 'البحث عن معلومة'],
        ['maps', 'تحديد موقع على الخريطة'],
        ['edu', 'تسليم الواجب'],
        ['cloud', 'رفع ملف إلى السحابة']
      ]);
      var hub = os.window('services12', 'خدمات الإنترنت', 'globe');
      var hw = root(os); hub.appendChild(hw);
      hw.appendChild(el(os, '<div class="note">يومك مليان مهام، وكلها تتم من هنا: راسل أستاذك، ' +
        'ابحث عن معلومة، حدّد موقع المكتبة، سلّم واجبك، واحفظ ملفك في السحابة. ' +
        'افتح كل خدمة من أيقونتها على سطح المكتب.</div>'));
      hw.appendChild(tasks.el);
      var log = el(os, '<div></div>'); hw.appendChild(log);
      function refresh() {
        goalFrom(os, tasks, 'خدمات الإنترنت');
        if (tasks.all()) {
          os.goal('استعملت الخدمات الخمس كلها بنفسك ✓');
          log.innerHTML = '<div class="ok">' + os.icon('check') +
            ' أنجزت مهام اليوم كلها بخدمات الإنترنت: بريد وبحث وخرائط وتعليم وسحابة.</div>';
          os.done();
        }
      }
      goalFrom(os, tasks, 'خدمات الإنترنت');

      /* ---- البريد ---- */
      os.desktopIcon('mail12', 'البريد', 'mail', function () {
        var b = os.window('mail12w', 'البريد الإلكتروني', 'mail');
        var w = root(os); b.appendChild(w);
        var inbox = el(os, '<div class="card"><b>الوارد</b><div class="muted">لا رسائل جديدة بعد.</div></div>');
        w.appendChild(inbox);
        var form = el(os, '<div class="card"><b>رسالة جديدة</b></div>');
        var to = el(os, '<input type="text" class="ltr" value="teacher@alnoor-school.ly" style="margin:8px 0">');
        var subj = el(os, '<input type="text" placeholder="الموضوع: سؤال عن درس الحاسوب" style="margin-bottom:8px">');
        var msg = el(os, '<textarea rows="3" placeholder="اكتب رسالتك للأستاذ هنا…"></textarea>');
        var send = el(os, '<button class="pri" style="margin-top:9px">' + os.icon('send') + ' إرسال</button>');
        form.appendChild(to); form.appendChild(subj); form.appendChild(msg); form.appendChild(send);
        w.appendChild(form);
        send.onclick = function () {
          if (!msg.value.trim()) { msg.className = 'bad'; os.feed('اكتب نص الرسالة قبل الإرسال', 'warn'); return; }
          msg.className = ''; send.disabled = true; send.textContent = 'جارٍ الإرسال…';
          os.after(900, function () {
            send.textContent = 'أُرسلت ✓';
            os.feed('أُرسل بريدك إلى الأستاذ', 'ok');
            os.after(2600, function () {
              inbox.innerHTML = '<div class="row">' + os.icon('mail') +
                '<b>رد من الأستاذ</b><span class="badge green">جديد</span></div>' +
                '<p>أهلًا بك، وصلتني رسالتك. أحسنت، واصل التدرب على خدمات الإنترنت، ' +
                'وسنراجع الدرس معًا في الحصة القادمة.</p>';
              os.toast('وصلتك رسالة', 'ردّ الأستاذ على بريدك — افتح البريد لقراءته.', 'ok', function () {
                os.feed('قرأت رد الأستاذ', 'ok');
              });
              tasks.mark('mail'); refresh();
            });
          });
        };
      });

      /* ---- البحث ---- */
      os.desktopIcon('search12', 'البحث', 'search', function () {
        var b = os.window('search12w', 'محرك البحث', 'search');
        var w = root(os); b.appendChild(w);
        var row = el(os, '<div class="row"></div>');
        var inp = el(os, '<input type="text" placeholder="عن ماذا تبحث؟ مثال: عاصمة ليبيا" style="flex:1">');
        var btn = el(os, '<button class="pri">' + os.icon('search') + ' ابحث</button>');
        row.appendChild(inp); row.appendChild(btn); w.appendChild(row);
        var out = el(os, '<div style="margin-top:10px"></div>'); w.appendChild(out);
        function go() {
          var q = inp.value.trim();
          if (!q) { os.feed('اكتب ما تبحث عنه', 'warn'); return; }
          out.innerHTML = '<div class="card muted">جارٍ البحث…</div>';
          os.after(650, function () {
            out.innerHTML = '<div class="card"><span class="link">نتائج عن «' + esc(q) + '»</span>' +
              '<div class="url">encyclopedia.example.ly</div>' +
              '<p class="muted">وجدت معلومة موثوقة عن بحثك من الموسوعة المدرسية، مع مصادرها وتاريخ تحديثها.</p></div>';
            if (tasks.mark('search')) os.feed('خدمة البحث أوصلتك للمعلومة في ثوانٍ', 'ok');
            refresh();
          });
        }
        btn.onclick = go;
        inp.onkeydown = function (e) { if (e.key === 'Enter') go(); };
      });

      /* ---- الخرائط ---- */
      os.desktopIcon('maps12', 'الخرائط', 'pin', function () {
        var b = os.window('maps12w', 'الخرائط', 'pin');
        var w = root(os); b.appendChild(w);
        w.appendChild(el(os, '<div class="hint">تريد الذهاب إلى <b>المكتبة العامة</b> بعد المدرسة. ' +
          'اضغط على علامة المكتبة في الخريطة لتحديد موقعها وطريقها.</div>'));
        var map = el(os,
          '<div style="position:relative;height:270px;border-radius:14px;overflow:hidden;border:1px solid #c8d4de;' +
          'background:linear-gradient(#e8f3e2,#e8f3e2)">' +
          '<div style="position:absolute;left:0;right:0;top:118px;height:26px;background:#fff;border-top:2px solid #d8c98a;border-bottom:2px solid #d8c98a"></div>' +
          '<div style="position:absolute;top:0;bottom:0;left:150px;width:24px;background:#fff;border-left:2px solid #d8c98a;border-right:2px solid #d8c98a"></div>' +
          '<div style="position:absolute;left:0;right:0;bottom:0;height:44px;background:#bfe3f7"></div>' +
          '<span class="muted" style="position:absolute;bottom:12px;right:12px">البحر</span>' +
          '<span class="muted" style="position:absolute;top:8px;right:12px">شارع المدرسة</span></div>');
        w.appendChild(map);
        var info = el(os, '<div style="margin-top:10px"></div>'); w.appendChild(info);
        function pin(x, y, icon, label, fn) {
          var p = el(os, '<button class="ghost" style="position:absolute;left:' + x + 'px;top:' + y +
            'px;text-align:center;background:rgba(255,255,255,.9);border-radius:12px;padding:4px 8px">' +
            os.icon(icon) + '<div style="font-size:12px;font-weight:700">' + label + '</div></button>');
          p.onclick = fn; map.appendChild(p); return p;
        }
        pin(28, 52, 'school', 'مدرستك', function () {
          info.innerHTML = '<div class="hint">هذه مدرستك — نقطة انطلاقك.</div>';
        });
        pin(238, 40, 'shop', 'السوق', function () {
          info.innerHTML = '<div class="hint">هذا السوق، ليس وجهتك اليوم.</div>';
        });
        pin(232, 168, 'book', 'المكتبة', function () {
          var route = el(os, '<div style="position:absolute;left:86px;top:128px;width:168px;border-top:4px dotted #1473c8"></div>' +
            '');
          map.appendChild(route);
          var route2 = el(os, '<div style="position:absolute;left:250px;top:128px;height:52px;border-left:4px dotted #1473c8"></div>');
          map.appendChild(route2);
          info.innerHTML = '<div class="ok">' + os.icon('pin') +
            ' <b>المكتبة العامة</b> — على بعد ٦٥٠ مترًا من المدرسة، مشيًا نحو ٨ دقائق. ' +
            'الطريق مرسوم بالنقاط الزرقاء على الخريطة.</div>';
          if (tasks.mark('maps')) os.feed('حددت موقع المكتبة وطريقها على الخريطة', 'ok');
          refresh();
        });
      });

      /* ---- التعليم ---- */
      os.desktopIcon('edu12', 'التعليم', 'book', function () {
        var b = os.window('edu12w', 'منصة التعليم', 'book');
        var w = root(os); b.appendChild(w);
        var card = el(os, '<div class="card"><div class="row">' + os.icon('book') +
          '<b>واجب الحاسوب — درس خدمات الإنترنت</b></div>' +
          '<p class="muted">المطلوب: ملخص من صفحة واحدة عن خدمات الإنترنت، يسلَّم اليوم قبل الساعة الثامنة مساءً.</p></div>');
        var fileRow = el(os, '<div class="row"><span class="badge green">ملفك جاهز</span>' +
          '<span>' + os.icon('file') + ' ملخص-خدمات-الإنترنت.pdf</span></div>');
        var submit = el(os, '<button class="pri" style="margin-top:10px">' + os.icon('upload') + ' تسليم الواجب</button>');
        var status = el(os, '<div style="margin-top:10px"></div>');
        card.appendChild(fileRow); card.appendChild(submit); card.appendChild(status);
        w.appendChild(card);
        submit.onclick = function () {
          submit.disabled = true; submit.textContent = 'جارٍ التسليم…';
          os.after(1100, function () {
            status.innerHTML = '<div class="ok">' + os.icon('check') +
              ' <b>سُلّم الواجب بنجاح</b> وسجّلت المنصة وقت التسليم. وصل تأكيد إلى بريدك أيضًا.</div>';
            submit.textContent = 'تم التسليم ✓';
            if (tasks.mark('edu')) os.feed('سلّمت واجبك عبر منصة التعليم', 'ok');
            refresh();
          });
        };
      });

      /* ---- السحابة: سحب ورفع، انقطاع قصير ثم استئناف ---- */
      os.desktopIcon('cloud12', 'السحابة', 'cloud', function () {
        var b = os.window('cloud12w', 'التخزين السحابي', 'cloud');
        var w = root(os); b.appendChild(w);
        w.appendChild(el(os, '<div class="hint">اسحب ملف مشروعك وأفلته داخل صندوق السحابة لحفظه هناك، ' +
          'فتصل إليه من أي جهاز.</div>'));
        var fileChip = el(os, '<div class="card draggable" style="text-align:center;font-weight:700">' +
          os.icon('file') + ' مشروع-الحاسوب.pptx <span class="muted">(٨ ميغابايت)</span>' +
          '<div class="muted">اسحبني إلى السحابة</div></div>');
        w.appendChild(fileChip);
        var zone = el(os, '<div class="zone" data-zone="cloud" style="text-align:center;padding:24px 10px">' +
          '<span style="color:#1473c8;transform:scale(1.7);display:inline-block">' + os.icon('cloud') + '</span>' +
          '<div><b>سحابتك</b></div><div class="muted">أفلت الملف هنا</div></div>');
        w.appendChild(zone);
        var status = el(os, '<div style="margin-top:10px"></div>'); w.appendChild(status);
        var uploading = false, interrupted = false;
        os.drag(fileChip, [zone], function (z) {
          var name = z && z.dataset ? z.dataset.zone : z;
          if (name !== 'cloud' || uploading) return;
          uploading = true;
          zone.appendChild(fileChip);
          fileChip.querySelector('.muted').textContent = 'جارٍ الرفع…';
          status.innerHTML = '<div class="hint">' + os.icon('upload') +
            ' جارٍ رفع المشروع إلى السحابة…<div class="prog"><i></i></div><span class="muted pct">0٪</span></div>';
          var fill = status.querySelector('.prog>i'), pct = status.querySelector('.pct');
          var ctl = progress(os, function (p) {
            fill.style.width = p + '%'; pct.textContent = p + '٪';
            if (p >= 45 && !interrupted) {
              interrupted = true; ctl.stop();
              os.setNet('off');
              status.innerHTML = '<div class="err">' + os.icon('alert') +
                ' <b>انقطع الاتصال بالإنترنت!</b> توقف الرفع عند ' + p + '٪. لا تقلق: ' +
                'الخدمة السحابية تحتفظ بما وصل، وستستأنف من حيث وقفت.</div>';
              os.toast('انقطع الإنترنت', 'توقف رفع الملف مؤقتًا — انتظر عودة الاتصال.', 'err');
              os.feed('انقطع الاتصال أثناء الرفع', 'err');
              os.after(3000, function () {
                os.setNet('on');
                os.toast('عاد الاتصال', 'يستأنف الرفع تلقائيًا من حيث توقف.', 'ok');
                status.innerHTML = '<div class="hint">' + os.icon('upload') +
                  ' عاد الاتصال — استئناف الرفع من ' + p + '٪…<div class="prog"><i style="width:' + p +
                  '%"></i></div><span class="muted pct">' + p + '٪</span></div>';
                fill = status.querySelector('.prog>i'); pct = status.querySelector('.pct');
                ctl.resume();
              });
            }
          }, function () {
            status.innerHTML = '<div class="ok">' + os.icon('cloud') +
              ' <b>حُفظ مشروعك في السحابة</b> رغم الانقطاع، لأن الرفع استؤنف ولم يبدأ من الصفر. ' +
              'تفتحه الآن من هاتفك أو حاسوب المدرسة بنفس حسابك.</div>';
            fileChip.querySelector('.muted').textContent = 'محفوظ في السحابة ✓';
            if (tasks.mark('cloud')) os.feed('رفعت ملفك إلى السحابة واستؤنف بعد الانقطاع', 'ok');
            refresh();
          }, 300, 8);
        });
      });
      os.feed('أيقونات الخدمات الخمس على سطح المكتب', 'info');
    }
  });

  /* ================================================================
     13 — التجارة الإلكترونية وتطبيقاتها (ecommerce)
     متجر حي: تصفح، مقارنة، سلة، دفع ببطاقة يكتبها، خطأ دفع يُرفض
     فيصححه، تأكيد طلب وإشعار شحن وتتبع.
     ================================================================ */
  Computer8Live.register('ecommerce', {
    title: 'التجارة الإلكترونية وتطبيقاتها', term: 2,
    goal: 'اشترِ سماعات من المتجر الإلكتروني: قارن بين نوعين، ضع اختيارك في السلة، وادفع وتتبّع طلبك',
    start: function (os) {
      os.setNet('on');
      var body = os.window('store13', 'متجر النور الإلكتروني', 'cart');
      var wrap = root(os); body.appendChild(wrap);

      var tasks = taskBar(os, [
        ['compare', 'مقارنة منتجين'],
        ['cart', 'وضع منتج في السلة'],
        ['pay', 'الدفع بالبطاقة'],
        ['track', 'تتبع الشحنة حتى الوصول']
      ]);
      wrap.appendChild(el(os, '<div class="note">' + os.icon('card') +
        ' <b>بطاقتك التجريبية:</b> <span class="ltr">4242 4242 4242 4242</span> — انتهاء ' +
        '<span class="ltr">12/28</span> — رمز الأمان <span class="ltr">123</span>. ' +
        'تريد سماعات جديدة، فتصفح وقارن قبل أن تشتري.</div>'));
      wrap.appendChild(tasks.el);

      var head = el(os, '<div class="bar"><b>' + os.icon('shop') + ' متجر النور</b>' +
        '<span class="grow"></span></div>');
      var cartBtn = el(os, '<button>' + os.icon('cart') + ' السلة (<span>0</span>)</button>');
      head.appendChild(cartBtn); wrap.appendChild(head);
      var main = el(os, '<div></div>'); wrap.appendChild(main);

      var products = [
        { id: 'h1', icon: 'headphones', name: 'سماعات صوت نقي', price: 145, stars: '★★★★☆',
          spec: 'سلكية، صوت واضح، ضمان سنة' },
        { id: 'h2', icon: 'headphones', name: 'سماعات لاسلكية برو', price: 230, stars: '★★★★★',
          spec: 'بلوتوث، بطارية ٣٠ ساعة، عزل ضوضاء، ضمان سنتان' },
        { id: 'bag', icon: 'bag', name: 'حقيبة مدرسية متينة', price: 85, stars: '★★★★☆',
          spec: 'قماش مقاوم للماء، جيوب كثيرة' },
        { id: 'book', icon: 'book', name: 'كتاب تمارين الحاسوب', price: 40, stars: '★★★★★',
          spec: 'تمارين محلولة للصف الثامن' }
      ];
      var cart = {}, comparing = [], orderNo = '';

      function cartCount() { return Object.keys(cart).reduce(function (s, k) { return s + cart[k]; }, 0); }
      function cartTotal() {
        return Object.keys(cart).reduce(function (s, k) {
          var p = products.filter(function (x) { return x.id === k; })[0];
          return s + p.price * cart[k];
        }, 0);
      }
      function refresh() {
        cartBtn.querySelector('span').textContent = cartCount();
        goalFrom(os, tasks, 'التجارة الإلكترونية');
        if (tasks.all()) {
          os.goal('قارنت واشتريت ودفعت وتتبعت طلبك حتى وصلك ✓');
          os.done();
        }
      }
      function showStore() {
        main.innerHTML = '';
        var grid = el(os, '<div class="grid"></div>');
        products.forEach(function (p) {
          var c = el(os, '<div class="card" style="margin:0;text-align:center"></div>');
          c.innerHTML = '<span style="color:#1473c8;transform:scale(1.8);display:inline-block;margin:8px">' +
            os.icon(p.icon) + '</span><div><b>' + esc(p.name) + '</b></div>' +
            '<div style="color:#e8a812">' + p.stars + '</div>' +
            '<div class="muted">' + esc(p.spec) + '</div>' +
            '<div class="price" style="font-size:18px">' + p.price + ' د.ل</div>';
          var row = el(os, '<div class="row" style="justify-content:center;margin-top:7px"></div>');
          var add = el(os, '<button class="pri">' + os.icon('cart') + ' أضف للسلة</button>');
          add.onclick = function () {
            cart[p.id] = (cart[p.id] || 0) + 1;
            if (tasks.mark('cart')) os.feed('أضفت «' + p.name + '» إلى سلة التسوق', 'ok');
            else os.feed('في السلة الآن: ' + cartCount() + ' منتجًا', 'info');
            refresh();
          };
          var cmp = el(os, '<button>' + (comparing.indexOf(p.id) >= 0 ? '✓ للمقارنة' : 'قارن') + '</button>');
          cmp.onclick = function () {
            var i = comparing.indexOf(p.id);
            if (i >= 0) comparing.splice(i, 1);
            else { comparing.push(p.id); if (comparing.length > 2) comparing.shift(); }
            showStore();
            if (comparing.length === 2) showCompare();
          };
          row.appendChild(add); row.appendChild(cmp); c.appendChild(row);
          grid.appendChild(c);
        });
        main.appendChild(grid);
        var cmpBox = el(os, '<div style="margin-top:10px"></div>'); cmpBox.id = 'cmp13';
        main.appendChild(cmpBox);
        if (comparing.length === 2) showCompare();
        refresh();
      }
      function showCompare() {
        var box = main.querySelector('#cmp13'); if (!box) return;
        var a = products.filter(function (x) { return x.id === comparing[0]; })[0];
        var b = products.filter(function (x) { return x.id === comparing[1]; })[0];
        box.innerHTML = '<div class="card"><b>مقارنة بين المنتجين</b><table style="margin-top:8px">' +
          '<tr><th></th><th>' + esc(a.name) + '</th><th>' + esc(b.name) + '</th></tr>' +
          '<tr><td>السعر</td><td class="price">' + a.price + ' د.ل</td><td class="price">' + b.price + ' د.ل</td></tr>' +
          '<tr><td>التقييم</td><td>' + a.stars + '</td><td>' + b.stars + '</td></tr>' +
          '<tr><td>المواصفات</td><td>' + esc(a.spec) + '</td><td>' + esc(b.spec) + '</td></tr></table>' +
          '<p class="muted">المقارنة قبل الشراء توفر عليك الندم: السعر ليس كل شيء، انظر للمواصفات والضمان.</p></div>';
        if (tasks.mark('compare')) os.feed('قارنت بين منتجين قبل الشراء', 'ok');
        refresh();
      }
      function showCart() {
        main.innerHTML = '';
        if (!cartCount()) {
          main.innerHTML = '<div class="card" style="text-align:center">' + os.icon('cart') +
            '<p class="muted">سلتك فارغة. تصفح المنتجات وأضف ما تريده.</p></div>';
          var back = el(os, '<button class="pri">تصفح المنتجات</button>');
          back.onclick = showStore; main.appendChild(back); return;
        }
        var card = el(os, '<div class="card"><b>سلة التسوق</b></div>');
        Object.keys(cart).forEach(function (id) {
          var p = products.filter(function (x) { return x.id === id; })[0];
          var row = el(os, '<div class="row" style="border-bottom:1px solid #e3ebf1;padding:8px 0"></div>');
          row.innerHTML = os.icon(p.icon) + '<span class="grow"><b>' + esc(p.name) + '</b><br>' +
            '<span class="muted">' + p.price + ' د.ل للقطعة</span></span>';
          var minus = el(os, '<button class="ghost">' + os.icon('minus') + '</button>');
          var qty = el(os, '<b>' + cart[id] + '</b>');
          var plus = el(os, '<button class="ghost">' + os.icon('plus') + '</button>');
          minus.onclick = function () { cart[id]--; if (!cart[id]) delete cart[id]; showCart(); refresh(); };
          plus.onclick = function () { cart[id]++; showCart(); refresh(); };
          row.appendChild(minus); row.appendChild(qty); row.appendChild(plus);
          row.appendChild(el(os, '<b>' + (p.price * cart[id]) + ' د.ل</b>'));
          card.appendChild(row);
        });
        card.appendChild(el(os, '<div class="row" style="margin-top:10px"><span class="grow">الشحن</span><b>١٥ د.ل</b></div>' +
          '<div class="row"><span class="grow"><b>المجموع</b></span><span class="price" style="font-size:19px">' +
          (cartTotal() + 15) + ' د.ل</span></div>'));
        main.appendChild(card);
        var row2 = el(os, '<div class="row"></div>');
        var cont = el(os, '<button>متابعة التسوق</button>'); cont.onclick = showStore;
        var checkout = el(os, '<button class="pri">' + os.icon('card') + ' إتمام الشراء والدفع</button>');
        checkout.onclick = function () {
          if (!tasks.isDone('compare')) {
            os.toast('قبل الدفع', 'قارن بين سماعتين أولًا لتختار بعلم، ثم ارجع للسلة.', 'warn');
            showStore(); return;
          }
          showCheckout();
        };
        row2.appendChild(cont); row2.appendChild(checkout); main.appendChild(row2);
        refresh();
      }
      function showCheckout() {
        main.innerHTML = '';
        var total = cartTotal() + 15;
        var card = el(os, '<div class="card"><div class="row">' + os.icon('lock') +
          '<b>دفع آمن — المجموع ' + total + ' د.ل</b></div>' +
          '<p class="muted">اكتب بيانات بطاقتك بنفسك كما في الورقة بالأعلى. راجع كل رقم قبل التأكيد.</p></div>');
        function field(label, ph, ltr) {
          var f = el(os, '<div style="margin-bottom:9px"><label class="muted">' + label + '</label></div>');
          var inp = el(os, '<input type="text" placeholder="' + ph + '"' +
            (ltr ? ' class="ltr"' : '') + ' autocomplete="off">');
          f.appendChild(inp); card.appendChild(f); return inp;
        }
        var name = field('الاسم على البطاقة', 'مثال: عبدالله العالم');
        var num = field('رقم البطاقة (١٦ رقمًا)', '4242 4242 4242 4242', true);
        var row = el(os, '<div class="row"></div>');
        var expWrap = el(os, '<div class="grow"></div>');
        var cvvWrap = el(os, '<div class="grow"></div>');
        row.appendChild(expWrap); row.appendChild(cvvWrap); card.appendChild(row);
        var exp = el(os, '<label class="muted">تاريخ الانتهاء</label><input type="text" class="ltr" placeholder="12/28">');
        expWrap.appendChild(exp); exp = expWrap.querySelector('input');
        var cvv = el(os, '<label class="muted">رمز الأمان CVV</label><input type="text" class="ltr" placeholder="123">');
        cvvWrap.appendChild(cvv); cvv = cvvWrap.querySelector('input');
        var msg = el(os, '<div></div>'); card.appendChild(msg);
        var pay = el(os, '<button class="pri" style="width:100%;padding:12px">' + os.icon('lock') +
          ' ادفع ' + total + ' د.ل</button>');
        card.appendChild(pay);
        var back = el(os, '<button class="ghost">رجوع للسلة</button>');
        back.onclick = showCart; card.appendChild(back);
        main.appendChild(card);
        pay.onclick = function () {
          var digits = num.value.replace(/\D/g, '');
          var problems = [];
          [name, num, exp, cvv].forEach(function (i) { i.classList.remove('bad'); });
          if (name.value.trim().length < 3) { name.classList.add('bad'); problems.push('الاسم ناقص'); }
          if (digits.length !== 16) { num.classList.add('bad'); problems.push('رقم البطاقة يجب أن يكون ١٦ رقمًا (كتبت ' + digits.length + ')'); }
          else if (digits !== '4242424242424242') { num.classList.add('bad'); problems.push('البنك رفض الرقم: لا توجد بطاقة بهذا الرقم'); }
          if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp.value.trim())) { exp.classList.add('bad'); problems.push('تاريخ الانتهاء بصيغة شهر/سنة مثل 12/28'); }
          if (!/^\d{3}$/.test(cvv.value.trim())) { cvv.classList.add('bad'); problems.push('رمز الأمان ٣ أرقام'); }
          if (problems.length) {
            os.mistake();
            card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
            msg.innerHTML = '<div class="err">' + os.icon('x') + ' <b>رُفض الدفع</b> ولم يُخصم شيء من حسابك:<br>• ' +
              problems.map(esc).join('<br>• ') + '<br><span class="muted">صحّح الخانات الحمراء وحاول من جديد.</span></div>';
            os.feed('رُفض الدفع لخطأ في البيانات — صحّح وحاول', 'err');
            return;
          }
          pay.disabled = true; pay.textContent = 'جارٍ الاتصال بالبنك…';
          os.after(1300, function () {
            orderNo = 'NL-' + Math.floor(10000 + Math.random() * 90000);
            cart = {}; tasks.mark('pay');
            main.innerHTML = '<div class="ok" style="text-align:center;padding:20px">' +
              os.icon('check') + '<h3 style="margin:6px 0">تم تأكيد طلبك!</h3>' +
              '<p>رقم الطلب: <b class="ltr">' + orderNo + '</b> — دفعت ' + total + ' د.ل بالبطاقة، ' +
              'ووصل التأكيد إلى بريدك.</p></div>';
            var trackBtn = el(os, '<button class="pri" style="width:100%;padding:12px">' +
              os.icon('truck') + ' تتبّع شحنتك</button>');
            trackBtn.onclick = showTracking;
            main.appendChild(trackBtn);
            os.toast('تأكيد الطلب ' + orderNo, 'يجهّز المتجر طلبك الآن، وسنعلمك عند الشحن.', 'ok');
            os.after(3500, function () {
              os.toast('شُحن طلبك ' + orderNo, 'خرجت الشحنة من المخزن — اضغط لتتبعها.', 'info', showTracking);
              os.feed('إشعار شحن للطلب ' + orderNo, 'info');
            });
            refresh();
          });
        };
      }
      function showTracking() {
        main.innerHTML = '';
        var card = el(os, '<div class="card"><div class="row">' + os.icon('truck') +
          '<b>تتبع الطلب <span class="ltr">' + esc(orderNo) + '</span></b></div></div>');
        var steps = ['استلم المتجر الطلب', 'جُهّز وغُلّف', 'خرج مع شركة الشحن', 'في الطريق إلى مدينتك', 'وصل إليك'];
        var list = el(os, '<div style="margin-top:10px"></div>');
        card.appendChild(list); main.appendChild(card);
        var i = 0;
        (function advance() {
          list.innerHTML = steps.map(function (s, idx) {
            var doneStep = idx <= i;
            return '<div class="row" style="padding:6px 0;color:' + (doneStep ? '#176b3a' : '#93a7b8') + '">' +
              os.icon(doneStep ? 'check' : 'pin') + '<span' + (idx === i ? ' style="font-weight:800"' : '') +
              '>' + s + '</span></div>';
          }).join('') + '<div class="prog"><i style="width:' + ((i + 1) / steps.length * 100) + '%"></i></div>';
          if (i >= steps.length - 1) {
            list.innerHTML += '<div class="ok">' + os.icon('check') +
              ' استلمت طلبك عند باب البيت. هكذا تعمل التجارة الإلكترونية: تطلب وتدفع من مكانك، والشحنة تأتيك.</div>';
            tasks.mark('track'); refresh(); return;
          }
          i++; os.after(1400, advance);
        })();
      }
      cartBtn.onclick = showCart;
      showStore();
    }
  });

  /* ================================================================
     14 — مواقع التجارة الإلكترونية (shop-trust)
     متجران: واحد موثوق وواحد محتال. يفحص بنفسه القفل والبائع
     والاسترجاع والتقييمات. إن اشترى من المحتال خسر مبلغًا ظاهرًا
     ثم ينازع ويبلّغ ويسترد، ثم يشتري بأمان من الموثوق.
     ================================================================ */
  Computer8Live.register('shop-trust', {
    title: 'مواقع التجارة الإلكترونية', term: 2,
    goal: 'تريد سماعات: افحص المتجرين بنفسك قبل الشراء، واشترِ بأمان من الموثوق',
    start: function (os) {
      os.setNet('on');
      var body = os.window('trust14', 'متجران يعرضان نفس السماعات', 'shield');
      var wrap = root(os); body.appendChild(wrap);

      var tasks = taskBar(os, [
        ['inspect', 'فحص علامات الثقة (٤ فحوص)'],
        ['safe', 'الشراء بأمان من المتجر الموثوق']
      ]);
      var wallet = el(os, '<div class="bar"><b>' + os.icon('card') + ' رصيدك:</b>' +
        '<span class="price" style="font-size:18px">٣٠٠ د.ل</span><span class="grow"></span>' +
        '<span class="muted">كل عملية شراء تخصم من هنا أمامك</span></div>');
      wrap.appendChild(wallet); wrap.appendChild(tasks.el);
      var balance = 300, checks = {}, scammed = false, refunded = false, boughtSafe = false;
      var main = el(os, '<div></div>'); wrap.appendChild(main);
      var detail = el(os, '<div></div>'); wrap.appendChild(detail);

      function setBalance(v) {
        balance = v;
        wallet.querySelector('.price').textContent = v + ' د.ل';
        wallet.querySelector('.price').style.color = v < 300 && !boughtSafe ? '#c0392b' : '#1473c8';
      }
      function refresh() {
        var n = Object.keys(checks).length;
        if (n >= 4) tasks.mark('inspect');
        os.goal(tasks.all() ? 'فحصت واشتريت بأمان ✓' :
          'مواقع التجارة — فحوص الثقة: ' + Math.min(n, 4) + '/٤' +
          (scammed && !refunded ? '، وعليك استرداد مالك من المحتال' : '') +
          (!boughtSafe ? '، ثم اشترِ من الموثوق' : ''));
        if (tasks.all() && (!scammed || refunded)) os.done();
      }
      function check(id, html) {
        checks[id] = true;
        detail.innerHTML = '<div class="hint">' + html + '</div>';
        detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        refresh();
      }

      function storeCard(o) {
        var c = el(os, '<div class="card"></div>');
        c.innerHTML =
          '<div class="addr" style="margin-bottom:9px">' + os.icon(o.secure ? 'lock' : 'unlock') +
          '<span class="seg ltr" style="cursor:default;color:' + (o.secure ? '#1e7d46' : '#c0392b') + '">' +
          esc(o.url) + '</span></div>' +
          '<div class="row"><b style="font-size:18px">' + esc(o.name) + '</b>' +
          (o.countdown ? '<span class="badge red">ينتهي العرض خلال <span class="cd">٠٢:٥٩</span></span>' : '') +
          '</div>' +
          '<div class="row" style="margin:8px 0">' + os.icon('headphones') +
          '<span class="grow">سماعات لاسلكية برو</span>' +
          (o.oldPrice ? '<s class="muted">' + o.oldPrice + ' د.ل</s>' : '') +
          '<span class="price" style="font-size:20px">' + o.price + ' د.ل</span></div>';
        var tools = el(os, '<div class="row"></div>');
        function tool(label, icon, fn) {
          var b = el(os, '<button>' + os.icon(icon) + ' ' + label + '</button>');
          b.onclick = fn; tools.appendChild(b); return b;
        }
        tool('فحص القفل', o.secure ? 'lock' : 'unlock', function () {
          check(o.id + '-lock', o.secure
            ? os.icon('lock') + ' <b>' + o.name + ':</b> الرابط يبدأ بـ <span class="ltr">https</span> والقفل مغلق: ' +
              'الاتصال مشفر وشهادة الموقع صالحة باسم المتجر نفسه.'
            : os.icon('unlock') + ' <b>' + o.name + ':</b> الرابط <span class="ltr">http</span> بلا حرف s ولا قفل: ' +
              'بيانات بطاقتك تسافر مكشوفة، والموقع بلا شهادة أمان. علامة خطر!');
        });
        tool('بيانات البائع', 'idcard', function () {
          check(o.id + '-seller', o.secure
            ? os.icon('building') + ' <b>' + o.name + ':</b> عنوان حقيقي في طرابلس، رقم هاتف أرضي، ' +
              'وسجل تجاري برقم واضح يمكن التحقق منه.'
            : os.icon('alert') + ' <b>' + o.name + ':</b> لا عنوان ولا هاتف ولا سجل تجاري — ' +
              'فقط نموذج دفع. إن اختفى، لا تعرف أين تجده!');
        });
        tool('سياسة الاسترجاع', 'back', function () {
          check(o.id + '-returns', o.secure
            ? os.icon('check') + ' <b>' + o.name + ':</b> استرجاع واستبدال خلال ١٤ يومًا، والضمان سنتان مكتوبان بوضوح.'
            : os.icon('x') + ' <b>' + o.name + ':</b> «لا استرجاع ولا استبدال لأي سبب» بحروف صغيرة أسفل الصفحة. ' +
              'إن وصلك شيء معيب — أو لم يصلك شيء — فمالك ضاع.');
        });
        tool('التقييمات', 'star', function () {
          check(o.id + '-reviews', o.secure
            ? os.icon('star') + ' <b>' + o.name + ':</b> ٤٫٨ من ٥ عبر ٢٬٣٠٠ تقييم، وفيها ملاحظات سلبية قليلة وردود من المتجر عليها — شكل التقييمات الحقيقية.'
            : os.icon('alert') + ' <b>' + o.name + ':</b> خمس نجوم كاملة من ١٢ تقييمًا كلها بنفس الصياغة وفي نفس اليوم — تقييمات مزيفة على الأرجح.');
        });
        c.appendChild(tools);
        var buy = el(os, '<button class="' + (o.secure ? 'pri' : 'danger') +
          '" style="width:100%;margin-top:10px;padding:11px">' + os.icon('cart') +
          ' اشترِ الآن بـ ' + o.price + ' د.ل</button>');
        buy.onclick = function () { o.secure ? buySafe(o) : buyScam(o); };
        c.appendChild(buy);
        if (o.countdown) {
          var sec = 179, cd = c.querySelector('.cd');
          (function tick() {
            if (!document.body.contains(cd)) return;
            sec = sec > 0 ? sec - 1 : 179;
            var m = Math.floor(sec / 60), s = sec % 60;
            cd.textContent = '٠' + m + ':' + (s < 10 ? '٠' : '') + s;
            os.after(1000, tick);
          })();
        }
        return c;
      }

      function buyScam(o) {
        if (scammed && !refunded) { os.feed('مالك ما زال عند المحتال — نازع أولًا', 'warn'); return; }
        if (balance < o.price) { os.feed('رصيدك لا يكفي', 'warn'); return; }
        setBalance(balance - o.price);
        scammed = true; refunded = false;
        os.mistake(); os.setNet('danger');
        main.innerHTML = '';
        var box = el(os, '<div class="err">' + os.icon('alert') +
          ' <b>خصم المتجر ' + o.price + ' د.ل من رصيدك… ثم صمت.</b>' +
          '<p>لا تأكيد طلب، لا رقم تتبع، والموقع نفسه لم يعد يفتح. السعر المغري والعدّاد ' +
          'كانا فخًا للاستعجال حتى لا تفحص. رصيدك الآن <b>' + balance + ' د.ل</b>.</p>' +
          '<p class="muted">لا تستسلم: بنكك يستطيع منازعة العملية واسترجاع المبلغ إن بلّغت بسرعة.</p></div>');
        var row = el(os, '<div class="row"></div>');
        var dispute = el(os, '<button class="pri">' + os.icon('shield') + ' منازعة العملية عند البنك</button>');
        var report = el(os, '<button>' + os.icon('alert') + ' إبلاغ عن الموقع المحتال</button>');
        var reported = false;
        report.onclick = function () {
          reported = true; report.disabled = true; report.textContent = 'بُلّغ عنه ✓';
          os.feed('أبلغت عن الموقع المحتال ليُحذر غيرك', 'ok');
        };
        dispute.onclick = function () {
          dispute.disabled = true; dispute.textContent = 'جارٍ التحقيق في المنازعة…';
          os.after(2200, function () {
            setBalance(balance + o.price); refunded = true; os.setNet('on');
            box.innerHTML = '<div class="ok">' + os.icon('check') +
              ' <b>استرد البنك مالك كاملًا:</b> عاد ' + o.price + ' د.ل إلى رصيدك (' + balance + ' د.ل)' +
              (reported ? '، وأُغلق الموقع المحتال بعد بلاغك.' : '.') +
              '<p class="muted">الدرس: افحص القفل والبائع والاسترجاع والتقييمات قبل الدفع، ' +
              'ولا يغرّك سعر مستحيل ولا عدّاد يضغطك.</p></div>';
            var again = el(os, '<button class="pri">ارجع للمتجرين واشترِ بأمان</button>');
            again.onclick = showStores;
            main.appendChild(again);
            os.toast('استُرد مالك', 'المنازعة السريعة أنقذتك هذه المرة — الفحص قبل الشراء أأمن.', 'ok');
            refresh();
          });
        };
        row.appendChild(dispute); row.appendChild(report);
        main.appendChild(box); main.appendChild(row);
        os.toast('وقع الاحتيال', 'خسرت ' + o.price + ' د.ل ظاهرة في رصيدك. نازع العملية عند البنك لاستردادها.', 'err');
        refresh();
      }
      function buySafe(o) {
        if (scammed && !refunded) {
          os.toast('استرد مالك أولًا', 'نازع عملية المحتال قبل أي شراء جديد.', 'warn'); return;
        }
        if (Object.keys(checks).length < 4) {
          os.toast('افحص قبل أن تدفع', 'استعمل أزرار الفحص في المتجرين: القفل، البائع، الاسترجاع، التقييمات — أربعة فحوص على الأقل.', 'warn');
          os.feed('الفحص قبل الدفع عادة المتسوق الذكي', 'warn');
          return;
        }
        if (balance < o.price) { os.feed('رصيدك لا يكفي', 'warn'); return; }
        setBalance(balance - o.price);
        boughtSafe = true; tasks.mark('safe');
        main.innerHTML = '<div class="ok" style="text-align:center;padding:18px">' + os.icon('check') +
          '<h3 style="margin:6px 0">اشتريت بأمان من ' + esc(o.name) + '</h3>' +
          '<p>دفعت ' + o.price + ' د.ل عبر اتصال مشفر، وصلك تأكيد الطلب ورقم التتبع، ' +
          'وعندك ١٤ يومًا للاسترجاع إن غيّرت رأيك. رصيدك المتبقي ' + balance + ' د.ل.</p></div>';
        os.toast('شراء آمن', 'فحصت العلامات أولًا فاشتريت بثقة.', 'ok');
        refresh();
      }
      function showStores() {
        main.innerHTML = '';
        main.appendChild(storeCard({
          id: 'flash', name: 'عروض البرق الخاطفة', url: 'http://flash-deals-now.example.xyz',
          secure: false, price: 95, oldPrice: 230, countdown: true
        }));
        main.appendChild(storeCard({
          id: 'noor', name: 'متجر النور', url: 'https://store.alnoor.example.ly',
          secure: true, price: 230, oldPrice: 0, countdown: false
        }));
        refresh();
      }
      showStores();
      os.feed('نفس السماعات بسعرين مختلفين جدًا — افحص قبل أن تقرر', 'info');
    }
  });

  /* ================================================================
     15 — أنواع التجارة الإلكترونية (ecommerce-types)
     صندوق طلبات واردة تصل تباعًا بإشعارات، يسحب كل طلب لمكانه
     الصحيح في لوحة العمل، والخطأ يرجع بشكوى ظاهرة فيصلحه.
     ================================================================ */
  Computer8Live.register('ecommerce-types', {
    title: 'أنواع التجارة الإلكترونية', term: 2,
    goal: 'أدر لوحة عملك: اسحب كل طلب وارد إلى نوع التجارة الصحيح — شركة لشركة، متجر لزبون، شخص لشخص',
    start: function (os) {
      os.setNet('on');
      var body = os.window('types15', 'لوحة عمل التجارة الإلكترونية', 'shop');
      var wrap = root(os); body.appendChild(wrap);

      var orders = [
        { id: 'o1', type: 'b2b', icon: 'factory', from: 'شركة الأفق للقرطاسية',
          text: 'تطلب ٥٠٠ دفتر بالجملة لمحلاتها، بفاتورة رسمية وأسعار جملة.',
          why: 'شركة تبيع لشركة أخرى بالجملة: هذا B2B.' },
        { id: 'o2', type: 'b2c', icon: 'headphones', from: 'زبونة من متجرك الإلكتروني',
          text: 'اشترت سماعات واحدة من متجرك ودفعت بالبطاقة، وتريد توصيلها لبيتها.',
          why: 'متجر (شركة) يبيع لزبون فرد: هذا B2C.' },
        { id: 'o3', type: 'c2c', icon: 'phone', from: 'شخص يعرض هاتفه المستعمل',
          text: 'نشر إعلانًا في موقع إعلانات، وشخص آخر اشتراه منه مباشرة.',
          why: 'شخص يبيع لشخص آخر عبر منصة وسيطة: هذا C2C.' },
        { id: 'o4', type: 'b2c', icon: 'book', from: 'طالب طلب من مكتبة إلكترونية',
          text: 'طلب كتاب تمارين واحدًا من موقع المكتبة وسيصله بالشحن.',
          why: 'مكتبة (شركة) تبيع لطالب فرد: B2C مرة أخرى.' },
        { id: 'o5', type: 'b2b', icon: 'truck', from: 'مصنع يورّد لموزع',
          text: 'مصنع عصير يتعاقد مع شركة توزيع لتوريد ألف صندوق شهريًا.',
          why: 'مصنع (شركة) يورّد لشركة توزيع: B2B.' }
      ];
      var tasks = taskBar(os, [['sorted', 'فرز الطلبات الخمسة في أماكنها الصحيحة']]);
      wrap.appendChild(el(os, '<div class="note">' + os.icon('mail') +
        ' الطلبات تصلك تباعًا في صندوق الوارد. اقرأ كل طلب واسحبه إلى خانة نوعه الصحيح في لوحة العمل.</div>'));
      wrap.appendChild(tasks.el);

      var inboxTitle = el(os, '<div class="row"><b>' + os.icon('mail') + ' صندوق الطلبات الواردة</b>' +
        '<span class="badge" style="display:none">جديد</span></div>');
      wrap.appendChild(inboxTitle);
      var inbox = el(os, '<div class="zone" data-zone="inbox" style="min-height:70px;margin:8px 0"></div>');
      inbox.innerHTML = '<span class="muted">بانتظار وصول الطلبات…</span>';
      wrap.appendChild(inbox);

      var board = el(os, '<div></div>'); wrap.appendChild(board);
      var zones = {};
      [
        ['b2b', 'building', 'B2B — شركة ↔ شركة', 'بيع بالجملة بين الشركات والمصانع والموزعين'],
        ['b2c', 'shop', 'B2C — متجر ↔ زبون', 'شركة أو متجر يبيع لأفراد مثلك'],
        ['c2c', 'idcard', 'C2C — شخص ↔ شخص', 'أفراد يبيعون لبعضهم عبر منصة إعلانات']
      ].forEach(function (z) {
        var zone = el(os, '<div class="zone" data-zone="' + z[0] + '" style="margin-bottom:9px">' +
          '<div class="row">' + os.icon(z[1]) + '<b>' + z[2] + '</b></div>' +
          '<div class="muted">' + z[3] + '</div><div class="slot"></div></div>');
        zones[z[0]] = zone; board.appendChild(zone);
      });
      var status = el(os, '<div></div>'); wrap.appendChild(status);

      var arrived = 0, sorted = 0;
      function refresh() {
        os.goal(sorted >= orders.length
          ? 'فرزت الطلبات كلها في أنواعها الصحيحة ✓'
          : 'أنواع التجارة — فُرز ' + sorted + ' من ' + orders.length + ' طلبات');
        if (sorted >= orders.length) {
          tasks.mark('sorted');
          status.innerHTML = '<div class="ok">' + os.icon('check') +
            ' لوحة عملك منظمة: B2B بين الشركات، B2C من المتجر للزبون، C2C بين الأشخاص. ' +
            'كل طلب في مكانه لأنك قرأت من البائع ومن المشتري.</div>';
          os.done();
        }
      }
      function arrive(order) {
        if (arrived === 0) inbox.innerHTML = '';
        arrived++;
        var badge = inboxTitle.querySelector('.badge');
        badge.style.display = ''; badge.textContent = 'وصل طلب جديد';
        var card = el(os, '<div class="card draggable" style="margin:0 0 8px">' +
          '<div class="row">' + os.icon(order.icon) + '<b class="grow">' + esc(order.from) + '</b>' +
          '<span class="badge">طلب وارد</span></div><p style="margin:6px 0 2px">' + esc(order.text) + '</p>' +
          '<div class="muted">اسحبني إلى خانة نوعي الصحيح</div></div>');
        inbox.appendChild(card);
        os.toast('طلب وارد جديد', order.from + ' — اقرأه واسحبه لمكانه في اللوحة.', 'info');
        os.feed('وصل طلب: ' + order.from, 'info');
        os.drag(card, [zones.b2b, zones.b2c, zones.c2c], function (z) {
          var name = z && z.dataset ? z.dataset.zone : z;
          if (!name || name === 'inbox') return;
          if (name === order.type) {
            card.classList.remove('draggable');
            card.querySelector('.badge').textContent = 'في مكانه ✓';
            card.querySelector('.badge').className = 'badge green';
            card.querySelector('.muted').textContent = order.why;
            zones[name].querySelector('.slot').appendChild(card);
            sorted++;
            os.feed('طلب صحيح المكان: ' + order.from, 'ok');
            status.innerHTML = '<div class="ok">' + os.icon('check') + ' ' + esc(order.why) + '</div>';
            refresh();
            if (arrived < orders.length)
              os.after(1600, function () { arrive(orders[arrived]); });
          } else {
            os.mistake();
            inbox.appendChild(card);
            card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
            var names = { b2b: 'شركة ↔ شركة', b2c: 'متجر ↔ زبون', c2c: 'شخص ↔ شخص' };
            status.innerHTML = '<div class="err">' + os.icon('alert') +
              ' <b>شكوى واردة:</b> رجع الطلب إليك! وضعت طلب «' + esc(order.from) +
              '» في خانة ' + names[name] + ' وهي ليست نوعه. ' +
              'اسأل نفسك: من البائع؟ ومن المشتري؟ ثم اسحبه من جديد.</div>';
            os.toast('رجع الطلب بشكوى', 'المكان خطأ — راجع من البائع ومن المشتري وأعد السحب.', 'err');
            os.feed('طلب في غير مكانه — رجع بشكوى', 'err');
          }
        });
      }
      refresh();
      os.after(900, function () { arrive(orders[0]); });
    }
  });
})();

/* ===== سيناريو الدرس 16: الأمن السيبراني ===== */
'use strict';
/* سيناريو الأمن السيبراني — مستخرج من صفحة العينة index.html */
Computer8Live.register('cyber', {
  title: 'الأمن السيبراني',
  term: 2,
  goal: 'جهازك شغال ومتصل. راقب ما يصلك وافتح بريدك.',
  start: function (os) {
    var S = {
      arrived: 0,            // كم رسالة وصلت
      leaked: false,         // أدخل كلمة مروره في الموقع المزيف
      netCutAfterLeak: false,
      pwChanged: false,
      twoFA: false, twoFACode: null,
      virus: false, quarantined: false, scanning: false, scannedClean: false,
      privacy: { priv: false, loc: true, photos: 'public' },
      browserMode: 'school', // school | fake | offline
      mailView: 'list',      // list | msg id
      doneSent: false, privacyToasted: false
    };
    var msgs = [
      { id: 'school', kind: 'safe', icon: 'home', color: '#1d9d63',
        from: 'إدارة المدرسة', addr: 'office@school.edu.ly',
        subj: 'جدول اختبارات نهاية الفصل',
        prev: 'أبناؤنا الطلبة، تجدون جدول الاختبارات مرفقًا في لوحة الإعلانات…',
        body: '<p>أبناؤنا الطلبة، السلام عليكم.</p>' +
          '<p>يبدأ اختبار مادة الحاسوب يوم الأحد القادم في الحصة الأولى. راجعوا دروس الشبكات والإنترنت والأمن السيبراني، ولا تنسوا إحضار أدواتكم.</p>' +
          '<p>بالتوفيق لكم جميعًا.<br>إدارة المدرسة</p>',
        arrived: false, read: false, reported: false, deleted: false },
      { id: 'phish', kind: 'phish', icon: 'gift', color: '#e8930c',
        from: 'جوائز المدرسة', addr: 'prize@school-prize-free.xyz',
        subj: 'مبروك!! ربحت هاتفًا جديدًا، استلم جائزتك الآن',
        prev: 'تم اختيارك من بين آلاف الطلبة! اضغط الرابط وسجّل دخولك قبل انتهاء الوقت…',
        body: '<p>تهانينا! تم اختيارك عشوائيًا للفوز بهاتف جديد.</p>' +
          '<p>لاستلام جائزتك سجّل دخولك بحساب المدرسة من الرابط التالي، ' +
          '<b>بسرعة! العرض ينتهي خلال ساعة واحدة</b> ولن يتكرر.</p>',
        arrived: false, read: false, reported: false, deleted: false, clicked: false },
      { id: 'attach', kind: 'attach', icon: 'image', color: '#7c5cd6',
        from: 'ملفات سريعة', addr: 'files@fast-share.top',
        subj: 'صور الحفلة كاملة، افتحها الآن!',
        prev: 'كل صور حفلة المدرسة في ملف واحد، حمّله وافتحه مباشرة…',
        body: '<p>مرحبًا! جمعنا لك كل صور حفلة المدرسة في ملف واحد.</p>' +
          '<p>افتح المرفق مباشرة لتشاهد الصور قبل أن تُحذف من الخادم.</p>',
        arrived: false, read: false, reported: false, deleted: false, opened: false }
    ];
    function msg(id) { return msgs.filter(function (m) { return m.id === id; })[0]; }
    function handled(m) { return m.reported && m.deleted; }
    function suspiciousLeft() {
      return msgs.filter(function (m) { return m.kind !== 'safe' && m.arrived && !handled(m); });
    }
    function unread() {
      return msgs.filter(function (m) { return m.arrived && !m.read && !m.deleted; }).length;
    }
    function privacyDone() {
      return S.privacy.priv && !S.privacy.loc && S.privacy.photos === 'friends';
    }
    var files = [
      { id: 'f-homework', label: 'واجب العلوم', icon: 'doc', color: '#f2b705',
        text: 'بحثي عن الشغل والطاقة، كتبته بنفسي وسأسلّمه غدًا.' },
      { id: 'f-photos', label: 'صوري', icon: 'image', color: '#e05a8a',
        text: 'صور عائلتي ورحلاتنا، كنز لا يفتحه غريب.' },
      { id: 'f-project', label: 'مشروعي', icon: 'folder', color: '#1f7ae0',
        text: 'مشروع الحاسوب الذي تعبت عليه طوال الفصل.' }
    ];
    var locked = {};

    /* ---------- الهدف: مهمة واحدة صغيرة تتغير مع الحالة ---------- */
    function updateGoal() {
      if (S.doneSent) return;
      if (S.leaked && !S.netCutAfterLeak)
        os.goal('دخيل يستعمل حسابك الآن! اقطع الشبكة من أيقونة الواي فاي في الأسفل.');
      else if (S.leaked && !S.pwChanged)
        os.goal('الشبكة مقطوعة والدخيل توقف. غيّر كلمة مرورك من الإعدادات.');
      else if (S.leaked && !S.twoFA)
        os.goal('فعّل التحقق بخطوتين من الإعدادات حتى لا يعود الدخيل.');
      else if (S.virus && !S.quarantined)
        os.goal('الجهاز بطيء والإعلانات تتكاثر! افتح الحماية وافحص الجهاز.');
      else if (suspiciousLeft().length)
        os.goal('في بريدك رسائل مشبوهة: بلّغ عنها واحذفها، ولا تضغط روابطها ولا تفتح مرفقاتها.');
      else if (S.arrived < msgs.length && os.netState() === 'off')
        os.goal('الشبكة مقطوعة فلن تصلك رسائل. أعد الاتصال من أيقونة الواي فاي.');
      else if (S.arrived === 0)
        os.goal('جهازك شغال ومتصل. راقب الإشعارات، وافتح بريدك.');
      else if (S.arrived < msgs.length)
        os.goal('افتح بريدك وشوف الرسائل الجديدة.');
      else if (!S.twoFA && !privacyDone())
        os.goal('أمّن حسابك من الإعدادات: فعّل التحقق بخطوتين واضبط الخصوصية.');
      else if (!S.twoFA)
        os.goal('فعّل التحقق بخطوتين من الإعدادات.');
      else if (!privacyDone())
        os.goal('اضبط إعدادات الخصوصية في الإعدادات بنفسك.');
      else if (os.netState() === 'off')
        os.goal('جهازك مؤمّن. أعد الاتصال بالشبكة من أيقونة الواي فاي.');
      else checkDone();
    }
    function checkDone() {
      if (S.doneSent) return;
      var ok = S.arrived === msgs.length &&
        handled(msg('phish')) && handled(msg('attach')) &&
        (!S.leaked || (S.netCutAfterLeak && S.pwChanged)) &&
        S.twoFA && privacyDone() && !S.virus && os.netState() !== 'off';
      if (!ok) return;
      S.doneSent = true;
      os.goal('جهازك مؤمّن بالكامل.');
      os.toast('الجهاز آمن الآن', 'حسابك وملفاتك وصورك محمية.', 'ok');
      os.after(1100, function () {
        os.done(null, 'حميت كنوزك الرقمية بنفسك: حسابك وملفاتك وصورك، ' +
          'وعرفت كيف تتعامل مع المحتالين والفيروسات.');
      });
    }

    /* ---------- سطح المكتب ---------- */
    os.app('mail', 'البريد', 'mail', 'linear-gradient(145deg,#2b8def,#1f5fd0)', openMail);
    os.app('browser', 'المتصفح', 'browser', 'linear-gradient(145deg,#14b8a6,#0e7d8c)', function () { openBrowser(); });
    os.app('settings', 'الإعدادات', 'settings', 'linear-gradient(145deg,#64748b,#3d4f63)', openSettings);
    os.app('shield', 'الحماية', 'shield', 'linear-gradient(145deg,#2fbf71,#178a4c)', openShield);
    files.forEach(function (f) {
      os.fileIcon(f.id, f.label, f.icon, f.color, function () {
        if (locked[f.id]) {
          os.toast('الملف مقفل!', '«' + f.label + '» لا يفتح… الدخيل قفله عليك.', 'danger');
          os.shake(os.root.querySelector('[data-icon="' + f.id + '"]'));
        } else {
          os.popup(f.label, '<p style="margin:0;line-height:1.8">' + f.text + '</p>');
        }
      });
    });

    /* ---------- الشبكة: القطع والإعادة بيد الطالب ---------- */
    os.onNetClick(function (panel) { renderNetPanel(panel); });
    function renderNetPanel(panel) {
      var st = os.netState();
      var desc = st === 'danger'
        ? 'اتصال خطير: دخيل متصل بحسابك الآن! اقطع الاتصال فورًا.'
        : st === 'off' ? 'الاتصال مقطوع، جهازك معزول عن الشبكة.'
        : 'متصل بشبكة المدرسة، والاتصال آمن.';
      panel.innerHTML =
        '<h4>الشبكة</h4><p>' + desc + '</p>' +
        '<div class="c8l-switchrow"><div class="c8l-sw-tx">' +
        '<div class="c8l-sw-title">الاتصال بالشبكة</div>' +
        '<div class="c8l-sw-sub">' + (st === 'off' ? 'مقطوع' : 'متصل') + '</div></div>' +
        '<button type="button" class="c8l-switch' + (st !== 'off' ? ' c8l-on' : '') +
        '" data-act="net-toggle" aria-label="الاتصال بالشبكة"></button></div>';
      panel.querySelector('[data-act=net-toggle]').addEventListener('click', function () {
        if (os.netState() !== 'off') {
          os.setNet('off');
          if (S.leaked && !S.netCutAfterLeak) {
            S.netCutAfterLeak = true;
            os.toast('انقطع الاتصال', 'توقف الدخيل عن الوصول إلى جهازك.', 'ok');
          } else {
            os.toast('انقطع الاتصال', 'جهازك الآن معزول عن الشبكة.', 'info');
          }
        } else {
          if (S.leaked && !S.pwChanged) {
            os.toast('لا تعيد الاتصال بعد!', 'غيّر كلمة مرورك أولًا، وإلا عاد الدخيل.', 'warn');
            os.shake(panel);
            return;
          }
          if (S.leaked && !S.twoFA) {
            os.toast('لا تعيد الاتصال بعد!', 'فعّل التحقق بخطوتين أولًا حتى يُطرد الدخيل نهائيًا.', 'warn');
            os.shake(panel);
            return;
          }
          os.setNet('on');
          os.toast('عاد الاتصال', 'متصل بشبكة المدرسة من جديد.', 'ok');
        }
        renderNetPanel(panel);
        updateGoal();
      });
    }

    /* ---------- وصول الرسائل تباعًا ---------- */
    function deliver(i) {
      if (i >= msgs.length) return;
      if (os.netState() === 'off') {           /* لا رسائل والشبكة مقطوعة */
        os.after(1600, function () { deliver(i); });
        return;
      }
      var m = msgs[i];
      m.arrived = true;
      S.arrived++;
      os.setIcon('mail', { badge: unread() });
      os.toast('رسالة جديدة: ' + m.from, m.subj, m.kind === 'safe' ? 'info' : 'warn', openMail);
      if (S.mailView === 'list') refreshMailIfOpen();
      updateGoal();
      if (i + 1 < msgs.length) os.after(2600, function () { deliver(i + 1); });
    }
    os.after(1400, function () { deliver(0); });

    /* ---------- البريد ---------- */
    function refreshMailIfOpen() {
      var win = os.root.querySelector('[data-win="mail"]');
      if (win && !win.classList.contains('c8l-win-min')) renderMail(win.querySelector('.c8l-winbody'));
    }
    function openMail() {
      S.mailView = 'list';
      renderMail(os.window('mail', 'البريد', 'mail', 'linear-gradient(145deg,#2b8def,#1f5fd0)'));
    }
    function renderMail(body) {
      if (S.mailView !== 'list') { renderMsg(body, msg(S.mailView)); return; }
      var list = msgs.filter(function (m) { return m.arrived && !m.deleted; });
      var html = '<div class="cy-mail-head"><h3>صندوق الوارد</h3>' +
        (unread() ? '<span class="cy-unread">' + unread() + ' جديدة</span>' : '') + '</div>';
      if (!list.length)
        html += '<div class="cy-empty">لا رسائل بعد…<br>انتظر قليلًا، ستصلك رسائل جديدة.</div>';
      list.slice().reverse().forEach(function (m) {
        html += '<button type="button" class="cy-msg' + (!m.read ? ' cy-unread-msg' : '') +
          '" data-msg="' + m.id + '">' +
          '<span class="cy-ava" style="background:' + m.color + '">' + os.icon(m.icon, 23) + '</span>' +
          '<span class="cy-mtx"><span class="cy-from">' + m.from +
          (m.reported ? ' <span class="cy-tag cy-tag-red">تم الإبلاغ</span>' : '') + '</span>' +
          '<span class="cy-subj" style="display:block">' + m.subj + '</span>' +
          '<span class="cy-prev" style="display:block">' + m.prev + '</span></span>' +
          (!m.read ? '<span class="cy-dot"></span>' : '') + '</button>';
      });
      body.innerHTML = html;
      body.querySelectorAll('[data-msg]').forEach(function (btn) {
        var m = msg(btn.getAttribute('data-msg'));
        btn.addEventListener('click', function () {
          S.mailView = m.id;
          m.read = true;
          os.setIcon('mail', { badge: unread() });
          renderMail(body);
        });
        if (m.kind !== 'safe') {
          os.context(btn, [
            { label: 'الإبلاغ عن الرسالة', icon: 'flag', fn: function () { reportMsg(m, body); } },
            { label: 'حذف الرسالة', icon: 'trash', danger: true, fn: function () { deleteMsg(m, body); } }
          ]);
        }
      });
    }
    function renderMsg(body, m) {
      var extra = '';
      if (m.kind === 'phish') {
        extra = '<button type="button" class="cy-link" data-act="phish-link">' +
          'استلم جائزتك من هنا ←</button>';
      } else if (m.kind === 'attach') {
        extra = '<div class="cy-attach"><span class="cy-ava">' + os.icon('image', 22) + '</span>' +
          '<span class="cy-aname">party-photos.zip.exe<br>' +
          '<span class="cy-tag cy-tag-amber">ملف تنفيذي .exe</span></span>' +
          '<button type="button" class="c8l-btn c8l-btn-amber" data-act="open-attach"' +
          (m.opened ? ' disabled' : '') + '>' + (m.opened ? 'تم فتحه' : 'فتح المرفق') + '</button></div>';
      }
      var actions = m.kind === 'safe'
        ? '<div class="cy-actions"><button type="button" class="c8l-btn c8l-btn-ghost" data-act="keep">' +
          os.icon('check', 18) + ' رسالة سليمة، أبقِها</button></div>'
        : '<div class="cy-actions">' +
          '<button type="button" class="c8l-btn c8l-btn-red" data-act="report"' +
          (m.reported ? ' disabled' : '') + '>' + os.icon('flag', 18) +
          (m.reported ? ' تم الإبلاغ' : ' إبلاغ') + '</button>' +
          '<button type="button" class="c8l-btn c8l-btn-ghost" data-act="delete">' +
          os.icon('trash', 18) + ' حذف</button></div>';
      body.innerHTML =
        '<button type="button" class="cy-back" data-act="back">' + os.icon('back', 17) + ' الرسائل</button>' +
        '<div class="cy-detail"><div class="cy-detail-from">' + m.addr + '</div>' +
        '<h3>' + m.subj + '</h3>' + m.body + extra + actions + '</div>';
      body.querySelector('[data-act=back]').addEventListener('click', function () {
        S.mailView = 'list'; renderMail(body);
      });
      var keep = body.querySelector('[data-act=keep]');
      if (keep) keep.addEventListener('click', function () {
        os.toast('أحسنت التمييز', 'رسالة من عنوان مدرستك الحقيقي، بلا روابط غريبة.', 'ok');
        S.mailView = 'list'; renderMail(body); updateGoal();
      });
      var rep = body.querySelector('[data-act=report]');
      if (rep) rep.addEventListener('click', function () { reportMsg(m, body); });
      var del = body.querySelector('[data-act=delete]');
      if (del) del.addEventListener('click', function () { deleteMsg(m, body); });
      var link = body.querySelector('[data-act=phish-link]');
      if (link) link.addEventListener('click', function () {
        m.clicked = true;
        S.browserMode = os.netState() === 'off' ? 'offline' : 'fake';
        openBrowser();
      });
      var att = body.querySelector('[data-act=open-attach]');
      if (att) att.addEventListener('click', function () { openAttachment(m, body); });
    }
    function reportMsg(m, body) {
      if (m.reported) return;
      m.reported = true;
      os.toast('تم الإبلاغ عن الرسالة', 'سيحظر النظام هذا المرسل. الآن احذف الرسالة.', 'ok');
      if (body) renderMail(body);
      updateGoal();
    }
    function deleteMsg(m, body) {
      if (!m.reported) {
        os.toast('بلّغ عنها أولًا', 'الإبلاغ يحمي غيرك من نفس المحتال، ثم احذفها.', 'warn');
        if (body) os.shake(body.querySelector('[data-act=delete]') || body);
        return;
      }
      m.deleted = true;
      S.mailView = 'list';
      os.setIcon('mail', { badge: unread() });
      os.toast('حُذفت الرسالة', 'تخلصت من رسالة مشبوهة بأمان.', 'ok');
      if (body) renderMail(body);
      updateGoal();
    }

    /* ---------- المرفق المشبوه: فيروس حي ---------- */
    var adTimers = [];
    function openAttachment(m, body) {
      if (m.opened) return;
      m.opened = true;
      S.virus = true;
      os.mistake();
      renderMail(body);
      os.setSlow(true);
      os.setStatus('المعالج 98%');
      os.toast('ماذا حدث؟!', 'الملف لم يكن صورًا… إنه فيروس! الجهاز صار بطيئًا.', 'danger');
      var ads = [
        ['ربحت مليونًا!', 'اضغط هنا لاستلام جائزتك النقدية فورًا!'],
        ['جهازك مصاب!', 'حمّل منظّف الجهاز المجاني الآن!'],
        ['عرض لا يُفوَّت', 'هواتف بنصف الثمن، اليوم فقط!'],
        ['تنبيه أمني مزيف', 'أدخل كلمة مرورك لإصلاح جهازك!']
      ];
      var n = 0;
      (function spawn() {
        if (!S.virus || n >= 7) return;
        var a = ads[n % ads.length]; n++;
        os.popup(a[0], '<p style="margin:0 0 10px;line-height:1.7">' + a[1] + '</p>' +
          '<button type="button" class="c8l-btn c8l-btn-amber c8l-btn-block">اضغط هنا</button>');
        adTimers.push(os.after(1500, spawn));
      })();
      updateGoal();
    }
    function clearAds() {
      os.root.querySelectorAll('.c8l-popup').forEach(function (p) { p.remove(); });
    }

    /* ---------- المتصفح: موقع المدرسة والموقع المزيف ---------- */
    function openBrowser() {
      var body = os.window('browser', 'المتصفح', 'browser', 'linear-gradient(145deg,#14b8a6,#0e7d8c)');
      renderBrowser(body);
    }
    function renderBrowser(body) {
      if (S.browserMode === 'offline') {
        body.innerHTML =
          '<div class="cy-site" style="padding-top:60px">' +
          '<div class="cy-logo" style="background:#8fa6b8">' + os.icon('wifiOff', 38) + '</div>' +
          '<h3>لا يوجد اتصال</h3><p>الشبكة مقطوعة، فلا صفحة تُفتح.<br>وهذا أحيانًا هو الحماية نفسها.</p></div>';
        return;
      }
      if (S.browserMode === 'fake') {
        body.innerHTML =
          '<button type="button" class="cy-addr cy-addr-bad" data-act="addr">' +
          '<span style="color:#d93a3a">' + os.icon('alert', 20) + '</span>' +
          '<span class="cy-url">http://school-prize-free.xyz/login</span>' +
          '<span class="cy-tag cy-tag-red">غير آمن</span></button>' +
          '<div class="cy-site cy-fake">' +
          '<div class="cy-logo" style="background:linear-gradient(145deg,#f2b705,#e8930c)">' +
          os.icon('gift', 30) + '</div>' +
          '<h3>بوابة جوائز المدرسة</h3>' +
          '<div class="cy-prize">جائزتك بانتظارك! سجّل دخولك بحساب المدرسة لاستلامها قبل انتهاء الوقت.</div>' +
          '<form data-act="fake-form">' +
          '<input class="c8l-input" data-act="fake-user" autocomplete="off" placeholder="اسم المستخدم في حساب المدرسة">' +
          '<input class="c8l-input" type="password" data-act="fake-pass" autocomplete="off" placeholder="كلمة المرور">' +
          '<button type="submit" class="c8l-btn c8l-btn-amber c8l-btn-block" data-act="fake-submit">تسجيل الدخول واستلام الجائزة</button>' +
          '</form></div>';
        body.querySelector('[data-act=addr]').addEventListener('click', function () {
          os.toast('انتبه للعنوان!', 'ليس عنوان مدرستك، ولا يوجد قفل أمان. هذا موقع مزيف.', 'warn');
        });
        body.querySelector('[data-act=fake-form]').addEventListener('submit', function (e) {
          e.preventDefault();
          var pass = body.querySelector('[data-act=fake-pass]');
          if (!pass.value.trim()) { os.shake(pass); pass.focus(); return; }
          leakPassword(body);
        });
        return;
      }
      body.innerHTML =
        '<button type="button" class="cy-addr" data-act="addr">' +
        '<span style="color:#1d9d63">' + os.icon('lock', 20) + '</span>' +
        '<span class="cy-url">https://school.edu.ly</span>' +
        '<span class="cy-tag cy-tag-green">آمن</span></button>' +
        '<div class="cy-site">' +
        '<div class="cy-logo" style="background:linear-gradient(145deg,#2fbf71,#178a4c)">' +
        os.icon('home', 40) + '</div>' +
        '<h3>موقع مدرستك الرسمي</h3>' +
        '<p>هنا أخبار المدرسة وجدول الاختبارات ونتائجك.<br>' +
        'لاحظ القفل وعنوان المدرسة الحقيقي في الأعلى.</p>' +
        '<button type="button" class="c8l-btn c8l-btn-green c8l-btn-block" data-act="news">آخر أخبار المدرسة</button></div>';
      body.querySelector('[data-act=addr]').addEventListener('click', function () {
        os.toast('اتصال آمن', 'القفل يعني أن الاتصال مشفّر، والعنوان عنوان مدرستك الحقيقي.', 'ok');
      });
      body.querySelector('[data-act=news]').addEventListener('click', function () {
        os.toast('أخبار المدرسة', 'اختبار الحاسوب يوم الأحد في الحصة الأولى.', 'info');
      });
    }
    function leakPassword(body) {
      if (S.leaked) { os.minimizeWindow('browser'); return; }
      S.leaked = true;
      os.mistake();
      body.innerHTML = '<div class="cy-site" style="padding-top:70px">' +
        '<div class="cy-logo" style="background:#8fa6b8">' + os.icon('clock', 38) + '</div>' +
        '<h3>جارٍ تجهيز جائزتك…</h3><p>انتظر لحظة واحدة</p></div>';
      os.after(1300, function () {
        os.setNet('danger');
        os.toast('تنبيه أمني: دخول غريب!', 'جهاز مجهول سجّل دخوله بحسابك الآن، من مكان لا تعرفه.', 'danger');
        os.minimizeWindow('browser');
        files.forEach(function (f, i) {
          os.after(500 + i * 650, function () {
            locked[f.id] = true;
            os.setIcon(f.id, { locked: true, label: f.label + ' .locked' });
            if (i === files.length - 1)
              os.toast('ملفاتك تُقفل!', 'الدخيل يقفل ملفاتك واحدًا واحدًا. تصرّف بسرعة!', 'danger');
          });
        });
        updateGoal();
      });
    }

    /* ---------- الإعدادات: كلمة المرور، خطوتان، الخصوصية ---------- */
    function openSettings() {
      renderSettings(os.window('settings', 'الإعدادات', 'settings',
        'linear-gradient(145deg,#64748b,#3d4f63)'));
    }
    function pwScore(v) {
      var s = 0;
      if (v.length >= 8) s++;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
      if (/\d/.test(v)) s++;
      if (/[^A-Za-z0-9]/.test(v)) s++;
      return s;
    }
    function renderSettings(body) {
      var mustCutFirst = S.leaked && !S.netCutAfterLeak;
      var priv = S.privacy;
      body.innerHTML =
        '<div class="cy-sec"><h3>' + os.icon('key', 20) + ' كلمة المرور</h3>' +
        (mustCutFirst
          ? '<div class="c8l-banner c8l-banner-danger">' + os.icon('alert', 20) +
            '<span>اقطع الشبكة أولًا من أيقونة الواي فاي في الأسفل، حتى يتوقف الدخيل، ثم غيّر كلمة مرورك.</span></div>'
          : S.pwChanged
            ? '<div class="c8l-banner c8l-banner-ok">' + os.icon('check', 20) +
              '<span>كلمة مرورك جديدة وقوية، وكلمة المرور القديمة لم تعد تنفع الدخيل.</span></div>'
            : '<p class="c8l-hint" style="margin:0 0 10px">كلمة مرور قوية وفريدة لا تشاركها مع أحد أبدًا.</p>') +
        (S.pwChanged ? '' :
          '<label class="c8l-label">كلمة المرور الجديدة</label>' +
          '<div class="cy-pwrow"><input class="c8l-input" type="password" data-act="new-pass" ' +
          'autocomplete="off" placeholder="8 أحرف فأكثر، حروف وأرقام ورمز"' +
          (mustCutFirst ? ' disabled' : '') + '>' +
          '<button type="button" class="cy-eye" data-act="eye" aria-label="إظهار">' +
          os.icon('eye', 20) + '</button></div>' +
          '<div class="c8l-strength"><i data-act="strength-bar"></i></div>' +
          '<div class="c8l-strength-tx" data-act="strength-tx">اكتب كلمة مرور وشاهد قوتها</div>' +
          '<label class="c8l-label" style="margin-top:13px">أعد كتابتها</label>' +
          '<input class="c8l-input" type="password" data-act="new-pass2" autocomplete="off"' +
          (mustCutFirst ? ' disabled' : '') + '>' +
          '<button type="button" class="c8l-btn c8l-btn-block" data-act="change-pass" ' +
          'style="margin-top:14px"' + (mustCutFirst ? ' disabled' : '') + '>تغيير كلمة المرور</button>') +
        '</div>' +

        '<div class="cy-sec"><h3>' + os.icon('phone', 20) + ' التحقق بخطوتين</h3>' +
        '<div class="c8l-card" style="margin:0"><div class="c8l-switchrow" style="padding-top:2px">' +
        '<div class="c8l-sw-tx"><div class="c8l-sw-title">التحقق بخطوتين</div>' +
        '<div class="c8l-sw-sub">' + (S.twoFA
          ? 'مفعّل: لا دخول لحسابك إلا برمز يصلك أنت.'
          : 'رمز إضافي يصلك عند كل دخول، فيعجز الدخيل ولو عرف كلمة المرور.') +
        '</div></div>' +
        '<button type="button" class="c8l-switch' + (S.twoFA ? ' c8l-on' : '') +
        '" data-act="twofa-toggle" aria-label="التحقق بخطوتين"></button></div>' +
        '<div data-act="twofa-zone"></div></div></div>' +

        '<div class="cy-sec"><h3>' + os.icon('eyeOff', 20) + ' الخصوصية</h3>' +
        '<div class="c8l-card" style="margin:0">' +
        switchRow('priv', 'الحساب خاص', 'لا يرى منشوراتك إلا من توافق عليهم.', priv.priv) +
        switchRow('loc', 'مشاركة موقعي', 'إظهار مكانك لكل من يزور حسابك.', priv.loc) +
        '<div style="padding-top:13px"><div class="c8l-sw-title" style="font-weight:800">من يرى صوري؟</div>' +
        '<div class="c8l-sw-sub" style="color:#5b7186;font-size:13px;margin:2px 0 9px">صورك كنز من كنوزك الرقمية.</div>' +
        '<div class="cy-seg" data-act="photos-seg">' +
        '<button type="button" data-val="public" class="' + (priv.photos === 'public' ? 'cy-seg-on' : '') + '">الجميع</button>' +
        '<button type="button" data-val="friends" class="' + (priv.photos === 'friends' ? 'cy-seg-on' : '') + '">الأصدقاء فقط</button>' +
        '</div></div></div></div>';

      function switchRow(key, title, sub, on) {
        return '<div class="c8l-switchrow"><div class="c8l-sw-tx">' +
          '<div class="c8l-sw-title">' + title + '</div>' +
          '<div class="c8l-sw-sub">' + sub + '</div></div>' +
          '<button type="button" class="c8l-switch' + (on ? ' c8l-on' : '') +
          '" data-priv="' + key + '" aria-label="' + title + '"></button></div>';
      }

      /* قوة كلمة المرور أثناء الكتابة */
      var p1 = body.querySelector('[data-act=new-pass]');
      if (p1) {
        var bar = body.querySelector('[data-act=strength-bar]');
        var tx = body.querySelector('[data-act=strength-tx]');
        var labels = ['ضعيفة جدًا', 'ضعيفة', 'متوسطة', 'قوية', 'قوية جدًا'];
        var colors = ['#d93a3a', '#d93a3a', '#e8930c', '#1d9d63', '#1d9d63'];
        p1.addEventListener('input', function () {
          var s = p1.value ? pwScore(p1.value) : 0;
          bar.style.width = (s * 25) + '%';
          bar.style.background = colors[s];
          tx.textContent = p1.value
            ? 'قوة كلمة المرور: ' + labels[s] +
              (s < 3 ? ' — زِد طولها واخلط حروفًا كبيرة وصغيرة وأرقامًا ورمزًا مثل #' : ' — ممتازة!')
            : 'اكتب كلمة مرور وشاهد قوتها';
          tx.style.color = colors[s];
        });
        body.querySelector('[data-act=eye]').addEventListener('click', function () {
          p1.type = p1.type === 'password' ? 'text' : 'password';
        });
        body.querySelector('[data-act=change-pass]').addEventListener('click', function () {
          var p2 = body.querySelector('[data-act=new-pass2]');
          if (pwScore(p1.value) < 3) {
            os.shake(p1);
            os.toast('كلمة مرور ضعيفة', 'اجعلها 8 أحرف فأكثر، بحروف كبيرة وصغيرة وأرقام ورمز.', 'warn');
            return;
          }
          if (p1.value !== p2.value) {
            os.shake(p2);
            os.toast('الكلمتان غير متطابقتين', 'أعد كتابة كلمة المرور نفسها تمامًا.', 'warn');
            return;
          }
          S.pwChanged = true;
          os.toast('تغيّرت كلمة المرور', 'كلمة المرور التي سرقها الدخيل لم تعد تفتح حسابك.', 'ok');
          renderSettings(body);
          updateGoal();
        });
      }

      /* التحقق بخطوتين: رمز يصل الطالب ويدخله بنفسه */
      body.querySelector('[data-act=twofa-toggle]').addEventListener('click', function () {
        if (S.twoFA) return;
        if (S.leaked && !S.pwChanged) {
          os.toast('غيّر كلمة مرورك أولًا', 'ثم فعّل التحقق بخطوتين ليُطرد الدخيل نهائيًا.', 'warn');
          os.shake(body);
          return;
        }
        if (!S.twoFACode) S.twoFACode = String(100000 + Math.floor(Math.random() * 900000));
        var zone = body.querySelector('[data-act=twofa-zone]');
        zone.innerHTML =
          '<p class="c8l-hint" style="margin:12px 0 9px">أرسلنا رمزًا من 6 أرقام إلى هاتفك. أدخله هنا:</p>' +
          '<div class="cy-code-row"><input class="c8l-input" data-act="code" inputmode="numeric" ' +
          'maxlength="6" placeholder="------">' +
          '<button type="button" class="c8l-btn c8l-btn-green" data-act="code-ok">تأكيد</button></div>' +
          '<button type="button" class="cy-link" data-act="code-resend" style="font-size:14px;margin-top:8px">' +
          'لم يصلني الرمز، أعد إرساله</button>';
        sendCode();
        zone.querySelector('[data-act=code-resend]').addEventListener('click', sendCode);
        zone.querySelector('[data-act=code-ok]').addEventListener('click', function () {
          var inp = zone.querySelector('[data-act=code]');
          if (inp.value.trim() !== S.twoFACode) {
            os.shake(inp);
            os.toast('رمز غير صحيح', 'انظر في الإشعار الذي وصلك وأدخل الأرقام كما هي.', 'warn');
            return;
          }
          S.twoFA = true;
          os.toast('التحقق بخطوتين مفعّل', 'حتى لو عرف أحد كلمة مرورك، لن يدخل دون رمزك.', 'ok');
          if (S.leaked) kickAttacker();
          renderSettings(body);
          updateGoal();
        });
        function sendCode() {
          os.after(700, function () {
            os.toast('رمز التحقق', 'رمزك هو: ' + S.twoFACode + ' — لا تشاركه مع أحد.', 'info');
          });
        }
      });

      /* الخصوصية */
      body.querySelectorAll('[data-priv]').forEach(function (sw) {
        sw.addEventListener('click', function () {
          var key = sw.getAttribute('data-priv');
          S.privacy[key] = !S.privacy[key];
          sw.classList.toggle('c8l-on', S.privacy[key]);
          privacyFeedback();
        });
      });
      body.querySelectorAll('[data-act=photos-seg] button').forEach(function (b) {
        b.addEventListener('click', function () {
          S.privacy.photos = b.getAttribute('data-val');
          body.querySelectorAll('[data-act=photos-seg] button').forEach(function (x) {
            x.classList.toggle('cy-seg-on', x === b);
          });
          privacyFeedback();
        });
      });
      function privacyFeedback() {
        if (privacyDone() && !S.privacyToasted) {
          S.privacyToasted = true;
          os.toast('خصوصيتك مضبوطة', 'حسابك خاص، وموقعك مخفي، وصورك لأصدقائك فقط.', 'ok');
        }
        updateGoal();
      }
    }
    function kickAttacker() {
      os.toast('طُرد الدخيل!', 'انتهت جلسته الغريبة، وملفاتك تعود إليك.', 'ok');
      files.forEach(function (f, i) {
        os.after(450 + i * 550, function () {
          locked[f.id] = false;
          os.setIcon(f.id, { locked: false, label: f.label });
        });
      });
    }

    /* ---------- الحماية: فحص وعزل ---------- */
    function openShield() {
      renderShield(os.window('shield', 'الحماية', 'shield',
        'linear-gradient(145deg,#2fbf71,#178a4c)'));
    }
    function renderShield(body) {
      var bad = S.virus;
      var lockedCount = files.filter(function (f) { return locked[f.id]; }).length;
      body.innerHTML =
        '<div class="cy-center"><div class="cy-shield-big' + (bad ? ' cy-shield-bad' : '') + '">' +
        os.icon(bad ? 'bug' : 'shield', 52) + '</div>' +
        '<h3 style="margin:0 0 6px;font-size:20px">' +
        (bad ? 'تهديد نشط في جهازك!' : S.quarantined ? 'تم عزل التهديد' : 'جهازك محمي') + '</h3>' +
        '<p class="c8l-hint" style="margin:0 0 16px">' +
        (bad ? 'فيروس يعمل الآن: إعلانات تتكاثر والجهاز بطيء. افحص الجهاز لتعزله.'
          : S.quarantined ? 'الفيروس معزول ولا يستطيع العمل. احذف رسالته من البريد أيضًا.'
          : 'لا تهديدات معروفة. افحص الجهاز متى شككت في ملف أو رسالة.') + '</p></div>' +
        (lockedCount
          ? '<div class="c8l-banner c8l-banner-danger">' + os.icon('lock', 20) +
            '<span>' + lockedCount + ' من ملفاتك مقفلة بيد الدخيل. فكّها بتغيير كلمة المرور وتفعيل التحقق بخطوتين من الإعدادات.</span></div>'
          : '') +
        '<div data-act="scan-zone">' +
        '<button type="button" class="c8l-btn ' + (bad ? 'c8l-btn-red' : 'c8l-btn-green') +
        ' c8l-btn-block" data-act="scan">' + os.icon('search', 19) + ' فحص الجهاز الآن</button></div>';
      body.querySelector('[data-act=scan]').addEventListener('click', function () {
        if (S.scanning) return;
        S.scanning = true;
        var zone = body.querySelector('[data-act=scan-zone]');
        zone.innerHTML = '<div class="c8l-progress"><i data-act="scan-bar"></i></div>' +
          '<div class="cy-scanfile" data-act="scan-file"></div>';
        var bar = zone.querySelector('[data-act=scan-bar]');
        var fileTx = zone.querySelector('[data-act=scan-file]');
        var names = ['/واجب-العلوم.doc', '/صوري/', '/مشروعي/', '/البريد/الوارد',
                     '/النظام/التشغيل', '/التنزيلات/party-photos.zip.exe'];
        var step = 0;
        var iv = os.every(420, function () {
          step++;
          bar.style.width = Math.min(100, step * 17) + '%';
          fileTx.textContent = 'يفحص: ' + names[Math.min(step - 1, names.length - 1)];
          if (step >= 6) {
            clearInterval(iv);
            S.scanning = false;
            if (S.virus) {
              zone.innerHTML =
                '<div class="c8l-banner c8l-banner-danger">' + os.icon('bug', 20) +
                '<span>وجد الفحص فيروسًا مختبئًا في party-photos.zip.exe — الملف الذي فتحته من الرسالة المشبوهة.</span></div>' +
                '<button type="button" class="c8l-btn c8l-btn-red c8l-btn-block" data-act="quarantine">' +
                os.icon('shield', 19) + ' عزل الفيروس الآن</button>';
              os.focusWindow('shield');
              zone.querySelector('[data-act=quarantine]').scrollIntoView({ block: 'nearest' });
              zone.querySelector('[data-act=quarantine]').addEventListener('click', function () {
                S.virus = false;
                S.quarantined = true;
                clearAds();
                os.setSlow(false);
                os.setStatus(null);
                os.toast('عُزل الفيروس', 'توقفت الإعلانات وعاد الجهاز سريعًا. بلّغ عن رسالته واحذفها من البريد.', 'ok');
                renderShield(body);
                updateGoal();
              });
            } else {
              S.scannedClean = true;
              zone.innerHTML = '<div class="c8l-banner c8l-banner-ok">' + os.icon('check', 20) +
                '<span>اكتمل الفحص: لا فيروسات في جهازك.</span></div>';
            }
          }
        });
      });
    }

    updateGoal();
  }
});

/* محول لهيكلة مواد ثامن القائمة */
window.Computer8Sim = {
  mount: function (el, simId, opts) { return window.Computer8Live.mount(el, simId, opts || {}); },
  unmount: function (el) { return window.Computer8Live.unmount(el); },
  lessons: function () { return window.Computer8Live.lessonIds ? window.Computer8Live.lessonIds() : Object.keys(window.Computer8Live.lessons || {}); }
};
