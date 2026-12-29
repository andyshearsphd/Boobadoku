/*
 * BOOBADOKU: ROOM ON THE BED (MINIS.bed), a mini game. When it shows up is in config.js (minis). It borrows the base style in minis.js, so load it after that.
 * a cozy packing puzzle with no clock. Three beds. Every pet is a shape, and every pet has one wish.
 * The nights are worked out ahead of time (NIGHTS, made by tools/make-nights.js), so each one can be solved.
 */
(function () {
/* sleep: the shape, H is the square with the face. rule: what makes them happy. Shapes never turn. */
var CATS = ['clyde', 'ted', 'tiddies', 'mstigger'];
var PETS = {
  thor: ['H##/###', '#fbf9f4', ['near', 'mom'], 'By Mom', 'It\'s your lap, Foster Mom. I\'m sleeping on it.', 'I can\'t reach your lap from here.'],
  ted: ['H./##', '#9a6a3c', ['near', 'dad'], 'By Dad', 'Dad\'s side, please. Full contact.', 'I like it here, but it isn\'t Dad.'],
  tiddies: ['H/#', '#2c2833', ['near', 'mom'], 'By Mom', 'I sleep in your hair, Mom. You know this.', 'Your hair is all the way over there.'],
  clyde: ['H#/#.', '#f08a2c', ['near', 'mom'], 'By Mom', 'I was here first. I sleep by Mom.', 'I\'m too far from the one with the kibble.'],
  mstigger: ['H', '#8d6a48', ['not', 'clyde'], 'Not by Clyde', 'Anywhere\'s fine. Just not by Clyde. Sorry.', 'Um. He\'s looking at me.'],
  charley: ['H.#/###', '#d9a35f', ['any'], 'Anywhere', 'Put me anywhere, Mom. They\'ll all follow.', ''],
  kody: ['H##', '#c4552f', ['near', 'charley'], 'By Charley', 'Where\'s Charley? I\'ll sleep there.', 'I can\'t see Charley from here.'],
  rex: ['H/#/#', '#26222b', ['friends'], 'By 2 friends', 'I need two friends touching me. Or I\'ll worry.', 'It\'s so lonely over here!'],
  mitzi: ['H#', '#2f2b36', ['nodog'], 'Not by a dog', 'No dogs near me. I know what I am.', 'There\'s a dog next to me. For now.'],
  rikki: ['.H./###', '#2e2a33', ['edge'], 'On the edge', 'I take the edge. Somebody has to watch the door.', 'I can\'t guard anything from in here.'],
  bernard: ['H/#/#/#', '#fbf8f2', ['edge'], 'On the edge', 'Edge, please! What if there\'s a run?', 'I\'m boxed in! What if there\'s a run?'],
  maggie: ['H#/.#', '#fdfcf9', ['edge'], 'On the edge', 'The edge is best, Foster Mom! In case I puddle!', 'I\'m excited AND surrounded! Oh no.'],
  stanley: ['H###', '#c89a58', ['foot'], 'At the foot', 'I shall recline at the foot.', 'This isn\'t the foot. One notices.'],
  patrick: ['#H/##', '#c9774a', ['foot'], 'At the foot', 'The foot of the bed is plenty, Foster Mom.', 'I wouldn\'t want to crowd you up here.'],
  oprah: ['H##', '#2b2630', ['foot'], 'At the foot', 'Put me by the feet. I love feet. *chomp*', 'There are no toes up here.'],
  lucy: ['.#/H#', '#d69a50', ['middle'], 'In the middle', 'Center stage. Where everyone can watch me suffer.', 'Off to the side? Me? I\'m wilting.'],
  peggy: ['#H/##', '#e6c48c', ['not', 'mom', 'dad'], 'Not by people', 'Keep me off the pillows, Mom. Snnnrrk.', 'Snnnrrk. That was right in somebody\'s ear.'],
  mona: ['H../###', '#33292d', ['not', 'mom', 'dad'], 'Not by people', 'I love you, Foster Mom. I\'ll be over there.', 'This is a bit close. I\'m thinking.'],
  crosby: ['H', '#2d2a33', ['near', 'thor'], 'By Thor', 'I sleep by Thor. He needs protecting.', 'Who\'s protecting Thor?'],
  buttercup: ['H', '#a89c90', ['nocat'], 'Not by a cat', 'Anywhere with no cats, please.', 'That\'s a cat. That\'s a whole cat.'],
  waylon: ['H#/##', '#2b2830', ['near', 'mom', 'dad'], 'By people', 'Lap dog, reporting for bed! WOOF!', 'There\'s no lap here! I checked!'],
  carlton: ['H#/#.', '#e4dccb', ['corner'], 'In a corner', 'A corner would be nice. If that\'s okay.', 'It\'s kind of busy over here.'],
  daisy: ['.H./###/.#.', '#a8442c', ['any'], 'Anywhere', 'The D Train stops wherever it stops.', ''],
  sophie: ['H#./.##', '#d2985a', ['any'], 'Anywhere', 'Slumber party! I\'m not going to slumber!', ''],
  bella: ['H##', '#2f272a', ['any'], 'Not moving', 'I\'d move, Mom, but I\'ve decided not to.', '']
};
Object.keys(PETS).forEach(function (id) {
  var p = PETS[id], rows = p[0].split('/'), cells = [], head = null;
  rows.forEach(function (r, y) { r.split('').forEach(function (c, x) { if (c === '.') return; if (c === 'H') head = cells.length; cells.push([x, y]); }); });
  cells.unshift(cells.splice(head, 1)[0]);
  PETS[id] = { id: id, cells: cells, w: Math.max.apply(0, rows.map(function (r) { return r.length; })), h: rows.length, fur: p[1], rule: p[2], short: p[3], wish: p[4], gripe: p[5], cat: CATS.indexOf(id) >= 0 };
});
/* the beds: width, height, and where Mom and Dad lie (two squares each, down from the pillows) */
var BEDS = [{ w: 5, h: 5, mom: 1, dad: 3 }, { w: 6, h: 5, mom: 1, dad: 4 }, { w: 6, h: 6, mom: 1, dad: 4 }];
var NIGHTS = /*NIGHTS*/[[
  {p:["mstigger","bernard","waylon","buttercup","clyde"],s:{mstigger:[0,4],clyde:[1,2],waylon:[3,2],bernard:[0,0],buttercup:[2,0]}},
  {p:["buttercup","bernard","ted","tiddies","patrick"],s:{ted:[2,1],tiddies:[0,1],bernard:[4,0],buttercup:[0,4],patrick:[2,3]}},
  {p:["waylon","mstigger","buttercup","charley","clyde"],s:{charley:[0,3],buttercup:[0,0],clyde:[1,2],mstigger:[3,4],waylon:[3,2]}},
  {p:["waylon","buttercup","tiddies","maggie","rikki"],s:{maggie:[3,2],rikki:[2,3],buttercup:[2,2],tiddies:[0,0],waylon:[0,2]}},
  {p:["tiddies","lucy","stanley","bernard","rex"],s:{stanley:[1,4],tiddies:[2,1],bernard:[0,1],rex:[4,1],lucy:[2,2]}},
  {p:["bernard","charley","tiddies","rex","kody"],s:{kody:[2,4],charley:[1,2],rex:[4,1],bernard:[0,1],tiddies:[2,0]}},
  {p:["clyde","tiddies","oprah","mstigger","waylon"],s:{oprah:[0,4],tiddies:[0,0],waylon:[3,2],clyde:[1,2],mstigger:[4,1]}},
  {p:["rex","ted","oprah","tiddies","mitzi"],s:{mitzi:[2,3],ted:[2,1],tiddies:[0,0],rex:[0,2],oprah:[1,4]}},
  {p:["thor","stanley","buttercup","crosby","tiddies"],s:{crosby:[2,1],thor:[1,2],tiddies:[0,0],buttercup:[0,3],stanley:[0,4]}},
  {p:["tiddies","peggy","rex","buttercup","carlton"],s:{carlton:[0,3],peggy:[2,3],tiddies:[0,0],rex:[2,0],buttercup:[1,2]}},
  {p:["clyde","buttercup","mona","tiddies","ted"],s:{mona:[2,3],clyde:[1,2],buttercup:[0,4],tiddies:[0,0],ted:[3,2]}},
  {p:["tiddies","rex","buttercup","sophie","waylon"],s:{sophie:[0,3],buttercup:[3,4],waylon:[2,2],tiddies:[0,1],rex:[4,2]}},
  {p:["maggie","rex","ted","buttercup","charley"],s:{maggie:[3,3],charley:[0,3],rex:[4,0],buttercup:[0,1],ted:[2,1]}},
  {p:["ted","rex","patrick","bernard","buttercup"],s:{patrick:[3,3],bernard:[0,0],ted:[2,1],rex:[1,2],buttercup:[4,1]}},
  {p:["thor","bernard","rex","crosby","oprah"],s:{thor:[1,2],rex:[0,2],bernard:[4,1],crosby:[2,1],oprah:[1,4]}},
  {p:["clyde","rex","bernard","mstigger","lucy"],s:{lucy:[2,2],clyde:[1,2],mstigger:[4,1],bernard:[0,1],rex:[4,2]}},
  {p:["clyde","charley","oprah","kody","mstigger"],s:{kody:[2,3],charley:[2,1],oprah:[2,4],mstigger:[0,0],clyde:[0,2]}},
  {p:["rex","clyde","stanley","rikki","mstigger"],s:{rikki:[2,2],mstigger:[2,0],clyde:[1,2],stanley:[1,4],rex:[0,2]}},
  {p:["mitzi","mstigger","clyde","lucy","bernard"],s:{mitzi:[0,4],clyde:[0,2],bernard:[4,0],mstigger:[0,0],lucy:[2,2]}},
  {p:["mstigger","mona","clyde","bernard","ted"],s:{mona:[2,3],mstigger:[2,0],bernard:[0,0],clyde:[1,2],ted:[3,2]}}],[
  {p:["daisy","oprah","patrick","bernard","rex","tiddies","buttercup"],s:{tiddies:[2,0],rex:[5,0],daisy:[2,1],bernard:[0,0],oprah:[0,4],buttercup:[1,2],patrick:[4,3]}},
  {p:["buttercup","charley","maggie","bernard","mitzi","ted","stanley"],s:{charley:[0,2],maggie:[3,3],buttercup:[5,0],mitzi:[2,0],ted:[3,1],stanley:[0,4],bernard:[5,1]}},
  {p:["kody","peggy","mstigger","patrick","clyde","charley","carlton"],s:{kody:[0,2],charley:[3,1],clyde:[2,0],patrick:[2,3],peggy:[4,3],carlton:[0,3],mstigger:[5,0]}},
  {p:["tiddies","daisy","buttercup","thor","crosby","stanley","rex"],s:{thor:[0,2],stanley:[0,4],buttercup:[0,0],rex:[3,0],tiddies:[2,0],crosby:[0,1],daisy:[3,2]}},
  {p:["tiddies","stanley","thor","lucy","clyde","buttercup","bernard"],s:{thor:[0,2],buttercup:[0,4],stanley:[1,4],tiddies:[0,0],clyde:[2,0],lucy:[3,2],bernard:[5,1]}},
  {p:["ted","maggie","clyde","kody","bernard","mstigger","charley"],s:{mstigger:[5,4],clyde:[2,0],ted:[3,1],kody:[1,4],maggie:[3,3],charley:[0,2],bernard:[5,0]}},
  {p:["bernard","tiddies","buttercup","sophie","lucy","rikki","mona"],s:{rikki:[3,3],sophie:[0,2],buttercup:[2,1],mona:[0,3],lucy:[2,1],tiddies:[0,0],bernard:[5,0]}},
  {p:["sophie","buttercup","bernard","clyde","mona","waylon","tiddies"],s:{waylon:[1,2],mona:[0,3],sophie:[3,3],buttercup:[3,4],tiddies:[0,0],bernard:[5,0],clyde:[2,0]}},
  {p:["buttercup","kody","maggie","ted","oprah","charley","bernard"],s:{oprah:[3,4],charley:[2,2],maggie:[0,2],bernard:[5,0],buttercup:[0,3],ted:[2,0],kody:[0,4]}},
  {p:["ted","lucy","stanley","buttercup","bernard","waylon","clyde"],s:{waylon:[2,0],ted:[4,2],stanley:[1,4],clyde:[1,2],lucy:[2,2],buttercup:[5,1],bernard:[0,0]}},
  {p:["rikki","clyde","peggy","daisy","rex","buttercup","tiddies"],s:{peggy:[4,3],clyde:[2,0],rex:[5,0],daisy:[2,1],buttercup:[1,4],tiddies:[0,0],rikki:[0,2]}},
  {p:["mstigger","clyde","waylon","charley","tiddies","rikki","maggie"],s:{mstigger:[1,4],clyde:[2,0],maggie:[4,3],rikki:[2,3],charley:[3,1],tiddies:[0,0],waylon:[0,2]}},
  {p:["clyde","buttercup","mona","rex","thor","oprah","tiddies"],s:{thor:[1,2],mona:[0,3],buttercup:[4,3],rex:[5,1],tiddies:[0,1],clyde:[2,0],oprah:[3,4]}},
  {p:["tiddies","sophie","buttercup","thor","crosby","waylon","rikki"],s:{crosby:[0,4],thor:[0,2],tiddies:[0,0],rikki:[2,3],waylon:[2,0],sophie:[3,2],buttercup:[5,1]}},
  {p:["oprah","peggy","bernard","rex","waylon","clyde","mstigger"],s:{mstigger:[5,0],clyde:[2,0],rex:[3,1],waylon:[1,2],oprah:[0,4],bernard:[0,0],peggy:[4,3]}},
  {p:["patrick","ted","sophie","bernard","clyde","buttercup","oprah"],s:{patrick:[0,3],clyde:[2,0],buttercup:[5,4],sophie:[1,2],oprah:[2,4],ted:[3,1],bernard:[5,0]}},
  {p:["stanley","buttercup","crosby","thor","patrick","waylon","tiddies"],s:{crosby:[3,2],thor:[0,2],waylon:[2,0],patrick:[4,3],tiddies:[0,0],stanley:[0,4],buttercup:[5,2]}},
  {p:["mstigger","clyde","kody","charley","maggie","peggy","carlton"],s:{carlton:[0,3],clyde:[2,0],charley:[3,1],kody:[0,2],maggie:[4,3],peggy:[2,3],mstigger:[0,0]}},
  {p:["bernard","daisy","peggy","oprah","mstigger","tiddies","clyde"],s:{daisy:[2,1],tiddies:[1,2],bernard:[0,1],mstigger:[5,0],clyde:[2,0],peggy:[4,3],oprah:[1,4]}},
  {p:["charley","mstigger","waylon","clyde","kody","rex","bernard"],s:{kody:[0,4],charley:[3,3],mstigger:[4,2],rex:[5,0],bernard:[0,0],clyde:[1,2],waylon:[2,0]}},
  {p:["tiddies","thor","oprah","crosby","ted","bernard","rex"],s:{crosby:[3,4],thor:[1,2],bernard:[5,1],oprah:[0,4],ted:[2,0],tiddies:[0,1],rex:[4,2]}},
  {p:["rex","patrick","tiddies","ted","sophie","mona","mitzi"],s:{patrick:[4,3],mitzi:[2,0],rex:[5,0],ted:[3,1],sophie:[0,2],tiddies:[2,1],mona:[0,3]}}],[
  {p:["oprah","carlton","bernard","rex","mstigger","charley","mona","clyde","bella"],s:{mstigger:[5,0],clyde:[2,0],carlton:[0,4],oprah:[2,5],bernard:[0,0],mona:[2,2],rex:[5,3],charley:[3,1],bella:[2,4]},fix:"bella"},
  {p:["charley","buttercup","tiddies","bernard","rex","waylon","mona","kody","bella"],s:{kody:[3,3],charley:[3,4],tiddies:[1,2],bernard:[0,0],buttercup:[5,0],waylon:[2,0],rex:[2,2],mona:[0,4],bella:[3,2]},fix:"bella"},
  {p:["buttercup","bernard","tiddies","clyde","rex","stanley","daisy","rikki","bella"],s:{rikki:[3,3],buttercup:[5,5],rex:[5,1],stanley:[0,5],tiddies:[1,2],daisy:[2,1],clyde:[2,0],bernard:[0,0],bella:[0,4]},fix:"bella"},
  {p:["charley","clyde","maggie","stanley","mstigger","carlton","thor","crosby","bella"],s:{thor:[0,2],stanley:[1,5],charley:[3,1],crosby:[0,1],mstigger:[5,0],carlton:[0,4],maggie:[4,4],clyde:[2,0],bella:[3,3]},fix:"bella"},
  {p:["patrick","tiddies","charley","stanley","clyde","kody","buttercup","bernard","bella"],s:{patrick:[4,4],buttercup:[5,3],charley:[3,1],clyde:[2,0],tiddies:[1,2],bernard:[0,0],stanley:[0,5],kody:[2,3],bella:[1,4]},fix:"bella"},
  {p:["rex","kody","maggie","clyde","stanley","peggy","charley","buttercup","bella"],s:{peggy:[0,3],clyde:[2,0],stanley:[0,5],buttercup:[2,4],charley:[3,1],rex:[5,3],kody:[0,2],maggie:[3,4],bella:[2,3]},fix:"bella"},
  {p:["sophie","rex","rikki","lucy","stanley","ted","bernard","buttercup","bella"],s:{rikki:[0,3],stanley:[1,5],lucy:[3,3],ted:[2,0],sophie:[1,2],bernard:[0,0],buttercup:[0,5],rex:[5,3],bella:[3,2]},fix:"bella"},
  {p:["patrick","bernard","maggie","thor","tiddies","lucy","buttercup","clyde","bella"],s:{thor:[0,2],lucy:[2,3],clyde:[2,0],maggie:[4,4],tiddies:[0,0],buttercup:[3,2],patrick:[0,4],bernard:[5,0],bella:[2,5]},fix:"bella"},
  {p:["crosby","lucy","buttercup","thor","charley","ted","rex","bernard","bella"],s:{crosby:[4,2],thor:[1,2],ted:[2,0],bernard:[5,0],rex:[0,0],buttercup:[0,3],lucy:[3,3],charley:[0,4],bella:[3,5]},fix:"bella"},
  {p:["mstigger","rex","clyde","sophie","bernard","mona","peggy","maggie","bella"],s:{sophie:[2,1],rex:[5,0],mstigger:[2,0],bernard:[0,0],clyde:[1,2],maggie:[4,3],mona:[2,3],peggy:[0,4],bella:[2,5]},fix:"bella"},
  {p:["buttercup","thor","mona","bernard","mstigger","charley","clyde","ted","bella"],s:{ted:[3,1],buttercup:[0,1],thor:[0,2],mona:[3,3],mstigger:[1,4],clyde:[2,0],charley:[0,4],bernard:[5,0],bella:[3,5]},fix:"bella"},
  {p:["mona","ted","peggy","tiddies","sophie","mitzi","bernard","oprah","bella"],s:{oprah:[0,5],peggy:[3,3],bernard:[5,1],sophie:[0,2],tiddies:[0,0],ted:[3,1],mona:[0,3],mitzi:[2,0],bella:[3,5]},fix:"bella"},
  {p:["waylon","rikki","patrick","clyde","tiddies","mstigger","peggy","bernard","bella"],s:{patrick:[0,4],clyde:[0,2],mstigger:[2,4],tiddies:[0,0],waylon:[2,0],bernard:[5,0],peggy:[2,2],rikki:[3,3],bella:[2,5]},fix:"bella"},
  {p:["buttercup","carlton","oprah","waylon","thor","bernard","lucy","tiddies","bella"],s:{waylon:[2,0],carlton:[0,4],thor:[0,2],oprah:[1,5],lucy:[3,2],bernard:[5,2],tiddies:[0,0],buttercup:[4,5],bella:[2,4]},fix:"bella"},
  {p:["thor","crosby","rex","rikki","ted","peggy","clyde","tiddies","bella"],s:{crosby:[2,4],thor:[0,2],tiddies:[0,0],rikki:[0,4],clyde:[2,0],peggy:[3,3],ted:[3,1],rex:[5,1],bella:[3,5]},fix:"bella"},
  {p:["waylon","buttercup","tiddies","rikki","bernard","kody","clyde","charley","bella"],s:{kody:[3,4],charley:[0,4],rikki:[0,2],buttercup:[1,4],tiddies:[0,1],clyde:[2,0],waylon:[3,2],bernard:[5,0],bella:[3,5]},fix:"bella"},
  {p:["rikki","clyde","rex","sophie","mona","bernard","oprah","buttercup","bella"],s:{oprah:[0,5],rikki:[0,3],buttercup:[4,2],clyde:[2,0],sophie:[3,3],bernard:[0,0],mona:[3,4],rex:[5,1],bella:[1,2]},fix:"bella"},
  {p:["charley","waylon","bernard","mitzi","kody","clyde","patrick","buttercup","bella"],s:{kody:[3,4],charley:[1,2],waylon:[4,2],clyde:[2,1],buttercup:[5,5],mitzi:[2,0],bernard:[0,0],patrick:[0,4],bella:[2,5]},fix:"bella"},
  {p:["crosby","tiddies","thor","clyde","patrick","buttercup","stanley","charley","bella"],s:{crosby:[0,4],thor:[0,2],clyde:[2,0],charley:[3,2],buttercup:[4,2],patrick:[4,4],stanley:[0,5],tiddies:[0,0],bella:[1,4]},fix:"bella"},
  {p:["maggie","tiddies","carlton","rex","oprah","daisy","clyde","rikki","bella"],s:{carlton:[0,4],daisy:[2,1],oprah:[2,5],maggie:[4,3],clyde:[2,0],rex:[5,0],rikki:[0,2],tiddies:[0,0],bella:[2,4]},fix:"bella"},
  {p:["patrick","buttercup","stanley","tiddies","thor","waylon","crosby","sophie","bella"],s:{crosby:[3,3],thor:[0,2],sophie:[3,2],patrick:[0,4],buttercup:[5,0],tiddies:[0,0],stanley:[2,5],waylon:[2,0],bella:[2,4]},fix:"bella"},
  {p:["ted","patrick","charley","kody","rex","stanley","tiddies","mitzi","bella"],s:{mitzi:[2,0],patrick:[0,4],rex:[5,0],ted:[3,1],kody:[2,4],tiddies:[0,0],charley:[0,2],stanley:[2,5],bella:[3,3]},fix:"bella"},
  {p:["buttercup","stanley","thor","ted","rex","maggie","tiddies","waylon","bella"],s:{maggie:[4,4],rex:[0,2],buttercup:[0,5],stanley:[1,5],waylon:[4,2],tiddies:[0,0],ted:[2,0],thor:[1,2],bella:[1,4]},fix:"bella"},
  {p:["rex","kody","tiddies","mona","ted","mitzi","charley","waylon","bella"],s:{mitzi:[2,0],kody:[3,5],ted:[3,1],rex:[5,0],mona:[0,3],waylon:[1,2],tiddies:[0,1],charley:[3,3],bella:[0,5]},fix:"bella"}]]/*END*/;

/* ---- the rules ---- */
function grid(b, at) {   /* who is on each square: at is {id: [x, y]} */
  var g = []; for (var i = 0; i < b.w * b.h; i++) g.push(null);
  g[b.mom] = g[b.mom + b.w] = 'mom'; g[b.dad] = g[b.dad + b.w] = 'dad';
  Object.keys(at).forEach(function (id) { PETS[id].cells.forEach(function (c) { g[(c[1] + at[id][1]) * b.w + c[0] + at[id][0]] = id; }); });
  return g;
}
function touching(b, g, id, p) {
  var out = {};
  PETS[id].cells.forEach(function (c) {
    var x = c[0] + p[0], y = c[1] + p[1];
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var X = x + d[0], Y = y + d[1]; if (X < 0 || Y < 0 || X >= b.w || Y >= b.h) return; var o = g[Y * b.w + X]; if (o && o !== id) out[o] = 1; });
  });
  return Object.keys(out);
}
function person(o) { return o === 'mom' || o === 'dad'; }
/* ok, bad, or wait (it depends on somebody who is not in bed yet) */
function mood(b, at, id, g, all) {
  var p = at[id], me = PETS[id], r = me.rule, k = r[0], near = r.slice(1);
  if (k === 'any') return 'ok';
  var xs = me.cells.map(function (c) { return c[0] + p[0]; }), ys = me.cells.map(function (c) { return c[1] + p[1]; });
  var l = Math.min.apply(0, xs) === 0, rt = Math.max.apply(0, xs) === b.w - 1, tp = Math.min.apply(0, ys) === 0, bt = Math.max.apply(0, ys) === b.h - 1;
  if (k === 'edge') return l || rt || bt ? 'ok' : 'bad';
  if (k === 'foot') return bt ? 'ok' : 'bad';
  if (k === 'middle') return l || rt || tp || bt ? 'bad' : 'ok';
  if (k === 'corner') return me.cells.some(function (c) { var x = c[0] + p[0], y = c[1] + p[1]; return (x === 0 || x === b.w - 1) && (y === 0 || y === b.h - 1); }) ? 'ok' : 'bad';
  var t = touching(b, g, id, p), left = all.some(function (o) { return !at[o]; });
  if (k === 'near') return t.some(function (o) { return near.indexOf(o) >= 0; }) ? 'ok' : near.some(function (o) { return !person(o) && !at[o]; }) ? 'wait' : 'bad';
  if (k === 'not') return t.some(function (o) { return near.indexOf(o) >= 0; }) ? 'bad' : 'ok';
  if (k === 'nodog') return t.some(function (o) { return !person(o) && !PETS[o].cat && o !== 'buttercup' && o !== 'oprah'; }) ? 'bad' : 'ok';
  if (k === 'nocat') return t.some(function (o) { return !person(o) && PETS[o].cat; }) ? 'bad' : 'ok';
  if (k === 'friends') return t.filter(function (o) { return !person(o); }).length >= 2 ? 'ok' : left ? 'wait' : 'bad';
  return 'ok';
}
function fits(b, g, id, x, y) {
  return PETS[id].cells.every(function (c) { var X = c[0] + x, Y = c[1] + y; return X >= 0 && Y >= 0 && X < b.w && Y < b.h && (!g[Y * b.w + X] || g[Y * b.w + X] === id); });
}
/* every way to finish the bed from here (up to max), giving up after a set amount of looking */
function solve(b, all, at0, max, budget) {
  var at = {}, g, left = [], room = 0, found = [], steps = 0;
  Object.keys(at0).forEach(function (k) { at[k] = at0[k]; }); g = grid(b, at);
  all.forEach(function (id) { if (!at[id]) left.push(id); });
  room = g.filter(function (o) { return !o; }).length - left.reduce(function (n, id) { return n + PETS[id].cells.length; }, 0);
  if (room < 0) return { found: found, steps: 0 };
  var firsts = {}; left.forEach(function (id) { var c = PETS[id].cells.slice().sort(function (p, q) { return p[1] - q[1] || p[0] - q[0]; })[0]; firsts[id] = c; });
  var hole = {}; 
  (function go(i, room) {
    if (found.length >= max || steps > budget) return; steps++;
    if (!left.length) { if (all.every(function (id) { return mood(b, at, id, g, all) === 'ok'; })) { var s = {}; all.forEach(function (id) { s[id] = at[id].slice(); }); found.push(s); } return; }
    while (i < g.length && g[i]) i++;
    if (i >= g.length) return;
    var x = i % b.w, y = Math.floor(i / b.w);
    left.slice().forEach(function (id) {
      var c = firsts[id], X = x - c[0], Y = y - c[1]; if (!fits(b, g, id, X, Y)) return;
      at[id] = [X, Y]; PETS[id].cells.forEach(function (q) { g[(q[1] + Y) * b.w + q[0] + X] = id; });
      var bad = mood(b, at, id, g, all) === 'bad' || touching(b, g, id, at[id]).some(function (o) { return !person(o) && at[o] && PETS[o].rule[0].slice(0, 2) === 'no' && mood(b, at, o, g, all) === 'bad'; });
      if (!bad) { left.splice(left.indexOf(id), 1); go(i + 1, room); left.push(id); }
      delete at[id]; PETS[id].cells.forEach(function (q) { g[(q[1] + Y) * b.w + q[0] + X] = null; });
    });
    if (room > 0) go(i + 1, room - 1);
  })(0, room);
  return { found: found, steps: steps };
}
if (typeof module !== 'undefined') { module.exports = { PETS: PETS, BEDS: BEDS, NIGHTS: NIGHTS, solve: solve, mood: mood, grid: grid, fits: fits }; return; }

