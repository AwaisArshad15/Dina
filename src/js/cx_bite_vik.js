BT_SPECS.push({
  topic: "his-vikings",
  source: { id: "BBC-HISTORIAN", text: "BBC Bitesize, How can I be a historian: historians act like detectives and look for evidence; archaeologists dig for artefacts, objects made by people in the past; primary sources are made or written at the time and secondary sources are written afterwards by people who were not there; good historians question their evidence and ask open questions that begin with how, why and what (checked 24 Dec 2026).", url: "https://www.bbc.co.uk/bitesize/topics/z8nbywx/articles/ztnvgk7" },
  levels: {
    1: {
      guess: { kind: "guess", at: 1, q: "Which year is the start of the Viking Age?", a: "793, with the raid on Lindisfarne on 8 June." },
      hist: { skill: "Evidence", q: "A historian wants to know about Viking York. What do they look for?", options: ["Evidence, such as objects and records", "Treasure maps", "Only stories"], correct: 0, why: "Historians are like detectives. They look for clues called evidence to work out what happened." }
    },
    2: {
      guess: { kind: "know", at: 3, q: "What was a wide Viking ship for carrying goods called?", a: "A knarr." },
      hist: { skill: "Primary sources", q: "A tool made in Jorvik about AD 900 was found at Coppergate. What kind of source is it for Viking York?", options: ["A primary source, made at the time", "A secondary source, written later", "It is not a source"], correct: 0, why: "A primary source is made in the time you are studying. The tool was made in Viking York." }
    },
    3: {
      guess: { kind: "guess", at: 3, q: "Which winter came before an army landed in East Anglia?", a: "The winter of 864. The army then marched on York." },
      gallery: { refs: [[2, 0], [2, 3], [3, 1]], caps: ["A longship was long and narrow with a high curved front. It was clinker-built from overlapping planks.", "A knarr was a wider ship used to carry goods.", "In a river the shallow hull let a longship go on upstream."] },
      hist: { skill: "Asking questions", q: "Which question helps a historian find out how raiders reached far inland?", options: ["How did the shallow hull help ships go up rivers?", "What colour was the sail?", "Was the ship pretty?"], correct: 0, why: "Good questions start with how, why or what. They lead to evidence about causes." }
    },
    4: {
      guess: { kind: "guess", at: 2, q: "How many objects were recovered at Coppergate?", a: "Over 40,000 objects." },
      gallery: { refs: [[4, 0], [4, 1], [4, 3]], caps: ["Archaeologists dug at Coppergate in York from 1976 to 1981.", "They found timber buildings with workshops, fences, animal pens, privies, pits and wells.", "Wood, leather and cloth survived in oxygen-deprived wet clay."] },
      hist: { skill: "Artefacts", q: "Archaeologists dig up artefacts. What is an artefact?", options: ["An object made by people in the past", "A kind of tool for digging", "A very old rock"], correct: 0, why: "Artefacts are objects made by people in the past, such as pots, tools and jewellery." }
    },
    5: {
      guess: { kind: "know", at: 3, q: "What was the Danelaw?", a: "The Danish-held territory defined by the treaty between Alfred and Guthrum." }
    },
    6: {
      guess: { kind: "guess", at: 2, q: "How many Norse objects were found at L'Anse aux Meadows?", a: "Over 800." },
      act: { title: "Build the timeline.", intro: "Put these dates in order, oldest first.", items: [{ y: "about 449", t: "Anglo-Saxon settlement begins" }, { y: "793", t: "The Lindisfarne raid" }, { y: "1021", t: "The tree-ring date at L'Anse aux Meadows" }, { y: "1066", t: "The Battle of Stamford Bridge" }, { y: "1984", t: "The Jorvik Viking Centre opens" }], why: "Anglo-Saxon England ran for about 617 years. The Viking Age ran for about 273." },
      hist: { skill: "Interpreting evidence", q: "Coppergate gave over 40,000 objects. L'Anse aux Meadows gave over 800. What can a historian say?", options: ["Coppergate gave far more evidence to study", "L'Anse aux Meadows was the bigger place", "Both gave the same amount"], correct: 0, why: "To interpret evidence is to work out what it tells us. Many more objects mean more evidence." }
    },
    7: {
      guess: { kind: "guess", at: 4, q: "How many years after Lindisfarne did Cnut win England in 1016?", a: "223 years." }
    },
    8: {
      guess: { kind: "guess", at: 4, q: "Which year did tree rings give for the Vikings at L'Anse aux Meadows?", a: "1021." },
      gallery: { refs: [[8, 0], [8, 1], [8, 2]], caps: ["Jorvik in York was a town. L'Anse aux Meadows in Newfoundland was a small camp.", "L'Anse aux Meadows had eight buildings of sod over a wooden frame.", "Finds there included a bronze pin, a bone needle and signs of iron smelting."] }
    },
    9: {
      guess: { kind: "guess", at: 2, q: "Why is 1066 often taken as the end of the Viking Age?", a: "Because of the Battle of Stamford Bridge." },
      hist: { skill: "Thinking critically", q: "Some say L'Anse aux Meadows is Vinland, but experts say this is disputed. How should a historian write it?", options: ["Say it is disputed and explain why", "State it as proven fact", "Leave it out"], correct: 0, why: "Good historians question their evidence and show where it is not settled." }
    },
    10: {
      guess: { kind: "guess", at: 2, q: "Why did leather and cloth survive in York?", a: "They lay in wet clay with very little oxygen." },
      hist: { skill: "Open questions", q: "You could ask a Viking trader about market day. Which is the open question?", options: ["What did you sell at the market and how did people react?", "Did you sell goods?", "Were you at the market?"], correct: 0, why: "Open questions ask for thoughts and feelings. They get longer and more interesting answers." }
    },
    11: {
      guess: { kind: "know", at: 1, q: "How many burhs did Alfred have, and how far apart were they?", a: "Thirty-three burhs, about 30 km apart." },
      act: { title: "Build the timeline.", intro: "Put these events in order, oldest first.", items: [{ y: "793", t: "Lindisfarne is raided" }, { y: "866", t: "The Jorvik kingdom begins" }, { y: "878", t: "Alfred wins at Edington" }, { y: "1016", t: "Cnut wins England" }, { y: "1066", t: "Stamford Bridge" }], why: "From Lindisfarne in 793 to Stamford Bridge in 1066 is 273 years." }
    },
    12: {
      guess: { kind: "guess", at: 2, q: "Do we know if L'Anse aux Meadows is Vinland?", a: "No. Experts say it is disputed." },
      hist: { skill: "Secondary sources", q: "A book about the Vikings was written this century. Its writer was not there. What kind of source is it?", options: ["A secondary source", "A primary source", "A runic carving"], correct: 0, why: "A secondary source is written afterwards by someone who was not there. It is not always right." }
    }
  }
});
