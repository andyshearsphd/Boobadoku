/*
 * BOOBADOKU: game settings
 * ------------------------------------------------------------
 * A doku-engine game. Words, critters, colors and the name live here. The drawings are in critters.js.
 * Never change `seed` or `title` once the game is in someone's hands: they name the saved progress.
 */
window.CONFIG = {

  /* Boobadoku's own version. Bumped on every push and shown on the front screen. */
  build: "v11",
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
    /* Dark mode: the starting choice, with a switch in Settings. Only what differs from the colors above. */
    mode: "dark",
    dark: {
      background: "#21162e",
      ink: "#130b1c",
      accent: "#ff86b3",
      accent2: "#e8b94a",
      card: "#352546",
      gradient: ["#21162e", "#2b1b3b", "#182636"],
      candy: ["#f0629a", "#f28a55", "#f2bd4e", "#3fc0a6", "#6f8df2", "#ab7cec"],
      palette: ["#d4607c", "#d98645", "#dcbc55", "#4c9a68", "#46b3b3", "#4a74c4", "#8259c2", "#c26bb8", "#94654e", "#a3bd62"],
      floaters: ["\u2B50", "\uD83D\uDC3E", "\uD83C\uDF19", "\u2728", "\uD83E\uDDB4"]
    },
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
    duo: { enabled: true, partner: "Tiddies", chance: 0.35, gap: 2600 },
    lines: {
      welcome: ["Oh look, Mom's back. Hide the good furniture.", "Well, well. Look what finally picked up the phone.", "Mom. We were just not missing you.", "Back for more? Some people never learn."],
      start: ["Try not to embarrass us, Mom.", "Go ahead. Impress me. I have all day.", "Squares, Mom. You've met them.", "I've seen your work. I'm seated anyway."],
      daily: ["New puzzle. Same Mom.", "The daily. You can be wrong on a schedule now.", "One a day, Mom. Like your bad ideas."],
      back: ["Oh, you're finishing something. Who are you?", "You left this here. With the other unfinished things.", "Back to the scene of the crime."],
      place: ["Huh. On purpose?", "Even a broken clock, Mom.", "Fine. That one can stay.", "Look at you, using your eyes."],
      mark: ["Ooh, an X. Very brave.", "Ruling things out. Like you did with good taste.", "Careful. That X has a family."],
      wrong: ["Interesting choice, Mom. Did you make it with your eyes closed?", "No. And I think you knew that.", "Bold. Wrong, but bold.", "She raised us, you know. Explains nothing. Explains everything."],
      hint: ["A hint? Already? The seat's still warm.", "Cheating with extra steps. Proud of you.", "Here. Don't tell people you know me."],
      undo: ["Take it back. Pretend we didn't see.", "Changing your story, Mom?", "Undo. If only it worked on your text messages."],
      idle: ["Take your time. I'm only aging.", "Is this a puzzle or a lease?", "The squares aren't going to confess, Mom.", "I've had naps shorter than this turn."],
      win: ["Well. Somebody alert the media.", "You did it. Don't make it a whole thing.", "A win. Frame it. You may not get another.", "I'm not clapping. I don't have the hands for it."],
      lose: ["And there it is.", "Out of lives. Saw it coming from the couch.", "Magnificent. Truly. Do it again, I missed some.", "Don't look at me. I voted against that square."],
      welcomeReply: ["Don't get excited. It's only Mom.", "I preferred the quiet."],
      startReply: ["My money's on the board.", "This should be good. For me."],
      dailyReply: ["Daily means this happens again tomorrow. Wonderful."],
      backReply: ["Don't make a fuss. She'll stay."],
      placeReply: ["Don't encourage her.", "One square. Settle down."],
      markReply: ["Riveting."],
      wrongReply: ["I'd help, but I'm enjoying this.", "Somebody write that down."],
      hintReply: ["Sure. Hand it all to her."],
      undoReply: ["The internet is forever, Mom. So am I."],
      idleReply: ["Wake me when something happens."],
      winReply: ["Enough. She'll get ideas.", "It's one puzzle."],
      loseReply: ["Finally, some entertainment."]
    },
    guests: [
      {
        name: "Tiddies", art: "tiddies",
        lines: {
          welcome: ["Mom's here! Everyone act disappointed.", "Oh good. Fresh material.", "Hello, Mother. You look like you have plans to lose."],
          start: ["Good luck. You'll want a lot of it.", "Go on, Mom. We're watching. Judgmentally.", "This one looks easy, so no pressure."],
          daily: ["Today's puzzle, served with today's disappointment.", "A daily! Commitment. From you.", "Fresh squares, Mom. Ruin them gently."],
          back: ["Welcome back. We didn't save your seat.", "Picking up where you left off, or starting the excuses?", "There she is. Finisher of some things."],
          place: ["Oh, that was actually right. Weird.", "Look at you go. Slowly.", "Lucky guess. I won't tell."],
          mark: ["An X. Thrilling television.", "Yes, Mom, not there. Genius.", "So careful. Who's watching? Oh. Us."],
          wrong: ["Oh, honey. No.", "Wrong. But you looked so sure.", "Mom. Mother. Ma'am.", "I'd call that a choice. Out loud. Repeatedly."],
          hint: ["A hint. How the mighty have peeked.", "Look over there, dear. No, with your glasses.", "Help has arrived. Again."],
          undo: ["Too late. It's in my memoir.", "Second thoughts? Try them first next time.", "Erase it all you like. I remember."],
          idle: ["The board isn't going to solve itself. We checked.", "Mom? Your turn. Still. Since Tuesday.", "I'd wait forever, but I've got a sunbeam at three."],
          win: ["Mom did it. I'm almost impressed. Almost.", "Well done, dear. Who helped?", "A win! Quick, before she tells everyone."],
          lose: ["Oh no. Anyway.", "That was painful. I watched the whole thing.", "Better luck next time. Or any luck."],
          welcomeReply: ["And yet here we sit, waiting.", "Be nice. For nearly a whole minute."],
          startReply: ["Ten treats says she hits Undo.", "Shh. I want to see this."],
          dailyReply: ["Same time tomorrow. I'll bring the sighing."],
          backReply: ["Let her have this."],
          placeReply: ["Wow. A whole square.", "Progress. Tiny, but progress."],
          markReply: ["Gripping stuff."],
          wrongReply: ["I wasn't going to say anything. That's a lie.", "Oh, Mom."],
          hintReply: ["We all saw that."],
          undoReply: ["Smooth. Nobody noticed. Everybody noticed."],
          idleReply: ["Some of us have nine lives and no time for this."],
          winReply: ["Cunty, smile. Just once. No? Fine.", "She did raise us. Some of it rubbed off."],
          loseReply: ["Now, now. She tried. Badly, but she tried."]
        }
      },
      {
        name: "Gene", art: "geneyell",
        weight: 1.6,
        lines: {
          welcome: ["MOVE. I'M HERE. IT'S ABOUT ME NOW.", "MOM! MOM! MOM! HI! LOOK AT ME! MOM!", "WERE THE CATS TALKING? ANYWAY, I'M TALKING."],
          start: ["I'LL SIT ON THIS ONE WITH YOU. ON YOU. ON IT.", "SCOOT OVER. I'M SUPERVISING.", "NEW PUZZLE! GREAT! WATCH ME WATCH IT!"],
          daily: ["DAILY PUZZLE! I'M IN YOUR LAP FOR IT!", "IS THIS TODAY'S? I'M ALSO TODAY'S. PET ME.", "MOM. PUZZLE LATER. ME NOW. FINE, BOTH. ME FIRST."],
          back: ["YOU LEFT! I NOTICED! I TOLD EVERYONE! LOUDLY!", "YOU'RE BACK! I TOOK YOUR SPOT. IT'S MINE NOW.", "FINALLY! I HAVE THINGS TO YELL."],
          place: ["YES! THAT WAS MY IDEA!", "GOOD ONE! GIVE ME THE CREDIT!", "NAILED IT! SPEAKING OF ME, HI!"],
          mark: ["X! PUT ONE ON THE CATS!", "WHY ARE YOU LOOKING THERE? I'M OVER HERE.", "MARK IT! I'D LICK IT BUT IT'S A PHONE."],
          wrong: ["WRONG! I KNEW IT! I DIDN'T SAY! I WAS BUSY BEING CUTE!", "MOM! IN FRONT OF MY FRIENDS! I DON'T HAVE FRIENDS! STILL!", "THAT'S OKAY! LOOK AT MY FACE INSTEAD!"],
          hint: ["ASK ME! ASK ME! I DON'T KNOW! ASK ME ANYWAY!", "THE HINT IS ME. THE ANSWER IS ALSO ME.", "HERE, LET ME STAND ON THE SCREEN."],
          undo: ["UNDO! NOW UNDO YOU LOOKING AWAY FROM ME!", "TAKE IT BACK! LIKE I NEVER DO!", "DO IT AGAIN! I LIKE WHEN THINGS MOVE!"],
          idle: ["YOU'RE NOT DOING ANYTHING! GREAT! PET ME!", "HELLO?! I'M BREATHING ON YOU! ON PURPOSE!", "I HAVE CLIMBED INTO YOUR BUSINESS."],
          win: ["WE DID IT! I DID IT! YOU HELPED!", "VICTORY! EVERYONE LOOK AT ME!", "BEST PUZZLE EVER! I WAS IN THE WAY THE WHOLE TIME!"],
          lose: ["AWW. COME HERE. NO, I'LL COME THERE. ALL OF ME.", "THE BOARD DID THAT. I'LL BARK AT IT.", "YOU LOST! I'M STILL HERE! SO REALLY YOU WON!"]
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
    unlockAll: false
  },

  text: {
    play: "Play", continueGame: "Continue", daily: "Daily puzzle", levels: "Levels",
    settings: "Settings", help: "How to play",
    winTitle: "You did it!", winTitles: ["You made it!", "You did it!", "Pawfect!"], loseTitle: "Out of bones!", loseText: "",
    next: "Next level", retry: "Try again", backToLevels: "Levels",
    loading: "Setting up the board...",
    allDone: "You finished every level!",
    celebrate: "{name} approves. Barely.",
    howTo: [
      "Every row gets exactly one critter.",
      "Every column gets one too.",
      "So does every colored region.",
      "Tap a square to put an X where a critter can't go. Double tap to place one there."
    ],
    noTouch: "No two critters can sit next to each other, not even diagonally.",
    tipDouble: "Tap to mark {mark}, double tap for a critter",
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
