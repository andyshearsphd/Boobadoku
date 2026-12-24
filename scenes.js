/*
 * BOOBADOKU: round backgrounds. Drawn behind the top of the game screen.
 * The landmarks sit low and to the sides, where the host and the speech bubble leave room.
 * config.js "places" lists which scenes belong to which state.
 */
(function () {
/* DAY is set for each drawing: the light look is a sunny day, the dark look is the same place at night */
var DAY = false;
function rnd(seed) { var a = seed; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- the night sky ----------
   The bright stars are real ones, put where they stand over each place at 41 degrees north: right ascension in hours, declination,
   brightness (magnitude), and a letter for color (b blue white, y yellow, o orange). The faint ones are scattered by chance, many
   more dim than bright, the way a real sky is. */
var BRIGHT = '5.92,7.4,.5,o;5.24,-8.2,.1,b;5.42,6.3,1.6,b;5.8,-9.7,2.1,b;5.53,-.3,2.2,b;5.6,-1.2,1.7,b;5.68,-1.9,1.8,b;5.58,9.9,3.4,b;5.59,-5.9,2.8,b;6.75,-16.7,-1.5,b;6.38,-18,2,b;6.98,-29,1.5,b;7.14,-26.4,1.8,y;7.66,5.2,.4,y;7.58,31.9,1.6,w;7.76,28,1.1,o;6.63,16.4,1.9,w;6.38,22.5,2.9,o;6.73,25.1,3,y;4.6,16.5,.9,o;5.44,28.6,1.7,b;5.63,21.1,3,b;3.79,24.1,2.9,b;3.75,24.1,3.7,b;3.77,24.4,3.9,b;3.82,24.05,3.6,b;3.75,24.5,4.3,b;3.77,23.95,4.2,b;4.33,15.6,3.6,y;4.48,15.9,3.4,w;4.38,17.5,3.8,y;4.48,19.2,3.5,y;5.28,46,.1,y;5.99,44.9,1.9,w;5.99,37.2,2.6,b;4.95,33.2,2.7,o;3.41,49.9,1.8,y;3.14,41,2.1,b;3.9,31.9,2.8,b;3.96,40,2.9,b;3.08,53.5,2.9,y;3.72,47.8,3,b;.15,59.1,2.3,w;.68,56.5,2.2,o;.95,60.7,2.2,b;1.43,60.2,2.7,w;1.91,63.7,3.4,b;11.06,61.8,1.8,o;11.03,56.4,2.4,w;11.9,53.7,2.4,w;12.26,57,3.3,w;12.9,56,1.8,w;13.4,54.9,2.2,w;13.79,49.3,1.9,b;2.53,89.3,2,y;14.85,74.2,2.1,o;15.35,71.8,3,w;15.73,77.8,4.3,w;16.77,82,4.2,y;17.54,86.6,4.4,w;20.69,45.3,1.3,w;20.37,40.3,2.2,y;20.77,34,2.5,o;19.75,45.1,2.9,b;19.51,28,3.1,o;18.62,38.8,0,b;18.83,33.4,3.5,b;18.98,32.7,3.2,b;19.85,8.9,.8,w;19.77,10.6,2.7,o;19.92,6.4,3.7,y;23.08,15.2,2.5,b;23.06,28.1,2.4,o;.22,15.2,2.8,b;.14,29.1,2.1,b;21.74,9.9,2.4,o;1.16,35.6,2.1,o;2.06,42.3,2.2,o;2.12,23.5,2,o;1.91,20.8,2.6,w;14.26,19.2,0,o;14.75,27.1,2.4,o;14.53,38.3,3,w;15.03,40.4,3.5,y;10.14,12,1.4,b;11.82,14.6,2.1,w;10.33,19.8,2.1,y;11.24,20.5,2.6,w;16.49,-26.4,1,o;16,-22.6,2.3,b;15.98,-26.1,2.9,b;16.6,-28.2,2.8,b;16.84,-34.3,2.3,o;17.56,-37.1,1.6,b;17.62,-43,1.9,y;17.71,-39,2.4,b;13.42,-11.2,1,b;15.58,26.7,2.2,w;17.58,12.6,2.1,w;18.4,-34.4,1.8,b;18.92,-26.3,2,b;18.35,-29.8,2.7,o;18.47,-25.4,2.8,o;19.04,-29.9,2.6,w;18.1,-30.4,3,o;22.96,-29.6,1.2,w;17.94,51.5,2.2,o;16.5,21.5,2.8,y;16.69,31.6,2.8,y;17.25,36.8,3.2,o;17,30.9,3.9,w';
var TINT = { b: '#cfe0ff', w: '#ffffff', y: '#fff3d6', o: '#ffd9b0' };
/* from the sky's grid to a spot on the picture, for a time (lst, sidereal hours) and a direction (az: 0 north, 90 east) */
function spot(ra, dec, lst, az) {
  var D = Math.PI / 180, la = 41 * D, h = (lst - ra) * 15 * D, d = dec * D;
  var alt = Math.asin(Math.sin(d) * Math.sin(la) + Math.cos(d) * Math.cos(la) * Math.cos(h));
  var a = Math.atan2(-Math.cos(d) * Math.sin(h), Math.sin(d) * Math.cos(la) - Math.cos(d) * Math.cos(h) * Math.sin(la));
  var c = 26 * D, u = a - az * D, z = Math.sin(c) * Math.sin(alt) + Math.cos(c) * Math.cos(alt) * Math.cos(u);
  if (alt < 0 || z < .3) return null;
  var k = 290 * 2 / (1 + z);
  return [200 + k * Math.cos(alt) * Math.sin(u), 122 - k * (Math.cos(c) * Math.sin(alt) - Math.sin(c) * Math.cos(alt) * Math.cos(u))];
}
function nightSky(o) {
  var r = rnd(o.seed || 7), bins = {}, glow = '', i, p;
  /* one path for each size, strength and color, so the whole sky is a few dozen shapes */
  function put(x, y, size, op, col) {
    if (x < 0 || x > 400 || y < 0 || y > 268) return;
    op *= Math.min(1, (282 - y) / 90);   /* the air near the ground swallows them */
    var k = size.toFixed(1) + '|' + (Math.round(op * 8) / 8) + '|' + col; if (op < .07) return;
    bins[k] = (bins[k] || '') + 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h0';
  }
  if (o.dark) for (i = 0; i < 900; i++) {   /* the Milky Way, only far from city lights */
    var l = r() * 2 * Math.PI, b = (r() + r() + r() - 1.5) * .2, D = Math.PI / 180, dg = 27.13 * D, x0 = Math.cos(b) * Math.sin(122.93 * D - l), sd = Math.sin(dg) * Math.sin(b) + Math.cos(dg) * Math.cos(b) * Math.cos(122.93 * D - l);
    p = spot((192.86 + Math.atan2(x0, Math.cos(dg) * Math.sin(b) - Math.sin(dg) * Math.cos(b) * Math.cos(122.93 * D - l)) / D) / 15, Math.asin(sd) / D, o.lst, o.az);
    if (p) put(p[0], p[1], .7, .22 + r() * .3, '#dfe6ff');
  }
  for (i = 0; i < (o.dark ? 260 : 130); i++) { var m = Math.pow(r(), 4), t = r(); put(r() * 400, r() * 268, .7 + m * .9, .36 + r() * .36 + m * .2, TINT[t < .3 ? 'b' : t < .75 ? 'w' : t < .9 ? 'y' : 'o']); }
  BRIGHT.split(';').forEach(function (q) {
    q = q.split(','); p = spot(+q[0], +q[1], o.lst, o.az); if (!p) return;
    var mag = +q[2]; put(p[0], p[1], Math.max(1, 3.5 - mag * .62), Math.min(1, 1.12 - mag * .12), TINT[q[3]]);
    if (mag < 1 && p[1] < 230 && p[0] > 0 && p[0] < 400) glow += C(p[0].toFixed(1), p[1].toFixed(1), 5, TINT[q[3]], ' opacity=".13"');
  });
  var h = glow;
  for (var k in bins) { p = k.split('|'); h += '<path d="' + bins[k] + '" fill="none" stroke="' + p[2] + '" stroke-width="' + p[0] + '" stroke-opacity="' + p[1] + '" stroke-linecap="round"/>'; }
  return h;
}
function moon(x, y, r) { return C(x, y, r * 2.1, '#dfe8ff', ' opacity=".08"') + C(x, y, r * 1.45, '#dfe8ff', ' opacity=".12"') + C(x, y, r, '#f4f0dc') + C(x - r * .3, y - r * .2, r * .22, '#dcd6bf') + C(x + r * .3, y + r * .28, r * .3, '#dcd6bf') + C(x + r * .12, y - r * .5, r * .14, '#dcd6bf'); }
/* ---------- the day sky ---------- */
function cloud(x, y, k) {
  var puff = [[-34, 2, 13], [-19, -8, 18], [2, -15, 23], [23, -7, 18], [39, 2, 12]], a = '', b = '';
  puff.forEach(function (q) { a += C(x + q[0] * k, y + q[1] * k, q[2] * k, '#d3e4f3'); b += C(x + (q[0] - 1.5) * k, y + (q[1] - 3.5) * k, q[2] * k * .93, '#ffffff'); });
  return '<g opacity=".96">' + R(x - 40 * k, y - 2 * k, 82 * k, 16 * k, '#d3e4f3', ' rx="' + 8 * k + '"') + a + R(x - 38 * k, y - 4 * k, 77 * k, 13 * k, '#ffffff', ' rx="' + 6 * k + '"') + b + '</g>';
}
function daySky(o) {
  var r = rnd(o.seed || 7), h = '', at = [[70 + r() * 40, 34 + r() * 14, .62], [318 + r() * 40, 70 + r() * 22, .8], [14 + r() * 26, 172 + r() * 26, .74], [214 + r() * 40, 196 + r() * 16, .56], [372 + r() * 14, 208 + r() * 14, .5]];
  at.forEach(function (q) { h += cloud(q[0], q[1], q[2]); });
  return h;
}
/* the same drawing in sunlight or by night. LIT colors are lamps and lit windows: glass by day, glowing at night. */
var LIT = { '#ffd98a': 1, '#ffe9a8': 1, '#ffc060': 1, '#ffd070': 1, '#ffe2a0': 1, '#ffd27a': 1 }, GLOW = '#ffc65a';
function tone(svg) {
  return svg.replace(/#[0-9a-f]{6}\b/g, function (c) {
    if (c === GLOW) return DAY ? 'none' : c;
    if (LIT[c]) return DAY ? '#7fa3bd' : c;
    var v = [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); });
    if (DAY && v[1] > v[0] && v[1] >= v[2]) { var q = Math.max(0, Math.min(1, (150 - v[1]) / 60)); v = [v[0] * (1.06 + .2 * q) + 8 + 24 * q, v[1] * (1.06 + .22 * q) + 8 + 32 * q, v[2] * .95 + 10]; }   /* grass and leaves in the sun */
    else if (DAY) { var g = (v[0] + v[1] + v[2]) / 3; v = v.map(function (x) { x = g + (x - g) * 1.22; return x + (255 - x) * .17 + 10; }); v[2] -= 6; }
    else v = [v[0] * .5 + 4, v[1] * .53 + 6, v[2] * .64 + 18];
    return '#' + v.map(function (x) { return ('0' + Math.round(Math.max(0, Math.min(255, x))).toString(16)).slice(-2); }).join('');
  });
}
/* o: seed, lst and az (which stars), dark (Milky Way), moon [x, y, size]. raw: parts that already have their own day or night colors */
function wrap(o, body, raw) {
  var sky = DAY ? ['#3f97e6', '#8cc8f6', '#e2f3fc'] : ['#070b1e', '#111a3a', o.dark ? '#22305a' : '#34406e'];
  return '<svg viewBox="0 0 400 350" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '"/><stop offset=".5" stop-color="' + sky[1] + '"/><stop offset=".86" stop-color="' + sky[2] + '"/></linearGradient></defs>' +
    '<rect width="400" height="350" fill="url(#sk)"/>' + (DAY ? daySky(o) : nightSky(o) + (o.moon ? moon(o.moon[0], o.moon[1], o.moon[2]) : '')) + tone(body) + (raw || '') + '</svg>';
}
function R(x, y, w, h, f, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (extra || '') + '/>'; }
function P(d, f, extra) { return '<path d="' + d + '" fill="' + f + '"' + (extra || '') + '/>'; }
function C(x, y, r, f, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (extra || '') + '/>'; }
function L(d, col, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
function ground(f, y) { return P('M0 ' + y + ' Q100 ' + (y - 10) + ' 200 ' + y + ' T400 ' + y + ' V350 H0 Z', f); }
function pine(x, y, h, f) { return P('M' + x + ' ' + (y - h) + ' l' + h * .3 + ' ' + h * .55 + ' h' + (-h * .12) + ' l' + h * .24 + ' ' + h * .45 + ' h' + (-h * .84) + ' l' + h * .24 + ' ' + (-h * .45) + ' h' + (-h * .12) + ' Z', f); }
function tree(x, y, r, f) { return R(x - 2.5, y - r, 5, r, '#3b2a2a') + C(x, y - r - r * .6, r, f) + C(x - r * .7, y - r, r * .65, f) + C(x + r * .7, y - r, r * .65, f); }
var S = {};

/* Pennsylvania's mountains: two wooded ridges behind the scene */
function mountains() {
  return P('M0 190 L46 156 L92 188 L150 164 L212 208 L262 176 L320 150 L364 180 L400 164 V350 H0 Z', DAY ? '#3f7070' : '#4e4a7c') +
    P('M0 232 L58 198 L118 234 L176 214 L232 246 L296 204 L352 230 L400 208 V350 H0 Z', DAY ? '#3a6e44' : '#3e5468');
}


/* INDIANA */
/* the old depot on the Cardinal Greenway */
S.in_depot = function () {
  var win = '';
  for (var i = 0; i < 5; i++) win += P('M' + (232 + i * 30) + ' 322 v-18 q7 -9 14 0 v18 z', '#ffd98a');
  return wrap({ seed: 11, lst: 3, az: 75 },
    tree(30, 330, 24, '#355f46') + tree(70, 332, 16, '#41704f') + tree(186, 328, 14, '#355f46') +
    R(220, 288, 166, 46, '#a5523f') + P('M206 292 L232 262 H374 L400 292 Z', '#4d3b52') + R(280, 244, 44, 24, '#a5523f') + P('M272 246 L302 226 L332 246 Z', '#4d3b52') + R(294, 250, 16, 12, '#ffd98a') +
    R(214, 292, 178, 5, '#e7d6c2') + win +
    ground('#2c4a38', 336) + P('M0 350 L150 336 H190 L90 350 Z', '#b7a58c') +
    L('M108 340 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M146 340 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M108 340 L120 322 H140 L146 340 M120 322 L128 340 L140 322 M128 340 H108 M117 318 h9 M140 322 l-3 -7 h8', '#f0e6da', 2.4));
};
/* OHIO */
/* the Goodyear Airdock with a blimp over it */
S.oh_airdock = function () {
  var ribs = '';
  for (var i = 1; i < 7; i++) ribs += L('M' + (196 + i * 28) + ' 336 Q' + (210 + i * 22) + ' ' + (262 + Math.abs(i - 3.5) * 5) + ' ' + (290) + ' 270', '#8f97ad', 1.6, ' opacity=".7"');
  return wrap({ seed: 21, lst: 17, az: 95 },
    '<g><ellipse cx="62" cy="246" rx="52" ry="21" fill="#d9dde6"/><ellipse cx="62" cy="252" rx="46" ry="11" fill="#aab1c2"/>' + P('M14 246 L-2 228 L22 238 Z M14 248 L-2 264 L24 256 Z', '#e8b94a') + R(48, 267, 30, 9, '#6a7187', ' rx="4"') + L('M30 242 H96', '#3f6fc4', 7) + '</g>' +
    P('M184 338 Q190 262 290 258 Q390 262 396 338 Z', '#b9c0d2') + ribs + P('M262 338 V298 Q290 278 318 298 V338 Z', '#454d68') +
    ground('#2f4438', 336) + tree(24, 344, 12, '#3b6b4a') + tree(150, 342, 10, '#3b6b4a'));
};

/* WISCONSIN */
/* Lake Winnebago at sunset with a sailboat */
S.wi_lake = function () {
  var rip = '';
  for (var i = 0; i < 14; i++) rip += L('M' + (i * 61 % 370 + 6) + ' ' + (308 + (i * 17) % 36) + ' h' + (14 + i % 3 * 9), '#cfe0ff', 2, ' opacity=".6"');
  return wrap({ seed: 81, lst: 17, az: 290, moon: [318, 214, 15] },
    P('M0 300 Q60 286 120 296 T240 294 T400 290 V350 H0 Z', '#3b3f6e') + R(0, 300, 400, 50, '#4a6fae') + rip +
    P('M52 316 h62 l-12 14 h-40 z', '#f0e6da') + P('M82 252 L82 312 L48 310 Z', '#fffaf0') + P('M86 262 L86 312 L112 310 Z', '#e8b94a') + L('M84 248 V316', '#5a3a2c', 2.5) +
    pine(372, 302, 40, '#24483f') + pine(392, 304, 54, '#1f3f38') + pine(352, 300, 28, '#2f5a4c'));
};

/* PENNSYLVANIA */
/* gas lamps down the middle of Main Street */
S.pa_gaslamps = function () {
  function lamp(x, y, k) {
    return C(x, y - 62 * k, 24 * k, '#ffc65a', ' opacity=".22"') + C(x, y - 62 * k, 14 * k, '#ffc65a', ' opacity=".3"') + L('M' + x + ' ' + y + ' V' + (y - 52 * k), '#20202c', 5 * k) +
      P('M' + (x - 9 * k) + ' ' + (y - 70 * k) + ' h' + 18 * k + ' l' + (-4 * k) + ' ' + 18 * k + ' h' + (-10 * k) + ' z', '#ffe2a0', ' stroke="#20202c" stroke-width="' + 2.4 * k + '"') +
      P('M' + (x - 13 * k) + ' ' + (y - 70 * k) + ' L' + x + ' ' + (y - 82 * k) + ' L' + (x + 13 * k) + ' ' + (y - 70 * k) + ' Z', '#20202c');
  }
  var town = '', cols = ['#7a4a52', '#566a7c', '#8a6a4a', '#5f4a72', '#6f5a58', '#4f6a5c'];
  for (var i = 0; i < 9; i++) {
    var x = i * 46 - 4, h = 34 + (i * 7) % 26, y = 326 - h;
    town += R(x, y, 44, h, cols[i % 6]) + R(x - 1, y - 4, 46, 5, '#d8c8b8') + R(x + 8, y + 9, 9, 12, '#ffd98a') + R(x + 27, y + 9, 9, 12, i % 2 ? '#ffd98a' : '#2c2438');
  }
  return wrap({ seed: 91, lst: 3, az: 105 },  mountains() + town + ground('#2b2c3c', 326) + P('M130 350 L188 326 H212 L270 350 Z', '#3f5a3a') +
    lamp(40, 346, 1.15) + lamp(120, 336, .8) + lamp(280, 336, .8) + lamp(360, 346, 1.15) + lamp(200, 330, .55));
};
/* the Wynken, Blynken and Nod fountain on The Green: three children sailing a wooden shoe */
S.pa_fountain = function () {
  var b = DAY ? '#6f9c88' : '#a8d8c0';
  function kid(x, y) { return P('M' + (x - 8) + ' ' + (y + 22) + ' Q' + x + ' ' + y + ' ' + (x + 8) + ' ' + (y + 22) + ' Z', b) + C(x, y + 3, 7, b); }
  return wrap({ seed: 101, lst: 5, az: 160 }, mountains() + 
    tree(30, 326, 24, '#2f5a48') + tree(384, 322, 24, '#2f5a48') + tree(152, 330, 14, '#3b6b55') +
    C(298, 290, 66, '#ffc65a', ' opacity=".05"') + C(298, 292, 52, '#ffc65a', ' opacity=".05"') + C(298, 294, 38, '#ffc65a', ' opacity=".06"') + kid(272, 252) + kid(298, 244) + kid(324, 254) + L('M306 250 V216', b, 3) + P('M309 218 Q334 232 309 246 Z', '#a9cbbb') +
    P('M246 272 Q250 298 296 298 Q346 298 358 262 Q340 276 320 272 Z', b) + R(292, 296, 12, 22, '#8d857b') +
    '<ellipse cx="298" cy="326" rx="74" ry="14" fill="#a89f94"/><ellipse cx="298" cy="323" rx="64" ry="9" fill="#5f9fd0"/>' +
    L('M248 320 Q252 288 268 302 M350 320 Q346 288 330 302 M262 322 Q270 300 282 310 M334 322 Q326 300 314 310', '#cfeaff', 2.4) +
    ground('#2f4f3c', 336));
};
/* Pine Creek Gorge: ridge after ridge, steep wooded walls and the creek far below */
S.pa_gorge = function () {
  var far = P('M0 164 L52 132 L104 160 L156 140 L204 172 L258 138 L310 126 L362 154 L400 136 V350 H0 Z', DAY ? '#5a8a98' : '#5a5288') +
    P('M0 196 L44 176 L100 200 L150 190 L200 214 L252 186 L300 176 L352 196 L400 180 V350 H0 Z', DAY ? '#42786e' : '#48608a');
  var spur = P('M70 224 L138 214 L196 312 L120 330 Z', DAY ? '#35694a' : '#3a5a64') + P('M330 218 L262 210 L206 300 L290 322 Z', DAY ? '#2f6044' : '#365660');
  var walls = P('M0 178 Q34 170 62 188 L96 236 L128 262 L152 306 L184 350 H0 Z', '#3f6650') +
    P('M400 170 Q362 164 334 186 L306 232 L268 262 L250 304 L218 350 H400 Z', '#34584a');
  var cliffs = P('M62 190 L76 208 L72 236 L58 212 Z', '#9a8478') + P('M128 264 L140 286 L130 300 L120 276 Z', '#9a8478') + P('M334 188 L322 210 L330 236 L342 208 Z', '#8a746c') + P('M268 264 L256 290 L266 300 L278 276 Z', '#8a746c');
  var creek = P('M198 232 Q212 246 194 260 Q172 276 204 292 Q232 308 196 326 Q176 340 184 350 H218 Q206 336 228 324 Q256 304 224 288 Q200 276 214 262 Q232 246 204 232 Z', '#7fc0e0');
  var woods = '', cols = ['#2f5a48', '#2a4c3e', '#c8842c', '#2f5a48', '#b0602c', '#3f6e50', '#2a4c3e'], k = 0;
  [[4, 188, 60, 232], [2, 222, 98, 262], [4, 262, 126, 298], [6, 304, 150, 338], [396, 182, 338, 222], [398, 218, 300, 256], [396, 258, 262, 294], [394, 300, 240, 340]].forEach(function (r) {
    for (var i = 0; i < 7; i++, k++) woods += pine(r[0] + (r[2] - r[0]) * i / 6, r[1] + (r[3] - r[1]) * i / 6 + (k % 3) * 4, 20 + (k % 4) * 3, cols[k % cols.length]);
  });
  return wrap({ seed: 111, lst: 17, az: 165, dark: true }, far + spur + creek + walls + cliffs + woods +
    L('M150 188 q7 -7 14 0 q7 -7 14 0 M232 206 q5 -5 10 0 q5 -5 10 0', '#20202c', 2.4));
};

/* Muncie: Minnetrista, the stage from Muncie Kombat (pictures of it by day and by night), with the AT&T building and Ball State's Teachers College in the distance */
S.in_muncie = function () {
  var y0 = 350 - 153 * .82, x, y, i;
  /* the AT&T building: tall, beige, no windows, the blue globe near the top */
  var att = R(5, 150, 25, 170, '#b8a888') + R(24, 150, 6, 170, '#978868') + L('M10 158 V320 M15 158 V320 M20 158 V320', '#a39474', 1.4) + R(3, 146, 29, 6, '#4a4450') + L('M17 146 V136', '#4a4450', 1.6);
  var globe = C(17.5, 170, 7, DAY ? '#1f86d6' : '#38a0f0') + L('M11.5 166.5 h12 M10.6 170 h13.8 M11.5 173.5 h12', DAY ? '#bfe0f8' : '#cfeaff', 1.3) + (DAY ? '' : C(17.5, 170, 16, '#38a0f0', ' opacity=".22"') + C(17, 135, 2, '#ff5a5a'));
  /* Teachers College: ten floors, a brick pier at each end and a limestone and glass face between them */
  var tc = R(318, 226, 60, 96, '#c8bca2') + R(318, 229, 9, 93, '#8a4030') + R(369, 229, 9, 93, '#8a4030') + R(328, 230, 40, 92, '#4a6078');
  for (x = 330; x < 368; x += 4) tc += R(x, 230, 1.3, 92, '#d8ceb8');
  for (y = 238; y < 322; y += 8.6) tc += R(328, y, 40, 1.4, '#d8ceb8');
  for (i = 0; i < 26; i++) tc += (i * 7) % 5 < 2 ? R(331.6 + (i * 5) % 9 * 4, 232 + (i * 3) % 10 * 8.6, 2.2, 5, '#ffd98a') : '';
  return wrap({ seed: 5, lst: 3, az: 118 }, att + tc + ground('#4f7a4a', 318), '').replace('</svg>', globe + '<image href="assets/minnetrista-' + (DAY ? 'day' : 'night') + '.webp" x="0" y="' + y0 + '" width="400" height="' + (153 * .82) + '" preserveAspectRatio="none"/></svg>');
};

/* Akron: the All-America (Y) Bridge arches, the Huntington Tower and the Quaker Square silos */
S.oh_akron = function () {
  var win = function (x, y, w, h) { var o = ''; for (var j = y; j < y + h; j += 10) for (var i = x; i < x + w - 3; i += 8) if ((i * 7 + j) % 5 > 0) o += R(i, j, 4, 5, '#ffd98a'); return o; };
  var silos = '';
  for (var x = 6; x < 120; x += 19) silos += R(x, 178, 19, 80, '#dccfb4') + '<ellipse cx="' + (x + 9.5) + '" cy="178" rx="9.5" ry="5" fill="#f0e8d0"/>' + R(x + 14, 178, 5, 80, '#000', ' opacity=".2"') + R(x + 7, 196, 5, 7, '#ffd98a') + R(x + 7, 216, 5, 7, '#ffd98a') + R(x + 7, 236, 5, 7, '#ffd98a');
  silos += R(20, 162, 86, 16, '#a4553f') + win(26, 166, 74, 8);
  var tower = R(264, 160, 56, 100, '#c8a480') + R(272, 130, 40, 32, '#c8a480') + R(279, 110, 26, 22, '#d8b890') + R(285, 98, 14, 14, '#d8b890') + P('M285 98 L292 86 L299 98 Z', '#8a5a52') +
    L('M292 88 V50', '#e8dcc0', 2.4) + L('M289.5 88 L292 70 L294.5 88', '#e8dcc0', 1.4) + C(292, 48, 3.5, '#ff6a6a') + win(270, 168, 48, 84) + win(277, 136, 34, 22) + win(284, 114, 20, 14);
  var rest = R(214, 196, 44, 64, '#6a5a80') + win(220, 202, 36, 54) + R(326, 178, 34, 82, '#4a6080') + win(332, 184, 26, 72) + R(362, 204, 36, 56, '#8a5248') + win(368, 210, 28, 46) + R(128, 222, 34, 38, '#6a4a5a') + win(134, 228, 26, 28);
  var bridge = R(-4, 258, 408, 12, '#b8b0a0') + R(-4, 252, 408, 3, '#e0d8c4');
  for (var a = -10; a < 400; a += 82) bridge += P('M' + a + ' 350 V270 H' + (a + 82) + ' V350 H' + (a + 74) + ' C' + (a + 74) + ' 268 ' + (a + 8) + ' 268 ' + (a + 8) + ' 350 Z', '#948c80');
  for (var l = 20; l < 400; l += 60) bridge += L('M' + l + ' 252 v-14', '#3a3448', 2) + C(l, 236, 3.5, '#ffe9a8');
  var valley = R(0, 270, 400, 80, '#2a4a3c');
  for (var t = 0; t < 26; t++) valley += C(t * 16, 326 + (t % 3) * 6, 12 + t % 4, t % 2 ? '#2f5a48' : '#3f6e50');
  return wrap({ seed: 41, lst: 17, az: 315 }, silos + rest + tower + valley + bridge);
};

/* Cleveland: Terminal Tower, Key Tower, the Rock Hall pyramid and a freighter on Lake Erie */
S.oh_cleveland = function () {
  var win = function (x, y, w, h) { var o = ''; for (var j = y; j < y + h; j += 10) for (var i = x; i < x + w - 3; i += 8) if ((i * 3 + j) % 4 > 0) o += R(i, j, 4, 5, '#ffd98a'); return o; };
  var term = R(8, 224, 100, 40, '#b8a890') + win(14, 230, 92, 30) + R(34, 168, 48, 58, '#cbbb9c') + win(40, 174, 40, 48) + R(30, 164, 56, 5, '#e8dcc0') +
    R(42, 134, 32, 30, '#d8c8a8') + win(47, 140, 24, 20) + R(46, 116, 24, 18, '#cbbb9c') + L('M50 118 v14 M58 118 v14 M66 118 v14', '#7a6a5a', 2.5) + R(43, 112, 30, 5, '#e8dcc0') +
    P('M49 112 Q50 94 58 84 Q66 94 67 112 Z', '#d8c8a8') + L('M58 86 V58', '#e8dcc0', 2.5) + C(58, 57, 3, '#ff6a6a');
  var key = R(122, 156, 40, 108, '#7a8aae') + win(128, 164, 32, 96) + R(126, 146, 32, 11, '#9aaace') + P('M126 146 L142 112 L158 146 Z', '#aebcde') + L('M142 112 V88 M132 146 L142 112 L152 146', '#e8ecf8', 1.6);
  var rest = R(92, 196, 30, 68, '#6a5a72') + win(98, 202, 22, 58) + R(164, 204, 36, 60, '#7a5a62') + win(170, 210, 28, 50) + R(202, 186, 30, 78, '#5a5074') + win(208, 192, 22, 68) + R(236, 222, 28, 42, '#6a4a5a') + win(241, 228, 20, 32);
  var rock = R(378, 204, 20, 60, '#e8e4ee') + win(381, 210, 16, 50) + P('M280 264 L352 176 L390 264 Z', '#7fc8d8') + P('M352 176 L390 264 L356 264 Z', '#5aa0bc') +
    L('M352 176 L304 264 M352 176 L328 264 M352 176 L356 264 M306 232 H376 M329 204 H364', '#e8f8ff', 1.6) + R(268, 244, 50, 20, '#d8d4e0') + win(272, 248, 44, 12);
  var boat = P('M128 296 H262 L250 316 H140 Z', '#a03a34') + R(140, 290, 96, 7, '#3a3448') + R(232, 272, 22, 24, '#f4f0e8') + R(236, 277, 14, 6, '#3a5a7a') + R(244, 262, 6, 11, '#3a3448');
  return wrap({ seed: 51, lst: 22, az: 5 }, term + rest + key + rock + R(0, 264, 400, 86, '#3f6aa8') + R(0, 262, 400, 6, '#8a8090') + boat + L('M20 290 h44 M60 322 h38 M300 292 h48 M330 320 h34 M170 332 h30', '#a8c4ec', 2.4));
};

/* Appleton: the downtown farmers market on College Avenue */
S.wi_market = function () {
  var shops = '';
  [[0, 204, 52, '#9a5240'], [52, 188, 46, '#6a5a7a'], [98, 216, 44, '#b08a5a'], [142, 200, 60, '#6f7a5a'], [202, 192, 56, '#8a5f48'], [258, 212, 44, '#4f6a5c'], [302, 186, 50, '#9a5240'], [352, 206, 48, '#7a4a52']].forEach(function (b) {
    shops += R(b[0], b[1], b[2], 284 - b[1], b[3]) + R(b[0], b[1], b[2], 6, '#e8dcc0');
    for (var x = b[0] + 8; x < b[0] + b[2] - 8; x += 14) shops += R(x, b[1] + 14, 7, 11, '#ffd98a');
  });
  var tent = function (x, col) {
    var o = R(x + 3, 260, 3, 46, '#d8d0c0') + R(x + 70, 260, 3, 46, '#d8d0c0') + P('M' + (x - 4) + ' 262 L' + (x + 38) + ' 234 L' + (x + 80) + ' 262 Z', col);
    for (var i = 0; i < 6; i++) o += C(x + 3 + i * 14, 262, 7, i % 2 ? '#fffaf0' : col);
    o += R(x + 8, 286, 60, 14, '#8a5a3a');
    ['#e0484a', '#f0a030', '#6aaa48', '#8a4a9a', '#e0484a', '#f0d040'].forEach(function (c, i) { o += C(x + 13 + i * 10, 284, 5.5, c); });
    return o;
  };
  return wrap({ seed: 61, lst: 17, az: 175 }, shops + ground('#3a3648', 286) + (DAY ? '' : [0, 1, 2, 3].map(function (k) { var x = k * 100, o = L('M' + x + ' 236 q50 26 100 0', '#3a3448', 1.4); for (var i = 1; i < 8; i++) o += C(x + i * 12.5, 236 + 13 * (1 - Math.pow(i / 4 - 1, 2)), 5, '#ffc65a', ' opacity=".25"') + C(x + i * 12.5, 236 + 13 * (1 - Math.pow(i / 4 - 1, 2)), 2, '#ffe9a8'); return o; }).join('')) + tent(10, '#d0504a') + tent(104, '#3f8a6a') + tent(312, '#3a6ab0'));
};

/* a Lake Michigan beach with dunes and a red lighthouse */
S.wi_beach = function () {
  var grass = '';
  [14, 30, 52, 76, 340, 362, 384].forEach(function (x) { grass += L('M' + x + ' 300 q-4 -16 -10 -22 M' + x + ' 300 q0 -18 2 -28 M' + x + ' 300 q4 -14 12 -20', '#8a9a48', 2.4); });
  var light = R(300, 248, 92, 12, '#8a8088') + P('M326 248 L332 176 H350 L356 248 Z', '#c8463c') + R(329, 212, 24, 14, '#fffaf0') + R(330, 164, 22, 12, '#2a2a34') + R(335, 166, 12, 8, '#ffe9a8') + P('M328 164 L341 150 L354 164 Z', '#c8463c') + C(341, 170, 16, '#ffe9a8', ' opacity=".25"');
  return wrap({ seed: 71, lst: 17, az: 85, dark: true }, R(0, 244, 400, 106, '#3f6aa8') + L('M20 258 h44 M110 266 h34 M190 256 h40 M250 272 h30 M60 278 h28', '#a8c4ec', 2.2) +
    P('M0 286 Q60 272 130 296 Q210 320 290 292 Q350 272 400 282 V350 H0 Z', '#d8b888') + L('M0 284 Q60 270 130 294 Q210 318 290 290 Q350 270 400 280', '#f4f0e8', 3) + grass + '<g transform="translate(358 340) scale(.82) translate(-341 -260)">' + light + '</g>' +
    L('M188 318 q8 -3 14 0 M206 330 q8 -3 14 0', '#b89868', 4));
};


/* Cuyahoga Valley: one big waterfall over a sandstone ledge, fall trees along the rim */
S.oh_valley = function () {
  var fall = ['#d8902c', '#c4552c', '#e0b03c', '#a8402a', '#4f7a4c', '#d8902c', '#e0b03c'], rim = '', i;
  for (i = 0; i < 15; i++) rim += C(-6 + i * 30, 226 + (i * 7) % 9, 19 + (i * 5) % 6, ['#7a3f3a', '#8a5238', '#6a4a3a'][i % 3]);
  for (i = 0; i < 13; i++) if (i < 7 || i > 9) rim += R(6 + i * 32, 240, 4, 14, '#3b2a2a') + C(8 + i * 32, 234 + (i * 5) % 7, 15 + (i * 3) % 5, fall[i % 7]);
  var rock = P('M0 254 Q110 246 214 252 L222 258 H338 L346 252 Q376 248 400 252 V336 H0 Z', '#7d5a4a');
  [[262, '#a87c64'], [276, '#5f4238'], [288, '#a87c64'], [302, '#5f4238'], [314, '#946a56']].forEach(function (b, n) { rock += L('M0 ' + b[0] + ' Q60 ' + (b[0] - 5) + ' 120 ' + b[0] + ' T' + (216 - n * 5) + ' ' + b[0] + ' M' + (346 + n * 5) + ' ' + b[0] + ' Q376 ' + (b[0] - 4) + ' 400 ' + b[0], b[1], 4.5); });
  var water = P('M226 250 Q282 243 336 250 L340 262 Q346 268 348 282 L360 322 H202 L214 282 Q216 268 222 262 Z', '#a9d8f2');
  for (i = 0; i < 9; i++) { var a = 232 + i * 12.2, z = 208 + i * 18; water += L('M' + a + ' 250 Q' + (a - (4 - i) * 1.5) + ' 280 ' + z + ' 320', i % 2 ? '#dff2fd' : '#ffffff', i % 2 ? 4 : 7); }
  var pool = P('M150 330 Q200 314 282 316 Q366 314 400 328 V350 H60 Q90 338 150 330 Z', '#4a9acb') + L('M176 340 h40 M250 344 h54 M330 338 h36', '#cfeaff', 2.4);
  var mist = ''; for (i = 0; i < 11; i++) mist += C(204 + i * 15.6, 321 + (i % 3) * 2, 8 + (i % 2) * 3, '#ffffff', ' opacity=".9"');
  var bank = P('M0 326 Q60 318 108 332 Q90 342 62 350 H0 Z', '#3b5a3e') + tree(26, 330, 17, '#c4552c') + tree(66, 334, 12, '#e0b03c');
  return wrap({ seed: 31, lst: 22, az: 45, dark: true }, rim + rock + water + pool + mist + bank);
};
/* Kent State in the fall: a columned hall at the top of Front Campus, the walk up the hill, and one of the black squirrels */
S.oh_kent = function () {
  var fall = ['#d8902c', '#c4552c', '#e0b03c', '#a8402a', '#d8702c'], i, h = '';
  function big(x, y, r, c, c2) { return P('M' + (x - 3) + ' ' + y + ' L' + (x - 1.5) + ' ' + (y - r * 1.5) + ' h3 L' + (x + 3) + ' ' + y + ' Z', '#4a3428') + C(x - r * .62, y - r * 1.25, r * .66, c) + C(x + r * .62, y - r * 1.2, r * .68, c) + C(x, y - r * 1.75, r * .86, c) + C(x - r * .28, y - r * 1.95, r * .42, c2) + C(x + r * .45, y - r * 1.42, r * .34, c2); }
  for (i = 0; i < 17; i++) h += C(-4 + i * 26, 270 + (i * 7) % 8, 15 + (i * 5) % 6, ['#8a5238', '#a8642e', '#6a5a3a'][i % 3]);
  /* the hall: buff brick wings, white portico with a pediment */
  var hall = R(190, 262, 196, 50, '#d2b483') + R(186, 257, 204, 7, '#f0e6d0') + R(190, 306, 196, 6, '#b89a6c');
  for (i = 0; i < 11; i++) { var x = 197 + i * 17.4; if (x > 254 && x < 318) continue; hall += R(x, 269, 8, 12, '#ffd98a') + R(x, 288, 8, 13, '#ffd98a') + R(x - 1, 281, 10, 1.6, '#f0e6d0'); }
  hall += R(252, 250, 72, 62, '#c4a676') + P('M246 252 L288 230 L330 252 Z', '#fffaf0') + P('M258 249 L288 234 L318 249 Z', '#d8ccb4') + R(248, 251, 80, 6, '#fffaf0') + R(280, 280, 16, 32, '#5a3a2a') + R(283, 283, 10, 12, '#ffd98a');
  for (i = 0; i < 6; i++) hall += R(252 + i * 13.4, 257, 5.4, 53, '#fffaf0') + R(255.8 + i * 13.4, 257, 1.6, 53, '#cfc4b0') + R(250.6 + i * 13.4, 256, 8.2, 2.6, '#fffaf0');
  hall += R(246, 309, 84, 4, '#e8dcc8') + R(242, 313, 92, 4, '#d8ccb8');
  var hill = P('M0 318 Q90 300 190 310 T400 312 V350 H0 Z', '#6f9a48') + P('M0 334 Q120 318 260 328 T400 330 V350 H0 Z', '#5f8a40') + P('M276 316 H302 Q296 328 246 336 Q206 342 196 350 H150 Q160 336 214 330 Q268 324 276 316 Z', '#d8cbb0');
  var leaves = ''; for (i = 0; i < 46; i++) leaves += '<ellipse cx="' + (i * 61 + 7) % 400 + '" cy="' + (326 + (i * 17) % 22) + '" rx="2.6" ry="1.5" transform="rotate(' + (i * 47) % 180 + ' ' + (i * 61 + 7) % 400 + ' ' + (326 + (i * 17) % 22) + ')" fill="' + fall[i % 5] + '"/>';
  var lamp = L('M174 330 V286', '#2a2a30', 2.6) + C(174, 282, 11, '#ffc65a', ' opacity=".28"') + C(174, 282, 5, '#ffe9a8');
  var squirrel = '<g transform="translate(108 340)">' + P('M-9 0 Q-20 -6 -17 -18 Q-14 -27 -6 -23 Q-1 -19 -6 -14 Q-10 -9 -4 -4 Z', '#1c1a20') + '<ellipse cx="2" cy="-6" rx="7" ry="7.4" fill="#1c1a20"/>' + C(8, -14, 4.6, '#1c1a20') + P('M5.5 -17 l.6 -5 l3 3.6 Z', '#1c1a20') + C(9.6, -14.8, 1, '#ffffff') + P('M7 -8 l6 -1 v2 l-5 1.6 Z', '#1c1a20') + C(13.4, -8.6, 2, '#a8702c') + '</g>';
  return wrap({ seed: 121, lst: 22, az: 80 }, h + hall + hill + big(28, 330, 24, '#d8702c', '#eda04a') + big(82, 322, 15, '#e0b03c', '#f2d070') + big(150, 316, 11, '#c4552c', '#e07a48') + big(382, 330, 22, '#c4452c', '#e87a4a') + lamp + leaves + squirrel);
};
/* Westfield, Indiana, in the 1990s: a few two story brick buildings, The Pop-In with its parking lot and a kid's bike out front,
   and a tractor going down the street */
S.in_westfield = function () {
  var h = '', k;
  function shop(x, w, top, col, trim, awn) {
    var o = R(x, top, w, 316 - top, col) + R(x - 2, top - 5, w + 4, 7, trim);
    for (k = 0; k < 2; k++) { var wx = x + w * (k ? .62 : .16); o += R(wx - 1.5, top + 14, 14, 25, trim) + R(wx, top + 15.5, 11, 22, k ? '#3a4458' : '#ffd98a') + R(wx, top + 26, 11, 1.4, trim); }
    return o + P('M' + (x + 1) + ' 278 H' + (x + w - 1) + ' l3 9 H' + (x - 2) + ' Z', awn) + R(x + 5, 289, w * .52, 22, '#ffd98a') + R(x + w * .72, 289, 9, 27, '#5a3426');
  }
  h += tree(150, 316, 15, '#3f7a44') + tree(396, 314, 18, '#3f7a44');
  h += shop(-10, 48, 230, '#a5523f', '#d8c8a8', '#3f7a4c') + shop(38, 46, 222, '#c4a06a', '#f0e6d0', '#b8433a') + shop(84, 46, 232, '#8a4636', '#d8c8a8', '#3a5a9a');
  h += R(0, 314, 400, 12, '#c9c2b4') + R(0, 326, 400, 24, '#5a5862') + L('M8 339 h28 M66 339 h28 M124 339 h0 M240 339 h28 M298 339 h28 M356 339 h28', '#e8c84a', 2.6);
  /* The Pop-In, a convenience store */
  h += P('M196 311 H400 V326 H178 Z', '#6a6872') + L('M226 312 L218 325 M262 312 L257 325 M298 312 L296 325 M334 312 L335 325 M370 312 L374 325', '#f0ece0', 1.8);
  h += R(222, 266, 156, 46, '#d8c4a0') + R(222, 304, 156, 8, '#a5523f') + R(214, 246, 172, 22, '#b8332e') + R(214, 264, 172, 4, '#f4efe2') + R(214, 243, 172, 4, '#f4efe2');
  h += R(230, 273, 46, 30, '#f4efe2') + R(232, 275, 42, 26, '#ffd98a') + R(324, 273, 46, 30, '#f4efe2') + R(326, 275, 42, 26, '#ffd98a') + R(287, 272, 28, 40, '#f4efe2') + R(289, 274, 11.500, 38, '#ffd98a') + R(302, 274, 11.500, 38, '#ffd98a');
  h += R(236, 279, 15, 10, '#f4efe2') + L('M238.500 282.500 h10 M238.500 285.500 h7', '#b8332e', 1.3) + R(348, 280, 15, 9, '#3a6ab0');
  h += '<text x="300" y="262.500" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-weight="900" font-size="17.5" letter-spacing="1.2" fill="' + (DAY ? '#fffaf0' : '#ffe9a8') + '">THE POP-IN</text>';
  /* the bike, parked in front */
  h += '<g transform="translate(246 318)">' + L('M-11 0 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M11 0 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0', '#26242c', 2.300) + L('M-11 0 L-6 -12 H7 L11 0 M-6 -12 L1 0 H-11 M1 0 L7 -12 M-6 -12 L-7.500 -16 M7 -12 L6 -18 h6', '#8a3ab8', 2.400) + L('M-11 -17 h8', '#26242c', 3) + '</g>';
  /* the tractor */
  var t = L('M196 318 V304 M196 304 q0 -4 4 -4', '#3a3a40', 3) + C(202, 296, 4, '#9a9aa4', ' opacity=".5"') + C(211, 288, 5.5, '#9a9aa4', ' opacity=".35"') +
    P('M180 330 V316 q0 -4 4 -4 h34 v18 Z', '#c8362c') + R(178, 314, 4, 13, '#e8e0d0') + L('M186 318 h26 M186 323 h26', '#8a2018', 1.6) + P('M216 330 v-22 h8 l4 10 h20 v14 Z', '#c8362c') + L('M222 308 l-7 -7', '#2a2830', 2.6) + L('M210 303 l8 -5', '#2a2830', 2.6) +
    /* the farmer: ball cap, plaid shirt, overalls */
    P('M228 318 q-1 -20 9 -20 q9 0 9 20 z', '#3a5a9a') + P('M229 306 q1 -10 8 -10 q7 0 8 9 l-2 3 h-12 z', '#b8433a') + L('M231 303 L217 302', '#b8433a', 4.4) + C(215.5, 301.6, 2.6, '#e0a880') + C(236, 289, 6.6, '#e0a880') + P('M229 288 q0 -8 7.4 -8 q7 0 7 7 l-13 .4 l-8 1.4 q0 -1.4 6.600 -.8 z', '#3f7a4c') + C(233, 289.600, .9, '#2a2020') + L('M231 292.600 q2 1.600 4 .4', '#8a4a3a', 1.2) + P('M244 318 h9 v-16 h-4 v11 h-5 z', '#2a2830');
  function wheel(x, y, r) { var o = C(x, y, r, '#232129'), k; for (k = 0; k < 12; k++) o += '<rect x="' + (x - 1.6) + '" y="' + (y - r - 1.4) + '" width="3.2" height="4" fill="#232129" transform="rotate(' + k * 30 + ' ' + x + ' ' + y + ')"/>'; return o + C(x, y, r * .56, '#e8c84a') + C(x, y, r * .2, '#8a6a1a'); }
  t += wheel(242, 325, 17) + wheel(188, 333, 9);
  return wrap({ seed: 131, lst: 17, az: 60 }, h + '<g transform="translate(-44 4)">' + t + '</g>');
};
/* Ravenna, Ohio: the house across the street. He has a lawn chair, a Speedo, a beer and a fire, and he is having a great night */
S.oh_ravenna = function () {
  var h = '', i;
  function bare(x, y, k) { return L('M' + x + ' ' + y + ' V' + (y - 34 * k) + ' M' + x + ' ' + (y - 22 * k) + ' l' + -13 * k + ' ' + -17 * k + ' M' + x + ' ' + (y - 28 * k) + ' l' + 13 * k + ' ' + -19 * k + ' M' + x + ' ' + (y - 34 * k) + ' l' + -6 * k + ' ' + -16 * k + ' M' + (x - 8 * k) + ' ' + (y - 32 * k) + ' l' + -9 * k + ' ' + -3 * k + ' M' + (x + 7 * k) + ' ' + (y - 38 * k) + ' l' + 10 * k + ' ' + -2 * k, '#4a3a30', 3.2 * k); }
  h += bare(22, 312, 1.5) + bare(118, 308, 1.1) + bare(388, 312, 1.6);
  /* the house: one story, a roof that gave up, a tarp, a boarded window */
  h += P('M206 262 Q250 240 292 241 Q340 242 384 262 L380 266 Q296 252 210 267 Z', '#4a4450') + P('M214 262 Q262 246 292 247 Q336 248 376 262 V312 H214 Z', '#a8a890');
  for (i = 0; i < 6; i++) h += L('M214 ' + (268 + i * 7.6) + ' H376', '#8a8a74', 1.2);
  h += P('M206 262 Q250 240 292 241 Q340 242 384 262 L379 267 Q340 250 292 251 Q250 251 211 267 Z', '#5a5058') + P('M300 241.500 Q326 243 350 249 L347 262 Q322 254 298 253 Z', '#3a7ac8') + R(228, 238, 11, 18, '#8a4636') + R(226, 236, 15, 4, '#6a3428');
  h += R(226, 274, 24, 20, '#e0dcc8') + R(228, 276, 20, 16, '#ffd98a') + L('M238 276 V292 M228 284 H248', '#e0dcc8', 1.6) + R(332, 274, 26, 21, '#b08a58') + L('M332 279 h26 M332 285 h26 M332 290 h26 M334 275 l22 19', '#7a5a34', 1.6);
  h += R(280, 272, 20, 40, '#7a3a2e') + R(283, 276, 14, 14, '#ffd98a') + C(296.500, 294, 1.3, '#e8c84a') + P('M268 312 h46 v5 h-46 z', '#8a7a64') + P('M264 316 h54 v4 h-54 z', '#7a6a56') + L('M270 312 V270 M312 312 L309 270', '#c8c0a8', 2.6) + P('M262 271 L290 262 L318 269 L316 273 L290 267 L264 275 Z', '#5a5058');
  /* a dish, and the Christmas lights that never came down */
  h += L('M366 262 v-10', '#6a6a74', 2) + '<ellipse cx="368" cy="249" rx="8" ry="5" transform="rotate(-28 368 249)" fill="#c8ccd4"/>';
  /* grass, junk, a car on blocks */
  h += P('M0 312 Q110 304 214 311 T400 311 V334 H0 Z', '#6a7a44') + P('M328 326 V315 q1 -3 6 -3 l8 -1 q6 -9 11 -9 h14 q6 0 10 9 l12 2 q5 1 5 4 V326 Z', '#a8683c') + P('M345 311 q4 -6 8 -6 h5 v6 z M361 305 h6 q4 0 7 6 h-13 z', '#3a4458') + R(337, 325, 9, 6, '#9a9a94') + R(377, 325, 9, 6, '#9a9a94') + P('M362 316 h10 v7 h-10 z', '#7a8a9c');
  h += R(196, 316, 17, 12, '#3a7ac8') + R(195, 313, 19, 5, '#f0ece0');   /* the cooler */
  h += R(0, 333, 400, 17, '#565460') + L('M10 343 h30 M80 343 h30 M150 343 h30 M220 343 h30 M290 343 h30 M360 343 h30', '#b8a84a', 2);
  var k = DAY ? 1 : .86, skin = DAY ? '#efb48e' : '#dd9468', shade = DAY ? '#d8946e' : '#b86a48', cool = DAY ? '#6a7480' : '#4a5160';
  /* him, in front of his chair. Raw colors: the fire lights him */
  var man = L('M146 331 L166 309 M174 331 L150 309', cool, 2.6) + P('M143 288 L164 290 L169 311 L146 311 Z', DAY ? '#3aa06a' : '#2a7a54') + L('M147 294 L166 295 M148 300 L167 301 M149 306 L168 306', DAY ? '#f4f0e0' : '#c8b8a0', 2) + L('M142 288 L146 312 M141 303 H156', cool, 2.6) +
    L('M160 312 L180 309 L183 328', skin, 7.5) + L('M156 314 L172 316 L174 330', shade, 7.5) + P('M179 326 h11 q2 4 -1 5 h-10 z M170 328 h11 q2 4 -1 5 h-10 z', DAY ? '#4a4038' : '#3a2e28') +
    '<ellipse cx="156" cy="301" rx="11" ry="13.500" fill="' + skin + '"/><ellipse cx="160" cy="304" rx="9.500" ry="8.500" fill="' + skin + '"/>' + L('M152 294 q4 3 8 1', shade, 1.4) + C(162, 304, 1, shade) + P('M147 309 Q157 315 169 309 L167 316 Q157 319 149 315 Z', '#e02a5a') + L('M149 311 q9 4 18 0', '#ffd84d', 1.4) +
    C(155, 280, 8.200, skin) + P('M146.500 279 Q146 270 155 270 Q163 270 163.500 277 L171 278 Q170 280.500 163 280 Z', '#d8402c') + P('M148 282 Q149 292 157 291.500 Q163 290 163 283 Q159 286 155 284 Q151 285 148 282 Z', '#6a4028') + C(158.600, 280, 1, '#2a1a14') + L('M156 286.500 q3 1.500 5 -.4', '#f4e8dc', 1.6) +
    L('M150 293 L144 304 L153 306', shade, 5.500) + L('M161 293 L174 297 L179 286', skin, 5.500) + R(175.500, 275, 7, 12, '#e8c84a', ' rx="1.500"') + R(175.500, 279, 7, 4, '#ffffff') + R(176.200, 273.600, 5.600, 2, '#d8dce4');
  /* the bonfire */
  var fx = 92, fire = (DAY ? '' : C(fx, 308, 74, '#ff8a2a', ' opacity=".10"') + C(fx, 308, 50, '#ff9a3a', ' opacity=".14"') + C(fx, 308, 30, '#ffb04a', ' opacity=".2"')) + L('M72 330 L112 322 M72 322 L112 330 M78 332 H108', DAY ? '#6a4630' : '#5a3420', 6) +
    P('M72 326 Q66 306 80 296 Q80 304 85 304 Q80 284 95 268 Q95 284 103 290 Q106 284 104 278 Q120 296 113 326 Q92 334 72 326 Z', '#f2601c') + P('M79 326 Q74 312 84 304 Q86 310 90 308 Q87 294 96 284 Q98 298 105 304 Q111 314 106 326 Q92 331 79 326 Z', '#ffa52c') + P('M86 326 Q83 316 91 308 Q94 300 96 298 Q97 308 101 314 Q104 320 99 326 Q92 329 86 326 Z', '#ffe27a') + C(80, 280, 1.600, '#ffb04a') + C(108, 266, 1.500, '#ffb04a') + C(98, 254, 1.200, '#ff8a2a') + C(116, 284, 1.200, '#ffb04a');
  /* the lights on the porch */
  var bulbs = '', cb = ['#ff4a4a', '#4ad86a', '#4a9aff', '#ffd84a', '#ff6ad8'];
  for (i = 0; i < 13; i++) { var bx = 214 + i * 13.500, by = 266 - Math.sin(i / 12 * Math.PI) * 14 + (i % 2) * 2.500; if (bx > 294 && bx < 352) by += 3; bulbs += (DAY ? '' : C(bx, by, 5, cb[i % 5], ' opacity=".3"')) + C(bx, by, DAY ? 1.500 : 2, cb[i % 5]); }
  return wrap({ seed: 141, lst: 22, az: 65 }, h, bulbs + fire + man);
};
/* Swensons Drive-In, Akron: the red and white stand, cars with their lights on and a curb server at a dead run */
S.oh_swensons = function () {
  var h = '', i;
  h += tree(150, 306, 15, '#2f5a48') + tree(388, 304, 20, '#2f5a48') + tree(14, 304, 18, '#3b6b55') + R(0, 300, 400, 50, '#4a4a56');
  /* the stand: brick below, glass all round, a deep red and white roof band */
  h += R(186, 262, 176, 46, '#f4efe4') + R(186, 292, 176, 16, '#a4553f');
  for (i = 0; i < 7; i++) if (i !== 3) h += R(192 + i * 24, 269, 20, 21, '#ffd98a') + L('M' + (202 + i * 24) + ' 269 v21', '#f4efe4', 1.4);
  h += R(264, 266, 20, 42, '#c0201c') + R(267, 269, 14, 25, '#ffd98a');
  h += P('M170 243 H378 L371 265 H177 Z', '#c8201c') + R(170, 240, 208, 4, '#fffaf0') + R(177, 264, 194, 3, '#fffaf0') +
    '<text x="274" y="260" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-style="italic" font-weight="900" font-size="17" letter-spacing=".6" fill="' + (DAY ? '#fffaf0' : '#ffe9a8') + '">Swensons</text>';
  /* parking lines */
  for (i = 0; i < 6; i++) h += L('M' + (24 + i * 72) + ' 318 l-9 20', '#d8d4c4', 1.8);
  function car(x, y, c, d) {   /* d: 1 faces right, -1 faces left; the lights are on, which is how you order */
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + d + ' 1)">' + P('M31 -9 L78 -17 V3 L31 -4 Z', '#ffc65a', ' opacity=".22"') + P('M-34 0 V-11 Q-33 -15 -27 -15 L-20 -16 Q-13 -27 -6 -27 H7 Q14 -27 20 -16 L29 -14 Q34 -13 34 -8 V0 Z', c) +
      P('M-16 -16 Q-10 -24 -5 -24 H-1 V-16 Z M2 -24 H7 Q12 -23 16 -16 H2 Z', '#bcd6e6') + C(-20, 0, 6.5, '#20202c') + C(20, 0, 6.5, '#20202c') + C(-20, 0, 2.6, '#c8ccd4') + C(20, 0, 2.6, '#c8ccd4') + C(32, -9, 2.4, '#ffe9a8') + R(-35, -11, 3, 5, '#d6342c') + '</g>';
  }
  h += car(60, 332, '#3f8fa8', 1) + car(346, 334, '#e0a83a', -1);
  /* the curb server: white shirt, black pants, tray up, at a sprint */
  h += '<g transform="translate(176 336)">' + L('M0 -18 L10 -10 L6 0 M0 -18 L-8 -9 L-17 -12', '#20202c', 4.4) + L('M5 0.500 h5 M-17 -12 l-2 -4', '#fffaf0', 3) + P('M-5 -17 L-1 -34 Q3 -37 8 -34 L6 -17 Z', '#fffaf0') + L('M3 -31 L-7 -27 L-12 -32', '#fffaf0', 3.6) + L('M5 -32 L14 -30 L17 -38', '#fffaf0', 3.6) + C(17, -39, 1.9, '#e0a880') + C(-12.500, -32.500, 1.9, '#e0a880') +
    C(6, -41, 5.2, '#e0a880') + P('M0.600 -41 Q0 -48 6.500 -47 Q12 -46.500 11 -42.500 Q6 -45 3 -40 Z', '#5a3426') + R(7, -42, 21, 2.4, '#c8ccd4') + P('M9 -42 q0 -5 4.500 -5 q4.500 0 4.500 5 Z', '#d8923a') + P('M20 -52 h6 l-1 10 h-4 Z', '#f4d0d8') + L('M23.500 -52 l1.500 -5', '#c8201c', 1.4) + '</g>';
  return wrap({ seed: 57, lst: 14, az: 200 }, h);
};
/* Gillett, Pennsylvania, from the top of the mountain: long ridges, the valley road and the farms far below */
S.pa_gillett = function () {
  var h = '', i, k = 0;
  h += P('M0 196 Q60 176 120 188 T240 180 T340 186 T400 178 V350 H0 Z', DAY ? '#7aa6b8' : '#5a5a90') + P('M0 214 Q70 192 140 206 T270 200 T400 204 V350 H0 Z', DAY ? '#558a92' : '#4c5a88') + P('M0 236 Q50 208 128 224 Q170 234 206 236 Q262 214 324 216 Q370 218 400 228 V350 H0 Z', DAY ? '#3f7a62' : '#40587a');
  /* the valley floor */
  var top = h; h = '';
  h += P('M0 256 Q110 234 206 238 Q310 236 400 254 V350 H0 Z', '#6f9a4c');
  h += P('M112 246 L160 240 L168 252 L104 259 Z', '#c8a850') + P('M166 240 L212 238.500 L218 249 L174 252 Z', '#4f7f3c') + P('M88 262 L166 254 L170 270 L70 278 Z', '#8ab04e') + P('M236 239 L292 241 L306 252 L236 250 Z', '#d8b85a') + P('M298 241 L350 246 L372 258 L314 253 Z', '#5a8a42') + P('M238 253 L310 255 L330 270 L240 269 Z', '#7a5a3c') + P('M320 257 L384 263 L400 276 L340 271 Z', '#9aba54') + P('M20 262 L82 254 L62 276 L0 282 V266 Z', '#4f7f3c');
  for (i = 0; i < 5; i++) h += L('M' + (246 + i * 14) + ' 254.500 l' + (1 + i * 3) + ' 14', '#96724e', 1.2);
  h += P('M222 238 Q214 246 224 254 Q234 263 218 274 Q208 284 214 300 H226 Q220 286 230 276 Q244 262 232 253 Q222 246 227 238 Z', '#7fc0e0') + L('M202 238 Q196 250 200 262 Q204 276 188 300', '#d8d0bc', 3.2);
  /* a farm: red barn, silo, white house */
  function barn(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + R(17, -22, 7, 22, '#c8ccd4') + '<ellipse cx="20.500" cy="-22" rx="3.500" ry="3" fill="#9aa0ac"/>' + P('M-14 0 V-12 L-10 -18 L0 -22 L10 -18 L14 -12 V0 Z', '#b0302a') + L('M-15.500 -11.500 L-10.500 -18.500 L0 -23 L10.500 -18.500 L15.500 -11.500', '#6a6a74', 2) + R(-5, -10, 10, 10, '#fffaf0') + R(-4, -9, 8, 9, '#8a2420') + L('M-4 -9 L4 0 M4 -9 L-4 0', '#fffaf0', 1.1) + '</g>'; }
  function house(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + R(-7, -9, 14, 9, '#f4f0e4') + P('M-9 -8.500 L0 -15 L9 -8.500 Z', '#5a6070') + R(-4.500, -6, 3, 3.500, '#ffd98a') + R(1.500, -6, 3, 3.500, '#ffd98a') + '</g>'; }
  h += barn(286, 267, .72) + house(266, 266, .7) + barn(140, 263, .6) + house(158, 264, .6) + house(186, 250, .45) + house(179, 252, .45) + house(192, 253, .45) + house(344, 258, .45);
  for (i = 0; i < 26; i++) { var x = (i * 53) % 400, y = 243 + Math.abs(x - 206) * .055 + (i % 4) * 5; if ((x > 100 && x < 165) || (x > 240 && x < 315)) continue; h += C(x, y, 2.2 + i % 3 * .7, ['#2f5a48', '#3f6e50', '#b8702c', '#2f5a48'][i % 4]); }
  h = top + '<g transform="translate(0 9)">' + h + '</g>';
  /* the mountaintop: wooded shoulders, a grassy top, ledges, a split rail fence and black-eyed Susans */
  /* treetops falling away below the edge */
  [[284, 17, 0], [292, 20, 9], [301, 24, 3]].forEach(function (q, n) { for (i = -1; i < 25; i++) { var px = i * 17 + q[2], dip = Math.max(0, 1 - Math.abs(px - 205) / 205); h += pine(px, q[0] + 8 + dip * 18, q[1] + (i * 7 + n) % 5, [['#4a7a5c', '#54805a', '#c8842c', '#4a7a5c'], ['#3a6a50', '#b0602c', '#3f6e50', '#3a6a50'], ['#2f5a48', '#34624c', '#2a4c3e', '#a85a2c']][n][(i + 4) % 4]); } });
  h += pine(8, 322, 78, '#2a4c3e') + pine(34, 326, 52, '#2f5a48') + pine(394, 322, 84, '#2a4c3e') + pine(370, 326, 54, '#2f5a48');
  h += P('M0 318 Q80 316 140 326 L262 330 Q330 318 400 316 V350 H0 Z', '#6f8a48') + P('M138 338 L146 322 L176 314 L232 312 L262 320 L272 334 L250 350 H150 Z', '#8a847c') + P('M146 322 L176 314 L232 312 L262 320 L226 327 L182 328 Z', '#c4beb2') + L('M182 328 L178 350 M226 327 L232 350 M178 339 L230 338', '#6a645c', 1.6);
  [[92, 332], [120, 334], [64, 331], [36, 329], [8, 327]].forEach(function (q, n) { h += R(q[0] - 2, q[1] - 17, 4.5, 21, '#7a6248'); if (n) h += ''; });
  h += L('M4 316 L120 324 M4 323 L120 331', '#a08a68', 3);
  [[284, 336], [292, 330], [304, 337], [318, 330], [332, 335], [346, 326], [360, 333], [376, 326], [388, 334], [300, 344], [326, 343]].forEach(function (q) { h += L('M' + q[0] + ' ' + (q[1] + 8) + ' V' + q[1], '#3f6e30', 1.5) + C(q[0], q[1], 3.8, '#f0b82a') + C(q[0], q[1], 1.6, '#4a2a1a'); });
  return wrap({ seed: 131, lst: 21, az: 20, dark: true }, h);
};

/* Petrified Forest, Arizona: a desert road out to the painted hills, with big stone logs beside it */
S.az_petrified = function () {
  var h = '', i, k, r = rnd(66);
  /* the painted hills, in bands */
  h += P('M0 214 L38 206 L60 192 H128 L150 206 L196 210 L228 198 H262 L284 210 L330 204 L352 188 H400 V262 H0 Z', '#a86a78');
  [['M0 226 Q26 212 50 216 Q74 200 98 210 Q124 206 150 224 Q176 214 204 226 Q232 210 262 216 Q292 206 318 222 Q346 206 372 212 Q388 210 400 218 V264 H0 Z', '#c4685a'],
   ['M0 232 Q26 219 50 223 Q74 208 98 217 Q124 213 150 231 Q176 221 204 233 Q232 217 262 223 Q292 213 318 229 Q346 213 372 219 Q388 217 400 225 V264 H0 Z', '#ecc8a8'],
   ['M0 236 Q26 224 50 228 Q74 213 98 222 Q124 218 150 236 Q176 226 204 238 Q232 222 262 228 Q292 218 318 234 Q346 218 372 224 Q388 222 400 230 V264 H0 Z', '#b0566a'],
   ['M0 243 Q26 233 50 236 Q74 224 98 231 Q124 228 150 243 Q176 235 204 245 Q232 232 262 237 Q292 229 318 242 Q346 229 372 234 Q388 232 400 239 V264 H0 Z', '#e09a6e'],
   ['M0 249 Q50 241 98 240 Q150 250 204 250 Q262 243 318 249 Q372 241 400 246 V264 H0 Z', '#a45a68']].forEach(function (q) { h += P(q[0], q[1]); });
  h += P('M0 254 Q120 249 220 253 T400 251 V350 H0 Z', '#dcab74') + P('M0 288 Q90 280 160 292 T400 284 V350 H0 Z', '#d29c64');
  /* the road, off to the horizon */
  h += P('M196 253.500 L201 253.500 L172 350 H22 Z', '#c08a58') + P('M197 253.500 L200 253.500 L158 350 H36 Z', '#5a5662');
  for (i = 0; i < 6; i++) { var a = [257, 263, 272, 285, 303, 328][i], b = a + [2.500, 4, 6, 9, 13, 20][i], X = function (y) { return 198.500 - (y - 253.500) * 1.052; }, w = function (y) { return .25 + (y - 253.500) * .022; }; h += P('M' + (X(a) - w(a)) + ' ' + a + ' H' + (X(a) + w(a)) + ' L' + (X(b) + w(b)) + ' ' + b + ' H' + (X(b) - w(b)) + ' Z', '#f2c84a'); }
  /* old telephone poles beside it */
  [[190, 256, 13], [178, 262, 24], [150, 274, 46]].forEach(function (q) { h += L('M' + q[0] + ' ' + q[1] + ' v-' + q[2] + ' M' + (q[0] - q[2] * .17) + ' ' + (q[1] - q[2] * .84) + ' h' + q[2] * .34, '#5a4238', Math.max(1, q[2] * .055)); });
  /* a stone log lying on its side, broken clean across, its rings gone to red, gold, violet and white */
  function log(x, y, len, rad, turn, seed) {
    var q = rnd(seed), g = '', e = rad * .52, at = 0, cuts = [0], j;
    while (at < len - rad * 1.2) { at += rad * (1 + q() * .9); cuts.push(Math.min(len, at)); } if (cuts[cuts.length - 1] < len) cuts.push(len);
    for (j = cuts.length - 2; j >= 0; j--) {
      var x0 = cuts[j] + (j ? 2.500 : 0), x1 = cuts[j + 1], dy = j % 2 ? 1.200 : 0;
      g += P('M' + x0 + ' ' + (dy - rad) + ' H' + x1 + ' A' + e + ' ' + rad + ' 0 0 1 ' + x1 + ' ' + (rad + dy) + ' H' + x0 + ' Z', '#8a4a3a') + P('M' + x0 + ' ' + (dy - rad) + ' H' + x1 + ' A' + e + ' ' + rad + ' 0 0 1 ' + (x1 + e * .86) + ' ' + (dy - rad * .5) + ' H' + x0 + ' Z', '#b87050') + P('M' + x0 + ' ' + (dy + rad * .45) + ' H' + (x1 + e * .88) + ' A' + e + ' ' + rad + ' 0 0 1 ' + x1 + ' ' + (dy + rad) + ' H' + x0 + ' Z', '#64343a');
      for (var c = 0; c < 4; c++) { var yy = dy - rad * .7 + c * rad * .42, xs = x0 + q() * 4; g += L('M' + xs + ' ' + yy + ' H' + Math.max(xs + 3, x1 - q() * 5), c % 2 ? '#d89a6a' : '#5a2c34', 1.100); }
      if (j) g += L('M' + (x0 - 1.200) + ' ' + (dy - rad) + ' V' + (dy + rad), '#40222c', 1.600);
    }
    [['#6a3438', 1], ['#e2b25a', .88], ['#c2483c', .74], ['#f0dcc4', .56], ['#8a5a9a', .44], ['#e0803c', .3], ['#fff2dc', .14]].forEach(function (t) { g += '<ellipse cx="0" cy="0" rx="' + e * t[1] + '" ry="' + rad * t[1] + '" fill="' + t[0] + '"/>'; });
    g += L('M' + -e * .5 + ' ' + -rad * .55 + ' L' + e * .1 + ' ' + -rad * .1 + ' L' + -e * .2 + ' ' + rad * .6, '#6a3438', 1);
    return '<ellipse cx="' + (x + len / 2) + '" cy="' + (y + rad * .96) + '" rx="' + (len / 2 + rad) + '" ry="' + rad * .3 + '" fill="#a87448"/><g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ')">' + g + '</g>';
  }
  /* chips of it on the ground, and desert scrub */
  for (i = 0; i < 26; i++) { var u = 176 + r() * 220, v = 296 + r() * 50; h += P('M' + u + ' ' + v + ' l3 -3.500 l4 1 l1 3 Z', ['#c2483c', '#e2b25a', '#8a5a9a', '#f0dcc4', '#8a4a3a'][i % 5]); }
  h += log(280, 271, 104, 13, -3, 5) + log(212, 314, 150, 23, 2, 9);
  function scrub(x, y, s) { var g = ''; for (var j = -4; j <= 4; j++) g += L('M' + x + ' ' + y + ' q' + j * s * .9 + ' ' + -s * 1.400 + ' ' + j * s * 1.500 + ' ' + -s * (3.400 - Math.abs(j) * .45), j % 2 ? '#7f9468' : '#93a878', s * .5); return g; }
  h += scrub(14, 300, 4) + scrub(52, 276, 2.400) + scrub(186, 346, 4.200) + scrub(392, 344, 5) + scrub(262, 276, 2) + scrub(100, 268, 1.800) + scrub(6, 344, 5);
  return wrap({ seed: 123, lst: 18, az: 170, dark: true }, h);
};

