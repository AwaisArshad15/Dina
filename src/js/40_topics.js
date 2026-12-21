const TOPICS = [];

function defTopic(t) {
  TOPICS.push(t);
}

function topicsFor(subject) {
  return TOPICS.filter(function (t) { return t.subject === subject; });
}

function unfinished(t) {
  const ts = topicState(t);
  return !!(ts.verify || levelOf(t, ts.lvl));
}

// Topics with a group play in rotation: the earliest group with work left, and inside it the
// topic played least so far (ties in list order). Topics without a group play in list order.
function nextTopic(subject) {
  const list = topicsFor(subject);
  const open = list.filter(unfinished);
  if (!open.length) return list[0] || null;
  const first = open[0];
  if (!first.group) return first;
  const inGroup = open.filter(function (t) { return t.group === first.group; });
  let best = inGroup[0];
  inGroup.forEach(function (t) { if (topicState(t).plays < topicState(best).plays) best = t; });
  return best;
}

function levelOf(topic, n) {
  return topic.levels.filter(function (l) { return l.n === n; })[0] || null;
}
