/*
 * BOOBADOKU: BATH DAY (MINIS.bath), a mini game. When it shows up is in config.js (minis). It borrows the base style in minis.js, so load it after that.
 * five muddy pets, one tub, no clock. Rub the mud off with a finger, then rinse the suds away.
 * When somebody is about to shake, let go, or get splashed. Taking longer only means more shakes.
 */
(function () {
/* way: how they behave in the tub. fur: for the shoulders under the face. size: how big they are in the tub. */
var PETS = {
  peggy: { way: 'asleep', fur: '#e6c48c', hi: 'Ooh, warm. Wake me when... snnnrrk.', bye: 'Snrk. Is it over? I was having a great time.' },
  mitzi: { way: 'still', fur: '#2f2b36', hi: 'Mom may wash me. Mom only. That\'s the deal.', bye: 'Good bath. Nobody had to get hurt.' },
  lily: { way: 'wiggle', fur: '#a06c42', hi: 'I\'m holding still! This is me holding still!', bye: 'Did I do it right? Can I go get dirty again?' },
  bernard: { way: 'wiggle', fur: '#fbf8f2', hi: 'It\'s a bath? I thought it was a run! I\'ll run in it!', bye: 'Clean! Fast! Clean and fast!' },
  oprah: { way: 'kiss', fur: '#2b2630', hi: 'I\'ll give you a kiss first. Then we\'ll see.', bye: 'You taste like shampoo now. *chomp*' },
  daisy: { way: 'drool', fur: '#a8442c', hi: 'The D Train is pulling into the tub!', bye: 'I\'m all clean! I drooled on it!' },
  charley: { way: 'puddle', fur: '#d9a35f', hi: 'Is that water? I\'m already in it.', bye: 'Clean and cool, Mom. I make it look easy.', mid: 'Be right back. I saw a puddle.' },
  kody: { way: 'brown', fur: '#c4552f', hi: 'Charley took a bath. So I\'m taking a bath.', bye: 'Thanks, Mom. I\'d throw that water out.', mid: 'I found some water. You know what I did.' },
  lucy: { way: 'fake', fur: '#d69a50', hi: 'Two inches of water, and I\'m going under!', bye: 'I survived. Tell everyone.', mid: 'Behold, I struggle!' },
  bear: { way: 'fake', fur: '#26222b', hi: 'Shake? I know two kinds, Foster Mom.', bye: 'Big dog. Clean dog. Happy dog.', mid: 'Shake? No, the paw kind.' },
  petey: { way: 'escape', fur: '#b86f34', hi: 'You think this tub can hold me?', bye: 'Fine. I\'m clean. This isn\'t over.', mid: 'So long, Foster Mom!' },
  mollie: { way: 'fluff', fur: '#d8a766', hi: 'Bath day! Jolly good! I brought all my hair!', bye: 'I have doubled!' },
  maggie: { way: 'plain', fur: '#fdfcf9', hi: 'I\'m so happy I puddled! In here, nobody can tell!', bye: 'Best bath ever! Again! Again!' },
  crosby: { way: 'plain', fur: '#2d2a33', size: .74, hi: 'Careful, Foster Mom. I make a big splash.', bye: 'You\'re lucky that tub held me.' },
  thor: { way: 'plain', fur: '#fbf9f4', size: 1.1, hi: 'I fit. My front half fits.', bye: 'I am a small, clean dog.' },
  rufus: { way: 'plain', fur: '#d6a462', hi: 'Get in the wrinkles, Foster Mom. All of them.', bye: 'All clean! I\'m going outside!' }
};
var EASY = ['asleep', 'still', 'fluff', 'plain'], CSS = `
.mini.bath{padding-bottom:10px}
.mini .line5{display:flex;align-items:center;gap:3px;flex:1}
.mini .line5 span{position:relative;width:38px;opacity:.55}.mini .line5 span svg{display:block;width:100%;overflow:visible}
.mini .line5 span.now{opacity:1;transform:scale(1.16)}.mini .line5 span.ok{opacity:1}
.mini .line5 span.ok::after{content:"";position:absolute;right:-1px;bottom:-1px;width:14px;height:14px;border-radius:50%;background:#3fc0a6 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3.500 7.300l2.400 2.400L10.500 5' fill='none' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");box-shadow:0 0 0 2px #130b1c}
.mini .wet{display:flex;align-items:center;gap:5px;font-size:17px;font-weight:800;white-space:nowrap}.mini .wet svg{width:18px}
.mini .room{position:relative;flex:1;min-height:0;border-radius:22px;overflow:hidden;border:4px solid #130b1c;background:#2f6f86;touch-action:none;cursor:none}
.mini .tiles{position:absolute;inset:0;background:linear-gradient(#ffffff22 2px,transparent 2px) 0 0/44px 44px,linear-gradient(90deg,#ffffff22 2px,transparent 2px) 0 0/44px 44px,linear-gradient(#4b9db4,#357a92)}
.mini .shelf{position:absolute;left:0;top:9%;width:100%;opacity:.9}
.mini .floor{position:absolute;left:0;right:0;bottom:0;height:13%;background:#5b3a63;border-top:5px solid #130b1c}
.mini .behind{position:absolute;left:0;top:0;right:0;overflow:hidden;pointer-events:none;z-index:1}
.mini .bather{position:absolute;transform-origin:50% 80%;pointer-events:none;will-change:transform}
.mini .bather>svg,.mini .bather>canvas{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.mini .tubfront{position:absolute;pointer-events:none}.mini .tubfront svg{display:block;width:100%;height:100%;overflow:visible}
.mini .shout{position:absolute;z-index:6;left:50%;top:3%;transform:translateX(-50%);background:#ffcf4a;color:#3a1f3d;border:4px solid #130b1c;border-radius:18px;padding:3px 18px 5px;font-size:31px;line-height:1.15;font-weight:900;white-space:nowrap;pointer-events:none;animation:mgcall .16s ease-out}
.mini .shout.love{background:#ff9cc0}.mini .shout.done{background:#3fc0a6;color:#fff}
.mini .tool{position:absolute;z-index:5;width:74px;height:74px;margin:-37px 0 0 -37px;pointer-events:none;opacity:0;transition:opacity .12s}.mini .tool svg{width:100%;height:100%;overflow:visible}
.mini .bit{position:absolute;z-index:7;border-radius:50%;pointer-events:none}
.mini .lens{position:absolute;inset:0;z-index:8;pointer-events:none;opacity:0}.mini .lens.on{animation:mglens 1.5s ease-in forwards}.mini .lens svg{width:100%;height:100%}
.mini .job{display:flex;align-items:center;gap:10px;flex:none}
.mini .job button{min-height:42px;padding:0 14px;color:#cbb6de;font-size:15px;font-weight:800}
.mini .job b{font-size:17px;min-width:62px}
.mini .job .bar{flex:1;height:18px;border-radius:9px;background:#130b1c;padding:3px;overflow:hidden}.mini .job .bar i{display:block;height:100%;border-radius:6px;background:#d59a5a;transform-origin:0 50%}
.mini .job.rinse .bar i{background:#6fd0f2}
.mini .run{position:absolute;z-index:7;width:92px;height:92px;padding:0;cursor:pointer}.mini .run svg{width:100%;overflow:visible;pointer-events:none}
@keyframes mgcall{from{transform:translateX(-50%) scale(.5)}}
@keyframes mglens{0%{opacity:1}55%{opacity:1}100%{opacity:0;transform:translateY(40px)}}
@media(max-height:640px){.mini.bath .mhost{height:52px}.mini.bath .mface{width:44px}.mini.bath .mhost p{font-size:14px;line-height:1.2;padding:4px 12px;min-height:46px}.mini .line5 span{width:32px}}
`;
var INK = '#130b1c', INK2 = '#3b2f4a', W = 120, H = 150, CELL = 6;
function dress() { if (window.MINIS.style) window.MINIS.style(); if (!document.querySelector('#bathcss')) { var s = document.createElement('style'); s.id = 'bathcss'; s.textContent = CSS; document.head.appendChild(s); } }
function rnd(a, b) { return a + Math.random() * (b - a); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* five bathers, no two with the same trick (plain ones can repeat), easy ones first and last */
function lineup() {
  var ids = shuffle(Object.keys(PETS)), used = {}, hard = [], easy = [];
  ids.forEach(function (id) { var w = PETS[id].way; if (EASY.indexOf(w) >= 0) easy.push(id); else if (!used[w]) { used[w] = 1; hard.push(id); } });
  return [easy[0], hard[0], hard[1], easy[1], hard[2]];
}
var DROP = '<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1Q18 11 18 16A8 7.500 0 0 1 2 16Q2 11 10 1Z" fill="#6fd0f2" stroke="' + INK + '" stroke-width="1.800"/></svg>';
var SHELF = '<g stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"><path d="M18 92V60Q18 50 30 50H66Q78 50 78 60V92Z" fill="#ff9cc0"/><path d="M18 74H78" fill="none" stroke="#d64882"/><path d="M24 50V38Q24 28 36 28H62Q72 28 72 38V50Z" fill="#ffe08a"/><rect x="262" y="40" width="26" height="52" rx="7" fill="#b48be0"/><rect x="268" y="28" width="14" height="12" fill="#fff"/><rect x="296" y="52" width="30" height="40" rx="7" fill="#7fd8b8"/><rect x="304" y="41" width="14" height="11" fill="#fff"/><rect x="6" y="92" width="86" height="12" rx="4" fill="#8a4f34"/><rect x="250" y="92" width="90" height="12" rx="4" fill="#8a4f34"/></g><path d="M268 64h14M303 72h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
var SPONGE = '<svg viewBox="0 0 80 80"><g fill="#fff" stroke="' + INK2 + '" stroke-width="2"><circle cx="14" cy="54" r="10"/><circle cx="66" cy="56" r="11"/><circle cx="40" cy="66" r="12"/><circle cx="24" cy="64" r="8"/><circle cx="55" cy="67" r="8"/></g><rect x="12" y="20" width="56" height="36" rx="13" fill="#ffd257" stroke="' + INK + '" stroke-width="4"/><g fill="#e0a92f"><circle cx="26" cy="32" r="4"/><circle cx="42" cy="41" r="5"/><circle cx="56" cy="31" r="3.500"/><circle cx="30" cy="46" r="3"/></g></svg>';
var SHOWER = '<svg viewBox="0 0 80 80"><path d="M58 -14Q62 6 50 16" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/><path d="M58 -14Q62 6 50 16" fill="none" stroke="#cfd8e6" stroke-width="6" stroke-linecap="round"/><path d="M14 28Q18 10 40 10Q62 10 66 28Z" fill="#e8eef6" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><path d="M18 36L12 58M31 36L28 66M49 36L52 66M62 36L68 58M40 38V70" stroke="#aee6fb" stroke-width="5" stroke-linecap="round"/></svg>';
function tubSvg() {
  return '<svg viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true"><path d="M44 128Q34 146 22 146M256 128Q266 146 278 146" stroke="' + INK + '" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M44 128Q34 146 22 146M256 128Q266 146 278 146" stroke="#e8b84a" stroke-width="9" stroke-linecap="round" fill="none"/>' +
    '<path d="M12 22H288Q288 134 220 136H80Q12 134 12 22Z" fill="#fbf4ff" stroke="' + INK + '" stroke-width="5"/><path d="M30 40Q36 118 92 124" stroke="#d9c9ea" stroke-width="7" stroke-linecap="round" fill="none"/><g transform="translate(252 -22)" stroke="' + INK + '" stroke-width="3.500" stroke-linejoin="round"><path d="M-16 30Q-20 12 -6 12Q-12 -8 6 -8Q22 -8 19 9Q32 8 32 16Q32 31 14 31H-8Z" fill="#ffd93b"/><path d="M-11 0L-23 4L-11 8Z" fill="#f28a35"/><circle cx="2" cy="0" r="1.600" fill="' + INK + '"/></g><rect x="2" y="8" width="296" height="22" rx="11" fill="#fff" stroke="' + INK + '" stroke-width="5"/></svg>';
}
var dirt = '#7a5230';
function foamSvg(col) {
  var s = '', x; for (x = 0; x <= 300; x += 23) s += '<circle cx="' + x + '" cy="' + (18 + (x * 7 % 9)) + '" r="' + (13 + x * 3 % 7) + '"/>';
  return '<svg viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="18" width="300" height="30" fill="' + col + '"/><g fill="' + (col === dirt ? '#a5794a' : '#fff') + '" stroke="' + (col === dirt ? '#5d3f22' : '#b9dcea') + '" stroke-width="2">' + s + '</g></svg>';
}
/* the bather: a face with shoulders under it, one drawing 120 wide and 150 tall */
function bather(kit, id) {
  var f = PETS[id].fur;
  return '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="600" viewBox="0 0 ' + W + ' ' + H + '"><path d="M12 152Q8 104 38 90H82Q112 104 108 152Z" fill="' + f + '" stroke="' + INK2 + '" stroke-width="3"/><path d="M42 108Q60 118 78 108V152H42Z" fill="#fff" opacity=".16"/>' + kit.art(id).replace('<svg', '<svg x="10" y="6" width="100" height="100"') + '</svg>';
}

function bath(el, kit, done) {
  dress();
  var list = lineup(), n = -1, me, id, phase = 'wait', caught = 0, dodged = 0, shakes = 0, tells = 0, timers = [], raf = 0, t0 = 0, last = '', over = false;
  var mud, mc, suds, sc, sil, cells, total = 1, tool = 'scrub', finger = null, hurt = 0, off = { x: 0, y: 0, r: 0 }, hazard = null, nextTell = 0, tricks = 0, soak = 0;
  el.innerHTML = '<div class="mini bath"><div class="mbar"><span class="line5"></span><span class="wet" aria-live="polite"></span></div><div class="mhost"></div><div class="room"><div class="tiles"></div><svg class="shelf" viewBox="0 0 360 150" aria-hidden="true">' + SHELF + '</svg><div class="floor"></div><div class="behind"><div class="bather"></div></div><div class="tubfront foam"></div><div class="tubfront tub"></div><div class="tool"></div><div class="lens"></div></div><div class="job"><button data-b="leave">Leave</button><b></b><span class="bar"><i></i></span></div></div>';
  var root = el.firstChild, $ = function (s) { return root.querySelector(s); }, room = $('.room'), who = $('.bather'), toolEl = $('.tool'), R = {};
  function after(ms, f) { timers.push(setTimeout(function () { if (!over) f(); }, ms)); }
  function say(w, text) { if (last === w + text) return; last = w + text; var h = $('.mhost'); h.innerHTML = '<span class="mface">' + kit.art(w) + '</span><p></p>'; h.lastChild.textContent = text; }
  function call(text, kind) { hush(); var c = document.createElement('div'); c.className = 'shout ' + (kind || ''); c.textContent = text; room.appendChild(c); }
  function hush() { var c = $('.shout'); if (c) c.remove(); }
  function wet() { $('.wet').innerHTML = DROP + '<span>Got you ' + caught + '</span>'; }
  function queue() { $('.line5').innerHTML = list.map(function (p, i) { return '<span class="' + (i < n ? 'ok' : i === n ? 'now' : '') + '">' + kit.art(p) + '</span>'; }).join(''); }
  function water(col) { $('.foam').innerHTML = foamSvg(col || '#7cc9e4'); }
  /* where everything goes: the tub is as wide as the room allows, and the pet sits in it */
  function lay() {
    var r = room.getBoundingClientRect(), w = r.width - 8, h = r.height - 8, tw = Math.min(w * .94, h * .98, 420), th = tw * .42, k = me && me.size || 1, pw = Math.min(tw * .88, (h - th * .8 - 34) / 1.06) * k;
    R = { w: w, h: h, tw: tw, th: th, pw: pw, ph: pw * H / W, tx: (w - tw) / 2, ty: h - th - h * .035 };
    R.px = (w - pw) / 2; R.py = R.ty + th * .16 - R.ph * .86;
    var set = function (e, x, y, a, b) { e.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + a + 'px;height:' + b + 'px;'; };
    set($('.tub'), R.tx, R.ty, tw, th); set($('.foam'), R.tx + tw * .035, R.ty - th * .13, tw * .93, th * .3); set(who, R.px, R.py, pw, R.ph); $('.behind').style.height = R.ty + th * .19 + 'px'; $('.foam').style.zIndex = 2; $('.tub').style.zIndex = 3;
  }
  function canvas() { var c = document.createElement('canvas'); c.width = W * 4; c.height = H * 4; return c; }
  function splat(x, y, r, col) {   /* one blob of mud, only where there is pet */
    var t = canvas(), g = t.getContext('2d'), i; g.scale(4, 4); g.fillStyle = col || pick(['#5d3f22', '#6b4a29', '#553818']); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    for (i = 0; i < 7; i++) { var a = rnd(0, 6.3), d = r * rnd(.7, 1.15); g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, r * rnd(.2, .48), 0, 7); g.fill(); }
    g.fillStyle = '#ffffff20'; g.beginPath(); g.ellipse(x - r * .3, y - r * .35, r * .36, r * .18, -.5, 0, 7); g.fill();
    if (sil) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(sil, 0, 0, t.width, t.height); }
    mc.save(); mc.setTransform(1, 0, 0, 1, 0, 0); mc.globalCompositeOperation = 'source-over'; mc.globalAlpha = 1; mc.drawImage(t, 0, 0); mc.restore();
  }
  /* how dirty each little square is, read off the mud once, then worn down by the same strokes that wear down the picture */
  function weigh() {
    var c = document.createElement('canvas'), g, d, x, y; c.width = W / CELL; c.height = H / CELL; g = c.getContext('2d'); g.drawImage(mud, 0, 0, c.width, c.height); cells = [];
    try { d = g.getImageData(0, 0, c.width, c.height).data; } catch (e) { d = null; }
    for (y = 0; y < c.height; y++) for (x = 0; x < c.width; x++) { var cy = (y + .5) * CELL, m = d ? d[(y * c.width + x) * 4 + 3] / 255 : Math.hypot(x - 10, y - 9) < 8 ? 1 : 0; if (m > .35 && cy < 126) cells.push({ x: (x + .5) * CELL, y: cy, m: 1, s: 0 }); }
  }
  function sum(k) { var t = 0; for (var i = 0; i < cells.length; i++) t += cells[i][k]; return t; }
  function next() {
    n++; if (n >= 5) return end();
    id = list[n]; me = PETS[id]; phase = 'wait'; tool = 'scrub'; tricks = 0; hazard = null; off = { x: 0, y: 0, r: 0 }; queue(); lay(); water(); hush();
    var art = bather(kit, id); who.innerHTML = art; mud = canvas(); suds = canvas(); mc = mud.getContext('2d'); sc = suds.getContext('2d'); mc.scale(4, 4); sc.scale(4, 4); who.appendChild(mud); who.appendChild(suds);
    var here = id, ready = false, im = new Image();
    function go() {
      if (ready || over || here !== id) return; ready = true;
      for (var i = 0; i < 17; i++) splat(rnd(18, 102), rnd(14, 124), rnd(9, 16)); weigh(); total = Math.max(1, sum('m')); job();
      slide(0, 260, 0, 0, 420, function () { phase = 'scrub'; t0 = now(); nextTell = now() + (n ? 1500 : 2600); if (!n) call('Rub the mud off!'); });
      say(id, me.hi); kit.voice(id); drops(14, .5);
    }
    im.onload = function () { sil = im; go(); }; im.onerror = function () { sil = null; go(); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(art);
    who.style.transform = 'translateY(260px)'; after(1500, go);
  }
  function now() { return performance.now(); }
  function slide(x0, y0, x1, y1, ms, then) { var s = now(); (function step() { if (over) return; var k = Math.min(1, (now() - s) / ms), e = 1 - Math.pow(1 - k, 3); off.x = x0 + (x1 - x0) * e; off.y = y0 + (y1 - y0) * e; pose(); if (k < 1) requestAnimationFrame(step); else if (then) then(); })(); }
  function pose(x, r) { who.style.transform = 'translate(' + (off.x + (x || 0)) + 'px,' + off.y + 'px) rotate(' + (off.r + (r || 0)) + 'deg)'; }
  function job() {
    var a = tool === 'scrub' ? 1 - sum('m') / total : 1 - sum('s') / Math.max(1, total); a = Math.max(0, Math.min(1, a / .93));
    $('.job').classList.toggle('rinse', tool === 'rinse'); $('.job b').textContent = tool === 'scrub' ? 'Scrub' : 'Rinse'; $('.bar i').style.transform = 'scaleX(' + a + ')'; return a;
  }
  function drops(k, y, col) {
    for (var i = 0; i < k; i++) (function () {
      var d = document.createElement('i'), s = rnd(7, 17), a = rnd(-Math.PI, 0), v = rnd(.3, .75) * R.w; d.className = 'bit'; d.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + R.w / 2 + 'px;top:' + R.h * (y || .5) + 'px;background:' + (col || pick(['#aee6fb', '#6fd0f2', '#fff'])); room.appendChild(d);
      if (!d.animate) { d.remove(); return; } d.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * v + 'px,' + (Math.sin(a) * v * .9) + 'px)', opacity: 1, offset: .6 }, { transform: 'translate(' + Math.cos(a) * v * 1.25 + 'px,' + (Math.sin(a) * v * .3 + 60) + 'px)', opacity: 0 }], { duration: rnd(520, 900), easing: 'ease-out' }).onfinish = function () { d.remove(); };
    })();
  }
  /* one dab of the sponge or the shower, in the pet's own measurements */
  function dab(x, y) {
    var r = (tool === 'scrub' ? 13.5 : 17) / (me.size && me.size < 1 ? me.size : 1), i, c, hit = 0, pow = tool === 'scrub' ? .095 : .17;
    for (i = 0; i < cells.length; i++) {
      c = cells[i]; if (Math.abs(c.x - x) > r || Math.abs(c.y - y) > r || Math.hypot(c.x - x, c.y - y) > r) continue;
      if (tool === 'scrub') { if (c.m > 0) { hit++; c.m = Math.max(0, c.m - pow); c.s = 1; } } else if (c.s > 0) { hit++; c.s = Math.max(0, c.s - pow); }
    }
    var g = tool === 'scrub' ? mc : sc, k; g.globalCompositeOperation = 'destination-out'; k = g.createRadialGradient(x, y, r * .3, x, y, r * 1.1); k.addColorStop(0, 'rgba(0,0,0,' + (tool === 'scrub' ? .2 : .32) + ')'); k.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = k; g.beginPath(); g.arc(x, y, r * 1.1, 0, 7); g.fill();
    if (tool === 'scrub' && hit) for (i = 0; i < 2; i++) { var a = rnd(0, 6.3), d = rnd(0, r * .9), q = rnd(1.5, 4.4); sc.globalCompositeOperation = 'source-over'; sc.beginPath(); sc.arc(x + Math.cos(a) * d, Math.min(134, y + Math.sin(a) * d), q, 0, 7); sc.fillStyle = '#ffffffe6'; sc.fill(); sc.lineWidth = .5; sc.strokeStyle = '#9fcfe2'; sc.stroke(); }
    return hit;
  }
  function stroke(e) {
    if (!finger) return; var r = room.getBoundingClientRect(), X = e.clientX - r.left - 4, Y = e.clientY - r.top - 4; toolEl.style.left = X + 'px'; toolEl.style.top = Y + 'px';
    var a = finger, k = Math.max(1, Math.ceil(Math.hypot(X - a.x, Y - a.y) / 9)), i, hit = 0;
    if ((phase === 'scrub') && !hurt) { for (i = 1; i <= k; i++) { var px = a.x + (X - a.x) * i / k, py = a.y + (Y - a.y) * i / k; hit += dab((px - R.px - off.x - sway()) / R.pw * W, (py - R.py - off.y) / R.ph * H); } if (hit) { soak += k; if (soak > 9) { soak = 0; tool === 'scrub' ? kit.sfx.tap() : null; } hush1(); } check(); }
    a.x = X; a.y = Y;
  }
  var told = false; function hush1() { if (!told && !hazard) { told = true; hush(); } }
  function sway() { return me && me.way === 'wiggle' && phase === 'scrub' ? Math.sin((now() - t0) / (id === 'bernard' ? 330 : 520)) * R.w * .11 : 0; }
  function check() {
    var a = job(), w = me.way;
    if (w === 'puddle' && !tricks && tool === 'scrub' && a > .62) { tricks++; return leap(); }
    if (w === 'drool' && tricks < 3 && a > .5 + tricks * .15 && tool === 'scrub') { tricks++; splat(rnd(38, 82), rnd(78, 92), 10, '#9fd8dc'); cells.forEach(function (c) { if (Math.hypot(c.x - 60, c.y - 86) < 17) c.m = 1; }); say(id, ['I drooled where you washed.', 'There\'s more. There\'s always more.', 'That one got the ceiling, Mom.'][tricks - 1]); kit.sfx.step(); return; }
    if (a < 1) return;
    if (tool === 'scrub') {
      mc.clearRect(0, 0, W, H); tool = 'rinse'; toolEl.innerHTML = SHOWER; cells.forEach(function (c) { c.m = 0; }); total = Math.max(1, sum('s')); job(); kit.sfx.good(2);
      if (n === 0) { call('Now rinse!'); told = false; }
      if (w === 'brown') { phase = 'hold'; cancel(); water(dirt); drops(16, .55, '#8a6038'); say(id, me.mid); kit.sfx.bad(); call('Kody!'); after(2100, function () { hush(); water(); kit.sfx.step(); drops(12, .62); phase = 'scrub'; nextTell = now() + 1500; say('tiddies', 'We changed the water, Mom. We don\'t have to talk about it.'); }); }
    } else clean();
  }
  function cancel() { if (hazard) { hazard = null; hush(); off.r = 0; } }
  function clean() {
    phase = 'done'; cancel(); sc.clearRect(0, 0, W, H); told = true; call(kit.name(id) + ' is clean!', 'done'); kit.sfx.good(4 + Math.min(n, 3)); drops(16, .4, '#ffe9a0'); say(id, me.bye); after(180, function () { kit.voice(id); });
    if (who.animate) who.animate(me.way === 'fluff' ? [{ scale: 1 }, { scale: 1.32, offset: .3 }, { scale: 1.24 }] : [{ scale: 1 }, { scale: 1.09, offset: .4 }, { scale: 1 }], { duration: 600, fill: 'forwards', easing: 'ease-out' });
    after(2100, function () { hush(); slide(0, 0, R.w * 1.15, -40, 380, function () { who.getAnimations && who.getAnimations().forEach(function (a) { a.cancel(); }); next(); }); });
  }
  /* Charley sees a puddle: out he goes, and back he comes */
  function leap() {
    phase = 'hold'; cancel(); say(id, me.mid); kit.voice(id); slide(0, 0, R.w * 1.15, -60, 420, function () {
      after(650, function () { for (var i = 0; i < 8; i++) splat(rnd(20, 100), rnd(16, 120), rnd(9, 14)); weigh2(); job(); slide(-R.w * 1.15, -60, 0, 0, 420, function () { drops(18, .6, '#a9835a'); kit.sfx.step(); say(id, 'I\'m back! Did you miss me?'); phase = 'scrub'; nextTell = now() + 1500; }); });
    });
  }
  function weigh2() { var had = {}; cells.forEach(function (c) { had[c.x + ',' + c.y] = c.s; }); weigh(); cells.forEach(function (c) { c.s = had[c.x + ',' + c.y] || 0; }); }
  /* Petey gets out and has to be tapped */
  function flee() {
    phase = 'hold'; tricks++; say(id, me.mid); kit.voice(id); call('Catch him!'); slide(0, 0, R.w * 1.15, -50, 320, function () {
      var b = document.createElement('button'), s = now(), y = R.h - 104; b.className = 'run'; b.setAttribute('aria-label', 'Catch ' + kit.name(id)); b.innerHTML = kit.art(id); room.appendChild(b);
      (function run() { if (over || !b.parentNode) return; var k = (now() - s) / 1500, x = (R.w - 92) * (.5 + .5 * Math.sin(k * 3)); b.style.left = x + 'px'; b.style.top = y - Math.abs(Math.sin(k * 13)) * 16 + 'px'; requestAnimationFrame(run); })();
      var got = function (e) { e.preventDefault(); e.stopPropagation(); if (!b.parentNode) return; b.remove(); hush(); kit.sfx.good(3); drops(12, .6); say(id, pick(['Lucky grab.', 'You\'ve been practicing.'])); slide(0, -120, 0, 0, 260, function () { phase = 'scrub'; nextTell = now() + 1500; }); };
      b.addEventListener('pointerdown', got); b.addEventListener('click', got);
    });
  }
  /* the warning, then the shake. A finger still on the pet during the shake gets splashed. */
  function tell() {
    var w = me.way; if (w === 'asleep' || w === 'still') { nextTell = now() + 1e9; return; }
    if (w === 'escape' && tricks < 2 && job() > .3 * (tricks + 1) && tool === 'scrub') return flee();
    var fake = w === 'fake' && (tells % 2 === 0); tells++;
    hazard = { at: now(), warn: Math.max(620, 1000 - tells * 25), fake: fake, kind: w === 'kiss' ? 'kiss' : 'shake', hit: false, on: false };
    if (w === 'kiss') call('Mwah!', 'love'); else call('Let go!'); kit.sfx.ring();
  }
  function shake() {
    hazard.on = true; hazard.start = now();
    if (hazard.fake) { hush(); say(id, me.mid); kit.voice(id); return; }
    shakes++; hush(); if (hazard.kind === 'kiss') { call('CHOMP!', 'love'); kit.voice(id); } else { drops(26, .42); kit.sfx.step(); kit.voice(id); }
    if (finger) ouch();
  }
  function ouch() {
    if (!hazard || hazard.hit || hazard.fake) return; hazard.hit = true; caught++; wet(); kit.sfx.bad(); toolEl.style.opacity = 0; hurt = now() + 650;
    if (hazard.kind === 'kiss') { say(id, pick(['That was a kiss. This one wasn\'t.', 'I warned you. With love.'])); return; }
    var l = $('.lens'), s = '', i; for (i = 0; i < 13; i++) { var x = rnd(5, 95), y = rnd(5, 90), q = rnd(3, 8); s += '<path d="M' + x + ' ' + y + 'm' + -q + ' 0a' + q + ' ' + q * .9 + ' 0 1 0 ' + 2 * q + ' 0a' + q + ' ' + q * .9 + ' 0 1 0 ' + -2 * q + ' 0" fill="#bfeafb" opacity=".72" stroke="#fff" stroke-width=".6"/>'; }
    l.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none">' + s + '</svg>'; l.classList.remove('on'); void l.offsetWidth; l.classList.add('on');
    if (tool === 'scrub') { splat(rnd(28, 92), rnd(24, 116), 9); weigh2(); job(); }
    say(pick(['cunty', 'tiddies']), pick(['You\'re wet. I\'m not. I win.', 'It\'s only water, Mom. Mostly.', 'That got the ceiling.', 'Right in the face. Beautiful.', 'I felt that from up here.', 'Towel\'s behind you, Mom. It\'s also wet.']));
  }
  function tick() {
    if (over) return; raf = requestAnimationFrame(tick); var t = now(); if (hurt && t > hurt) { hurt = 0; if (finger) { toolEl.innerHTML = tool === 'scrub' ? SPONGE : SHOWER; toolEl.style.opacity = 1; } } if (phase !== 'scrub') return;
    var x = sway(), r = 0;
    if (!hazard && t > nextTell) tell();
    if (hazard) {
      if (!hazard.on) { x += Math.sin(t / 22) * 3.4; r = Math.sin(t / 26) * 1.2; if (t - hazard.at > hazard.warn) shake(); }
      else {
        var k = t - hazard.start;
        if (hazard.fake) r = -Math.sin(Math.min(1, k / 900) * Math.PI) * 24; else if (hazard.kind === 'kiss') x += Math.sin(k / 60) * 5; else { x += Math.sin(k / 24) * 13; r = Math.sin(k / 30) * 9; }
        if (finger && k > 90) ouch();
        if (k > (hazard.fake ? 1000 : 760)) { if (!hazard.fake && !hazard.hit) { dodged++; kit.sfx.good(Math.min(dodged, 6)); if (dodged % 4 === 1) say(pick(['cunty', 'tiddies']), pick(['Dry as a bone. Annoying.', 'You felt that one coming.', 'Good reflexes, Mom.', 'It missed you. It didn\'t miss me.'])); } hazard = null; hush(); nextTell = t + rnd(1200, 2500); }
      }
    } else if (me.way === 'asleep') r = Math.sin(t / 900) * 4 + 5;
    pose(x, r);
  }
  function end() {
    var st = caught <= 2 ? 3 : caught <= 5 ? 2 : 1, f = ['5 clean pets', dodged + ' of ' + shakes + (shakes === 1 ? ' shake dodged' : ' shakes dodged')]; stop();
    done({ head: 'Everybody\'s clean!', stars: st, facts: f, who: st === 3 ? 'cunty' : 'tiddies', line: st === 3 ? 'They\'re clean and you\'re dry. Show off.' : st === 2 ? 'You\'re a little damp, Mom. Hold still. I need your hair.' : 'You\'re soaked, Mom. Perfect. I\'ve been waiting to bathe in that hair all day.' });
  }
  room.addEventListener('pointerdown', function (e) {
    if (finger || e.target.closest('.run')) return; var r = room.getBoundingClientRect(); finger = { id: e.pointerId, x: e.clientX - r.left - 4, y: e.clientY - r.top - 4 }; toolEl.innerHTML = tool === 'scrub' ? SPONGE : SHOWER; toolEl.style.opacity = hurt ? 0 : 1; stroke(e);
  });
  function mv(e) { if (finger && e.pointerId === finger.id) stroke(e); }
  function up(e) { if (finger && e.pointerId === finger.id) { finger = null; toolEl.style.opacity = 0; } }
  room.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });
  window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); window.addEventListener('resize', lay);
  $('[data-b]').onclick = function () { stop(); done(null); };
  function stop() { over = true; timers.forEach(clearTimeout); cancelAnimationFrame(raf); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('resize', lay); el.innerHTML = ''; }
  $('.tub').innerHTML = tubSvg(); wet(); 
  bath.peek = function () { return { n: n, id: id, way: me && me.way, phase: phase, tool: tool, hazard: hazard, R: R, off: off, sway: sway(), caught: caught, dodged: dodged, shakes: shakes, prog: cells ? job() : 0, list: list, cells: cells }; };
  if (bath.test) { list = bath.test; } next(); tick(); return stop;
}
(window.MINIS = window.MINIS || {}).bath = bath;
})();
