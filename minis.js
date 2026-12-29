/*
 * BOOBADOKU: MINI GAMES
 * ------------------------------------------------------------
 * Dinner Rush (MINIS.dinner) and Who Did It? (MINIS.who). When they show up is in config.js (minis).
 * Each draws itself into el, uses kit for faces, voices and sounds (the engine gives it), and calls
 * done({ head, stars, line, who, facts }) at the end, or done(null) when the player leaves.
 */
(function () {
var CSS = `
.mini{font-weight:700;font-size:16px;line-height:1.4;color:#fff6fb;text-align:left;position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:10px 12px 8px;user-select:none;-webkit-user-select:none;touch-action:manipulation;overflow:hidden}
.mini button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mini .mbar{display:flex;align-items:center;gap:12px;min-height:30px;font-weight:800}
.mini .mtime{flex:1;height:18px;border-radius:9px;background:#130b1c;overflow:hidden;padding:3px}
.mini .mtime i{display:block;height:100%;border-radius:6px;background:#3fc0a6;transform-origin:0 50%}
.mini .mtime.low i{background:#f28a55}
.mini .mscore{min-width:54px;text-align:right;font-size:26px;line-height:1}
.mini .mhost{display:flex;align-items:center;gap:10px;height:64px;flex:none}
.mini .mface{flex:none;width:54px}
.mini .mface svg{display:block;width:100%}
.mini .mhost p{margin:0;flex:1;background:#352546;border:3px solid #6d5191;border-radius:18px;padding:7px 13px;font-size:15.5px;line-height:1.25;font-weight:700;font-style:italic;min-height:52px;display:flex;align-items:center}
.mini .diner{position:relative;flex:1;min-height:196px;border-radius:22px;overflow:hidden;border:4px solid #130b1c}
.mini .wall{position:absolute;inset:0;width:100%;height:100%}
.mini .wall text{font-family:inherit}
.mini .seats{position:absolute;left:4px;right:4px;top:0;bottom:30px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end}
.mini .counter{position:absolute;left:0;right:0;bottom:0;height:34px;background:#d8567e;border-top:7px solid #ffe3ec;pointer-events:none}
.mini .mguest{grid-row:1;position:relative;display:flex;flex-direction:column;align-items:center;animation:mgpopin .28s cubic-bezier(.3,1.6,.6,1)}
.mini .mwho{width:min(92px,86%)}
.mini .mwho svg{display:block;width:100%;overflow:visible}
.mini .mguest.wide .mwho{width:min(150px,58%)}
.mini .want{min-height:48px;max-width:98%;margin-bottom:8px;background:#fffaf4;color:#3a1f3d;border:3px solid #3b2f4a;border-radius:15px;padding:3px 7px;display:flex;gap:6px;align-items:center;justify-content:center;font-size:13.5px;line-height:1.12;font-weight:800;text-align:center;overflow-wrap:anywhere}
.mini .want svg{width:52px;height:42px;display:block}
.mini .gname{position:absolute;bottom:-26px;z-index:2;font-size:14px;font-weight:800;color:#fff;text-shadow:0 1px 3px #0008}
.mini .tips{position:absolute;top:-13px;display:flex;gap:4px}
.mini .tips i{width:11px;height:11px;border-radius:50%;background:#130b1c99}
.mini .tips i.on{background:#f2bd4e;box-shadow:0 0 0 2px #3b2f4a}
.mini .mguest.no{animation:mgshake .3s}
.mini .mguest.fed .mwho{animation:mgmunch .22s 3 alternate}
.mini .pop{position:absolute;top:34%;z-index:3;font-size:25px;font-weight:900;color:#ffe08a;text-shadow:0 2px 0 #130b1c,0 0 8px #130b1c;white-space:nowrap;animation:mgrise .7s ease-out forwards}
.mini .tray{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;flex:none}
.mini .tray button{height:82px;border-radius:18px;background:#fbe9d2;color:#3a1f3d;box-shadow:0 5px 0 #130b1c;font-size:13.5px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;margin-bottom:5px}
.mini .tray svg{width:62px;height:49px;pointer-events:none}
.mini .tray button[aria-pressed=true]{background:#f2bd4e;transform:translateY(4px);box-shadow:0 1px 0 #130b1c,0 0 0 4px #fff}
.mini .tray.nudge{animation:mgshake .3s}
.mini .thief{position:absolute;right:16px;bottom:96px;width:118px;z-index:5;animation:mgthief 1.5s ease-in-out both;pointer-events:none}
.mini .thief b{position:absolute;left:-46px;top:6px;background:#fffaf4;color:#3a1f3d;border-radius:14px;padding:4px 11px;font-style:italic}
.mini .mquit{flex:none;align-self:center;min-height:36px;padding:0 22px;font-size:15px;font-weight:700;color:#cbb6de}
.mini .mcase{flex:1;font-size:17px;line-height:1.15}
.mini .mdots{display:flex;gap:5px}
.mini .mdots i{width:18px;height:18px;border-radius:50%;border:3px solid #6d5191}
.mini .mdots .hit{background:#3fc0a6;border-color:#3fc0a6}
.mini .mdots .miss{background:#f0629a;border-color:#f0629a}
.mini .room{position:relative;flex:1;min-height:110px;border-radius:22px;overflow:hidden;border:4px solid #130b1c}
.mini .room>svg{position:absolute;inset:0;width:100%;height:100%}
.mini .room.bang{animation:mgshake .3s}
.mini .shadow .leg.b,.mini .up .shadow .leg{opacity:0}
.mini .up .shadow .leg.b{opacity:1}
.mini .lineup{flex:none;height:218px;border-radius:18px;border:4px solid #130b1c;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:1fr 1fr;background:repeating-linear-gradient(#e9e0d2 0 22px,#b9aa98 22px 25px)}
.mini .lineup.shut{background:repeating-linear-gradient(#4b3566 0 12px,#3d2a55 12px 15px)}
.mini .sus{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;padding:0 5px 4px!important;border-radius:12px!important}
.mini .mug{width:68px}
.mini .mug svg{display:block;width:100%;overflow:visible}
.mini .plate{width:100%;background:#130b1c;color:#fff;border-radius:7px;font-size:13px;font-weight:800;padding:3px 1px;line-height:1.1;text-align:center}
.mini .sus[aria-pressed=true]{background:#f2bd4ecc!important}
.mini .sus.guilty{background:#3fc0a6!important}
.mini .sus.guilty .mug{animation:mgmunch .25s 4 alternate}
.mini .sus.framed{background:#f0629a!important}
.mini .macts{display:flex;gap:10px;flex:none}
.mini .mbtn{flex:1.5;min-height:54px;border-radius:20px;background:#d64882;color:#fff;font:inherit;font-size:17px;line-height:1.1;font-weight:800;box-shadow:0 5px 0 #130b1c;margin-bottom:5px;border:0;padding:4px 10px;cursor:pointer}
.mini .mbtn.alt{flex:1;background:#4a3560}
.mini .mbtn:disabled{opacity:.5}
@keyframes mgpopin{from{transform:translateY(70%);opacity:0}}@keyframes mgshake{25%{transform:translateX(-7px)}50%{transform:translateX(7px)}75%{transform:translateX(-4px)}}@keyframes mgmunch{to{transform:translateY(-9px) rotate(3deg)}}@keyframes mgrise{to{transform:translateY(-44px);opacity:0}}@keyframes mgthief{0%,100%{transform:translateY(150%)}30%,65%{transform:none}}
@media(max-width:345px){.mini .mhost p{font-size:13.5px}.mini .mcase{font-size:15px}.mini .lineup{height:200px}.mini .mug{width:60px}.mini .tray button{font-size:11.5px}}
.mini .tray button{touch-action:none}
.mini .tray button.out{opacity:.45}
.mini .mguest.hot .mwho{transform:scale(1.1)}
.mini .mguest.hot .want{background:#ffe08a}
.mini .carry{position:absolute;left:-46px;top:-82px;width:92px;z-index:9;pointer-events:none;filter:drop-shadow(0 7px 5px #0009)}
.mini .carry svg{width:100%;display:block}
@media (prefers-reduced-motion:reduce){.mini *{animation:none!important}}
`;
function dress() { if (!document.querySelector('#minicss')) { var s = document.createElement('style'); s.id = 'minicss'; s.textContent = CSS; document.head.appendChild(s); } }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* timers that stop while the phone is locked or another app is open, and all end together */
function clock() {
  var jobs = [], live = true, last = performance.now(), each = null;
  requestAnimationFrame(function tick(t) {
    if (!live) return;
    var d = Math.max(0, Math.min(100, t - last)); last = t;
    jobs.slice().forEach(function (j) { j.left -= d; if (j.left <= 0) { var i = jobs.indexOf(j); if (i >= 0) { jobs.splice(i, 1); j.f(); } } });
    if (live && each) each(d);
    requestAnimationFrame(tick);
  });
  return { after: function (ms, f) { var j = { left: ms, f: f }; jobs.push(j); return j; }, drop: function (j) { var i = jobs.indexOf(j); if (i >= 0) jobs.splice(i, 1); }, each: function (f) { each = f; }, stop: function () { live = false; jobs = []; } };
}
function bubble(kit, el) {
  return function (who, text) { el.innerHTML = '<span class="mface">' + kit.art(who === 'gene' ? 'geneyell' : who) + '</span><p></p>'; el.lastChild.textContent = text; };
}

/* ================= DINNER RUSH ================= */
var K = '#3b2f4a', O = ' stroke="' + K + '" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';
function pic(s) { return '<svg viewBox="0 0 100 80" aria-hidden="true">' + s + '</svg>'; }
var FOODS = {
  hotdog: ['Hot dog', pic('<path d="M12 48 Q12 28 30 28 H70 Q88 28 88 48 Q88 62 72 62 H28 Q12 62 12 48 Z" fill="#e0a456"' + O + '/><rect x="4" y="30" width="92" height="19" rx="9.5" fill="#d1493f"' + O + '/><path d="M16 40 q6 -8 12 0 t12 0 t12 0 t12 0 t12 0 t10 -2" fill="none" stroke="#ffd23f" stroke-width="4.500" stroke-linecap="round"/><path d="M14 52 Q16 62 28 62 H72 Q84 62 86 52 Q70 57 50 57 T14 52 Z" fill="#f2c078"/>')],
  burger: ['Cheeseburger', pic('<path d="M16 34 Q18 10 50 10 Q82 10 84 34 Z" fill="#dd9440"' + O + '/><path d="M36 20 l5 2 M54 17 l5 1 M66 24 l4 2 M46 27 l5 0" stroke="#fff3d6" stroke-width="3" stroke-linecap="round"/><path d="M12 38 q6 8 13 0 t13 0 t13 0 t13 0 t13 0 t11 0 V34 H12 Z" fill="#6bbf4a"' + O + '/><rect x="13" y="42" width="74" height="13" rx="6" fill="#6b3a26"' + O + '/><path d="M20 41 H80 L70 52 L60 42 Z" fill="#ffc531"' + O + '/><path d="M17 56 H83 Q83 72 70 72 H30 Q17 72 17 56 Z" fill="#dd9440"' + O + '/>')],
  berry: ['Fruit', pic('<path d="M50 74 Q20 56 22 34 Q26 20 50 22 Q74 20 78 34 Q80 56 50 74 Z" fill="#e8394f"' + O + '/><path d="M50 24 L30 16 L38 27 L28 32 L44 31 L50 38 L56 31 L72 32 L62 27 L70 16 Z" fill="#4fa84a"' + O + '/><path d="M50 22 V9" fill="none"' + O + '/><path d="M36 42 v3 M50 47 v3 M64 42 v3 M42 56 v3 M58 56 v3" stroke="#ffe08a" stroke-width="3.500" stroke-linecap="round"/>')],
  cream: ['Whipped cream', pic('<rect x="34" y="30" width="32" height="44" rx="6" fill="#4b7fe0"' + O + '/><rect x="34" y="46" width="32" height="15" fill="#fff"/><path d="M34 46 h32 M34 61 h32" stroke="' + K + '" stroke-width="2"/><path d="M40 30 V24 Q50 18 60 24 V30 Z" fill="#e7e2ee"' + O + '/><path d="M46 21 L48 11 H54 L55 21 Z" fill="#d1493f"' + O + '/><path d="M54 12 q8 -10 15 -2 q12 -4 12 6 q8 6 -2 11 q-9 5 -14 -2 q-9 1 -8 -7 z" fill="#fffdf8"' + O + '/>')],
  pizza: ['Pizza', pic('<path d="M12 22 Q50 2 88 22 L52 74 Q50 77 48 74 Z" fill="#ffca4b"' + O + '/><path d="M12 22 Q50 2 88 22 Q90 30 83 30 Q50 14 17 30 Q10 30 12 22 Z" fill="#c9803a"' + O + '/><circle cx="38" cy="34" r="7" fill="#cf4337"/><circle cx="62" cy="36" r="7" fill="#cf4337"/><circle cx="50" cy="54" r="6" fill="#cf4337"/>')],
  fish: ['Fish', pic('<path d="M72 40 L94 22 Q90 40 94 58 Z" fill="#3a8fc4"' + O + '/><path d="M6 42 Q26 14 54 20 Q72 26 78 40 Q70 58 50 62 Q24 66 6 42 Z" fill="#62b8e6"' + O + '/><path d="M34 26 Q42 41 34 58" fill="none"' + O + '/><circle cx="22" cy="37" r="4.500" fill="#fff"/><circle cx="21" cy="37" r="2.800" fill="' + K + '"/><path d="M46 34 q5 6 0 12 M58 34 q5 6 0 12" fill="none" stroke="#2f7dad" stroke-width="3" stroke-linecap="round"/>')]
};
var IDS = Object.keys(FOODS);
var USUAL = { rikki: 'hotdog', zack: 'burger', buttercup: 'berry', rogerdog: 'cream' };
var WALKINS = ['charley', 'meathead', 'daisy', 'ted', 'peggy', 'waylon', 'kody', 'mollie', 'rex', 'lucy', 'kelsey', 'stanley', 'maggie', 'maggiemom', 'dorothy', 'patrick', 'polly', 'tyson'];
var THANKS = { rikki: 'Bribe accepted.', zack: 'My compliments to the drive-thru.', buttercup: 'I\'ll keep this in my face.', rogerdog: 'WORTH IT.', bella: 'FOOOOOOOOD!', charley: 'Best meal ever!', meathead: 'PROTEIN!', daisy: 'Oh! I had a mouth!', ted: 'Now we cuddle.', peggy: '*happy snort*', waylon: 'Hug later!', kody: 'I\'ll have what Charley had.', mollie: 'Room for more!', rex: 'Eating while running!', lucy: 'I\'ll thank the Academy.', kelsey: 'Dance dance!', stanley: 'Delightful.', maggie: 'I\'m so excited!', maggiemom: 'Eight more to go, please.', dorothy: 'COCK A DOODLE YUM!', patrick: 'My regards to the chef.', polly: 'Put it on my tab.', tyson: 'Good. Solid. Thanks.', cunty: 'Adequate.' };
var CLYDE = ['My bowl is empty.', 'I have never eaten.', 'Still empty. Look.', 'Who was that other cat?', 'It\'s been years.'];

function dinner(el, kit, done) {
  dress();
  var T = clock(), LEN = 45000, left = LEN, points = 0, served = 0, roll = 0, best = 0, hand = null, seats = [null, null, null], over = false, clydes = 0;
  el.innerHTML = '<div class="mini dinner"><div class="mbar"><b class="mtime"><i></i></b><span class="mscore">0</span></div><div class="mhost"></div>' +
    '<div class="diner"><svg class="wall" viewBox="0 0 400 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' + wall() + '</svg><div class="seats"></div><div class="counter"></div></div>' +
    '<div class="tray"></div><button class="mquit">Leave</button></div>';
  var $ = function (s) { return el.querySelector(s); }, row = $('.seats'), tray = $('.tray'), say = bubble(kit, $('.mhost'));
  var order = shuffle(IDS);
  function wall() {
    var s = '<rect width="400" height="260" fill="#3d1f4d"/><rect y="150" width="400" height="110" fill="#5a2a5c"/>', i;
    for (i = 0; i < 20; i++) s += '<rect x="' + (i * 20) + '" y="' + (i % 2 ? 150 : 160) + '" width="20" height="10" fill="#f6d9e4" opacity=".8"/>';
    return s + '<rect x="82" y="14" width="236" height="50" rx="25" fill="#23112f" stroke="#ff7fb2" stroke-width="4"/><text x="200" y="49" text-anchor="middle" font-size="29" font-weight="900" fill="#ffd1e2" textLength="196" lengthAdjust="spacingAndGlyphs">FOOOOOOOOD</text>';
  }
  function drawTray() {
    tray.innerHTML = order.map(function (f) { return '<button data-f="' + f + '" aria-pressed="' + (hand === f) + '">' + FOODS[f][1] + '<span>' + FOODS[f][0] + '</span></button>'; }).join('');
  }
  function grab(f) { hand = hand === f ? null : f; [].forEach.call(tray.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.f === hand)); }); }
  function here(id) { return seats.some(function (g) { return g && g.id === id; }); }
  function sit(id, at) {
    var gene = id === 'gene', any = id === 'bella' || id === 'clyde' || id === 'cunty', need = gene ? shuffle(IDS).slice(0, 2) : any ? ['any'] : [USUAL[id] || pick(IDS)];
    var g = { id: id, need: need, at: at, age: 0 };
    seats[at] = g; if (gene) seats[at + 1] = g;
    g.el = document.createElement('button'); g.el.className = 'mguest' + (gene ? ' wide' : ''); g.el.style.gridColumn = (at + 1) + (gene ? ' / span 2' : '');
    g.el.setAttribute('aria-label', kit.name(id));
    g.el.innerHTML = '<span class="want"></span><span class="mwho">' + kit.art(gene ? 'geneyell' : id) + '</span><span class="gname"></span><span class="tips"><i></i><i></i><i></i></span>';
    g.el.querySelector('.gname').textContent = kit.name(id);
    want(g); row.appendChild(g.el); g.el.onclick = function () { serve(g); };
    if (gene) { say('gene', 'MOVE OVER! I\'M TWO CUSTOMERS!'); kit.voice('gene'); }
    if (id === 'cunty') { say('cunty', 'Feed me first and nobody gets hurt.'); kit.voice('cunty'); }
  }
  function want(g) {
    var w = g.el.querySelector('.want');
    if (g.id === 'bella') w.textContent = 'FOOOOOOOOD'; else if (g.id === 'clyde') w.textContent = CLYDE[Math.min(clydes, CLYDE.length - 1)]; else if (g.id === 'cunty') w.textContent = 'Now.';
    else w.innerHTML = g.need.map(function (f) { return FOODS[f][1]; }).join('');
  }
  function worth(g) { return g.age < 4500 ? 3 : g.age < 8500 ? 2 : 1; }
  function serve(g) {
    if (over || g.gone) return;
    if (!hand) { kit.sfx.tap(); wiggle(tray, 'nudge'); return; }
    var i = g.need[0] === 'any' ? 0 : g.need.indexOf(hand);
    if (i < 0) { roll = 0; g.age += 1500; kit.sfx.bad(); wiggle(g.el, 'no'); grab(null); if (points > 0) { points--; $('.mscore').textContent = points; pop(g, '-1'); } return; }
    g.need.splice(i, 1); grab(null); roll++; best = Math.max(best, roll); kit.sfx.good(roll - 1);
    var p = worth(g); if (g.id === 'cunty') p = p === 3 ? 6 : 1; if (roll % 5 === 0) p += 2;
    points += p; served++; $('.mscore').textContent = points; pop(g, '+' + p + (roll % 5 === 0 ? ' On a roll!' : ''));
    if (g.need.length) { want(g); return; }
    g.gone = true; kit.voice(g.id);
    g.el.querySelector('.want').textContent = g.id === 'gene' ? 'BOTH WERE FOR ME!' : g.id === 'clyde' ? 'That wasn\'t food.' : THANKS[g.id] || 'Thanks!';
    g.el.classList.add('fed');
    if (g.id === 'clyde') { clydes++; T.after(2600, function () { clydeDue = true; }); }
    T.after(750, function () { g.el.remove(); seats = seats.map(function (x) { return x === g ? null : x; }); });
  }
  function wiggle(n, c) { n.classList.remove(c); void n.offsetWidth; n.classList.add(c); }
  function pop(g, t) { var s = document.createElement('span'); s.className = 'pop'; s.textContent = t; g.el.appendChild(s); T.after(700, function () { s.remove(); }); }
  var clydeDue = false, geneDue = 0, cuntyDue = false, regulars = Object.keys(USUAL), gap = 0;
  function fill(d) {
    gap -= d; if (gap > 0) return;
    if (geneDue && !here('gene')) { var a = !seats[0] && !seats[1] ? 0 : !seats[1] && !seats[2] ? 1 : -1; if (a < 0) { if (seats[1]) { var e = seats.indexOf(null); if (e < 0) return; } return; } geneDue--; sit('gene', a); gap = 300; return; }
    var at = seats.indexOf(null); if (at < 0) return;
    var id;
    if (cuntyDue) { id = 'cunty'; cuntyDue = false; } else if (clydeDue && !here('clyde')) { id = 'clyde'; clydeDue = false; }
    else { var pool = (Math.random() < .36 ? regulars : Math.random() < .2 ? ['bella'] : WALKINS).filter(function (x) { return !here(x); }); if (!pool.length) pool = WALKINS.filter(function (x) { return !here(x); }); id = pick(pool); }
    sit(id, at); gap = 260;
  }
  function mew() {
    if (over) return; if (drag) { T.after(120, mew); return; }   /* not while a food is being carried */
    var t = document.createElement('div'); t.className = 'thief'; t.innerHTML = kit.art('tiddies') + '<b>mew.</b>'; tray.parentNode.appendChild(t); kit.voice('tiddies');
    T.after(450, function swap() { if (drag) { T.after(80, swap); return; } var was = order.join(); while (order.join() === was) order = shuffle(IDS); hand = null; drawTray(); wiggle(tray, 'nudge'); say('cunty', 'She moved everything. She thinks it\'s funny. It is.'); });
    T.after(1500, function () { t.remove(); });
  }
  /* two ways to serve: tap a food and tap a guest, or drag the food over. A finger that moves less than 9 pixels is a tap.
     Taps are read from the finger itself: browsers can swallow the click that follows a drag. onclick is for keyboards. */
  var drag = null;
  tray.onclick = function (e) { var b = e.target.closest('button'); if (b && !over && e.detail === 0) { kit.sfx.tap(); grab(b.dataset.f); } };
  tray.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('button'); if (!b || over || drag) return;
    drag = { id: e.pointerId, f: b.dataset.f, from: b, x: e.clientX, y: e.clientY, over: null, el: null };
  });
  tray.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });   /* a drag is not a scroll: no flick, and no tap lost after it */
  /* the guest under the finger, or under the food, which floats a little above the finger */
  function under(x, y) {
    var hit = null;
    seats.forEach(function (g) { if (!g || g.gone || hit) return; var r = g.el.getBoundingClientRect(); if (x > r.left - 4 && x < r.right + 4 && ((y > r.top - 10 && y < r.bottom + 34) || (y - 38 > r.top - 10 && y - 38 < r.bottom + 34))) hit = g; });
    return hit;
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.el) {
      if (over || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return;
      grab(null); kit.sfx.tap(); drag.from.classList.add('out');
      drag.el = document.createElement('div'); drag.el.className = 'carry'; drag.el.innerHTML = FOODS[drag.f][1]; el.firstChild.appendChild(drag.el);
    }
    var r = el.firstChild.getBoundingClientRect(), g = under(e.clientX, e.clientY);
    drag.el.style.transform = 'translate(' + (e.clientX - r.left) + 'px,' + (e.clientY - r.top) + 'px)';
    if (g !== drag.over) { if (drag.over) drag.over.el.classList.remove('hot'); if (g) g.el.classList.add('hot'); drag.over = g; }
  }
  function letGo(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    var d = drag; drag = null;
    if (!d.el) { if (e && e.type === 'pointerup' && !over) { kit.sfx.tap(); grab(d.f); } return; }
    d.el.remove(); d.from.classList.remove('out'); if (d.over) d.over.el.classList.remove('hot');
    var g = e && e.type === 'pointerup' && !over ? under(e.clientX, e.clientY) : null;
    if (g) { hand = d.f; serve(g); }
  }
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', letGo); window.addEventListener('pointercancel', letGo);
  $('.mquit').onclick = function () { stop(); done(null); };
  drawTray(); say('tiddies', 'Tap a food and tap who gets it, or drag it over. Hurry up, sweetie.'); kit.sfx.ring();
  T.after(5000, function () { clydeDue = true; }); T.after(22000, mew); T.after(28000, function () { cuntyDue = true; });
  if (window.CONFIG.original) { T.after(13000, function () { geneDue++; }); T.after(34000, function () { geneDue++; }); }   /* Gene, only when his setting is Original */
  T.each(function (d) {
    if (over) return;
    left -= d; $('.mtime i').style.transform = 'scaleX(' + Math.max(0, left / LEN) + ')'; $('.mtime').classList.toggle('low', left < 10000);
    seats.forEach(function (g, i) { if (!g || g.gone || seats.indexOf(g) !== i) return; g.age += d; var w = worth(g); if (w !== g.w) { g.w = w; [].forEach.call(g.el.querySelectorAll('.tips i'), function (n, k) { n.className = k < w ? 'on' : ''; }); } });
    if (left <= 0) { over = true; letGo(); kit.sfx.ring(); say('tiddies', 'Kitchen\'s closed!'); T.after(1100, end); return; }
    fill(d);
  });
  function end() {
    var st = points >= 70 ? 3 : points >= 40 ? 2 : 1; stop();
    done({ head: points + ' points', stars: st, facts: [served + ' plates served', 'Longest streak: ' + best, 'Clyde came back ' + Math.max(0, clydes - 1) + (clydes === 2 ? ' time' : ' times')],
      who: st === 3 ? 'cunty' : 'tiddies', line: st === 3 ? 'Fine. That was impressive. Don\'t make it weird.' : st === 2 ? 'Not bad, Mom. I stole two hot dogs and you never noticed.' : 'Everybody ate. Clyde says he didn\'t.' });
  }
  function stop() { T.stop(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', letGo); window.removeEventListener('pointercancel', letGo); el.innerHTML = ''; }
  return stop;
}

/* ================= WHO DID IT? ================= */
/* everyone rated All time fave or Good, and Tiddies. For each culprit: three spots where the flashlight can land (x, y in the
   100 x 100 drawing), each with the look-alikes that are closest there but can still be told apart. Made by tools/make-clues.js. */
var CLUES = {
  annie: [[40, 64, 'archie charley peggy lucy'], [64, 76, 'rogerdog waylon crosby peggy'], [40, 80, 'rogerdog peggy waylon archie']],
  archie: [[36, 64, 'polly mitzi daisy toby'], [32, 40, 'bella polly chaz mitzi'], [68, 68, 'mitzi daisy peggy annie']],
  bella: [[24, 40, 'waylon chaz crosby meathead'], [52, 28, 'rogerdog polly chaz crosby'], [24, 64, 'rogerdog waylon crosby polly']],
  bernard: [[52, 40, 'ellie maggie oliver dorothy'], [24, 56, 'toby ellie zack dorothy'], [60, 24, 'maggie ellie oliver dorothy']],
  buttercup: [[48, 76, 'oliver bella ellie maggiemom'], [76, 32, 'kelsey maggie waylon daisy'], [36, 44, 'kelsey maggie oliver rex']],
  charley: [[68, 40, 'maggiemom mollie lucy clyde'], [32, 40, 'lucy mollie maggiemom annie'], [84, 56, 'patrick stanley annie peggy']],
  chaz: [[32, 56, 'archie meathead rogerdog waylon'], [52, 56, 'crosby rogerdog waylon zack'], [68, 52, 'archie meathead rogerdog waylon']],
  clyde: [[24, 36, 'charley stanley patrick lucy'], [64, 32, 'patrick lucy charley stanley'], [80, 44, 'charley stanley patrick lucy']],
  crosby: [[20, 60, 'archie meathead waylon rogerdog'], [60, 48, 'rex zack rikki polly'], [64, 32, 'rikki meathead polly bella']],
  daisy: [[60, 64, 'archie meathead lucy mitzi'], [36, 56, 'rogerdog waylon zack crosby'], [40, 80, 'crosby zack annie peggy']],
  dorothy: [[52, 32, 'ellie maggie oliver bernard'], [28, 56, 'ellie bernard toby zack'], [72, 52, 'ellie toby zack bernard']],
  ellie: [[52, 36, 'oliver bernard maggie dorothy'], [76, 60, 'toby zack dorothy bernard'], [24, 56, 'bernard toby dorothy zack']],
  kelsey: [[48, 68, 'archie waylon rogerdog daisy'], [48, 52, 'toby zack meathead archie'], [24, 36, 'buttercup oliver maggie rogerbird']],
  kody: [[60, 24, 'patrick lucy daisy ted'], [40, 24, 'lucy patrick daisy ted'], [80, 56, 'patrick daisy ted rikki']],
  lucy: [[44, 68, 'zack rogerdog waylon annie'], [44, 48, 'annie patrick charley stanley'], [64, 32, 'charley patrick stanley clyde']],
  maggie: [[60, 28, 'ellie bernard oliver dorothy'], [56, 44, 'bernard oliver ellie maggiemom'], [60, 60, 'oliver ellie maggiemom dorothy']],
  meathead: [[40, 84, 'archie peggy waylon rogerdog'], [56, 76, 'rogerdog waylon zack crosby'], [28, 28, 'rikki waylon chaz rex']],
  mitzi: [[76, 56, 'chaz rogerdog waylon archie'], [20, 48, 'archie crosby rogerdog waylon'], [64, 76, 'waylon polly daisy rogerdog']],
  mollie: [[28, 40, 'annie stanley maggiemom charley'], [72, 40, 'maggiemom annie stanley charley'], [80, 64, 'dorothy lucy rex maggiemom']],
  oliver: [[56, 40, 'maggie ellie bernard dorothy'], [40, 76, 'bernard buttercup ellie bella'], [84, 48, 'zack toby ellie bernard']],
  patrick: [[32, 36, 'lucy ted clyde maggiemom'], [68, 40, 'maggiemom ted lucy mollie'], [44, 48, 'lucy kody mollie clyde']],
  peggy: [[44, 76, 'zack daisy crosby lucy'], [60, 80, 'archie daisy meathead polly'], [56, 64, 'daisy crosby rogerdog waylon']],
  rex: [[32, 32, 'chaz crosby meathead polly'], [84, 28, 'rogerdog polly waylon peggy'], [52, 28, 'polly rogerdog chaz crosby']],
  rikki: [[80, 44, 'meathead mitzi polly chaz'], [20, 44, 'mitzi crosby chaz meathead'], [64, 48, 'archie meathead rogerdog rex']],
  rogerbird: [[60, 20, 'zack toby kelsey annie'], [64, 44, 'ellie toby zack crosby'], [40, 20, 'zack toby kelsey rikki']],
  rogerdog: [[64, 52, 'toby polly daisy rex'], [36, 60, 'toby bella peggy chaz'], [76, 68, 'mitzi crosby daisy polly']],
  stanley: [[72, 36, 'annie patrick charley lucy'], [24, 36, 'patrick annie mollie clyde'], [60, 52, 'patrick lucy annie mollie']],
  ted: [[24, 32, 'patrick daisy kody lucy'], [68, 32, 'patrick kody daisy lucy'], [80, 44, 'patrick kody daisy lucy']],
  toby: [[56, 64, 'archie meathead mitzi peggy'], [44, 76, 'crosby rogerdog waylon mitzi'], [40, 56, 'meathead archie polly kelsey']],
  waylon: [[64, 52, 'toby polly daisy rex'], [32, 36, 'meathead crosby chaz mitzi'], [36, 60, 'toby bella peggy chaz']],
  zack: [[40, 60, 'crosby rogerdog waylon kelsey'], [44, 76, 'crosby rogerdog waylon archie'], [60, 56, 'meathead archie rogerdog waylon']],
  maggiemom: [[32, 44, 'mollie charley patrick stanley'], [68, 44, 'mollie lucy charley patrick'], [48, 32, 'mollie stanley charley patrick']],
  polly: [[76, 48, 'archie crosby meathead rogerdog'], [32, 56, 'archie crosby meathead rogerdog'], [48, 60, 'archie meathead mitzi annie']],
  tiddies: [[48, 68, 'zack waylon daisy rogerdog crosby'], [60, 80, 'annie polly toby meathead mitzi'], [48, 40, 'archie rogerdog mitzi meathead waylon']]
};
var ALIBI = {
  tiddies: ['Mew.', 'Mew?', '...mew.', 'Meeew.', 'Mew! (She is very hurt.)'],
  clyde: ['I was at my bowl. It\'s empty. Investigate that.'], ted: ['I was in Dad\'s lap. Ask the lap.'], buttercup: ['I was storing a grape. In my face.'],
  kelsey: ['I was dancing. Say it twice and I\'ll show you.'], zack: ['I was with a cheeseburger. We were alone.'], dorothy: ['I crow at the scene of ALL my crimes. Did you hear crowing?'],
  kody: ['I was with Charley. I\'m always with Charley. Where\'s Charley?'], charley: ['I was outside being great. There were witnesses.'], daisy: ['I was watching a light blink. Did it stop?'], lucy: ['On THREE legs? ME? Is this my good side?'],
  rex: ['I was nowhere near the stove. Why, what did you hear?'], rikki: ['I was guarding the hot dogs. From everyone.'], bella: ['Was it FOOOOOOOOD? Then I have questions too.'], stanley: ['I was lying down. Handsomely.'], annie: ['I would never! Want me to go find who did?'], bernard: ['I was running! Around the block! I still am!'], meathead: ['Leg day, Foster Mom! Check the tape!'], archie: ['That was Meathead. We get this a lot.'], waylon: ['I was cuddling. Loudly.'],
  patrick: ['I was being distinguished. It takes all evening.'], polly: ['I\'m a guest. Guests don\'t break things. We push them.'], mitzi: ['Ask me again and I bite. Not you, Mom. Everyone else.'], crosby: ['I\'m enormous. You\'d have seen me.'],
  peggy: ['I was asleep. You heard me. Everybody heard me.'], ellie: ['Hey Ellie! Poor Ellie! Ellie would NEVER!'], maggie: ['I got excited, but not THAT kind of excited!'], maggiemom: ['I was with the kids. I have eight witnesses.'], mollie: ['I was hunting a kitten. It got away. So did my alibi.'],
  chaz: ['At my age, crime is mostly naps.'], rogerdog: ['I don\'t know what I did, but I don\'t think it was this.'], rogerbird: ['I was singing! Want to hear it again?'], oliver: ['I was after a bat. I almost had it, too.'], toby: ['I was talking to a walnut. Good listener.']
};
var HER = 'tiddies buttercup kelsey daisy lucy annie rikki bella polly peggy mollie ellie maggie maggiemom rogerbird'.split(' '), THEM = ['mitzi', 'dorothy'], SWEET = ['oliver', 'toby', 'rogerbird'];
function him(id) { return THEM.indexOf(id) >= 0 ? 'them' : HER.indexOf(id) >= 0 ? 'her' : 'him'; }
var CRIMES = [
  ['The lamp', 'Somebody knocked over the lamp.', '<path d="M54 122 h44 l-7 -6 h-30 z" fill="#8a5a3c"/><path d="M73 116 V70 h6 V116 z" fill="#c98f4a"/><path d="M52 74 L62 40 H90 L100 74 Z" fill="#ffcf7a"/>', '<g transform="rotate(84 76 120)"><path d="M54 122 h44 l-7 -6 h-30 z" fill="#8a5a3c"/><path d="M73 116 V70 h6 V116 z" fill="#c98f4a"/><path d="M52 74 L62 40 H90 L88 60 L100 74 L80 70 Z" fill="#ffcf7a"/></g>'],
  ['The houseplant', 'Somebody dug up the plant.', '<path d="M60 92 h36 l-6 30 h-24 z" fill="#c4623f"/><path d="M78 92 Q56 78 50 52 Q74 58 78 92 Q80 52 98 42 Q104 72 78 92 Q76 60 74 36 Q90 56 78 92" fill="#5fae5a"/>', '<g transform="rotate(-78 78 118) translate(0 6)"><path d="M60 92 h36 l-6 30 h-24 z" fill="#c4623f"/><path d="M78 92 Q56 78 50 52 Q74 58 78 92 Q80 52 98 42 Q104 72 78 92" fill="#5fae5a"/></g><path d="M26 124 q14 -12 30 0 z M74 124 q8 -7 18 0 z" fill="#4a2c20"/>'],
  ['The trash', 'Somebody went through the trash.', '<path d="M56 70 h42 l-5 52 h-32 z" fill="#8f9bb0"/><path d="M52 62 h50 v9 h-50 z" fill="#b6c0d2"/><path d="M68 80 l2 34 M86 80 l-2 34" stroke="#6c7890" stroke-width="4"/>', '<g transform="rotate(88 76 118) translate(0 4)"><path d="M56 70 h42 l-5 52 h-32 z" fill="#8f9bb0"/><path d="M68 80 l2 34 M86 80 l-2 34" stroke="#6c7890" stroke-width="4"/></g><path d="M126 122 q4 -12 16 -8 q10 -2 10 8 z" fill="#f3ead8"/><path d="M152 122 l12 -12 l8 12 z" fill="#ffca4b"/><circle cx="184" cy="117" r="5" fill="#d1493f"/>'],
  ['The good pillow', 'Somebody exploded a pillow.', '<path d="M48 118 Q42 84 52 82 Q76 90 102 82 Q112 88 104 120 Q76 112 48 118 Z" fill="#e88fb0"/><circle cx="77" cy="101" r="4" fill="#b85d84"/>', '<path d="M52 122 Q48 104 58 102 Q72 112 82 104 L78 122 Z" fill="#e88fb0"/><g fill="#fffaf0">' + [[40, 118], [64, 92], [88, 116], [104, 98], [120, 118], [96, 76], [136, 104], [52, 74], [114, 60], [150, 118]].map(function (q) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="8" ry="3.500" transform="rotate(' + (q[0] * 7 % 90 - 45) + ' ' + q[0] + ' ' + q[1] + ')"/>'; }).join('') + '</g>'],
  ['The cake', 'Somebody tasted the cake. With their whole face.', '<path d="M44 122 V96 h66 v26 z" fill="#f3c6d6"/><path d="M44 96 q8 12 16 0 t17 0 t17 0 t16 0 v-8 h-66 z" fill="#fffaf0"/><path d="M58 88 V74 M77 88 V72 M96 88 V74" stroke="#6fb7ea" stroke-width="5"/>', '<path d="M44 122 V96 h20 q-2 14 12 14 q2 12 34 6 v6 z" fill="#f3c6d6"/><path d="M44 96 q8 12 16 0 l4 0 v-8 h-20 z" fill="#fffaf0"/><path d="M122 122 q10 -9 20 0 z M156 122 q5 -5 11 0 z" fill="#fffaf0"/><path d="M116 118 l14 -4" stroke="#6fb7ea" stroke-width="5"/>'],
  ['The toilet paper', 'Somebody unrolled the entire toilet paper.', '<circle cx="76" cy="102" r="20" fill="#fffaf0"/><circle cx="76" cy="102" r="7" fill="#b99b78"/>', '<path d="M30 124 Q60 92 96 118 T164 112 T236 122 T330 116" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linecap="round"/><circle cx="26" cy="112" r="10" fill="#b99b78"/>']
];
var RIGHT = [['cunty', 'Case closed. I knew the whole time.'], ['cunty', 'You got one. Somebody alert the press.'], ['tiddies', 'Good eye, sweetie. Annoying, but good.']];
if (window.CONFIG && window.CONFIG.original) RIGHT.push(['gene', 'YOU GOT \'EM! WE\'RE THE BEST DETECTIVES!']);
function who(el, kit, done) {
  dress();
  var T = clock(), n = 0, got = 0, again = 1, chosen = null, open = false, plan = [], mews = Math.random() < .5 ? 1 : 0, guilty = mews ? [Math.floor(Math.random() * 5)] : [];   /* Tiddies: one case in ten, so once in every other game */
  var crimes = shuffle(CRIMES), cast = shuffle(Object.keys(CLUES).filter(function (id) { return id !== 'tiddies'; }));
  for (var i = 0; i < 5; i++) {
    var t = guilty.indexOf(i) >= 0, did = t ? 'tiddies' : cast[i], c = pick(CLUES[did]);
    plan.push({ did: did, x: c[0], y: c[1], r: [19, 16, 14, 13, 12][i], ms: [1800, 1600, 1400, 1200, 1000][i], crime: crimes[i], line: shuffle([did].concat(c[2].split(' ')).concat(t ? [] : ['tiddies'])) });
  }
  el.innerHTML = '<div class="mini whodid"><div class="mbar"><span class="mcase"></span><span class="mdots">' + '<i></i>'.repeat(5) + '</span></div><div class="room"></div><div class="mhost"></div><div class="lineup"></div>' +
    '<div class="macts"><button class="mbtn alt" id="mAgain"></button><button class="mbtn" id="mAccuse"></button></div><button class="mquit">Leave</button></div>';
  var $ = function (s) { return el.querySelector(s); }, say = bubble(kit, $('.mhost')), go = $('#mAccuse'), re = $('#mAgain'), room = $('.room'), row = $('.lineup');
  function body(kind) {
    return kind === 'bird' ? '<path d="M30 78 Q-30 60 -62 84 Q-30 92 -20 96 Q-2 122 40 112 Z"/><path class="leg" d="M-4 74 Q-30 30 -52 34 Q-40 60 -20 84 Z"/>' :
      '<path d="M40 70 Q-10 58 -46 72 Q-72 60 -78 30 Q-68 26 -64 34 Q-58 54 -40 58 Q0 50 40 60 Z"/><path d="M50 62 Q-20 54 -52 74 Q-60 100 -40 104 L44 104 Z"/><path class="leg" d="M-46 92 l-16 34 h12 l18 -30 z M20 96 l14 30 h12 l-10 -34 z"/><path class="leg b" d="M-34 96 l12 30 h12 l-8 -34 z M28 96 l-14 30 h-12 l12 -34 z"/>';
  }
  function scene(state) {
    var q = plan[n], w = '<rect width="400" height="150" fill="#6a4a78"/><path d="M0 124 H400 V150 H0 Z" fill="#8a5b44"/><path d="M0 120 h400 v5 H0 z" fill="#f0dcc8"/>' +
      '<rect x="296" y="16" width="74" height="62" rx="4" fill="#f0dcc8"/><rect x="302" y="22" width="62" height="50" fill="#1a2450"/><circle cx="346" cy="38" r="8" fill="#fff3c4"/><path d="M333 22 v50 M302 47 h62" stroke="#f0dcc8" stroke-width="4"/>' +
      '<g transform="translate(52 0)"><path d="M172 122 V84 Q172 70 186 70 H266 Q280 70 280 84 V122 Z" fill="#3f8f8c"/><path d="M160 96 Q160 86 170 86 Q180 86 180 96 V122 H160 Z M272 96 Q272 86 282 86 Q292 86 292 96 V122 H272 Z" fill="#4aa8a3"/><path d="M180 100 h92 v14 h-92 z" fill="#4aa8a3"/>' +
      '<rect x="196" y="18" width="52" height="38" rx="3" fill="#c98f4a"/><rect x="201" y="23" width="42" height="28" fill="#fbe9d2"/><path d="M212 45 q-6 -8 0 -12 q5 -3 9 2 q4 -5 9 -2 q6 4 0 12 l-9 6 z" fill="#d1493f"/></g><g transform="translate(84 0)">' + q.crime[state ? 3 : 2] + '</g>';
    return w;
  }
  function paint(state, dark) { room.innerHTML = '<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + scene(state) + (dark ? '<rect class="night" width="400" height="150" fill="#0d0818" opacity=".93"/>' : '') + '</svg>'; }
  function buttons(on) { re.disabled = !on || !again; re.textContent = again ? 'Peek again (1)' : 'No peeks left'; go.disabled = !on || !chosen; go.textContent = chosen ? 'Accuse ' + kit.name(chosen) : 'Pick a suspect'; }
  function start() {
    var q = plan[n]; chosen = null; open = false;
    $('.mcase').textContent = 'Case ' + (n + 1) + ' of 5: ' + q.crime[0]; row.className = 'lineup shut'; row.innerHTML = '';
    buttons(false); paint(0); say(n % 2 ? 'cunty' : 'tiddies', ['Nice quiet evening. For now.', 'Nobody move. Something\'s about to happen.', 'It\'s too quiet. I hate it.', 'Watch closely, sweetie.', 'Last one. Try to keep up.'][n]);
    T.after(1500, function () { paint(0, true); kit.sfx.step(); T.after(500, function () { kit.sfx.crash(); room.classList.add('bang'); T.after(350, function () { room.classList.remove('bang'); peek(lineup); }); }); });
  }
  /* two seconds at most, a little less each case: a shadow runs through the dark and a flashlight follows one bit of its face */
  function peek(then) {
    var q = plan[n], kind = 'zack kelsey dorothy ellie rogerbird toby'.split(' ').indexOf(q.did) >= 0 ? 'bird' : 'pet';
    paint(1, true);
    var svg = room.firstChild, g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), s = 1.12;
    g.innerHTML = '<g class="shadow" fill="#04020a">' + body(kind) + '</g><clipPath id="beam"><circle cx="' + q.x + '" cy="' + q.y + '" r="' + q.r + '"/></clipPath><circle cx="' + q.x + '" cy="' + q.y + '" r="' + (q.r + 5) + '" fill="#ffe9ad" opacity=".28"/><g clip-path="url(#beam)"><rect x="-20" y="-20" width="140" height="140" fill="#e9c98f"/>' + kit.art(q.did).replace('<svg', '<svg width="100" height="100"') + '</g>';
    svg.appendChild(g);
    var box = room.getBoundingClientRect(), wide = Math.min(400, 150 * box.width / box.height), x0 = 200 - wide / 2, t = 0, step = 0, MS = q.ms;
    /* the lit spot stays on the screen the whole time */
    var a = x0 + q.r * s - q.x * s + 4, b = x0 + wide - q.r * s - q.x * s - 4;
    (function run() {
      var last = performance.now();
      requestAnimationFrame(function f(now) {
        if (!g.isConnected) return;
        t += Math.max(0, Math.min(60, now - last)); last = now; var k = Math.min(1, t / MS), hop = Math.abs(Math.sin(k * Math.PI * 5));
        g.setAttribute('transform', 'translate(' + (a + (b - a) * k) + ' ' + (22 - hop * 9) + ') scale(' + s + ')'); g.setAttribute('class', hop > .5 ? 'up' : '');
        if (Math.floor(k * 10) !== step) { step = Math.floor(k * 10); kit.sfx.step(); }
        if (k < 1) requestAnimationFrame(f); else { g.remove(); then(); }
      });
    })();
  }
  function lineup() {
    var q = plan[n]; row.className = 'lineup';
    row.innerHTML = q.line.map(function (id) { return '<button class="sus" data-id="' + id + '" aria-pressed="false"><span class="mug">' + kit.art(id) + '</span><span class="plate"></span></button>'; }).join('');
    [].forEach.call(row.children, function (b, i) { b.lastChild.textContent = kit.name(q.line[i]); });
    open = true; say('cunty', q.crime[1] + ' Tap a suspect to hear their excuse.'); buttons(true);
  }
  row.onclick = function (e) {
    var b = e.target.closest('.sus'); if (!b || !open) return;
    chosen = b.dataset.id; [].forEach.call(row.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    kit.voice(chosen); say(chosen, chosen === 'tiddies' ? ALIBI.tiddies[n] : ALIBI[chosen][0]); buttons(true);
  };
  re.onclick = function () { if (!open || !again) return; again--; open = false; buttons(false); say('tiddies', 'One more look. That\'s all you get.'); peek(function () { open = true; paint(1, true); buttons(true); }); };
  go.onclick = function () {
    if (go.dataset.next) { delete go.dataset.next; n++; if (n < 5) start(); else end(); return; }
    if (!open || !chosen) return;
    var q = plan[n], hit = chosen === q.did; open = false; paint(1);
    [].forEach.call(row.children, function (b) { b.disabled = true; if (b.dataset.id === q.did) b.classList.add('guilty'); else if (b.dataset.id === chosen) b.classList.add('framed'); });
    $('.mdots').children[n].className = hit ? 'hit' : 'miss';
    if (hit) { got++; kit.sfx.good(3 + n); if (q.did === 'tiddies') say('tiddies', pick(['...mew.', 'Mew. (That\'s a confession.)', 'I\'d do it again, Mom.'])); else { var r = pick(RIGHT); say(r[0], r[1]); } }
    else { kit.sfx.bad(); if (SWEET.indexOf(chosen) >= 0) say('cunty', 'Wrong. It was ' + kit.name(q.did) + '. Apologize to ' + kit.name(chosen) + '.'); else if (q.did === 'tiddies') say('tiddies', 'It was me. I\'ve been standing right here.'); else say('cunty', 'Wrong. It was ' + kit.name(q.did) + '. But arrest ' + him(chosen) + ' anyway.'); }
    kit.voice(q.did); re.disabled = true; go.dataset.next = 1; go.disabled = false; go.textContent = n < 4 ? 'Next case' : 'See how you did';
  };
  $('.mquit').onclick = function () { stop(); done(null); };
  function end() {
    var st = got === 5 ? 3 : got >= 3 ? 2 : 1; stop();
    done({ head: got + ' of 5 solved', stars: st, facts: [mews ? 'Tiddies did one of them' : 'Tiddies was innocent every time', again ? 'Extra peek saved' : 'Extra peek used'],
      who: st === 3 ? 'tiddies' : 'cunty', line: st === 3 ? 'All five? I need a better hiding place.' : st === 2 ? 'Decent. A few innocent animals went to jail, but decent.' : 'The criminals of this house thank you.' });
  }
  function stop() { T.stop(); el.innerHTML = ''; }
  start();
  return stop;
}
/* style: the base look, which minis-bed.js and minis-bath.js use too */
window.MINIS = { style: dress, dinner: dinner, who: who, clues: CLUES, alibis: ALIBI };
})();
