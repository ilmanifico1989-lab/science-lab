/* Science Lab UI Pro shell (staging): bottom tabs, "more" sheet, page transitions, lesson-list sheet, duotone icon tones. */
(function(){
  // Single place to change branding for a commercial version: set to "" to hide the credit line.
  window.UI_CONFIG=window.UI_CONFIG||{credit:"إعداد الأستاذ عبد الله العالم"};
  // duotone fills for the icon set (consumed by X in the main bundle via window.UITONE)
  window.UITONE={home:"M4 11l8-7 8 7v9H4z",book:"M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z",
    video:"M3 6h18v12H3z",gamepad:"M2 8h20v10H2z",trophy:"M8 4h8v5a4 4 0 01-8 0z",flask:"M7.2 15h9.6l2.4 4a2 2 0 01-1.7 3H6.5a2 2 0 01-1.7-3z",
    thermo:"M10 14V5a2 2 0 014 0v9a4 4 0 11-4 0z",chart:"M4 20V13h4v7zM10 20V4h4v16zM16 20V9h4v11z",bell:"M6 16v-5a6 6 0 0112 0v5l2 2H4z",
    bulb:"M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0012 3z",target:"M3 12a9 9 0 1018 0 9 9 0 10-18 0",
    present:"M3 4h18v12H3z",scale:"M3 14h6l-3-7zM15 14h6l-3-7z",leaf:"M5 19C5 10 10 5 19 5c0 9-5 14-14 14z",atom:"M10 12a2 2 0 104 0 2 2 0 10-4 0",
    list:"M5 3h14v18H5z",file:"M6 3h8l4 4v14H6z",pencil:"M4 20l1-5 10-10 4 4L9 19z",star:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
    calendar:"M4 6h16v14H4z",clock:"M3 12a9 9 0 1018 0 9 9 0 10-18 0",map:"M10 12a2 2 0 104 0 2 2 0 10-4 0",play:"M3 12a9 9 0 1018 0 9 9 0 10-18 0",cube:"M12 3l8 4.5v9L12 21l-8-4.5v-9z",laptop:"M5 5h14v10H5z",ruler:"M2 8h20v8H2z"};
  var SEC=["مكتبة الوسائط","الاختبارات","التقارير والدرجات","التقارير","أدوات تحضير الدرس"];
  var IMMERSIVE=["العودة للدرس"];
  var navOrder=-1,lastTab=-1,sheet,bg,fab;
  function txt(e){return (e.innerText||"").trim().replace(/\s+/g," ")}
  function build(){
    if(sheet)return;
    bg=document.createElement("div");bg.className="ui-sheet-bg";bg.onclick=closeSheet;
    sheet=document.createElement("div");sheet.className="ui-sheet";sheet.innerHTML='<div class="grab"></div><h3>المزيد</h3><div class="tiles"></div>';
    document.addEventListener("click",function(e){
      var nb=e.target.closest&&e.target.closest(".lab-nav button,.ui-sheet .tiles button");
      if(nb&&txt(nb)!=="تدريب"){
        var ov=document.querySelector(".qb8-overlay");if(ov)ov.remove();
      }},true);
    fab=document.createElement("button");fab.className="ui-treefab";fab.type="button";fab.textContent="قائمة الدروس";fab.onclick=function(){document.body.classList.toggle("ui-tree-open")};
    document.body.append(bg,sheet,fab);
    document.addEventListener("click",function(e){var t=document.querySelector(".lab-tree");if(document.body.classList.contains("ui-tree-open")&&t&&!t.contains(e.target)&&e.target!==fab)document.body.classList.remove("ui-tree-open");
      if(document.body.classList.contains("ui-tree-open")&&t&&t.contains(e.target)&&e.target.closest("button"))setTimeout(function(){document.body.classList.remove("ui-tree-open")},250)},true);
  }
  function openSheet(){document.body.classList.add("ui-sheet-open")}
  function closeSheet(){document.body.classList.remove("ui-sheet-open")}
  function wire(){
    var nav=document.querySelector(".lab-nav");if(!nav){document.body.classList.remove("ui-has-tree");return}
    build();
    var bs=[].slice.call(nav.querySelectorAll("button:not(.ui-more)")),sec=[];
    bs.forEach(function(b){var t=txt(b);if(SEC.some(function(s){return t===s})){b.classList.add("ui-sec");if(t==="الاختبارات")b.classList.add("ui-train");sec.push(b)}else b.classList.remove("ui-sec");b.setAttribute("aria-label",t)});
    var more=nav.querySelector(".ui-more");
    if(!more){more=document.createElement("button");more.type="button";more.className="ui-more";more.setAttribute("aria-label","المزيد");
      more.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect class="ui-t" x="3" y="3" width="8" height="8" rx="2.5"/><rect x="3" y="3" width="8" height="8" rx="2.5"/><rect x="13" y="3" width="8" height="8" rx="2.5"/><rect x="3" y="13" width="8" height="8" rx="2.5"/><rect x="13" y="13" width="8" height="8" rx="2.5"/></svg><span>المزيد</span>';
      more.onclick=openSheet;nav.appendChild(more)}
    var secOn=sec.some(function(b){return b.classList.contains("on")&&!(window.innerWidth>800&&b.classList.contains("ui-train"))});more.classList.toggle("on",secOn);
    // logout lives in the sheet on phones
    var lo=document.querySelector(".lab-top .lab-btn.is-primary");
    var sk=sec.map(txt).join("|")+(lo?"|"+txt(lo):"");
    // rebuild sheet tiles
    var tiles=sheet.querySelector(".tiles");var key=sk;
    if(tiles.dataset.k!==key){tiles.dataset.k=key;tiles.innerHTML="";sec.sort(function(a,b){return (txt(b)==="تدريب")-(txt(a)==="تدريب")});sec.forEach(function(b){var t=document.createElement("button");if(txt(b)==="تدريب")t.className="ui-feat";t.type="button";
      var ic=b.querySelector("svg");t.innerHTML='<span class="ib">'+(ic?ic.outerHTML:"")+'</span><span>'+txt(b)+'</span>';
      t.onclick=function(){closeSheet();var nm=txt(b);var cur=[].filter.call(document.querySelectorAll(".lab-nav button:not(.ui-more)"),function(x){return txt(x)===nm})[0];(cur||b).click()};tiles.appendChild(t)});
      var st=document.createElement('button');st.type='button';st.innerHTML='<span class="ib">'+window.uiIcon('star',24)+'</span><span>الإعدادات</span>';st.onclick=function(){closeSheet();openName(false)};tiles.appendChild(st);
      if(lo){var o=document.createElement('button');o.type='button';o.innerHTML='<span class="ib"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 8l-4 4 4 4M6 12h10"/></svg></span><span>'+txt(lo)+'</span>';o.onclick=function(){closeSheet();(document.querySelector(".lab-top .lab-btn.is-primary")||lo).click()};tiles.appendChild(o)}}
    // transitions: direction by tab index
    var all=[].slice.call(nav.querySelectorAll("button:not(.ui-more)")),idx=all.findIndex(function(b){return b.classList.contains("on")});
    if(idx!==lastTab&&lastTab!==-1){var c=document.querySelector(".lab-center");if(c){var cls=idx>lastTab?"ui-enter-f":"ui-enter-b";c.classList.remove("ui-enter-f","ui-enter-b");void c.offsetWidth;c.classList.add(cls);setTimeout(function(){c.classList.remove(cls)},700)}}
    lastTab=idx;
    var cur=all[idx],ct=cur?txt(cur):"",M={"الرئيسية":"blue","الدروس":"lilac","الأنشطة":"peach","الاختبارات":"mint","تدريب":"sun","مكتبة الوسائط":"blue","التقارير والدرجات":"rose","التقارير":"rose","أدوات تحضير الدرس":"mint"};
    if(more&&more.classList.contains("on")){var on2=sec.find(function(b){return b.classList.contains("on")});if(on2)ct=txt(on2)}
    var tone="s-"+(M[ct]||"blue");if(document.body.getAttribute("data-tone")!==tone){document.body.setAttribute("data-tone",tone)}
    // lesson list on phone
    document.body.classList.toggle("ui-has-tree",!!document.querySelector(".lab-tree")&&!document.querySelector(".hd")&&idx===1);
    all.forEach(function(b){var sp=b.querySelector("span");if(sp&&sp.textContent==="الأنشطة والألعاب")sp.textContent="الأنشطة"});
    // immersive: hide tab bar while a lesson tool (experiment, slides, quiz...) is open
    var c2=document.querySelector(".lab-center");var inTool=!!(c2&&[].some.call(c2.querySelectorAll("button"),function(b){return IMMERSIVE.indexOf(txt(b))>=0}));
    document.body.classList.toggle("ui-immersive",inTool&&window.innerWidth<=800);
  }

  var PILL={"تجربة":["exp","flask"],"لعبة":["game","gamepad"],"لعبة مراجعة":["rev","target"],"نشاط":["act","pencil"],"فيديو":["vid","video"],"عرض تقديمي":["slide","present"],"ابدأ الاختبار":["q","list"],"أسئلة الكتاب":["book","book"]};
  function lum(c){var m=c.match(/[\d.]+/g);if(!m)return 1;var a=m.length>3?+m[3]:1;if(a<.4)return 1;return (0.299*m[0]+0.587*m[1]+0.114*m[2])/255}
  function bgOf(e){for(var i=0;i<4&&e&&e.nodeType===1;i++,e=e.parentElement){var c=getComputedStyle(e).backgroundColor;var m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>=.4))return c;if(getComputedStyle(e).backgroundImage!=="none")return "rgb(40,70,200)"}return "rgb(255,255,255)"}

  var THUMB={
   exp:'<svg class="ui-th" data-ui="1" viewBox="0 0 120 70" aria-hidden="true"><defs><linearGradient id="gE" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#10b8a6"/><stop offset="1" stop-color="#2f6bf0"/></linearGradient></defs><rect width="120" height="70" fill="url(#gE)"/><circle cx="104" cy="10" r="22" fill="#fff" opacity=".12"/><circle cx="14" cy="64" r="20" fill="#fff" opacity=".1"/><path d="M52 12h16M55 12v16L44 52a5 5 0 004.4 7.4h23.2A5 5 0 0076 52L65 28V12" fill="#fff" fill-opacity=".92" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M47.5 46h25l4 7a4 4 0 01-3.5 6H47a4 4 0 01-3.5-6z" fill="#7b5cff"/><circle cx="55" cy="52" r="2.2" fill="#fff"/><circle cx="64" cy="50" r="1.8" fill="#fff"/><circle cx="60" cy="20" r="2" fill="#ffd36b"/><circle cx="86" cy="26" r="3" fill="#ffd36b"/><circle cx="30" cy="22" r="2.4" fill="#fff" opacity=".8"/><rect x="82" y="44" width="26" height="5" rx="2.5" fill="#fff" opacity=".4"/><circle cx="96" cy="46.5" r="4.5" fill="#ffb020" stroke="#fff" stroke-width="1.5"/></svg>',
   slides:'<svg class="ui-th" data-ui="1" viewBox="0 0 120 70" aria-hidden="true"><defs><linearGradient id="gS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6a5b"/><stop offset="1" stop-color="#ffb020"/></linearGradient></defs><rect width="120" height="70" fill="url(#gS)"/><circle cx="12" cy="8" r="22" fill="#fff" opacity=".13"/><circle cx="108" cy="64" r="22" fill="#fff" opacity=".12"/><rect x="20" y="10" width="80" height="46" rx="7" fill="#fff"/><rect x="28" y="18" width="30" height="5" rx="2.5" fill="#2f6bf0"/><rect x="28" y="27" width="22" height="3.5" rx="1.75" fill="#d6def2"/><rect x="28" y="34" width="26" height="3.5" rx="1.75" fill="#d6def2"/><rect x="66" y="40" width="7" height="10" rx="2" fill="#10b8a6"/><rect x="76" y="30" width="7" height="20" rx="2" fill="#7b5cff"/><rect x="86" y="22" width="7" height="28" rx="2" fill="#ff6a5b"/><path d="M60 56v7M50 63h20" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="60" r="0" fill="#fff"/></svg>',
   video:'<svg class="ui-th" data-ui="1" viewBox="0 0 120 70" aria-hidden="true"><defs><linearGradient id="gV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b5cff"/><stop offset="1" stop-color="#e0509a"/></linearGradient></defs><rect width="120" height="70" fill="url(#gV)"/><circle cx="104" cy="12" r="22" fill="#fff" opacity=".12"/><circle cx="10" cy="62" r="20" fill="#fff" opacity=".1"/><g fill="#fff" opacity=".35"><rect x="8" y="8" width="6" height="4" rx="1"/><rect x="8" y="18" width="6" height="4" rx="1"/><rect x="8" y="28" width="6" height="4" rx="1"/><rect x="8" y="38" width="6" height="4" rx="1"/><rect x="8" y="48" width="6" height="4" rx="1"/><rect x="8" y="58" width="6" height="4" rx="1"/><rect x="106" y="8" width="6" height="4" rx="1"/><rect x="106" y="18" width="6" height="4" rx="1"/><rect x="106" y="28" width="6" height="4" rx="1"/><rect x="106" y="38" width="6" height="4" rx="1"/><rect x="106" y="48" width="6" height="4" rx="1"/><rect x="106" y="58" width="6" height="4" rx="1"/></g><circle cx="60" cy="35" r="19" fill="#fff"/><path d="M54 26.5l16 8.5-16 8.5z" fill="#7b5cff" stroke="#7b5cff" stroke-width="3" stroke-linejoin="round"/><rect x="24" y="58" width="72" height="4" rx="2" fill="#fff" opacity=".35"/><rect x="24" y="58" width="30" height="4" rx="2" fill="#ffd36b"/></svg>'};
  function thumbs(){document.querySelectorAll(".lab-th").forEach(function(d){var k=d.classList.contains("exp")?"exp":d.classList.contains("slides")?"slides":d.classList.contains("video")?"video":null;if(!k)return;var sv=d.querySelector("svg:not(.ui-ic)");if(sv&&sv.getAttribute("data-ui"))return;if(sv)sv.outerHTML=THUMB[k];else d.insertAdjacentHTML("afterbegin",THUMB[k]);var pl=d.querySelector(".lab-play");if(pl)pl.style.display="none"})}

  function loginIcons(){
    var lg=document.querySelector(".lg");if(!lg)return;
    var ic=["book","flask","gamepad","trophy","bulb"];
    lg.querySelectorAll(".lg-chips b:not([data-ic])").forEach(function(b,i){b.setAttribute("data-ic","1");b.insertAdjacentHTML("afterbegin",window.uiIcon(ic[i%ic.length],20))});
    lg.querySelectorAll(".lg-tabs button:not([data-ic])").forEach(function(b,i){b.setAttribute("data-ic","1");b.insertAdjacentHTML("afterbegin",window.uiIcon(i===0?"book":"pencil",18))});
  }
  function decorate(){thumbs();loginIcons();
    document.querySelectorAll("svg.ui-ic:not([data-d])").forEach(function(sv){sv.setAttribute("data-d","1");
      var p=sv.parentElement;if(!p)return;var c=bgOf(p);
      if(lum(c)<.62){sv.classList.add("mono");return}
      if(p.children.length===1&&!p.classList.contains("ui-chip")&&p.tagName!=="BUTTON"||(p.tagName==="I"&&p.children.length===1)){var cs=getComputedStyle(p);if(cs.backgroundColor==="rgba(0, 0, 0, 0)"&&p.offsetWidth>=30&&p.offsetWidth<=64&&!p.closest(".lab-nav"))p.classList.add("ui-chip");sv.style.setProperty("--h",sv.style.getPropertyValue("--h"))}
    });
    var qs=document.querySelectorAll(".hd-q");if(qs.length&&!document.querySelector(".hd-q.ui-q-train")){var last=qs[qs.length-1],cl=last.cloneNode(true);cl.classList.add("ui-q-train");cl.style.background="#0fae9e";cl.innerHTML=window.uiIcon("target",22)+"تدريب متنوع";cl.onclick=function(){var nb=[].slice.call(document.querySelectorAll(".lab-nav button")).find(function(x){return txt(x)==="تدريب"});if(nb)nb.click()};last.parentNode.appendChild(cl)}
    document.querySelectorAll(".lab-hub-btns .lab-btn:not([data-pl])").forEach(function(b){b.setAttribute("data-pl","1");var k=PILL[txt(b)];if(k){b.classList.add("ui-p-"+k[0]);b.insertAdjacentHTML("afterbegin",window.uiIcon(k[1],17))}});
  }

  // ---- welcome card + settings (name stored on this device only) ----
  var NK="sl_name",SK="sl_name_skip";
  function getName(){try{return localStorage.getItem(NK)||""}catch(e){return ""}}
  function setName(v){try{v?localStorage.setItem(NK,v):localStorage.removeItem(NK);localStorage.removeItem(SK)}catch(e){}}
  function esc(t){return t.replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function artHTML(){return '<div class="art"><i class="orb" style="width:180px;height:180px;right:-50px;top:-70px"></i><i class="orb" style="width:120px;height:120px;left:-30px;bottom:-50px"></i><span class="mini" style="right:34px;bottom:26px">'+window.uiIcon("bulb",22)+'</span><span class="mini" style="left:36px;top:24px">'+window.uiIcon("atom",22)+'</span><span class="ic">'+window.uiIcon("flask",46)+'</span></div>'}
  function openName(first){
    if(document.querySelector(".ui-wel-bg"))return;
    var bg=document.createElement("div");bg.className="ui-wel-bg";
    var cur=getName();
    bg.innerHTML='<div class="ui-wel" role="dialog" aria-modal="true">'+artHTML()+'<div class="body"><h2>'+(first?"أهلاً بيك في مختبر العلوم":"اسمك")+'</h2><p>'+(first?"شنو نناديك؟ اكتب اسمك وباش نرحّب بيك بيه كل مرة تدخل.":"غيّر الاسم اللي يظهر في الصفحة الرئيسية.")+'</p><input type="text" maxlength="24" autocomplete="off" placeholder="اكتب اسمك هنا" value="'+esc(cur)+'"><button type="button" class="go">'+(first?"يلّا نبدأ":"حفظ")+'</button>'+(first?'<button type="button" class="skip">تخطّى الحين</button><div class="note">الاسم يتحفظ على جهازك فقط، وتقدر تغيّره من «المزيد ثم الإعدادات».</div>':'<button type="button" class="skip">'+(cur?"مسح الاسم":"إلغاء")+'</button>')+'</div>'+(window.UI_CONFIG.credit?'<div class="credit">'+esc(window.UI_CONFIG.credit)+'</div>':'')+'</div>';
    document.body.appendChild(bg);
    var inp=bg.querySelector("input"),go=bg.querySelector(".go"),sk=bg.querySelector(".skip");
    function upd(){go.disabled=!inp.value.trim()}upd();inp.oninput=upd;
    function done(){bg.remove();applyName()}
    go.onclick=function(){var v=inp.value.trim();if(!v)return;setName(v);done()};
    inp.onkeydown=function(e){if(e.key==="Enter")go.click()};
    sk.onclick=function(){if(first){try{localStorage.setItem(SK,"1")}catch(e){}}else if(cur){setName("")}done()};
    if(!first||window.innerWidth>800)setTimeout(function(){inp.focus()},300);
  }
  function applyName(){
    var n=getName();
    document.querySelectorAll(".hd-hero").forEach(function(h){
      var el=[].slice.call(h.querySelectorAll("*")).find(function(e){return e.children.length===0&&/مرحب/.test(e.textContent)&&e.id!=="x"});
      if(!el)return;
      if(!el.dataset.orig)el.dataset.orig=el.textContent;
      el.textContent=n?("أهلاً "+n+"، "+el.dataset.orig):el.dataset.orig;
    });
  }
  var welcomed=false;
  function welcome(){
    if(!document.querySelector(".lab-nav")){welcomed=false;return}
    applyName();
    var hd=document.querySelector('.hd');if(hd&&window.UI_CONFIG.credit&&!hd.querySelector('.ui-credit')){var c=document.createElement('div');c.className='ui-credit';c.textContent=window.UI_CONFIG.credit;hd.appendChild(c)}
    if(!welcomed){welcomed=true;var skipped=false;try{skipped=localStorage.getItem(SK)==="1"}catch(e){}
      if(!getName()&&!skipped)setTimeout(function(){openName(true)},500)}
  }
  window.uiOpenName=openName;
  var CTL={"السابق":["chevron","ui-flipL"],"التالي":["chevron","ui-flipR"],"ملء الشاشة":["expand"],"تصغير":["zoom","ui-zout"],"تكبير":["zoom"],"لعبة جديدة":["reset"]};
  function ctlIcons(){var bs=document.querySelectorAll("button:not([data-ctl])");for(var i=0;i<bs.length;i++){var b=bs[i],t=(b.textContent||"").trim(),m=CTL[t];if(!m||!window.uiIcon||b.closest(".lab-nav"))continue;b.setAttribute("data-ctl","1");var w=document.createElement("span");w.className="ui-ctl "+(m[1]||"");w.innerHTML=window.uiIcon(m[0],18);b.insertBefore(w,b.firstChild);}}
  var pend=0;function sched(){if(pend)return;pend=requestAnimationFrame(function(){pend=0;try{wire();decorate();welcome();ctlIcons()}catch(e){}})}
  new MutationObserver(sched).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});
  sched();
})();
