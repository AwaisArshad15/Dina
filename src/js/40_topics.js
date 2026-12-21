const TOPICS = [];

function defTopic(t) {
  TOPICS.push(t);
}

function topicsFor(subject) {
  return TOPICS.filter(function (t) { return t.subject === subject; });
}

// The first topic in the list that still has a level to play or a recall check to pass.
function nextTopic(subject) {
  const list = topicsFor(subject);
  for (let i = 0; i < list.length; i++) {
    const ts = topicState(list[i]);
    if (ts.verify || levelOf(list[i], ts.lvl)) return list[i];
  }
  return list[0] || null;
}

function levelOf(topic, n) {
  return topic.levels.filter(function (l) { return l.n === n; })[0] || null;
}
