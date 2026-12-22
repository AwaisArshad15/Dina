// Zhou, Qin and Han China, about 210 BC (the Terracotta Army). 12 levels. Prefix cz.

function czArmySVG(cap, n) {
  let s = tpBg(cap, "#e9e2d2", "#b89a6a");
  function soldier(x, y, k) {
    return '<g data-seq="' + k + '/4" data-rise="8" data-ms="520"><rect x="' + (x - 9) + '" y="' + (y + 12) + '" width="18" height="30" rx="5" fill="#b0714a" stroke="' + INK + '" stroke-width="2"/><circle cx="' + x + '" cy="' + (y + 4) + '" r="8" fill="#c58a60" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x - 4) + ' ' + (y - 4) + 'Q' + x + ' ' + (y - 12) + ' ' + (x + 4) + ' ' + (y - 4) + '" fill="#6b4a32" stroke="' + INK + '" stroke-width="1.6"/><rect x="' + (x - 8) + '" y="' + (y + 42) + '" width="7" height="10" fill="#9a5f3c" stroke="' + INK + '" stroke-width="1.6"/><rect x="' + (x + 1) + '" y="' + (y + 42) + '" width="7" height="10" fill="#9a5f3c" stroke="' + INK + '" stroke-width="1.6"/></g>';
  }
  for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) s += soldier(46 + c * 44, 78 + r * 72, (c + r) % 4);
  if (n >= 1) s += '<g data-seq="2/4" data-rise="6" data-ms="520"><path d="M20 70H380" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="6 5"/><text class="svgt" x="200" y="62" text-anchor="middle" style="font-size:12px">Pit 1: more than 3,000 figures</text></g>';
  if (n >= 2) s += '<g data-seq="3/4" data-rise="6" data-ms="520"><circle cx="340" cy="46" r="10" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/><circle cx="318" cy="46" r="10" fill="#2f5fd0" stroke="' + INK + '" stroke-width="2"/><circle cx="296" cy="46" r="10" fill="#f0b429" stroke="' + INK + '" stroke-width="2"/></g>';
  return s + kCap(cap);
}

function czRoadSVG(cap, n) {
  let s = tpBg(cap, "#efe8d6", "#d4be8a");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><path d="M30 150Q120 100 200 120T370 70" fill="none" stroke="#8a4a9e" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/></g>';
  s += '<g data-seq="1/3" data-rise="6" data-ms="520"><circle cx="30" cy="150" r="10" fill="#c8432f" stroke="' + INK + '" stroke-width="2.4"/><text class="svgt" x="30" y="178" text-anchor="middle" style="font-size:12px">Chang\'an</text></g>';
  if (n >= 1) s += '<g data-seq="2/3" data-rise="6" data-ms="520"><circle cx="370" cy="70" r="10" fill="#2f5fd0" stroke="' + INK + '" stroke-width="2.4"/><text class="svgt" x="370" y="100" text-anchor="middle" style="font-size:12px">The West</text></g>';
  return s + kCap(cap);
}

