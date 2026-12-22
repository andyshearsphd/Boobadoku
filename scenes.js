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

/* INDIANA */
/* Passing of the Buffalo: the bronze of a hunter drawing his bow, on a stone plinth, beside the river */
S.in_buffalo = function () {
  var b = '#5f8f7a';
  return wrap(['#3b2a63', '#e58a6b'],
    tree(34, 326, 26, '#2f5a48') + tree(72, 330, 17, '#3b6b55') + tree(384, 326, 22, '#2f5a48') +
    R(272, 302, 62, 34, '#a89f94') + R(266, 298, 74, 8, '#c2b9ad') + R(262, 334, 82, 8, '#8d857b') +
    L('M300 298 L292 272 L302 252 M300 298 L316 276 L308 255', b, 9) + L('M305 254 L303 224', b, 13) + C(303, 213, 9, b) +
    L('M303 205 l-4 -10 M307 207 l7 -8', b, 3) + L('M304 232 L330 230 M304 232 L290 240 L312 230', b, 6) +
    L('M326 200 Q350 231 326 262', b, 4) + L('M326 200 L292 231 L326 262', '#cfe4da', 1.2) + L('M290 231 H344', '#cfe4da', 2) +
    ground('#2b4a3f', 334) + P('M0 342 Q120 336 230 344 T400 340 V350 H0 Z', '#4a76a8'));
};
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
/* locks on the Ohio and Erie Canal */
S.oh_locks = function () {
  function gate(x, y) { return P('M' + x + ' ' + y + ' l26 -8 v34 l-26 8 Z', '#6b4630') + P('M' + (x + 52) + ' ' + y + ' l-26 -8 v34 l26 8 Z', '#7d5438') + L('M' + (x + 26) + ' ' + (y - 8) + ' L' + (x - 16) + ' ' + (y - 20) + ' M' + (x + 26) + ' ' + (y - 8) + ' L' + (x + 68) + ' ' + (y - 20), '#c9a477', 5); }
  var stone = '';
  for (var i = 0; i < 6; i++) stone += R(206 + i * 32, 296 + (i % 2) * 3, 29, 13, '#9b93a0', ' rx="2"');
  return wrap(['#2f2f5e', '#c97f86'],
    tree(30, 318, 24, '#355f46') + tree(78, 322, 17, '#41704f') + tree(382, 290, 20, '#355f46') +
    ground('#34503c', 318) + P('M150 350 L232 304 H330 L400 350 Z', '#4a86b0') + stone + gate(252, 312) +
    L('M230 338 h34 M300 342 h44 M262 348 h26', '#bfe3f0', 2.5) + R(96, 304, 40, 26, '#c9b59a') + P('M90 306 L116 286 L142 306 Z', '#7a3d34') + R(110, 314, 12, 16, '#5a3a2c'));
};
/* the birch path at Stan Hywet */
S.oh_birches = function () {
  var t = '';
  [[18, 190, 10], [54, 220, 8], [88, 244, 6], [382, 190, 10], [346, 220, 8], [312, 244, 6], [116, 262, 4], [284, 262, 4]].forEach(function (b) {
    var x = b[0], y = b[1], w = b[2];
    t += R(x - w / 2, y, w, 344 - y, '#ece7da');
    for (var k = y + 10; k < 336; k += 17) t += L('M' + (x - w / 2) + ' ' + k + ' h' + w * .65, '#4a4048', 2);
    t += C(x - w, y, w * 2.4, '#e0b84a', ' opacity=".85"') + C(x + w, y - w, w * 2.1, '#c9962f', ' opacity=".85"') + C(x + w, y + w * 1.4, w * 1.7, '#e8c660', ' opacity=".8"');
  });
  return wrap(['#33325c', '#b98a7a'], ground('#3f5a3a', 330) + P('M150 350 L192 280 H208 L250 350 Z', '#c9b193') + t);
};

