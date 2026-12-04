/* Science Lab icon set v2 (staging): own drawings on a 24px grid, rounded, duotone + accent, each with its own colour pair. */
(function(){
  function D(d,x){return '<path class="t" d="'+d+'"/><path d="'+d+'"/>'+(x||'')}
  function A(d,w){return '<path class="a" d="'+d+'"'+(w?' stroke-width="'+w+'"':'')+'/>'}
  function S(d){return '<path d="'+d+'"/>'}
  var CIRC='M3 12a9 9 0 1018 0 9 9 0 10-18 0';
  var I={
   home:D("M4 11l8-7 8 7v8a2 2 0 01-2 2H6a2 2 0 01-2-2z",A("M10 21v-4.5a2 2 0 014 0V21z")),
   book:D("M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z",S("M12 6v13")+A("M7 9.5h2M15 9.5h2",2)),
   video:D("M3 7a2 2 0 012-2h9a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z",A("M17 10l4-2.5v9L17 14z")),
   gamepad:D("M6 8h12a4 4 0 014 4v2a3 3 0 01-5.2 2L15 14H9l-1.8 2A3 3 0 012 14v-2a4 4 0 014-4z",S("M7 10.5v3M5.5 12h3")+A("M16 11h.01M18.5 13h.01",2.8)),
   trophy:D("M8 4h8v5a4 4 0 01-8 0z",S("M8 6H4v1a4 4 0 004 4M16 6h4v1a4 4 0 01-4 4M12 13v4M10 17h4")+A("M8 20.5h8",2.6)),
   chart:'<rect class="t" x="4" y="12" width="4" height="8" rx="1.5"/><rect x="4" y="12" width="4" height="8" rx="1.5"/><rect class="t" x="10" y="4" width="4" height="16" rx="1.5"/><rect x="10" y="4" width="4" height="16" rx="1.5"/><rect class="a" x="16" y="9" width="4" height="11" rx="1.5"/>',
   search:'<circle class="t" cx="11" cy="11" r="7"/><circle cx="11" cy="11" r="7"/>'+A("M16.2 16.2L21 21",2.6),
   bell:D("M6 16v-5a6 6 0 0112 0v5l1.5 2h-15z",A("M10 21h4",2.6)),
   flask:'<path class="t" d="M7.4 15h9.2l2.4 4a2 2 0 01-1.8 2.9H6.8A2 2 0 015 19z"/>'+S("M9 3h6M10 3v6l-5 9.2A2 2 0 006.8 21h10.4a2 2 0 001.8-2.8L14 9V3")+A("M10.5 18h.01M14 17h.01M12.5 19.3h.01",2.6),
   ruler:D("M3 9a1 1 0 011-1h16a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1z",S("M7 8v3M11 8v4M15 8v3")+A("M19 8v4",2)),
   scale:'<path class="t" d="M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z"/>'+S("M12 4v16M7 20h10M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z")+A("M12 4h.01",3),
   thermo:D("M10 14V5a2 2 0 014 0v9a4 4 0 11-4 0z",A("M12 9v7",2)+'<circle class="a" cx="12" cy="17" r="1.8"/>'),
   leaf:D("M5 19C5 10 10 5 19 5c0 9-5 14-14 14z",S("M5 19l8-8")+A("M14 6.5c-3 .5-5 2-6.5 4.5",1.6)),
   atom:'<ellipse class="t" cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle class="a" cx="12" cy="12" r="2"/>',
   calendar:D("M4 7a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2z",S("M4 10h16M8 3v4M16 3v4")+A("M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01",2.6)),
   bulb:D("M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0012 3z",S("M10 20h4")+A("M12 7.5V11M10.5 9.5L12 11l1.5-1.5",1.8)),
   present:D("M5 4h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",S("M12 16v4M8 20h8")+A("M7.5 13v-2M11.5 13V8M15.5 13v-3",2.2)),
   pencil:D("M4 20l1-5L16 4l4 4L9 19z",S("M14 6l4 4")+A("M4 20l1-5 4 4z")),
   check:S("M5 12.5l4.5 4.5L19 7.5"),
   star:D("M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"),
   target:'<circle class="t" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle class="a" cx="12" cy="12" r="1.8"/>',
   play:D(CIRC,A("M10 8.5l6 3.5-6 3.5z")),
   cube:D("M12 3l8 4.5v9L12 21l-8-4.5v-9z",S("M4 7.5l8 4.5 8-4.5M12 12v9")+'<path class="a" style="fill-opacity:.35" d="M12 3l8 4.5-8 4.5-8-4.5z"/>'),
   laptop:D("M5 6a1 1 0 011-1h12a1 1 0 011 1v9H5z",A("M2.5 19h19",2.6)+S("M4 15h16l1.5 4h-19z")),
   list:D("M6 3h12a1 1 0 011 1v16a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z",S("M9 8h6M9 12h6")+A("M9 16h3",2.4)),
   help:D(CIRC,S("M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2")+A("M12 17h.01",2.8)),
   map:D("M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z",'<circle class="a" cx="12" cy="9.5" r="2.4"/>'),
   file:D("M6 3h8l5 5v12a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z",S("M14 3v5h5")+A("M8.5 13h7M8.5 16.5h5",2)),
   clock:D(CIRC,A("M12 7v5l3 2",2)),
   chevron:S("M6 9l6 6 6-6"),
   back:S("M9 6l-6 6 6 6")+A("M3 12h18",2),
   pause:'<rect class="t" x="5.5" y="5" width="4.5" height="14" rx="1.6"/><rect x="5.5" y="5" width="4.5" height="14" rx="1.6"/><rect class="a" x="14" y="5" width="4.5" height="14" rx="1.6"/>',
   reset:S("M4 12a8 8 0 108-8")+A("M4 4v5h5",2)+'<path class="t" d="M12 7v5l3 2" style="fill:none;stroke:var(--h);stroke-opacity:.5"/>'
  };
  var C={home:["#2f6bf0","#ffb020"],book:["#2f6bf0","#10b8a6"],video:["#7b5cff","#ff6a5b"],gamepad:["#ff6a5b","#7b5cff"],trophy:["#e89a0c","#ff6a5b"],chart:["#20b26c","#2f6bf0"],search:["#2f6bf0","#ff6a5b"],bell:["#e89a0c","#ff6a5b"],flask:["#10b8a6","#7b5cff"],ruler:["#e89a0c","#2f6bf0"],scale:["#10b8a6","#ffb020"],thermo:["#ff6a5b","#2f6bf0"],leaf:["#20b26c","#ffb020"],atom:["#7b5cff","#10b8a6"],calendar:["#2f6bf0","#ff6a5b"],bulb:["#e89a0c","#7b5cff"],present:["#ff6a5b","#2f6bf0"],pencil:["#10b8a6","#ffb020"],check:["#20b26c","#20b26c"],star:["#e89a0c","#ff6a5b"],target:["#ff6a5b","#2f6bf0"],play:["#7b5cff","#ff6a5b"],cube:["#10b8a6","#7b5cff"],laptop:["#2f6bf0","#10b8a6"],list:["#7b5cff","#20b26c"],help:["#2f6bf0","#ffb020"],map:["#20b26c","#ff6a5b"],file:["#2f6bf0","#7b5cff"],clock:["#7b5cff","#ffb020"],chevron:["#2f6bf0","#2f6bf0"],back:["#2f6bf0","#ff6a5b"],pause:["#e89a0c","#ff6a5b"],reset:["#10b8a6","#ff6a5b"],slides:["#ff6a5b","#2f6bf0"],expand:["#2f6bf0","#2f6bf0"],zoom:["#10b8a6","#7b5cff"],cursor:["#7b5cff","#ffb020"],volume:["#2f6bf0","#ff6a5b"],eye:["#7b5cff","#10b8a6"],gear:["#6b7bd6","#ffb020"],share:["#20b26c","#2f6bf0"],lock:["#e89a0c","#7b5cff"],drag:["#2f6bf0","#ff6a5b"]};
  I.slides=D("M3 5.5a2 2 0 012-2h14a2 2 0 012 2V15a2 2 0 01-2 2H5a2 2 0 01-2-2z",A("M8 20.5h8M12 17v3.5",2.2)+S("M7 13l3-3.5 2.5 2.5 2-2.5 2.5 3.5"));
  I.expand=D("M4 4h6v2H6v4H4zM20 4v6h-2V6h-4V4zM4 20v-6h2v4h4v2zM20 20h-6v-2h4v-4h2z",'');
  I.zoom='<circle class="t" cx="10.5" cy="10.5" r="6.5"/><circle cx="10.5" cy="10.5" r="6.5"/>'+A("M15.5 15.5L20.5 20.5",2.6)+S("M8 10.5h5M10.5 8v5");
  I.cursor=D("M5 3l14 7-6 2-2 6z",A("M13.5 14l4 5",2.4));
  I.volume=D("M4 9.5h3.5L12 6v12l-4.5-3.5H4z",A("M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11",2));
  I.eye=D("M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z",'<circle class="a" cx="12" cy="12" r="2.6"/>');
  I.gear=D("M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z",S("M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"));
  I.share=D("M6 12a2.5 2.5 0 100 .01",'<circle class="a" cx="18" cy="5.5" r="2.5"/><circle class="a" cx="18" cy="18.5" r="2.5"/>'+S("M8.2 11l7.6-4.2M8.2 13l7.6 4.2"));
  I.lock=D("M5 11h14v8a2 2 0 01-2 2H7a2 2 0 01-2-2z",S("M8 11V8a4 4 0 018 0v3")+A("M12 15v2",2.6));
  I.drag=D("M12 3v18M3 12h18",'')+A("M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3",1.8);
  window.UIICON=I;window.UICOL=C;
  window.uiIcon=function(n,s){var c=C[n]||["#2f6bf0","#ffb020"];return '<svg class="ui-ic" width="'+(s||20)+'" height="'+(s||20)+'" viewBox="0 0 24 24" data-ic="'+n+'" style="--h:'+c[0]+';--h2:'+c[1]+'">'+I[n]+'</svg>'};
})();
