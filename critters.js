/*
 * BOOBADOKU: CRITTER ART
 * ------------------------------------------------------------
 * One drawing function per critter, each returns an SVG string (100 x 100 viewBox). anim = true makes it move.
 * Dogs, cats, birds and the rat are built from small helpers below. Cunty and Tiddies are the same drawings
 * as in Ruedoku. config.js refers to everything by the ids at the bottom.
 */
(function () {
var ink = '#3b2f4a';
var ST = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"';
var SW = 'stroke="' + ink + '" stroke-width="1.8"';
function svg(anim, inner) {
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" style="overflow:visible" aria-hidden="true"><g class="r-head">' + inner + '</g></svg>';
}
function mirror(s) { return '<g transform="translate(100 0) scale(-1 1)">' + s + '</g>'; }
function eyeDog(cx, cy, r, col) {
  r = r || 5.2;
  return '<g class="r-eye"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (col || '#2a1d17') + '"/><circle cx="' + (cx - r * .35) + '" cy="' + (cy - r * .4) + '" r="' + (r * .36) + '" fill="#fff"/></g>';
}
var EARS = {
  pug: 'M30 22 Q14 13 4 27 Q4 42 13 47 Q17 33 32 29 Z',
  flop: 'M29 26 Q9 20 5 46 Q2 70 13 78 Q25 76 26 58 Q28 42 35 32 Z',
  hang: 'M24 27 Q1 24 -3 52 Q-4 76 10 79 Q22 70 20 50 Q22 38 33 30 Z',
  fold: 'M29 28 Q21 8 9 12 Q0 22 2 48 Q9 49 12 36 Q18 32 24 36 Z',
  drop: 'M24 28 Q3 30 5 62 Q8 80 23 70 Q31 56 31 38 Z',
  button: 'M18 48 Q10 22 15 6 Q36 8 47 27 Z',
  erect: 'M18 46 L16 0 L48 24 Z',
  rose: 'M22 30 Q5 26 7 48 Q18 56 29 42 Z',
  small: 'M22 29 Q8 31 10 54 Q19 58 29 44 Z',
  semi: 'M26 26 Q7 22 6 46 Q8 62 24 55 Q33 46 33 32 Z',
  tipped: 'M17 46 Q13 16 20 5 Q32 2 41 13 Q33 17 46 27 Z'
};
/* dog builder */
function dog(o) {
  var id = o.id, fur = o.fur, ear = EARS[o.ear || 'drop'], earFill = o.earFill || fur;
  var head = o.head || 'M15 50 Q15 20 50 20 Q85 20 85 50 Q85 74 67 85 Q59 91 50 91 Q41 91 33 85 Q15 74 15 50 Z';
  var s = '';
  var earG = '<path d="' + ear + '" fill="' + earFill + '" ' + ST + '/>' + (o.earInner ? '<path d="' + o.earInner + '" fill="' + o.earInnerFill + '"/>' : '') + (o.earExtra || '');
  s += '<g class="r-earL">' + earG + '</g>' + mirror(earG);
  s += '<clipPath id="hc-' + id + '"><path d="' + head + '"/></clipPath>';
  s += '<path d="' + head + '" fill="' + fur + '"/>';
  s += '<g clip-path="url(#hc-' + id + ')">' + (o.under || '') + '</g>';
  s += '<path d="' + head + '" fill="none" ' + ST + '/>';
  s += '<g clip-path="url(#hc-' + id + ')">' + (o.marks || '') + '</g>';
  /* muzzle */
  var mz = o.muzzle || '#f1d9b5';
  s += '<ellipse cx="50" cy="71" rx="' + (o.mrx || 18) + '" ry="' + (o.mry || 14) + '" fill="' + mz + '"/>';
  if (o.beard) s += o.beard;
  s += (o.wrinkles || '');
  s += eyeDog(o.ex ? 50 - o.ex : 34, o.ey || 49, o.er, o.eyeCol) + eyeDog(o.ex ? 50 + o.ex : 66, o.ey || 49, o.er, o.eyeCol);
  if (o.brows) s += o.brows;
  s += '<ellipse cx="50" cy="' + (o.ny || 62) + '" rx="' + (o.nrx || 8) + '" ry="5.4" fill="' + (o.nose || '#2a1d17') + '"/><ellipse cx="47.6" cy="' + ((o.ny || 62) - 1.6) + '" rx="2.4" ry="1.3" fill="#fff" opacity=".55"/>';
  /* tongues are tucked in: their top edge follows the mouth and the mouth line is drawn over it */
  if (o.tongue) s += '<path d="M44 76.8 Q48.6 76 50 72.6 Q51.4 76 56 76.8 Q56.6 88 50 88 Q43.4 88 44 76.8 Z" fill="#ff8fa3" ' + SW + '/>';
  if (o.mouth === 'open') {
    s += '<path d="M36 72 Q50 74 64 72 Q62 90 50 90 Q38 90 36 72 Z" fill="#7a2230" ' + SW + '/><path d="M43 83 Q50 98 57 83 Q50 80 43 83 Z" fill="#ff8fa3" ' + SW + '/><path d="M50 67 L50 72" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>';
  } else if (o.mouth !== 'none') {
    s += '<path d="M50 67 L50 73 M50 73 Q44 80 37 75 M50 73 Q56 80 63 75" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>';
  }
  if (o.jowl) s += o.jowl;
  s += (o.whisk ? o.whisk : '');
  s += (o.extra || '');
  if (o.fit) s = '<g transform="translate(50 ' + (o.fitY || 50) + ') scale(' + o.fit + ') translate(-50 -' + (o.fitY || 50) + ')">' + s + '</g>';
  return function (anim) { return svg(anim, s); };
}
var W_WHITE = '<path d="M30 70 L12 67 M30 75 L13 79 M70 70 L88 67 M70 75 L87 79" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>';
var W_INK = '<path d="M30 70 L12 67 M30 75 L13 79 M70 70 L88 67 M70 75 L87 79" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/>';
var tuft = function (x, y) { return '<path d="M' + x + ' ' + y + ' l-3 8 M' + (x + 4) + ' ' + y + ' l0 9 M' + (x + 8) + ' ' + y + ' l3 8" stroke="' + ink + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>'; };
function browDots(col) { return '<ellipse cx="34" cy="38" rx="4.4" ry="3.4" fill="' + col + '"/><ellipse cx="66" cy="38" rx="4.4" ry="3.4" fill="' + col + '"/>'; }

var A = {};
/* DOGS */
A.charley = dog({ id: 'charley', fur: '#d9a35f', ear: 'semi', earFill: '#c68a46', muzzle: '#a87242', mrx: 18, mry: 13, marks: '<path d="M44 20 L44 44 L56 44 L56 20Z" fill="#e8bd80"/>', whisk: '',
  beard: '<path d="M29 66 L33 63 Q50 55 67 63 L71 66 L68 70 L74 76 L68 78 L70 88 L62 86 L60 96 L53 90 L50 99 L46 90 L39 96 L38 86 L30 88 L32 78 L26 76 L32 70 Z" fill="#7a4b28" stroke="#3b2f4a" stroke-width="1.8" stroke-linejoin="round"/><path d="M36 76 l-3 6 M42 82 l-2 7 M58 82 l2 7 M64 76 l3 6" stroke="#a87242" stroke-width="2" stroke-linecap="round" fill="none"/>',
  earExtra: '<path d="M6 48 Q4 62 0 76 L8 66 L8 82 L14 67 L18 80 L21 64 L27 72 L25 54 Q16 60 6 48 Z" fill="#e8bd80" stroke="#3b2f4a" stroke-width="1.8" stroke-linejoin="round"/>', brows: browDots('#b87b36') });
A.rikki = dog({ id: 'rikki', fur: '#2e2a33', ear: 'fold', earFill: '#3a3542', muzzle: '#fffdfa', mrx: 15, mry: 18, ny: 66, ex: 15, ey: 47,
  head: 'M17 48 L12 58 L20 58 L15 70 L27 70 L26 80 L36 80 Q41 93 50 93 Q59 93 64 80 L74 80 L73 70 L85 70 L80 58 L88 58 L83 48 Q83 19 50 19 Q17 19 17 48 Z',
  marks: '<path d="M45 19 Q50 40 42 62 L58 62 Q50 40 55 19Z" fill="#fffdfa"/><ellipse cx="28" cy="64" rx="8" ry="7" fill="#b9753b"/><ellipse cx="72" cy="64" rx="8" ry="7" fill="#b9753b"/>',
  brows: browDots('#b9753b'), tongue: true, whisk: '' });
A.kody = dog({ id: 'kody', fur: '#c4552f', ear: 'semi', earFill: '#b04624', muzzle: '#d8693a', mrx: 15, mry: 12,
  head: 'M13 52 L18 44 L14 36 L23 33 L22 22 L33 24 L38 16 L46 21 L54 21 L62 16 L67 24 L78 22 L77 33 L86 36 L82 44 L87 52 Q86 74 68 85 Q58 91 50 91 Q42 91 32 85 Q14 74 13 52 Z',
  beard: '<path d="M40 82 Q42 90 46 88 L50 92 L54 88 Q58 90 60 82 Q55 85 50 85 Q45 85 40 82 Z" fill="#e3b9a0"/>', brows: '<path d="M26 40 L42 43 M74 40 L58 43" stroke="#7a2a12" stroke-width="3.4" stroke-linecap="round"/>', whisk: '' });
/* Lucy, from her photo: golden tan, ears that go out sideways and tip over with dark ends, dark eyes, dark shepherd nose */
EARS.wing = 'M36 25 Q22 13 5 17 Q-8 22 -12 36 Q-7 41 0 37 Q10 43 22 47 Z';
A.lucy = dog({ id: 'lucy', fit: 0.92, fur: '#d69a50', ear: 'wing', earFill: '#b57736', muzzle: '#2f262b', mrx: 13, mry: 14, nose: '#100e13', nrx: 8, ny: 67, ex: 17, ey: 46, er: 5.2, eyeCol: '#23150d', mouth: 'none',
  head: 'M14 43 Q15 18 50 18 Q85 18 86 43 Q87 57 76 65 Q68 70 66 80 Q62 94 50 94 Q38 94 34 80 Q32 70 24 65 Q13 57 14 43 Z',
  earExtra: '<path d="M5 17 Q-8 22 -12 36 Q-7 41 0 37 Q3 28 14 17 Q9 16 5 17 Z" fill="#4a3022" stroke="#3b2f4a" stroke-width="2" stroke-linejoin="round"/>',
  marks: '<ellipse cx="50" cy="26" rx="27" ry="12" fill="#c27f38"/><path d="M21 52 Q26 65 40 66 L43 57 Q30 60 21 52 Z M79 52 Q74 65 60 66 L57 57 Q70 60 79 52 Z" fill="#edc489"/><path d="M50 55 Q38 56 33 72 L32 98 H68 L67 72 Q62 56 50 55 Z" fill="#2f262b"/><path d="M23 46 Q30 38 42 43 Q43 51 36 53 Q28 53 23 46 Z M77 46 Q70 38 58 43 Q57 51 64 53 Q72 53 77 46 Z" fill="#4a3022"/>',
  brows: '<path d="M27 36 Q34 32 41 36 M73 36 Q66 32 59 36" stroke="#efc88f" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M46 28 L47 35 M54 28 L53 35" stroke="#9c6228" stroke-width="2.2" stroke-linecap="round"/>',
  jowl: '<path d="M43 82.6 C46.5 81.5 49 79.5 50 76.6 C51 79.5 53.5 81.5 57 82.6 Q57.6 94 50 94 Q42.4 94 43 82.6 Z" fill="#ff8fa3" ' + SW + '/><path d="M50 71 L50 76.6 C48 82.5 42 84 38 81 M50 76.6 C52 82.5 58 84 62 81" fill="none" stroke="#8d8494" stroke-width="2.2" stroke-linecap="round"/>', whisk: '' });
A.daisy = dog({ id: 'daisy', fit: 0.88, fitY: 40, fur: '#a8442c', ear: 'hang', earFill: '#7a2a1a', muzzle: '#241a1b', mrx: 27, mry: 18, nose: '#0c0a0e', nrx: 11, ny: 62, ex: 18, ey: 43, er: 5.6, eyeCol: '#c8892f',
  head: 'M7 46 Q7 17 50 17 Q93 17 93 46 Q96 66 86 78 Q72 92 50 92 Q28 92 14 78 Q4 66 7 46 Z',
  marks: '<ellipse cx="32" cy="45" rx="14" ry="11" fill="#33201f"/><ellipse cx="68" cy="45" rx="14" ry="11" fill="#33201f"/><ellipse cx="50" cy="76" rx="34" ry="21" fill="#2b1c1d"/>',
  wrinkles: '<path d="M32 24 Q50 30 68 24 M38 31 Q50 35 62 31" stroke="#6a2418" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
  brows: '<path d="M24 38 Q32 34 41 39 M76 38 Q68 34 59 39" stroke="#d07a5a" stroke-width="3" fill="none" stroke-linecap="round"/>',
  jowl: '<path d="M50 74 Q30 70 18 78 Q8 100 22 104 Q34 106 38 92 Q42 80 50 76 Z" fill="#3a2526" ' + ST + '/><path d="M50 74 Q70 70 82 78 Q92 100 78 104 Q66 106 62 92 Q58 80 50 76 Z" fill="#3a2526" ' + ST + '/><path d="M36 93 Q34 104 37 106 Q41 104 38 96" fill="#bfe4ff" stroke="#3b2f4a" stroke-width="1"/>', whisk: '' });
A.rex = dog({ id: 'rex', fur: '#26222b', ear: 'fold', earFill: '#35303c', muzzle: '#d9b98f', mrx: 14, mry: 17, ny: 66, ex: 14, ey: 46,
  head: 'M22 46 Q21 19 50 19 Q79 19 78 46 Q78 62 68 76 Q61 93 50 93 Q39 93 32 76 Q22 62 22 46 Z',
  marks: '<ellipse cx="28" cy="62" rx="9" ry="9" fill="#b9753b"/><ellipse cx="72" cy="62" rx="9" ry="9" fill="#b9753b"/><path d="M47 22 Q50 40 47 58 L53 58 Q50 40 53 22Z" fill="#d9b98f"/>', brows: browDots('#b9753b'), tongue: true, extra: '<path d="M50 70 Q45 68 40 71 Q36 74 32 71 Q33 78 40 77 Q46 77 50 73 Q54 77 60 77 Q67 78 68 71 Q64 74 60 71 Q55 68 50 70 Z" fill="#fffdfa" stroke="#3b2f4a" stroke-width="1.6" stroke-linejoin="round"/>', whisk: '' });
A.peggy = dog({ id: 'peggy', fur: '#e6c48c', ear: 'pug', earFill: '#2b2730', muzzle: '#2f2a32', mrx: 19, mry: 14, nose: '#0f0e12', nrx: 9, ny: 64, mouth: 'pug',
  head: 'M12 50 Q12 18 50 18 Q88 18 88 50 Q88 76 68 86 Q58 91 50 91 Q42 91 32 86 Q12 76 12 50 Z',
  marks: '<ellipse cx="32" cy="50" rx="13" ry="12" fill="#6b5348"/><ellipse cx="68" cy="50" rx="13" ry="12" fill="#6b5348"/><ellipse cx="50" cy="73" rx="23" ry="18" fill="#2f2a32"/>', ex: 18, ey: 49, er: 8,
  wrinkles: '<circle cx="32" cy="49" r="10" fill="#fff"/><circle cx="68" cy="49" r="10" fill="#fff"/><path d="M36 27 Q50 33 64 27 M41 34 Q50 39 59 34" stroke="#8a6a3a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M38 58 Q50 50 62 58" stroke="#a9844e" stroke-width="4" fill="none" stroke-linecap="round"/>', tongue: true,
  whisk: '' });
A.tyson = dog({ id: 'tyson', fur: '#fffaf0', ear: 'rose', earFill: '#8a5230', muzzle: '#fffaf0', mrx: 20, mry: 14, nose: '#2a1d17', nrx: 10, ex: 17, ey: 48, mouth: 'none',
  head: 'M11 48 Q11 19 50 19 Q89 19 89 48 Q89 62 84 68 Q93 80 86 90 Q76 98 64 91 Q58 94 50 94 Q42 94 36 91 Q24 98 14 90 Q7 80 16 68 Q11 62 11 48 Z',
  marks: '<path d="M10 18 L46 18 Q40 40 34 54 Q22 60 10 50 Z" fill="#8a5230"/><path d="M14 30 L30 34 M12 40 L28 44 M16 22 L36 26" stroke="#4d2a14" stroke-width="3" stroke-linecap="round"/><ellipse cx="78" cy="62" rx="8" ry="6" fill="#b9753b"/><path d="M72 60 L84 64 M74 66 L84 68" stroke="#4d2a14" stroke-width="2" stroke-linecap="round"/>',
  jowl: '<path d="M50 67 L50 76 C47 85 36 90 27 86 C21 83 19 77 21 71 M50 76 C53 85 64 90 73 86 C79 83 81 77 79 71" fill="none" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><g fill="#b9a79a"><circle cx="33" cy="73" r="1.1"/><circle cx="37" cy="78" r="1.1"/><circle cx="30" cy="80" r="1.1"/><circle cx="67" cy="73" r="1.1"/><circle cx="63" cy="78" r="1.1"/><circle cx="70" cy="80" r="1.1"/></g>', whisk: '' });
A.bella = dog({ id: 'bella', fur: '#2f272a', ear: 'hang', earFill: '#262023', muzzle: '#f8f4ee', mrx: 20, mry: 15, nose: '#121014', nrx: 11, ny: 63, ex: 17, ey: 47, er: 5.8, eyeCol: '#3a1f10', mouth: 'none', fit: 0.93, fitY: 45,
  head: 'M13 46 Q13 16 50 16 Q87 16 87 46 Q87 60 82 68 Q89 80 82 88 Q73 95 63 90 Q57 93 50 93 Q43 93 37 90 Q27 95 18 88 Q11 80 18 68 Q13 60 13 46 Z',
  marks: '<path d="M20 30 q-2 4 -1 8 M30 23 q-2 4 -1 7 M38 30 q-2 4 -1 6 M64 23 q2 4 1 8 M74 29 q2 4 1 9 M82 40 q2 4 1 8 M16 44 q-2 4 -1 9 M22 58 q-2 4 -1 8 M81 58 q2 4 1 8 M75 68 q2 4 1 7 M24 72 q-2 4 -1 7 M62 31 q2 4 1 6" stroke="#8a4f28" stroke-width="2.6" stroke-linecap="round" fill="none"/><g fill="#b9b4ba"><circle cx="27" cy="37" r="1.1"/><circle cx="31" cy="35" r="1.1"/><circle cx="36" cy="36" r="1.1"/><circle cx="40" cy="38" r="1.1"/><circle cx="29" cy="40" r="1.1"/><circle cx="60" cy="38" r="1.1"/><circle cx="64" cy="36" r="1.1"/><circle cx="69" cy="35" r="1.1"/><circle cx="73" cy="37" r="1.1"/><circle cx="71" cy="40" r="1.1"/><circle cx="23" cy="60" r="1.1"/><circle cx="27" cy="64" r="1.1"/><circle cx="77" cy="60" r="1.1"/><circle cx="73" cy="64" r="1.1"/><circle cx="30" cy="68" r="1.1"/><circle cx="70" cy="68" r="1.1"/></g><path d="M49 19 Q54 30 52 42 Q51 50 58 58 Q74 66 70 82 Q62 92 50 92 Q38 92 30 82 Q26 66 42 58 Q49 50 49 42 Q50 30 47 20 Z" fill="#f8f4ee"/>',
  wrinkles: '<ellipse cx="62" cy="73" rx="6" ry="5" fill="#eebcbc"/>',
  brows: '<path d="M26 40 Q33 36 41 40 M74 40 Q67 36 59 40" stroke="#c9c4cc" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
  earExtra: '<path d="M10 40 q-3 10 -2 20 M16 36 q-2 8 -1 14" stroke="#6a5f66" stroke-width="2.2" stroke-linecap="round" fill="none"/>',
  jowl: '<path d="M50 68 L50 76 C47 84 38 89 29 85 C24 82 22 77 24 72 M50 76 C53 84 62 89 71 85 C76 82 78 77 76 72" fill="none" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><g fill="#8d8288"><circle cx="35" cy="73" r="1"/><circle cx="39" cy="78" r="1"/><circle cx="32" cy="79" r="1"/><circle cx="65" cy="73" r="1"/><circle cx="61" cy="78" r="1"/></g>', whisk: '' });
A.rogerdog = dog({ id: 'rogerdog', fur: '#2b2830', ear: 'drop', earFill: '#222028', muzzle: '#3a3640', mrx: 18, mry: 14, nose: '#0f0e12', eyeCol: '#5a3a1e',
  head: 'M11 50 Q11 20 50 20 Q89 20 89 50 Q89 75 69 86 Q59 91 50 91 Q41 91 31 86 Q11 75 11 50 Z',
  marks: '<path d="M44 20 Q50 30 56 20Z" fill="#3a3640"/>', brows: '<ellipse cx="34" cy="38" rx="4.4" ry="3" fill="#4a4552"/><ellipse cx="66" cy="38" rx="4.4" ry="3" fill="#4a4552"/>', whisk: '<path d="M30 70 L12 67 M30 75 L13 79 M70 70 L88 67 M70 75 L87 79" stroke="#8d88a0" stroke-width="2" stroke-linecap="round"/>' });
/* Gene: drawn from photos (black folded ears, eye mask, thin blaze, grizzled muzzle, underbite) */
function geneFace(yell) {
  var tan = '#c58f55', ear = '#33241f', mask = '#4a352c', muz = '#5a5156', white = '#f7f2ea';
  var head = 'M13 48 Q13 16 50 15 Q87 16 87 48 Q89 66 86 74 Q82 92 62 95 Q50 98 38 95 Q18 92 14 74 Q11 66 13 48 Z';
  var s = '';
  var e = '<path d="M27 21 Q10 12 3 25 Q-4 40 3 56 Q8 62 13 52 Q15 38 30 31 Z" fill="' + ear + '" ' + ST + '/><path d="M20 22 Q8 24 6 40" stroke="#6a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>';
  var eL = '<g class="r-earL">' + e + '</g>', eR = '<g transform="translate(100 0) scale(-1 1)">' + e + '</g>';
  s += '<path d="' + head + '" fill="' + tan + '"/><clipPath id="hc-gene' + (yell ? 'y' : '') + '"><path d="' + head + '"/></clipPath><g clip-path="url(#hc-gene' + (yell ? 'y' : '') + ')">';
  /* dark mask around the eyes */
  s += '<path d="M19 46 Q23 30 38 34 Q46 40 44 54 Q40 66 28 64 Q17 60 19 46 Z M81 46 Q77 30 62 34 Q54 40 56 54 Q60 66 72 64 Q83 60 81 46 Z" fill="' + mask + '"/>';
  /* blaze */
  s += '<path d="M49 15 Q51 30 47 42 Q45 52 39 62 L61 62 Q55 52 53 42 Q49 30 52 15 Z" fill="' + white + '"/>';
  s += '</g><path d="' + head + '" fill="none" ' + ST + '/>' + eL + eR;
  /* furrowed forehead */
  s += '<path d="M42 24 Q45 29 43 34 M58 24 Q55 29 57 34" stroke="#8a5c34" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  /* muzzle: white rim, grizzled centre */
  s += '<path d="M50 54 Q64 53 71 64 Q82 76 75 87 Q64 93 50 86 Q36 93 25 87 Q18 76 29 64 Q36 53 50 54 Z" fill="' + white + '"/>';
  s += '<path d="M50 60 Q62 58 69 68 Q79 80 72 86 Q62 90 50 83 Q38 90 28 86 Q21 80 31 68 Q38 58 50 60 Z" fill="' + muz + '"/>';
  /* big round eyes, looking up */
  [31, 69].forEach(function (x) {
    s += '<g class="r-eye"><ellipse cx="' + x + '" cy="47" rx="7.4" ry="7" fill="#fff"/><circle cx="' + x + '" cy="45.8" r="6" fill="#2b1710"/><circle cx="' + (x - 2) + '" cy="43.6" r="2.1" fill="#fff"/></g>';
  });
  s += '<path d="M22 37 Q30 31 41 38 M78 37 Q70 31 59 38" stroke="#2c1d18" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if (yell) {
    s += '<path d="M33 79 Q50 75 67 79 Q65 99 50 99 Q35 99 33 79 Z" fill="#4a1520" ' + ST + '/><g class="r-tongue"><path d="M41 93 Q50 83 59 93 Q50 100 41 93 Z" fill="#ef8196"/></g><path d="M38 79 l3.4 6.5 l3.4 -6.5 M55 79 l3.4 6.5 l3.4 -6.5" fill="#fff6d8"/>';
  } else {
    s += '<path d="M32 86 Q50 80 68 86 Q66 96 50 97 Q34 96 32 86 Z" fill="#3a2a30" ' + ST + '/>';
    /* the underbite: two little teeth */
    s += '<path d="M43 87 h6 v-5 q-3 -2 -6 0 Z M51 87 h6 v-5 q-3 -2 -6 0 Z" fill="#fff6d8" stroke="' + ink + '" stroke-width="1"/>';
    s += '<path d="M33 87 Q50 83 67 87" stroke="#b86a7c" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  }
  /* very large nose */
  s += '<path d="M33 61 Q37 53 50 54 Q63 53 67 61 Q68 73 58 76 Q53 77 50 73 Q47 77 42 76 Q32 73 33 61 Z" fill="#17131a"/><ellipse cx="41" cy="67" rx="3.6" ry="4.4" fill="#000"/><ellipse cx="59" cy="67" rx="3.6" ry="4.4" fill="#000"/><ellipse cx="44" cy="58" rx="6" ry="2" fill="#fff" opacity=".35"/><path d="M50 73 V81" stroke="#17131a" stroke-width="2"/>';
  s += '<path d="M29 74 L9 70 M29 79 L10 83 M71 74 L91 70 M71 79 L90 83" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>';
  return function (anim) { return svg(anim, s); };
}
A.gene = geneFace(false);      /* on the board */
A.geneyell = geneFace(true);   /* whenever he is talking */

/* CATS */
function cat(o) {
  var fur = o.fur, rx = o.rx || 42, id = o.id;
  var eyeC = o.eye || '#e3e58a';
  var s = '';
  var earL = '<polygon points="12,50 14,8 44,28" fill="' + (o.earL || fur) + '" ' + ST + '/><polygon points="19,40 20,19 34,29" fill="#f4a9a0"/>';
  var earR = '<polygon points="88,50 86,8 56,28" fill="' + (o.earR || fur) + '" ' + ST + '/><polygon points="81,40 80,19 66,29" fill="#f4a9a0"/>';
  s += '<g class="r-earL">' + earL + '</g>' + earR;
  s += '<clipPath id="cc-' + id + '"><ellipse cx="50" cy="57" rx="' + rx + '" ry="' + (o.ry || 34) + '"/></clipPath>';
  s += '<ellipse cx="50" cy="57" rx="' + rx + '" ry="' + (o.ry || 34) + '" fill="' + fur + '"/>';
  s += '<g clip-path="url(#cc-' + id + ')">' + (o.marks || '') + '</g>';
  s += '<ellipse cx="50" cy="57" rx="' + rx + '" ry="' + (o.ry || 34) + '" fill="none" ' + ST + '/>';
  if (o.stripes) s += '<path d="M50 24 L50 38 M40 26 L42 38 M60 26 L58 38" stroke="' + o.stripes + '" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M' + (50 - rx + 3) + ' 56 L' + (50 - rx + 15) + ' 58 M' + (50 - rx + 4) + ' 65 L' + (50 - rx + 16) + ' 64 M' + (50 + rx - 3) + ' 56 L' + (50 + rx - 15) + ' 58 M' + (50 + rx - 4) + ' 65 L' + (50 + rx - 16) + ' 64" stroke="' + o.stripes + '" stroke-width="3.2" stroke-linecap="round"/>';
  s += '<ellipse cx="50" cy="71" rx="17" ry="11" fill="' + (o.muzzle || '#fbd9a6') + '"/>';
  s += '<ellipse cx="19" cy="68" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".5"/><ellipse cx="81" cy="68" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".5"/>';
  [34, 66].forEach(function (cx) {
    s += '<g class="r-eye"><ellipse cx="' + cx + '" cy="52" rx="8.6" ry="9" fill="' + eyeC + '" ' + SW + '/><ellipse cx="' + cx + '" cy="54" rx="3.4" ry="6" fill="#1d1d22"/><circle cx="' + (cx - 2) + '" cy="50.4" r="1.9" fill="#fff"/></g>';
  });
  s += '<polygon points="45.5,65 54.5,65 50,70" fill="#f08e8e" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/><path d="M50 70 Q46 76 40 73 M50 70 Q54 76 60 73" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>';
  s += '<path d="M22 68 L5 64 M22 73 L6 76 M78 68 L95 64 M78 73 L94 76" stroke="' + (o.whisk || ink) + '" stroke-width="2" stroke-linecap="round"/>';
  return function (anim) { return svg(anim, s); };
}
A.clyde = cat({ id: 'clyde', fur: '#f08a2c', stripes: '#b8581a', rx: 46, ry: 35, muzzle: '#ffe6bd', marks: '<path d="M34 20 L38 40 M66 20 L62 40" stroke="#b8581a" stroke-width="3" opacity="0"/>' });
A.oliver = cat({ id: 'oliver', fur: '#fffdfa', muzzle: '#fffdfa', earL: '#8e949f', marks: '<ellipse cx="26" cy="38" rx="22" ry="20" fill="#8e949f"/><ellipse cx="74" cy="76" rx="9" ry="7" fill="#b3b8c1"/>' });
A.gary = cat({ id: 'gary', fur: '#fffdfa', muzzle: '#fffdfa', earR: '#8e949f', marks: '<ellipse cx="76" cy="40" rx="20" ry="18" fill="#8e949f"/><ellipse cx="34" cy="26" rx="10" ry="6" fill="#b3b8c1"/><ellipse cx="30" cy="80" rx="8" ry="6" fill="#b3b8c1"/>' });
A.ted = cat({ id: 'ted', fur: '#9a6a3c', stripes: '#4d2f16', rx: 46, ry: 35, muzzle: '#e6cfa6', eye: '#d7c25a' });
/* Ms Tigger: a tiny brown tiger cat with calico patches, shy: smaller head, big round eyes looking up, ears turned out a little, a very small mouth */
function tigger(id,o){return function(anim){
 var F='#8d6a48',D='#45301f',h='<ellipse cx="50" cy="60" rx="35" ry="29"/>';
 var ear=function(f){return '<path d="M20 53 Q8 32 9 19 Q28 21 43 36 Z" fill="'+f+'" '+ST+'/><path d="M21 43 Q15 32 15.500 26 Q26 28 33 36 Z" fill="#f0b0a4"/>';};
 var s='<g class="r-earL">'+ear(o.earL||F)+'</g>'+mirror(ear(o.earR||F))+'<clipPath id="cc-'+id+'">'+h+'</clipPath>'+h.replace('/>',' fill="'+F+'"/>');
 s+='<g clip-path="url(#cc-'+id+')">'+(o.marks||'')+'<path d="M50 31 V42 M41 31 Q41 38 43.500 43 M59 31 Q59 38 56.500 43 M33 35 Q34 39 36 42 M67 35 Q66 39 64 42 M14 58 Q21 60 26 59 M15 67 Q21 68 26 66 M86 58 Q79 60 74 59 M85 67 Q79 68 74 66 M20 76 Q26 76 30 73 M80 76 Q74 76 70 73" stroke="'+D+'" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 60 Q38 64 35 74 Q36 90 50 92 Q64 90 65 74 Q62 64 50 60 Z" fill="'+(o.muz||'#e9d3b2')+'"/></g>';
 s+=h.replace('/>',' fill="none" '+ST+'/>');
 s+='<ellipse cx="25" cy="72" rx="5.500" ry="3.600" fill="#ff8fb0" opacity=".45"/><ellipse cx="75" cy="72" rx="5.500" ry="3.600" fill="#ff8fb0" opacity=".45"/>';
 [36.5,63.5].forEach(function(x){s+='<ellipse cx="'+x+'" cy="57" rx="9.600" ry="10" fill="#d9c65e" '+SW+'/><ellipse cx="'+x+'" cy="55" rx="6.400" ry="7.200" fill="#1d1d22"/><circle cx="'+(x-2.4)+'" cy="51.800" r="2.600" fill="#fff"/><circle cx="'+(x+2.2)+'" cy="58" r="1.300" fill="#fff"/>';});
 s+='<path d="M27 45 Q31 41 37 41.500 M73 45 Q69 41 63 41.500" stroke="#e2c49a" stroke-width="2.600" fill="none" stroke-linecap="round"/>';
 s+='<path d="M46.500 71 H53.500 L50 75 Z" fill="#e58a88" stroke="#3b2f4a" stroke-width="1.400" stroke-linejoin="round"/><path d="M50 75 V77.500 M50 77.500 Q48 80.500 45 79.500 M50 77.500 Q52 80.500 55 79.500" fill="none" stroke="#3b2f4a" stroke-width="2.100" stroke-linecap="round"/>';
 s+='<path d="M27 75 L11 73 M28 79 L13 82 M73 75 L89 73 M72 79 L87 82" stroke="#efe3d0" stroke-width="1.800" stroke-linecap="round"/>';
 return svg(anim,s);};}
A.mstigger=tigger('mstigger',{earR:'#d98a45',muz:'#fffaf0',marks:'<path d="M50 30 Q52 42 58 46 Q72 50 86 60 L88 30 Z" fill="#d98a45"/><path d="M14 66 Q24 64 32 74 Q32 88 26 92 L10 84 Z" fill="#d98a45"/>'});

/* RAT */
A.buttercup = function (anim) {
  var fur = '#a89c90', s = '';
  s += '<g class="r-earL"><circle cx="22" cy="30" r="16" fill="' + fur + '" ' + ST + '/><circle cx="22" cy="30" r="9.5" fill="#f4b3bf"/></g><circle cx="78" cy="30" r="16" fill="' + fur + '" ' + ST + '/><circle cx="78" cy="30" r="9.5" fill="#f4b3bf"/>';
  s += '<path d="M18 56 Q16 26 50 26 Q84 26 82 56 Q86 72 70 80 L56 94 Q50 98 44 94 L30 80 Q14 72 18 56 Z" fill="' + fur + '" ' + ST + '/>';
  s += '<path d="M44 26 Q50 44 56 26 Z" fill="#8a7e72"/>';
  s += '<ellipse cx="50" cy="78" rx="13" ry="14" fill="#efe7dc"/>';
  s += '<ellipse cx="22" cy="68" rx="8" ry="6" fill="#ff8fb0" opacity=".4"/><ellipse cx="78" cy="68" rx="8" ry="6" fill="#ff8fb0" opacity=".4"/>';
  s += eyeDog(35, 52, 6.4, '#1a1418') + eyeDog(65, 52, 6.4, '#1a1418');
  s += '<ellipse cx="50" cy="89" rx="5.6" ry="4.4" fill="#f08ea4" stroke="' + ink + '" stroke-width="1.4"/>';
  s += '<path d="M50 93 L50 96 M50 96 Q45 100 41 97 M50 96 Q55 100 59 97" stroke="' + ink + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  s += '<path d="M38 82 L8 74 M38 87 L8 90 M62 82 L92 74 M62 87 L92 90" stroke="' + ink + '" stroke-width="1.6" stroke-linecap="round"/>';
  return svg(anim, s);
};

/* BIRDS */
function bird(o) {
  var id = o.id, s = '';
  if (o.crest) s += o.crest;
  var wing = o.wing || '#4aa84a', chest = o.chest || '#6fc25a';
  /* wingOut: [out, up, tilt] holds the wing on our left away from the body */
  var W = o.wingOut || [0, 0, 14], wx = 21 - W[0], wy = 86 - W[1];
  s += '<ellipse cx="' + wx + '" cy="' + wy + '" rx="13" ry="17" transform="rotate(' + W[2] + ' ' + wx + ' ' + wy + ')" fill="' + wing + '" ' + ST + '/><ellipse cx="79" cy="86" rx="13" ry="17" transform="rotate(-14 79 86)" fill="' + wing + '" ' + ST + '/>';
  s += '<ellipse cx="50" cy="86" rx="25" ry="19" fill="' + chest + '" ' + ST + '/>';
  s += '<path d="M42 78 Q50 84 58 78 M44 86 Q50 91 56 86" stroke="' + (o.feather || 'rgba(59,47,74,.35)') + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  s += '<clipPath id="bc-' + id + '"><circle cx="50" cy="48" r="35"/></clipPath>';
  s += '<circle cx="50" cy="48" r="35" fill="' + o.head + '"/>';
  s += '<g clip-path="url(#bc-' + id + ')">' + (o.marks || '') + '</g>';
  s += '<circle cx="50" cy="48" r="35" fill="none" ' + ST + '/>';
  if (o.face) s += o.face;
  [34, 66].forEach(function (cx) {
    s += '<g class="r-eye">' + (o.ring ? '<circle cx="' + cx + '" cy="46" r="9.6" fill="' + o.ring + '" ' + SW + '/>' : '') + '<circle cx="' + cx + '" cy="46" r="' + (o.eyeR || 5.6) + '" fill="' + (o.eyeCol || '#1a1418') + '"/><circle cx="' + cx + '" cy="46" r="2.8" fill="#1a1418"/><circle cx="' + (cx - 1.8) + '" cy="44" r="1.7" fill="#fff"/></g>';
  });
  var bk = o.beak || '#e8d9b8', big = o.bigBeak;
  s += '<path d="M' + (big ? 36 : 40) + ' 52 Q50 ' + (big ? 40 : 44) + ' ' + (big ? 64 : 60) + ' 52 Q' + (big ? 66 : 62) + ' ' + (big ? 74 : 68) + ' 50 ' + (big ? 88 : 80) + ' Q' + (big ? 34 : 38) + ' ' + (big ? 74 : 68) + ' ' + (big ? 36 : 40) + ' 52 Z" fill="' + bk + '" ' + ST + '/>';
  s += '<circle cx="46" cy="54" r="1.3" fill="' + ink + '"/><circle cx="54" cy="54" r="1.3" fill="' + ink + '"/>';
  return function (anim) { return svg(anim, s); };
}
var cheeks = function (col) { return '<ellipse cx="14" cy="56" rx="16" ry="18" fill="' + col + '"/><ellipse cx="86" cy="56" rx="16" ry="18" fill="' + col + '"/>'; };
var MACAW_FACE = '<path d="M22 56 Q30 62 38 60 M18 66 Q28 72 36 68 M78 56 Q70 62 62 60 M82 66 Q72 72 64 68" stroke="#26222b" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M26 40 Q34 36 42 40 M74 40 Q66 36 58 40" stroke="#26222b" stroke-width="1.6" fill="none"/>';
A.rogerbird = bird({ id: 'rogerbird', head: '#6fc25a', marks: '<ellipse cx="50" cy="14" rx="40" ry="26" fill="#3f7fe0"/>', ring: '#fffdfa', beak: '#e9ddc2' });
A.jack = bird({ id: 'jack', head: '#6fc25a', marks: '<ellipse cx="50" cy="16" rx="40" ry="30" fill="#e0392e"/><ellipse cx="22" cy="58" rx="12" ry="14" fill="#e0392e"/><ellipse cx="78" cy="58" rx="12" ry="14" fill="#e0392e"/>', ring: '#f3b45b', beak: '#efe3c8' });
A.howard = bird({ id: 'howard', head: '#757b88', chest: '#f6b830', marks: '<ellipse cx="50" cy="12" rx="38" ry="22" fill="#5f6573"/>' + cheeks('#8a909c'), eyeCol: '#f1d44a', beak: '#2f2c34' });
A.kelsey = bird({ id: 'kelsey', head: '#8a909c', chest: '#f08a2c', marks: '<ellipse cx="50" cy="12" rx="38" ry="22" fill="#767c89"/>' + cheeks('#9aa0ac'), eyeCol: '#f1d44a', beak: '#2f2c34' });
A.otis = bird({ id: 'otis', head: '#f5a623', chest: '#fffdfa', marks: '<ellipse cx="50" cy="14" rx="42" ry="28" fill="#26222b"/>' + cheeks('#f08a2c'), beak: '#e9ddc2', eyeCol: '#2a1d17' });
A.simon = bird({ id: 'simon', head: '#f6c030', chest: '#ffe36a', marks: '<ellipse cx="50" cy="14" rx="40" ry="24" fill="#f08a2c"/>', beak: '#e9ddc2', eyeCol: '#2a1d17' });
A.ellie = bird({ id: 'ellie', head: '#fffdfa', wing: '#f3efe6', chest: '#fffdfa', crest: '<path d="M39 27 Q34 2 55 -4 Q65 -6 68 1 Q56 2 57 10 Q62 15 61 27 Z" fill="#fff3c9" ' + ST + '/>', marks: '<ellipse cx="22" cy="62" rx="12" ry="14" fill="#fbe0e4" opacity=".8"/><ellipse cx="78" cy="62" rx="12" ry="14" fill="#fbe0e4" opacity=".8"/>', ring: '#dfeaf6', beak: '#d9cfc0' });
A.zack = bird({ id: 'zack', wingOut: [10, 9, 34], head: '#fffdfa', wing: '#2f6fd8', chest: '#f6b830', marks: '<ellipse cx="50" cy="8" rx="42" ry="22" fill="#2f6fd8"/><rect x="38" y="24" width="24" height="6" fill="#6fc25a"/>', bigBeak: true, beak: '#2f2c34', eyeR: 5.2, face: MACAW_FACE });
A.toby = bird({ id: 'toby', head: '#fffdfa', wing: '#2f8fb8', chest: '#e8602a', marks: '<ellipse cx="50" cy="8" rx="42" ry="22" fill="#2f6fd8"/><rect x="34" y="24" width="32" height="6" fill="#6fc25a"/><path d="M10 24 Q50 34 90 24 L90 30 Q50 40 10 30Z" fill="#e8602a"/>', bigBeak: true, beak: '#4a4650', eyeR: 5.2, face: MACAW_FACE });

/* two more fosters */
A.patrick = dog({ id: 'patrick', fur: '#c9774a', ear: 'semi', earFill: '#ac5c36', muzzle: '#a85f40', mrx: 18, mry: 13, marks: '<path d="M44 20 L44 44 L56 44 L56 20Z" fill="#e0a174"/>', whisk: '',
  beard: '<path d="M34 72 L36 70 Q50 63 64 70 L66 72 L63 76 L65 80 L59 80 L58 85 L53 82 L50 86 L47 82 L42 85 L41 80 L35 80 L37 76 Z" fill="#96502f"/>',
  earExtra: '<path d="M9 52 Q7 58 6 64 L11 60 L12 67 L17 58 L21 61 L20 54 Q14 57 9 52 Z" fill="#e0a174" stroke="#3b2f4a" stroke-width="1.6" stroke-linejoin="round"/>', brows: browDots('#a3552f') });
/* Mabel the beagle: tan face, white blaze, long low ears, mid howl */
EARS.beagle = 'M27 27 Q12 26 7 44 Q1 68 7 82 Q12 91 21 85 Q30 74 29 52 Z';
A.mabelbeagle = dog({ id: 'mabelbeagle', fur: '#cf8a48', ear: 'beagle', earFill: '#a55e2a', muzzle: '#fffdf8', mrx: 18, mry: 15, nose: '#1c1518', nrx: 9, ny: 61, ex: 16.5, ey: 46, er: 6.4, eyeCol: '#5a2f16', mouth: 'none',
  head: 'M18 46 Q18 19 50 19 Q82 19 82 46 Q82 62 71 70 Q69 90 50 90 Q31 90 29 70 Q18 62 18 46 Z',
  marks: '<path d="M44 14 Q47 34 42 50 Q34 58 27 70 L28 96 H72 L73 70 Q66 58 58 50 Q53 34 56 14 Z" fill="#fffdf8"/><path d="M18 36 Q24 22 40 20 Q38 28 28 31 Q21 34 18 42 Z M82 36 Q76 22 60 20 Q62 28 72 31 Q79 34 82 42 Z" fill="#8a4a20" opacity=".55"/>',
  brows: '<path d="M27 36 Q33 31 40 35 M73 36 Q67 31 60 35" stroke="#7a3f1c" stroke-width="3" fill="none" stroke-linecap="round"/>',
  earExtra: '<path d="M14 48 Q9 64 13 78" stroke="#7a3f1c" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>',
  extra: '<path d="M50 66 V70" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="50" cy="77.500" rx="7.600" ry="8.200" fill="#7a2230" stroke="#3b2f4a" stroke-width="2.200"/><path d="M44.500 81 Q50 76.500 55.500 81 Q53.500 85 50 85 Q46.500 85 44.500 81 Z" fill="#ff8fa3"/><g fill="#b9a596"><circle cx="37" cy="69" r="1.100"/><circle cx="35" cy="74" r="1.100"/><circle cx="63" cy="69" r="1.100"/><circle cx="65" cy="74" r="1.100"/></g>', whisk: '' });
/* Mavis, the albino boxer (called Mabel until v50) */
A.mabel = dog({ id: 'mabel', fur: '#fffdfb', ear: 'fold', earFill: '#fbeeee', muzzle: '#fffdfb', mrx: 20, mry: 15, nose: '#e8899a', nrx: 9.5, er: 5.6, ey: 46, eyeCol: '#6d7f9e', mouth: 'none',
  earInner: 'M11 17 Q6 27 7 40 Q11 31 19 28 Z', earInnerFill: '#f6b9c2',
  head: 'M17 46 Q17 18 50 18 Q83 18 83 46 Q83 60 78 69 Q84 80 76 87 Q68 93 59 88 Q55 92 50 92 Q45 92 41 88 Q32 93 24 87 Q16 80 22 69 Q17 60 17 46 Z',
  marks: '<ellipse cx="34" cy="46" rx="9" ry="8.5" fill="#f8c9d0"/><ellipse cx="66" cy="46" rx="9" ry="8.5" fill="#f8c9d0"/>',
  brows: '<path d="M27 34 Q34 30 41 34 M73 34 Q66 30 59 34" stroke="#d9c7c9" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
  jowl: '<path d="M43 82 C46 80.5 49 78 50 74 C51 78 54 80.5 57 82 Q58 93 50 93 Q42 93 43 82 Z" fill="#ff8fa3" stroke="#3b2f4a" stroke-width="1.8" stroke-linejoin="round"/><path d="M50 67 L50 74 C48 81 40 85 33 82 C28 80 26 75 27 71 M50 74 C52 81 60 85 67 82 C72 80 74 75 73 71" fill="none" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round"/>' });

/* Mitzi: a scruffy little all black shih tzu mix. Perfectly trained. Do not be fooled. */
A.mitzi = dog({ id: 'mitzi', fit: 0.94, fur: '#2f2b36', ear: 'hang', earFill: '#25212b', muzzle: '#3f3a48', mrx: 21, mry: 13, ny: 61, nrx: 6.6, nose: '#17141c', ex: 17, ey: 50, er: 4, eyeCol: '#17141c', mouth: 'none', whisk: '',
  head: 'M20 30 L25 20 L31 24 L36 13 L42 20 L48 9 L54 19 L61 11 L65 21 L73 17 L76 28 L84 31 L81 40 L90 48 L82 54 L90 65 L80 68 L84 80 L73 79 L70 91 L62 85 L56 97 L50 88 L43 97 L38 86 L29 91 L27 79 L16 80 L20 68 L10 65 L18 54 L10 48 L19 40 L16 31 Z',
  marks: '<path d="M36 20 l3 10 M48 17 l1 11 M62 20 l-3 9" stroke="#5b5567" stroke-width="2.4" stroke-linecap="round"/><path d="M24 70 l6 8 M76 70 l-6 8 M38 80 l3 8 M62 80 l-3 8 M50 78 v8" stroke="#6a6378" stroke-width="2.4" stroke-linecap="round"/>',
  earExtra: '<path d="M1 60 l-2 14 l6 -5 l1 11 l5 -8 l5 8 l2 -12" fill="#25212b" stroke="#3b2f4a" stroke-width="2" stroke-linejoin="round"/>',
  wrinkles: '<circle cx="33" cy="50" r="10.5" fill="#fffef8" stroke="#17141c" stroke-width="1.6"/><circle cx="67" cy="50" r="10.5" fill="#fffef8" stroke="#17141c" stroke-width="1.6"/><path d="M24 53 l5 -1.500 M27 57.500 l4 -3 M76 53 l-5 -1.500 M73 57.500 l-4 -3" stroke="#e8707a" stroke-width="1.1" stroke-linecap="round"/>',
  brows: '<path d="M21 37 L41 42 M79 37 L59 42" stroke="#7a738a" stroke-width="4" stroke-linecap="round"/>',
  extra: '<path d="M50 65 V70 M33 72 Q41 76 50 70 Q59 76 67 72" fill="none" stroke="#a49dba" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 74.500 l2.400 -7 l3.400 7.400 Z M62 74.500 l-2.400 -7 l-3.400 7.400 Z" fill="#fff" stroke="#3b2f4a" stroke-width="1.500" stroke-linejoin="round"/>' });
/* Abby (drawing id `maggie`, from before her name was put right: it names her saved spot in the album): white with grey patches and floppy grey ears, part hound, part pit bull, maybe part Weimaraner */
A.maggie = dog({ id: 'maggie', fur: '#fdfcf9', ear: 'flop', earFill: '#8d94a1', muzzle: '#fffefb', mrx: 19, mry: 13, ny: 63, nrx: 8.6, nose: '#5b5762', ex: 16.500, ey: 47, er: 5.8, eyeCol: '#8a6a2c', whisk: '', mouth: 'none',
  head: 'M17 44 Q18 18 50 18 Q82 18 83 44 Q84 58 77 67 Q73 82 63 88 Q57 92 50 92 Q43 92 37 88 Q27 82 23 67 Q16 58 17 44 Z',
  earExtra: '<path d="M12 36 Q8 50 11 64" stroke="#757c8a" stroke-width="3" fill="none" stroke-linecap="round"/>',
  marks: '<path d="M12 14 H42 Q48 26 45 42 Q42 60 30 62 Q18 62 12 50 Z" fill="#9aa1ad"/><path d="M66 18 Q78 16 88 30 V48 Q78 44 72 34 Q66 28 66 18 Z" fill="#9aa1ad"/><circle cx="73" cy="70" r="4" fill="#b4bac4"/><circle cx="66" cy="80" r="2.400" fill="#b4bac4"/>',
  brows: '<path d="M27 35 Q33 31 40 35" stroke="#767d8b" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M60 35 Q67 31 73 35" stroke="#a9afba" stroke-width="2.800" fill="none" stroke-linecap="round"/>',
  jowl: '<path d="M35 73 Q50 80 65 73 Q64 88 50 88 Q36 88 35 73 Z" fill="#7a2230" stroke="#3b2f4a" stroke-width="2" stroke-linejoin="round"/><path d="M41 84 Q50 76 59 84 Q55 88 50 88 Q45 88 41 84 Z" fill="#ff8fa3"/><path d="M50 67 V74 M31 70 Q35 75 41 75 Q47 75.500 50 73.500 Q53 75.500 59 75 Q65 75 69 70" fill="none" stroke="#3b2f4a" stroke-width="2.400" stroke-linecap="round"/>' });

/* ---------- the dogs added in v67: Mona the bloodhound, Sophie the Rhodesian Ridgeback, Maggie (mom of the eight puppies), Rocky ---------- */
EARS.hound='M31 24 Q15 22 8 43 Q-4 76 -1 108 Q4 124 17 118 Q31 100 30 52 Z';
function mona(id, c){return dog({id:id,fit:.8,fitY:42,fur:c.fur,ear:'hound',earFill:c.ear,muzzle:c.mz,mrx:21,mry:17,nose:'#1c1518',nrx:10,ny:62,ex:15.5,ey:46,er:5.4,eyeCol:'#7a4a1c',mouth:'none',whisk:'',
 head:'M21 42 Q20 13 50 13 Q80 13 79 42 Q79 56 74 64 Q82 80 77 95 Q70 105 60 97 Q55 94 50 94 Q45 94 40 97 Q30 105 23 95 Q18 80 26 64 Q21 56 21 42 Z',
 earExtra:'<path d="M12 48 Q4 78 6 106 M20 58 Q16 84 15 106" stroke="'+c.dk+'" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>',
 marks:c.marks||'',
 wrinkles:'<path d="M35 21 Q50 28 65 21 M33 28 Q50 36 67 28 M45 34 Q50 42 55 34" stroke="'+c.dk+'" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M27 50 Q34 59 42 51 Z M73 50 Q66 59 58 51 Z" fill="#e58f86" stroke="#3b2f4a" stroke-width="1.6" stroke-linejoin="round"/>',
 brows:'<path d="M25 42 Q32 36 42 41 M75 42 Q68 36 58 41" stroke="'+c.br+'" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M27 58 Q33 64 40 60 M73 58 Q67 64 60 60" stroke="'+c.dk+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
 jowl:'<path d="M50 67 L50 75 C48 86 41 92 33 91 C27 90 25 83 28 74 M50 75 C52 86 59 92 67 91 C73 90 75 83 72 74" fill="none" stroke="#3b2f4a" stroke-width="2.5" stroke-linecap="round"/><g fill="'+c.dk+'"><circle cx="36" cy="77" r="1.2"/><circle cx="40" cy="82" r="1.2"/><circle cx="34" cy="84" r="1.2"/><circle cx="64" cy="77" r="1.2"/><circle cx="60" cy="82" r="1.2"/><circle cx="66" cy="84" r="1.2"/></g>'})}
A.mona=mona('mona',{fur:'#c08048',ear:'#33292d',mz:'#cf9258',dk:'#6b3b1f',br:'#dca066',marks:'<path d="M14 6 H86 V44 Q74 34 62 37 Q54 42 53 56 L50 60 L47 56 Q46 42 38 37 Q26 34 14 44 Z" fill="#33292d"/>'});
A.sophie=dog({id:'sophie',fit:.94,fur:'#d2985a',ear:'drop',earFill:'#b1763c',muzzle:'#e0b27a',mrx:18,mry:15,nose:'#1c1518',nrx:8.6,ny:62,ex:16,ey:45,er:6.6,eyeCol:'#8a5420',mouth:'none',whisk:'',
 head:'M17 43 Q17 18 50 18 Q83 18 83 43 Q83 57 75 65 Q72 81 64 88 Q57 94 50 94 Q43 94 36 88 Q28 81 25 65 Q17 57 17 43 Z',
 marks:'<path d="M37 54 Q50 49 63 54 Q71 68 66 96 H34 Q29 68 37 54 Z" fill="#7a5038" opacity=".55"/>',
 brows:'<path d="M26 34 Q33 28 41 33 M74 32 Q67 26 59 32" stroke="#8f5a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M45 25 L47 33 M55 25 L53 33" stroke="#a96f38" stroke-width="2.2" stroke-linecap="round"/>',
 jowl:'<path d="M34 72 Q50 80 66 72 Q65 90 50 90 Q35 90 34 72 Z" fill="#7a2230" stroke="#3b2f4a" stroke-width="2" stroke-linejoin="round"/><path d="M40.500 85 Q50 76 59.500 85 Q55 89 50 89 Q45 89 40.500 85 Z" fill="#ff8fa3"/><path d="M50 67 V73.500 M30 69 Q34 74.500 41 74.500 Q47 75 50 73 Q53 75 59 74.500 Q66 74.500 70 69" fill="none" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round"/>'});
/* Maggie, the puppies' mom, from her photo: big upright ears, tan cap and cheeks, white blaze and narrow white muzzle, dark eyes */
EARS.bigup='M44 25 Q36 2 18 -8 Q10 -12 7 -3 Q2 20 18 43 Z';
A.maggiemom=dog({id:'maggiemom',fit:.84,fitY:62,fur:'#d9a262',ear:'bigup',earFill:'#c98d4e',muzzle:'#fffdf8',mrx:12,mry:12,nose:'#1c1518',nrx:7,ny:73,ex:16.5,ey:48,er:6.6,eyeCol:'#3a2116',mouth:'none',whisk:'',
 head:'M15 43 Q17 19 50 19 Q83 19 85 43 Q86 56 74 65 Q67 70 63 82 Q59 93 50 93 Q41 93 37 82 Q33 70 26 65 Q14 56 15 43 Z',
 earInner:'M35 24 Q29 7 17 0 Q13 -1 12 5 Q10 21 20 36 Z',earInnerFill:'#e9b39a',
 under:'<path d="M46 14 Q49 32 43 45 Q39 60 14 58 L30 98 H70 L86 58 Q61 60 57 45 Q51 32 54 14 Z" fill="#fffdf8"/>',
 brows:'<path d="M27 37 Q33 33 39 36 M73 37 Q67 33 61 36" stroke="#a86f35" stroke-width="2.8" fill="none" stroke-linecap="round"/>',
 jowl:'<path d="M50 77 V81 M50 81 Q46 86.500 40.500 82.500 M50 81 Q54 86.500 59.500 82.500" fill="none" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round"/>'});
/* Rocky, from his photos: a German Shorthaired Pointer type, solid liver head, brown nose, amber eyes, white and liver ticked neck, red collar */
EARS.pointer='M31 24 Q15 22 9 40 Q2 62 7 80 Q13 90 21 83 Q30 70 30 48 Z';
(function(){
 var T='',P=[[33,92],[39,96],[45,93],[51,97],[57,93],[63,96],[68,92],[30,99],[36,103],[43,101],[49,104],[55,101],[61,103],[67,101],[72,98],[27,105],[33,109],[40,108],[46,110],[53,109],[59,109],[65,108],[71,106],[76,109]];
 P.forEach(function(p,i){T+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="'+(1.3+i%3*.6)+'" ry="'+(1.1+i%2*.7)+'" fill="#5b3528"/>';});
 var neck='<path d="M30 76 Q28 96 20 112 Q50 120 80 112 Q72 96 70 76 Z" fill="#f7f1ea" '+ST+'/>'+T+'<path d="M29.500 90 Q50 104 70.500 90 L72 97 Q50 111 28 97 Z" fill="#d8323c" stroke="#3b2f4a" stroke-width="2.2" stroke-linejoin="round"/>';
 var d=dog({id:'rocky',fit:.86,fitY:46,fur:'#6b3f2e',ear:'pointer',earFill:'#53301f',muzzle:'#86594a',mrx:17,mry:15,nose:'#9c5f55',nrx:9,ny:61,ex:16,ey:43,er:6.4,eyeCol:'#c98a2e',mouth:'none',whisk:'',
 head:'M19 41 Q19 15 50 15 Q81 15 81 41 Q81 54 73 62 Q73 80 66 87 Q58 93 50 93 Q42 93 34 87 Q27 80 27 62 Q19 54 19 41 Z',
 marks:'<path d="M50 28 L50 44" stroke="#c9a896" stroke-width="2" stroke-linecap="round"/><path d="M38 66 L37 70 M42 69 L41 73 M62 66 L63 70 M58 69 L59 73" stroke="#c9b3a6" stroke-width="1.6" stroke-linecap="round"/>',
 brows:'<path d="M26 32 Q33 27 41 31 M74 32 Q67 27 59 31" stroke="#a06a4e" stroke-width="3" fill="none" stroke-linecap="round"/>',
 jowl:'<path d="M34 71 Q50 79 66 71 Q65 89 50 89 Q35 89 34 71 Z" fill="#7a2230" stroke="#3b2f4a" stroke-width="2" stroke-linejoin="round"/><path d="M40.500 84 Q50 75 59.500 84 Q55 88 50 88 Q45 88 40.500 84 Z" fill="#ff8fa3"/><path d="M50 66 V72.500 M30 68 Q34 73.500 41 73.500 Q47 74 50 72 Q53 74 59 73.500 Q66 73.500 70 68" fill="none" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round"/>'});
 A.rocky=function(a){return d(a).replace('<g class="r-earL">',neck+'<g class="r-earL">');};
})();

/* Oprah, a black ferret */A.oprah=function(anim){
 var F='#2b2630',G='#4a4350',P='#e9e1d8';
 var ear='<circle cx="24" cy="31" r="12" fill="'+F+'" '+ST+'/><path d="M17 35 Q14 25 23 23 Q30 23 31 30 Q24 28 20 37 Z" fill="'+P+'"/>';
 var head='M15 51 Q14 22 50 21 Q86 22 85 51 Q84 62 74 69 Q66 75 62 81 Q57 88 50 88 Q43 88 38 81 Q34 75 26 69 Q16 62 15 51 Z';
 var s='<g transform="translate(50 50) scale(.92) translate(-50 -50)">'+
 '<path d="M28 70 Q24 92 27 107 H73 Q76 92 72 70 Z" fill="'+F+'" '+ST+'/><path d="M40 88 Q38 98 39 106 H61 Q62 98 60 88 Z" fill="'+G+'"/>'+
 '<g class="r-earL">'+ear+'</g>'+mirror(ear)+
 '<clipPath id="hc-oprah"><path d="'+head+'"/></clipPath><path d="'+head+'" fill="'+F+'"/>'+
 '<g clip-path="url(#hc-oprah)"><path d="M14 46 Q22 31 38 33 Q47 35 50 41 Q53 35 62 33 Q78 31 86 46 Q84 40 78 38 Q64 36 56 46 Q53 51 50 51 Q47 51 44 46 Q36 36 22 38 Q16 40 14 46 Z" fill="#6d6474"/><path d="M50 57 Q36 58 33 71 L38 92 H62 L67 71 Q64 58 50 57 Z" fill="'+P+'"/></g>'+
 '<path d="'+head+'" fill="none" '+ST+'/>'+
 [34,66].map(function(x){return '<circle cx="'+x+'" cy="52" r="6.6" fill="#0e0b12" stroke="#8a8093" stroke-width="1.6"/><circle cx="'+(x-2)+'" cy="49.600" r="2.4" fill="#fff"/>';}).join('')+
 '<path d="M43.500 64 Q50 60 56.500 64 Q55 71 50 71.500 Q45 71 43.500 64 Z" fill="#c9797f" stroke="#3b2f4a" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="47.600" cy="64.800" rx="1.8" ry="1" fill="#fff" opacity=".7"/>'+
 '<path d="M50 71.500 V75 M50 75 Q46 80.500 40.500 76.500 M50 75 Q54 80.500 59.500 76.500" fill="none" stroke="#3b2f4a" stroke-width="2.3" stroke-linecap="round"/>'+
 '<path d="M35 69 L15 65 M35 73 L17 76 M65 69 L85 65 M65 73 L83 76" stroke="#b9b0c2" stroke-width="1.7" stroke-linecap="round"/></g>';
 return svg(anim,s);};
/* Lily, from her photos: a Catahoula leopard dog, brown and tan mottled face with black patches, soft black ears, amber eyes, purple collar */
EARS.cata='M32 23 Q15 18 7 37 Q0 58 9 73 Q19 77 26 62 Q31 52 31 40 Z';
(function(){
 var m='<path d="M50 44 Q38 52 34 70 L36 98 H64 L66 70 Q62 52 50 44 Z" fill="#c39d7a"/><path d="M37.3 33.4 Q37.9 34.2 37.8 35.2 Q37.7 36.2 36.5 37.6 Q35.4 38.9 33.3 39.0 Q31.3 39.0 29.9 38.8 Q28.5 38.6 28.0 37.8 Q27.6 36.9 29.0 36.0 Q30.5 35.0 31.7 34.1 Q33.0 33.2 34.8 32.9 Q36.6 32.6 37.3 33.4Z M60.1 28.2 Q59.8 29.2 58.5 29.0 Q57.1 28.8 56.3 28.9 Q55.5 29.0 54.9 28.3 Q54.2 27.6 53.1 26.7 Q51.9 25.8 52.5 25.0 Q53.1 24.3 54.4 24.8 Q55.6 25.3 57.0 25.0 Q58.3 24.7 59.3 25.9 Q60.3 27.1 60.1 28.2Z M74.9 41.1 Q76.0 42.0 75.5 43.6 Q75.0 45.2 73.7 45.2 Q72.5 45.3 71.7 44.8 Q70.9 44.4 69.7 44.0 Q68.5 43.6 69.2 42.3 Q69.8 41.0 70.2 40.0 Q70.6 39.0 71.6 38.7 Q72.5 38.5 73.1 39.3 Q73.7 40.2 74.9 41.1Z M28.2 37.0 Q28.6 38.0 28.3 39.1 Q28.0 40.2 27.3 41.3 Q26.6 42.5 25.6 41.8 Q24.6 41.2 23.9 40.3 Q23.2 39.4 23.3 38.1 Q23.5 36.8 24.0 35.6 Q24.5 34.5 25.5 34.5 Q26.5 34.6 27.1 35.3 Q27.7 36.1 28.2 37.0Z M49.7 40.3 Q50.2 42.0 49.9 44.0 Q49.5 46.0 48.5 46.8 Q47.5 47.6 46.6 47.1 Q45.6 46.5 45.4 44.9 Q45.1 43.3 45.2 42.1 Q45.3 40.8 45.6 39.8 Q46.0 38.7 46.6 38.9 Q47.3 39.0 48.2 38.8 Q49.2 38.5 49.7 40.3Z M73.0 27.5 Q73.1 28.1 73.0 28.9 Q72.8 29.6 71.4 29.1 Q70.0 28.7 68.5 28.4 Q67.0 28.2 66.3 27.2 Q65.7 26.3 66.9 26.1 Q68.2 25.9 68.6 25.7 Q69.1 25.4 70.3 25.2 Q71.6 25.1 72.2 26.0 Q72.9 26.9 73.0 27.5Z M39.8 21.8 Q40.6 22.3 39.7 23.2 Q38.7 24.1 37.8 24.6 Q36.8 25.0 35.8 25.6 Q34.7 26.3 33.6 26.2 Q32.4 26.1 32.8 25.3 Q33.2 24.5 33.9 23.9 Q34.5 23.4 35.2 22.9 Q36.0 22.4 37.5 21.8 Q39.0 21.2 39.8 21.8Z" fill="#c08a58"/><path d="M32.6 27.5 Q33.4 29.9 30.5 29.6 Q27.6 29.3 25.7 29.3 Q23.8 29.3 22.4 27.8 Q21.0 26.4 20.5 25.0 Q20.1 23.5 19.0 20.9 Q18.0 18.3 21.1 19.4 Q24.1 20.4 26.6 20.7 Q29.1 20.9 30.4 23.0 Q31.8 25.1 32.6 27.5Z M48.4 16.8 Q47.7 18.3 48.4 19.5 Q49.0 20.6 46.5 20.9 Q44.1 21.1 42.0 21.9 Q40.0 22.6 39.5 21.5 Q39.0 20.3 38.2 19.5 Q37.4 18.7 38.8 18.0 Q40.3 17.2 41.9 16.7 Q43.5 16.3 46.3 15.8 Q49.1 15.3 48.4 16.8Z M71.3 23.0 Q71.5 24.7 69.2 25.0 Q66.8 25.3 65.0 26.1 Q63.1 26.9 61.4 25.2 Q59.6 23.4 58.2 22.3 Q56.7 21.2 56.0 19.5 Q55.3 17.8 57.8 17.7 Q60.3 17.5 62.4 18.7 Q64.6 19.9 67.9 20.6 Q71.2 21.3 71.3 23.0Z M81.1 31.1 Q81.5 33.0 81.1 34.9 Q80.8 36.8 79.9 39.2 Q78.9 41.6 77.5 40.0 Q76.0 38.4 75.2 36.7 Q74.4 35.1 74.8 33.2 Q75.2 31.4 75.8 30.1 Q76.5 28.8 77.6 27.1 Q78.8 25.5 79.8 27.4 Q80.8 29.3 81.1 31.1Z M23.7 46.1 Q24.3 47.5 23.5 48.9 Q22.7 50.4 21.7 51.3 Q20.8 52.1 19.4 52.6 Q18.1 53.0 18.0 50.7 Q17.9 48.4 18.1 46.5 Q18.3 44.6 19.1 42.7 Q19.9 40.8 20.9 41.9 Q22.0 43.1 22.5 43.9 Q23.0 44.7 23.7 46.1Z M53.3 29.0 Q53.5 31.3 52.9 33.4 Q52.2 35.5 51.1 35.4 Q50.0 35.3 49.3 34.9 Q48.7 34.4 47.7 33.7 Q46.8 32.9 46.8 30.6 Q46.8 28.2 48.1 27.8 Q49.3 27.4 50.3 25.6 Q51.3 23.9 52.2 25.3 Q53.1 26.7 53.3 29.0Z M82.4 49.7 Q82.9 51.5 82.6 52.9 Q82.4 54.3 81.6 54.7 Q80.9 55.0 80.2 54.8 Q79.6 54.6 78.3 54.6 Q77.0 54.7 77.4 52.9 Q77.8 51.1 77.7 49.5 Q77.7 47.8 78.7 48.1 Q79.8 48.4 80.8 48.2 Q81.9 48.0 82.4 49.7Z M34.1 61.7 Q34.0 62.8 32.7 62.8 Q31.5 62.9 30.4 62.4 Q29.3 62.0 27.8 61.3 Q26.3 60.7 26.8 59.8 Q27.3 58.9 27.5 58.2 Q27.7 57.5 28.6 57.1 Q29.5 56.6 31.1 57.2 Q32.8 57.8 33.5 59.2 Q34.2 60.6 34.1 61.7Z M73.3 59.9 Q73.9 60.3 74.7 61.0 Q75.6 61.7 74.0 62.5 Q72.4 63.3 71.4 63.5 Q70.5 63.7 69.6 63.9 Q68.6 64.1 68.0 63.6 Q67.5 63.2 68.3 62.3 Q69.2 61.5 69.9 60.9 Q70.6 60.2 71.7 59.8 Q72.7 59.4 73.3 59.9Z M44.6 52.5 Q44.8 53.5 44.2 54.2 Q43.5 55.0 43.0 55.7 Q42.4 56.4 41.6 56.8 Q40.8 57.1 40.5 55.6 Q40.3 54.2 40.9 52.7 Q41.5 51.1 42.2 50.0 Q42.9 48.9 43.6 49.0 Q44.3 49.0 44.4 50.3 Q44.4 51.5 44.6 52.5Z M58.0 47.5 Q58.0 48.9 58.0 49.6 Q58.0 50.3 58.0 52.0 Q58.0 53.6 57.3 53.1 Q56.6 52.7 55.9 51.8 Q55.2 50.9 55.6 49.7 Q55.9 48.4 55.8 47.0 Q55.6 45.7 56.2 45.6 Q56.8 45.5 57.4 45.8 Q58.1 46.1 58.0 47.5Z M40.1 30.5 Q39.7 31.0 39.6 31.8 Q39.4 32.5 38.6 31.8 Q37.7 31.1 37.0 30.9 Q36.2 30.7 35.8 30.0 Q35.4 29.3 35.6 28.6 Q35.9 27.9 36.7 27.9 Q37.6 27.9 38.5 28.3 Q39.3 28.6 39.9 29.3 Q40.5 30.0 40.1 30.5Z M69.2 31.7 Q69.9 31.9 69.3 32.6 Q68.8 33.2 68.4 33.8 Q68.0 34.4 67.1 34.7 Q66.1 35.1 65.3 34.8 Q64.6 34.6 64.7 33.9 Q64.9 33.3 65.0 32.7 Q65.1 32.1 66.0 31.6 Q66.9 31.1 67.7 31.3 Q68.4 31.4 69.2 31.7Z M36.0 73.5 Q36.2 74.0 35.8 74.4 Q35.4 74.8 34.9 75.2 Q34.4 75.5 33.6 75.4 Q32.9 75.4 32.8 74.8 Q32.7 74.3 32.3 73.9 Q31.9 73.5 32.3 72.9 Q32.6 72.3 33.5 72.2 Q34.4 72.2 35.1 72.5 Q35.8 72.9 36.0 73.5Z M68.0 76.1 Q67.9 76.7 67.6 77.3 Q67.4 77.8 66.6 77.8 Q65.8 77.7 65.2 77.3 Q64.6 76.9 64.0 76.3 Q63.4 75.8 64.1 75.5 Q64.8 75.2 65.1 74.6 Q65.4 74.0 66.0 74.6 Q66.6 75.1 67.3 75.3 Q68.1 75.6 68.0 76.1Z M43.8 85.6 Q44.1 86.0 43.7 86.3 Q43.3 86.7 42.9 87.1 Q42.4 87.5 41.7 87.4 Q40.9 87.2 40.4 86.8 Q39.8 86.5 39.5 85.9 Q39.3 85.4 40.2 85.2 Q41.1 85.1 41.7 85.1 Q42.2 85.2 42.8 85.2 Q43.4 85.3 43.8 85.6Z M58.8 87.9 Q59.0 88.4 58.5 88.6 Q57.9 88.8 57.5 88.8 Q57.1 88.9 56.3 89.0 Q55.6 89.1 55.3 88.6 Q55.0 88.1 55.3 87.7 Q55.5 87.3 55.8 86.9 Q56.1 86.5 56.8 86.8 Q57.4 87.1 58.1 87.2 Q58.7 87.4 58.8 87.9Z" fill="#2b2529"/>';
 var neck='<path d="M31 78 Q30 96 22 111 Q50 119 78 111 Q70 96 69 78 Z" fill="#2b2529" '+ST+'/><path d="M40 108 Q46 100 52 108 Q58 102 62 110 Q50 113 40 108 Z" fill="#9a6a44"/><path d="M29.500 91 Q50 105 70.500 91 L72 97.500 Q50 112 28 97.500 Z" fill="#b04fe0" stroke="#3b2f4a" stroke-width="2.2" stroke-linejoin="round"/>';
 var d=dog({id:'lily',fit:.86,fitY:46,fur:'#a06c42',ear:'cata',earFill:'#2f292e',muzzle:'#d3b394',mrx:14,mry:14,nose:'#1c1719',nrx:8.6,ny:66,ex:16,ey:45,er:6,eyeCol:'#5a2c12',mouth:'none',whisk:'',
 earExtra:'<path d="M10 62 Q14 70 20 64 Q16 58 10 62 Z" fill="#9a6a44"/><path d="M13 34 Q8 44 9 54" stroke="#6b6270" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
 head:'M19 41 Q19 15 50 15 Q81 15 81 41 Q81 54 72 62 Q69 72 66 84 Q60 94 50 94 Q40 94 34 84 Q31 72 28 62 Q19 54 19 41 Z',
 under:m,
 brows:'<path d="M25 37 Q32 33.500 40 36.500 M75 37 Q68 33.500 60 36.500" stroke="#d6ae84" stroke-width="3" fill="none" stroke-linecap="round"/>',
 jowl:'<path d="M50 71 V77 M50 77 Q45 84 37.500 79 M50 77 Q55 84 62.500 79" fill="none" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round"/><g fill="#2b2529"><circle cx="41" cy="73" r="1"/><circle cx="59" cy="72.500" r="1"/><circle cx="43.500" cy="76" r=".9"/><circle cx="57" cy="76" r=".9"/></g>'});
 A.lily=function(a){return d(a).replace('<g class="r-earL">',neck+'<g class="r-earL">');};
})();

/* CAMEO DOGS */
var TAN = '<path d="M30 70 L12 67 M30 75 L13 79 M70 70 L88 67 M70 75 L87 79" stroke="#8d88a0" stroke-width="2" stroke-linecap="round"/>';
A.crosby = dog({ id: 'crosby', fur: '#2d2a33', ear: 'semi', earFill: '#26222b', muzzle: '#4a4552', mrx: 15, mry: 12, nose: '#0f0e12',
  head: 'M17 52 Q15 24 50 23 Q85 24 83 52 Q83 74 66 84 Q58 90 50 90 Q42 90 34 84 Q17 74 17 52 Z',
  beard: '<path d="M32 72 Q30 88 42 93 L50 97 L58 93 Q70 88 68 72 Q60 80 50 80 Q40 80 32 72 Z" fill="#4a4552" ' + SW + '/>', brows: '<path d="M26 40 L42 43 M74 40 L58 43" stroke="#6a6475" stroke-width="3.4" stroke-linecap="round"/>', whisk: TAN });
A.mollie = dog({ id: 'mollie', fur: '#d8a766', ear: 'tipped', earFill: '#c08a48', muzzle: '#fffaf0', mrx: 16, mry: 15, fit: 0.93,
  head: 'M24 27 Q27 17 36 22 Q42 14 50 20 Q58 14 64 22 Q73 17 76 27 Q89 26 87 38 Q99 42 91 52 Q103 60 91 66 Q100 77 86 78 Q89 92 74 87 Q72 98 61 91 Q56 100 50 92 Q44 100 39 91 Q28 98 26 87 Q11 92 14 78 Q0 77 9 66 Q-3 60 9 52 Q1 42 13 38 Q11 26 24 27 Z',
  marks: '<path d="M44 18 Q50 40 47 64 L53 64 Q50 40 56 18Z" fill="#fffaf0"/><ellipse cx="14" cy="70" rx="16" ry="18" fill="#e9c389"/><ellipse cx="86" cy="70" rx="16" ry="18" fill="#e9c389"/><path d="M12 54 q6 3 10 2 M10 66 q8 4 14 2 M16 80 q7 2 12 -2 M88 54 q-6 3 -10 2 M90 66 q-8 4 -14 2 M84 80 q-7 2 -12 -2 M36 26 l3 7 M62 26 l-3 7 M42 88 l2 -7 M58 88 l-2 -7" stroke="#a9773c" stroke-width="2.4" stroke-linecap="round" fill="none"/>',
  earExtra: '<path d="M18 14 l5 9 M24 9 l2 11 M31 12 l-1 9" stroke="#f2d9ae" stroke-width="2.6" stroke-linecap="round"/>', ex: 20, ey: 47, whisk: TAN });
A.bear = dog({ id: 'bear', fur: '#26222b', ear: 'drop', earFill: '#26222b', muzzle: '#b9753b', mrx: 19, mry: 14, nose: '#0f0e12',
  head: 'M8 50 Q8 18 50 18 Q92 18 92 50 Q92 75 72 87 Q60 93 50 93 Q40 93 28 87 Q8 75 8 50 Z',
  marks: '<ellipse cx="25" cy="70" rx="12" ry="10" fill="#b9753b"/><ellipse cx="75" cy="70" rx="12" ry="10" fill="#b9753b"/>', brows: browDots('#b9753b'), whisk: TAN });
A.stanley = dog({ id: 'stanley', fur: '#c89a58', ear: 'rose', earFill: '#a8772f', muzzle: '#f1dcb2', mrx: 22, mry: 15, nrx: 9.5, er: 4.8,
  head: 'M13 44 Q13 20 34 20 L66 20 Q87 20 87 44 Q91 68 78 82 Q66 92 50 92 Q34 92 22 82 Q9 68 13 44 Z',
  marks: '<path d="M45 20 L47 44 L53 44 L55 20Z" fill="#fffaf0"/>',
  wrinkles: '<path d="M31 29 Q37 32 42 30 M69 29 Q63 32 58 30 M20 66 Q23 74 30 77 M80 66 Q77 74 70 77" stroke="#8a5a28" stroke-width="2.4" stroke-linecap="round" fill="none"/>', whisk: W_WHITE, brows: browDots('#a06a30') });
A.waylon = dog({ id: 'waylon', fur: '#2b2830', ear: 'drop', earFill: '#222028', muzzle: '#3a3640', mrx: 18, mry: 14, nose: '#0f0e12', eyeCol: '#5a3a1e',
  head: 'M10 50 Q10 19 50 19 Q90 19 90 50 Q90 75 70 86 Q60 92 50 92 Q40 92 30 86 Q10 75 10 50 Z',
  brows: '<ellipse cx="34" cy="38" rx="4.4" ry="3.2" fill="#b9753b"/><ellipse cx="66" cy="38" rx="4.4" ry="3.2" fill="#b9753b"/>', marks: '<ellipse cx="50" cy="76" rx="14" ry="10" fill="#8a5230" opacity=".6"/>', whisk: TAN });
A.victor = dog({ id: 'victor', fit: 0.93, fitY: 40, fur: '#d2a468', ear: 'flop', earFill: '#b98a4a', muzzle: '#4c4048', mrx: 13, mry: 17, nose: '#0f0e12', nrx: 7.5, ny: 63, ex: 11, ey: 41, er: 4.6,
  head: 'M27 36 Q27 11 50 11 Q73 11 73 36 Q73 50 68 58 Q66 70 68 84 Q66 101 50 101 Q34 101 32 84 Q34 70 32 58 Q27 50 27 36 Z',
  marks: '<ellipse cx="50" cy="84" rx="20" ry="20" fill="#4c4048"/><path d="M33 58 Q37 66 34 74 M67 58 Q63 66 66 74" stroke="#a87a42" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
  brows: '<path d="M33 33 L44 33 M67 33 L56 33" stroke="#8a5f30" stroke-width="2.6" stroke-linecap="round"/>', whisk: '' });
A.annie = dog({ id: 'annie', fur: '#d9ad6e', ear: 'rose', earFill: '#b98648', muzzle: '#5e3f2c', mrx: 23, mry: 17, nrx: 10, ny: 63, er: 4.6, ey: 47,
  head: 'M13 50 Q13 19 50 19 Q87 19 87 50 Q89 68 80 80 Q68 92 50 92 Q32 92 20 80 Q11 68 13 50 Z',
  wrinkles: '<path d="M32 28 Q50 34 68 28 M37 35 Q50 39 63 35" stroke="#9b6e32" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M24 40 Q33 36 42 41 M76 40 Q67 36 58 41" stroke="#9b6e32" stroke-width="2.4" fill="none" stroke-linecap="round"/>', extra: '<path d="M50 67 L50 73 M50 73 Q44 80 37 75 M50 73 Q56 80 63 75" fill="none" stroke="#1d120c" stroke-width="2.4" stroke-linecap="round"/>', whisk: TAN });
A.bernard = dog({ id: 'bernard', fur: '#fbf8f2', ear: 'fold', earFill: '#ece5d8', muzzle: '#fffdfa', mrx: 20, mry: 15, nose: '#2a1d17', nrx: 9, er: 6.4, ey: 46, eyeCol: '#3a2416', mouth: 'none',
  head: 'M17 46 Q17 18 50 18 Q83 18 83 46 Q83 60 77 69 Q82 79 77 87 Q70 94 61 89 Q56 93 50 93 Q44 93 39 89 Q30 94 23 87 Q18 79 23 69 Q17 60 17 46 Z',
  marks: '<ellipse cx="34" cy="46" rx="10.5" ry="10.5" fill="#fff" stroke="#c9c0b2" stroke-width="1.6"/><ellipse cx="66" cy="46" rx="10.5" ry="10.5" fill="#fff" stroke="#c9c0b2" stroke-width="1.6"/>',
  wrinkles: '<path d="M60 58 Q73 59 72 70 Q65 74 58 66 Z" fill="#b07a4a"/>',
  brows: '<path d="M25 32 Q33 26 42 32 M75 32 Q67 26 58 32" stroke="#a99f92" stroke-width="2.6" fill="none" stroke-linecap="round"/>', jowl: '<path d="M43 82 C46.5 80.5 49 78 50 74.6 C51 78 53.5 80.5 57 82 Q57.6 92 50 92 Q42.4 92 43 82 Z" fill="#ff8fa3" stroke="#3b2f4a" stroke-width="1.6" stroke-linejoin="round"/><path d="M50 67 L50 75 C48 82 40 86 33 83 C28 81 26 76 27 72 M50 75 C52 82 60 86 67 83 C72 81 74 76 73 72" fill="none" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round"/><g fill="#a99f92"><circle cx="36" cy="73" r="1"/><circle cx="39" cy="77" r="1"/><circle cx="34" cy="78" r="1"/><circle cx="64" cy="73" r="1"/><circle cx="61" cy="77" r="1"/><circle cx="66" cy="78" r="1"/></g>', whisk: '' });
A.flippy = dog({ id: 'flippy', fur: '#2b2830', ear: 'rose', earFill: '#222028', muzzle: '#4a4552', mrx: 19, mry: 14, nose: '#0f0e12', tongue: true, eyeCol: '#5a3a1e',
  head: 'M9 52 Q9 20 50 20 Q91 20 91 52 Q91 76 70 87 Q60 92 50 92 Q40 92 30 87 Q9 76 9 52 Z', whisk: TAN });
A.duke = dog({ id: 'duke', fur: '#2f2c34', ear: 'drop', earFill: '#26222b', muzzle: '#44404b', mrx: 17, mry: 14, nose: '#0f0e12', eyeCol: '#5a3a1e',
  head: 'M13 50 Q13 20 50 20 Q87 20 87 50 Q87 74 68 86 Q59 92 50 92 Q41 92 32 86 Q13 74 13 50 Z', whisk: TAN });
A.ada = dog({ id: 'ada', fur: '#d9b583', ear: 'rose', earFill: '#3a3640', muzzle: '#4a4552', mrx: 15, mry: 12, nose: '#0f0e12', nrx: 8, ex: 17, ey: 49, er: 5.8,
  head: 'M11 52 Q11 20 50 20 Q89 20 89 52 Q89 76 69 86 Q59 91 50 91 Q41 91 31 86 Q11 76 11 52 Z',
  wrinkles: '<path d="M38 30 Q50 36 62 30 M40 36 Q50 41 60 36" stroke="#9b7440" stroke-width="2.2" fill="none" stroke-linecap="round"/>', whisk: '' });

/* NEW FOR v12 */
var GREY = '<path d="M30 70 L12 67 M30 75 L13 79 M70 70 L88 67 M70 75 L87 79" stroke="#b9b4c6" stroke-width="2" stroke-linecap="round"/>';
A.chaz = dog({ id: 'chaz', fur: '#35313c', ear: 'drop', earFill: '#2a2730', muzzle: '#b9b6c2', mrx: 19, mry: 15, nose: '#1a171f', eyeCol: '#4a3220', er: 4.8, ey: 50,
  marks: '<ellipse cx="34" cy="42" rx="10" ry="4" fill="#a9a5b4" opacity=".7"/><ellipse cx="66" cy="42" rx="10" ry="4" fill="#a9a5b4" opacity=".7"/>',
  brows: '<path d="M25 43 Q34 37 43 45 M75 43 Q66 37 57 45" stroke="#d8d5de" stroke-width="3" fill="none" stroke-linecap="round"/>', whisk: GREY });
A.rufus = dog({ id: 'rufus', fur: '#d6a462', ear: 'drop', earFill: '#a9713a', muzzle: '#eccf9c', mrx: 19, mry: 14, tongue: true,
  earExtra: '<path d="M22 66 Q4 92 16 94 Q28 92 27 66 Z" fill="#a9713a" ' + ST + '/>',
  wrinkles: '<path d="M32 27 Q50 34 68 27 M34 33 Q50 39 66 33 M22 62 Q25 72 34 75 M78 62 Q75 72 66 75" stroke="#8a5a28" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
  jowl: '<path d="M26 78 Q22 93 38 90 Q42 84 38 79 Z" fill="#eccf9c" ' + SW + '/><path d="M74 78 Q78 93 62 90 Q58 84 62 79 Z" fill="#eccf9c" ' + SW + '/>', whisk: TAN });
A.petey = dog({ id: 'petey', fur: '#b86f34', ear: 'drop', earFill: '#7a3f1c', muzzle: '#fffaf0', mrx: 16, mry: 13, ex: 16, er: 4.6,
  head: 'M17 50 Q17 21 50 21 Q83 21 83 50 Q83 73 66 84 Q58 90 50 90 Q42 90 34 84 Q17 73 17 50 Z',
  marks: '<path d="M44 20 Q50 40 46 66 L54 66 Q50 40 56 20Z" fill="#fffaf0"/><path d="M17 26 Q34 16 44 24 Q34 38 17 40Z M83 26 Q66 16 56 24 Q66 38 83 40Z" fill="#2e2a33"/>',
  brows: '<path d="M25 37 L43 46 M75 37 L57 46" stroke="#2a1d17" stroke-width="4" stroke-linecap="round"/>', tongue: true, whisk: W_INK });
A.archie = dog({ id: 'archie', fur: '#2d2a33', ear: 'drop', earFill: '#17161b', muzzle: '#4f4b57', mrx: 13, mry: 16, ny: 63, nose: '#0f0e12', nrx: 7.5, eyeCol: '#5a3a1e', mouth: 'none',
  head: 'M13 26 Q14 20 24 20 L76 20 Q86 20 87 26 L88 56 Q86 70 72 76 Q68 92 50 92 Q32 92 28 76 Q14 70 12 56 Z',
  wrinkles: '<path d="M37 28 Q50 33 63 28" stroke="#5a5563" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
  brows: browDots('#4a4552'), extra: '<path d="M50 68 L50 76 M50 76 Q45 82 40 78 M50 76 Q55 82 60 78" fill="none" stroke="#17141c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', whisk: '<path d="M32 70 L14 67 M32 75 L15 79 M68 70 L86 67 M68 75 L85 79" stroke="#8d88a0" stroke-width="2" stroke-linecap="round"/>' });
A.meathead = dog({ id: 'meathead', fur: '#2d2a33', ear: 'drop', earFill: '#17161b', muzzle: '#4f4b57', mrx: 13, mry: 16, ny: 63, nose: '#0f0e12', nrx: 7.5, eyeCol: '#5a3a1e', mouth: 'none',
  head: 'M14 30 Q16 20 30 20 L70 20 Q84 20 86 30 L87 56 Q85 70 71 76 Q68 92 50 92 Q32 92 29 76 Q15 70 13 56 Z',
  marks: '<path d="M46 20 Q50 34 54 20Z" fill="#fffdfa"/>',
  brows: '<path d="M26 38 Q34 30 43 37 M74 38 Q66 30 57 37" stroke="#8d88a0" stroke-width="3.4" fill="none" stroke-linecap="round"/>',
  extra: '<path d="M41 73 Q50 75 59 73 Q58 87 50 87 Q42 87 41 73 Z" fill="#7a2230" stroke="#3b2f4a" stroke-width="1.8"/><path d="M45 82 Q50 96 55 82 Q50 79 45 82 Z" fill="#ff8fa3" stroke="#3b2f4a" stroke-width="1.8"/><path d="M50 68 L50 73" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round"/>', whisk: '<path d="M32 70 L14 67 M32 75 L15 79 M68 70 L86 67 M68 75 L85 79" stroke="#8d88a0" stroke-width="2" stroke-linecap="round"/>' });
A.carlton = dog({ id: 'carlton', fur: '#e4dccb', ear: 'erect', earFill: '#b9ae98', earInner: 'M23 38 L22 14 L40 26 Z', earInnerFill: '#e8b8b4', muzzle: '#f4efe4', mrx: 13, mry: 19, ny: 66, ex: 14, ey: 46, er: 5, eyeCol: '#4a3220', tongue: true, mouth: 'none',
  head: 'M17 44 Q18 20 50 20 Q82 20 83 44 L90 58 L80 58 L85 68 L74 67 Q68 74 66 80 Q62 95 50 95 Q38 95 34 80 Q32 74 26 67 L15 68 L20 58 L10 58 Z',
  marks: '<path d="M32 20 Q50 38 68 20 Z" fill="#cfc4ad"/><ellipse cx="33" cy="46" rx="11" ry="8" fill="#cfc4ad"/><ellipse cx="67" cy="46" rx="11" ry="8" fill="#cfc4ad"/><path d="M45 34 L44 66 L56 66 L55 34 Z" fill="#d8cfbb"/>',
  brows: '<path d="M28 39 Q34 36 42 37 M72 39 Q66 36 58 37" stroke="#8a7f68" stroke-width="2.8" fill="none" stroke-linecap="round"/>', extra: '<path d="M50 71 L50 77 M50 77 Q45 83 40 79 M50 77 Q55 83 60 79" fill="none" stroke="#3b2f4a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', whisk: '' });
function rooster(o) {
  var s = (o.back || '') +
    '<path d="M28 100 Q26 72 36 62 L64 62 Q74 72 72 100 Z" fill="' + o.fur + '" ' + ST + '/>' +
    '<path d="M38 84 Q44 90 50 84 Q56 90 62 84" stroke="rgba(59,47,74,.35)" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="50" cy="48" r="29" fill="' + o.head + '" ' + ST + '/>' + (o.top || '');
  [37, 63].forEach(function (x) { s += '<circle cx="' + x + '" cy="45" r="7" fill="#ffd34d" ' + SW + '/>' + eyeDog(x, 45, 4); });
  s += '<path d="M37 36 L46 ' + o.brow + ' M63 36 L54 ' + o.brow + '" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>';
  s += '<path d="M40 56 Q50 50 60 56 L50 74 Z" fill="#f2a93b" ' + ST + '/><path d="M42 58 L58 58" stroke="' + ink + '" stroke-width="1.6"/>';
  s += '<path d="M43 68 Q36 86 45 87 Q50 86 49 74 Z M57 68 Q64 86 55 87 Q50 86 51 74 Z" fill="' + (o.wattle || '#d6342c') + '" ' + SW + '/>';
  return function (anim) { return svg(anim, s); };
}
A.dorothy = rooster({ fur: '#f7f4ec', head: '#fffdfa', brow: 38,
  top: '<path d="M32 26 Q26 8 39 13 Q40 -2 50 9 Q60 -2 61 13 Q74 8 68 26 Q50 16 32 26 Z" fill="#d6342c" ' + ST + '/>' });
/* Randy: a white face thick with dark red speckles, and everything red on him a deep barn red */
A.randy = rooster({ fur: '#5a1a1c', wattle: '#a01f1f', head: '#fffaf2', brow: 37,
  back: '<path d="M26 36 Q6 56 10 86 Q18 76 20 82 Q24 70 30 72 Q28 56 34 44 Z M74 36 Q94 56 90 86 Q82 76 80 82 Q76 70 70 72 Q72 56 66 44 Z" fill="#8a1a1a" ' + ST + '/>',
  top: '<g fill="#8f2020">' + [[25,50,2],[28,53,1.3],[29.5,63.5,1.2],[36,57.5,1.5],[35,69,1.3],[41,68,1.3],[36,62,1.2],[41,73.5,1.5],[46,45,1.3],[54,44,1.4],[47,51,1.2],[53,51.5,1.1],[50,36,1.3],[38,34,1.2],[62,34,1.2],[33,36,1.3],[67,36,1.3],[72,53,1.3],[70.5,63.5,1.2],[64,57.5,1.5],[65,69,1.3],[59,68,1.3],[64,62,1.2],[59,73.5,1.5],[24,57,1.4],[76,57,1.4],[29,57,2.4],[26,63,1.6],[33,60,1.7],[32,67,2.3],[38,64,1.6],[38,71,2],[29,44,1.7],[24,44,1.4],[45,73,1.4],[50,41,1.8],[46,36,1.7],[54,35,1.5],[50,48,1.5],[34,54.5,1.3],[75,50,2],[71,57,2.4],[74,63,1.6],[67,60,1.7],[68,67,2.3],[62,64,1.6],[62,71,2],[71,44,1.7],[76,44,1.4],[55,73,1.4],[66,54.5,1.3],[50,31,1.8],[42,31,1.6],[59,31,1.7],[28,38,1.6],[72,38,1.6]].map(function (q) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="' + q[2] * .8 + '"/>'; }).join('') + '</g>' +
    '<path d="M22 40 Q20 14 50 15 Q80 14 78 40 Q70 26 60 27 Q56 33 46 25 Q36 33 22 40 Z" fill="#8a1a1a" ' + ST + '/>' });

/* Pug mouth fix: use dog default; Ruedoku crossovers */

/* Cunty: black and white tuxedo with a white blaze and a permanent scowl. Board icon only. */
function cuntySvg(anim) {
  var ink = '#241f2e', blk = '#2c2836', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx, s) {
    return '<g class="r-eye"><ellipse cx="' + cx + '" cy="55" rx="8.6" ry="8.2" fill="#cfe070" ' + sw + '/><ellipse cx="' + cx + '" cy="56.5" rx="4.4" ry="5.6" fill="#14121a"/>' +
      '<circle cx="' + (cx - 1.8) + '" cy="54" r="1.7" fill="#fff"/>' +
      '<path d="M' + (cx - 10.5) + ' ' + (s > 0 ? 45 : 52) + ' L' + (cx + 10.5) + ' ' + (s > 0 ? 52 : 45) + ' L' + (cx + 10.5) + ' ' + (s > 0 ? 47 : 40) + ' L' + (cx - 10.5) + ' ' + (s > 0 ? 40 : 47) + ' Z" fill="' + blk + '"/>' +
      '<path d="M' + (cx - 10.5) + ' ' + (s > 0 ? 45 : 52) + ' L' + (cx + 10.5) + ' ' + (s > 0 ? 52 : 45) + '" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="12,48 16,8 44,28" fill="' + blk + '" ' + st + '/><polygon points="20,38 22,19 35,29" fill="#c77a93"/></g>' +
    '<g class="r-earR"><polygon points="88,48 84,8 56,28" fill="' + blk + '" ' + st + '/><polygon points="80,38 78,19 65,29" fill="#c77a93"/></g>' +
    '<ellipse cx="50" cy="56" rx="39" ry="33" fill="#fffdfa" ' + st + '/>' +
    '<path d="M11 54 Q9 24 32 23 L42 22 Q50 30 58 22 L68 23 Q91 24 89 54 Q86 42 74 38 Q64 36 58 40 L50 46 L42 40 Q36 36 26 38 Q14 42 11 54 Z" fill="' + blk + '"/>' +
    '<path d="M41 23 Q50 34 59 23 Q56 40 52 54 L48 54 Q44 40 41 23 Z" fill="#fffdfa"/>' +
    '<ellipse cx="50" cy="56" rx="39" ry="33" fill="none" ' + st + '/>' +
    eye(34, 1) + eye(66, -1) +
    '<polygon points="45.5,66 54.5,66 50,71" fill="#f29bb0" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M42 79 Q50 71 58 79" fill="none" stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M24 68 L6 64 M24 73 L7 76 M76 68 L94 64 M76 73 L93 76" stroke="#8d88a0" stroke-width="2" stroke-linecap="round"/>' +
    '</g></svg>';
}
/* Tiddies: a black cat with a sculpted face, slim chin and very big eyes. Board icon only. */
function tiddiesSvg(anim) {
  var ink = '#241f2e', fur = '#33303f', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) {
    return '<g class="r-eye"><circle cx="' + cx + '" cy="52" r="11.6" fill="#e6c25a" ' + sw + '/><circle cx="' + cx + '" cy="52.5" r="7.2" fill="#14121a"/>' +
      '<circle cx="' + (cx - 3.4) + '" cy="48.2" r="3.2" fill="#fff"/><circle cx="' + (cx + 3.4) + '" cy="56.6" r="1.6" fill="#fff"/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" style="overflow:visible" aria-hidden="true"><g class="r-head"><g transform="translate(50 50) scale(1.15) translate(-50 -48.5)">' +
    '<g class="r-earL"><polygon points="20,52 15,17 44,29" fill="' + fur + '" ' + st + '/><polygon points="25,44 22,25 37,32" fill="#c77a93"/></g>' +
    '<g class="r-earR"><polygon points="80,52 85,17 56,29" fill="' + fur + '" ' + st + '/><polygon points="75,44 78,25 63,32" fill="#c77a93"/></g>' +
    '<path d="M20 54 Q20 27 50 26 Q80 27 80 54 Q79 70 65 83 Q58 93 50 94 Q42 93 35 83 Q21 70 20 54 Z" fill="' + fur + '" ' + st + '/>' +
    '<path d="M31 37 Q38 32 46 32 M69 37 Q62 32 54 32" fill="none" stroke="#5c5772" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
    eye(37) + eye(63) +
    '<polygon points="46.5,68 53.5,68 50,72 " fill="#e08aa5" stroke="' + ink + '" stroke-width="1.3" stroke-linejoin="round"/>' +
    '<path d="M50 72 Q47 77 42.5 75 M50 72 Q53 77 57.5 75" fill="none" stroke="#8a84a0" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M28 68 L9 64 M29 73 L10 77 M72 68 L91 64 M71 73 L90 77" stroke="#8a84a0" stroke-width="2" stroke-linecap="round"/>' +
    '</g></g></svg>';
}
/* Crosby's buddy */
A.thor = dog({ id: 'thor', fit: 0.93, fitY: 40, fur: '#fbf9f4', ear: 'flop', earFill: '#e9e3d8', muzzle: '#fffdfa', mrx: 16, mry: 15, nose: '#3a3038', nrx: 9, ny: 62, ex: 13, ey: 40, er: 5, eyeCol: '#4a3220', mouth: 'none',
  head: 'M23 36 Q23 10 50 10 Q77 10 77 36 Q77 48 73 56 Q84 66 83 82 Q81 99 68 98 Q60 97 57 91 Q53 95 50 95 Q47 95 43 91 Q40 97 32 98 Q19 99 17 82 Q16 66 27 56 Q23 48 23 36 Z',
  marks: '<path d="M24 74 Q22 90 32 95 M76 74 Q78 90 68 95" stroke="#d9d0c4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 21 Q50 26 66 21" stroke="#ddd5c9" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
  wrinkles: '<ellipse cx="37" cy="51" rx="6" ry="2.6" fill="#f2d3cf"/><ellipse cx="63" cy="51" rx="6" ry="2.6" fill="#f2d3cf"/>',
  brows: '<path d="M30 33 Q36 29 43 33 M70 33 Q64 29 57 33" stroke="#b3a898" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
  jowl: '<path d="M42 84.6 C46 83 49 79.6 50 74.6 C51 79.6 54 83 58 84.6 Q58.4 96.5 50 96.5 Q41.6 96.5 42 84.6 Z" fill="#ff8fa3" stroke-linejoin="round" ' + SW + '/><path d="M50 67 L50 75 C48 84 40 89 32 86 C27 84 24 79 25 73 M50 75 C52 84 60 89 68 86 C73 84 76 79 75 73" fill="none" stroke="#3b2f4a" stroke-width="2.6" stroke-linecap="round"/><g fill="#b3a898"><circle cx="36" cy="76" r="1.3"/><circle cx="41" cy="79" r="1.3"/><circle cx="64" cy="76" r="1.3"/><circle cx="59" cy="79" r="1.3"/></g>', whisk: '' });
/* the A to H litter, from their photo: mostly cream with floppy tan ears, one brown and white, one black, tan and white.
   Nobody remembers for certain which name goes with which coat. */
EARS.pupflap = 'M36 27 Q22 14 8 22 Q-3 32 1 53 Q6 60 13 54 Q20 42 33 37 Z';
function pup(o) {
  return dog({ id: 'pup' + o.n, fur: o.fur || '#fdf4e6', ear: 'pupflap', earFill: o.ear || '#e6b88c', muzzle: '#fffdf8', mrx: 14, mry: 10.5, ny: 65, nrx: 6.4, nose: o.nose || '#3a2622', ex: 17, ey: 53, er: 7, eyeCol: '#2b1a14', mouth: o.open ? 'open' : '',
    head: 'M14 54 Q14 24 50 24 Q86 24 86 54 Q86 72 70 82 Q60 88 50 88 Q40 88 30 82 Q14 72 14 54 Z', marks: o.marks || '',
    wrinkles: '<ellipse cx="22" cy="66" rx="5.4" ry="3.4" fill="#ffb3c8" opacity=".7"/><ellipse cx="78" cy="66" rx="5.4" ry="3.4" fill="#ffb3c8" opacity=".7"/>', brows: o.brows, whisk: '' });
}
/* two colored sides with a white blaze between them */
function sides(col) { return '<path d="M8 18 H45 Q46 40 41 54 Q33 68 20 70 L8 66 Z M92 18 H55 Q54 40 59 54 Q67 68 80 70 L92 66 Z" fill="' + col + '"/>'; }
var TANEYE = '<ellipse cx="32" cy="51" rx="14" ry="14" fill="#efcba3"/>';
/* id: the drawing id, where it differs from the name. Two names were put right later and the old ids name saved album spots. */
var PUPS = [
  { n: 'Adelaide' },
  { n: 'Boston', ear: '#2c2730', marks: sides('#37313b') + '<ellipse cx="22" cy="68" rx="11" ry="9" fill="#d9a066"/><ellipse cx="78" cy="68" rx="11" ry="9" fill="#d9a066"/>', brows: '<ellipse cx="33" cy="40" rx="4" ry="2.8" fill="#d9a066"/><ellipse cx="67" cy="40" rx="4" ry="2.8" fill="#d9a066"/>', open: true },
  { n: 'Colorado', id: 'cheyenne', ear: '#7d4a28', marks: sides('#b9763f') },
  { n: 'Dakota', ear: '#dba673', marks: TANEYE },
  { n: 'Fargo', ear: '#efcfae', nose: '#c9808a' },
  { n: 'Georgia', ear: '#dba673', marks: '<path d="M14 40 Q28 20 46 24 Q42 40 28 42 Q20 44 14 52 Z" fill="#e6b88c"/>', open: true },
  { n: 'Houston', ear: '#d29a63', marks: '<ellipse cx="50" cy="30" rx="13" ry="8" fill="#efcba3"/>' },
  { n: 'Indy', id: 'easton', marks: '<g transform="translate(100 0) scale(-1 1)">' + TANEYE + '</g>', open: true }
];
PUPS.forEach(function (p) { A['pup' + (p.id || p.n.toLowerCase())] = pup(p); });
A.puppies = function (anim) {
  return '<svg viewBox="0 0 400 268" style="overflow:visible" aria-hidden="true">' + PUPS.map(function (p, i) {
    var x = (i % 4) * 100 + 5, y = i < 4 ? 0 : 134;
    return A['pup' + (p.id || p.n.toLowerCase())](anim).replace('<svg', '<svg x="' + x + '" y="' + y + '" width="90" height="90"') + '<text x="' + (x + 45) + '" y="' + (y + 108) + '" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-weight="800" font-size="17" fill="currentColor">' + p.n + '</text>';
  }).join('') + '</svg>';
};

/* the two hosts together, for notes and special days. With Gene's setting on Original (original.js) he is between them. */
var THREE = !!(window.CONFIG && window.CONFIG.original);
function group(hat) {
  var who = THREE ? [['tiddies', 0, 34, 88], ['geneyell', 74, 22, 112], ['cunty', 172, 34, 88]] : [['tiddies', 14, 24, 110], ['cunty', 136, 24, 110]];
  return function (anim) {
    return '<svg viewBox="0 0 260 136" style="overflow:visible" aria-hidden="true">' + who.map(function (w, i) {
      return window.CRITTERS.art[w[0]](anim).replace('<svg', '<svg x="' + w[1] + '" y="' + w[2] + '" width="' + w[3] + '" height="' + w[3] + '"').replace(/<\/g><\/svg>$/, (hat ? hat(i) : '') + '</g></svg>');
    }).join('') + '</svg>';
  };
}
var HATS = ['translate(50 21) rotate(-6)', 'translate(50 21) rotate(7)'];
if (THREE) HATS.splice(1, 0, 'translate(50 17) rotate(4) scale(1.08)');
function santa(i) {
  return '<g transform="' + HATS[i] + '"><path d="M-21 2 Q-17 -24 6 -27 Q26 -28 31 -8 Q22 -17 14 -14 Q20 -6 21 2 Z" fill="#d6304a" ' + ST + '/><circle cx="31" cy="-5" r="6.4" fill="#fffdfa" ' + SW + '/>' +
    '<rect x="-26" y="-2" width="52" height="11" rx="5.5" fill="#fffdfa" ' + ST + '/></g>';
}
function cone(i) {
  var k = THREE || !i ? i : 2, c = ['#58c9ff', '#ffd84d', '#ff7eb6'][k], d = ['#ffd84d', '#ff5fa2', '#3ddbc0'][k];
  return '<g transform="' + HATS[i] + '"><path d="M-16 5 L0 -31 L16 5 Q0 11 -16 5 Z" fill="' + c + '" ' + ST + '/><circle cx="-4" cy="-2" r="3" fill="' + d + '"/><circle cx="5" cy="1" r="3" fill="' + d + '"/><circle cx="1" cy="-12" r="2.6" fill="' + d + '"/><circle cx="0" cy="-32" r="5" fill="' + d + '" ' + SW + '/></g>';
}
/* every foster on one picture, for level 200 */
A.reunion = function (anim) {
  var who = 'Abby Ada Annie Archie Bear Bernard Carlton Chaz Crosby Duke Flippy Lily Mabel Maggie Mavis Meathead Mollie Mona Oprah Patrick Petey Rocky Rufus Sophie Stanley Thor Toby Victor Waylon'.split(' '), rows = [5, 6, 6, 6, 6], ids = { Abby: 'maggie', Maggie: 'maggiemom', Mabel: 'mabelbeagle', Mavis: 'mabel' }, k = 0, h = '';
  rows.forEach(function (n, r) { for (var i = 0; i < n; i++, k++) {
    var x = 210 - n * 34 + i * 68 + 5, y = r * 82;
    h += A[ids[who[k]] || who[k].toLowerCase()](anim && k % 5 === 0).replace('<svg', '<svg x="' + x + '" y="' + y + '" width="58" height="58"') + '<text x="' + (x + 29) + '" y="' + (y + 74) + '" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-weight="800" font-size="11.5" fill="currentColor">' + who[k] + '</text>';
  } });
  return '<svg viewBox="0 0 420 408" style="overflow:visible" aria-hidden="true">' + h + '</svg>';
};
A.trio = group(null); A.xmastrio = group(santa); A.partytrio = group(cone);

/* ---------- Petamours: drawn for Ruedoku, visiting here ---------- */
function rueSvg(anim) {
  var ink = '#3b2f4a', fur = '#fffdfa', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var star = function (x, y, s) { return '<path class="r-star" d="M' + x + ' ' + (y - 6 * s) + ' l' + 1.8 * s + ' ' + 4.2 * s + ' ' + 4.2 * s + ' ' + 1.8 * s + ' -' + 4.2 * s + ' ' + 1.8 * s + ' -' + 1.8 * s + ' ' + 4.2 * s + ' -' + 1.8 * s + ' -' + 4.2 * s + ' -' + 4.2 * s + ' -' + 1.8 * s + ' ' + 4.2 * s + ' -' + 1.8 * s + 'z" fill="#ffd84d" stroke="' + ink + '" stroke-width="1.2" stroke-linejoin="round"/>'; };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true">' +
    '<g class="r-head">' +
    '<g class="r-earL"><polygon points="22,40 18,5 47,26" fill="' + fur + '" ' + st + '/><polygon points="27,33 24,16 38,26" fill="#ffbfd0"/></g>' +
    '<g class="r-earR"><polygon points="78,40 82,5 53,26" fill="' + fur + '" ' + st + '/><polygon points="73,33 76,16 62,26" fill="#ffbfd0"/></g>' +
    '<path d="M14 52 Q14 24 50 22 Q86 24 86 52 Q86 65 70 77 Q60 88 50 88 Q40 88 30 77 Q14 65 14 52 Z" fill="' + fur + '" ' + st + '/>' +
    '<ellipse cx="24" cy="64" rx="6" ry="4" fill="#ff8fb0" opacity=".55"/><ellipse cx="76" cy="64" rx="6" ry="4" fill="#ff8fb0" opacity=".55"/>' +
    '<g class="r-eye"><ellipse cx="35" cy="52" rx="8.8" ry="9.8" fill="#cfd8e6" ' + sw + '/><g class="r-pupil"><ellipse cx="38" cy="53" rx="4.4" ry="5.2" fill="#6e7488"/></g><ellipse cx="32.5" cy="48.5" rx="3.4" ry="2.1" fill="#fff" opacity=".8"/></g>' +
    '<g class="r-eye"><ellipse cx="65" cy="52" rx="8.8" ry="9.8" fill="#e3e88e" ' + sw + '/><g class="r-pupil"><ellipse cx="59.6" cy="54" rx="3.2" ry="6.4" fill="#1d1d22"/></g><circle cx="59.2" cy="50.6" r="1.7" fill="#fff"/></g>' +
    '<polygon points="45.5,65 54.5,65 50,70.5" fill="#ff9db3" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M50 70.5 Q45 77 38 73 M50 70.5 Q55 77 62 73" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M24 65 L6 61 M24 70 L7 73 M76 65 L94 61 M76 70 L93 73" stroke="' + ink + '" stroke-width="2" stroke-linecap="round"/>' +
    '<rect x="40" y="87" width="20" height="8" rx="3" fill="#f6b8cc" ' + sw + '/>' +
    '<circle cx="40" cy="88" r="3.4" fill="#f6b8cc" ' + sw + '/><circle cx="40" cy="94" r="3.4" fill="#f6b8cc" ' + sw + '/>' +
    '<circle cx="60" cy="88" r="3.4" fill="#f6b8cc" ' + sw + '/><circle cx="60" cy="94" r="3.4" fill="#f6b8cc" ' + sw + '/>' +
    '</g>' + (anim ? star(90, 14, 1.2) + star(8, 24, .9) : '') + '</svg>';
}
function pipSvg(anim) {
  var ink = '#3b2f4a', fur = '#a39a85', dark = '#52493c', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) {
    return '<g class="r-eye"><ellipse cx="' + cx + '" cy="54" rx="8.6" ry="8.6" fill="#e8d36a" ' + sw + '/><ellipse cx="' + cx + '" cy="55" rx="3" ry="6.2" fill="#1d1d22"/>' +
      '<circle cx="' + (cx - 2) + '" cy="52" r="1.6" fill="#fff"/>' +
      '<path d="M' + (cx - 9.6) + ' 54 A9.6 9.6 0 0 1 ' + (cx + 9.6) + ' 54 Z" fill="' + fur + '" ' + sw + '/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="23,42 19,7 46,27" fill="' + fur + '" ' + st + '/><polygon points="28,35 25,18 38,27" fill="#e9a3b1"/></g>' +
    '<g class="r-earR"><polygon points="77,42 81,7 54,27" fill="' + fur + '" ' + st + '/><polygon points="72,35 75,18 62,27" fill="#e9a3b1"/></g>' +
    '<path d="M17 54 Q17 23 50 22 Q83 23 83 54 Q82 68 67 80 Q58 91 50 91 Q42 91 33 80 Q18 68 17 54 Z" fill="' + fur + '" ' + st + '/>' +
    '<path d="M50 24 L50 40 M41 26 L43 40 M59 26 L57 40" stroke="' + dark + '" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    '<path d="M18 57 L27 59 M19 66 L28 65 M82 57 L73 59 M81 66 L72 65" stroke="' + dark + '" stroke-width="3.4" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="70" rx="16" ry="11" fill="#e3c99b"/>' +
    eye(35) + eye(65) +
    '<path d="M27 45 L44 48 M73 45 L56 48" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
    '<polygon points="45.5,64 54.5,64 50,69" fill="#d98a8a" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M50 69 Q47 75 41 72 M50 69 Q55 74 62 70" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M24 66 L6 62 M24 71 L7 74 M76 66 L94 62 M76 71 L93 74" stroke="' + ink + '" stroke-width="2" stroke-linecap="round"/>' +
    '</g></svg>';
}
function basilSvg(anim) {
  var ink = '#241f2e', fur = '#3a3547', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) {
    return '<g class="r-eye"><ellipse cx="' + cx + '" cy="52" rx="9.4" ry="10.4" fill="#d9e36a" ' + sw + '/><ellipse cx="' + cx + '" cy="53" rx="4.2" ry="7.4" fill="#14121a"/>' +
      '<circle cx="' + (cx - 2.6) + '" cy="48.6" r="2.4" fill="#fff"/><circle cx="' + (cx + 2.6) + '" cy="57" r="1.2" fill="#fff"/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="12,48 16,6 44,28" fill="' + fur + '" ' + st + '/><polygon points="20,38 22,18 35,29" fill="#c77a93"/></g>' +
    '<g class="r-earR"><polygon points="88,48 84,6 56,28" fill="' + fur + '" ' + st + '/><polygon points="80,38 78,18 65,29" fill="#c77a93"/></g>' +
    '<ellipse cx="50" cy="55" rx="39" ry="33" fill="' + fur + '" ' + st + '/>' +
    '<path d="M30 32 Q50 24 70 32" fill="none" stroke="#5a5470" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
    '<ellipse cx="21" cy="66" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".45"/><ellipse cx="79" cy="66" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".45"/>' +
    eye(34) + eye(66) +
    '<polygon points="45.5,65 54.5,65 50,70" fill="#e08aa5" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M50 70 Q46 76 40 72 M50 70 Q54 76 60 72" fill="none" stroke="#8a84a0" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M24 66 L6 62 M24 71 L7 74 M76 66 L94 62 M76 71 L93 74" stroke="#8a84a0" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M20 83 Q50 98 80 83 L78 91 Q50 105 22 91 Z" fill="#ffd84d" ' + sw + '/>' +
    '<path d="M50 95 l-6 -6 a4 4 0 0 1 6 -4 a4 4 0 0 1 6 4 z" fill="#ff7eb6" ' + sw + ' transform="translate(0,3)"/>' +
    '</g></svg>';
}
function neilSvg(anim) {
  var ink = '#3b2f4a', fur = '#f2a14e', dark = '#c9702a', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) {
    return '<g class="r-eye"><ellipse cx="' + cx + '" cy="52" rx="8.6" ry="8.8" fill="#e3e58a" ' + sw + '/><ellipse cx="' + cx + '" cy="54" rx="3.4" ry="6" fill="#1d1d22"/>' +
      '<circle cx="' + (cx - 2) + '" cy="50.6" r="1.9" fill="#fff"/>' +
      '<path d="M' + (cx - 9.4) + ' 52 A9.4 9.4 0 0 1 ' + (cx + 9.4) + ' 52 Z" fill="' + fur + '" ' + sw + ' transform="translate(0,-3.5)"/></g>';
  };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="10,50 14,10 42,29" fill="' + fur + '" ' + st + '/><polygon points="18,40 20,21 33,30" fill="#f4a9a0"/></g>' +
    '<g class="r-earR"><polygon points="90,50 86,10 58,29" fill="' + fur + '" ' + st + '/><polygon points="82,40 80,21 67,30" fill="#f4a9a0"/></g>' +
    '<ellipse cx="50" cy="57" rx="45" ry="34" fill="' + fur + '" ' + st + '/>' +
    '<path d="M50 24 L50 38 M40 26 L42 38 M60 26 L58 38" stroke="' + dark + '" stroke-width="3.6" stroke-linecap="round" fill="none"/>' +
    '<path d="M7 56 L19 58 M8 65 L20 64 M93 56 L81 58 M92 65 L80 64" stroke="' + dark + '" stroke-width="3.2" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="71" rx="17" ry="11" fill="#fbd9a6"/>' +
    '<ellipse cx="19" cy="68" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".5"/><ellipse cx="81" cy="68" rx="6.5" ry="4.2" fill="#ff8fb0" opacity=".5"/>' +
    eye(34) + eye(66) +
    '<polygon points="45.5,65 54.5,65 50,70" fill="#f08e8e" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<path d="M50 70 Q46 76 40 73 M50 70 Q54 76 60 73" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M22 68 L5 64 M22 73 L6 76 M78 68 L95 64 M78 73 L94 76" stroke="' + ink + '" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M16 86 Q50 99 84 86 L82 93 Q50 106 18 93 Z" fill="#35b864" ' + sw + '/>' +
    '<path d="M42 96 L42 90 L50 85 L58 90 L58 96 Z" fill="#ffd84d" ' + sw + ' transform="translate(0,3)"/>' +
    '</g></svg>';
}
function ollieSvg(anim) {
  var ink = '#2a2030', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" style="overflow:visible" aria-hidden="true"><g transform="translate(0 -2)">' +
    '<path transform="rotate(-55 32 38)" d="M36 30 Q26 8 18 8 Q12 10 8 22 Q16 20 20 30 Q22 38 28 44 Z" fill="#a8693a" ' + st + '/>' +
    '<path transform="rotate(55 68 38)" d="M64 30 Q74 8 82 8 Q88 10 92 22 Q84 20 80 30 Q78 38 72 44 Z" fill="#a8693a" ' + st + '/>' +
    '<path d="M50 20 Q80 20 81 50 Q81 79 50 85 Q19 79 19 50 Q20 20 50 20 Z" fill="#d9a066" ' + st + '/>' +
    '<path d="M50 22 Q57 32 56 52 L44 52 Q43 32 50 22 Z" fill="#e8bd8a"/>' +
    '<ellipse cx="50" cy="68" rx="19" ry="14.5" fill="#f4e4cc" ' + sw + '/>' +
    '<ellipse cx="50" cy="73" rx="10" ry="6.5" fill="#fffaf2"/>' +
    '<g class="r-eye"><circle cx="37" cy="48" r="5.6" fill="#14121a"/><circle cx="35.2" cy="46" r="1.9" fill="#fff"/></g>' +
    '<g class="r-eye"><circle cx="63" cy="48" r="5.6" fill="#14121a"/><circle cx="61.2" cy="46" r="1.9" fill="#fff"/></g>' +
    '<ellipse cx="50" cy="60" rx="7" ry="5" fill="#1c1822"/><ellipse cx="48" cy="58.4" rx="2" ry="1.2" fill="#fff" opacity=".6"/>' +
    '<path d="M50 65 Q50 72 43 73 M50 65 Q50 72 57 73" fill="none" stroke="' + ink + '" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M27 84 Q50 96 73 84 L74 91 Q50 104 26 91 Z" fill="#ff7eb6" ' + st + '/>' +
    '<circle cx="50" cy="99" r="6" fill="#ffd84d" ' + sw + '/></g></svg>';
}
/* Polly: a big, round, boisterous black cat */
function pollySvg(anim) {
  var ink = '#241f2e', fur = '#2f2b3a', st = 'stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round"', sw = 'stroke="' + ink + '" stroke-width="1.8"';
  var eye = function (cx) { return '<g class="r-eye"><circle cx="' + cx + '" cy="47" r="9.6" fill="#7fd06a" ' + sw + '/><circle cx="' + cx + '" cy="47.6" r="6" fill="#14121a"/><circle cx="' + (cx - 2.6) + '" cy="44.4" r="2.6" fill="#fff"/><circle cx="' + (cx + 2.4) + '" cy="50.6" r="1.2" fill="#fff"/></g>'; };
  return '<svg' + (anim ? ' class="rue-anim"' : '') + ' viewBox="0 0 100 100" aria-hidden="true"><g class="r-head">' +
    '<g class="r-earL"><polygon points="13,42 17,8 43,25" fill="' + fur + '" ' + st + '/><polygon points="21,33 23,17 34,26" fill="#c77a93"/></g><g class="r-earR"><polygon points="87,42 83,8 57,25" fill="' + fur + '" ' + st + '/><polygon points="79,33 77,17 66,26" fill="#c77a93"/></g>' +
    '<path d="M50 20 Q82 20 88 44 Q100 58 96 74 Q91 94 66 96 Q50 98 34 96 Q9 94 4 74 Q0 58 12 44 Q18 20 50 20 Z" fill="' + fur + '" ' + st + '/>' +
    '<path d="M32 27 Q50 21 68 27" fill="none" stroke="#575069" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
    '<ellipse cx="33" cy="70" rx="19" ry="13.500" fill="#3d384a"/><ellipse cx="67" cy="70" rx="19" ry="13.500" fill="#3d384a"/>' +
    '<path d="M22 89 Q50 98 78 89" fill="none" stroke="#575069" stroke-width="2.600" stroke-linecap="round"/>' +
    '<ellipse cx="15" cy="65" rx="6.500" ry="4.200" fill="#ff8fb0" opacity=".45"/><ellipse cx="85" cy="65" rx="6.500" ry="4.200" fill="#ff8fb0" opacity=".45"/>' + eye(32) + eye(68) +
    '<path d="M36 68 Q50 73 64 68 Q63 87 50 87 Q37 87 36 68 Z" fill="#7a2230" ' + sw + '/><path d="M41.500 82 Q50 74.500 58.500 82 Q55 86.200 50 86.200 Q45 86.200 41.500 82 Z" fill="#ff8fa3"/><path d="M40 69.300 l2.200 5 l2.400 -4 M60 69.300 l-2.200 5 l-2.400 -4" fill="#fff" stroke="#fff" stroke-width=".6" stroke-linejoin="round"/>' +
    '<path d="M35 67.500 Q43 71 50 69.500 Q57 71 65 67.500" fill="none" stroke="#a49dba" stroke-width="2.400" stroke-linecap="round"/><polygon points="44.500,60 55.500,60 50,66" fill="#e08aa5" stroke="' + ink + '" stroke-width="1.400" stroke-linejoin="round"/><path d="M50 66 V69.500" stroke="#a49dba" stroke-width="2.200" stroke-linecap="round"/>' +
    '<path d="M18 68 L1 63 M18 74 L2 77 M82 68 L99 63 M82 74 L98 77" stroke="#a49dba" stroke-width="2" stroke-linecap="round"/></g></svg>';
}
A.rue = rueSvg; A.pip = pipSvg; A.basil = basilSvg; A.neil = neilSvg; A.ollie = ollieSvg; A.polly = pollySvg;

window.CRITTERS = {
  art: Object.assign({}, A, { cunty: cuntySvg, tiddies: tiddiesSvg }),
  /* the faces that drift around in the background, in order */
  background: ['bella', 'charley', 'clyde', 'daisy', 'ellie', 'kody', 'lucy', 'peggy', 'tyson', 'zack', 'rogerbird', 'buttercup', 'cunty', 'tiddies', 'rikki'].concat(THREE ? ['gene'] : [])
};
})();
