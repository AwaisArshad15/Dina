// Look-closer pins found by narration prefix, so inserted beats never shift them.
function pinsBy(topicId, n, prefix, spots) {
  const t = TOPICS.filter(function (x) { return x.id === topicId; })[0];
  const b = t.levels[n - 1].lesson.filter(function (x) { return x.say && x.say.indexOf(prefix) === 0; })[0];
  if (!b) throw new Error("pinsBy: no beat " + topicId + " L" + n + " '" + prefix + "'");
  b.spots = spots;
}

pinsBy("his-sumer", 1, "Welcome to Sumer", [SF(0.33, 0.32, "The Tigris", "Two rivers run side by side, the Tigris and the Euphrates."), SF(0.75, 0.47, "The Euphrates", "The word Mesopotamia means the land between two rivers."), SF(0.64, 0.6, "Ur", "The ziggurat of Ur was built about 2100 BC.")]);
pinsBy("his-sumer", 2, "Later the signs", [SF(0.4, 0.5, "Wedge marks", "The signs became wedge-shaped marks. We call this writing cuneiform."), SF(0.72, 0.26, "The stylus", "A reed pen called a stylus was pressed into soft clay.")]);
pinsBy("his-sumer", 3, "Each Sumerian city", [SF(0.62, 0.2, "The temple", "The people built a tall stepped tower for their god. It is called a ziggurat."), SF(0.5, 0.62, "The stairway", "This ziggurat is at Ur."), SF(0.8, 0.72, "The tiers", "A ziggurat is a stepped structure.")]);
pinsBy("his-sumer", 4, "The top of the ziggurat", [SF(0.25, 0.52, "Lost stages", "The upper stages had not survived."), SF(0.82, 0.76, "What survives", "Leonard Woolley used ancient descriptions and pictures to work out how it looked.")]);
pinsBy("his-sumer", 5, "Priest-kings organised", [SF(0.45, 0.44, "The storehouse", "Priest-kings organised farmers to build canals and dams."), SF(0.34, 0.6, "The barley", "The surplus of barley and dates could pay for other work.")]);

pinsBy("his-indus", 1, "You are in the Indus Valley", [SF(0.54, 0.3, "The Indus River", "The great Indus River runs through the valley."), SF(0.7, 0.4, "Harappa", "Harappa held about 40,000 people."), SF(0.4, 0.7, "Mohenjo-daro", "Mohenjo-daro held about 40,000 people."), SF(0.15, 0.92, "Arabian Sea", "The river runs towards the sea.")]);
pinsBy("his-indus", 2, "Now look at an Indus city", [SF(0.4, 0.5, "A planned street", "The streets were laid out on a grid."), SF(0.2, 0.36, "The bricks", "The bricks were all the same size.")]);
pinsBy("his-indus", 2, "There was more", [SF(0.9, 0.3, "Cutaway", "The cities had drainage systems to carry waste water away."), SF(0.3, 0.52, "A drain", "Drains ran beneath the streets.")]);
pinsBy("his-indus", 3, "Each Indus city had two parts", [SF(0.3, 0.35, "Great Bath", "The Great Bath stood on the citadel."), SF(0.56, 0.35, "Granary", "A granary is a store for grain."), SF(0.2, 0.7, "Lower town", "The lower town spread out below the citadel.")]);
pinsBy("his-indus", 4, "Historians read old writing", [SF(0.3, 0.26, "Signs", "Nobody has deciphered the Indus script."), SF(0.8, 0.72, "In clay", "So we cannot read what the seals say.")]);

pinsBy("his-shang", 1, "You are in China", [SF(0.5, 0.33, "The Yellow River", "The Shang ruled the north of China along the Yellow River.")]);
pinsBy("his-shang", 1, "The Shang family ruled", [SF(0.75, 0.6, "Anyang", "Their core lay in Henan, around a city called Anyang.")]);
pinsBy("his-shang", 2, "A hot poker", [SF(0.5, 0.46, "The cracks", "A hot poker was pushed against the bone until it cracked. The king or a ruling-family member read the cracks.")]);
pinsBy("his-shang", 2, "These carved marks", [SF(0.3, 0.42, "Carved marks", "These carved marks are the oldest known Chinese writing.")]);
pinsBy("his-shang", 3, "The Shang were skilled", [SF(0.5, 0.52, "The vessel", "Bronze is a metal made by mixing copper with tin."), SF(0.5, 0.14, "The handles", "The Shang cast bronze into vessels.")]);
pinsBy("his-shang", 3, "The Shang had a stratified", [SF(0.3, 0.5, "King", "The king was at the top."), SF(0.58, 0.5, "Officials", "Others stood below the king."), SF(0.9, 0.5, "Farmers", "The ranks went down from the king.")]);
pinsBy("his-shang", 4, "Farmers dug up", [SF(0.72, 0.74, "Bone fragments", "Farmers dug up bone fragments and sold them to apothecaries as medicine.")]);

pinsBy("his-deep", 1, "You are on the coast of Dorset", [SF(0.2, 0.55, "Cliffs", "The cliffs here are made of rock layers.")]);
pinsBy("his-deep", 2, "How do we know about dinosaurs", [SF(0.4, 0.62, "A bone", "Hard parts such as bones, shells and teeth can last."), SF(0.78, 0.62, "A shell", "Shells are hard parts too.")]);
pinsBy("his-deep", 2, "Layers of mud and sand", [SF(0.62, 0.78, "Squashed", "The layers get heavier and squash together."), SF(0.5, 0.55, "Layers", "Over a very long time they turn into rock.")]);
pinsBy("his-deep", 2, "Minerals can replace", [SF(0.45, 0.62, "The fossil", "Minerals can replace the bone. The bone is turned into stone."), SF(0.88, 0.7, "Finders", "Later, rock wears away and the fossils are found.")]);

pinsBy("sci4-watercycle", 2, "Wet washing dries", [SF(0.5, 0.45, "Wet washing", "Wet washing dries on a line."), SF(0.28, 0.2, "Vapour", "The water goes into the air as water vapour. That is evaporation.")]);
pinsBy("sci4-watercycle", 2, "Steam from a kettle", [SF(0.2, 0.28, "Steam", "Steam from a kettle hits a cold window."), SF(0.82, 0.58, "Drops", "It turns back into drops. That is condensation, just like the clouds.")]);
pinsBy("sci4-changing", 2, "Cooling moves a material", [SF(0.5, 0.5, "Lava", "Lava cools into solid rock."), SF(0.12, 0.6, "Solid rock", "Some materials change from liquid to solid when they are cooled.")]);
pinsBy("sci4-changing", 4, "Now check claims", [SF(0.5, 0.52, "The ice cube", "Someone says an ice cube that melts has disappeared."), SF(0.2, 0.78, "The water", "The state changed. The water is still water.")]);