/* a bicycle leaning on its stand */
function bike(x, y, col, k) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + L('M-19 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M3 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0', '#26242c', 2.3) + L('M-11 0 L-6 -12 H7 L11 0 M-6 -12 L1 0 H-11 M1 0 L7 -12 M-6 -12 L-7.500 -16 M7 -12 L6 -18 h6', col, 2.4) + L('M-11 -17 h8', '#26242c', 3) + '</g>';
}
/* a tall woodland tree: a long bare trunk and a crown high up */
function tall(x, y, h, r, f, g) {
  return P('M' + (x - h * .022) + ' ' + y + ' L' + (x - h * .013) + ' ' + (y - h) + ' h' + h * .026 + ' L' + (x + h * .022) + ' ' + y + ' Z', '#5a4636') + L('M' + x + ' ' + (y - h * .55) + ' l' + r * .6 + ' ' + -r * .7 + ' M' + x + ' ' + (y - h * .62) + ' l' + -r * .6 + ' ' + -r * .6, '#5a4636', Math.max(1.4, h * .012)) +
    C(x - r * .72, y - h * .86, r * .74, f) + C(x + r * .74, y - h * .84, r * .7, f) + C(x, y - h, r, f) + C(x - r * .3, y - h * 1.02 - r * .3, r * .62, g) + C(x + r * .52, y - h * .93, r * .44, g);
}
/* Whitewater Park, Indiana: a modern state park cabin among tall trees on gently rolling ground */
S.in_whitewater = function () {
  var h = '', i, F = ['#2f5e40', '#376b46', '#2b553c', '#40754a'], G = ['#437f50', '#4c8a55', '#3c7449', '#568f58'];
  h += P('M0 232 Q70 206 150 222 T290 214 T400 222 V350 H0 Z', '#3a6a4c') + P('M0 256 Q90 232 190 250 T400 240 V350 H0 Z', '#34603f');
  /* the woods, deep ones first */
  h += P('M0 262 V158 Q24 138 48 156 Q76 134 106 154 Q134 136 162 156 Q192 138 222 156 Q250 136 280 154 Q308 138 336 156 Q364 136 400 154 V262 Z', '#1f4030');
  for (i = 0; i < 17; i++) h += tall(4 + i * 25, 276 + (i * 7) % 9, 120 + (i * 37) % 46, 17 + (i * 5) % 6, ['#28503a', '#2c5840', '#254a36'][i % 3], ['#2f5c42', '#346448', '#2b543d'][i % 3]);
  h += P('M0 280 Q80 262 170 278 T330 274 T400 270 V350 H0 Z', '#4c7f46');
  [[18, 300, 196, 27], [66, 292, 168, 22], [118, 296, 184, 24], [166, 288, 160, 20], [372, 292, 176, 24], [398, 304, 206, 28]].forEach(function (q, n) { h += tall(q[0], q[1], q[2], q[3], F[n % 4], G[n % 4]); });
  /* the cabin: wood siding, a big window wall under a wide gable, a deck with a rail */
  h += R(330, 246, 11, 22, '#8a8378') + R(328, 244, 15, 4, '#6e685f');
  h += R(214, 274, 138, 40, '#a87a4e'); for (i = 0; i < 4; i++) h += L('M214 ' + (282 + i * 8) + ' H352', '#8f643e', 1.2);
  h += P('M226 314 V270 L262 249 L298 270 V314 Z', '#b98a5a') + P('M234 312 V275 L262 258.500 L290 275 V312 Z', '#ffd98a') + L('M262 258 V312 M234 285 H290 M248 268 V312 M276 268 V312', '#5c4430', 2.2);
  h += P('M292 275 H356 L346 260 H286 Z', '#4a5a52') + P('M208 276 H232 L250 262 H216 Z', '#4a5a52') + P('M218 279 L262 251 L306 279 L306 272 L262 243 L218 272 Z', '#3c4a44');
  h += R(304, 284, 13, 30, '#3f5f56') + R(306.500, 287, 8, 10, '#ffd98a') + C(314.500, 301, 1.1, '#e8d8a0') + R(324, 285, 20, 14, '#5c4430') + R(326, 287, 16, 10, '#ffd98a') + L('M334 287 v10', '#5c4430', 1.4);
  h += R(206, 313, 154, 5, '#8a6242') + R(212, 318, 4, 8, '#5c4430') + R(280, 318, 4, 8, '#5c4430') + R(350, 318, 4, 8, '#5c4430');
  h += L('M208 300 H232 M208 306 H232 M208 298 V313 M220 298 V313 M322 304 H358 M358 302 V313 M340 304 V313', '#6e4d34', 2);
  /* the ground rolls down to a gravel path, a picnic table and a fire ring */
  h += P('M0 312 Q70 298 150 314 T300 322 T400 316 V350 H0 Z', '#5f9450') + P('M296 318 H322 Q318 328 288 336 Q262 342 254 350 H196 Q216 336 258 330 Q292 326 296 318 Z', '#cbb894');
  h += P('M0 332 Q60 322 130 336 T210 350 H0 Z', '#6da05a');
  h += L('M100 324 L94 337 M130 324 L136 337', '#6e4d34', 3) + R(92, 320, 46, 4.500, '#a87a4e') + R(84, 329, 62, 3.500, '#946a42');
  h += '<ellipse cx="172" cy="334" rx="13" ry="4.500" fill="#7a746c"/><ellipse cx="172" cy="333" rx="9" ry="2.800" fill="#2e2a2c"/>' + L('M166 333 L178 329 M178 333 L166 329', '#6e4d34', 2.4) + P('M168 331 Q166 325 171 321 Q171 325 174 323 Q178 328 175.500 331 Z', '#f08a2c') + P('M170 331 Q169.500 327 172 325 Q174.500 328 173.500 331 Z', '#ffe08c');
  [[24, 338], [46, 342], [364, 334], [384, 340], [350, 344], [10, 346]].forEach(function (q) { for (var j = -2; j <= 2; j++) h += L('M' + q[0] + ' ' + q[1] + ' q' + j * 2.4 + ' -5 ' + j * 4.5 + ' ' + (-8 + Math.abs(j) * 1.6), j % 2 ? '#3f7a44' : '#4e8a4e', 2); });
  return wrap({ seed: 1949, lst: 20, az: 0, dark: true }, h);
};
/* Kelleys Island, Ohio, in Lake Erie: a little cabin with its back to the woods, bikes out front, the lake at the door */
S.oh_kelleys = function () {
  var h = '', i;
  h += P('M0 268 Q20 260 44 263 T96 265 L104 270 H0 Z', '#4a6a5c') + R(0, 268, 400, 82, '#3f7fb4') + R(0, 268, 400, 9, '#5f9ac6');
  for (i = 0; i < 18; i++) h += L('M' + (i * 47 % 190 + 2) + ' ' + (278 + (i * 13) % 46) + ' h' + (9 + i % 3 * 7), i % 3 ? '#8fc0e0' : '#cfe6f4', 1.8, ' opacity=".7"');
  /* a sailboat and a far lighthouse */
  h += '<g transform="translate(58 292)">' + P('M-15 0 H15 L10 7 H-10 Z', '#f4efe4') + P('M1 -30 V-2 H15 Z', '#fffaf0') + P('M-2 -26 V-2 H-12 Z', '#d6453a') + L('M-.500 -32 V0', '#5a3a2c', 1.8) + '</g>';
  h += P('M18 262 L19.500 247 H24.500 L26 262 Z', '#f4efe4') + R(18.500, 243, 7, 4, '#ffd98a') + P('M17.500 243 L22 239 L26.500 243 Z', '#c0392b');
  /* the woods */
  for (i = 0; i < 9; i++) h += tall(186 + i * 27, 290, 66 + (i * 31) % 34, 15 + (i * 5) % 6, ['#2f5a42', '#36654a', '#2a523c'][i % 3], ['#3c7050', '#437a56', '#356648'][i % 3]);
  h += pine(172, 298, 52, '#2a4f42') + pine(152, 302, 36, '#315a49') + pine(392, 300, 88, '#2a4f42') + pine(366, 300, 66, '#315a49');
  for (i = 0; i < 12; i++) h += C(172 + i * 21, 294 + (i * 5) % 6, 10 + (i * 3) % 4, i % 2 ? '#3f7048' : '#4a7d50');
  /* grass, then the flat limestone shelves down to the water */
  h += P('M116 312 Q150 296 210 300 T400 298 V350 H96 Q100 326 116 312 Z', '#6d9e54');
  h += P('M58 350 L70 338 L92 334 L98 322 L122 317 L134 309 L152 313 L146 323 L160 331 L150 340 L166 350 Z', '#d8d2c2') + P('M58 350 L70 338 L92 334 L98 322 L122 317 L134 309 L137 313 L126 321 L104 326 L99 338 L78 342 L72 350 Z', '#b4ac9a') + L('M104 326 H146 M99 338 H150 M112 332 h26', '#a39b88', 1.5);
  /* the cabin */
  h += R(306, 246, 10, 18, '#a8a294') + R(304, 244, 14, 4, '#8c8678');
  h += R(238, 272, 96, 42, '#e9e2cf'); for (i = 0; i < 5; i++) h += L('M238 ' + (279 + i * 7) + ' H334', '#cfc6b0', 1.1);
  h += P('M230 274 L246 250 H326 L342 274 Z', '#4f7282') + L('M236 266 H336 M241 258 H331', '#43626f', 1.4) + R(230, 272, 112, 3.500, '#fffaf0');
  h += R(279, 284, 16, 30, '#c0453a') + R(282, 287, 10, 10, '#ffd98a') + C(292, 301, 1.2, '#ffe9a8');
  [[250, 284], [306, 284]].forEach(function (q) { h += R(q[0] - 5, q[1], 4, 16, '#4f7282') + R(q[0] + 17, q[1], 4, 16, '#4f7282') + R(q[0] - 1, q[1], 18, 16, '#fffaf0') + R(q[0] + 1, q[1] + 2, 14, 12, '#ffd98a') + L('M' + (q[0] + 8) + ' ' + (q[1] + 2) + ' v12 M' + (q[0] + 1) + ' ' + (q[1] + 8) + ' h14', '#fffaf0', 1.4); });
  h += R(272, 313, 30, 4, '#b4ac9a') + P('M274 317 H300 Q304 330 284 350 H236 Q270 332 274 317 Z', '#dccfa8');
  /* two bikes out front */
  h += bike(222, 326, '#d6453a', 1.02) + bike(336, 328, '#2f8f9a', 1.02);
  return wrap({ seed: 412, lst: 16, az: 330, moon: [92, 214, 13], dark: true }, h);
};

/* every scene is drawn for a sunny day or for the night */
Object.keys(S).forEach(function (k) { var f = S[k]; S[k] = function (dark) { DAY = !dark; return f(); }; });
window.CRITTERS.scenes = S;
})();