/* WISCONSIN */
/* an old paper mill on the Fox River */
S.wi_mill = function () {
  var w = '';
  for (var r = 0; r < 2; r++) for (var i = 0; i < 7; i++) w += R(228 + i * 22, 284 + r * 20, 11, 13, (i + r) % 3 ? '#ffd98a' : '#5a3b44');
  return wrap(['#26325a', '#8f8fbe'],
    R(350, 204, 17, 90, '#8a4638') + R(347, 204, 23, 7, '#b86a54') + C(356, 192, 11, '#dfe3ee', ' opacity=".7"') + C(344, 176, 15, '#dfe3ee', ' opacity=".55"') + C(322, 164, 18, '#dfe3ee', ' opacity=".35"') +
    R(216, 272, 172, 58, '#9a5342') + P('M216 272 L238 256 L260 272 L282 256 L304 272 L326 256 L348 272 Z', '#4d3b52') + w +
    pine(20, 326, 60, '#24483f') + pine(50, 328, 42, '#2f5a4c') + pine(82, 326, 52, '#24483f') +
    ground('#2c4a3c', 326) + P('M0 336 Q100 330 200 338 T400 334 V350 H0 Z', '#3f6fa8') + L('M30 343 h40 M180 346 h34 M300 342 h46', '#bfd8f0', 2));
};
/* Hearthstone, the gabled house above the river */
S.wi_hearthstone = function () {
  return wrap(['#2d2f5c', '#c98e8e'],
    tree(36, 330, 24, '#355f46') + tree(84, 334, 15, '#41704f') +
    R(236, 280, 126, 52, '#b88a5e') + P('M228 284 L262 244 L296 284 Z', '#5a3f4f') + P('M288 284 L330 236 L372 284 Z', '#4d3546') + P('M248 284 L262 262 L276 284 Z', '#e7d6c2') + P('M312 284 L330 258 L348 284 Z', '#e7d6c2') +
    R(348, 232, 11, 34, '#8a4638') + R(362, 260, 28, 72, '#a97a52') + P('M358 262 L376 232 L394 262 Z', '#5a3f4f') +
    R(248, 292, 18, 24, '#ffd98a', ' rx="8"') + R(278, 292, 18, 24, '#ffd98a', ' rx="8"') + R(312, 296, 22, 36, '#5a3a2c', ' rx="9"') + R(342, 292, 14, 22, '#ffd98a', ' rx="6"') + R(370, 278, 12, 18, '#ffd98a', ' rx="5"') +
    R(228, 320, 92, 4, '#e7d6c2') + L('M234 322 V334 M256 322 V334 M278 322 V334 M300 322 V334', '#e7d6c2', 3) +
    ground('#2f4a3a', 334));
};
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
  return wrap(['#1f2352', '#6e5a8e'], town + ground('#2b2c3c', 326) + P('M130 350 L188 326 H212 L270 350 Z', '#3f5a3a') +
    lamp(40, 346, 1.15) + lamp(120, 336, .8) + lamp(280, 336, .8) + lamp(360, 346, 1.15) + lamp(200, 330, .55));
};
/* the Wynken, Blynken and Nod fountain on The Green: three children sailing a wooden shoe */
S.pa_fountain = function () {
  var b = '#6f9c88';
  function kid(x, y) { return P('M' + (x - 8) + ' ' + (y + 22) + ' Q' + x + ' ' + y + ' ' + (x + 8) + ' ' + (y + 22) + ' Z', b) + C(x, y + 3, 7, b); }
  return wrap(['#232b5a', '#8a78ab'],
    C(62, 232, 20, '#f6e6b0') + C(71, 226, 18, '#38386a') + tree(30, 326, 24, '#2f5a48') + tree(384, 322, 24, '#2f5a48') + tree(152, 330, 14, '#3b6b55') +
    kid(272, 252) + kid(298, 244) + kid(324, 254) + L('M306 250 V216', b, 3) + P('M309 218 Q334 232 309 246 Z', '#a9cbbb') +
    P('M246 272 Q250 298 296 298 Q346 298 358 262 Q340 276 320 272 Z', b) + R(292, 296, 12, 22, '#8d857b') +
    '<ellipse cx="298" cy="326" rx="74" ry="14" fill="#a89f94"/><ellipse cx="298" cy="323" rx="64" ry="9" fill="#5f9fd0"/>' +
    L('M248 320 Q252 288 268 302 M350 320 Q346 288 330 302 M262 322 Q270 300 282 310 M334 322 Q326 300 314 310', '#cfeaff', 2.4) +
    ground('#2f4f3c', 336));
};
/* Pine Creek Gorge */
S.pa_gorge = function () {
  var f = '';
  for (var i = 0; i < 9; i++) f += pine(8 + i * 17, 286 + i * 6, 26, i % 3 ? '#2f5a48' : '#b5652f') + pine(392 - i * 17, 284 + i * 6, 26, i % 3 ? '#2a5042' : '#c98a2f');
  return wrap(['#31336a', '#e0957a'],
    P('M0 270 Q80 240 150 282 Q200 308 250 276 Q320 232 400 262 V350 H0 Z', '#5a5288') +
    P('M0 254 Q60 250 110 300 Q150 340 176 350 H0 Z', '#3f6650') + P('M400 248 Q330 250 282 298 Q246 340 222 350 H400 Z', '#34584a') +
    P('M196 296 Q214 306 194 318 Q172 332 196 350 H226 Q196 334 214 322 Q236 308 204 294 Z', '#7fc0e0') + f +
    L('M286 214 q7 -7 14 0 q7 -7 14 0 M330 236 q5 -5 10 0 q5 -5 10 0', '#20202c', 2.4));
};

window.CRITTERS.scenes = S;
})();
