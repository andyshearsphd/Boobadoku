/*
 * BOOBADOKU: GENE, ORIGINAL
 * ------------------------------------------------------------
 * Gene's switch in Settings has three choices. Off and Sometimes are in config.js. This file is the third one, Original:
 * everything he had up to v60, word for word. It is loaded right after config.js and does nothing unless Original was chosen.
 * CONFIG.original also tells critters.js (the group pictures) and minis.js (Dinner Rush) to bring him in.
 */
(function () {
  try { if (((JSON.parse(localStorage.getItem('cat-puzzle-16iruci')) || {}).visits || {}).gene !== 2) return; } catch (e) { return; }
  var C = window.CONFIG, by = function (l, k, v) { return l.filter(function (x) { return x[k] === v; })[0]; };
  C.original = true;
  /* on every board again */
  by(C.cats, 'art', 'gene').tier = 'always'; delete by(C.cats, 'art', 'gene').places;
  C.casting.mix = {"4":[1,0,0],"5":[2,0,0],"6":[2,1,0],"7":[2,2,0],"8":[2,2,1],"9":[3,2,1],"10":[4,2,1]};
  Array.prototype.push.apply(by(C.cats, 'art', 'cunty').lines, ["I picked this square to get away from Gene."]);
  /* barging in as a guest host */
  C.host.hostChance = 0.35;
  C.host.guests.push({
    "name": "Gene",
    "art": "geneyell",
    "weight": 1.6,
    "lines": {
      "welcome": [
        "MOVE. I'M HERE. IT'S ABOUT ME NOW.",
        "MOM! MOM! MOM! HI! LOOK AT ME! MOM!",
        "WERE THE CATS TALKING? ANYWAY, I'M TALKING."
      ],
      "start": [
        "I'LL SIT ON THIS ONE WITH YOU. ON YOU. ON IT.",
        "SCOOT OVER. I'M SUPERVISING.",
        "NEW PUZZLE! GREAT! WATCH ME WATCH IT!"
      ],
      "daily": [
        "IS THIS TODAY'S? I'M ALSO TODAY'S. PET ME.",
        "MOM. PUZZLE LATER. ME NOW. FINE, BOTH. ME FIRST."
      ],
      "back": [
        "YOU LEFT! I NOTICED! I TOLD EVERYONE! LOUDLY!",
        "YOU'RE BACK! I TOOK YOUR SPOT. IT'S MINE NOW.",
        "FINALLY! I HAVE THINGS TO YELL."
      ],
      "place": [
        "YES! THAT WAS MY IDEA!",
        "GOOD ONE! GIVE ME THE CREDIT!",
        "NAILED IT! SPEAKING OF ME, HI!"
      ],
      "found": [
        "{name}! {name}! IT'S {name}! HI {name}!",
        "YOU FOUND {name}! NOW FIND ME!",
        "OH LOOK, {name}! ANYWAY, BACK TO ME!",
        "{name} IS GREAT! I'M BETTER! BUT {name} IS GREAT!",
        "IS THAT {name}?! I'M GOING TO SIT ON {name}!",
        "{name}! DID YOU BRING SNACKS?!",
        "MOVE OVER, {name}! I NEED THAT SQUARE!",
        "I SMELLED {name} FIRST! THAT COUNTS!"
      ],
      "mark": [
        "X! PUT ONE ON THE CATS!",
        "WHY ARE YOU LOOKING THERE? I'M OVER HERE.",
        "MARK IT! I'D LICK IT BUT IT'S A PHONE."
      ],
      "wrong": [
        "THAT'S OKAY! LOOK AT MY FACE INSTEAD!",
        "WRONG! DO IT AGAIN! I LIKED THE NOISE!",
        "NO! NOT THERE! THERE'S NO ME THERE!",
        "WRONG! QUICK! BLAME A CAT!"
      ],
      "hint": [
        "ASK ME! ASK ME! I DON'T KNOW! ASK ME ANYWAY!",
        "THE HINT IS ME. THE ANSWER IS ALSO ME."
      ],
      "undo": [
        "TAKE IT BACK! LIKE I NEVER DO!",
        "DO IT AGAIN! I LIKE WHEN THINGS MOVE!"
      ],
      "idle": [
        "YOU'RE NOT DOING ANYTHING! GREAT! SCRITCHES!!!!",
        "HELLO?! I'M BREATHING ON YOU! ON PURPOSE!",
        "I HAVE CLIMBED INTO YOUR BUSINESS."
      ],
      "win": [
        "WE DID IT! I DID IT! YOU HELPED!",
        "VICTORY! EVERYONE LOOK AT ME!",
        "BEST PUZZLE EVER! I WAS IN THE WAY THE WHOLE TIME!"
      ],
      "lose": [
        "AWW. COME HERE. NO, I'LL COME THERE. ALL OF ME.",
        "THE BOARD DID THAT. I'LL BARK AT IT.",
        "YOU LOST! I'M STILL HERE! SO REALLY YOU WON!"
      ]
    }
  });
  C.host.poke.steps[2].line = "That's it. I'm getting Gene.";
  C.host.poke.after = {"name":"Gene","art":"geneyell","line":"WHO'S GIVING OUT POKES?! ME NEXT! LEFT EAR!"};
  C.audio.sadVoices.push('gene');
  C.takeover = {"enabled":true,"name":"Gene","art":"geneyell","chance":0.02,"hash":"takeover","lines":["COMING THROUGH! NO REASON! BYE!","MOM! DID YOU MISS ME? I WAS RIGHT THERE!","IS THERE FOOD IN THIS PUZZLE?!","NOBODY MOVE! I FORGOT WHY I CAME IN HERE!"]};
  C.turn = {"art":"geneyell","title":"Turn me back!","text":"MOM! I'M FALLING OVER! HOLD ME UP!"};
  /* his part in the special moments */
  Object.assign(by(C.milestones, 'hash', 'fifty'), {"art":"geneyell","name":"Gene","quote":"{n} LEVELS! I COUNTED THEM MYSELF! I CAN'T COUNT!"});
  by(C.notes, 'id', 'christmas').text = "It's Christmas, Mom! We got you hints and a rescue. Gene already opened them.";
  C.parade.lead = "geneyell";
  var s = C.album.parade.script, i = s.map(function (x) { return x.line; }).indexOf("I felt something. It's passing. It passed.");
  s.splice.apply(s, [i + 1, 0].concat([{"name":"Gene","line":"IS THIS MY PARADE?! THIS IS MY PARADE!","at":"gene"},{"name":"Cunty","line":"And that's our budget."}]));
  Object.assign(by(C.minis.list, 'id', 'dinner'), {"art":"geneyell","name":"Gene","ask":"IT'S DINNER! EVERYBODY'S HUNGRY! TAP OR DRAG THE FOOD! START WITH ME!"});
  C.rescue.from.push({"name":"Gene","art":"geneyell","line":"I BROUGHT YOU A RESCUE! IT FLOATS! I CHEWED IT A LITTLE!"});
  C.rescue.used.push({"name":"Gene","art":"geneyell","line":"I SAVED YOU! I'M A HERO! SCRITCHES!"});
  by(C.parties, 'id', 'puppies').say = {"name":"Gene","art":"geneyell","line":"EIGHT PUPPIES?! WHO GAVE THEM MY SPOT?!"};
})();
