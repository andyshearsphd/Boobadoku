/*
 * BOOBADOKU: round backgrounds. Three per state, drawn behind the top of the game screen.
 * The landmarks sit low and to the sides, where the host and the speech bubble leave room.
 * config.js "places" lists which scenes belong to which state.
 */
(function () {
function wrap(sky, body) {
  return '<svg viewBox="0 0 400 350" preserveAspectRatio="xMidYMax slice">' +
    '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '" stop-opacity="0"/><stop offset=".55" stop-color="' + sky[0] + '" stop-opacity=".55"/><stop offset="1" stop-color="' + sky[1] + '"/></linearGradient></defs>' +
    '<rect width="400" height="350" fill="url(#sk)"/>' + stars() + body + '</svg>';
}
function stars() {
  var h = '';
  for (var i = 0; i < 34; i++) h += '<circle cx="' + (i * 97 + 13) % 400 + '" cy="' + (i * 53 + 9) % 210 + '" r="' + (i % 4 ? 1 : 1.8) + '" fill="#fff" opacity=".55"/>';
  return h;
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
  return P('M0 190 L46 156 L92 188 L150 164 L212 208 L262 176 L320 150 L364 180 L400 164 V350 H0 Z', '#4e4a7c') +
    P('M0 232 L58 198 L118 234 L176 214 L232 246 L296 204 L352 230 L400 208 V350 H0 Z', '#3e5468');
}


/* INDIANA */
/* the old depot on the Cardinal Greenway */
S.in_depot = function () {
  var win = '';
  for (var i = 0; i < 5; i++) win += P('M' + (232 + i * 30) + ' 322 v-18 q7 -9 14 0 v18 z', '#ffd98a');
  return wrap(['#2d3563', '#d98d8a'],
    tree(30, 330, 24, '#355f46') + tree(70, 332, 16, '#41704f') + tree(186, 328, 14, '#355f46') +
    R(220, 288, 166, 46, '#a5523f') + P('M206 292 L232 262 H374 L400 292 Z', '#4d3b52') + R(280, 244, 44, 24, '#a5523f') + P('M272 246 L302 226 L332 246 Z', '#4d3b52') + R(294, 250, 16, 12, '#ffd98a') +
    R(214, 292, 178, 5, '#e7d6c2') + win +
    ground('#2c4a38', 336) + P('M0 350 L150 336 H190 L90 350 Z', '#b7a58c') +
    L('M108 340 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M146 340 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M108 340 L120 322 H140 L146 340 M120 322 L128 340 L140 322 M128 340 H108 M117 318 h9 M140 322 l-3 -7 h8', '#f0e6da', 2.4));
};
/* a shelf of blue canning jars */
S.in_jars = function () {
  function jar(x, w, h, fill) {
    var y = 332 - h;
    return R(x + 4, y - 9, w - 8, 9, '#b9bfc9', ' rx="2"') + L('M' + (x + 6) + ' ' + (y - 5) + ' H' + (x + w - 6), '#7d848f', 1.4) +
      R(x, y, w, h, '#7fd0e6', ' rx="9" fill-opacity=".55" stroke="#bfeaf5" stroke-width="2"') + R(x + 3, y + h * .38, w - 6, h * .62 - 3, fill, ' rx="7" opacity=".9"') +
      L('M' + (x + 7) + ' ' + (y + 8) + ' V' + (y + h - 10), '#fff', 3, ' opacity=".55"');
  }
  return wrap(['#41305e', '#8a5a6e'],
    jar(12, 42, 58, '#d9556b') + jar(62, 36, 46, '#e8a63a') + jar(216, 40, 52, '#7a3f78') + jar(264, 48, 74, '#e8a63a') + jar(320, 36, 48, '#6fa85a') + jar(362, 34, 62, '#d9556b') +
    R(0, 332, 400, 10, '#8a5a38') + R(0, 342, 400, 8, '#5f3c26'));
};

/* OHIO */
/* the Goodyear Airdock with a blimp over it */
S.oh_airdock = function () {
  var ribs = '';
  for (var i = 1; i < 7; i++) ribs += L('M' + (196 + i * 28) + ' 336 Q' + (210 + i * 22) + ' ' + (262 + Math.abs(i - 3.5) * 5) + ' ' + (290) + ' 270', '#8f97ad', 1.6, ' opacity=".7"');
  return wrap(['#22335f', '#7a86b8'],
    '<g><ellipse cx="62" cy="246" rx="52" ry="21" fill="#d9dde6"/><ellipse cx="62" cy="252" rx="46" ry="11" fill="#aab1c2"/>' + P('M14 246 L-2 228 L22 238 Z M14 248 L-2 264 L24 256 Z', '#e8b94a') + R(48, 267, 30, 9, '#6a7187', ' rx="4"') + L('M30 242 H96', '#3f6fc4', 7) + '</g>' +
    P('M184 338 Q190 262 290 258 Q390 262 396 338 Z', '#b9c0d2') + ribs + P('M262 338 V298 Q290 278 318 298 V338 Z', '#454d68') +
    ground('#2f4438', 336) + tree(24, 344, 12, '#3b6b4a') + tree(150, 342, 10, '#3b6b4a'));
};

/* WISCONSIN */
/* Lake Winnebago at sunset with a sailboat */
S.wi_lake = function () {
  var rip = '';
  for (var i = 0; i < 14; i++) rip += L('M' + (i * 61 % 370 + 6) + ' ' + (308 + (i * 17) % 36) + ' h' + (14 + i % 3 * 9), '#cfe0ff', 2, ' opacity=".6"');
  return wrap(['#3a2d66', '#f09a6e'],
    C(318, 300, 30, '#ffd27a') + P('M0 300 Q60 286 120 296 T240 294 T400 290 V350 H0 Z', '#3b3f6e') + R(0, 300, 400, 50, '#4a6fae') + rip +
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
  return wrap(['#1f2352', '#6e5a8e'],  mountains() + town + ground('#2b2c3c', 326) + P('M130 350 L188 326 H212 L270 350 Z', '#3f5a3a') +
    lamp(40, 346, 1.15) + lamp(120, 336, .8) + lamp(280, 336, .8) + lamp(360, 346, 1.15) + lamp(200, 330, .55));
};
/* the Wynken, Blynken and Nod fountain on The Green: three children sailing a wooden shoe */
S.pa_fountain = function () {
  var b = '#6f9c88';
  function kid(x, y) { return P('M' + (x - 8) + ' ' + (y + 22) + ' Q' + x + ' ' + y + ' ' + (x + 8) + ' ' + (y + 22) + ' Z', b) + C(x, y + 3, 7, b); }
  return wrap(['#232b5a', '#8a78ab'], mountains() + 
    C(62, 232, 20, '#f6e6b0') + C(71, 226, 18, '#38386a') + tree(30, 326, 24, '#2f5a48') + tree(384, 322, 24, '#2f5a48') + tree(152, 330, 14, '#3b6b55') +
    kid(272, 252) + kid(298, 244) + kid(324, 254) + L('M306 250 V216', b, 3) + P('M309 218 Q334 232 309 246 Z', '#a9cbbb') +
    P('M246 272 Q250 298 296 298 Q346 298 358 262 Q340 276 320 272 Z', b) + R(292, 296, 12, 22, '#8d857b') +
    '<ellipse cx="298" cy="326" rx="74" ry="14" fill="#a89f94"/><ellipse cx="298" cy="323" rx="64" ry="9" fill="#5f9fd0"/>' +
    L('M248 320 Q252 288 268 302 M350 320 Q346 288 330 302 M262 322 Q270 300 282 310 M334 322 Q326 300 314 310', '#cfeaff', 2.4) +
    ground('#2f4f3c', 336));
};
/* Pine Creek Gorge: ridge after ridge, steep wooded walls and the creek far below */
S.pa_gorge = function () {
  var far = P('M0 164 L52 132 L104 160 L156 140 L204 172 L258 138 L310 126 L362 154 L400 136 V350 H0 Z', '#5a5288') +
    P('M0 196 L44 176 L100 200 L150 190 L200 214 L252 186 L300 176 L352 196 L400 180 V350 H0 Z', '#48608a');
  var spur = P('M70 224 L138 214 L196 312 L120 330 Z', '#3a5a64') + P('M330 218 L262 210 L206 300 L290 322 Z', '#365660');
  var walls = P('M0 178 Q34 170 62 188 L96 236 L128 262 L152 306 L184 350 H0 Z', '#3f6650') +
    P('M400 170 Q362 164 334 186 L306 232 L268 262 L250 304 L218 350 H400 Z', '#34584a');
  var cliffs = P('M62 190 L76 208 L72 236 L58 212 Z', '#9a8478') + P('M128 264 L140 286 L130 300 L120 276 Z', '#9a8478') + P('M334 188 L322 210 L330 236 L342 208 Z', '#8a746c') + P('M268 264 L256 290 L266 300 L278 276 Z', '#8a746c');
  var creek = P('M198 232 Q212 246 194 260 Q172 276 204 292 Q232 308 196 326 Q176 340 184 350 H218 Q206 336 228 324 Q256 304 224 288 Q200 276 214 262 Q232 246 204 232 Z', '#7fc0e0');
  var woods = '', cols = ['#2f5a48', '#2a4c3e', '#c8842c', '#2f5a48', '#b0602c', '#3f6e50', '#2a4c3e'], k = 0;
  [[4, 188, 60, 232], [2, 222, 98, 262], [4, 262, 126, 298], [6, 304, 150, 338], [396, 182, 338, 222], [398, 218, 300, 256], [396, 258, 262, 294], [394, 300, 240, 340]].forEach(function (r) {
    for (var i = 0; i < 7; i++, k++) woods += pine(r[0] + (r[2] - r[0]) * i / 6, r[1] + (r[3] - r[1]) * i / 6 + (k % 3) * 4, 20 + (k % 4) * 3, cols[k % cols.length]);
  });
  return wrap(['#2e2650', '#c9806a'], far + spur + creek + walls + cliffs + woods +
    L('M150 188 q7 -7 14 0 q7 -7 14 0 M232 206 q5 -5 10 0 q5 -5 10 0', '#20202c', 2.4));
};

/* Muncie: Shafer Tower on one side, Minnetrista on the other (from the Muncie Kombat stages) */
S.in_muncie = function () {
  var t = P('M34 120 L46 88 L58 120 Z', '#3c2c3c') + R(33, 118, 26, 164, '#a4553f') + R(33, 118, 6, 164, '#d8c8a8') + R(53, 118, 6, 164, '#d8c8a8') +
    P('M39 148 v-12 a7 7 0 0 1 14 0 v12 Z', '#ffd98a') + C(46, 168, 8, '#f4ecd4') + L('M46 163 v5 h4', '#3c2c3c', 1.6) + R(42, 186, 8, 60, '#ffd98a', ' opacity=".8"') +
    R(29, 130, 34, 4, '#d8c8a8') + R(27, 270, 38, 12, '#d8c8a8') + C(46, 84, 3, '#ffd98a');
  var m = R(246, 242, 144, 40, '#c9bc9c') + P('M278 282 V226 L294 206 H342 L358 226 V282 Z', '#e2d4ae') + P('M294 210 H342 L350 222 H286 Z', '#2a2a36') +
    R(292, 230, 52, 20, '#2a2a36') + R(296, 233, 9, 14, '#ffc060') + R(309, 233, 9, 14, '#ffc060') + R(322, 233, 9, 14, '#ffc060') + R(335, 233, 6, 14, '#ffc060') +
    R(304, 256, 28, 26, '#2a2030') + R(307, 259, 10, 23, '#ffd070') + R(319, 259, 10, 23, '#ffd070') + R(242, 238, 152, 6, '#e2d4ae');
  for (var x = 250; x < 390; x += 14) if (x < 272 || x > 362) m += R(x, 244, 5, 38, '#efe4c8');
  m += '<ellipse cx="262" cy="256" rx="10" ry="20" transform="rotate(25 262 256)" fill="none" stroke="#3a3a44" stroke-width="4"/>';
  return wrap(['#2e2650', '#c9736a'], tree(14, 284, 13, '#2f5a48') + tree(92, 286, 17, '#3f6e50') + tree(392, 284, 13, '#2f5a48') + ground('#2f4c3a', 286) + '<g transform="translate(-30 0)">' + t + '</g><g transform="translate(318 342) scale(.76) translate(-318 -282)">' + m + '</g>' +
    L('M90 332 Q170 310 214 332', '#b8a48a', 10));
};

/* Cuyahoga Valley: the layered sandstone of Brandywine Falls, fall woods, the boardwalk and the scenic railroad */
S.oh_valley = function () {
  var cols = ['#c8842c', '#b0502c', '#d8a838', '#3f6e50', '#8a3a2a', '#2f5a48'];
  var woods = function (x0, x1, y, r, n, k) { var o = ''; for (var i = 0; i < n; i++) o += C(x0 + (x1 - x0) * i / (n - 1), y + ((i * 7) % 11) - 5, r + (i * 5) % 7, cols[(i + k) % cols.length]); return o; };
  var back = woods(-6, 406, 212, 16, 24, 0) + R(0, 214, 400, 140, '#4a4438') + woods(0, 400, 232, 14, 22, 3);
  var rock = P('M196 228 L372 222 L388 350 H176 Z', '#6a5048');
  for (var y = 240; y < 330; y += 13) rock += L('M' + (196 - (y - 228) * .15) + ' ' + y + ' L' + (372 + (y - 228) * .1) + ' ' + (y - 3), '#8a6a5a', 3);
  var water = P('M262 224 H300 L306 244 L318 246 L330 272 L340 274 L354 316 H214 L228 280 L240 278 L246 252 L258 248 Z', '#cfe8f6');
  [[268, 228, 262, 250], [280, 228, 280, 258], [292, 228, 298, 250], [254, 252, 240, 282], [270, 256, 264, 292], [290, 256, 294, 296], [310, 250, 320, 280], [236, 284, 224, 314], [256, 292, 250, 316], [280, 298, 280, 318], [304, 290, 310, 316], [328, 278, 342, 312]].forEach(function (w) { water += L('M' + w[0] + ' ' + w[1] + ' L' + w[2] + ' ' + w[3], '#fff', 3.5); });
  var foam = '<ellipse cx="284" cy="320" rx="82" ry="11" fill="#7fc0e0"/>';
  for (var i = 0; i < 9; i++) foam += C(226 + i * 14, 316 + (i % 3) * 2, 6 + (i % 2) * 3, '#eef8ff', ' opacity=".85"');
  var sides = woods(180, 232, 238, 13, 4, 1) + woods(336, 404, 232, 16, 4, 2) + woods(366, 404, 270, 15, 3, 4);
  var train = R(6, 266, 36, 22, '#c94a3a') + R(10, 254, 18, 13, '#c94a3a') + R(14, 258, 10, 7, '#ffe9a8') + R(46, 268, 44, 20, '#e8c060') + R(94, 268, 44, 20, '#e8c060') + R(46, 268, 92, 4, '#7a3a2a');
  for (var x = 50; x < 134; x += 10) if (x < 86 || x > 94) train += R(x, 275, 6, 7, '#3a2e3a');
  for (var w = 12; w < 138; w += 14) train += C(w, 290, 4, '#20202c');
  var walk = L('M0 318 L180 318', '#a8784a', 5) + L('M0 304 L180 304', '#c8986a', 2.5);
  for (var p = 6; p < 184; p += 22) walk += R(p, 302, 4, 30, '#8a5a38');
  return wrap(['#2e2650', '#d0906a'], back + rock + water + foam + sides + R(0, 294, 158, 5, '#8a7a6a') + train + walk + ground('#2f4a38', 334));
};

/* Akron: the All-America (Y) Bridge arches, the Huntington Tower and the Quaker Square silos */
S.oh_akron = function () {
  var win = function (x, y, w, h) { var o = ''; for (var j = y; j < y + h; j += 10) for (var i = x; i < x + w - 3; i += 8) if ((i * 7 + j) % 5 > 0) o += R(i, j, 4, 5, '#ffd98a'); return o; };
  var silos = '';
  for (var x = 6; x < 120; x += 19) silos += R(x, 178, 19, 80, '#dccfb4') + '<ellipse cx="' + (x + 9.5) + '" cy="178" rx="9.5" ry="5" fill="#f0e8d0"/>' + R(x + 14, 178, 5, 80, '#000', ' opacity=".2"') + R(x + 7, 196, 5, 7, '#ffd98a') + R(x + 7, 216, 5, 7, '#ffd98a') + R(x + 7, 236, 5, 7, '#ffd98a');
  silos += R(20, 162, 86, 16, '#a4553f') + win(26, 166, 74, 8);
  var tower = R(264, 160, 56, 100, '#c8a480') + R(272, 130, 40, 32, '#c8a480') + R(279, 110, 26, 22, '#d8b890') + R(285, 98, 14, 14, '#d8b890') + P('M285 98 L292 86 L299 98 Z', '#8a5a52') +
    L('M292 88 V48 M286 62 H298 M288 74 H296', '#e8dcc0', 2.2) + C(292, 48, 3.5, '#ff6a6a') + win(270, 168, 48, 84) + win(277, 136, 34, 22) + win(284, 114, 20, 14);
  var rest = R(214, 196, 44, 64, '#6a5a80') + win(220, 202, 36, 54) + R(326, 178, 34, 82, '#4a6080') + win(332, 184, 26, 72) + R(362, 204, 36, 56, '#8a5248') + win(368, 210, 28, 46) + R(128, 222, 34, 38, '#6a4a5a') + win(134, 228, 26, 28);
  var bridge = R(-4, 258, 408, 12, '#b8b0a0') + R(-4, 252, 408, 3, '#e0d8c4');
  for (var a = -10; a < 400; a += 82) bridge += P('M' + a + ' 350 V270 H' + (a + 82) + ' V350 H' + (a + 74) + ' C' + (a + 74) + ' 268 ' + (a + 8) + ' 268 ' + (a + 8) + ' 350 Z', '#948c80');
  for (var l = 20; l < 400; l += 60) bridge += L('M' + l + ' 252 v-14', '#3a3448', 2) + C(l, 236, 3.5, '#ffe9a8');
  var valley = R(0, 270, 400, 80, '#2a4a3c');
  for (var t = 0; t < 26; t++) valley += C(t * 16, 326 + (t % 3) * 6, 12 + t % 4, t % 2 ? '#2f5a48' : '#3f6e50');
  return wrap(['#2e2650', '#c9736a'], silos + rest + tower + valley + bridge);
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
  return wrap(['#2e2650', '#d0906a'], term + rest + key + rock + R(0, 264, 400, 86, '#3f6aa8') + R(0, 262, 400, 6, '#8a8090') + boat + L('M20 290 h44 M60 322 h38 M300 292 h48 M330 320 h34 M170 332 h30', '#a8c4ec', 2.4));
};

/* Appleton: the downtown farmers market on College Avenue */
S.wi_market = function () {
  var shops = '';
  [[0, 204, 52, '#9a5240'], [52, 188, 46, '#6a5a7a'], [98, 216, 44, '#b08a5a'], [258, 212, 44, '#4f6a5c'], [302, 186, 50, '#9a5240'], [352, 206, 48, '#7a4a52']].forEach(function (b) {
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
  return wrap(['#2e2650', '#d08a68'], shops + ground('#3a3648', 286) + tent(10, '#d0504a') + tent(104, '#3f8a6a') + tent(312, '#3a6ab0'));
};

/* a Lake Michigan beach with dunes and a red lighthouse */
S.wi_beach = function () {
  var grass = '';
  [14, 30, 52, 76, 340, 362, 384].forEach(function (x) { grass += L('M' + x + ' 300 q-4 -16 -10 -22 M' + x + ' 300 q0 -18 2 -28 M' + x + ' 300 q4 -14 12 -20', '#8a9a48', 2.4); });
  var light = R(300, 248, 92, 12, '#8a8088') + P('M326 248 L332 176 H350 L356 248 Z', '#c8463c') + R(329, 212, 24, 14, '#fffaf0') + R(330, 164, 22, 12, '#2a2a34') + R(335, 166, 12, 8, '#ffe9a8') + P('M328 164 L341 150 L354 164 Z', '#c8463c') + C(341, 170, 16, '#ffe9a8', ' opacity=".25"');
  return wrap(['#2e2650', '#e0906a'], C(84, 244, 26, '#ffd27a') + R(0, 244, 400, 106, '#3f6aa8') + L('M20 258 h44 M110 266 h34 M190 256 h40 M250 272 h30 M60 278 h28', '#a8c4ec', 2.2) +
    P('M0 286 Q60 272 130 296 Q210 320 290 292 Q350 272 400 282 V350 H0 Z', '#d8b888') + L('M0 284 Q60 270 130 294 Q210 318 290 290 Q350 270 400 280', '#f4f0e8', 3) + grass + '<g transform="translate(358 340) scale(.82) translate(-341 -260)">' + light + '</g>' +
    L('M188 318 q8 -3 14 0 M206 330 q8 -3 14 0', '#b89868', 4));
};

window.CRITTERS.scenes = S;
})();
