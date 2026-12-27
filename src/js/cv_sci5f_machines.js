// Science Year 5: Levers, pulleys and gears (Oak National Academy). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/forces-including-simple-machines/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-LEV", "How levers can help us (Year 5): a lever is a simple machine used for lifting things; a lever lets a smaller force have a bigger effect; the load is the object being lifted; the effort is the force applied to move the load; the pivot (also called the fulcrum) is the fixed point where a lever turns; how much force a lever needs depends on where the pivot is; a seesaw is an example of a lever; not all levers work the same way", BASE + "how-levers-can-help-us"),
    S("OAK-PUL", "How pulleys can help us (Year 5): a pulley is a simple machine used in everyday life for lifting things; it usually has a grooved wheel that a string or rope runs through; some pulleys make lifting easier by changing the direction of the force needed and some by reducing the effort needed; a lift (elevator) and a garage door can often use pulleys, a wheelbarrow does not; misconception that all pulleys have the wheel attached to a ceiling", BASE + "how-pulleys-can-help-us"),
    S("OAK-GEA", "How gears can help us (Year 5): gears are simple machines used for turning things; gears are toothed wheels that fit together and turn on an axle; a cog is a toothed wheel; when one gear turns, the gear it meshes with turns the opposite way; gears of different sizes working together can change the size of a force and reduce the effort needed; a smaller gear turns quickly with less force, a larger gear turns more slowly with greater force; misconception that gears only exist in bicycles and cars", BASE + "how-gears-can-help-us"),
    S("OAK-SIM", "Simple machines (Year 5): gears, levers and pulleys make it easier to perform a task; a mechanism is something which performs a task; a lever is a rigid bar resting on a turning point called a pivot; a pulley is a grooved wheel with a rope threaded through it; removing a lid with a screwdriver and a see-saw are levers", BASE + "simple-machines")
  ];

  g5Topic("sci5-machines", "force5", "Forces", "Levers, pulleys and gears", SRC, [
    ctLv(1, "recognise", "machine-words", [
      ctB("Simple machines make it easier to perform a task.", g5fRow("Simple machines", [C("lever", "Lever"), C("pulleyicon", "Pulley"), C("gearicon", "Gear")]), F("Gears, levers and pulleys make it easier to perform a task"), [["simple machine", "a mechanism that makes a task easier"], ["mechanism", "something which performs a task"]]),
      ctB("A pulley is a grooved wheel with a rope threaded through it.", g5fPulley("Pulley", 0), F("A pulley is a grooved wheel with a rope threaded through it"), [["pulley", "a grooved wheel with a rope"]]),
      ctB("A gear is a toothed wheel that turns on an axle.", g5fGears("Gears", 0), F("Gears are toothed wheels that fit together and turn on an axle"), [["gear", "a toothed wheel"], ["axle", "a rod through the centre of a wheel"]])
    ], ctSort("Pulley or gear?", "Which machine has this?", "Pulley", "Gear", [["A grooved wheel", "paper", 0], ["A rope through a wheel", "paper", 0], ["A garage door", "paper", 0], ["Teeth", "paper", 1], ["A cog", "paper", 1], ["Wheels that mesh together", "paper", 1]]), [
      ["What do simple machines do?", "Make a task easier", "Make a task harder|ms", "Make a task louder|ms", "Easier.", "OAK-SIM"],
      ["What is a mechanism?", "Something which performs a task", "A kind of magnet|ms", "A kind of speed|ms", "Mechanism.", "OAK-SIM"],
      ["What is a pulley?", "A grooved wheel with a rope threaded through it", "A bar on a pivot|ms", "A toothed wheel|ms", "Pulley.", "OAK-SIM"],
      ["What is a gear?", "A toothed wheel that turns on an axle", "A grooved wheel with rope|ms", "A bar on a pivot|ms", "Gear.", "OAK-GEA"],
      ["What is a cog?", "A toothed wheel", "A rope|ms", "A bar|ms", "Cog.", "OAK-GEA"],
      ["What is the rod that holds a gear in place?", "An axle", "A pivot|ms", "A rope|ms", "Axle.", "OAK-GEA"]
    ]),
    ctLv(2, "observe", "load-and-effort", [
      ctB("The load is the object being lifted.", g5fLever("Load", 1), F("The load is the object being lifted"), [["load", "the object being lifted"]]),
      ctB("The effort is the force you apply to move the load.", g5fLever("Effort", 1), F("The effort is the force applied to move the load"), [["effort", "the force needed to do a job"]]),
      ctB("The pivot is the fixed point where a lever turns. It is also called the fulcrum.", g5fLever("Pivot", 0), F("The pivot is the fixed point where a lever turns; it is also called the fulcrum"), [["pivot", "the point a lever turns on"], ["fulcrum", "another word for pivot"]])
    ], ctSort("Load or effort?", "What is it in a machine?", "Load", "Effort", [["A heavy rock being lifted", "paper", 0], ["A lid being removed", "paper", 0], ["The object you lift or move", "paper", 0], ["The force you apply", "paper", 1], ["A push on the end of a bar", "paper", 1], ["The force needed to do a job", "paper", 1]]), [
      ["What is the load?", "The object being lifted", "The force you apply|ms", "The turning point|ms", "Load.", "OAK-LEV"],
      ["What is the effort?", "The force applied to move the load", "The object being lifted|ms", "The turning point|ms", "Effort.", "OAK-LEV"],
      ["What is the pivot?", "The fixed point where a lever turns", "The rope on a pulley|ms", "The teeth of a gear|ms", "Pivot.", "OAK-LEV"],
      ["Another word for pivot is ...", "fulcrum", "axle|ms", "cog|ms", "Fulcrum.", "OAK-LEV"],
      ["What is a lever?", "A simple machine for lifting things", "A grooved wheel|ms", "A toothed wheel|ms", "Lever.", "OAK-LEV"],
      ["Which is an example of a lever?", "A seesaw", "A garage door spring|ms", "A rope only|ms", "Seesaw.", "OAK-LEV"]
    ]),
    ctLv(3, "apply", "lever-jobs", [
      ctB("A lever lets a smaller force have a bigger effect.", g5fLever("Lever", 1), F("A lever lets a smaller force have a bigger effect"), [["lever", "a bar that turns on a pivot"]]),
      ctB("A screwdriver can lift a lid from a tin. The tin rim is the pivot.", g5fRow("Lid", [C("lever", "Screwdriver", "lifts the lid")]), F("Removing a lid using a screwdriver is a lever"), [["lid", "a cover"]]),
      ctB("A seesaw is a lever too. The middle is the pivot.", g5fRow("Seesaw", [C("seesaw", "Seesaw", "a lever")]), F("A seesaw is a lever"), [["seesaw", "a plank that tips on a pivot"]])
    ], ctExp("Lever facts", "Fill in the missing word.", [
      ["Parts.", [["A lever lifts a ...", "load", "pivot|ms", "teeth|ms", "Load."], ["You apply the ...", "effort", "axle|ms", "groove|ms", "Effort."], ["The lever turns on the ...", "pivot", "load|ms", "rope|ms", "Pivot."], ["A smaller force can have a ... effect", "bigger", "smaller|ms", "colder|ms", "Bigger."]]],
      ["Uses.", [["A seesaw is a ...", "lever", "pulley|ms", "gear|ms", "Lever."], ["A screwdriver can lift a ...", "lid", "gear|ms", "rope|ms", "Lid."], ["Levers are used for ... things", "lifting", "heating|ms", "singing|ms", "Lifting."], ["A lever is a simple ...", "machine", "colour|ms", "sound|ms", "Machine."]]]
    ]), [
      ["What does a lever allow?", "A smaller force to have a bigger effect", "A bigger force to have no effect|ms", "No force at all|ms", "Bigger effect.", "OAK-LEV"],
      ["Which is a lever?", "A seesaw", "A rope with a hook|ms", "A toothed wheel|ms", "Seesaw.", "OAK-SIM"],
      ["Which is a lever being used?", "Removing a lid with a screwdriver", "Turning a wheel on a bike|ms", "Pulling on a rope through a wheel|ms", "Screwdriver.", "OAK-SIM"],
      ["What is a lever made of?", "A rigid bar resting on a pivot", "A grooved wheel and rope|ms", "Two toothed wheels|ms", "Bar and pivot.", "OAK-SIM"],
      ["What is the job of a lever?", "Lifting things", "Turning things|ms", "Making sound|ms", "Lifting.", "OAK-LEV"],
      ["What is the object lifted by a lever called?", "The load", "The pivot|ms", "The axle|ms", "Load.", "OAK-LEV"]
    ]),
    ctLv(4, "infer", "move-the-pivot", [
      ctB("Not all levers work the same way. The pivot can be in different places.", g5fLever("Near the load", 0), F("How much force a lever needs depends on where the pivot is"), [["depends", "changes with"]]),
      ctB("The pivot can be in the middle.", g5fLever("Middle", 1), F("How much force a lever needs depends on where the pivot is"), [["middle", "halfway"]]),
      ctB("The pivot can be near the effort.", g5fLever("Near the effort", 2), F("How much force a lever needs depends on where the pivot is"), [["position", "where something is"]])
    ], ctPrd("What will happen?", [
      ["You move the pivot of a lever to a new place.", g5fLever("Before", 1), g5fLever("After", 0), "What changes?", "The force you need depends on the new pivot position", "Nothing ever changes", "The lever turns into a gear", "Pivot position matters."],
      ["Two levers have the pivot in different places.", g5fLever("Lever A", 0), g5fLever("Lever B", 2), "Do they need the same effort?", "Not necessarily, it depends on the pivot", "Always the same", "Always no effort", "Depends on pivot."],
      ["A seesaw has its pivot in the middle.", g5fRow("Seesaw", [C("seesaw", "Pivot centre")]), g5fRow("Seesaw", [C("seesaw", "Tips on pivot")]), "What does the seesaw do?", "It tips around the pivot", "It spins like a gear", "It lifts with a rope", "Pivot."]
    ]), [
      ["How much force does a lever need?", "It depends on where the pivot is", "It is always the same|oc", "It is always zero|oc", "Depends.", "OAK-LEV"],
      ["Do all levers work the same way?", "No", "Yes|oc", "Yes, if they are metal|oc", "No.", "OAK-LEV"],
      ["What can change how much effort a lever needs?", "The position of the pivot", "The colour of the lever|ms", "The name of the lever|ms", "Pivot.", "OAK-LEV"],
      ["Which diagram shows a pivot near the load?", "The pivot close to the box", "The pivot close to the effort arrow|ms", "A wheel with a rope|ms", "Near load.", "OAK-LEV"],
      ["What stays fixed when a lever turns?", "The pivot", "The load|ms", "The effort|ms", "Pivot.", "OAK-LEV"],
      ["A lever turns on a ...", "pivot", "teeth|ms", "rope|ms", "Pivot.", "OAK-LEV"]
    ]),
    ctLv(5, "evidence", "check-claims", [
      ctB("Not all pulleys have the wheel attached to a ceiling.", g5fPulley("Pole pulley", 1), F("It is a misconception that all pulleys have the wheel attached to a ceiling"), [["misconception", "a mistaken idea"]]),
      ctB("Gears are not only in bicycles and cars.", g5fGears("Gears", 0), F("It is a misconception that gears only exist in bicycles and cars"), [["only", "and nothing else"]]),
      ctB("A wheelbarrow is not an example of something that often uses a pulley.", g5fRow("Pulley uses", [C("lift", "Lift"), C("garage", "Garage door")]), F("A lift and a garage door can often use pulleys; a wheelbarrow does not"), [["example", "a case that shows an idea"]])
    ], ctClm([
      ["Claim: Gus says all pulleys hang from a ceiling.", "Is Gus right?", "No, a pulley wheel can be attached in other ways", "Yes, always|oc", "Yes, it is a rule|oc", "Not always.", "OAK-PUL"],
      ["Claim: Hana says gears are found only in bicycles and cars.", "Is Hana right?", "No, gears exist in many places", "Yes, only there|oc", "Yes, nowhere else|oc", "Many places.", "OAK-GEA"],
      ["Claim: Ivo says all levers work in exactly the same way.", "Is Ivo right?", "No, the pivot position can vary", "Yes, all identical|oc", "Yes, if they are bars|oc", "Vary.", "OAK-LEV"]
    ]), [
      ["Do all pulleys have the wheel attached to a ceiling?", "No", "Yes|oc", "Yes, in a lift|oc", "No.", "OAK-PUL"],
      ["Do gears only exist in bicycles and cars?", "No", "Yes|oc", "Yes, only there|oc", "No.", "OAK-GEA"],
      ["Which can often use a pulley?", "A lift or a garage door", "A wheelbarrow|ms", "A pencil|ms", "Lift.", "OAK-PUL"],
      ["Which of these can a pulley often help to open?", "A garage door", "A spoon|ms", "A pencil case|ms", "Garage.", "OAK-PUL"],
      ["Do all levers work in the same way?", "No", "Yes|oc", "Yes, always|oc", "No.", "OAK-LEV"],
      ["What do gears, levers and pulleys make easier?", "Performing a task", "Staying still|ms", "Being cold|ms", "Easier.", "OAK-SIM"]
    ]),
    ctLv(6, "compare", "lift-or-turn", [
      ctB("Levers and pulleys are used for lifting things.", g5fRow("Lifting", [C("lever", "Lever"), C("pulleyicon", "Pulley")]), F("A lever is a simple machine used for lifting things; a pulley is used for lifting things"), [["lifting", "raising"]]),
      ctB("Gears are used for turning things.", g5fGears("Turning", 0), F("Gears are simple machines used for turning things"), [["turning", "rotating"]]),
      ctB("Some pulleys change the direction of the force. Some reduce the effort.", g5fPulley("Pulley", 0), F("Some pulleys make lifting easier by changing the direction of the force and some by reducing the effort"), [["direction", "the way a force points"]])
    ], ctSort("Lift or turn?", "What is the job?", "Lifting", "Turning", [["Lifting a load with a rope and wheel", "paper", 0], ["Lifting with a bar on a pivot", "paper", 0], ["A lift going up", "paper", 0], ["A gear turning", "paper", 1], ["Cogs turning each other", "paper", 1], ["Wheels with teeth on axles", "paper", 1]]), [
      ["Gears are useful for ...", "turning things", "lifting things|ms", "cooling things|ms", "Turning.", "OAK-GEA"],
      ["Levers are useful for ...", "lifting things", "turning things|ms", "heating things|ms", "Lifting.", "OAK-LEV"],
      ["Pulleys are useful for ...", "lifting things", "turning things only|ms", "melting things|ms", "Lifting.", "OAK-PUL"],
      ["Which simple machine uses teeth?", "A gear", "A pulley|ms", "A lever|ms", "Gear.", "OAK-GEA"],
      ["Which simple machine uses a rope?", "A pulley", "A gear|ms", "A lever|ms", "Pulley.", "OAK-PUL"],
      ["Which simple machine uses a pivot?", "A lever", "A gear|ms", "A pulley|ms", "Lever.", "OAK-LEV"]
    ]),
    ctLv(7, "classify", "which-machine", [
      ctB("A seesaw and a screwdriver on a lid are levers.", g5fRow("Levers", [C("seesaw", "Seesaw"), C("lever", "Screwdriver")]), F("Removing a lid using a screwdriver and a seesaw are levers"), [["lever", "a bar on a pivot"]]),
      ctB("A lift and a garage door can use pulleys.", g5fRow("Pulleys", [C("lift", "Lift"), C("garage", "Garage door")]), F("A lift and a garage door can often use pulleys"), [["often", "many times"]]),
      ctB("Two toothed wheels that mesh are gears.", g5fGears("Gears", 0), F("Gears are toothed wheels that fit together and turn on an axle"), [["mesh", "fit together"]])
    ], ctPrd("Which machine?", [
      ["A bar rests on a pivot and lifts a lid.", g5fLever("Bar", 0), g5fRow("Answer", [C("lever", "Lever")]), "Which machine is it?", "A lever", "A pulley", "A gear", "Pivot."],
      ["A rope runs through a grooved wheel to lift a load.", g5fPulley("Rope", 0), g5fRow("Answer", [C("pulleyicon", "Pulley")]), "Which machine is it?", "A pulley", "A lever", "A gear", "Rope."],
      ["Two toothed wheels turn each other.", g5fGears("Teeth", 0), g5fRow("Answer", [C("gearicon", "Gears")]), "Which machine is it?", "Gears", "A lever", "A pulley", "Teeth."]
    ]), [
      ["A bar resting on a pivot is ...", "a lever", "a pulley|ms", "a gear|ms", "Lever.", "OAK-SIM"],
      ["A grooved wheel with a rope is ...", "a pulley", "a lever|ms", "a gear|ms", "Pulley.", "OAK-SIM"],
      ["Two toothed wheels that mesh are ...", "gears", "levers|ms", "pulleys|ms", "Gears.", "OAK-GEA"],
      ["A seesaw is ...", "a lever", "a pulley|ms", "a gear|ms", "Lever.", "OAK-SIM"],
      ["A lift often uses ...", "a pulley", "a lever only|ms", "no machine|ms", "Pulley.", "OAK-PUL"],
      ["Which has an axle and teeth?", "A gear", "A seesaw|ms", "A rope|ms", "Gear.", "OAK-GEA"]
    ]),
    ctLv(8, "explain", "how-gears-work", [
      ctB("Gears are toothed wheels that fit together. When one turns, the next turns too.", g5fGears("Meshing", 0), F("Gears are toothed wheels that fit together and turn on an axle"), [["meshing", "fitting together"]]),
      ctB("When two gears mesh, the second turns in the opposite direction.", g5fGears("Opposite", 0), F("When one gear turns, the gear it meshes with turns the opposite way"), [["opposite", "the other way"]]),
      ctB("A small gear turns a large gear: the large one turns more slowly with greater force.", g5fGears("Small drives large", 1), F("A smaller gear turns quickly with less force, a larger gear turns more slowly with greater force"), [["force", "a push or a pull"]])
    ], ctExp("Explain it", "Fill in the missing word.", [
      ["Meshing.", [["Gears are wheels with ...", "teeth", "grooves|ms", "ropes|ms", "Teeth."], ["Meshing gears turn in the ... directions", "opposite", "same|ms", "no|ms", "Opposite."], ["Gears turn on an ...", "axle", "pivot|ms", "rope|ms", "Axle."], ["Gears are useful for ... things", "turning", "lifting|ms", "freezing|ms", "Turning."]]],
      ["Sizes.", [["A smaller gear turns ...", "quickly", "slowly|ms", "never|ms", "Quickly."], ["A larger gear turns ...", "more slowly", "more quickly|ms", "backwards only|ms", "Slowly."], ["The larger gear has ... force", "greater", "less|ms", "no|ms", "Greater."], ["The smaller gear has ... force", "less", "greater|ms", "all the|ms", "Less."]]]
    ]), [
      ["If one gear turns clockwise, the gear it meshes with turns ...", "the opposite way", "the same way|wg", "not at all|wg", "Opposite.", "OAK-GEA"],
      ["Which turns more quickly, a smaller or a larger gear?", "The smaller gear", "The larger gear|ms", "They are the same|ms", "Smaller.", "OAK-GEA"],
      ["Which turns with greater force?", "The larger gear", "The smaller gear|ms", "Neither|ms", "Larger.", "OAK-GEA"],
      ["A small gear turns a larger gear. The larger gear turns ...", "more slowly with greater force", "more quickly with less force|ms", "at the same speed|ms", "Slower, greater.", "OAK-GEA"],
      ["A larger gear turns a smaller gear. The smaller gear turns ...", "more rapidly with less force", "more slowly with greater force|ms", "at the same speed|ms", "Faster, less.", "OAK-GEA"],
      ["What can gears of different sizes do together?", "Change the size of a force and reduce effort", "Make light|ms", "Change gravity|ms", "Change force.", "OAK-GEA"]
    ]),
    ctLv(9, "order", "gear-and-pulley-order", [
      ctB("A small gear turns a large gear: the large gear turns slower but with greater force.", g5fGears("Small to large", 1), F("A larger gear turns more slowly with greater force"), [["slower", "less quickly"]]),
      ctB("A large gear turns a small gear: the small gear turns faster but with less force.", g5fGears("Large to small", 2), F("A smaller gear turns quickly with less force"), [["faster", "more quickly"]]),
      ctB("Lifting with a pulley: attach the load, pull the rope, the load rises.", tpChain(["Attach load", "Pull rope", "Load rises"]), F("A pulley is a simple machine used for lifting things"), [["rises", "goes up"]])
    ], ctPrd("What comes next?", [
      ["A small gear turns a large gear.", g5fGears("Small drives", 1), tpChain(["Small gear", "turns large gear", "Large: slower, more force"]), "What does the large gear do?", "Turns more slowly with greater force", "Turns faster with less force", "Does not turn", "Slow and strong."],
      ["A large gear turns a small gear.", g5fGears("Large drives", 2), tpChain(["Large gear", "turns small gear", "Small: faster, less force"]), "What does the small gear do?", "Turns more quickly with less force", "Turns slowly with more force", "Does not turn", "Fast and light."],
      ["You pull down on a rope through a pulley wheel.", tpChain(["Pull rope", "?"]), tpChain(["Pull rope", "Load goes up"]), "What happens to the load?", "It is lifted", "It is crushed", "It stays on the floor for ever", "Lifts."]
    ]), [
      ["A small gear drives a large gear. Which statement is right?", "The large gear turns more slowly", "The large gear turns more quickly|td", "The large gear stops|td", "Slow.", "OAK-GEA"],
      ["A large gear drives a small gear. Which statement is right?", "The small gear turns more quickly", "The small gear turns more slowly|td", "The small gear stops|td", "Quick.", "OAK-GEA"],
      ["What do you do first when lifting with a pulley?", "Attach the load to the rope", "Lift it by hand|td", "Cut the rope|td", "Load first.", "OAK-PUL"],
      ["What happens after you pull the rope over the wheel?", "The load is lifted", "The wheel is removed|td", "The load grows|td", "Lifted.", "OAK-PUL"],
      ["When the first gear turns, what happens to the meshing gear?", "It turns the opposite way", "It stays still|td", "It turns the same way|td", "Opposite.", "OAK-GEA"],
      ["A lever lifts a load. What do you apply first?", "The effort", "The load|td", "The pivot only|td", "Effort.", "OAK-LEV"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says a gear is a grooved wheel with a rope. That is a pulley.", g5fRow("Fix", [C("pulleyicon", "Pulley"), C("gearicon", "Gear")]), F("A pulley is a grooved wheel with a rope threaded through it"), [["mistake", "something wrong"]]),
      ctB("Someone says meshing gears turn the same way. They turn opposite ways.", g5fGears("Opposite", 0), F("When one gear turns, the gear it meshes with turns the opposite way"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says the pivot is the object lifted. That is the load.", g5fLever("Load and pivot", 1), F("The load is the object being lifted"), [["lifted", "raised"]])
    ], ctClm([
      ["Fix it: The pivot is the object being lifted.", "What is wrong?", "The load is the object lifted", "Nothing is wrong|fc", "The effort is lifted|oc", "Load.", "OAK-LEV"],
      ["Fix it: A larger gear turns faster than a smaller gear it drives.", "What is wrong?", "A larger gear turns more slowly with greater force", "Nothing is wrong|fc", "Gears never turn|oc", "Slower.", "OAK-GEA"],
      ["Fix it: A pulley is a bar on a pivot.", "What is wrong?", "That is a lever, a pulley is a grooved wheel with rope", "Nothing is wrong|fc", "A pulley has teeth|oc", "Lever.", "OAK-SIM"]
    ]), [
      ["A lever turns on a rope. What is wrong?", "A lever turns on a pivot", "Nothing is wrong|fc", "A lever turns on teeth|oc", "Pivot.", "OAK-LEV"],
      ["Gears have grooves for ropes. What is wrong?", "Gears have teeth", "Nothing is wrong|fc", "Gears have pivots|oc", "Teeth.", "OAK-GEA"],
      ["The effort is the object lifted. What is wrong?", "The effort is the force you apply", "Nothing is wrong|fc", "The effort is the pivot|oc", "Force.", "OAK-LEV"],
      ["All pulleys hang from a ceiling. What is wrong?", "A pulley wheel can be attached in other ways", "Nothing is wrong|fc", "Pulleys have no wheel|oc", "Not always.", "OAK-PUL"],
      ["Simple machines make tasks harder. What is wrong?", "They make tasks easier", "Nothing is wrong|fc", "They make tasks hotter|oc", "Easier.", "OAK-SIM"],
      ["A gear only exists in a car. What is wrong?", "Gears exist in many places", "Nothing is wrong|fc", "Gears exist only in clocks|oc", "Many.", "OAK-GEA"]
    ]),
    ctLv(11, "calculate", "machine-sums", [
      ctB("Three gears each have 12 teeth. 3 x 12 = 36 teeth.", tpChain(["3 x 12", "= 36 teeth"]), F("Gears are toothed wheels that fit together. " + NOTE), [["teeth", "the parts that stick out of a gear"]]),
      ctB("A practice set has 4 ropes and 2 more are added: 4 + 2 = 6 ropes.", tpChain(["4 + 2", "= 6 ropes"]), F("A pulley usually has a rope that runs through a wheel. " + NOTE), [["ropes", "strong cords"]]),
      ctB("A load of 12 kg is split between 3 equal lifts: 12 / 3 = 4 kg each. Practice only.", tpChain(["12 / 3", "= 4 kg"]), F("A pulley is a simple machine used for lifting things. " + NOTE), [["split", "share out"]])
    ], ctPrd("Work it out", [
      ["Three gears each have 12 teeth.", tpChain(["12", "x 3", "?"]), tpChain(["3 x 12", "= 36"]), "How many teeth in total?", "36", "15", "24", "3 times 12."],
      ["A set of 4 practice ropes has 2 more added.", tpChain(["4", "+ 2", "?"]), tpChain(["4 + 2", "= 6"]), "How many ropes are there now?", "6", "2", "8", "4 plus 2."],
      ["A 12 kg practice load is shared between 3 lifts.", tpChain(["12 kg", "/ 3", "?"]), tpChain(["12 / 3", "= 4 kg"]), "How much does each lift carry?", "4 kg", "36 kg", "9 kg", "12 divided by 3."]
    ]), [
      ["Three gears each have 12 teeth. How many teeth altogether?", "36", "15|cs", "24|cs", "3 x 12.", "OAK-GEA"],
      ["Four ropes and two more are added. How many are there?", "6", "2|cs", "8|cs", "4 + 2.", "OAK-PUL"],
      ["A 12 kg load is shared by 3 equal lifts. How much is each?", "4 kg", "36 kg|cs", "9 kg|cs", "12 / 3.", "OAK-PUL"],
      ["Two gears have 10 teeth each. How many teeth in total?", "20", "12|cs", "100|cs", "2 x 10.", "OAK-GEA"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-SIM"],
      ["What makes a task easier?", "A simple machine", "A bigger load|ms", "A slower day|ms", "Machine.", "OAK-SIM"]
    ]),
    ctLv(12, "joined up", "machines-all-together", [
      ctB("Levers lift loads using a pivot. A smaller force can have a bigger effect.", g5fLever("Lever", 1), F("A lever lets a smaller force have a bigger effect"), [["effect", "what a force does"]]),
      ctB("Pulleys lift loads with a rope over a grooved wheel. Gears turn.", g5fPulley("Pulley", 0), F("A pulley is a simple machine for lifting things; gears are used for turning things"), [["groove", "a channel for a rope"]]),
      ctB("Gears of different sizes change the force. The larger gear turns slower with more force.", g5fGears("Gears", 1), F("A smaller gear turns quickly with less force, a larger gear turns more slowly with greater force"), [["mechanism", "something that performs a task"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Lift.", [["A lever turns on a ...", "pivot", "tooth|ms", "rope|ms", "Pivot."], ["The object lifted is the ...", "load", "effort|ms", "axle|ms", "Load."], ["A pulley wheel has a ...", "groove", "tooth|ms", "pivot|ms", "Groove."], ["A pulley can change the ... of the effort", "direction", "colour|ms", "taste|ms", "Direction."]]],
      ["Turn.", [["Gears have ...", "teeth", "grooves|ms", "pivots|ms", "Teeth."], ["Meshing gears turn in ... directions", "opposite", "the same|ms", "no|ms", "Opposite."], ["A larger gear turns ...", "more slowly", "more quickly|ms", "never|ms", "Slowly."], ["Gears, levers and pulleys are simple ...", "machines", "clouds|ms", "colours|ms", "Machines."]]]
    ]), [
      ["Which machine lifts using a pivot?", "A lever", "A gear|ms", "A pulley|ms", "Lever.", "OAK-LEV"],
      ["Which machine lifts using a grooved wheel and rope?", "A pulley", "A lever|ms", "A gear|ms", "Pulley.", "OAK-PUL"],
      ["Which machine has teeth and turns on an axle?", "A gear", "A lever|ms", "A pulley|ms", "Gear.", "OAK-GEA"],
      ["What do all three machines do?", "Make a task easier", "Make a task impossible|ms", "Make a task silent|ms", "Easier.", "OAK-SIM"],
      ["What does a lever let a smaller force have?", "A bigger effect", "No effect|ms", "A colder effect|ms", "Bigger.", "OAK-LEV"],
      ["How does a larger gear turn when driven by a smaller gear?", "More slowly with greater force", "More quickly with less force|ms", "At the same speed|ms", "Slow, strong.", "OAK-GEA"]
    ])
  ]);
})();
