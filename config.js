/*
 * BOOBADOKU: game settings
 * ------------------------------------------------------------
 * A doku-engine game. Words, critters, colors and the name live here. The drawings are in critters.js.
 * Never change `seed` or `title` once the game is in someone's hands: they name the saved progress.
 */
window.CONFIG = {

  /* Boobadoku's own version. Bumped on every push and shown on the front screen. */
  build: "v1",
  showVersion: true,

  title: "Boobadoku",
  subtitle: "Hosted by Cunty and Tiddies",
  seed: "boobadoku-2026",

  theme: {
    background: "#fff0f4",
    ink: "#3a1f3d",
    accent: "#c2185b",
    accent2: "#ffb300",
    card: "#ffffff",
    gradient: ["#fff0f4", "#fbe6f0", "#e6f4f3"],
    candy: ["#d81b60", "#f4511e", "#f9a825", "#00a896", "#3949ab", "#8e24aa"],
    /* bold jewel region colors, at least 10 */
    palette: ["#ff7a90", "#ffb347", "#ffd93d", "#57cc99", "#2ec4b6", "#4d8bf0", "#9b5de5", "#f15bb5", "#ff9770", "#80ed99"],
    font: 'ui-rounded, "SF Pro Rounded", -apple-system, system-ui, "Helvetica Neue", sans-serif',
    fontFile: "",
    icon: "assets/icon.png"
  },

  icons: {
    life: "\uD83E\uDDB4", hint: "\uD83D\uDCA1", undo: "\u21A9", mark: "\u00D7",
    confetti: ["\uD83D\uDC3E", "\uD83D\uDC96", "\u2728", "\uD83E\uDDB4", "\u2B50"],
    floaters: ["\uD83D\uDC3E", "\u2728", "\uD83D\uDC96", "\u2B50", "\uD83E\uDDB4"]
  },

  /* Each level deals its critters from this whole list (critterOrder shuffle). */
  critterOrder: "shuffle",
  cats: [
    { name: "Bella", art: "bella", color: "#c9a6f2", image: "", line: "" },
    { name: "Buttercup", art: "buttercup", color: "#c9a6f2", image: "", line: "" },
    { name: "Charley", art: "charley", color: "#c9a6f2", image: "", line: "" },
    { name: "Clyde", art: "clyde", color: "#c9a6f2", image: "", line: "" },
    { name: "Cunty", art: "cunty", color: "#c9a6f2", image: "", line: "" },
    { name: "Daisy", art: "daisy", color: "#c9a6f2", image: "", line: "" },
    { name: "Ellie", art: "ellie", color: "#c9a6f2", image: "", line: "" },
    { name: "Gary", art: "gary", color: "#c9a6f2", image: "", line: "" },
    { name: "Gene", art: "gene", color: "#c9a6f2", image: "", line: "" },
    { name: "Howard", art: "howard", color: "#c9a6f2", image: "", line: "" },
    { name: "Jack", art: "jack", color: "#c9a6f2", image: "", line: "" },
    { name: "Kelsey", art: "kelsey", color: "#c9a6f2", image: "", line: "" },
    { name: "Kody", art: "kody", color: "#c9a6f2", image: "", line: "" },
    { name: "Lucy", art: "lucy", color: "#c9a6f2", image: "", line: "" },
    { name: "Oliver", art: "oliver", color: "#c9a6f2", image: "", line: "" },
    { name: "Otis", art: "otis", color: "#c9a6f2", image: "", line: "" },
    { name: "Peggy", art: "peggy", color: "#c9a6f2", image: "", line: "" },
    { name: "Rex", art: "rex", color: "#c9a6f2", image: "", line: "" },
    { name: "Rikki", art: "rikki", color: "#c9a6f2", image: "", line: "" },
    { name: "Roger", art: "rogerbird", color: "#c9a6f2", image: "", line: "" },
    { name: "Roger", art: "rogerdog", color: "#c9a6f2", image: "", line: "" },
    { name: "Simon", art: "simon", color: "#c9a6f2", image: "", line: "" },
    { name: "Ted", art: "ted", color: "#c9a6f2", image: "", line: "" },
    { name: "Tiddies", art: "tiddies", color: "#c9a6f2", image: "", line: "" },
    { name: "Toby", art: "toby", color: "#c9a6f2", image: "", line: "" },
    { name: "Tyson", art: "tyson", color: "#c9a6f2", image: "", line: "" },
    { name: "Zack", art: "zack", color: "#c9a6f2", image: "", line: "" }
  ],
  photoShape: "rounded",

  /* ---------- The hosts: Cunty and Tiddies heckle, Gene barges in ---------- */
  host: {
    enabled: true,
    name: "Cunty",
    art: "cunty",
    images: [],
    photoChance: 0,
    hostChance: 0.35,
    duo: { enabled: true, partner: "Tiddies", chance: 0.6, gap: 2600 },
    lines: {
      welcome: ["Oh look, Mom is back.", "Well, well. Mom decided to grace us.", "Back again? Brave."],
      start: ["Let's see if you can do this one.", "Try not to embarrass us, Mom.", "Deep breath. Not that it will help."],
      daily: ["Today's puzzle. Same you, though.", "A fresh puzzle for a stale routine.", "The daily. Don't act surprised."],
      back: ["Oh, you remembered where you left off.", "Finish what you started, Mom.", "Back to the scene of the crime."],
      place: ["Huh. That one was fine.", "Even a broken clock.", "Fine. Keep going."],
      mark: ["Ruling things out. Very scientific.", "Marking squares. Riveting.", "Careful with that X, Mom."],
      wrong: ["Bold choice. Wrong, but bold.", "Nope.", "I'd say try again, but I've seen how that goes."],
      hint: ["A hint? Already?", "Needing help, are we?", "Here. Don't get used to it."],
      undo: ["Taking it back? Typical.", "Changing your mind, Mom?", "Undo. The mark of a champion."],
      idle: ["Hello? Anyone in there?", "Thinking is allowed to be faster, Mom.", "I could take a nap during this."],
      win: ["Well. Look at that.", "Fine, you did it. Don't let it go to your head.", "A win. I'm as shocked as you are."],
      lose: ["And there it is.", "Out of lives. I saw that coming.", "Try again. We'll wait. Unfortunately."],
      winReply: ["Don't encourage her.", "Easy, it's one puzzle.", "I've seen better. And worse."],
      loseReply: ["Ha. Finally, some honesty.", "I'm not saying I told you so. I'm thinking it loudly."],
      wrongReply: ["Thank you for noticing.", "That's what I said."],
      placeReply: ["Don't get excited.", "One square. Settle down."]
    },
    guests: [
      {
        name: "Tiddies", art: "tiddies",
        lines: {
          welcome: ["Mom's here! Quick, look busy.", "Oh good, someone to critique.", "Hello, Mom. You look determined."],
          start: ["Good luck. You'll need it.", "Go on, Mom. We're watching. Closely.", "This one looks hard. Just saying."],
          daily: ["The daily puzzle! How exciting for you.", "One a day, Mom. Pace yourself.", "Today's puzzle is waiting. So are we."],
          back: ["Back so soon? We barely missed you.", "Welcome back. We saved your seat. Reluctantly.", "Pick up where you left off, dear."],
          place: ["Oh, that was actually right.", "Look at you go.", "Lucky guess?"],
          mark: ["An X! Thrilling.", "Ruling it out. How very careful of you.", "Whatever you say, Mom."],
          wrong: ["Oh dear. That's one way to do it.", "Wrong. But you looked so confident.", "Mom, no."],
          hint: ["A hint. How humbling.", "Fine. Look over here, Mom.", "Peeking already? Shameless."],
          undo: ["Second thoughts? Smart.", "Undo it before anyone sees.", "Too late, we saw."],
          idle: ["Are you still with us, Mom?", "The board isn't going to solve itself.", "Take your time. We have nothing but time."],
          win: ["Mom did it! I'm almost impressed.", "Well done, dear. Truly. Mostly.", "A win! Someone alert the neighbors."],
          lose: ["Oh no. Anyway.", "Better luck next time, Mom.", "That was painful to watch. I watched anyway."],
          winReply: ["I'm so proud I could almost mean it.", "That was adorable, Mom.", "Cunty, smile. Just once."],
          loseReply: ["Poor thing. Try again, Mom.", "I'd say it's not your fault, but it is."],
          wrongReply: ["I'm just saying what we're all thinking.", "Oh, Mom."],
          placeReply: ["Wow. A real square.", "Progress! Tiny, but progress."]
        }
      },
      {
        name: "Gene", art: "gene",
        weight: 1.6,
        lines: {
          welcome: ["MOM! IT'S ME! GENE! YOU CAN STOP LOOKING!", "I'M THE BEST PART OF THIS GAME. YOU'RE WELCOME.", "HELLO, MOM! I MISSED ME. I MEAN YOU."],
          start: ["WATCH ME. I MEAN, WATCH THE BOARD. BUT ALSO ME.", "LET'S GO, MOM! I'LL SUPERVISE LOUDLY.", "THIS ONE'S EASY. FOR ME. GOOD LUCK."],
          daily: ["DAILY PUZZLE! MY FAVORITE! BECAUSE I'M IN IT!", "TODAY'S PUZZLE IS BETTER WITH ME HERE.", "MOM! PUZZLE! NOW! I'M BORED!"],
          back: ["YOU CAME BACK! OF COURSE YOU DID. I'M GREAT.", "FINALLY! I WAS STARTING TO FEEL UNAPPRECIATED!", "WELCOME BACK. I HAD NOTHING TO DO. TERRIBLE."],
          place: ["THAT WAS ALMOST AS GOOD AS ME!", "YES! DO IT AGAIN! MORE! ME TOO!", "GOOD GIRL, MOM. OR GOOD BOY. WHATEVER."],
          mark: ["X! MY FAVORITE LETTER! IT'S NOT IN MY NAME!", "MARK IT! MARK ME! JUST KIDDING. OR AM I.", "SCRIBBLE ALL YOU WANT. I'M STILL ON TOP."],
          wrong: ["WOW. THAT WAS TERRIBLE. I LOVE IT.", "WRONG! I MEAN, SO CLOSE. NOT REALLY.", "MOM! HOW COULD YOU! IN FRONT OF ME!"],
          hint: ["A HINT? ASK ME! I KNOW EVERYTHING!", "I'D HELP BUT I'M BUSY BEING FANTASTIC.", "OVER THERE! NO, THERE! I POINT WELL."],
          undo: ["TAKE IT BACK! I'LL PRETEND I DIDN'T SEE.", "UNDO! BRILLIANT! I INVENTED THAT.", "CHANGE YOUR MIND ALL YOU WANT, MOM."],
          idle: ["HELLO?! I'M RIGHT HERE! PAY ATTENTION TO ME!", "MOM! THE BOARD! OR ME! EITHER!", "I'M GETTING SLEEPY AND LOUD. IT'S A LOT."],
          win: ["WE DID IT! I MEAN ME! AND YOU! MOSTLY ME!", "VICTORY! PUT ME ON THE POSTER!", "BEST. PUZZLE. EVER. BECAUSE I WAS HERE."],
          lose: ["AWW. I'LL STILL LOVE YOU. LOUDLY.", "NOT YOUR FAULT. THE BOARD IS JEALOUS OF ME.", "TRY AGAIN! I BELIEVE IN YOU! AND ME!"]
        }
      }
    ]
  },

  /* ---------- Sounds (synthesized; tune by ear) ---------- */
  audio: {
    voices: {
      "default": {f: 600, d: 0.35, g: 1, bend: 1.25},
      cunty: {f: 520, d: 0.4, g: 1, bend: 1.2},
      tiddies: {f: 760, d: 0.3, g: 1.1, bend: 1.3},
      gene: {f: 150, d: 0.5, g: 1.3, style: "bark"},
      ada: {f: 450, d: 0.3, g: 1, style: "bark"},
      annie: {f: 260, d: 0.4, g: 1, style: "bark"},
      bear: {f: 120, d: 0.55, g: 1.2, style: "bark"},
      bernard: {f: 220, d: 0.45, g: 1, style: "bark"},
      crosby: {f: 520, d: 0.3, g: 1, style: "bark"},
      duke: {f: 180, d: 0.5, g: 1, style: "bark"},
      flippy: {f: 240, d: 0.4, g: 1, style: "bark"},
      maggie: {f: 380, d: 0.32, g: 1, style: "bark"},
      mollie: {f: 190, d: 0.45, g: 1, style: "bark"},
      stanley: {f: 240, d: 0.4, g: 1, style: "bark"},
      victor: {f: 110, d: 0.6, g: 1.2, style: "bark"},
      waylon: {f: 170, d: 0.5, g: 1, style: "bark"}
    },
    sadVoices: ["cunty", "tiddies", "gene"]
  },

  /* ---------- Cameos: a chance after each round that a visiting dog takes the bubble ---------- */
  cameos: [
    { name: "Ada", art: "ada", chance: 0.03, hash: "ada", line: "Hi, Mom! Just passing through." },
    { name: "Annie", art: "annie", chance: 0.03, hash: "annie", line: "Wrinkles are a lifestyle, Mom." },
    { name: "Bear", art: "bear", chance: 0.03, hash: "bear", line: "Big dog, coming through." },
    { name: "Bernard", art: "bernard", chance: 0.03, hash: "bernard", line: "Three colors and all of them handsome." },
    { name: "Crosby", art: "crosby", chance: 0.03, hash: "crosby", line: "Small, but I have opinions." },
    { name: "Duke", art: "duke", chance: 0.03, hash: "duke", line: "Hi, Mom! Don't mind me." },
    { name: "Flippy", art: "flippy", chance: 0.03, hash: "flippy", line: "Hi, Mom! Happy to be here." },
    { name: "Maggie", art: "maggie", chance: 0.03, hash: "maggie", line: "Small, spotted and here." },
    { name: "Mollie", art: "mollie", chance: 0.03, hash: "mollie", line: "Did someone say snacks? I am extremely fluffy." },
    { name: "Stanley", art: "stanley", chance: 0.03, hash: "stanley", line: "Yes, I look like Charley. I am the handsome one." },
    { name: "Victor", art: "victor", chance: 0.03, hash: "victor", line: "Tall dog, floppy ears, coming through." },
    { name: "Waylon", art: "waylon", chance: 0.03, hash: "waylon", line: "Hi, Mom! Keep going, I'm just visiting." }
  ],

  rare: { enabled: false, name: "Gene", art: "gene", chance: 0.001, hash: "rare", line: "Wait, *Gene* is on the board?!" },

  about: { photo: "", caption: "", paragraphs: [] },

  rules: {
    allowDiagonalTouch: false,
    lives: 3, hints: 1, hintCap: 3,
    autoMarks: false,
    controls: "cycle",
    unlockAll: false,
    doubleTapMs: 220
  },

  text: {
    play: "Play", continueGame: "Continue", daily: "Daily puzzle", levels: "Levels",
    settings: "Settings", help: "How to play",
    winTitle: "You did it!", loseTitle: "Out of bones!", loseText: "",
    next: "Next level", retry: "Try again", backToLevels: "Levels",
    loading: "Setting up the board...",
    allDone: "You finished every level!",
    celebrate: "{name} approves. Barely.",
    howTo: [
      "Place exactly one critter in every row.",
      "Place exactly one critter in every column.",
      "Place exactly one critter in every colored region.",
      "Tap a square to mark where a critter can not be. Tap again to place one."
    ],
    noTouch: "Critters can not touch each other, not even at the corners.",
    tipCycle: "Tap to mark {mark}, tap again for a critter",
    tipDouble: "Tap to mark {mark}, double tap to place a critter",
    smartWrap: true,
    combo: ["", "", "Nice!", "Great!", "Awesome!", "Wonderful!", "Amazing!", "UNREAL!"]
  },

  levels: [{"size": 4, "starter": true, "maxTier": 2, "title": "Level 1", "message": "", "image": ""}, {"size": 4, "starter": true, "maxTier": 2, "title": "Level 2", "message": "", "image": ""}, {"size": 5, "starter": true, "maxTier": 2, "title": "Level 3", "message": "", "image": ""}, {"size": 5, "starter": true, "maxTier": 3, "title": "Level 4", "message": "", "image": ""}, {"size": 5, "starter": true, "maxTier": 3, "title": "Level 5", "message": "", "image": ""}, {"size": 5, "starter": true, "maxTier": 3, "title": "Level 6", "message": "", "image": ""}, {"size": 6, "starter": true, "maxTier": 3, "title": "Level 7", "message": "", "image": ""}, {"size": 6, "starter": true, "maxTier": 3, "title": "Level 8", "message": "", "image": ""}, {"size": 6, "starter": true, "maxTier": 4, "title": "Level 9", "message": "", "image": ""}, {"size": 6, "starter": true, "maxTier": 4, "title": "Level 10", "message": "", "image": ""}, {"size": 6, "starter": false, "maxTier": 4, "title": "Level 11", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 12", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 13", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 14", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 15", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 16", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 17", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 18", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 19", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 20", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 21", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 22", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 23", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 24", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 25", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 26", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 27", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 28", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 29", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 30", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 31", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 32", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 33", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 34", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 35", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 36", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 37", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 38", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 39", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 40", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 41", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 42", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 43", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 44", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 45", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 46", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 47", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 48", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 49", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 50", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 51", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 52", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 53", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 54", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 55", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 56", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 57", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 58", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 59", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 60", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 61", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 62", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 63", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 64", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 65", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 66", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 67", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 68", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 69", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 70", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 71", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 72", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 73", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 74", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 75", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 76", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 77", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 78", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 79", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 80", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 81", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 82", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 83", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 84", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 85", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 86", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 87", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 88", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 89", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 90", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 91", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 92", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 93", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 94", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 95", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 96", "message": "", "image": ""}],

  daily: { enabled: true, size: 7, messages: [] },

  finale: {
    every: 100,
    hash: "finale",
    buttonLabel: "A little something",
    title: "You Won!",
    sub: "(or at least you beat {n} levels)",
    quote: "A hundred levels, Mom. Even we are a little impressed.",
    more: "We know you'll want to play more.",
    playOn: "Play on"
  },
  milestones: []
};
