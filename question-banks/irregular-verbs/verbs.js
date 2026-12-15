/*
 * Irregular Verbs bank — English Learning Lab
 * Status: DRAFT, pending pedagogical review by Nathaly.
 *
 * Editing guide (no programming needed):
 * - Each verb has: base, past, pp (past participle), es (Spanish meaning),
 *   an optional note, and example sentences.
 * - Several correct answers are separated with "/" (for example "learned/learnt").
 * - In example sentences, "___" marks the gap. "form" is "past" or "pp".
 *   Use "answer" only when a single variant fits the sentence (for example "was").
 * - English variant: US spelling by default; common UK variants are accepted.
 */
(function (root) {
  "use strict";

  var bank = {
    meta: {
      id: "irregular-verbs",
      version: "0.1.0",
      variant: "US English (UK variants accepted)",
      status: "draft"
    },
    levels: [
      {
        id: "A1",
        title: "Beginner",
        description: "The most common verbs for everyday life.",
        sublevels: [
          {
            id: "A1.1",
            title: "Everyday basics",
            verbs: [
              { base: "be", past: "was/were", pp: "been", es: "ser, estar",
                note: "Use 'was' with I/he/she/it and 'were' with you/we/they.",
                examples: [
                  { form: "past", text: "I ___ very tired after work yesterday.", answer: "was" },
                  { form: "pp", text: "Have you ever ___ to London?" }
                ] },
              { base: "have", past: "had", pp: "had", es: "tener",
                examples: [
                  { form: "past", text: "We ___ pizza for dinner last night." },
                  { form: "pp", text: "I have ___ this bike for two years." }
                ] },
              { base: "do", past: "did", pp: "done", es: "hacer",
                examples: [
                  { form: "past", text: "She ___ her homework after school." },
                  { form: "pp", text: "Have you ___ the dishes?" }
                ] },
              { base: "go", past: "went", pp: "gone", es: "ir",
                examples: [
                  { form: "past", text: "We ___ to the beach last Sunday." },
                  { form: "pp", text: "Dad has ___ to the supermarket." }
                ] },
              { base: "get", past: "got", pp: "gotten/got", es: "obtener, conseguir, llegar",
                note: "US English usually says 'gotten'; UK English says 'got'.",
                examples: [
                  { form: "past", text: "I ___ a new phone for my birthday." },
                  { form: "pp", text: "It has ___ very cold today." }
                ] },
              { base: "make", past: "made", pp: "made", es: "hacer, fabricar",
                examples: [
                  { form: "past", text: "My mom ___ a cake yesterday." },
                  { form: "pp", text: "I have ___ a new friend at school." }
                ] }
            ]
          },
          {
            id: "A1.2",
            title: "Daily routine",
            verbs: [
              { base: "eat", past: "ate", pp: "eaten", es: "comer",
                examples: [
                  { form: "past", text: "I ___ an apple for breakfast." },
                  { form: "pp", text: "Have you ___ lunch yet?" }
                ] },
              { base: "drink", past: "drank", pp: "drunk", es: "beber",
                examples: [
                  { form: "past", text: "He ___ a glass of milk this morning." },
                  { form: "pp", text: "I have ___ three cups of coffee today." }
                ] },
              { base: "sleep", past: "slept", pp: "slept", es: "dormir",
                examples: [
                  { form: "past", text: "The baby ___ for ten hours last night." },
                  { form: "pp", text: "I haven't ___ well this week." }
                ] },
              { base: "wake", past: "woke", pp: "woken", es: "despertar(se)",
                examples: [
                  { form: "past", text: "I ___ up at seven o'clock today." },
                  { form: "pp", text: "Has the baby ___ up?" }
                ] },
              { base: "take", past: "took", pp: "taken", es: "tomar, llevar",
                examples: [
                  { form: "past", text: "We ___ the bus to school yesterday." },
                  { form: "pp", text: "Who has ___ my pen?" }
                ] },
              { base: "come", past: "came", pp: "come", es: "venir",
                examples: [
                  { form: "past", text: "My friends ___ to my house on Saturday." },
                  { form: "pp", text: "Winter has ___ early this year." }
                ] }
            ]
          },
          {
            id: "A1.3",
            title: "People and talk",
            verbs: [
              { base: "see", past: "saw", pp: "seen", es: "ver",
                examples: [
                  { form: "past", text: "I ___ a great movie last weekend." },
                  { form: "pp", text: "Have you ___ my keys?" }
                ] },
              { base: "say", past: "said", pp: "said", es: "decir",
                examples: [
                  { form: "past", text: "She ___ 'good morning' to the teacher." },
                  { form: "pp", text: "He hasn't ___ a word all day." }
                ] },
              { base: "tell", past: "told", pp: "told", es: "contar, decir (a alguien)",
                examples: [
                  { form: "past", text: "Grandma ___ us a funny story." },
                  { form: "pp", text: "I have ___ you the answer twice." }
                ] },
              { base: "know", past: "knew", pp: "known", es: "saber, conocer",
                examples: [
                  { form: "past", text: "I ___ the answer, but I was shy." },
                  { form: "pp", text: "We have ___ each other since we were kids." }
                ] },
              { base: "give", past: "gave", pp: "given", es: "dar",
                examples: [
                  { form: "past", text: "My brother ___ me a book for my birthday." },
                  { form: "pp", text: "The teacher has ___ us a lot of homework." }
                ] },
              { base: "buy", past: "bought", pp: "bought", es: "comprar",
                examples: [
                  { form: "past", text: "We ___ new shoes at the mall." },
                  { form: "pp", text: "I have just ___ a ticket for the concert." }
                ] }
            ]
          }
        ]
      },
      {
        id: "A2",
        title: "Elementary",
        description: "Verbs for free time, home and travel.",
        sublevels: [
          {
            id: "A2.1",
            title: "Free time",
            verbs: [
              { base: "read", past: "read", pp: "read", es: "leer",
                note: "Same spelling, different sound: read /riːd/ → read /rɛd/ → read /rɛd/.",
                examples: [
                  { form: "past", text: "I ___ a comic on the train yesterday." },
                  { form: "pp", text: "Have you ___ this book?" }
                ] },
              { base: "write", past: "wrote", pp: "written", es: "escribir",
                note: "The past participle has a double t: written.",
                examples: [
                  { form: "past", text: "She ___ a postcard from Paris." },
                  { form: "pp", text: "I have ___ three emails this morning." }
                ] },
              { base: "sing", past: "sang", pp: "sung", es: "cantar",
                note: "Vowel pattern i → a → u, like drink, swim and begin.",
                examples: [
                  { form: "past", text: "We ___ 'Happy Birthday' to Ana." },
                  { form: "pp", text: "She has ___ in a choir for years." }
                ] },
              { base: "swim", past: "swam", pp: "swum", es: "nadar",
                note: "Vowel pattern i → a → u, like sing and drink.",
                examples: [
                  { form: "past", text: "We ___ in the lake last summer." },
                  { form: "pp", text: "Have you ever ___ in the ocean?" }
                ] },
              { base: "run", past: "ran", pp: "run", es: "correr",
                examples: [
                  { form: "past", text: "He ___ to catch the bus." },
                  { form: "pp", text: "I have ___ every morning this week." }
                ] },
              { base: "ride", past: "rode", pp: "ridden", es: "montar (bicicleta, caballo)",
                examples: [
                  { form: "past", text: "I ___ my bike to the park." },
                  { form: "pp", text: "Have you ever ___ a horse?" }
                ] }
            ]
          },
          {
            id: "A2.2",
            title: "Home and things",
            verbs: [
              { base: "put", past: "put", pp: "put", es: "poner",
                examples: [
                  { form: "past", text: "I ___ the milk in the fridge an hour ago." },
                  { form: "pp", text: "Where have you ___ the remote control?" }
                ] },
              { base: "cut", past: "cut", pp: "cut", es: "cortar",
                examples: [
                  { form: "past", text: "She ___ the bread into slices." },
                  { form: "pp", text: "Ouch! I have ___ my finger." }
                ] },
              { base: "find", past: "found", pp: "found", es: "encontrar",
                examples: [
                  { form: "past", text: "I ___ some money in my old jacket." },
                  { form: "pp", text: "Have you ___ your glasses?" }
                ] },
              { base: "lose", past: "lost", pp: "lost", es: "perder",
                examples: [
                  { form: "past", text: "He ___ his wallet on the bus." },
                  { form: "pp", text: "Oh no, I've ___ my keys again!" }
                ] },
              { base: "break", past: "broke", pp: "broken", es: "romper",
                examples: [
                  { form: "past", text: "The cat ___ my new cup." },
                  { form: "pp", text: "Someone has ___ the window." }
                ] },
              { base: "bring", past: "brought", pp: "brought", es: "traer",
                note: "Don't confuse brought (bring) with bought (buy).",
                examples: [
                  { form: "past", text: "She ___ a salad to the party." },
                  { form: "pp", text: "Have you ___ your umbrella?" }
                ] },
              { base: "leave", past: "left", pp: "left", es: "salir, irse, dejar",
                examples: [
                  { form: "past", text: "The train ___ at 8:15." },
                  { form: "pp", text: "Mom has already ___ for work." }
                ] }
            ]
          },
          {
            id: "A2.3",
            title: "Travel and people",
            verbs: [
              { base: "meet", past: "met", pp: "met", es: "conocer (a alguien), reunirse",
                examples: [
                  { form: "past", text: "I ___ my best friend at a café." },
                  { form: "pp", text: "Have you ___ our new teacher?" }
                ] },
              { base: "fly", past: "flew", pp: "flown", es: "volar",
                examples: [
                  { form: "past", text: "We ___ to Bogotá last month." },
                  { form: "pp", text: "I have never ___ in a helicopter." }
                ] },
              { base: "drive", past: "drove", pp: "driven", es: "conducir, manejar",
                examples: [
                  { form: "past", text: "Dad ___ us to the airport." },
                  { form: "pp", text: "She has ___ this car for ten years." }
                ] },
              { base: "send", past: "sent", pp: "sent", es: "enviar",
                examples: [
                  { form: "past", text: "I ___ you a message last night." },
                  { form: "pp", text: "Have you ___ the invitations?" }
                ] },
              { base: "pay", past: "paid", pp: "paid", es: "pagar",
                note: "Spelling: paid, not 'payed'.",
                examples: [
                  { form: "past", text: "We ___ for the tickets online." },
                  { form: "pp", text: "I have already ___ the bill." }
                ] },
              { base: "speak", past: "spoke", pp: "spoken", es: "hablar",
                examples: [
                  { form: "past", text: "The guide ___ English and Spanish." },
                  { form: "pp", text: "Have you ___ to the manager?" }
                ] },
              { base: "begin", past: "began", pp: "begun", es: "empezar, comenzar",
                examples: [
                  { form: "past", text: "The concert ___ at nine." },
                  { form: "pp", text: "It has just ___ to rain." }
                ] }
            ]
          }
        ]
      },
      {
        id: "B1",
        title: "Intermediate",
        description: "Verbs for study, work, feelings and change.",
        sublevels: [
          {
            id: "B1.1",
            title: "Learning and work",
            verbs: [
              { base: "learn", past: "learned/learnt", pp: "learned/learnt", es: "aprender",
                note: "US English prefers 'learned'; UK English also uses 'learnt'.",
                examples: [
                  { form: "past", text: "I ___ to swim when I was six." },
                  { form: "pp", text: "She has ___ a lot of new words this month." }
                ] },
              { base: "teach", past: "taught", pp: "taught", es: "enseñar",
                examples: [
                  { form: "past", text: "Mr. Lee ___ us how to play chess." },
                  { form: "pp", text: "She has ___ English for fifteen years." }
                ] },
              { base: "understand", past: "understood", pp: "understood", es: "entender",
                examples: [
                  { form: "past", text: "Nobody ___ the instructions, so the teacher explained them again." },
                  { form: "pp", text: "Have you ___ everything in the article?" }
                ] },
              { base: "forget", past: "forgot", pp: "forgotten", es: "olvidar",
                examples: [
                  { form: "past", text: "I ___ my friend's birthday last year." },
                  { form: "pp", text: "Don't worry, I haven't ___ about the meeting." }
                ] },
              { base: "choose", past: "chose", pp: "chosen", es: "elegir, escoger",
                examples: [
                  { form: "past", text: "We ___ the blue sofa in the end." },
                  { form: "pp", text: "Have you ___ a topic for your presentation?" }
                ] },
              { base: "spend", past: "spent", pp: "spent", es: "gastar, pasar (tiempo)",
                examples: [
                  { form: "past", text: "They ___ two weeks in Cartagena." },
                  { form: "pp", text: "I have ___ all my money on books." }
                ] },
              { base: "think", past: "thought", pp: "thought", es: "pensar, creer",
                examples: [
                  { form: "past", text: "I ___ the exam would be harder." },
                  { form: "pp", text: "Have you ___ about my offer?" }
                ] }
            ]
          },
          {
            id: "B1.2",
            title: "Feelings and actions",
            verbs: [
              { base: "feel", past: "felt", pp: "felt", es: "sentir(se)",
                examples: [
                  { form: "past", text: "I ___ nervous before the interview." },
                  { form: "pp", text: "I have never ___ so happy." }
                ] },
              { base: "fall", past: "fell", pp: "fallen", es: "caer(se)",
                note: "Don't confuse fell (fall) with felt (feel).",
                examples: [
                  { form: "past", text: "He slipped and ___ on the ice." },
                  { form: "pp", text: "Prices have ___ since January." }
                ] },
              { base: "hold", past: "held", pp: "held", es: "sostener, celebrar (un evento)",
                examples: [
                  { form: "past", text: "She ___ the baby in her arms." },
                  { form: "pp", text: "This year the meeting has been ___ online." }
                ] },
              { base: "keep", past: "kept", pp: "kept", es: "guardar, mantener",
                examples: [
                  { form: "past", text: "He ___ his promise." },
                  { form: "pp", text: "Have you ___ the receipt?" }
                ] },
              { base: "win", past: "won", pp: "won", es: "ganar",
                examples: [
                  { form: "past", text: "Our team ___ the final 2–1." },
                  { form: "pp", text: "She has ___ three awards this year." }
                ] },
              { base: "hurt", past: "hurt", pp: "hurt", es: "doler, lastimar",
                examples: [
                  { form: "past", text: "I ___ my back while I was lifting a box." },
                  { form: "pp", text: "Have you ___ yourself?" }
                ] },
              { base: "steal", past: "stole", pp: "stolen", es: "robar",
                examples: [
                  { form: "past", text: "Someone ___ my bike last night." },
                  { form: "pp", text: "The painting has been ___ from the museum." }
                ] }
            ]
          },
          {
            id: "B1.3",
            title: "Change and movement",
            verbs: [
              { base: "grow", past: "grew", pp: "grown", es: "crecer, cultivar",
                examples: [
                  { form: "past", text: "My grandfather ___ tomatoes in his garden." },
                  { form: "pp", text: "The city has ___ a lot in the last ten years." }
                ] },
              { base: "throw", past: "threw", pp: "thrown", es: "lanzar, tirar",
                examples: [
                  { form: "past", text: "She ___ the ball to her dog." },
                  { form: "pp", text: "Have you ___ away the old newspapers?" }
                ] },
              { base: "hide", past: "hid", pp: "hidden", es: "esconder(se)",
                examples: [
                  { form: "past", text: "The children ___ behind the door." },
                  { form: "pp", text: "Where have you ___ the presents?" }
                ] },
              { base: "shake", past: "shook", pp: "shaken", es: "sacudir, temblar",
                examples: [
                  { form: "past", text: "The ground ___ during the earthquake." },
                  { form: "pp", text: "He was ___ by the terrible news." }
                ] },
              { base: "lend", past: "lent", pp: "lent", es: "prestar (a alguien)",
                examples: [
                  { form: "past", text: "My sister ___ me her laptop." },
                  { form: "pp", text: "I have ___ that book to someone, but I can't remember who." }
                ] },
              { base: "rise", past: "rose", pp: "risen", es: "subir, elevarse",
                note: "'Rise' has no object (prices rise). 'Raise' is regular and needs an object (raise your hand).",
                examples: [
                  { form: "past", text: "The sun ___ at 5:45 this morning." },
                  { form: "pp", text: "Unemployment has ___ by two percent." }
                ] }
            ]
          }
        ]
      },
      {
        id: "B2",
        title: "Upper intermediate",
        description: "Less frequent verbs and confusing pairs.",
        sublevels: [
          {
            id: "B2.1",
            title: "Communication and decisions",
            verbs: [
              { base: "mean", past: "meant", pp: "meant", es: "significar, querer decir",
                note: "Pronunciation changes: mean /miːn/ → meant /mɛnt/.",
                examples: [
                  { form: "past", text: "Sorry, I ___ Tuesday, not Thursday." },
                  { form: "pp", text: "I have always ___ to visit Peru." }
                ] },
              { base: "forbid", past: "forbade", pp: "forbidden", es: "prohibir",
                examples: [
                  { form: "past", text: "Her parents ___ her to go out on school nights." },
                  { form: "pp", text: "Smoking is ___ in all public buildings." }
                ] },
              { base: "swear", past: "swore", pp: "sworn", es: "jurar, decir groserías",
                examples: [
                  { form: "past", text: "He ___ he would never lie again." },
                  { form: "pp", text: "The witness had ___ to tell the truth." }
                ] },
              { base: "bet", past: "bet", pp: "bet", es: "apostar",
                examples: [
                  { form: "past", text: "I ___ you would forget, and you did!" },
                  { form: "pp", text: "He has ___ all his savings on one horse." }
                ] },
              { base: "deal", past: "dealt", pp: "dealt", es: "tratar, lidiar con",
                examples: [
                  { form: "past", text: "She ___ with the complaint very professionally." },
                  { form: "pp", text: "We have ___ with worse problems before." }
                ] },
              { base: "withdraw", past: "withdrew", pp: "withdrawn", es: "retirar(se)",
                note: "Follows the same pattern as draw → drew → drawn.",
                examples: [
                  { form: "past", text: "He ___ $200 from the ATM." },
                  { form: "pp", text: "The company has ___ the product from the market." }
                ] }
            ]
          },
          {
            id: "B2.2",
            title: "The physical world",
            verbs: [
              { base: "freeze", past: "froze", pp: "frozen", es: "congelar(se)",
                examples: [
                  { form: "past", text: "The lake ___ during the night." },
                  { form: "pp", text: "My computer has ___ again!" }
                ] },
              { base: "bend", past: "bent", pp: "bent", es: "doblar, inclinarse",
                examples: [
                  { form: "past", text: "He ___ down to tie his shoelaces." },
                  { form: "pp", text: "The rules have been ___ for VIP guests." }
                ] },
              { base: "dig", past: "dug", pp: "dug", es: "cavar, excavar",
                examples: [
                  { form: "past", text: "The dog ___ a hole in the garden." },
                  { form: "pp", text: "Archaeologists have ___ up ancient coins here." }
                ] },
              { base: "shine", past: "shone/shined", pp: "shone/shined", es: "brillar",
                note: "'Shone' is the usual form for light (the sun shone). 'Shined' is common in US English and for polishing (he shined his shoes).",
                examples: [
                  { form: "past", text: "The sun ___ all afternoon.", answer: "shone/shined" },
                  { form: "pp", text: "The moon had ___ brightly all night.", answer: "shone/shined" }
                ] },
              { base: "burst", past: "burst", pp: "burst", es: "reventar, estallar",
                examples: [
                  { form: "past", text: "The balloon ___ with a loud bang." },
                  { form: "pp", text: "The river has ___ its banks." }
                ] },
              { base: "sink", past: "sank", pp: "sunk", es: "hundir(se)",
                examples: [
                  { form: "past", text: "The Titanic ___ in 1912." },
                  { form: "pp", text: "The ship had ___ before help arrived." }
                ] },
              { base: "wear", past: "wore", pp: "worn", es: "llevar puesto, usar (ropa)",
                examples: [
                  { form: "past", text: "She ___ a red dress to the wedding." },
                  { form: "pp", text: "These jeans are completely ___ out." }
                ] }
            ]
          },
          {
            id: "B2.3",
            title: "Tricky verbs",
            verbs: [
              { base: "lie", past: "lay", pp: "lain", es: "yacer, estar tumbado",
                note: "Careful: lie (be in a flat position) → lay → lain. Lie (say something false) is regular: lied → lied.",
                examples: [
                  { form: "past", text: "He ___ on the sofa all afternoon." },
                  { form: "pp", text: "The letter had ___ unopened on the desk for weeks." }
                ] },
              { base: "lay", past: "laid", pp: "laid", es: "colocar, poner (algo)",
                note: "'Lay' needs an object: lay the table, lay eggs. Spelling: laid, not 'layed'.",
                examples: [
                  { form: "past", text: "She ___ the blanket on the bed." },
                  { form: "pp", text: "The hens have ___ six eggs today." }
                ] },
              { base: "seek", past: "sought", pp: "sought", es: "buscar (formal)",
                examples: [
                  { form: "past", text: "Thousands of people ___ shelter in the stadium." },
                  { form: "pp", text: "She has ___ advice from a lawyer." }
                ] },
              { base: "strike", past: "struck", pp: "struck", es: "golpear, impactar, hacer huelga",
                examples: [
                  { form: "past", text: "Lightning ___ the old tree." },
                  { form: "pp", text: "I was ___ by how calm she was." }
                ] },
              { base: "tear", past: "tore", pp: "torn", es: "rasgar, romper (papel, tela)",
                examples: [
                  { form: "past", text: "He ___ the letter into pieces." },
                  { form: "pp", text: "I've ___ my jacket on a nail." }
                ] },
              { base: "bind", past: "bound", pp: "bound", es: "atar, encuadernar, obligar",
                examples: [
                  { form: "past", text: "They ___ the old books in leather." },
                  { form: "pp", text: "We are ___ by the terms of the contract." }
                ] }
            ]
          }
        ]
      },
      {
        id: "C1",
        title: "Advanced",
        description: "Formal, literary and prefixed verbs, plus accepted variants.",
        sublevels: [
          {
            id: "C1.1",
            title: "Formal and literary",
            verbs: [
              { base: "arise", past: "arose", pp: "arisen", es: "surgir",
                examples: [
                  { form: "past", text: "A problem ___ during the negotiations." },
                  { form: "pp", text: "Several questions have ___ from the report." }
                ] },
              { base: "bear", past: "bore", pp: "borne", es: "soportar, cargar con",
                note: "'Borne' means carried or endured. 'Born' is only used for birth (she was born in 1990).",
                examples: [
                  { form: "past", text: "She ___ the pain without complaint." },
                  { form: "pp", text: "All costs will be ___ by the company." }
                ] },
              { base: "cling", past: "clung", pp: "clung", es: "aferrarse",
                examples: [
                  { form: "past", text: "The child ___ to her mother's hand." },
                  { form: "pp", text: "They have ___ to their traditions for centuries." }
                ] },
              { base: "forsake", past: "forsook", pp: "forsaken", es: "abandonar, renunciar a",
                examples: [
                  { form: "past", text: "He ___ his career for a quiet life on the coast." },
                  { form: "pp", text: "She felt she had been ___ by her closest allies." }
                ] },
              { base: "weave", past: "wove", pp: "woven", es: "tejer, entretejer",
                examples: [
                  { form: "past", text: "The artisans ___ intricate patterns into the cloth." },
                  { form: "pp", text: "The novel has ___ together three generations of stories." }
                ] },
              { base: "stride", past: "strode", pp: "stridden", es: "caminar a zancadas",
                note: "The past participle 'stridden' is rare; the past 'strode' is far more common.",
                examples: [
                  { form: "past", text: "She ___ confidently into the boardroom." },
                  { form: "pp", text: "He had ___ across that stage many times before." }
                ] }
            ]
          },
          {
            id: "C1.2",
            title: "Variants and nuance",
            verbs: [
              { base: "dwell", past: "dwelt/dwelled", pp: "dwelt/dwelled", es: "habitar, darle vueltas a algo",
                examples: [
                  { form: "past", text: "Ancient tribes ___ in these caves." },
                  { form: "pp", text: "She has ___ on her mistakes for far too long." }
                ] },
              { base: "leap", past: "leaped/leapt", pp: "leaped/leapt", es: "saltar, dar un salto",
                examples: [
                  { form: "past", text: "The deer ___ over the fence." },
                  { form: "pp", text: "Profits have ___ by 40 percent." }
                ] },
              { base: "spit", past: "spat/spit", pp: "spat/spit", es: "escupir",
                note: "'Spat' is standard everywhere; 'spit' is also used in US English.",
                examples: [
                  { form: "past", text: "The llama ___ at the tourist." },
                  { form: "pp", text: "He had ___ out the medicine before anyone noticed." }
                ] },
              { base: "tread", past: "trod", pp: "trodden/trod", es: "pisar",
                examples: [
                  { form: "past", text: "Someone ___ on my foot in the crowd." },
                  { form: "pp", text: "We are exploring paths that few have ___ before." }
                ] },
              { base: "wring", past: "wrung", pp: "wrung", es: "escurrir, retorcer, arrancar (concesiones)",
                examples: [
                  { form: "past", text: "She ___ out the wet towel." },
                  { form: "pp", text: "The unions have ___ several concessions from the government." }
                ] },
              { base: "sow", past: "sowed", pp: "sown/sowed", es: "sembrar",
                note: "The past is regular (sowed), but the past participle is usually irregular (sown).",
                examples: [
                  { form: "past", text: "Farmers ___ the wheat in early spring." },
                  { form: "pp", text: "The rumors have ___ doubt among investors." }
                ] }
            ]
          },
          {
            id: "C1.3",
            title: "Prefixed verbs",
            verbs: [
              { base: "foresee", past: "foresaw", pp: "foreseen", es: "prever",
                note: "Prefixed verbs keep the forms of the main verb: see → saw → seen.",
                examples: [
                  { form: "past", text: "Nobody ___ the financial crisis." },
                  { form: "pp", text: "The risks could not have been ___." }
                ] },
              { base: "withhold", past: "withheld", pp: "withheld", es: "retener, ocultar",
                note: "Like hold → held → held.",
                examples: [
                  { form: "past", text: "The witness ___ crucial information." },
                  { form: "pp", text: "Payment has been ___ until the work is finished." }
                ] },
              { base: "overtake", past: "overtook", pp: "overtaken", es: "adelantar, superar",
                note: "Like take → took → taken.",
                examples: [
                  { form: "past", text: "The runner ___ her rival on the final lap." },
                  { form: "pp", text: "Online sales have ___ in-store sales." }
                ] },
              { base: "undergo", past: "underwent", pp: "undergone", es: "someterse a, experimentar",
                note: "Like go → went → gone.",
                examples: [
                  { form: "past", text: "He ___ surgery last spring." },
                  { form: "pp", text: "The city has ___ major changes." }
                ] },
              { base: "mislead", past: "misled", pp: "misled", es: "engañar, inducir a error",
                note: "Like lead → led → led.",
                examples: [
                  { form: "past", text: "The advertisement ___ consumers about the price." },
                  { form: "pp", text: "Investors claim they were ___ by the company." }
                ] },
              { base: "override", past: "overrode", pp: "overridden", es: "anular, invalidar",
                note: "Like ride → rode → ridden.",
                examples: [
                  { form: "past", text: "The manager ___ the system's decision." },
                  { form: "pp", text: "The president's veto was ___ by Congress." }
                ] }
            ]
          }
        ]
      }
    ]
  };

  root.IRREGULAR_VERBS_BANK = bank;
  if (typeof module !== "undefined" && module.exports) module.exports = bank;
})(typeof window !== "undefined" ? window : globalThis);
