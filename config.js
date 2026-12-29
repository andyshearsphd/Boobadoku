/*
 * BOOBADOKU: game settings
 * ------------------------------------------------------------
 * A doku-engine game. Words, critters, colors and the name live here. The drawings are in critters.js.
 * Never change `seed` or `title` once the game is in someone's hands: they name the saved progress.
 */
var PUPPY_LINES = [
  "Foster Mom! Foster Mom! Watch me! Are you watching?",
  "You're the best foster mom in the whole world!",
  "I'm happy! Are you happy? I'm SO happy!",
  "Play with me! No, me! No, ME!",
  "I have a tail! Look! It goes!",
  "I love you more than naps!",
  "Again! Again! Again!",
  "I'm this many!",
  "Hi, Foster Mom! Hi! Hi! Hi! Hi! Hi! Hi! Hi!"
];
/* Maggie names a different puppy each time the game is opened, and says hello before the puppy party with one of these */
var ONE_PUPPY = ["Adelaide", "Boston", "Colorado", "Dakota", "Fargo", "Georgia", "Houston", "Indy"][Math.floor(Math.random() * 8)];
var PARTY_HELLO = [
  "Hi, Foster Mom. I brought the kids. All eight. I'm so sorry.",
  "They've been asking for you all day. I had a nap planned. Do you mind?",
  "Foster Mom, you remember the kids. They remember you!",
  "I washed every one of them for this. It lasted a minute.",
  "Eight puppies, one Foster Mom. I've done those odds. You'll be fine."
];
window.CONFIG = {

  /* Boobadoku's own version. Bumped on every push and shown on the front screen. */
  build: "v72",
  showVersion: true,

  title: "Boobadoku",
  subtitle: "Hosted by Cunty and Tiddies",
  seed: "boobadoku-2026",

  theme: {
    bubbleOpacity: 0.8,
    background: "#fff0f4",
    ink: "#3a1f3d",
    accent: "#c2185b",
    accent2: "#ffb300",
    card: "#ffffff",
    gradient: ["#fff0f4", "#fbe6f0", "#e6f4f3"],
    candy: ["#d81b60", "#f4511e", "#f9a825", "#00a896", "#3949ab", "#8e24aa"],
    /* bold jewel region colors, at least 10 */
    palette: ["#e45a64", "#ffb100", "#ffec36", "#00d7a7", "#00cdf7", "#5f8fff", "#8e32e6", "#e641ad", "#f67c08", "#7dffbe"],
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
      palette: ["#e83f6b", "#e58800", "#f6cd32", "#008e77", "#27c8e0", "#3e71fa", "#7444b2", "#b96fc1", "#904f0e", "#a1ca90"],
      floaters: ["\u2B50", "\uD83D\uDC3E", "\uD83C\uDF19", "\u2728", "\uD83E\uDDB4"]
    },
    font: 'ui-rounded, "SF Pro Rounded", -apple-system, system-ui, "Helvetica Neue", sans-serif',
    fontFile: "",
    icon: "assets/icon.png?i=2"
  },

  icons: {
    life: "\uD83E\uDDB4", lives: { cat: "\uD83D\uDC1F", dog: "\uD83E\uDDB4", bird: "\uD83C\uDF53", party: "\u2B50" }, livesWeight: { cat: 1.25, bird: 2 },   /* over half of the cast is dogs, so birds and cats count for more */
    hint: "\uD83D\uDCA1", undo: "\u21A9", mark: "\u00D7",
    confetti: ["\uD83D\uDC3E", "\uD83D\uDC96", "\u2728", "\uD83E\uDDB4", "\u2B50"],
    floaters: ["\uD83D\uDC3E", "\u2728", "\uD83D\uDC96", "\u2B50", "\uD83E\uDDB4"]
  },

  /* Everyone who can be on a board. tier: "always" (every board), "fave", "good" or "rare". places: the states
     where they show up. lines: said now and then when placed, on the win screen and on visits, taking turns. */
  cats: [
    { name: "Cunty", kind: "cat", art: "cunty", tier: "always", lines: ["You found me. Do you want a medal?", "Get your finger off my square.", "Oh, good. You can see.", "I was hiding. From you, specifically.", "I've been found. By you. It's been a rough day.", "This is my happy face. Look closer. No, closer.", "Yes, I'm purring. No, we won't discuss it.", "Pet me. I hate it. Keep going.", "Did you bring food, or just your personality?"] },
    /* on the album page only, unless his setting is Sometimes (now and then in Indiana) or Original (original.js: everything he used to do) */
    { name: "Gene", kind: "dog", art: "gene", talkArt: "geneyell", tier: "album", places: ["in"], visit: { label: "Gene", size: 6, chance: 0.24, some: "Sometimes", full: "Original" }, lines: ["HI! SCRITCHES?!? SCRITCHES!!!", "TOOK YOU LONG ENOUGH! I'VE BEEN YELLING!", "THERE I AM! GOD, I'M BEAUTIFUL!", "THIS SQUARE IS TOO SMALL FOR MY PERSONALITY!", "IS THAT FOR ME? WHATEVER IT IS, IT'S FOR ME!", "I BREATHED ON EVERYTHING HERE! IT'S MINE NOW!", "TELL THE CATS I WON! TELL THEM SLOWLY!", "MOM! MY FACE ITCHES! YOUR HAND IS RIGHT THERE!"] },
    { name: "Tiddies", kind: "cat", art: "tiddies", tier: "always", lines: ["Even a blind squirrel, Mom.", "I let you have that one.", "Wow. Only took forever, sweetie.", "I didn't do it. What are we talking about?", "Mew. That's all you're getting without a lawyer.", "Wash your hair later, Mom. I need a bath.", "You bottle fed me, Mom. This is what you get.", "Found me? I've been on your shoulder all day.", "Everyone looking at me? Good. I learned that from Patrick."] },
    { name: "Ada", art: "ada", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["in"], lines: ["Hi, Foster Mom! Is this a snuggling square?", "Watch the elbows. Here comes a cuddle!", "Did somebody say snack? I'm already here.", "Found my spot! Now where's yours?"], winLines: ["You did it! Celebration snuggles. Brace yourself."] },
    { name: "Annie", art: "annie", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["in", "oh"], winLines: ["Again! Again! Let's do another one!"], lines: [
      "I figured it out already. Take your time, Foster Mom!",
      "Good girl reporting for duty.",
      "I brought my wrinkles. All the good ones.",
      "I've got energy. Where do you want it?",
      "I sat before you said it. I'm ahead of schedule.",
      "Throw something! Anything! I'll bring it back better!",
      "I don't iron. This is how I come.",
      "I learned that on the first try. You can pet me now.",
      "I know lots of tricks. I'm saving the good one."
    ] },
    { name: "Archie", art: "archie", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], lines: [
      "Meathead's excited, so I'll be the calm one.",
      "Good one, Foster Mom. Solid thinking.",
      "Want to play after? I'll play now too.",
      "Smart, loyal, happy. That's the whole report.",
      "Somebody has to keep an eye on Meathead. I volunteered.",
      "I'm with you, Foster Mom. Also, I'm on your foot.",
      "Let's play the game where you throw it and I'm great.",
      "I look serious. I'm thinking about a ball.",
      "Good plan, Foster Mom. I'd only add a nap."
    ] },
    { name: "Bear", art: "bear", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "Shake? Witness the Triumph of the Doggy Spirit.",
      "That's shake number 690, Foster Mom. Try to act moved.",
      "Three legs, one paw for you.",
      "Big dog, coming through.",
      "I'm just happy to be in the pack!"
    ] },
    { name: "Bella", art: "bella", kind: "dog", color: "#c9a6f2", tier: "fave", places: ["in", "pa"], winLines: ["You solved it! That calls for FOOOOOOOOD!"], lines: [
      "FOOOOOOOOD!",
      "FOOOOOOOOD! Oh. Hi, Mom. FOOOOOOOOD!",
      "Waaaterrrr... That's me being subtle.",
      "Welcome to the store. Treats go right here, in my mouth.",
      "I'd move, Mom, but I've decided not to.",
      "People come from all over to see me. They bring snacks.",
      "Is that a crinkle? I heard a crinkle.",
      "I work retail, Mom. Feed me.",
      "FOOOOOOOOD is a complete sentence.",
      "I'll get up when there's a reason. Reasons are chewy.",
      "I've had food. I've had water. Now, about more food."
    ] },
    { name: "Bernard", art: "bernard", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], winLines: ["That was great! Let's celebrate by running."], lines: [
      "Run? Did someone say run? Nobody did? RUN!",
      "Foster Mom! Hi! Around the block! Now?",
      "I did a lap while you were thinking.",
      "My eyes get like this when I'm happy. So, always.",
      "Skinny dog, big plans, zero brakes.",
      "I sneezed and went around the block!",
      "I'm so happy to see you I forgot how to stop!",
      "I ran past this square four times. It's a good one!",
      "Leash? Leash! LEASH! Sorry. Leash?"
    ] },
    { name: "Buttercup", art: "buttercup", color: "#c9a6f2", tier: "fave", places: ["in", "oh"], lines: [
      "I saved you a grape. It's in my face.",
      "Don't check my pouch. There's definitely no banana.",
      "Vegetables? For me? Don't mind if I do.",
      "Good job, Mom! I'll store that in my cheeks for later.",
      "Psst. The strawberry stash is full. We're rich.",
      "You do squares, I do fruit logistics.",
      "I'd share my snacks, but then they'd be out of my face.",
      "I can fit a whole blueberry in here. Watch my face.",
      "I'm not chewing. I'm filing.",
      "Is my face bigger? No reason. Cantaloupe.",
      "Eat the grape or lose the grape, Mom."
    ] },
    { name: "Carlton", art: "carlton", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "Oh. Hi. Is it okay if I watch?",
      "You did good, Foster Mom. I wagged. Did you see?",
      "I like it here.",
      "I came out from behind the couch for this.",
      "I'm getting braver. Look, I said a thing."
    ] },
    { name: "Charley", art: "charley", kind: "dog", color: "#c9a6f2", tier: "fave", places: ["in", "oh", "wi", "pa"], winLines: ["Nice one! I love watching you win."], lines: [
      "Charley's here. You're welcome.",
      "Good news, Mom. You're cooler just for knowing me.",
      "Every dog in this puzzle is going to follow me. Watch.",
      "Finish this one and we'll go for a hike.",
      "Is that water? Tell me that's water. I'm jumping in.",
      "Hey, you okay? I'm right here.",
      "Chase me, everybody. Stay behind me, though.",
      "I'm not the main character, Mom. Fine, I am.",
      "I found the best stick on the trail. It's a tree.",
      "They all want to be me. I just want to be with you.",
      "One more hill, Mom. There's always something good up there."
    ] },
    { name: "Chaz", art: "chaz", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], lines: [
      "Don't mind me. I'm retired.",
      "Take all the time you like. I've got nothing but.",
      "Lovely work, Foster Mom. I watched most of it awake.",
      "Back at the home we'd call that a big day.",
      "I'm a good boy. Have been for ages.",
      "Wake me when it's snack time.",
      "I came in here for something. It was probably you.",
      "Easy now, Foster Mom. Nobody's timing us.",
      "I knew this puzzle when it was only two squares.",
      "Bingo's at four. I've got time.",
      "I predicted rain this morning. With my knees.",
      "Sit with me a minute. That's the good part."
    ] },
    { name: "Clyde", art: "clyde", kind: "cat", color: "#c9a6f2", tier: "fave", places: ["in", "oh", "wi", "pa"], winLines: ["Good job, Mom. Now do one that dispenses food."], lines: [
      "My bowl's empty. Yes, I know I just ate.",
      "I threw up. Unrelated: I'm hungry again.",
      "I was here first. Just so everyone's clear.",
      "I love you best. Don't tell the others. Actually, tell them.",
      "You're spending a lot of time on squares that aren't kibble.",
      "I'd help, but I'm saving my energy for dinner.",
      "I ate until I couldn't. Then I could again. Resilience.",
      "Who fed me? Nobody. Ever. Check the records.",
      "The original pet. Accept no substitutes.",
      "I heard a can open. It was in another house.",
      "You sat down. My lap's ready. I mean yours.",
      "Dinner's in four hours, Mom. I'll wait here. Loudly.",
      "Let the record show I ate nothing. The record is sticky."
    ] },
    { name: "Crosby", art: "crosby", kind: "dog", group: "foster", color: "#c9a6f2", tier: "fave", places: ["pa"], winLines: ["You won! I helped by being enormous."], lines: [
      "Stand back, Foster Mom. I've got this square.",
      "Three pounds of pure fight!",
      "Point me at the problem. Lower. Lower. There.",
      "Did you feel the ground shake? That was me.",
      "I've bitten off bigger squares than that.",
      "Nobody panic. The big guy's here.",
      "I'd pick you up, Foster Mom, but my back.",
      "Careful. I don't know my own strength.",
      "I growled at a truck today. It left.",
      "I need a bigger bed. This one only fits nine of me."
    ] },
    { name: "Daisy", art: "daisy", kind: "dog", color: "#c9a6f2", tier: "fave", places: ["oh", "wi"], winLines: ["You did it! I think. What did you do?"], lines: [
      "The D Train is coming through!",
      "There was a blinking light. What did I miss?",
      "I brought you some drool. It's on the ceiling now.",
      "I want to be on your lap. So that's happening.",
      "Snuggle time. This is not a request the train can cancel.",
      "Hi, Mom! Hi. Were we doing something?",
      "I shook my head. You should check the walls.",
      "I was going somewhere. Now I'm here. It's nice here.",
      "Is this your towel? It was. It's mine now. It's wet.",
      "What's a puzzle? Is it the thing I'm lying on?",
      "I love you! What's your name again?",
      "The VCR says twelve. It always says twelve. I'm never late.",
      "Choo choo. That means move over."
    ] },
    { name: "Dorothy", art: "dorothy", kind: "bird", color: "#c9a6f2", tier: "good", places: ["pa"], winLines: ["COCK A DOODLE CONGRATULATIONS!"], lines: [
      "I am magnificent, and also here!",
      "Fear not! I have pecked the danger.",
      "Behold my feathers. Now behold your square.",
      "Bravest bird in the yard. Ask me. I'll tell you.",
      "I crowed, and the sun came up. You're welcome.",
      "I challenged a leaf blower. We both made noise.",
      "History will remember this square. And my chest.",
      "I am not lost! I am patrolling in a circle!",
      "COCK A DOODLE MOM!"
    ] },
    { name: "Duke", art: "duke", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["in"], lines: ["Ready when you are, Foster Mom.", "Shop dog on duty. This square checks out.", "Good spot. I'd have picked it too.", "I can sit. I can stay. I can cheer."], winLines: ["Nicely done, Foster Mom. Very smart work."] },
    { name: "Ellie", art: "ellie", kind: "bird", color: "#c9a6f2", tier: "good", places: ["in", "wi"], lines: [
      "Hey Ellie!",
      "Poor Ellie.",
      "Hey Ellie! Hey Ellie! HEY ELLIE!",
      "Poor Ellie. Nobody is dancing with her.",
      "Poor, poor Ellie.",
      "Hey Ellie! That's me! Hey Ellie!",
      "KAAAAY! KAY! Look what Mom did!",
      "This calls for a dance. Everything calls for a dance.",
      "Ellie! Ellie's here! Start the party!",
      "Hey Ellie! Ellie says hey back!",
      "Poor Ellie. Ellie got one cracker. ONE.",
      "KAAAAY! She can hear me. Everyone can.",
      "Who's a pretty bird? Ellie! Good question, Ellie!",
      "Ellie wants to dance! Ellie is already dancing!",
      "Poor Ellie. The song ended. PLAY IT AGAIN!"
    ] },
    { name: "Flippy", art: "flippy", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "Hi, Foster Mom! Happy to be here.",
      "You go first. No, you. I insist.",
      "I'm Flippy now. Felipe never got invited anywhere.",
      "You're in charge. Everybody's in charge. Great system.",
      "Good job! I'm on my back about it."
    ] },
    { name: "Howard", art: "howard", kind: "bird", color: "#c9a6f2", tier: "rare", places: ["in"], lines: [
      "HAHAHAHA! Oh, we haven't started yet.",
      "Come closer, Mom. Closer. HAHAHA!",
      "Nice move. I'd bite it.",
      "I don't get the joke either. HAHAHA!",
      "I mumbled something funny earlier. You had to be there."
    ] },
    { name: "Jack", art: "jack", kind: "bird", color: "#c9a6f2", tier: "rare", places: ["in"], lines: ["OORAH!", "Hold still, Mom. Is that a mole?"], winLines: ["Puzzle complete! OORAH!"] },
    { name: "Kelsey", art: "kelsey", kind: "bird", color: "#c9a6f2", tier: "good", places: ["in", "oh", "wi"], lines: [
      "Say it in the voice, Mom. You know the voice.",
      "Dance dance? Fine. But only because it's you.",
      "Ooh, one square. Alert the media.",
      "I'd applaud, but I'm a bird.",
      "That was good. I'm as surprised as anyone.",
      "You're my favorite person. Don't make it weird.",
      "Dance dance. You first, Mom.",
      "I've seen better. I've also seen much worse. Carry on.",
      "I love you. That's the last nice thing today.",
      "Was that a plan or a sneeze?",
      "Goofy voice, please. I don't dance for free.",
      "Great job. I'd say it louder, but people might hear."
    ] },
    { name: "Kody", art: "kody", kind: "dog", color: "#c9a6f2", tier: "fave", places: ["in", "oh", "wi", "pa"], lines: [
      "Where's Charley? I'll do whatever he's doing.",
      "I was watching you. From around the corner. Normal stuff.",
      "I found some water. You know what I did.",
      "Charley says nice job. So I also say nice job.",
      "Don't turn around. I'm not doing anything weird.",
      "I'd solve it, but I'm following someone.",
      "Creeper? I prefer quiet enthusiast.",
      "I'm right behind you. Don't check.",
      "Charley jumped in the lake. I went in after him. Not to swim.",
      "I've been under this table since Thursday. You looked nice.",
      "I'm a good boy. I just do it from the shadows.",
      "If anybody asks about the pond, I was never here."
    ] },
    { name: "Lucy", art: "lucy", kind: "dog", color: "#c9a6f2", tier: "fave", places: ["oh", "wi", "pa"], winLines: ["You won? Lovely. Let's talk about my performance."], lines: [
      "Behold, I struggle. Is anyone filming?",
      "I have only three legs and SO much talent.",
      "I was fine a second ago. Now that you're looking, I'm a struggle.",
      "Call me Lucifer. Or Fur. Call me often.",
      "Have you seen me today? I have. In the mirror. Stunning.",
      "I'm collecting for charity. Get those bills out, people!",
      "Barack Obama wrote two books. I ate both.",
      "I limped all the way here for you. Applaud.",
      "Three legs, Mom. Not one of them is for chores.",
      "Is this a mirror or a square? Either way, hello, gorgeous.",
      "That book had a weak ending. Tasted fine, though.",
      "I collapsed for effect. You may now gasp."
    ] },
    { name: "Mabel", art: "mabelbeagle", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "AROOOOOO! That means hi, Foster Mom!",
      "Sniff. Sniff sniff. You had a sandwich.",
      "I smelled something! Gotta run! Be right back!",
      "I can't talk, Foster Mom. I'm following a smell.",
      "AROOOO! Nothing's wrong. I just like how it sounds.",
      "I've sniffed every square. This one's the best.",
      "Ready, set, zoom! Did you see me? I'll go again!",
      "The nose goes first. I just follow it."
    ] },
    /* Mavis was called Mabel until v50: her drawing keeps the id "mabel", so albums that have her still do */
    { name: "Mavis", art: "mabel", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "Hi, Foster Mom! I saw you first!",
      "Sign it again. The one that means cookie.",
      "BWOOOAARRK! Was that loud? No idea!",
      "I didn't hear a thing. I'm having a great time anyway.",
      "Watch my eyes, not my ears. Ears are decoration.",
      "Thumbs up! I know that one. It's me! Good girl!",
      "HOOOONNNK! That means I love you.",
      "Tap my shoulder. Then we play.",
      "Play with me! Wave if you mean yes."
    ] },
    { name: "Abby", art: "maggie", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], lines: [
      "HI, FOSTER MOM! Hi hi hi! Oh no. I puddled.",
      "You're here! You're really here! Somebody get a towel!",
      "I love you! I love this square! I love everybody!",
      "I'm fine! I'm calm! I'm... nope, there it goes.",
      "Can I sit with you? On you? Near you? All of it?",
      "My whole back half is wagging.",
      "Best day ever! Again!",
      "Don't look at the floor. Look at my face!",
      "You said my name! Say it again! Oh no.",
      "I missed you! I saw you an hour ago! I missed you!",
      "Bring a towel! It's happy! It's only happy!",
      "I wagged so hard I'm facing the other way!",
      "I'm going to hold it together this time. I did not."
    ] },
    { name: "Meathead", art: "meathead", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], winLines: ["One more level! You've got another rep in you!"], lines: [
      "YEAH, Foster Mom! Crushing it!",
      "Do you even solve? You do! I'm so proud!",
      "I've been lifting. Mostly sticks. BIG sticks.",
      "Any chicks around? Asking for my whole self.",
      "Great form on that square, seriously.",
      "Spot me, Foster Mom! I'm lifting the couch!",
      "Never skip a square! Every day is square day!",
      "You're stronger than you think! And you smell amazing!",
      "Is cheese protein? It is today!",
      "I flexed. Did you see? I'll go again.",
      "High five! Other paw! Both paws! I fell over!"
    ] },
    { name: "Mitzi", art: "mitzi", kind: "dog", color: "#c9a6f2", tier: "good", places: ["in"], lines: [
      "Sit. Stay. Roll over. I know them all. I also know where you sleep.",
      "Hi, Mom! I love you! Who is THAT? I'll bite them.",
      "I heel. I fetch. I hold grudges.",
      "Mom may pet me. Mom only. This is your one warning.",
      "Good girl? Yes. Safe? No.",
      "Tell Dad I said grrrr.",
      "I can roll over. I can also ruin a man's day.",
      "Look how good I'm sitting. Nobody move.",
      "I come when called. I come in hot.",
      "That one looked at you, Mom. Want me to bite it?"
    ] },
    { name: "Mollie", art: "mollie", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], lines: [
      "Has anyone seen a rogue kitten? I'm on the case!",
      "You could set a dinner plate on my back. Please fill it.",
      "Did someone say snacks? I am extremely fluffy.",
      "Jolly good show, Foster Mom!",
      "I found a kitten! Or a sock. Big day either way.",
      "Collie on duty, and having a wonderful time.",
      "I counted the kittens. There's supposed to be zero.",
      "Something moved behind the dryer! I'm on it, Foster Mom!",
      "I've got room for one more plate up here!",
      "That kitten was very fast. I was very enthusiastic.",
      "Jolly good day for it! Whatever it is!",
      "I fluffed the whole couch. Just by sitting."
    ] },
    { name: "Oliver", art: "oliver", kind: "cat", color: "#c9a6f2", tier: "good", places: ["oh"], lines: ["Is there a bat in here? I'm ready.", "Have you seen Clyde? I saved him a spot.", "Ooh, a square! Want to play?", "One head bonk for you. Excellent move.", "I've got a good feeling about this one, Mom.", "Dangle something. Anything. I'm not picky.", "I watched the ceiling all night. No bats.", "Scoot over, there's room for two. And Clyde.", "You do the chin, I'll do the purring. Deal?"], winLines: ["You did it, Mom! I never doubted you."] },
    { name: "Otis", art: "otis", kind: "bird", color: "#c9a6f2", tier: "rare", places: ["in", "oh"], lines: [
      "Watch this trick!",
      "I'm doing my scary dance. Be scared. Give me stuff.",
      "Shotgun! I ride in the front.",
      "Kiss? Kiss. Might be a bite. Kiss!",
      "I'm a charmer. Check your fingers anyway."
    ] },
    { name: "Patrick", art: "patrick", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], lines: [
      "Good evening, Foster Mom. Lovely board.",
      "A hike sounds splendid. At a reasonable pace.",
      "After you, Foster Mom. I insist.",
      "I've been sitting like a gentleman this whole time.",
      "You may scratch behind the left ear.",
      "Very well done. I'd clap, if I could.",
      "A fine evening for a puzzle, Foster Mom.",
      "I've brushed my ears for the occasion.",
      "I don't beg. I gaze.",
      "Shall we take a turn about the yard?",
      "I'll have what everyone's having, but on a plate.",
      "Charley has the hair. I have the manners."
    ] },
    { name: "Peggy", art: "peggy", kind: "dog", color: "#c9a6f2", tier: "fave", places: ["in", "oh", "wi", "pa"], lines: [
      "Hi! I don't know you, and I love you!",
      "I was built from spare parts. Great parts. Wrong order.",
      "Snnnrrk. I'm awake. That's just how I sound.",
      "It's not sleep apnea. It's just plain apnea.",
      "Eat, nap, repeat. You're welcome to join.",
      "Take me anywhere, Mom. I'm great at parties.",
      "Is your dealer here? Asking for no reason. Snrrk.",
      "I'm not saying I have the munchies. I'm saying all snacks.",
      "95% fat and 5% bunions!",
      "Snrrrk. Huh? I was listening. Snrrrk.",
      "I'll go anywhere, Mom. Carry me and I'll go twice.",
      "They ran out of snout at the factory. I got extra eyes.",
      "I've never met a stranger or a brownie I didn't like.",
      "I'm so relaxed, Mom. Did we order a pizza?"
    ] },
    { name: "Petey", art: "petey", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: ["Fine. I'll sit here. For now.", "You think this square can hold me?", "Don't get comfy, Foster Mom. I've got exits."] },
    { name: "Randy", art: "randy", kind: "bird", color: "#c9a6f2", tier: "rare", places: ["pa"], lines: [
      "Business up front. Rooster in the back.",
      "You're welcome for the hair.",
      "I knew the answer. I chose not to say.",
      "I challenged the hint button. I'm winning.",
      "No comb. Don't need one. Look at this flow."
    ] },
    { name: "Rex", art: "rex", kind: "dog", color: "#c9a6f2", tier: "fave", places: ["in", "pa"], winLines: ["You did it! I'm running about it!"], lines: [
      "You're back! I was so worried! It was four seconds!",
      "Don't leave. I'll come with. I'll be so small.",
      "I'm fifteen pounds of pure zoom.",
      "I am no longer allowed near the stove.",
      "Snuggle break! Quick! I've got laps to run after.",
      "I ran here! I ran back! I ran here again!",
      "You went in the other room! I thought you'd moved!",
      "I smell toast. It wasn't me. This time.",
      "Can I fit in your pocket? I've been practicing.",
      "Everybody's here! Nobody leave! Ever!"
    ] },
    { name: "Rikki", art: "rikki", kind: "dog", color: "#c9a6f2", tier: "fave", places: ["in", "oh", "wi", "pa"], lines: [
      "Who goes there? Do you have a hot dog?",
      "This is my space. Rent is one hot dog.",
      "I'll allow it, Mom. I'm always watching the door.",
      "My tail is wagging. That's off the record.",
      "Very smart move. I'd know. I'm very smart.",
      "I made a perfect circle out back. Don't go look.",
      "For a hot dog, I saw nothing.",
      "A stranger walked by. I told the whole street.",
      "Nobody gets past me. What kind of hot dog?",
      "I walked in a circle nine times. It was important work.",
      "Stay behind my tail, Mom. It's bigger than I am."
    ] },
    { name: "Roger", art: "rogerbird", kind: "bird", color: "#c9a6f2", tier: "fave", places: ["in", "oh", "wi", "pa"], lines: ["Doot doot doo!", "Sing with me, Mom. You know this one.", "I brought you a snack. Open up.", "Dancing in my square. Do not interrupt.", "Good choice. Obviously. It's me.", "I'd move over, but no.", "That's my trumpet. Doot! I take requests.", "I saved you a bite, Mom. I already chewed it.", "We sound good together. Mostly me.", "Shake a feather, Mom. Not one of mine.", "Turn it up! This is my song! They're all my song!"], winLines: ["DOOT DOOT! Victory song! Join in, Mom."] },
    { name: "Roger", art: "rogerdog", kind: "dog", color: "#c9a6f2", tier: "good", places: ["in", "pa"], lines: [
      "I'm doing dog. How am I doing?",
      "Is there whipped cream? I'd do anything. Maybe not sit.",
      "Bark? Is that the one? Bark.",
      "You saved me, Mom. Now save me some whipped cream.",
      "I tried to fetch your answer. I brought back a leaf.",
      "I love you a whole lot. I'm sure that's a dog thing.",
      "Do dogs do this? Somebody check.",
      "I wagged the wrong end. Still counts.",
      "Nobody was at the door. I barked, then I let them in.",
      "You picked me, Mom. I still can't believe it.",
      "Whipped cream is a vegetable. I decided."
    ] },
    { name: "Rufus", art: "rufus", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["in", "wi"], lines: [
      "You said sit. I heard party.",
      "I'm not listening, but I'm having a great time!",
      "Short legs, extra skin, no rules.",
      "Look at this face, Foster Mom. You can't be mad.",
      "I knocked something over in your honor!"
    ] },
    { name: "Simon", art: "simon", kind: "bird", color: "#c9a6f2", tier: "rare", places: ["in"], lines: ["Se\u00f1or Simon Bolivar, at your service!", "Watch this! Ta da!", "Is Otis here? We have plans.", "Full name, please. It's a formal square."], winLines: ["Bravo, Mom! Se\u00f1or Simon Bolivar approves."] },
    { name: "Stanley", art: "stanley", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], lines: [
      "Yes, I look like Charley. I am the handsome one.",
      "A splendid move, Foster Mom. Carry on.",
      "I shall supervise from a reclined position.",
      "Huh. I appear to be winning with you.",
      "Once I was on my back and... never mind. Huh.",
      "Regal, relaxed, and only occasionally damp.",
      "I'd get up, Foster Mom, but I'm arranged.",
      "Charley's getting his hair wet. I'm keeping mine nice.",
      "One doesn't run. One arrives.",
      "Do go on. My eyes are closed for focus.",
      "Something's damp. Let's not look into it.",
      "You may admire my profile. The left. Thank you."
    ] },
    { name: "Ted", art: "ted", kind: "cat", color: "#c9a6f2", tier: "good", places: ["wi", "pa"], lines: [
      "Is this a puzzle or can we cuddle? Both? Both.",
      "I'm on your lap now. Play around me.",
      "Good job. You've earned a snack. Bring me one too.",
      "Clyde says there's food. I'm here to confirm.",
      "You're warm. I'm staying.",
      "Eat, cuddle, cheer you on. Full schedule.",
      "Dad's lap was full. Of me. Now it's your turn.",
      "Clyde ate his. Clyde ate mine. Can we cuddle about it?",
      "I kneaded the blanket. I needed the blanket.",
      "Blanket, lap, snack. Any order. Soon.",
      "You stay, I'll purr. We've got a good thing going."
    ] },
    { name: "Thor", art: "thor", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["pa"], lines: [
      "Is this seat taken, Foster Mom? It's your lap. I'm sitting.",
      "I am a small dog. Ignore what you see.",
      "Crosby said I could have half the square. He is very generous.",
      "Did someone say dinner? No? I heard dinner.",
      "I will hold very still and look noble. Is there food?",
      "My head is in your lap. The rest of me is coming.",
      "I'm with Crosby. He's the big one.",
      "...Hm? Oh. Hello, Foster Mom. Snack?"
    ] },
    { name: "Toby", art: "toby", kind: "bird", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh", "wi"], lines: ["Hi, Foster Mom! Let's chat.", "Scritches go right here.", "Is that a walnut? Tell me it's a walnut.", "Hello, Foster Mom! I have news! It's about fruit!", "You talk, then I talk, then walnut.", "Behind the neck. Left. There. Oh, that's the stuff.", "I learned a new word! It's walnut! I already knew it!", "Is that a mango? I love how you think.", "Come sit by me. I'll tell you about my day."], winLines: ["Hooray, Foster Mom! Walnuts for everybody!"] },
    { name: "Tyson", art: "tyson", kind: "dog", color: "#c9a6f2", tier: "rare", places: ["in", "pa"], lines: [
      "Good. You didn't quit. I like that.",
      "New friend? Get over here.",
      "I don't tolerate nonsense. That wasn't nonsense.",
      "Wanna wrestle after this?",
      "Solid work, Mom."
    ] },
    { name: "Victor", art: "victor", kind: "dog", group: "foster", color: "#c9a6f2", tier: "ultra", places: ["oh"], winLines: ["...Huh? Oh. Congratulations."], lines: [
      "I was out in space. It's nice. Big.",
      "Tall dog, floppy ears, coming through.",
      "Are we eating? I could eat. Again.",
      "I stood here the whole time, stoically."
    ] },
    { name: "Waylon", art: "waylon", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], lines: [
      "Foster Mom! I brought all of me for cuddles!",
      "Lab manners, Rottweiler volume. WOOF!",
      "Smart move! I saw that.",
      "Scoot over. I'm a lap dog now.",
      "Keep going, I'm right here being huge and helpful.",
      "I love you this much. It's a big dog's much.",
      "Smart AND cuddly. I'm the whole package, Foster Mom.",
      "Here, hold my head. All of it.",
      "I used my inside voice! WOOF! That was it!",
      "I brought you a toy. I also brought the basket.",
      "Hug first, puzzle second. I did the math."
    ] },
    { name: "Zack", art: "zack", kind: "bird", color: "#c9a6f2", tier: "good", places: ["oh", "wi"], lines: [
      "Hi, Mom. I like you. From right here.",
      "Is that a McDonald's bag? Asking sweetly.",
      "One cheeseburger per solved puzzle. That's the deal.",
      "My wing does its own thing. So do I.",
      "Nice work. I'm not much for hands, but high wing.",
      "No pickles, Mom. You remembered. I like you.",
      "You can sit closer. I'll tell you when.",
      "I like you. I like Dad. That's the list.",
      "I held out my wing. It was already out.",
      "Drive thru? I'll order. SQUAWK. That means two.",
      "Nice and easy, just how I like it. Now, about those fries."
    ] },
    /* added in v67. Maggie is the mom of the eight puppies; her drawing id is maggiemom because Abby has the id maggie */
    { name: "Maggie", art: "maggiemom", kind: "dog", group: "foster", color: "#c9a6f2", tier: "good", places: ["oh"], lines: [
      "Oh. Hi. I'll just be over here. Unless you want company.",
      "I was shy for a minute. I'm done now. Hi, Foster Mom.",
      "I counted the puppies. Eight. I'll count again in a minute.",
      "No thank you, I'm fine. You go first. I'll wait.",
      "I named them alphabetically. It was the only way to keep track.",
      "My favorite flavor is vanilla. My second favorite is also vanilla.",
      "I don't need a fuss. A small fuss would be all right.",
      "I have eight children and I have never once raised my voice.",
      "These ears hear everything. Somebody is chewing something in " + ONE_PUPPY + "'s corner.",
      "Would it be all right if I leaned on you? Just a little?",
      "You're a good mom, Foster Mom. I'd know."
    ] },
    { name: "Mona", art: "mona", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "I smelled you coming on Tuesday.",
      "I fetched it. I forget what it was. Here.",
      "Throw it. I'll go when I'm ready.",
      "Hello, Foster Mom. I was thinking about something. It's gone.",
      "I stepped on my ear. Don't tell the others.",
      "I'm not ignoring you. I'm smelling something from last year.",
      "I'd come over there, but I'd have to bring all this face.",
      "I love you. I'll be in the other room.",
      "My ears got here first.",
      "I followed a scent for two hours. It was me.",
      "You threw the ball. I saw it. We'll talk about it.",
      "I drooled on your square. It's our square now.",
      "I know a secret. It's under the porch. I forget the rest.",
      "Is it my turn? I wasn't looking. I was looking at a wall."
    ] },
    { name: "Rocky", art: "rocky", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "Pio wanted me to give you these tomatoes.",
      "Pio sent a zucchini. It's longer than some of the dogs here.",
      "Pio sent more tomatoes. You can't say no. I've tried.",
      "Give me a job, Foster Mom! Any job! I'll start before you finish asking!",
      "I found the square! What's next? Is there a next?",
      "I ran around the yard forty times. I'm ready to begin.",
      "There's a rabbit two streets over. I'm only telling you because it's important.",
      "I'm pointing at it. That's as clear as I can be.",
      "I already solved this one. I'll wait. I'm waiting. Are you done?",
      "I patrolled the garden. The peppers are safe.",
      "Sit? I can sit. I can sit FAST.",
      "Best nap of my life. Eleven seconds. Let's go!"
    ] },
    { name: "Sophie", art: "sophie", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "ROAD TRIP! Who's driving? Is it the Volvo? I love the Volvo!",
      "I rode all the way to Connecticut!",
      "Are we there yet? I don't care! I love it here too!",
      "I licked every window in that Volvo. You're welcome.",
      "Tag! You're it! You're still it! You're so it!",
      "I have a stripe down my back that goes the wrong way! It's my best feature!",
      "My people used to chase lions! I chase a sock! I'm very good!",
      "Foster Mom! I called shotgun! In my heart!",
      "I play bowed so hard I fell over! Do it with me!",
      "I zoomed through here already! That was the wind you felt!",
      "Shhh! I'm hiding! I'm right here! Look at me!",
      "Connecticut is a very long word for a place with one Sophie!",
      "We stopped for gas and I made four friends!",
      "I sat in the back like a lady! For a whole minute!"
    ] },
    /* added in v68 */
    { name: "Lily", art: "lily", kind: "dog", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "Did I do it right? Did I do it right? I can do it again!",
      "I sat! I stayed! I sat and stayed at the same time!",
      "Was that good? Your face says good. I'm going with good!",
      "I already ran a lap for you. And a spare, in case.",
      "Tell me what you need, Foster Mom! I've got four legs and nothing to do!",
      "I'll calm down in a minute! I've been saying that since March!",
      "I made your bed! I was in it! It's different now!",
      "You said walk. You said it Tuesday. I haven't sat down since.",
      "I'm not tired! Are you tired? I can carry you!",
      "I'm a leopard dog. I'm mostly dog. I checked.",
      "No two of my spots match. I did my best with them.",
      "I brought the rope! I brought both ends!",
      "I'm being so good right now. It's taking everything I have.",
      "Good girl? Me? I'm going to need a minute. And a yard."
    ] },
    { name: "Oprah", art: "oprah", group: "foster", color: "#c9a6f2", tier: "rare", places: ["oh"], lines: [
      "Come here. I love you. *chomp*",
      "That was a kiss. This next one isn't.",
      "I licked you first. That's called manners.",
      "You have such soft hands. I'm going to need one of them.",
      "I didn't pick the name either.",
      "You get a kiss! You get a bite! Everybody gets a bite!",
      "Yes, I'm cuddling you. Don't make it a whole thing. *chomp*",
      "I can bite you and love you. I have range.",
      "I'm a ferret. That's all I'm prepared to say.",
      "They're small teeth, Foster Mom. I just use them well.",
      "Lick, lick, lick. You really never see it coming.",
      "I bit the last person who found me. You're next. Congratulations."
    ] },
    /* added in v71: the cat Mom's family had when Dad met her */
    { name: "Ms Tigger", art: "mstigger", kind: "cat", color: "#c9a6f2", tier: "rare", places: ["in"], lines: [
      "Oh. You found me. That's all right.",
      "Hi, Mom. Is Clyde with you?",
      "I can move, if this is somebody's square.",
      "Um. Meow. Sorry.",
      "I'll just sit here by you. You won't even notice.",
      "I had a snack. Clyde stole it.",
      "I like you. I hope that's okay.",
      "Is that lap taken? I can come back.",
      "I purred. Was that too loud?",
      "You can pet me. If you want. I was hoping you would.",
      "It's Ms Tigger. But you can call me anything. Really.",
      "I waited until everyone left. Hi.",
      "I roared once. Nobody heard. It was plenty for me.",
      "Could you stand there a minute? Clyde can't see me behind you."
    ] },
    /* the A to H litter: only at the puppy party, all sharing PUPPY_LINES */
    /* Petamours: the Ruedoku pets, and Polly, who lives with Patrick. They call Mom "Lady". Mama is the one Mom knows as Rosie. */
    { name: "Basil", art: "basil", kind: "cat", group: "petamour", color: "#c9a6f2", tier: "ultra", places: ["in"], lines: [
      "Hello, Lady. I brought you a biscuit. It's invisible.",
      "Mama speaks very highly of you, Lady. You call her Rosie. It suits her.",
      "I'd solve this for you, Lady, but you're doing so well.",
      "Is that lap taken, Lady? There seems to be a line.",
      "I already saw the answer. I'll just purr.",
      "Thank you for having us, Lady. We wiped our paws."
    ] },
    { name: "Neil", art: "neil", kind: "cat", group: "petamour", color: "#c9a6f2", tier: "ultra", places: ["in"], lines: [
      "Hi, Lady. Sorry. I'm taking up two squares.",
      "Mama told me to be polite. Hello, Lady. Is there salmon?",
      "You have a lot of dogs, Lady. Do they always finish their dinner?",
      "Is there a fireplace in this puzzle, Lady? I'd sit by it. Quietly.",
      "Rosie is Mama. Mama is Rosie. I had to think about that for a while.",
      "The big dog looked at me. I said sorry. I don't know why.",
      "Thank you for finding me, Lady. I'm not very good at hiding."
    ] },
    { name: "Ollie", art: "ollie", kind: "dog", group: "petamour", color: "#c9a6f2", tier: "ultra", places: ["in"], lines: [
      "BORK! Hi, Lady! Hi! Hi! Hi!",
      "LADY! You have SO many dogs! Is it a PARTY?!",
      "Mama has pizza crusts! Do YOU have pizza crusts?!",
      "I smelled everybody, Lady! Everybody's great!",
      "Wanna throw a rabbit, Lady?!"
    ] },
    { name: "Pip", art: "pip", kind: "cat", group: "petamour", color: "#c9a6f2", tier: "ultra", places: ["in"], lines: [
      "Sup, Lady. Pet me.",
      "Mama pets me better. Prove me wrong, Lady.",
      "You know her as Rosie. I know her as the one with the lotion.",
      "Is Leah here? No? Then you'll do, Lady.",
      "Best cat in this puzzle, right here. Don't tell the loud dog.",
      "Rue got lost on the way in. I let her.",
      "I'll allow one photo, Lady. Get my good side. It's all of them."
    ] },
    { name: "Polly", art: "polly", kind: "cat", group: "petamour", color: "#c9a6f2", tier: "fave", places: ["in"], lines: [
      "LADY! You came back! Patrick, she's HERE!",
      "Come in, Lady! Sit! Sit! I'm going to sit on you!",
      "Patrick says it's his couch. Isn't that adorable?",
      "I smell other cats on you, Lady. We'll discuss it.",
      "Are you staying for dinner? Say yes! Yours or mine, I'll eat both!",
      "You visit Patrick. We all know it's really for me.",
      "Scoot over! Further! Perfect! Now don't move!",
      "I'm big, I'm loud, and I'm your favorite. Say it back!",
      "LADY! I was just telling Patrick you'd sit with ME!",
      "I let Patrick pick the show. I let him think so.",
      "You brought a bag, Lady! What's in it? I'm in it!",
      "Stay the night! Patrick can have the rug!",
      "I heard your car, Lady! I told everybody!",
      "Every visit should start with me! Go out and come in again!"
    ] },
    { name: "Rue", art: "rue", kind: "cat", group: "petamour", color: "#c9a6f2", tier: "ultra", places: ["in"], lines: [
      "Hi, Lady! Is this your house? It's shiny! I'm shiny too!",
      "Mama says hi! You call her Rosie! I thought Rosie was a kind of snack!",
      "Lady! There's so many dogs in here! Are they actually giant cats?",
      "I'm a shnundo! Nobody here knows what that is! Me neither!",
      "My eyes go two ways, Lady! I can see you twice!",
      "Do you have fish, Lady? You look like a fish person!",
      "The grumpy one hissed at me! We're best friends now!"
    ] },
    { name: "Adelaide", art: "pupadelaide", kind: "dog", group: "foster", color: "#fffdf8", tier: "party", party: "puppies", linesKey: "puppies", lines: PUPPY_LINES },
    { name: "Boston", art: "pupboston", kind: "dog", group: "foster", color: "#fffdf8", tier: "party", party: "puppies", linesKey: "puppies", lines: PUPPY_LINES },
    { name: "Colorado", art: "pupcheyenne", kind: "dog", group: "foster", color: "#fffdf8", tier: "party", party: "puppies", linesKey: "puppies", lines: PUPPY_LINES },
    { name: "Dakota", art: "pupdakota", kind: "dog", group: "foster", color: "#fffdf8", tier: "party", party: "puppies", linesKey: "puppies", lines: PUPPY_LINES },
    { name: "Indy", art: "pupeaston", kind: "dog", group: "foster", color: "#fffdf8", tier: "party", party: "puppies", linesKey: "puppies", lines: PUPPY_LINES },
    { name: "Fargo", art: "pupfargo", kind: "dog", group: "foster", color: "#fffdf8", tier: "party", party: "puppies", linesKey: "puppies", lines: PUPPY_LINES },
    { name: "Georgia", art: "pupgeorgia", kind: "dog", group: "foster", color: "#fffdf8", tier: "party", party: "puppies", linesKey: "puppies", lines: PUPPY_LINES },
    { name: "Houston", art: "puphouston", kind: "dog", group: "foster", color: "#fffdf8", tier: "party", party: "puppies", linesKey: "puppies", lines: PUPPY_LINES }
  ],

  /* Who is on an n by n board, besides the two "always": [faves, goods, rares]. Rares start at 8 by 8. */
  casting: { enabled: true, mix: { 4: [2, 0, 0], 5: [3, 0, 0], 6: [3, 1, 0], 7: [3, 2, 0], 8: [3, 2, 1], 9: [4, 2, 1], 10: [5, 2, 1] }, placeChance: 0.5, everyoneSpeaks: true, winChance: 0.15,
    /* the extra rare ones (tier "ultra") join the rarities on every other 10 by 10 of a state. Ohio hardly has any, so its 9 by 9s count too */
    ultra: { size: 10, every: 2, places: { oh: 9 } } },

  /* Levels take the states in turn. Each has its own backgrounds (scenes.js). */
  places: [
    { id: "in", name: "Indiana", scenes: ["in_muncie", "in_depot", "in_westfield", "in_whitewater"] },
    { id: "oh", name: "Ohio", scenes: ["oh_airdock", "oh_valley", "oh_akron", "oh_kent", "oh_cleveland", "oh_ravenna", "oh_swensons", "oh_kelleys"], wild: "foster" },   /* one spot on every board is for a random foster, any rarity */
    { id: "wi", name: "Wisconsin", scenes: ["wi_market", "wi_beach", "wi_lake"], rareEvery: 4 },   /* Rufus is its only rarity: one board in four */
    { id: "pa", name: "Pennsylvania", scenes: ["pa_gaslamps", "pa_fountain", "pa_gorge", "pa_gillett"] },
    /* only on these levels, and everyone she has found so far can come along */
    { id: "az", name: "Arizona", scenes: ["az_petrified"], levels: [123, 234, 345, 456, 567, 678, 789, 891], crew: "found", hash: "petrified" }
  ],

  /* A few faint words over each background. */
  sceneLabels: {
    in_muncie: "Muncie", in_depot: "Muncie", in_westfield: "Westfield", in_whitewater: "Whitewater Park",
    oh_airdock: "Akron", oh_akron: "Akron", oh_cleveland: "Cleveland", oh_kent: "Kent State", oh_ravenna: "Ravenna", oh_kelleys: "Kelleys Island", az_petrified: "Petrified Forest", oh_swensons: "Akron", pa_gillett: "Gillett", oh_valley: "Cuyahoga Valley National Park",
    wi_market: "Appleton", wi_beach: "Lake Michigan", wi_lake: "Lake Winnebago",
    pa_gaslamps: "Wellsboro", pa_fountain: "Wellsboro", pa_gorge: "Pennsylvania"
  },

  /* Petey: pops up after some wrong guesses, gloats and bolts. */
  gag: { enabled: true, name: "Petey", art: "petey", places: ["oh"], chance: 0.35, lines: ["WRONG! Catch me if you can!", "Ha! Nope. Bye!", "Come get me. Closer. Closer. NOPE!", "I saw that. I'm telling everyone. Zoom!", "Wrong square, slowpoke. See ya!"] },
  photoShape: "rounded",

  /* ---------- The hosts: Cunty and Tiddies heckle ---------- */
  host: {
    enabled: true,
    name: "Cunty",
    art: "cunty",
    images: [],
    photoChance: 0,
    hostChance: 0.5,
    duo: { enabled: true, partner: "Tiddies", chance: 0.35, gap: 2600 },
    /* keep poking the face on the front screen and Cunty leaves */
    poke: {
      steps: [
        { taps: 5, name: "Cunty", art: "cunty", line: "Stop that." },
        { taps: 9, name: "Cunty", art: "cunty", line: "It's a face, Mom. Not a doorbell." },
        { taps: 13, name: "Cunty", art: "cunty", line: "Get your finger off my square.", out: true }
      ],
      after: { name: "Tiddies", art: "tiddies", line: "I didn't do it. What are we talking about?" }
    },
    lines: {
      welcome: ["Oh good, you're back. Not that anyone was waiting by the door.", "Well, well. Look what finally picked up the phone.", "Mom. We were just pretending not to miss you.", "Back for more? Some people never learn.", "You again. I'd just gotten comfortable.", "Took you long enough. I've been ignoring you for hours."],
      start: ["Try not to embarrass us, Mom.", "Go ahead. Impress me. I have all day.", "Go on, then. I've got a nap riding on this.", "You look confident. Let's fix that.", "Big day for you and your thumb.", "I give it four minutes before you ask for help.", "The rules are simple, Mom. So you've got no excuse.", "I already solved it. I'm not saying when.", "Pick a square. Any square. Not that one.", "I brought snacks. None for you.", "Ready? No? That's never stopped you.", "Oh, this one. This one's mean. I like it.", "I'll be judging form, not just results.", "Let's begin. I've been disappointed since breakfast."],
      daily: ["A new one every day. Nobody asked me.", "Daily puzzle, Mom. Lower your expectations accordingly.", "Oh, we're doing this daily now? Gross.", "Today's puzzle. I sat on it, so it's warm.", "One new puzzle a day. That's more than I do.", "Today's puzzle is here. I've already judged it.", "Do the daily, Mom. Then do my chin."],
      back: ["Back to the scene of the crime.", "Oh. It's you again.", "I kept your seat warm. With my butt.", "You came back. I owe Tiddies a treat.", "Where were we? You were wrong about something.", "I didn't move. Out of spite, mostly."],
      place: ["Even a broken clock, Mom.", "Fine. That one can stay.", "Look at you, using your eyes.", "Correct. Don't look so shocked. That's my job.", "Well, that was almost elegant.", "I'll allow it."],
      found: ["Oh, terrific. You found {name}.", "{name}. Wonderful. My day is complete.", "Look, it's {name}. Contain yourself, Mom.", "You found {name}. Somebody call the news.", "Oh good, {name}. It was getting too quiet.", "{name}. Fine. I'll move over. Slightly.", "That's {name}. You're welcome.", "And there's {name}. Thrilling.", "You found {name}. I'll alert absolutely no one.", "That's {name}. Act like you meant to do that."],
      mark: ["Ooh, an X. Very brave.", "Ruling things out. Like you did with good taste.", "Careful. That X has a family.", "Noted. Literally.", "An X. My favorite letter. It means no.", "Not there. Look at you, committing."],
      wrong: ["Interesting choice, Mom. Did you make it with your eyes closed?", "No. And I think you knew that.", "Bold. Wrong, but bold.", "She raised us, you know. Explains nothing. Explains everything.", "That square did nothing to you.", "Buttercup just laughed. Rats don't even laugh.", "No. But you said it with your whole chest."],
      hint: ["A hint? Already? We just got here.", "Cheating with extra steps. Proud of you.", "Here. Don't tell people you know me.", "Fine. It's the one you've been ignoring.", "I knew. I've known for minutes.", "Here's your hint. Here's my judgment. No charge."],
      undo: ["Take it back. Pretend we didn't see.", "Changing your story, Mom?", "We'll call that one a rehearsal.", "Erased. My opinion isn't.", "Backing up. Beep. Beep. Beep.", "A do over. How generous of you, to you."],
      idle: ["Take your time. I'm only aging.", "Is this a puzzle or a lifetime contract?", "I've had naps shorter than this turn.", "I've licked everything I own. Your move.", "No pressure. I only canceled my afternoon.", "Blink twice if you're still in there, Mom."],
      win: ["Well. Somebody alert the media.", "You did it. Don't make it a whole thing.", "A win. Frame it. Ain’t gonna happen again.", "I'm not clapping. I don't have the hands for it.", "You won. I'll pretend I never doubted you.", "Adequate. That's a compliment. Write it down.", "Fine. You may brag for one minute.", "That was nearly impressive. Sit down before it wears off.", "You won, and I stayed awake. Two miracles."],
      lose: ["And there it is.", "Out of lives. Saw it coming from the couch.", "Magnificent. Truly. Do it again, I missed some.", "I'd say nice try, but you raised me to be honest.", "Well. That had a beginning.", "You lost. I'd comfort you, but I'm comfortable.", "That puzzle had one job. So did you.", "We don't have to tell anyone. I will, though."],
      welcomeReply: ["Don't get excited. It's only Mom.", "I preferred the quiet.", "Speak for yourself."],
      startReply: ["My money's on the board.", "This should be good. For me.", "She's stretching her thumb. Look at that.", "Nobody asked for a speech.", "I've seen her do worse. Twice today."],
      dailyReply: ["Daily means this happens again tomorrow. Wonderful.", "We could just nap instead.", "I was told there'd be breakfast."],
      backReply: ["You owe me a treat. I said ten minutes.", "Act natural. Get off the counter.", "She brought nothing. I checked her hands."],
      placeReply: ["Don't encourage her.", "One square. Settle down.", "Don't clap. She'll want it every time."],
      markReply: ["Riveting.", "Another X. Somebody stop me from caring.", "That's her signature, you know."],
      wrongReply: ["I'd help, but I'm enjoying this.", "Somebody write that down.", "I said what I was thinking. Loudly. With my face."],
      hintReply: ["Sure. Hand it all to her.", "I would've made her beg.", "You're too soft on her."],
      undoReply: ["The internet is forever, Mom. Like your poops.", "I saw it. I'll always have seen it.", "Nice try, Mom. We have eyes."],
      idleReply: ["Wake me when something happens.", "Shh. She's making the face."],
      winReply: ["It's one puzzle.", "I'm smiling on the inside. Don't check."],
      loseReply: ["Finally, some entertainment.", "Pay up. I said she'd lose.", "I'd like it noted that I said nothing. For once."]
    },
    guests: [
      {
        name: "Tiddies", art: "tiddies",
        lines: {
          welcome: ["Oh good. Fresh material.", "Hello, Mother. You look like you have plans to lose.", "Hi, Mom. I was just in your purse. Unrelated.", "You're here! Lie down. I need a mattress.", "Oh good, you brought your lap.", "Mom! Your shoulder's empty. Let me fix that.", "I heard you coming, so I stopped doing it.", "There's my favorite heated furniture.", "Hi! Don't go in the kitchen yet."],
          start: ["Good luck. You'll need it.", "Go on, Mom. We're watching. Judgmentally.", "This one looks easy, so no pressure.", "I batted one piece under the stove. Good luck.", "I believe in you, sweetie. I'm practicing saying that.", "Take your time. I'll be in your hair.", "Need a lucky charm? Rub my belly. It's a trap.", "I'm rooting for you, sweetie. From the laundry basket.", "Start anywhere, Mom. I usually start on the counter."],
          daily: ["Today's puzzle, served with today's disappointment.", "Today's puzzle! I've already seen it. Yikes.", "A fresh one, Mom. Try not to step in it.", "Today's puzzle, Mom. I only chewed one corner.", "New day, new puzzle, same adorable me.", "The daily's here! I signed for it. With my teeth.", "Today's puzzle, Mom. It smells like a new one.", "Do this one with me. I'll hold your sleeve."],
          back: ["Welcome back. We didn't save your seat.", "Look who crawled back.", "Mom's back! Quick, look busy. Or asleep.", "You left me alone with the squares. Things happened.", "Back already? I hadn't finished snooping.", "Nobody touched anything. I've got an alibi."],
          place: ["Oh, that was actually right. Weird.", "Look at you go. So. Exciting.", "Lucky guess. I won't tell.", "Ooh. That was on purpose, wasn't it?", "Right again. I'm checking your sleeves.", "See, sweetie? You don't need pants to be smart.", "Correct! I'd clap, but I'm holding your hair tie.", "Good one. I'm taking half the credit."],
          found: ["Ooh, {name}. And it only took all day.", "You found {name}! I knew all along. I just enjoyed watching.", "{name} says hi. I'm paraphrasing.", "Mom found {name}. Everyone act surprised.", "{name} was right there, sweetie. Right there.", "Yay, {name}. That was my yay voice.", "{name}! Quick, look happy.", "Of course it's {name}. It's always {name}.", "{name}! I was sitting on that clue. Sorry, sweetie.", "There's {name}. I told you. I told you in mew.", "You found {name} without me. I'm fine. I'm FINE."],
          mark: ["An X. Thrilling television.", "Yes, Mom, not there. We all know not there.", "So careful. Who's watching? Oh. Us.", "X marks the spot where nothing is. Riveting.", "Put one on Cunty next. I'll hold her.", "Crossed off. Very official, sweetie.", "An X! I'll knock it off later.", "Nobody there. I checked. I licked it."],
          wrong: ["Oh, honey. No.", "But you looked so sure!", "Mom. Mother. Ma'am.", "I'd call that a choice. Not a good one, but a choice.", "Mew. That means no.", "So close, Mom. As in, it was on the board.", "I saw nothing. Cunty saw everything.", "That's not it, sweetie, but your hair looks great.", "Wrong square. Right lap, though."],
          hint: ["A hint? How the mighty have peaked.", "Look over there, dear. No, with your glasses.", "Help has arrived. Again.", "Psst. It's where my paw is. No, my other paw.", "A hint! I'd have taken a belly rub for it.", "Lean in. Closer. Mew.", "I'll trade you one hint for one hair tie.", "Follow the tail, Mom. It's pointing. Mostly."],
          undo: ["Too late. It's in my memoir.", "Second thoughts? Try them first next time.", "Erase it all you like. I remember.", "Smart. Destroy the evidence.", "Put it back how it was. That's what I always say."],
          idle: ["The board isn't going to solve itself. We checked.", "Mom? Your turn. Still. Since Tuesday.", "I'd wait forever, but I've got a sunbeam at three.", "I'm going to start kneading. You've been warned.", "Are we thinking, or may I have the blanket?", "Hold that pose, Mom. You're finally warm."],
          win: ["Mom did it. I'm almost impressed. Almost.", "You won! Who did you bribe?", "Well, slap my belly and call me impressed.", "You did it! I'm telling everyone I helped.", "Look at you, winning. I'd hug you, but you'd like it.", "That's my Mom. The one with the phone.", "You won! Can I have the box it came in?", "Victory lap! By lap, I mean yours.", "I knew you could. I told Cunty. She owes me."],
          lose: ["Oh no. Anyway.", "That was painful. I watched the whole thing.", "If you didn’t have bad luck, you’d have no luck at all.", "Can't win for losing, Mom.", "Come here, sweetie. Bring the good blanket.", "We'll say the phone slipped. Phones slip.", "You were robbed. By math.", "Nobody saw. Well, Cunty saw. And me."],
          welcomeReply: ["And yet here we sit, waiting.", "She means that in the nicest way. She doesn't, but still."],
          startReply: ["Ten treats says she hits Undo.", "Shh. I want to see this.", "Don't rush her. She's adorable when she's wrong.", "My money's on Mom. It's your money, too.", "I'll keep score. I can't count, but I'm cute."],
          dailyReply: ["Same time tomorrow. I'll bring the sighing.", "One a day, Cunty. Like your smile."],
          backReply: ["Let her have this.", "I missed her. You did, too. I saw you.", "Quick, hide the evidence."],
          placeReply: ["Progress. Tiny, but progress.", "Be nice. She has the treats."],
          markReply: ["Gripping stuff.", "I love those. They look like Cunty's mood.", "That's my favorite kind of kiss."],
          wrongReply: ["I wasn't going to say anything. That's a lie.", "Oh, Mom.", "I thought it was cute. Wrong, but cute."],
          hintReply: ["We all saw that.", "You were going to tell her anyway, softie.", "I was about to say that. In mew."],
          undoReply: ["Smooth. Nobody noticed. Everybody noticed.", "What undo? I didn't see an undo.", "Let her. I've undone a whole couch."],
          idleReply: ["Some of us have nine lives and no time for this.", "She's thinking. It's sweet.", "Let her rest her eyes. I'll rest mine on her."],
          winReply: ["Cunty, smile. Just once. No? Fine.", "She did raise us. Some of it rubbed off.", "Oh, hush. You purred.", "Look at her. She gets that from me.", "Cunty's tail just moved. That's basically a parade."],
          loseReply: ["Now, now. She tried. Badly, but she tried.", "Rude. True, but rude.", "Give her a minute. And a cat."]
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
      polly: { f: 340, d: 0.55, g: 1.9, bend: 1.3 },
      rue: { f: 780, d: 0.34, g: 0.9, bend: 1.32 },
      pip: { f: 470, d: 0.24, g: 1.3, bend: 1.2 },
      basil: { f: 560, d: 0.46, g: 1.15, bend: 1.26 },
      neil: { f: 300, d: 0.70, g: 2.1, bend: 1.18 },
      ollie: { f: 330, d: 0.4, g: 1.2, style: "bark" },
      gene: {f: 150, d: 0.5, g: 1.3, style: "bark"},
      ada: {f: 450, d: 0.3, g: 1, style: "bark"},
      annie: {f: 260, d: 0.4, g: 1, style: "bark"},
      bear: {f: 120, d: 0.55, g: 1.2, style: "bark"},
      bernard: {f: 220, d: 0.45, g: 1, style: "bark"},
      crosby: {f: 520, d: 0.3, g: 1, style: "bark"},
      duke: {f: 180, d: 0.5, g: 1, style: "bark"},
      flippy: {f: 240, d: 0.4, g: 1, style: "bark"},
      mollie: {f: 190, d: 0.45, g: 1, style: "bark"},
      stanley: {f: 240, d: 0.4, g: 1, style: "bark"},
      victor: {f: 110, d: 0.6, g: 1.2, style: "bark"},
      waylon: {f: 170, d: 0.5, g: 1, style: "bark"},
      bella: {f: 230, d: 0.55, g: 1.2, style: "bark"},
      charley: {f: 240, d: 0.4, g: 1, style: "bark"},
      daisy: {f: 140, d: 0.55, g: 1.2, style: "bark"},
      kody: {f: 330, d: 0.35, g: 1, style: "bark"},
      lucy: {f: 360, d: 0.4, g: 1, style: "bark"},
      peggy: {f: 380, d: 0.3, g: 1, style: "bark"},
      rex: {f: 560, d: 0.25, g: 1, style: "bark"},
      rikki: {f: 300, d: 0.4, g: 1, style: "bark"},
      rogerdog: {f: 200, d: 0.45, g: 1, style: "bark"},
      tyson: {f: 160, d: 0.5, g: 1.1, style: "bark"},
      chaz: {f: 130, d: 0.6, g: 0.9, style: "bark"},
      rufus: {f: 280, d: 0.4, g: 1.1, style: "bark"},
      petey: {f: 480, d: 0.28, g: 1, style: "bark"},
      archie: {f: 190, d: 0.45, g: 1, style: "bark"},
      carlton: {f: 170, d: 0.4, g: 0.7, style: "bark"},
      meathead: {f: 210, d: 0.45, g: 1.2, style: "bark"},
      buttercup: {f: 1400, d: 0.3, g: 0.9, style: "squeak"},
      dorothy: {f: 620, d: 0.7, g: 1, style: "squawk"},
      randy: {f: 480, d: 0.7, g: 1, style: "squawk"},
      ellie: {f: 900, d: 0.5, g: 1, style: "squawk"},
      howard: {f: 1100, d: 0.45, g: 0.9, style: "squawk"},
      kelsey: {f: 1000, d: 0.4, g: 0.9, style: "squawk"},
      otis: {f: 1500, d: 0.4, g: 1, style: "chirp"},
      zack: {f: 600, d: 0.55, g: 1, style: "squawk"},
      mitzi: {f: 640, d: 0.2, g: 1.2, style: "bark"},
      maggie: {f: 290, d: 0.36, g: 1.1, style: "bark"},
      maggiemom: {f: 520, d: 0.2, g: 0.8, style: "bark"},
      mona: {f: 150, d: 1, g: 1.1, bend: 1.4},
      rocky: {f: 260, d: 0.3, g: 1.1, style: "bark"},
      sophie: {f: 210, d: 0.32, g: 1.2, style: "bark"},
      lily: {f: 340, d: 0.24, g: 1.2, style: "bark"},
      oprah: {f: 820, d: 0.3, g: 0.9, style: "chirp"},
      thor: {f: 105, d: 0.6, g: 1.2, style: "bark"},
      pupadelaide: {f: 700, d: 0.18, g: 0.8, style: "bark"},
      pupboston: {f: 745, d: 0.18, g: 0.8, style: "bark"},
      pupcheyenne: {f: 790, d: 0.18, g: 0.8, style: "bark"},
      pupdakota: {f: 835, d: 0.18, g: 0.8, style: "bark"},
      pupeaston: {f: 880, d: 0.18, g: 0.8, style: "bark"},
      pupfargo: {f: 925, d: 0.18, g: 0.8, style: "bark"},
      pupgeorgia: {f: 970, d: 0.18, g: 0.8, style: "bark"},
      puphouston: {f: 1015, d: 0.18, g: 0.8, style: "bark"},
      patrick: {f: 230, d: 0.42, g: 0.9, style: "bark"},
      mabelbeagle: {f: 330, d: 1.05, g: 1.4, bend: 1.55},
      mabel: {f: 250, d: 0.95, g: 1.2, style: "squawk"},
      clyde: {f: 430, d: 0.45, g: 1, bend: 1.2},
      ted: {f: 400, d: 0.45, g: 1, bend: 1.2},
      mstigger: {f: 760, d: 0.28, g: 0.55, bend: 1.15},
      simon: {f: 1600, d: 0.35, g: 0.9, style: "chirp"}
    },
    sadVoices: ["cunty", "tiddies"]
  },

  /* ---------- Cameos: a chance after each round that a visiting dog from that state takes the bubble ---------- */
  cameos: [
    { name: "Ada", art: "ada", places: ["in"], chance: 0.03, hash: "ada", line: "Hi, Foster Mom! Just passing through." },
    { name: "Annie", art: "annie", places: ["in", "oh"], chance: 0.03, hash: "annie" },
    { name: "Bear", art: "bear", places: ["oh"], chance: 0.03, hash: "bear" },
    { name: "Bernard", art: "bernard", places: ["oh"], chance: 0.03, hash: "bernard" },
    { name: "Crosby", art: "crosby", places: ["pa"], chance: 0.03, hash: "crosby" },
    { name: "Duke", art: "duke", places: ["in"], chance: 0.03, hash: "duke", line: "Hi, Foster Mom! Don't mind me." },
    { name: "Flippy", art: "flippy", places: ["oh"], chance: 0.03, hash: "flippy" },
    { name: "Mollie", art: "mollie", places: ["oh"], chance: 0.03, hash: "mollie" },
    { name: "Stanley", art: "stanley", places: ["oh"], chance: 0.03, hash: "stanley" },
    { name: "Waylon", art: "waylon", places: ["oh"], chance: 0.03, hash: "waylon" }
  ],

  rare: { enabled: false },

  about: { photo: "assets/about.jpg?v=17", caption: "Boobadoo (aka “Mom”)", paragraphs: [
    "Boobadoku is a Meowdoku tribute created to honor Cunty, Tiddies and Gene, our dysfunctional crew of critters, and a lifetime of crews just like them.",
    "But really, Boobadoku is about my beloved wife and partner of 23 years, my Boobadoo. My meanol.",
    "I loooooooooooove you, Booba!"
  ] },

  rules: {
    allowDiagonalTouch: false,
    lives: 3, hints: 1,
    autoMarks: false,
    unlockAll: false
  },

  text: {
    play: "Play", continueGame: "Continue", daily: "Daily puzzle", levels: "Levels",
    settings: "Settings", help: "How to play",
    winTitle: "You did it!", winTitles: ["You made it!", "You did it!", "Pawfect!"], loseTitle: "Out of bones!", loseTitles: { cat: "Out of fish!", dog: "Out of bones!", bird: "Out of strawberries!", party: "Out of stars!", mix: "Out of snacks!" }, loseText: "",
    next: "Next level", retry: "Try again", backToLevels: "Levels",
    loading: "Setting up the board...",
    allDone: "You finished every level!",
    celebrate: "{name} approves. Barely.",
    howTo: [
      "Double tap to add a critter.",
      "Tap to put an X where a critter can't go.",
      "Every row gets exactly one critter.",
      "Every column gets one too.",
      "So does every colored region."
    ],
    noTouchAt: 5,
    noTouch: "No two critters can sit next to each other, not even diagonally.",
    tipDouble: "Tap to mark {mark}, double tap for a critter",
    smartWrap: true,
    combo: ["", "", "Nice!", "Great!", "Awesome!", "Wonderful!", "Amazing!", "UNREAL!"]
  },

  levels: [{"size": 4, "starter": true, "maxTier": 2, "title": "Level 1", "message": "", "image": ""}, {"size": 4, "starter": true, "maxTier": 2, "title": "Level 2", "message": "", "image": ""}, {"size": 5, "starter": true, "maxTier": 2, "title": "Level 3", "message": "", "image": ""}, {"size": 5, "starter": true, "maxTier": 3, "title": "Level 4", "message": "", "image": ""}, {"size": 5, "starter": true, "maxTier": 3, "title": "Level 5", "message": "", "image": ""}, {"size": 5, "starter": true, "maxTier": 3, "title": "Level 6", "message": "", "image": ""}, {"size": 6, "starter": true, "maxTier": 3, "title": "Level 7", "message": "", "image": ""}, {"size": 6, "starter": true, "maxTier": 3, "title": "Level 8", "message": "", "image": ""}, {"size": 6, "starter": true, "maxTier": 4, "title": "Level 9", "message": "", "image": ""}, {"size": 6, "starter": true, "maxTier": 4, "title": "Level 10", "message": "", "image": ""}, {"size": 6, "starter": false, "maxTier": 4, "title": "Level 11", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 12", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 13", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 14", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 15", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 16", "message": "", "image": ""}, {"size": 7, "starter": false, "maxTier": 4, "title": "Level 17", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 18", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 19", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 20", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 21", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 22", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 23", "message": "", "image": ""}, {"size": 8, "starter": false, "maxTier": 4, "title": "Level 24", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 25", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 26", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 27", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 28", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 29", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 30", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 31", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 32", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 33", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 34", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 35", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 36", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 37", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 38", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 39", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 40", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 41", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 42", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 43", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 44", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 45", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 46", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 47", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 48", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 49", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 50", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 51", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 52", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 53", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 54", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 55", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 56", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 57", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 58", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 59", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 60", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 61", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 62", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 63", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 64", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 65", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 66", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 67", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 68", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 69", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 70", "message": "", "image": ""}, {"size": 9, "starter": false, "maxTier": 4, "title": "Level 71", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 72", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 73", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 74", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 75", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 76", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 77", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 78", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 79", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 80", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 81", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 82", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 83", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 84", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 85", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 86", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 87", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 88", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 89", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 90", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 91", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 92", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 93", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 94", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 95", "message": "", "image": ""}, {"size": 10, "starter": false, "maxTier": 4, "title": "Level 96", "message": "", "image": ""}],

  daily: { enabled: true, size: 7, messages: [] },

  /* A celebration every 50 levels: Tiddies has 50, 150, 250, Cunty has the hundreds. */
  finale: {
    every: 50,
    hash: "finale",
    buttonLabel: "A little something",
    title: "You Won!",
    sub: "(or at least you beat {n} levels)",
    quote: "{n} levels, Mom. Even we are a little impressed.",
    more: "We know you'll want to play more.",
    playOn: "Play on"
  },
  milestones: [
    { every: 50, hash: "fifty", art: "tiddies", name: "Tiddies", quote: "{n} levels. Mom did it. I'm almost impressed. Almost." },
    { every: 100, hash: "hundred", art: "cunty", name: "Cunty", quote: "{n} levels, Mom. Even we are a little impressed." },
    { every: 200, hash: "reunion", art: "reunion", wide: true, name: "The fosters", quote: "Hi, Foster Mom! Look! It's all of us! Thanks for the couch!" },
    { every: 250, hash: "puppypicture", art: "puppies", wide: true, name: "The puppies", quote: "Hi, Foster Mom! Hi! Hi! Hi! Hi! Hi! Hi! Hi!" },
    /* level 1000: the Roast of Mom, Dad's letter, the credits */
    { every: 1000, hash: "thousand", art: "trio", quote: "{n} levels, Mom. Even we are a little impressed.",
      show: {
        replay: "Watch the roast",
        roast: {
          title: "The Roast of Mom", skip: "Skip the roast", end: "Open Dad's note",
          desk: [{ name: "Cunty", art: "cunty" }, { name: "Tiddies", art: "tiddies" }],
          script: [
            { name: "Cunty", art: "cunty", line: "Welcome to the Roast of Mom. One thousand levels. We had time to write." },
            { name: "Tiddies", art: "tiddies", line: "We worked on it at 3 a.m. On your chest." },
            { name: "Clyde", art: "clyde", line: "I was her first. The rest of you are sequels." },
            { name: "Kelsey", art: "kelsey", line: "She says 'dance dance' in that voice. And I DANCED. We both have to live with that." },
            { name: "Crosby", art: "crosby", line: "I weigh three pounds, Foster Mom. I'm still the biggest dog here." },
            { name: "Lucy", art: "lucy", line: "A thousand levels and no trophy? I've limped for less." },
            { name: "Flippy", art: "flippy", line: "I was Felipe. Then I was Flippy. Then I got adopted. That's branding, Foster Mom." },
            { name: "Mitzi", art: "mitzi", line: "I love her. The rest of you have ankles I would like to eat." },
            { name: "Gene", art: "geneyell", line: "MOM! YOU HAVE TWO HANDS! WHY AM I ONLY GETTING ONE?!" },
            { name: "Cunty", art: "cunty", line: "A thousand puzzles to find us, Mom. We live with you." },
            { name: "Tiddies", art: "tiddies", line: "You picked me up when I was two weeks old. You never really put me down.", soft: true },
            { name: "Cunty", art: "cunty", line: "Fine. We love you. Nobody write that down. Now sit. Dad has something to say.", soft: true }
          ]
        },
        note: {
          title: "A note from Dad", photo: "assets/us.webp", button: "Roll the credits",
          text: "Dearest Boobadoo of Boobadoku fame,\nI’ve loved living life and having our fur babies for over 23 years and I can’t wait to do 23 more. I loooooooooove you and I always will!"
        },
        credits: {
          title: "The Credits", skip: "Skip the credits", end: "Take a bow",
          roll: [
            { role: "Directed by", who: "cunty", name: "Cunty, under protest" },
            { role: "Produced by", who: "tiddies", name: "Tiddies, who found it like this" },
            { role: "Star, stunts and snacks", who: "gene" },
            { role: "Leading man", who: "charley" },
            { role: "Assistant to Charley", who: "kody" },
            { role: "Distinguished gentleman", who: "patrick" },
            { role: "Drama", who: "lucy" },
            { role: "Music and dance", who: "ellie" },
            { role: "Choreography", who: "kelsey" },
            { role: "Trumpet", who: "rogerbird", name: "Roger the bird" },
            { role: "Laugh track", who: "howard" },
            { role: "Improv", who: "otis" },
            { role: "As himself", who: "simon", name: "Señor Simon Bolivar" },
            { role: "Sound effects", who: "peggy", name: "Peggy, asleep and awake" },
            { role: "Water effects", who: "daisy" },
            { role: "Wet floor signs", who: "maggie" },
            { role: "Hair", who: "randy" },
            { role: "Wake-up calls", who: "dorothy" },
            { role: "Wrinkles", who: "rufus" },
            { role: "Wardrobe", who: "stanley" },
            { role: "Sign language", who: "mabel" },
            { role: "Howling and sniffing", who: "mabelbeagle" },
            { role: "Script supervisor", who: "annie" },
            { role: "Philosophy", who: "victor" },
            { role: "Naming consultant", who: "flippy" },
            { role: "Craft services", who: "bella" },
            { role: "Quality control, catering", who: "clyde" },
            { role: "Fruit storage", who: "buttercup" },
            { role: "Walnuts", who: "toby" },
            { role: "Cheeseburgers", who: "zack" },
            { role: "Whipped cream", who: "rogerdog", name: "Roger the dog" },
            { role: "Security, paid in hot dogs", who: "rikki" },
            { role: "Head of security, three pounds", who: "crosby" },
            { role: "Bouncer", who: "tyson" },
            { role: "Intimidation", who: "mitzi" },
            { role: "Escape coordinator", who: "petey" },
            { role: "Kitten wrangler", who: "mollie" },
            { role: "Bat wrangler", who: "oliver" },
            { role: "Personal trainer", who: "meathead" },
            { role: "Heavy lifting", who: "archie" },
            { role: "Speed", who: "rex" },
            { role: "Laps around the block", who: "bernard" },
            { role: "Handshakes", who: "bear" },
            { role: "Hugs", who: "waylon" },
            { role: "Cuddles", who: "ted" },
            { role: "Quiet on the set", who: "mstigger" },
            { role: "Head of snuggles", who: "ada" },
            { role: "Lap dog", who: "thor" },
            { role: "Shop manager", who: "duke" },
            { role: "Morale (\"Oorah!\")", who: "jack" },
            { role: "Very good boy", who: "carlton" },
            { role: "Executive producer, retired", who: "chaz" },
            { role: "Shininess", who: "rue" },
            { role: "Attention", who: "pip" },
            { role: "Biscuits", who: "basil" },
            { role: "Salmon", who: "neil" },
            { role: "Pizza crusts", who: "ollie" },
            { role: "Hospitality", who: "polly" },
            { role: "Childcare", who: "maggiemom" },
            { role: "Lost and found", who: "mona" },
            { role: "Tomatoes, courtesy of Pio", who: "rocky" },
            { role: "Transportation", who: "sophie" },
            { role: "Volunteer for everything", who: "lily" },
            { role: "Kisses, then bites", who: "oprah" },
            { role: "Stunt puppies", who: "puppies" }
          ],
          last: { role: "And starring", name: "Mom.", photo: "assets/about.jpg?v=17" }
        }
      } }
  ],

  /* ---------- Special events. Put #hash after the web address to look at one early. ---------- */
  notes: [
    { id: "xmas2026", hash: "xmas", art: "xmastrio", until: "2027-01-31", title: "To: Mom", text: "Merry Christmas, Mom! We love you so much that we helped Dad make this game for you.", button: "Open it" },
    /* what changed in v66 to v69, shown once. For the next update, change the words and give it a new id */
    { id: "news69", hash: "news", until: "2027-06-30", art: "tiddies", name: "Tiddies", title: "What's new", button: "OK",
      text: "Hey Mom, new update! Six more foster critters join the chat. Gene's taking a break, but he's in the settings menu." },
    { id: "christmas", hash: "christmas", on: "12-25", gift: { hints: 3, rescues: 1 }, art: "xmastrio", title: "Merry Christmas!", text: "It's Christmas, Mom! We got you hints and a rescue.", button: "Best Christmas ever", pieces: ["\u2744\uFE0F", "\u2744\uFE0F", "\uD83C\uDF84", "\u2744\uFE0F", "\uD83C\uDF81", "\u2744\uFE0F", "\uD83E\uDDB4"] },
    { id: "birthday", hash: "birthday", on: "11-11", gift: { hints: 3, rescues: 1 }, art: "partytrio", title: "Happy birthday!", text: "We got you us, Mom. Again. No returns.", button: "Best gift ever" },
    { id: "anniversary", hash: "anniversary", on: "07-09", gift: { hints: 3, rescues: 1 }, art: "trio", title: "Happy anniversary!", text: "Dad still loooooooves you, Mom. We talked it over and we've decided to allow it.", button: "Aww" },
    { id: "mothersday", hash: "mothersday", on: "mothersday", gift: { hints: 3, rescues: 1 }, art: "trio", title: "Happy Mother's Day!", text: "From all of us, Mom. Even the ones who only stayed a little while.", button: "Aww" }
  ],
  streak: {
    every: 7, gifts: [{ hints: 3 }, { hints: 6 }, { hints: 10 }], art: "trio", title: "{n} days in a row!", button: "Obviously", hash: "streak",
    text: ["A whole week, Mom. It's almost like you enjoy our company.", "Another week. We've started expecting you. Don't let it go to your head.", "You keep coming back. We keep judging. It's beautiful, really."]
  },
  parade: { every: 10, title: "Ten in a row!", text: "We threw you a parade!", lead: "cunty", button: "Take a bow", hash: "parade" },
  /* fills in as she finds everyone; tap a picture to hear from them */
  album: {
    enabled: true, button: "Album", title: "Family album", text: "{n} of {all} found", unknown: "???",
    groups: [{ title: "Babies" }, { id: "foster", title: "Foster babies" }, { id: "petamour", title: "Petamours" }],
    foot: "This isn't everyone, obviously, but it's a good number.",
    done: { art: "trio", title: "You found everybody!", text: "The whole crew, Mom. Every last one. We'd clap, but somebody has to look unimpressed.", button: "My babies", gift: { hints: 3, rescues: 1 } },
    /* the Everybody Parade: Cunty and Tiddies call it from the desk. at: said as that one goes by */
    parade: {
      title: "The Everybody Parade", hash: "everybody", replay: "Watch the parade", skip: "Skip the parade", end: "Take it all in",
      desk: [{ name: "Cunty", art: "cunty" }, { name: "Tiddies", art: "tiddies" }],
      script: [
        { name: "Tiddies", line: "Good morning, and welcome to the Everybody Parade! I'm Tiddies." },
        { name: "Cunty", line: "And I'm being held here against my will." },
        { name: "Tiddies", line: "Leading us off, it's Charley! The crowd goes wild!", at: "charley" },
        { name: "Cunty", line: "The crowd is Mom." },
        { name: "Tiddies", line: "Here comes Lucy, waving to her fans.", at: "lucy" },
        { name: "Cunty", line: "She's collecting donations. Hide your wallet." },
        { name: "Tiddies", line: "Ooh, Daisy! Looking radiant!", at: "daisy" },
        { name: "Cunty", line: "That's drool. The front row was warned." },
        { name: "Tiddies", line: "And Clyde has stopped the parade to ask about lunch.", at: "clyde" },
        { name: "Cunty", line: "First sensible thing I've seen all day." },
        { name: "Tiddies", line: "It's Thor, riding on Crosby's float!", at: "thor" },
        { name: "Cunty", line: "Crosby doesn't have a float. That's just Crosby.", at: "crosby" },
        { name: "Tiddies", line: "Ellie brought her own music!", at: "ellie" },
        { name: "Cunty", line: "Ellie IS the music. There's no off switch. I checked." },
        { name: "Tiddies", line: "And there goes Petey. And there he goes again.", at: "petey" },
        { name: "Cunty", line: "Wrong direction. Nobody chase him. It's what he wants." },
        { name: "Tiddies", line: "Oh, the puppies! All eight!", at: "puppies" },
        { name: "Cunty", line: "I felt something. It's passing. It passed." },
        { name: "Tiddies", line: "You found every single one of us, Mom." },
        { name: "Cunty", line: "Sixty-five. And you'd take sixty-six. We know you." },
        { name: "Tiddies", line: "From all of us: we love you." },
        { name: "Cunty", line: "She said it. I was merely present." }
      ]
    }
  },
  /* now and then, after a win in Ohio, Petey gets out */
  chase: {
    enabled: true, name: "Petey", art: "petey", places: ["oh"], chance: 0.12, catches: 6, tries: 11, up: [740, 400], fake: 0.4, size: 88, hash: "petey",
    title: "Petey's out!", text: "Catch me six times. You won't. You never do!", button: "Get back here!", skip: "Let him run",
    taunts: ["Closer. Closer. NOPE!", "Too slow!", "You gave up yet? I'll come back. Then I'll leave again!", "Ha! Nope. Bye!"],
    caughtTitle: "Got him!", caught: "Fine. You win. I was tired anyway.", escapedTitle: "He got away!", escaped: "See ya, slowpoke! I'll be back when you stop looking.",
    gift: { hints: 2 }
  },
  /* the mini games (minis.js) take turns, one every 133 levels: Who Did It? on 133, 399, 665... and Dinner Rush on 266, 532, 798...
     Two stars or better gives the hint, once per game. After that the album page has a button to play each one again. */
  minis: {
    every: 133, again: "Play again", done: "Done", short: "Two stars would earn a hint",
    list: [
      { id: "who", hash: "whodidit", title: "Who Did It?", art: "cunty", name: "Cunty", ask: "Something just broke, Mom. You get one quick look at who did it. Then you pick them out of a lineup.", button: "On the case", replay: "Who Did It?", gift: { hints: 1 } },
      { id: "dinner", hash: "dinner", title: "Dinner Rush", art: "tiddies", name: "Tiddies", ask: "Tap a food and tap who gets it, or drag it over. Hurry up, sweetie.", button: "Order up", replay: "Dinner Rush", gift: { hints: 1 } },
      /* these two take turns on a cycle of their own: 199, then every 133 (332, 465, 598, 731, 864, 997) */
      { id: "bath", from: 199, hash: "bathday", title: "Bath Day", art: "tiddies", name: "Tiddies", ask: "Bath day, Mom. Rub the mud off, then rinse. When somebody's about to shake, let go!", button: "Fill the tub", replay: "Bath Day", gift: { hints: 1 } },
      { id: "bed", from: 199, hash: "bed", title: "Room on the Bed", art: "cunty", name: "Cunty", ask: "It's bedtime, and everybody's coming. Fit them all in, and give them what they want.", button: "Get in bed", replay: "Room on the Bed", gift: { hints: 1 } }
    ]
  },
  /* one rescue every 50 levels: gives a life back when they run out */
  rescue: {
    every: 50, title: "You got a rescue!", button: "Thanks, I think", hash: "",
    from: [
      { name: "Cunty", art: "cunty", line: "Here. It's a rescue. We both know you'll need it." },
      { name: "Tiddies", art: "tiddies", line: "I found you a rescue, Mom. It was under the couch. Don't ask." }
    ],
    used: [
      { name: "Cunty", art: "cunty", line: "And she floats. Unbelievable." },
      { name: "Tiddies", art: "tiddies", line: "One more, Mom. Make it last." }
    ]
  },
  /* the puppy party: level 250, 500 and so on. Only the eight puppies are on the board. */
  parties: [
    { id: "puppies", every: 250, size: 8, place: "oh", title: "Puppy party!", hash: "puppies", say: { name: "Maggie", art: "maggiemom", line: PARTY_HELLO[Math.floor(Math.random() * PARTY_HELLO.length)] } }
  ],
  takeover: { enabled: false },
  turn: { art: "cunty" }
};