/* ---- the look ---- */
var CSS = `
.mini.bed{gap:7px}
.mini.bed .mhost{height:62px}
.mini.bed .mcase b{font-weight:800}
.mini .bedroom{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative}
.mini .mattress{position:relative;border-radius:14px 14px 20px 20px;background:#4a2f6b;box-shadow:0 0 0 5px #130b1c,0 9px 0 5px #130b1c;touch-action:none}
.mini .headboard{position:absolute;left:-9px;right:-9px;top:-20px;height:24px;border-radius:14px 14px 4px 4px;background:#8a4f34;box-shadow:0 0 0 4px #130b1c;border-top:5px solid #b06f4a}
.mini .patch{position:absolute;border:1px solid #130b1c40!important;border-radius:0!important}
.mini .patch.go{box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 40px #5fe0c088}
.mini .patch.stop{box-shadow:inset 0 0 0 40px #f0629a77}
.mini .human{position:absolute;pointer-events:none}
.mini .human svg,.mini .pet svg.body{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.mini .human b{position:absolute;left:0;right:0;bottom:13%;text-align:center;color:#fff;font-size:14px;font-weight:800;text-shadow:0 1px 2px #0009}
.mini .pet{position:absolute;pointer-events:none}
.mini .pet .hd{position:absolute;pointer-events:none}
.mini .pet .hd svg{display:block;width:100%;overflow:visible}
.mini .pet.in{animation:mgflop .26s cubic-bezier(.3,1.7,.6,1)}
.mini .pet.held{filter:drop-shadow(0 0 0 #fff) drop-shadow(0 0 5px #fff)}
.mini .pet .huh{position:absolute;z-index:2;min-width:22px;height:22px;border-radius:11px;background:#ffcf4a;color:#3a1f3d;border:2.5px solid #130b1c;font-size:15px;line-height:17px;font-weight:900;text-align:center;font-style:normal}
.mini .pet .huh.bad{background:#ff6fa5;color:#fff}
.mini .pet.grab{z-index:9;filter:drop-shadow(0 10px 6px #000a)}
.mini .pile{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;flex:none}
.mini .pile button{position:relative;height:88px;border-radius:15px;background:#352546;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 1px 5px;touch-action:none;box-shadow:inset 0 0 0 3px #4a3560}
.mini .pile button[aria-pressed=true]{background:#d64882;box-shadow:inset 0 0 0 3px #fff}
.mini .pile button.out{background:none;box-shadow:inset 0 0 0 2px #35254688}
.mini .pile button.out>*{visibility:hidden}
.mini .pile .pic{position:absolute;top:3px;left:0;right:0;height:48px;pointer-events:none}
.mini .pile .pet{position:absolute}
.mini .pile .pname{font-size:13.5px;line-height:1.15;font-weight:800;color:#fff}
.mini .pile .ws{font-size:12px;line-height:1.15;font-weight:700;color:#ffd98a;white-space:nowrap}
.mini .pile button[aria-pressed=true] .ws{color:#fff}
.mini .mfoot{display:flex;gap:8px;flex:none}
.mini .mfoot button{flex:1;min-height:42px;border-radius:15px;background:#4a3560;font-size:15px;font-weight:800}
.mini .mfoot [data-b=leave]{background:none;color:#cbb6de}
.mini .dim{position:absolute;inset:-26px -12px -10px;border-radius:18px;background:#0b0724;opacity:0;transition:opacity 1s;pointer-events:none;z-index:4}
.mini.night .dim{opacity:.55}
.mini .between{position:absolute;inset:0;z-index:20;background:#130b1ccc;display:flex;align-items:center;justify-content:center;padding:18px;animation:mgfade .25s}
.mini .bcard{width:100%;max-width:360px;max-height:100%;overflow:auto;background:#352546;border:4px solid #7a5aa2;border-radius:30px;padding:20px 18px 18px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;box-shadow:0 8px 0 #130b1c;animation:mgcard .32s cubic-bezier(.3,1.5,.6,1)}
.mini .bcard h2{margin:0;font-size:27px;line-height:1.1;font-weight:900;color:#ff9cc0}
.mini .sleepers{display:flex;flex-wrap:wrap;justify-content:center;gap:4px}
.mini .sleepers span{width:38px}.mini .sleepers svg{display:block;width:100%;overflow:visible}
.mini .bcard .bface{width:112px;margin-top:4px}.mini .bcard .bface svg{display:block;width:100%;overflow:visible}
.mini .bcard .btag{background:#2a9d8f;color:#fff;border:2px solid #130b1c;border-radius:9px;font-size:13px;font-weight:800;line-height:1;padding:4px 11px;margin-top:-10px}
.mini .bcard p{margin:0;background:#21162e;border:3px solid #6d5191;border-radius:18px;padding:10px 15px;font-size:17px;line-height:1.3;font-style:italic}
.mini .bcard .next{align-self:stretch;min-height:54px;border-radius:20px;background:#d64882;font-size:18px;font-weight:800;box-shadow:0 5px 0 #130b1c;margin-bottom:5px}
@keyframes mgflop{from{transform:scale(1.18) rotate(-3deg)}}
@keyframes mgfade{from{opacity:0}}
@keyframes mgcard{from{transform:scale(.8);opacity:0}}
@media(max-height:640px){.mini .bcard{gap:9px;padding:15px 16px 13px}.mini .bcard .bface{width:92px}.mini.bed .mhost{height:52px}.mini.bed .mface{width:44px}.mini.bed .mhost p{font-size:14px;line-height:1.2;padding:4px 12px;min-height:46px}.mini .pile button{height:68px;padding-bottom:3px}.mini .pile .pic{top:-7px}.mini .pile .pet{scale:.78}.mini .mfoot button{min-height:38px}.mini .human b{font-size:12px}}
@media(max-width:350px){.mini .pile .ws{font-size:10.5px}.mini .pile .pname{font-size:12.5px}}
`;
function dress() { if (window.MINIS.style) window.MINIS.style(); if (!document.querySelector('#bedcss')) { var s = document.createElement('style'); s.id = 'bedcss'; s.textContent = CSS; document.head.appendChild(s); } }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
var INK = '#130b1c';
function shade(hex, k) { var n = parseInt(hex.slice(1), 16); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(function (v) { v = Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
/* a sleeping body: thick round lines between the middles of the squares, with an outline that shows on dark fur too */
function body(me) {
  var C = me.cells, has = function (x, y) { return C.some(function (c) { return c[0] === x && c[1] === y; }); }, d = '', f = '', dark = parseInt(me.fur.slice(1, 3), 16) < 70, coat = dark ? shade(me.fur, .2) : me.fur;
  C.forEach(function (c) {
    var x = c[0] * 100 + 50, y = c[1] * 100 + 50; d += 'M' + x + ' ' + y + 'h.1';
    if (has(c[0] + 1, c[1])) d += 'M' + x + ' ' + y + 'h100'; if (has(c[0], c[1] + 1)) d += 'M' + x + ' ' + y + 'v100';
    if (has(c[0] + 1, c[1]) && has(c[0], c[1] + 1) && has(c[0] + 1, c[1] + 1)) f += 'M' + x + ' ' + y + 'h100v100h-100z';
  });
  var line = function (w, col) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' + (f ? '<path d="' + f + '" fill="' + col + '"/>' : ''); };
  var h = C[0], last = C.slice().sort(function (a, b) { return Math.abs(b[0] - h[0]) + Math.abs(b[1] - h[1]) - Math.abs(a[0] - h[0]) - Math.abs(a[1] - h[1]); })[0], tail = '', x = last[0] * 100 + 50, y = last[1] * 100 + 50;
  var mark = shade(me.fur, dark ? .42 : -.26), hx = h[0] * 100 + 50, hy = h[1] * 100 + 50, extra = '';
  /* front paws under the chin, a back leg by the tail, and stripes on the striped ones */
  if (C.length > 2) extra += '<path d="M' + (x - 34) + ' ' + (y + 6) + 'q4 -34 36 -32" fill="none" stroke="' + mark + '" stroke-width="6" stroke-linecap="round"/>';
  if (me.id === 'clyde' || me.id === 'ted') C.slice(1).forEach(function (c) { extra += '<path d="M' + (c[0] * 100 + 30) + ' ' + (c[1] * 100 + 22) + 'q8 10 4 24M' + (c[0] * 100 + 52) + ' ' + (c[1] * 100 + 18) + 'q8 12 3 28" fill="none" stroke="' + mark + '" stroke-width="8" stroke-linecap="round"/>'; });
  if (C.length > 3) { var side = has(h[0] + 1, h[1]) ? 1 : -1, wide = has(h[0] + 1, h[1]) || has(h[0] - 1, h[1]); extra += wide ? '<ellipse cx="' + (hx + side * 74) + '" cy="' + (hy + 24) + '" rx="17" ry="11" fill="' + coat + '" stroke="' + mark + '" stroke-width="5"/>' : '<ellipse cx="' + (hx - 14) + '" cy="' + (hy + 66) + '" rx="11" ry="16" fill="' + coat + '" stroke="' + mark + '" stroke-width="5"/><ellipse cx="' + (hx + 14) + '" cy="' + (hy + 66) + '" rx="11" ry="16" fill="' + coat + '" stroke="' + mark + '" stroke-width="5"/>'; }
  if (last !== h) tail = '<path d="M' + (x - 18) + ' ' + (y + 16) + 'q26 14 34 -10q3 -18 -14 -20" fill="none" stroke="' + mark + '" stroke-width="13" stroke-linecap="round"/>';
  return '<svg class="body" viewBox="0 0 ' + me.w * 100 + ' ' + me.h * 100 + '" aria-hidden="true">' + line(96, INK) + line(86, dark ? '#a493b8' : shade(me.fur, -.25)) + line(76, coat) + extra + tail + '</svg>';
}
function face(me) { var k = me.cells.length; return k === 1 ? .92 : k > 4 ? 1.4 : k > 3 ? 1.2 : 1.1; }
function human(name, a, b) {
  return '<svg viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true"><rect x="5" y="6" width="90" height="82" rx="24" fill="#fffaf4" stroke="' + INK + '" stroke-width="5"/><path d="M20 22q-5 24 0 48M80 22q5 24 0 48" stroke="#d9cfe6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 112Q8 66 50 66Q92 66 94 112V182Q94 195 80 195H20Q6 195 6 182Z" fill="' + a + '" stroke="' + INK + '" stroke-width="5"/><path d="M8 122Q50 104 92 122V104Q88 70 50 70Q12 70 8 104Z" fill="' + b + '"/></svg><b>' + name + '</b>';
}

function bed(el, kit, done) {
  dress();
  var n = 0, helps = 0, slept = 0, B, night, all, at, hand = null, over = false, sleeping = false, drag = null, timers = [], cell = 50, last = '';
  el.innerHTML = '<div class="mini bed"><div class="mbar"><span class="mcase"></span><span class="mdots"><i></i><i></i><i></i></span></div><div class="mhost"></div><div class="bedroom"><div class="mattress"></div></div><div class="pile"></div><div class="mfoot"></div></div>';
  var root = el.firstChild, $ = function (s) { return root.querySelector(s); }, mat = $('.mattress'), pile = $('.pile');
  function after(ms, f) { timers.push(setTimeout(f, ms)); }
  function say(who, text) { var h = $('.mhost'), t = who + text; if (t === last) return; last = t; h.innerHTML = '<span class="mface">' + kit.art(who) + '</span><p></p>'; h.lastChild.textContent = text; }
  function petHtml(id, u, big) {   /* u: the size of one square in pixels. big: how large the face is, in squares */
    var me = PETS[id], h = me.cells[0], s = u * big;
    return body(me) + '<span class="hd" style="width:' + s + 'px;left:' + (h[0] * u + u / 2 - s / 2) + 'px;top:' + (h[1] * u + u / 2 - s / 2) + 'px">' + kit.art(id) + '</span>';
  }
  function start() {
    B = BEDS[n]; night = pick(NIGHTS[n]); all = night.p.slice(); at = {}; hand = null; sleeping = false;
    if (night.fix) at[night.fix] = night.s[night.fix].slice();
    [].forEach.call(root.querySelectorAll('.mdots i'), function (d, i) { d.className = i < n ? 'hit' : ''; });
    root.classList.remove('night'); foot(); draw(); size(); draw();
    if (n === 0) say('tiddies', 'Fit us all in, and give us what we want. Tap or drag.');
    else if (night.fix) say(night.fix, PETS[night.fix].wish); else say('tiddies', 'Same bed, Mom. More of us.');
  }
  function foot() { $('.mfoot').innerHTML = '<button data-b="leave">Leave</button><button data-b="clear">Everybody up</button><button data-b="help">Help</button>'; }
  function size() {
    var r = $('.bedroom').getBoundingClientRect(); cell = Math.floor(Math.min((r.width - 22) / B.w, (r.height - 40) / B.h, 74));
    mat.style.width = cell * B.w + 'px'; mat.style.height = cell * B.h + 'px'; mat.style.top = '7px';
  }
  function moods() { var g = grid(B, at), o = {}; Object.keys(at).forEach(function (id) { o[id] = mood(B, at, id, g, all); }); return o; }
  function draw(fresh) {
    var h = '<div class="headboard"></div>', Q = ['#7a4a9c', '#5f6fc0', '#a34a86', '#3f8f8f'], x, y, m = moods();
    for (y = 0; y < B.h; y++) for (x = 0; x < B.w; x++) h += '<button class="patch" data-x="' + x + '" data-y="' + y + '" aria-label="Row ' + (y + 1) + ', spot ' + (x + 1) + '" style="left:' + x * cell + 'px;top:' + y * cell + 'px;width:' + cell + 'px;height:' + cell + 'px;background:' + Q[(x + y * 3) % 4] + '"></button>';
    [['Mom', B.mom, '#c23c74', '#f08db4'], ['Dad', B.dad, '#2c6f9e', '#7fc0e6']].forEach(function (p) { h += '<div class="human" style="left:' + p[1] * cell + 'px;top:0;width:' + cell + 'px;height:' + cell * 2 + 'px">' + human(p[0], p[2], p[3]) + '</div>'; });
    Object.keys(at).forEach(function (id) {
      var me = PETS[id], p = at[id], c = me.cells[0];
      h += '<div class="pet' + (fresh === id ? ' in' : '') + (hand === id ? ' held' : '') + '" data-p="' + id + '" style="left:' + p[0] * cell + 'px;top:' + p[1] * cell + 'px;width:' + me.w * cell + 'px;height:' + me.h * cell + 'px">' + petHtml(id, cell, face(me)) +
        (m[id] === 'ok' || sleeping ? '' : '<i class="huh' + (m[id] === 'bad' ? ' bad' : '') + '" style="left:' + (c[0] * cell + cell - 20) + 'px;top:' + (c[1] * cell - 5) + 'px">' + (m[id] === 'bad' ? '!' : '?') + '</i>') + '</div>';
    });
    mat.innerHTML = h + '<div class="dim"></div>';
    var loose = all.filter(function (id) { return id !== night.fix; });
    pile.innerHTML = loose.map(function (id) {
      var me = PETS[id], u = Math.min(18, 47 / me.h);
      return '<button data-t="' + id + '" class="' + (at[id] ? 'out' : '') + '" aria-pressed="' + (hand === id && !at[id]) + '"' + (at[id] ? ' tabindex="-1"' : '') + '><span class="pic"><span class="pet" style="left:calc(50% - ' + me.w * u / 2 + 'px);top:' + (24 - me.h * u / 2) + 'px;width:' + me.w * u + 'px;height:' + me.h * u + 'px">' + petHtml(id, u, 1.75) + '</span></span><span class="pname">' + kit.name(id) + '</span><span class="ws">' + me.short + '</span></button>';
    }).join('');
    var inn = Object.keys(at).length; $('.mcase').innerHTML = '<b>Night ' + (n + 1) + ' of 3</b> &nbsp;' + inn + ' of ' + all.length + ' in bed';
  }
  function hold(id) { hand = hand === id ? null : id; kit.sfx.tap(); draw(); if (hand) say(id, PETS[id].wish); }
  function put(id, x, y) {
    if (!fits(B, grid(B, at), id, x, y)) return false;
    at[id] = [x, y]; hand = null; settle(id); return true;
  }
  function settle(id) {
    var m = moods(), bad = Object.keys(m).filter(function (k) { return m[k] === 'bad'; }), inn = Object.keys(at).length;
    draw(id);
    if (m[id] === 'bad') { kit.sfx.bad(); say(id, PETS[id].gripe); return; }
    kit.sfx.good(inn - 1);
    if (inn === all.length && !bad.length) { win(); return; }
    if (bad.length) say(bad[0], PETS[bad[0]].gripe); else if (m[id] === 'wait') say(id, PETS[id].wish); else kit.voice(id);
  }
  function out(id) { delete at[id]; hand = null; kit.sfx.tap(); draw(); }
  function nope() { kit.sfx.bad(); mat.animate && mat.animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 180); }
  /* tapping a square: the face goes there if it can, or else any part of the pet that makes it fit */
  function tapSquare(x, y) {
    if (!hand) return; var id = hand, was = at[id], g; delete at[id]; g = grid(B, at);
    var ok = PETS[id].cells.filter(function (c) { return fits(B, g, id, x - c[0], y - c[1]); });
    var best = ok.filter(function (c) { var t = {}; Object.keys(at).forEach(function (k) { t[k] = at[k]; }); t[id] = [x - c[0], y - c[1]]; return mood(B, t, id, grid(B, t), all) !== 'bad'; })[0] || ok[0];
    if (!best) { if (was) at[id] = was; nope(); say(id, 'I don\'t fit there.'); return; }
    put(id, x - best[0], y - best[1]);
  }
  function help() {
    if (sleeping) return; helps++;
    var keep = function (f) { var o = {}; Object.keys(at).forEach(function (id) { if (id === night.fix || f(id)) o[id] = at[id]; }); return o; }, m = moods(), sol = null, base = null;
    [function () { return true; }, function (id) { return m[id] !== 'bad'; }].some(function (f) { var o = keep(f); if (Object.keys(o).length === all.length) return false; var r = solve(B, all, o, 1, 30000).found[0]; if (r) { sol = r; base = o; } return !!r; });
    if (!sol) { sol = night.s; base = keep(function (id) { return at[id].join() === night.s[id].join(); }); }
    var id = all.filter(function (k) { return !base[k]; }).sort(function (a, b) { return PETS[b].cells.length - PETS[a].cells.length; })[0];
    at = base; at[id] = sol[id].slice(); hand = null; settle(id); if (!sleeping) say('tiddies', 'Scoot, ' + kit.name(id) + '. There. You\'re welcome, sweetie.');
  }
  /* everybody fits: the lights dim for a moment, then a card. After the last night the results come instead. */
  function win() {
    sleeping = true; hand = null; slept += all.length; draw(); root.classList.add('night');
    [].forEach.call(root.querySelectorAll('.mdots i'), function (d, i) { d.className = i <= n ? 'hit' : ''; });
    after(n < 2 ? 900 : 1300, n < 2 ? card : end);
  }
  function card() {
    var who = n ? 'cunty' : 'tiddies', c = document.createElement('div'); c.className = 'between';
    c.innerHTML = '<div class="bcard" role="dialog" aria-label="Night ' + (n + 1) + ' is done"><h2>Night ' + (n + 1) + ' done!</h2><div class="sleepers">' + all.map(function (id) { return '<span>' + kit.art(id) + '</span>'; }).join('') + '</div><span class="bface">' + kit.art(who) + '</span><span class="btag">' + kit.name(who) + '</span><p></p><button class="next">' + (n ? 'Final night' : 'Next night') + '</button></div>';
    c.querySelector('p').textContent = n ? 'Seven in one bed, Mom. Tomorrow it\'s nine, and one of them won\'t move.' : 'Five of us, all happy. Don\'t relax. Tomorrow it\'s seven.';
    root.appendChild(c); kit.sfx.win(); kit.voice(who); c.querySelector('.next').focus({ preventScroll: true });
  }
  function end() {
    var st = helps === 0 ? 3 : helps <= 3 ? 2 : 1; stop();
    done({ head: 'Everybody fits!', stars: st, facts: ['3 beds, ' + slept + ' sleepers', helps ? 'Tiddies helped ' + (helps === 1 ? 'once' : helps + ' times') : 'No help from Tiddies'],
      who: st === 3 ? 'cunty' : 'tiddies', line: st === 3 ? 'You did all that yourself. I slept through it. Same time tomorrow.' : st === 2 ? 'I barely had to help, Mom. I\'m telling everyone I did it all.' : 'We make a great team. I point, and they move.' });
  }
  /* fingers: a press that hardly moves is a tap, anything more carries the pet. Carried pets float above a finger so you can see them. */
  function petAt(e) {
    var b = e.target.closest('[data-t]'); if (b) return at[b.dataset.t] ? null : { id: b.dataset.t, from: 'pile' };
    var q = e.target.closest('.patch'); if (!q) return null;
    var o = grid(B, at)[+q.dataset.y * B.w + +q.dataset.x]; return o && !person(o) ? { id: o, from: 'bed' } : { sq: [+q.dataset.x, +q.dataset.y], who: o };
  }
  root.addEventListener('pointerdown', function (e) {
    if (drag || sleeping) return; var p = petAt(e); if (!p) return;
    drag = { pid: e.pointerId, p: p, x: e.clientX, y: e.clientY, el: null, lift: e.pointerType === 'mouse' ? 0 : 46 };
  });
  root.addEventListener('touchmove', function (e) { if (drag && e.cancelable) e.preventDefault(); }, { passive: false });
  function spot(e) {
    var me = PETS[drag.p.id], r = mat.getBoundingClientRect(), X = e.clientX - me.w * cell / 2, Y = e.clientY - me.h * cell / 2 - drag.lift, x = Math.round((X - r.left) / cell), y = Math.round((Y - r.top) / cell);
    var near = X > r.left - cell * .7 && Y > r.top - cell * .9 && X + me.w * cell < r.right + cell * .7 && Y + me.h * cell < r.bottom + cell * .7;
    return { X: X, Y: Y, x: Math.max(0, Math.min(B.w - me.w, x)), y: Math.max(0, Math.min(B.h - me.h, y)), near: near };
  }
  function paint(s) {
    [].forEach.call(mat.querySelectorAll('.go,.stop'), function (q) { q.classList.remove('go', 'stop'); }); if (!s || !s.near) return;
    var id = drag.p.id, was = at[id]; delete at[id]; var ok = fits(B, grid(B, at), id, s.x, s.y); if (was) at[id] = was;
    PETS[id].cells.forEach(function (c) { var q = mat.querySelector('[data-x="' + (c[0] + s.x) + '"][data-y="' + (c[1] + s.y) + '"]'); if (q) q.classList.add(ok ? 'go' : 'stop'); });
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.pid || !drag.p.id) return;
    if (!drag.el) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return;
      var id = drag.p.id; if (id === night.fix) { say(id, PETS[id].wish); kit.voice(id); drag = null; return; }
      hand = null; draw(); say(id, PETS[id].wish); kit.sfx.tap();
      var src = root.querySelector(drag.p.from === 'pile' ? '[data-t="' + id + '"]' : '.mattress [data-p="' + id + '"]'); if (src) src.style.opacity = .3;
      drag.el = document.createElement('div'); drag.el.className = 'pet grab'; drag.el.style.cssText = 'width:' + PETS[id].w * cell + 'px;height:' + PETS[id].h * cell + 'px;left:0;top:0'; drag.el.innerHTML = petHtml(id, cell, face(PETS[id])); root.appendChild(drag.el);
    }
    var s = spot(e), r = root.getBoundingClientRect(); drag.el.style.transform = 'translate(' + (s.X - r.left) + 'px,' + (s.Y - r.top) + 'px)'; paint(s);
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.pid) return; var d = drag, id = d.p.id, s = d.el && spot(e);
    if (d.el) {
      d.el.remove(); paint(null); drag = null; var was = at[id];
      if (e.type !== 'pointerup') { draw(); return; }
      if (s.near) { delete at[id]; if (put(id, s.x, s.y)) return; if (was) at[id] = was; draw(); nope(); return; }
      if (was) out(id); else draw(); return;
    }
    drag = null; if (e.type !== 'pointerup' || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 14) return;
    tapped(d.p, d.p.sq);
  }
  function tapped(p, sq) {
    if (p.sq) { if (p.who && hand) { nope(); say('cunty', p.who === 'mom' ? 'That\'s Mom. She gets one spot. That\'s it.' : 'That\'s Dad. He\'s in the way, but he stays.'); } else tapSquare(sq[0], sq[1]); return; }
    if (p.id === night.fix) { say(p.id, PETS[p.id].wish); kit.voice(p.id); return; }
    if (p.from === 'bed' && hand === p.id) { out(p.id); return; }
    hold(p.id);
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-b]');
    if (e.target.closest('.next')) { root.querySelector('.between').remove(); n++; start(); return; }
    if (sleeping) return;
    if (b) { var k = b.dataset.b; if (k === 'leave') { stop(); done(null); } else if (k === 'clear') { var f = night.fix && at[night.fix]; at = {}; if (f) at[night.fix] = f; hand = null; kit.sfx.step(); draw(); say('tiddies', 'Everybody up! They loved that.'); } else help(); return; }
    if (e.detail === 0 && !sleeping) { var p = petAt(e); if (p) tapped(p, p.sq); }   /* keyboards */
  });
  function fit() { if (!drag) { size(); draw(); if (sleeping) root.classList.add('night'); } }
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); window.addEventListener('resize', fit);
  function stop() { timers.forEach(clearTimeout); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('resize', fit); el.innerHTML = ''; }
  bed.peek = function () { return { at: at, night: night, B: B, n: n, all: all, cell: cell }; };
  start(); return stop;
}
bed.solve = solve;
(window.MINIS = window.MINIS || {}).bed = bed;
})();