(function () {
  const czMap = { sky: "#efe8d6", land: "#d9c58c", sea: "M300 130Q360 120 400 140V210H290Z", river: "M40 60Q120 100 200 90T330 120" };
  const SRC = [
    { id: "WIKI-TERRA", text: "Wikipedia, Terracotta Army (secondary): discovered on 29 March 1974 by farmers digging a well about 1.5 km east of the tomb mound at Mount Li, in Lintong District, outside Xi'an, Shaanxi; the army belongs to Qin Shi Huang, the first emperor of China; estimates from 2007 put the three pits at more than 8,000 soldiers, 130 chariots with 520 horses, and 150 cavalry horses; work on the mausoleum began in 246 BC and the army was buried around 210 to 209 BC; Pit 1 holds more than 3,000 figures; over 40,000 bronze weapon items have been recovered, mostly arrowheads; each figure has individual features and at least ten face moulds may have been used; the figures were originally painted; the mausoleum was inscribed by UNESCO in 1987 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Terracotta_Army" },
    { id: "WIKI-HAN", text: "Wikipedia, Han dynasty (secondary): the Han ran in two parts, Western Han from 202 or 206 BC to AD 9 and Eastern Han from AD 25 to 220; the founder was Liu Bang, later Emperor Gaozu (reigned 202 to 195 BC), who won at the Battle of Gaixia in 202 BC; Emperor Wu reigned 141 to 87 BC, sponsored Confucianism, founded the Imperial University in 124 BC and campaigned against the Xiongnu; the capital was Chang'an, modern Xi'an, until Emperor Guangwu moved it to Luoyang in AD 25; Zhang Qian's travels from 139 to 125 BC are said to mark the start of the Silk Road trade network; papermaking is listed among Han advances; the census of AD 2 counted 57,671,400 people in 12,366,470 households and is described as the first nationwide census in Chinese history; Wang Mang's Xin dynasty ran from AD 9 to 23 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Han_dynasty" },
    { id: "WIKI-ZHOU", text: "Wikipedia, Zhou dynasty (secondary): the Zhou ruled from about 1046 BC to 256 BC; Heaven was said to have authorised the Zhou to replace the Shang, and a ruler who failed in his duties could lose the Mandate of Heaven; the Eastern Zhou began in 771 BC after the capital moved east; the Spring and Autumn period ran from about 771 to about 481 BC and the Warring States period from about 475 to 221 BC; conquered land was divided into hereditary fiefs under the fengjian system; Qin's wars of unification ended in 221 BC when Qin Shi Huang annexed Qi (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Zhou_dynasty" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }

  defTopic({
    id: "his-china", subject: "social", year: 4, strand: "Early China: Zhou, Qin and Han", title: "Zhou to Han China", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "place-and-time", [
        { say: "You are near Xi'an in north China, about 210 BC. Farmers will dig here in 1974 and find a whole buried army.", svg: tpPlaces("The Terracotta Army", [["Lintong, near Xi'an", 190, 90, "r", "#c8432f"], ["Anyang (the Shang capital)", 250, 62, "r", "#8a4a9e"]], czMap), fact: "The army lies in Lintong District, outside Xi'an, Shaanxi.", words: [["terracotta", "baked clay, often orange-brown"]] },
        { say: "The Zhou ruled from about 1046 BC to 256 BC. Qin joined China together in 221 BC. The Han followed from 202 or 206 BC.", svg: tpStrip("Years BC and AD", -1100, 250, [["Zhou", -1046, -256, "#2f5fd0"], ["Han", -206, 220, "#c8432f"]], [["1046 BC", -1046], ["221 BC", -221], ["AD 220", 220]]), predict: P("Who joined China together in 221 BC?", ["Qin", "Han", "Shang"], 0, "Qin."), fact: "Qin's wars of unification ended in 221 BC.", words: [["dynasty", "a line of rulers from one family"]] },
        { say: "Find these on the ribbon. They come after Shang China and Greece, and before Rome.", draw: function (el) { return drawRibbon(el, { from: -1300, to: 300, ids: ["anyang", "parthenon", "terracotta", "rome"], focus: "terracotta" }); }, fact: "The Terracotta Army was buried around 210 to 209 BC.", words: [["ribbon", "a long strip of time"]] },
        { say: "The army was made for Qin Shi Huang, the first emperor of China. Work on his tomb began in 246 BC.", svg: tpChain(["246 BC: tomb work starts", "221 BC: China joined", "210 BC: army buried"]), fact: "Work on the mausoleum began in 246 BC.", words: [["emperor", "the ruler of an empire"]] },
        { say: "Before Qin there was the Zhou. After Qin came the Han. This stop follows all three.", svg: tpChain(["Zhou", "Qin", "Han"]), fact: "The Han ended in AD 220.", words: [["empire", "many lands under one ruler"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the strip.", cases: [
        { story: "Where and when was the Terracotta Army buried?", slots: [
          SL("The army is near...", "Xi'an", [["Beijing", "place-swap"], ["Hong Kong", "place-swap"]], "Lintong, Xi'an."),
          SL("It was buried around...", "210 BC", [["210 AD", "time-direction"], ["1974", "time-direction"]], "210 to 209 BC."),
          SL("It belongs to the emperor...", "Qin Shi Huang", [["Liu Bang", "person-swap"], ["Emperor Wu", "person-swap"]], "First emperor."),
          SL("It was found in...", "1974", [["974", "number-swap"], ["1747", "number-swap"]], "1974.")] },
        { story: "In what order did the three dynasties come?", slots: [
          SL("First came the...", "Zhou", [["Han", "time-direction"], ["Qin", "time-direction"]], "About 1046 BC."),
          SL("Then China was joined by...", "Qin", [["Han", "time-direction"], ["Shang", "time-direction"]], "221 BC."),
          SL("After that came the...", "Han", [["Zhou", "time-direction"], ["Shang", "time-direction"]], "From 202 or 206 BC."),
          SL("The Han ended in AD...", "220", [["22", "number-swap"], ["2020", "number-swap"]], "AD 220.")] }
      ] } }, [
        Q("Where is the Terracotta Army?", "Near Xi'an in Shaanxi, China", [["Near Beijing", "place-swap"], ["Near Lhasa", "place-swap"]], "Xi'an.", "WIKI-TERRA"),
        Q("Who was it made for?", "Qin Shi Huang, the first emperor of China", [["Liu Bang", "person-swap"], ["Emperor Wu", "person-swap"]], "Qin Shi Huang.", "WIKI-TERRA"),
        Q("When was the army buried?", "Around 210 to 209 BC", [["Around 210 AD", "time-direction"], ["Around 1974", "time-direction"]], "210 BC.", "WIKI-TERRA"),
        Q("When did Qin finish joining China together?", "221 BC", [["122 BC", "number-swap"], ["221 AD", "time-direction"]], "221 BC.", "WIKI-ZHOU"),
        Q("When did the Han end?", "AD 220", [["AD 22", "number-swap"], ["220 BC", "time-direction"]], "AD 220.", "WIKI-HAN"),
        Q("What does terracotta mean?", "Baked clay", [["Polished bronze", "material-guess"], ["Carved jade", "material-guess"]], "Baked clay.", "WIKI-TERRA")
      ]),
      lv(2, "observe", "the-buried-army", [
        { say: "Farmers digging a well on 29 March 1974 hit clay figures. Archaeologists came and found a whole army.", svg: czArmySVG("Rows of clay soldiers", 0), fact: "The army was found on 29 March 1974 by farmers digging a well.", words: [["well", "a deep hole dug to reach water"]] },
        { say: "More than 8,000 soldiers are estimated, with 130 chariots, 520 horses to pull them, and 150 cavalry horses.", svg: tpBars("Estimates from 2007", [["Soldiers", 8000, "#c58a60"], ["Chariots", 130, "#2f5fd0"], ["Horses for chariots", 520, "#8a4a9e"]], 8500, ""), predict: P("About how many soldiers are estimated?", ["More than 8,000", "About 80", "About 800,000"], 0, "More than 8,000."), fact: "Estimates from 2007 put the pits at more than 8,000 soldiers.", words: [["estimate", "a careful guess from the evidence"]] },
        { say: "Pit 1 holds more than 3,000 figures. Pit 2 has cavalry, infantry and chariots. Pit 3 is the command post.", svg: czArmySVG("Pit 1", 1), fact: "Pit 1 holds more than 3,000 figures.", words: [["cavalry", "soldiers who fight on horses"]] },
        { say: "Every face is different. At least ten face moulds may have been used, then each was finished by hand.", svg: tpCards("Faces", [["Moulds", "At least ten"], ["Faces", "Each individual"]]), predict: P("Do all the faces look exactly the same?", ["No, each has individual features", "Yes, all identical", "They have no faces"], 0, "Each is individual."), fact: "Each figure has individual features.", words: [["mould", "a shape used to make copies"]] },
        { say: "They were once painted in bright colours. In Xi'an's dry air the paint can flake off in under four minutes.", svg: czArmySVG("Colours", 2), fact: "The figures were originally painted.", words: [["flake", "to peel off in thin pieces"]] }
      ], { engine: "sort", cfg: { title: "In the pits?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think of what was listed in the pits.",
        bins: [{ id: "yes", label: "Found in the pits" }, { id: "no", label: "Not found there" }],
        items: [{ id: "soldier", label: "Clay soldiers", icon: "bone", bin: "yes" }, { id: "chariot", label: "Chariots with horses", icon: "block", bin: "yes" }, { id: "arrow", label: "Bronze arrowheads", icon: "stylus", bin: "yes" }, { id: "phone", label: "A mobile phone", icon: "tablet", bin: "no" }, { id: "ship", label: "A longship", icon: "waves", bin: "no" }] } }, [
        Q("What were the farmers doing in 1974?", "Digging a well", [["Building a road", "false-certainty"], ["Planting rice", "false-certainty"]], "A well.", "WIKI-TERRA"),
        Q("About how many soldiers are estimated?", "More than 8,000", [["About 80", "number-swap"], ["About 800,000", "number-swap"]], "8,000.", "WIKI-TERRA"),
        Q("How many figures does Pit 1 hold?", "More than 3,000", [["About 30", "number-swap"], ["About 30,000", "number-swap"]], "3,000.", "WIKI-TERRA"),
        Q("What kind of metal weapons were recovered?", "Bronze", [["Steel", "material-guess"], ["Gold", "material-guess"]], "Bronze.", "WIKI-TERRA"),
        Q("Were the faces all the same?", "No, each has individual features", [["Yes, identical", "false-certainty"], ["Yes, blank", "false-certainty"]], "Individual.", "WIKI-TERRA"),
        Q("What is a mould?", "A shape used to make copies", [["A kind of soldier", "word-guess"], ["A wall", "word-guess"]], "A shape.", "WIKI-TERRA", true)
      ]),
      lv(3, "infer", "why-an-army", [
        { say: "Why bury an army? Nobody left a note. We reason from the evidence.", svg: czArmySVG("Why an army?", 0), fact: "The army was buried near the emperor's tomb mound.", words: [["reason", "to think carefully using clues"]] },
        { say: "The tomb mound is at Mount Li. The pits lie about 1.5 km to its east. The army is part of the emperor's tomb.", svg: tpCards("Where", [["Tomb mound", "Mount Li"], ["Army", "1.5 km east"]]), predict: P("Where is the army compared with the tomb mound?", ["About 1.5 km east", "In another country", "Under the mound"], 0, "1.5 km east."), fact: "The farmers were digging about 1.5 km east of the tomb mound.", words: [["mound", "a small hill of earth"]] },
        { say: "Work on the mausoleum began in 246 BC and the army was buried about 210 to 209 BC. So it took decades.", svg: tpStrip("Years BC", -260, -200, [["Building", -246, -209, "#c8761f"]], [["246", -246], ["209", -209]]), predict: P("How many years from 246 BC to 209 BC?", ["37", "47", "27"], 0, "246 minus 209."), fact: "Work began in 246 BC and the army was buried around 210 to 209 BC.", words: [["decade", "ten years"]] },
        { say: "Over 40,000 bronze weapon items were recovered. They suggest the army was meant to look real and ready.", svg: tpBars("Bronze weapon items", [["Recovered", 40000, "#c8761f"]], 45000, ""), fact: "Over 40,000 bronze weapon items have been recovered, mostly arrowheads.", words: [["recover", "to find and bring back"]] },
        { say: "So it was an army for the afterlife? That is a likely idea, not a proven one. A good historian says so.", svg: tpChain(["Part of a tomb", "Made with weapons", "Buried with the emperor", "A likely idea"]), fact: "The army belongs to Qin Shi Huang's mausoleum.", words: [["afterlife", "a life after death in some beliefs"]] }
      ], { engine: "predict", cfg: { title: "Why an army?", beats: [
        { say: "The army lies near a tomb.", svg: tpCards("Clue 1", [["?", "?"]]), reveal: tpCards("Clue 1", [["Near the tomb mound", "1.5 km east"]]), predict: P("What is the army next to?", ["The emperor's tomb", "A harbour", "A market"], 0, "The tomb.") },
        { say: "It has real-looking weapons.", svg: tpCards("Clue 2", [["?", "?"]]), reveal: tpCards("Clue 2", [["Bronze weapons", "Over 40,000 items"]]), predict: P("What did they carry?", ["Bronze weapons", "Phones", "Bows made of plastic"], 0, "Bronze.") },
        { say: "So what was the army for?", svg: tpChain(["Tomb", "Weapons", "?"]), reveal: tpChain(["Tomb", "Weapons", "A likely guard in the afterlife"]), predict: P("Is the purpose proven?", ["It is a likely idea only", "It is certain", "It is a sign says so"], 0, "A likely idea.") }
      ] } }, [
        Q("Where is the army compared with the tomb mound?", "About 1.5 km east", [["About 15 km west", "number-swap"], ["Inside the mound", "false-certainty"]], "East.", "WIKI-TERRA"),
        Q("When did work on the mausoleum begin?", "246 BC", [["146 BC", "number-swap"], ["246 AD", "time-direction"]], "246 BC.", "WIKI-TERRA"),
        Q("How many weapon items were recovered?", "Over 40,000", [["Over 400", "number-swap"], ["Over 4,000,000", "number-swap"]], "40,000.", "WIKI-TERRA"),
        Q("What were most of the weapon items?", "Arrowheads", [["Swords", "false-certainty"], ["Helmets", "false-certainty"]], "Mostly arrowheads.", "WIKI-TERRA"),
        Q("What does afterlife mean?", "A life after death in some beliefs", [["A kind of battle", "word-guess"], ["A king's palace", "word-guess"]], "After death.", "WIKI-TERRA"),
        Q("What does reason mean here?", "To think carefully using clues", [["To shout", "word-guess"], ["To forget", "word-guess"]], "Think with clues.", "WIKI-TERRA", true)
      ]),
      lv(4, "evidence", "how-we-know", [
        { say: "How do we know? Archaeologists dug the pits. Their finds are evidence.", svg: czArmySVG("The evidence", 1), fact: "Four main pits have been found; Pit 4 is empty.", words: [["evidence", "clues that show what is true"]] },
        { say: "Four main pits. Pit 1 has infantry. Pit 2 has cavalry, infantry and chariots. Pit 3 is the command post. Pit 4 is empty.", svg: tpCards("Four pits", [["Pit 1", "More than 3,000 figures"], ["Pit 2", "Cavalry, infantry, chariots"], ["Pit 3", "Command post"], ["Pit 4", "Empty"]]), predict: P("Which pit is empty?", ["Pit 4", "Pit 1", "Pit 3"], 0, "Pit 4."), fact: "Pit 4 is empty.", words: [["infantry", "soldiers who fight on foot"]] },
        { say: "Careful testing changes ideas. A 2019 study found the chromium on some weapons came from lacquer, not a protective coating.", svg: tpCards("A changed idea", [["Old idea", "Chrome protective coat"], ["2019 study", "Contamination from lacquer"]]), predict: P("What did the 2019 study find?", ["The chromium came from lacquer contamination", "The weapons were made of gold", "The weapons were fake"], 0, "Lacquer."), fact: "A 2019 study found the chromium on some weapons was contamination from lacquer.", words: [["contamination", "something added by accident"]] },
        { say: "The paint flakes in seconds in dry air, so experts must work carefully.", svg: czArmySVG("Paint", 2), fact: "In Xi'an's dry air the paint can flake off in under four minutes.", words: [["careful", "taking great care"]] },
        { say: "The site became a World Heritage site in 1987.", svg: tpChain(["1974: found", "1987: UNESCO", "Today: visited"]), fact: "UNESCO inscribed the mausoleum in 1987.", words: [["heritage", "valued things handed down"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Zara says: The army was found by archaeologists digging for it.", "Is Zara right?", "No, farmers digging a well found it in 1974", [["Yes, archaeologists in 1074", "number-swap"], ["Yes, a king in 210 BC", "time-direction"]], "Farmers.", "WIKI-TERRA"),
        CL("Dev says: All four pits are full of soldiers.", "Is Dev right?", "No, Pit 4 is empty", [["Yes, all are full", "overclaim"], ["Yes, Pit 3 is empty", "false-certainty"]], "Pit 4 is empty.", "WIKI-TERRA"),
        CL("Lin says: The chromium on the weapons was definitely a protective coating.", "Is Lin right?", "No, a 2019 study found it was contamination from lacquer", [["Yes, definitely", "overclaim"], ["Yes, since 1987", "number-swap"]], "Lacquer.", "WIKI-TERRA")
      ] } }, [
        Q("Who found the army in 1974?", "Farmers digging a well", [["The emperor's guards", "person-swap"], ["Soldiers", "person-swap"]], "Farmers.", "WIKI-TERRA"),
        Q("Which pit is empty?", "Pit 4", [["Pit 1", "number-swap"], ["Pit 3", "number-swap"]], "Pit 4.", "WIKI-TERRA"),
        Q("What is Pit 3?", "The command post", [["A well", "false-certainty"], ["A market", "false-certainty"]], "Command post.", "WIKI-TERRA"),
        Q("What did a 2019 study say about the chromium?", "It was contamination from lacquer", [["It was a coat of gold", "false-certainty"], ["It was paint", "false-certainty"]], "Lacquer.", "WIKI-TERRA"),
        Q("When did UNESCO inscribe the mausoleum?", "1987", [["1789", "number-swap"], ["1078", "number-swap"]], "1987.", "WIKI-TERRA"),
        Q("What does infantry mean?", "Soldiers who fight on foot", [["Soldiers on horses", "word-guess"], ["Soldiers on ships", "word-guess"]], "On foot.", "WIKI-TERRA", true)
      ]),
      lv(5, "explain", "join-it-up", [
        { say: "Join it up. The Zhou ruled for about 800 years. The Mandate of Heaven said a good ruler kept Heaven's approval.", svg: tpChain(["About 1046 BC: Zhou begin", "Mandate of Heaven", "256 BC: Zhou end"]), predict: P("What could a failing ruler lose?", ["The Mandate of Heaven", "A tax", "A well"], 0, "The Mandate."), fact: "A ruler who failed in his duties could lose the Mandate of Heaven.", words: [["mandate", "an authority to rule"]] },
        { say: "Later the Zhou grew weak. The land split into fighting states in the Warring States period, about 475 to 221 BC.", svg: tpStrip("Years BC", -800, -200, [["Spring and Autumn", -771, -481, "#2f8a7a"], ["Warring States", -475, -221, "#c8432f"]], [["771", -771], ["221", -221]]), fact: "The Warring States period ran from about 475 to 221 BC.", words: [["state", "a country or region with its own rule"]] },
        { say: "Qin won. In 221 BC Qin Shi Huang joined the states into one empire.", svg: tpChain(["Warring States", "Qin wins", "221 BC: one empire"]), fact: "Qin's wars of unification ended in 221 BC.", words: [["unify", "to join into one"]] },
        { say: "Qin Shi Huang built a huge tomb with an army of clay. He died about 210 BC.", svg: czArmySVG("The emperor's army", 0), fact: "The army was buried around 210 to 209 BC.", words: [["tomb", "a place where someone is buried"]] },
        { say: "Then the Han took over. Liu Bang became the first Han emperor.", svg: tpChain(["Zhou", "Warring States", "Qin", "Han"]), fact: "Liu Bang became Emperor Gaozu and reigned 202 to 195 BC.", words: [["found", "to start something"]] }
      ], { engine: "explain", cfg: { title: "Join it up", hint: "Zhou, Warring States, Qin, Han.", cases: [
        { story: "How did China become one empire?", slots: [
          SL("The Zhou ruled from about...", "1046 BC", [["1046 AD", "time-direction"], ["146 BC", "number-swap"]], "About 1046 BC."),
          SL("A time of fighting states was the...", "Warring States period", [["Silk Road period", "word-guess"], ["Shang period", "word-guess"]], "475 to 221 BC."),
          SL("The winner was...", "Qin", [["Han", "time-direction"], ["Shang", "time-direction"]], "221 BC."),
          SL("It was joined in...", "221 BC", [["212 BC", "number-swap"], ["221 AD", "time-direction"]], "221 BC.")] },
        { story: "What came after Qin?", slots: [
          SL("The next dynasty was the...", "Han", [["Zhou", "time-direction"], ["Shang", "time-direction"]], "Han."),
          SL("Its founder was...", "Liu Bang", [["Qin Shi Huang", "person-swap"], ["Emperor Wu", "person-swap"]], "Liu Bang."),
          SL("He won at the Battle of...", "Gaixia", [["Hastings", "place-swap"], ["Edington", "place-swap"]], "202 BC."),
          SL("The capital was...", "Chang'an", [["Beijing", "place-swap"], ["Nanjing", "place-swap"]], "Chang'an.")] }
      ] } }, [
        Q("What could a failing ruler lose?", "The Mandate of Heaven", [["His boots", "false-certainty"], ["His ship", "false-certainty"]], "Mandate.", "WIKI-ZHOU"),
        Q("When ended the Warring States period?", "221 BC", [["122 BC", "number-swap"], ["221 AD", "time-direction"]], "221 BC.", "WIKI-ZHOU"),
        Q("Who joined China into one empire?", "Qin Shi Huang", [["Liu Bang", "person-swap"], ["Emperor Wu", "person-swap"]], "Qin Shi Huang.", "WIKI-ZHOU"),
        Q("Who founded the Han?", "Liu Bang", [["Qin Shi Huang", "person-swap"], ["Wang Mang", "person-swap"]], "Liu Bang.", "WIKI-HAN"),
        Q("Where was the Han capital until AD 25?", "Chang'an", [["Beijing", "place-swap"], ["Nanjing", "place-swap"]], "Chang'an.", "WIKI-HAN"),
        Q("What does unify mean?", "To join into one", [["To break apart", "word-guess"], ["To hide", "word-guess"]], "Join into one.", "WIKI-ZHOU", true)
      ]),
      lv(6, "compare", "the-dynasties", [
        { say: "Compare the dynasties. The Zhou lasted from about 1046 to 256 BC, which is about 790 years.", svg: tpBars("Years", [["Zhou", 790, "#2f5fd0"]], 900, ""), fact: "The Zhou ruled from about 1046 BC to 256 BC.", words: [["last", "to go on for a time"]] },
        { say: "The Han ran from 206 BC to AD 220, about 426 years. That is shorter than the Zhou.", svg: tpBars("Years", [["Zhou", 790, "#2f5fd0"], ["Han", 426, "#c8432f"]], 900, ""), predict: P("Which lasted longer?", ["The Zhou", "The Han", "They were equal"], 0, "790 against 426."), fact: "Using 206 BC, the Han lasted from 206 BC to AD 220.", words: [["shorter", "lasting less time"]] },
        { say: "Qin lasted only a short time. Its unified empire began in 221 BC. The Han took over by 202 or 206 BC.", svg: tpStrip("Years BC", -260, -190, [["Qin empire", -221, -206, "#8a4a9e"]], [["221", -221], ["206", -206]]), fact: "The Han began in 202 or 206 BC, depending on the source.", words: [["short-lived", "lasting a short time"]] },
        { say: "Western Han was from 202 or 206 BC to AD 9. Eastern Han was from AD 25 to 220.", svg: tpStrip("Years BC and AD", -220, 240, [["Western Han", -206, 9, "#c8432f"], ["Xin", 9, 23, "#8a8f98"], ["Eastern Han", 25, 220, "#2f8a7a"]], [["206 BC", -206], ["AD 220", 220]]), fact: "Wang Mang's Xin dynasty ran from AD 9 to 23.", words: [["interrupt", "to break in on something"]] },
        { say: "Compare the capitals. Western Han ruled from Chang'an. Eastern Han moved to Luoyang in AD 25.", svg: tpCards("Capitals", [["Chang'an", "Western Han"], ["Luoyang", "Eastern Han"]]), fact: "Emperor Guangwu moved the capital to Luoyang in AD 25.", words: [["capital", "the main city of a country"]] }
      ], { engine: "explain", cfg: { title: "Compare the dynasties", hint: "Use the bars and strips.", cases: [
        { story: "How do Zhou and Han compare?", slots: [
          SL("The Zhou lasted about...", "790 years", [["79 years", "calc-slip"], ["7,900 years", "calc-slip"]], "About 1046 to 256 BC."),
          SL("The Han lasted about...", "426 years", [["42 years", "calc-slip"], ["4,260 years", "calc-slip"]], "206 BC to AD 220."),
          SL("The longer was the...", "Zhou", [["Han", "time-direction"], ["Neither", "time-direction"]], "790 beats 426."),
          SL("The Han split into...", "Western and Eastern", [["Northern and Southern", "word-guess"], ["Upper and Lower", "word-guess"]], "Western and Eastern Han.")] },
        { story: "What happened in the middle of the Han?", slots: [
          SL("Wang Mang's dynasty was called...", "Xin", [["Qin", "word-guess"], ["Zhou", "word-guess"]], "Xin."),
          SL("It ran from AD...", "9 to 23", [["90 to 230", "number-swap"], ["19 to 33", "number-swap"]], "AD 9 to 23."),
          SL("Then the Han capital moved to...", "Luoyang", [["Chang'an", "place-swap"], ["Beijing", "place-swap"]], "AD 25."),
          SL("The mover was Emperor...", "Guangwu", [["Wu", "person-swap"], ["Gaozu", "person-swap"]], "Guangwu.")] }
      ] } }, [
        Q("About how long did the Zhou rule?", "About 790 years", [["About 79 years", "calc-slip"], ["About 7,900 years", "calc-slip"]], "790.", "WIKI-ZHOU"),
        Q("About how long did the Han last, from 206 BC to AD 220?", "About 426 years", [["About 42 years", "calc-slip"], ["About 4,260 years", "calc-slip"]], "426.", "WIKI-HAN"),
        Q("Which lasted longer, Zhou or Han?", "The Zhou", [["The Han", "time-direction"], ["The same", "time-direction"]], "Zhou.", "WIKI-ZHOU"),
        Q("When did Wang Mang's Xin dynasty run?", "AD 9 to 23", [["AD 90 to 230", "number-swap"], ["9 BC to 23 BC", "time-direction"]], "AD 9 to 23.", "WIKI-HAN"),
        Q("Where did Eastern Han move the capital?", "Luoyang", [["Beijing", "place-swap"], ["Chang'an", "place-swap"]], "Luoyang.", "WIKI-HAN"),
        Q("What does interrupt mean?", "To break in on something", [["To build a wall", "word-guess"], ["To keep still", "word-guess"]], "Break in.", "WIKI-HAN", true)
      ]),
      lv(7, "calculate", "china-sums", [
        { say: "How long between the tomb work in 246 BC and the burial about 209 BC? 246 minus 209 is 37 years.", svg: tpBars("Years", [["246 to 209 BC", 37, "#c8761f"]], 45, ""), predict: P("What is 246 minus 209?", ["37", "47", "27"], 0, "37."), fact: "Work began in 246 BC and the army was buried about 210 to 209 BC.", words: [["subtract", "to take one number from another"]] },
        { say: "How long from 221 BC to AD 220? Cross the zero: 221 plus 220 gives 441 years.", svg: tpBars("Years", [["221 BC to AD 220", 441, "#2f5fd0"]], 500, ""), predict: P("What is 221 plus 220?", ["441", "1", "401"], 0, "441."), fact: "Qin joined China in 221 BC and the Han ended in AD 220.", words: [["cross zero", "go from BC into AD"]] },
        { say: "The census of AD 2 counted 57,671,400 people. About 57.7 million.", svg: tpBars("People counted", [["AD 2 census", 57.7, "#17856b"]], 65, " million"), fact: "The census of AD 2 counted 57,671,400 people in 12,366,470 households.", words: [["census", "an official count of people"]] },
        { say: "Emperor Wu reigned 141 to 87 BC. That is 54 years.", svg: tpBars("Years", [["141 to 87 BC", 54, "#8a4a9e"]], 65, ""), predict: P("What is 141 minus 87?", ["54", "64", "44"], 0, "54."), fact: "Emperor Wu reigned 141 to 87 BC.", words: [["reign", "the time a ruler rules"]] },
        { say: "How long ago was the army found? 2026 minus 1974 is 52 years.", svg: tpBars("Years ago", [["Found 1974", 52, "#2f8a7a"]], 60, ""), predict: P("What is 2026 minus 1974?", ["52", "62", "42"], 0, "52."), fact: "The army was found on 29 March 1974.", words: [["ago", "in the past"]] }
      ], { engine: "predict", cfg: { title: "China sums", beats: [
        { say: "Tomb work began in 246 BC.", svg: tpBars("Start", [["246 BC", 246, "#8a8f98"]], 300, ""), reveal: tpBars("Years", [["Work to burial", 37, "#c8761f"]], 45, ""), predict: P("How many years to 209 BC?", ["37", "47", "27"], 0, "246 minus 209.") },
        { say: "From 221 BC to AD 220 crosses zero.", svg: tpStrip("Years BC and AD", -260, 260, [["Span", -221, 220, "#2f5fd0"]], [["221 BC", -221], ["AD 220", 220]]), reveal: tpBars("Years", [["Total", 441, "#2f5fd0"]], 500, ""), predict: P("How many years?", ["441", "1", "401"], 0, "221 plus 220.") },
        { say: "Emperor Wu reigned from 141 to 87 BC.", svg: tpStrip("Years BC", -150, -80, [["Emperor Wu", -141, -87, "#8a4a9e"]], [["141", -141], ["87", -87]]), reveal: tpBars("Years", [["Reign", 54, "#8a4a9e"]], 65, ""), predict: P("How many years?", ["54", "64", "44"], 0, "141 minus 87.") }
      ] } }, [
        Q("What is 246 minus 209?", "37", [["47", "calc-slip"], ["27", "calc-slip"]], "37.", "WIKI-TERRA"),
        Q("What is 221 plus 220?", "441", [["1", "calc-slip"], ["401", "calc-slip"]], "441.", "WIKI-HAN"),
        Q("What is 141 minus 87?", "54", [["64", "calc-slip"], ["44", "calc-slip"]], "54.", "WIKI-HAN"),
        Q("What is 2026 minus 1974?", "52", [["62", "calc-slip"], ["42", "calc-slip"]], "52.", "WIKI-TERRA"),
        Q("What did the AD 2 census count?", "57,671,400 people", [["5,767 people", "calc-slip"], ["5 billion people", "calc-slip"]], "About 57.7 million.", "WIKI-HAN"),
        Q("What does census mean?", "An official count of people", [["A kind of tax collector", "word-guess"], ["A palace", "word-guess"]], "A count.", "WIKI-HAN", true)
      ]),
      lv(8, "interpret", "the-silk-road", [
        { say: "Under the Han, China reached west. Zhang Qian travelled from 139 to 125 BC. His journeys are said to mark the start of the Silk Road.", svg: czRoadSVG("The road west", 1), fact: "Zhang Qian's travels from 139 to 125 BC are said to mark the start of the Silk Road network.", words: [["route", "a way from one place to another"]] },
        { say: "The road began at Chang'an, the Han capital. Traders carried goods along it.", svg: czRoadSVG("From Chang'an", 0), predict: P("Where did the road begin?", ["Chang'an", "Rome", "Giza"], 0, "Chang'an."), fact: "The capital was Chang'an, modern Xi'an.", words: [["trade", "to buy and sell goods"]] },
        { say: "Emperor Wu reigned 141 to 87 BC. He sponsored Confucianism and founded the Imperial University in 124 BC.", svg: tpCards("Emperor Wu", [["Reign", "141 to 87 BC"], ["University", "124 BC"], ["Ideas", "Confucianism"]]), fact: "Emperor Wu founded the Imperial University in 124 BC.", words: [["university", "a place of higher learning"]] },
        { say: "He also campaigned against the Xiongnu, a people to the north.", svg: tpCards("Neighbours", [["Xiongnu", "A northern people"]]), fact: "Emperor Wu launched campaigns against the Xiongnu.", words: [["campaign", "a series of military actions"]] },
        { say: "Papermaking is listed among Han advances. We can say that without naming the inventor, since the source does not.", svg: tpChain(["Han advances", "Papermaking", "Ideas travel"]), fact: "Papermaking is listed among Han advances.", words: [["advance", "an improvement"]] }
      ], { engine: "sort", cfg: { title: "Emperor Wu or Zhang Qian?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "One ruled, one travelled.",
        bins: [{ id: "wu", label: "Emperor Wu" }, { id: "zq", label: "Zhang Qian" }],
        items: [{ id: "univ", label: "Founded the Imperial University", icon: "paper", bin: "wu" }, { id: "xiong", label: "Campaigned against the Xiongnu", icon: "block", bin: "wu" }, { id: "conf", label: "Sponsored Confucianism", icon: "pen", bin: "wu" }, { id: "trav", label: "Travelled west 139 to 125 BC", icon: "ruler", bin: "zq" }, { id: "silk", label: "Journeys mark the start of the Silk Road", icon: "waves", bin: "zq" }] } }, [
        Q("When did Zhang Qian travel?", "From 139 to 125 BC", [["From 39 to 25 BC", "number-swap"], ["From 139 to 125 AD", "time-direction"]], "139 to 125 BC.", "WIKI-HAN"),
        Q("What network do his journeys mark the start of?", "The Silk Road", [["The Panama Canal", "false-certainty"], ["The Nile route", "false-certainty"]], "Silk Road.", "WIKI-HAN"),
        Q("When did Emperor Wu found the Imperial University?", "124 BC", [["24 BC", "number-swap"], ["124 AD", "time-direction"]], "124 BC.", "WIKI-HAN"),
        Q("Whom did Emperor Wu campaign against?", "The Xiongnu", [["The Romans", "person-swap"], ["The Greeks", "person-swap"]], "Xiongnu.", "WIKI-HAN"),
        Q("Which thing is listed among Han advances?", "Papermaking", [["Steam engines", "time-direction"], ["Aeroplanes", "time-direction"]], "Papermaking.", "WIKI-HAN"),
        Q("What does trade mean?", "To buy and sell goods", [["To fight", "word-guess"], ["To build", "word-guess"]], "Buy and sell.", "WIKI-HAN", true)
      ]),
      lv(9, "distinguish", "claims-about-china", [
        { say: "Claim: the chromium on the weapons proves clever Qin chemists. A 2019 study says it was contamination from lacquer.", svg: tpCards("A claim", [["Claim", "Chrome coating"], ["Study 2019", "Lacquer contamination"]]), fact: "A 2019 study found the chromium was contamination from lacquer.", words: [["claim", "something said to be true"]] },
        { say: "Claim: the Han began in 206 BC. Another view says 202 BC. The page gives both.", svg: tpCards("Two dates", [["206 BC", "Infobox start"], ["202 BC", "Gaozu's reign begins"]]), predict: P("When did the Han begin?", ["202 or 206 BC, depending on the source", "Exactly 100 BC", "AD 220"], 0, "Both are given."), fact: "The Han began in 202 or 206 BC, depending on how it is counted.", words: [["depends", "changes with the view"]] },
        { say: "Claim: the Terracotta Army has a number you can state exactly. Experts give estimates.", svg: tpBars("Soldiers", [["Estimate", 8000, "#c58a60"]], 9000, ""), predict: P("Is the number of soldiers exact?", ["No, it is an estimate", "Yes, exactly 8,000", "Yes, exactly 80"], 0, "An estimate."), fact: "Estimates from 2007 put the pits at more than 8,000 soldiers.", words: [["exact", "completely correct"]] },
        { say: "Claim: the paint is still bright. In fact the paint can flake off in under four minutes in dry air.", svg: czArmySVG("Paint", 2), fact: "In Xi'an's dry air the paint can flake off in under four minutes.", words: [["bright", "full of light and colour"]] },
        { say: "Careful historians check who says it and how sure they are.", svg: tpChain(["Read claim", "Find source", "Check date", "Say how sure"]), fact: "Pit 4 is empty.", words: [["check", "to make sure"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Kai says: The number of Terracotta soldiers is known exactly.", "Is Kai right?", "No, the number is an estimate of more than 8,000", [["Yes, exactly 8,000", "overclaim"], ["Yes, exactly 80", "number-swap"]], "Estimate.", "WIKI-TERRA"),
        CL("Mei says: The Han began only in 206 BC and no other date is given.", "Is Mei right?", "No, 202 BC is also given depending on the source", [["Yes, only 206 BC", "overclaim"], ["Yes, only AD 206", "time-direction"]], "Both.", "WIKI-HAN"),
        CL("Jun says: The 1974 farmers found a ship.", "Is Jun right?", "No, they found clay soldiers while digging a well", [["Yes, a ship", "false-certainty"], ["Yes, a castle", "false-certainty"]], "Clay soldiers.", "WIKI-TERRA")
      ] } }, [
        Q("What did the 2019 study find about the chromium?", "It was contamination from lacquer", [["It was a coat of gold", "false-certainty"], ["It was a ship's paint", "false-certainty"]], "Lacquer.", "WIKI-TERRA"),
        Q("When did the Han begin?", "202 or 206 BC depending on the source", [["Exactly 100 BC", "overclaim"], ["AD 220", "time-direction"]], "Both.", "WIKI-HAN"),
        Q("Is the soldier number exact?", "No, it is an estimate", [["Yes, exactly 80", "overclaim"], ["Yes, exactly 8", "overclaim"]], "Estimate.", "WIKI-TERRA"),
        Q("How fast can the paint flake in dry air?", "In under four minutes", [["After four years", "number-swap"], ["After four centuries", "number-swap"]], "Under four minutes.", "WIKI-TERRA"),
        Q("What does exact mean?", "Completely correct", [["Very old", "word-guess"], ["Very loud", "word-guess"]], "Completely correct.", "WIKI-TERRA"),
        Q("What does claim mean?", "Something said to be true", [["A kind of sword", "word-guess"], ["A tomb", "word-guess"]], "Said to be true.", "WIKI-TERRA", true)
      ]),
      lv(10, "imagine", "a-day-in-chang-an", [
        { say: "Imagine a morning in Chang'an, the Han capital. Officials come to work. Traders arrive from the west.", svg: czRoadSVG("Chang'an", 1), fact: "Chang'an, modern Xi'an, was the capital of the Western Han.", words: [["official", "a person who works for the government"]] },
        { say: "Officials were mostly drawn from the scholarly gentry. Nominees were encouraged to have a Confucian education.", svg: tpCards("Officials", [["Gentry", "Scholars"], ["Education", "Confucian"]]), fact: "Officials were largely drawn from the scholarly gentry class.", words: [["scholar", "a person who studies"]] },
        { say: "Families are counted. In AD 2 the census recorded 12,366,470 households.", svg: tpBars("Households", [["AD 2 census", 12.4, "#17856b"]], 15, " million"), fact: "The census of AD 2 recorded 12,366,470 households.", words: [["household", "people who live together"]] },
        { say: "A traveller returns from the west with news. His journey took years.", svg: czRoadSVG("The road west", 1), predict: P("What did Zhang Qian's travels start?", ["Contacts westward and the Silk Road", "The Colosseum", "A fleet"], 0, "Silk Road."), fact: "Zhang Qian's travels established Chinese contacts westward.", words: [["contact", "a meeting or link"]] },
        { say: "Far away, in the north, the army guards a border against the Xiongnu.", svg: tpCards("The north", [["Xiongnu", "Campaigns of Emperor Wu"]]), fact: "Emperor Wu launched campaigns against the Xiongnu.", words: [["border", "the edge of a country"]] }
      ], { engine: "explain", cfg: { title: "A day in Chang'an", hint: "Use what the sources say.", cases: [
        { story: "What might a day in Chang'an have been like?", slots: [
          SL("Officials came from the...", "scholarly gentry", [["sailors", "word-guess"], ["farm animals", "word-guess"]], "Scholars."),
          SL("Their education was...", "Confucian", [["Viking", "word-guess"], ["Roman", "word-guess"]], "Confucian."),
          SL("Travellers brought news from the...", "west", [["moon", "false-certainty"], ["sea floor", "false-certainty"]], "West."),
          SL("The capital is now called...", "Xi'an", [["Beijing", "place-swap"], ["Luoyang", "place-swap"]], "Xi'an.")] },
        { story: "How was the Han counted?", slots: [
          SL("The census year was AD...", "2", [["20", "number-swap"], ["200", "number-swap"]], "AD 2."),
          SL("It counted about...", "57.7 million people", [["5.7 thousand people", "calc-slip"], ["5.7 billion people", "calc-slip"]], "57,671,400."),
          SL("Households numbered about...", "12.4 million", [["1.2 million", "calc-slip"], ["124 million", "calc-slip"]], "12,366,470."),
          SL("It was the first...", "nationwide census", [["moon landing", "time-direction"], ["railway", "time-direction"]], "First nationwide census.")] }
      ] } }, [
        Q("Where were Han officials mostly drawn from?", "The scholarly gentry", [["Sailors", "false-certainty"], ["Soldiers only", "false-certainty"]], "Scholars.", "WIKI-HAN"),
        Q("What education were nominees encouraged to have?", "Confucian", [["Viking", "word-guess"], ["Roman", "word-guess"]], "Confucian.", "WIKI-HAN"),
        Q("How many households did the AD 2 census record?", "12,366,470", [["1,236 households", "calc-slip"], ["123,664,700 households", "calc-slip"]], "12.4 million.", "WIKI-HAN"),
        Q("What was the AD 2 census described as?", "The first nationwide census in Chinese history", [["A map of the sea", "false-certainty"], ["A list of stars", "false-certainty"]], "First nationwide.", "WIKI-HAN"),
        Q("What is a household?", "People who live together", [["A kind of ship", "word-guess"], ["A road", "word-guess"]], "Live together.", "WIKI-HAN"),
        Q("What is a border?", "The edge of a country", [["A kind of boat", "word-guess"], ["A tax", "word-guess"]], "Edge.", "WIKI-HAN", true)
      ]),
      lv(11, "connect", "from-zhou-to-han", [
        { say: "Link the whole story. About 1046 BC: the Zhou replace the Shang with the Mandate of Heaven.", svg: tpChain(["About 1046 BC: Zhou", "771 BC: Eastern Zhou", "475 to 221 BC: Warring States"]), fact: "The Eastern Zhou began in 771 BC after the capital moved east.", words: [["replace", "to take the place of"]] },
        { say: "Fighting states. Fengjian gave land to relatives as hereditary fiefs. Over time the lords grew strong.", svg: tpCards("Fengjian", [["Land", "Divided into fiefs"], ["Lords", "Hereditary"]]), predict: P("What was fengjian?", ["A system of hereditary fiefs", "A kind of ship", "A famous pit"], 0, "Fiefs."), fact: "Conquered land was divided into hereditary fiefs under the fengjian system.", words: [["fief", "land held from a ruler"]] },
        { say: "Qin ended the fighting in 221 BC. Qin Shi Huang became first emperor.", svg: tpChain(["Fiefs and states", "Qin wins", "First emperor"]), fact: "Qin Shi Huang annexed Qi, ending Qin's wars of unification in 221 BC.", words: [["annex", "to add land to a state"]] },
        { say: "After him came the Han. Liu Bang won at Gaixia in 202 BC and became Emperor Gaozu.", svg: tpChain(["Qin", "Gaixia 202 BC", "Han"]), predict: P("Where did Liu Bang win in 202 BC?", ["Gaixia", "Athens", "Edington"], 0, "Gaixia."), fact: "Liu Bang defeated Xiang Yu at the Battle of Gaixia in 202 BC.", words: [["defeat", "to win against"]] },
        { say: "The Han opened the Silk Road, set up an Imperial University, and counted the people. They ended in AD 220.", svg: tpChain(["Silk Road", "University", "Census", "AD 220: end"]), fact: "The Han ended in AD 220.", words: [["end", "the finish"]] }
      ], { engine: "predict", cfg: { title: "From Zhou to Han", beats: [
        { say: "The Zhou rule by the Mandate of Heaven.", svg: tpCards("Zhou", [["?", "?"]]), reveal: tpCards("Zhou", [["Mandate of Heaven", "A ruler could lose it"]]), predict: P("What could a ruler lose?", ["The Mandate of Heaven", "A tomb", "A ship"], 0, "Mandate.") },
        { say: "Qin joins the states.", svg: tpChain(["Warring States", "?"]), reveal: tpChain(["Warring States", "Qin wins", "221 BC"]), predict: P("Who joined the states?", ["Qin", "Han", "Shang"], 0, "Qin.") },
        { say: "A new dynasty follows.", svg: tpChain(["Qin", "?"]), reveal: tpChain(["Qin", "Liu Bang wins", "Han"]), predict: P("Who founded the Han?", ["Liu Bang", "Qin Shi Huang", "Wang Mang"], 0, "Liu Bang.") }
      ] } }, [
        Q("When did the Eastern Zhou begin?", "771 BC", [["177 BC", "number-swap"], ["771 AD", "time-direction"]], "771 BC.", "WIKI-ZHOU"),
        Q("What was fengjian?", "A system of hereditary fiefs", [["A kind of ship", "word-guess"], ["A famous tomb", "word-guess"]], "Fiefs.", "WIKI-ZHOU"),
        Q("What did Qin Shi Huang annex in 221 BC?", "Qi", [["Rome", "place-swap"], ["Athens", "place-swap"]], "Qi.", "WIKI-ZHOU"),
        Q("Where did Liu Bang win in 202 BC?", "Gaixia", [["Hastings", "place-swap"], ["Edington", "place-swap"]], "Gaixia.", "WIKI-HAN"),
        Q("Who did Liu Bang defeat?", "Xiang Yu", [["Qin Shi Huang", "person-swap"], ["Wang Mang", "person-swap"]], "Xiang Yu.", "WIKI-HAN"),
        Q("What does defeat mean?", "To win against", [["To lose to", "word-guess"], ["To forget", "word-guess"]], "Win against.", "WIKI-HAN", true)
      ]),
      lv(12, "synthesise", "what-we-know", [
        { say: "Sort what is firm from what is open. The 1974 discovery and the 221 BC date are firm.", svg: tpStrip("Years BC and AD", -260, 240, [["Qin and Han", -221, 220, "#c8432f"]], [["221 BC", -221], ["AD 220", 220]]), fact: "Qin's wars of unification ended in 221 BC.", words: [["firm", "certain"]] },
        { say: "The start date of the Han is counted two ways. The number of soldiers is an estimate.", svg: tpCards("Counted differently", [["Han start", "202 or 206 BC"], ["Soldiers", "More than 8,000"]]), predict: P("Which of these is an estimate?", ["The number of soldiers", "The year of the 1974 find", "That Qin joined China"], 0, "Soldiers."), fact: "Estimates from 2007 put the pits at more than 8,000 soldiers.", words: [["estimate", "a careful guess from the evidence"]] },
        { say: "The army's purpose is a likely idea, not proven.", svg: tpChain(["Near the tomb", "With weapons", "A likely guard"]), fact: "The army belongs to Qin Shi Huang's mausoleum.", words: [["purpose", "the reason for something"]] },
        { say: "Ideas change with testing. A 2019 study changed an idea about the weapons.", svg: tpCards("A changed idea", [["Before", "Chrome coat"], ["2019", "Lacquer contamination"]]), fact: "A 2019 study found the chromium was contamination from lacquer.", words: [["testing", "trying to find out"]] },
        { say: "So early China is a story of dynasties, a united empire, a road to the west and a buried army.", svg: tpChain(["Zhou", "Qin", "Han", "Silk Road", "A buried army"]), fact: "The Han ended in AD 220.", words: [["story", "an account of events"]] }
      ], { engine: "sort", cfg: { title: "Firm or open?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Dates in the sources are firm. Counts and purposes are less sure.",
        bins: [{ id: "firm", label: "Firm" }, { id: "open", label: "Estimate or idea" }],
        items: [{ id: "unify", label: "Qin joined China in 221 BC", icon: "paper", bin: "firm" }, { id: "found", label: "Farmers found the army in 1974", icon: "paper", bin: "firm" }, { id: "gaixia", label: "Liu Bang won at Gaixia in 202 BC", icon: "paper", bin: "firm" }, { id: "count", label: "More than 8,000 soldiers", icon: "ruler", bin: "open" }, { id: "why", label: "The army guards the emperor in the afterlife", icon: "pen", bin: "open" }] } }, [
        Q("Which of these is firm?", "Qin joined China in 221 BC", [["Exactly 8,000 soldiers", "overclaim"], ["The army was certainly for the afterlife", "overclaim"]], "Firm.", "WIKI-ZHOU"),
        Q("Which is an estimate?", "The number of soldiers", [["The year of the 1974 find", "false-certainty"], ["That Qin joined China", "false-certainty"]], "Estimate.", "WIKI-TERRA"),
        Q("When did the Han end?", "AD 220", [["AD 22", "number-swap"], ["220 BC", "time-direction"]], "AD 220.", "WIKI-HAN"),
        Q("What did the 2019 study change?", "An idea about the weapons' coating", [["The year of the find", "false-certainty"], ["The name of the emperor", "false-certainty"]], "Lacquer.", "WIKI-TERRA"),
        Q("What did Zhang Qian's travels start?", "Contacts westward and the Silk Road", [["The Colosseum", "false-certainty"], ["A fleet", "false-certainty"]], "Silk Road.", "WIKI-HAN"),
        Q("What does estimate mean?", "A careful guess from the evidence", [["A proven fact", "word-guess"], ["A rumour", "word-guess"]], "Careful guess.", "WIKI-TERRA", true)
      ])
    ]
  });
})();
